import 'dart:async';

import 'package:cloud_infinite_transfer/cloud_infinite_transfer.dart';

const destination = (accountId: 'demo-account', selfChatId: 'saved');
const ticket = (
  destination: destination,
  operationId: 'op-1',
  fileId: 'ticket',
);
const receipt = (upload: ticket, finalMessageId: 'message-1');

/// Retain this object while recreating the worker to simulate a restart.
final class MemoryJournal implements Journal {
  final Map<Upload, Job> _jobs;

  MemoryJournal(Job initial) : _jobs = {initial.upload: initial};

  @override
  Future<Job> read(Upload upload) async =>
      _jobs[upload] ?? (throw StateError('Unknown upload.'));

  @override
  Future<bool> replace(Phase expected, Job next) async {
    if (_jobs[next.upload]?.phase != expected) return false;
    _jobs[next.upload] = next;
    return true;
  }
}

/// Script the provider's replies without a network, credentials or file access.
final class FakeProvider implements Provider {
  @override
  final Destination destination;
  FakeProvider(this.destination);

  int sends = 0;
  int lookups = 0;
  bool loseAcknowledgement = false;
  bool offline = false;
  Receipt? sendResult = receipt;
  List<Receipt>? candidates = [];
  Availability availability = Availability.present;

  @override
  Future<Receipt?> sendDocument(Upload upload) async {
    sends++;
    final result = sendResult;
    if (result != null) candidates = [result];
    if (loseAcknowledgement) throw TimeoutException('Acknowledgement lost');
    return result;
  }

  @override
  Future<List<Receipt>?> findDocument(Upload upload) async {
    lookups++;
    if (offline) throw TimeoutException('Offline');
    return candidates;
  }

  @override
  Future<Availability> checkDocument(Receipt receipt) async {
    if (offline) throw TimeoutException('Offline');
    return availability;
  }
}
