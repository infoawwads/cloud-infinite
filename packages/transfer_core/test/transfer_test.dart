import 'dart:async';

import 'package:cloud_infinite_transfer/cloud_infinite_transfer.dart';
import 'package:test/test.dart';

import '../example/fixtures.dart';

const otherAccount = (accountId: 'other', selfChatId: 'saved');
const otherChat = (accountId: 'demo-account', selfChatId: 'other');

void main() {
  late MemoryJournal journal;
  late FakeProvider provider;
  late UploadCoordinator worker;

  setUp(() {
    journal = MemoryJournal(const Job.queued(ticket));
    provider = FakeProvider(destination);
    worker = UploadCoordinator(journal, provider);
  });

  group('T04 · dispatch and recovery', () {
    test('confirmation stores the reference and stops dispatch', () async {
      final job = await worker.advance(ticket);
      expect(job.phase, Phase.confirmed);
      expect(job.receipt, receipt);
      await worker.advance(ticket);
      expect(provider.sends, 1);
      expect(provider.lookups, 0);
    });

    test('competing workers claim a queued upload only once', () async {
      await Future.wait([
        worker.advance(ticket),
        UploadCoordinator(journal, provider).advance(ticket),
      ]);
      expect(provider.sends, 1);
      expect((await journal.read(ticket)).receipt, receipt);
    });

    test('lost acknowledgement is recovered by lookup after restart', () async {
      provider.loseAcknowledgement = true;
      final pending = await worker.advance(ticket);
      expect(pending.phase, Phase.unresolved);
      expect(pending.receipt, isNull);

      final restarted = UploadCoordinator(journal, provider);
      provider.offline = true;
      expect((await restarted.advance(ticket)).phase, Phase.unresolved);
      provider.offline = false;
      expect((await restarted.advance(ticket)).receipt, receipt);
      expect(provider.lookups, 2);
      expect(provider.sends, 1);
    });

    test('a failed confirmation commit can be reconciled', () async {
      final failing = UploadCoordinator(_FailConfirmation(journal), provider);
      await expectLater(
        failing.advance(ticket),
        throwsA(isA<TimeoutException>()),
      );
      expect((await journal.read(ticket)).phase, Phase.unresolved);
      expect((await worker.advance(ticket)).receipt, receipt);
      expect(provider.sends, 1);
    });

    test('no proof of delivery leaves a claimed job unresolved', () async {
      final claimed = MemoryJournal(const Job.unresolved(ticket));
      final restarted = UploadCoordinator(claimed, provider);
      for (final matches in <List<Receipt>?>[
        null,
        [],
        [receipt, (upload: ticket, finalMessageId: 'message-2')],
      ]) {
        provider.candidates = matches;
        expect((await restarted.advance(ticket)).phase, Phase.unresolved);
      }
      expect(provider.sends, 0);
    });

    test('invalid receipts cannot confirm a send or a lookup', () async {
      for (final result in <Receipt?>[
        null,
        (upload: ticket, finalMessageId: ' '),
        for (final target in [otherAccount, otherChat])
          (
            upload: (
              destination: target,
              operationId: 'op-1',
              fileId: 'ticket',
            ),
            finalMessageId: '1',
          ),
        (
          upload: (
            destination: destination,
            operationId: 'other',
            fileId: 'ticket',
          ),
          finalMessageId: '1',
        ),
        (
          upload: (
            destination: destination,
            operationId: 'op-1',
            fileId: 'other',
          ),
          finalMessageId: '1',
        ),
      ]) {
        final fake = FakeProvider(destination)..sendResult = result;
        final coordinator = UploadCoordinator(
          MemoryJournal(const Job.queued(ticket)),
          fake,
        );
        expect((await coordinator.advance(ticket)).phase, Phase.unresolved);
        expect((await coordinator.advance(ticket)).phase, Phase.unresolved);
        expect(fake.sends, 1);
      }
    });

    test('cancellation before claim prevents dispatch', () async {
      await worker.cancelQueued(ticket);
      expect((await worker.advance(ticket)).phase, Phase.cancelled);
      expect(provider.sends, 0);
    });

    test('late cancellation preserves a remotely accepted upload', () async {
      provider.loseAcknowledgement = true;
      await worker.advance(ticket);
      expect((await worker.cancelQueued(ticket)).phase, Phase.unresolved);
      await worker.advance(ticket);
      expect((await worker.cancelQueued(ticket)).receipt, receipt);
    });
  });

  test(
    'T13 · reject a different account or self-chat before dispatch',
    () async {
      for (final scope in [otherAccount, otherChat]) {
        final other = FakeProvider(scope);
        final coordinator = UploadCoordinator(journal, other);
        await expectLater(coordinator.advance(ticket), throwsStateError);
        await expectLater(coordinator.cancelQueued(ticket), throwsStateError);
        await expectLater(coordinator.refresh(ticket), throwsStateError);
        expect(other.sends, 0);
        expect((await journal.read(ticket)).phase, Phase.queued);
      }
    },
  );

  test('T14 · only verified deletion marks an attachment missing', () async {
    await worker.advance(ticket);
    provider.offline = true;
    expect((await worker.refresh(ticket)).phase, Phase.confirmed);
    provider.offline = false;
    for (final state in [Availability.unknown, Availability.present]) {
      provider.availability = state;
      expect((await worker.refresh(ticket)).phase, Phase.confirmed);
    }
    provider.availability = Availability.missing;
    final missing = await worker.refresh(ticket);
    expect(missing.phase, Phase.missing);
    expect(missing.receipt, receipt);
    expect((await worker.advance(ticket)).phase, Phase.missing);
    expect(provider.sends, 1);
  });
}

final class _FailConfirmation implements Journal {
  final Journal inner;
  _FailConfirmation(this.inner);

  @override
  Future<Job> read(Upload upload) => inner.read(upload);

  @override
  Future<bool> replace(Phase expected, Job next) async {
    if (next.phase == Phase.confirmed) throw TimeoutException('Commit failed');
    return inner.replace(expected, next);
  }
}
