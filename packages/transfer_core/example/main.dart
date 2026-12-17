import 'package:cloud_infinite_transfer/cloud_infinite_transfer.dart';

import 'fixtures.dart';

Future<void> main() async {
  final journal = MemoryJournal(const Job.queued(ticket));
  final provider = FakeProvider(destination)..loseAcknowledgement = true;
  final worker = UploadCoordinator(journal, provider);
  final sent = await worker.advance(ticket);
  print('Lost acknowledgement: ${sent.phase.name}');

  final restarted = UploadCoordinator(journal, provider);
  final recovered = await restarted.advance(ticket);
  print('After lookup: ${recovered.phase.name} (${provider.sends} send)');

  provider.offline = true;
  print('Offline: ${(await restarted.refresh(ticket)).phase.name}');
  provider
    ..offline = false
    ..availability = Availability.missing;
  print('Verified deletion: ${(await restarted.refresh(ticket)).phase.name}');
}
