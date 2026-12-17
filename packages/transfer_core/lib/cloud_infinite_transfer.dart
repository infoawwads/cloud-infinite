import 'dart:async';

typedef Destination = ({String accountId, String selfChatId});
typedef Upload = ({Destination destination, String operationId, String fileId});
typedef Receipt = ({Upload upload, String finalMessageId});

enum Phase { queued, unresolved, confirmed, missing, cancelled }

/// A job advances in one direction. A missing attachment retains its reference.
final class Job {
  final Upload upload;
  final Phase phase;
  final Receipt? receipt;

  const Job.queued(this.upload) : phase = Phase.queued, receipt = null;
  const Job.unresolved(this.upload) : phase = Phase.unresolved, receipt = null;
  const Job.cancelled(this.upload) : phase = Phase.cancelled, receipt = null;
  Job.confirmed(Receipt result)
    : upload = result.upload,
      phase = Phase.confirmed,
      receipt = result;
  Job.missing(Receipt result)
    : upload = result.upload,
      phase = Phase.missing,
      receipt = result;
}

/// Queue each operation once. Never reuse an operation ID within an account.
abstract interface class Journal {
  Future<Job> read(Upload upload);

  /// Atomically replace this upload only if its phase still matches.
  /// Return true only after the change has committed.
  Future<bool> replace(Phase expected, Job next);
}

enum Availability { present, missing, unknown }

/// Bind the adapter to a single verified session for its lifetime.
abstract interface class Provider {
  Destination get destination;

  /// Resolve the prepared payload locally. Return null for an uncertain send.
  Future<Receipt?> sendDocument(Upload upload);

  /// Return verified candidates from a complete lookup, or null if incomplete.
  /// An editable message caption alone is insufficient evidence.
  Future<List<Receipt>?> findDocument(Upload upload);

  /// Only report missing after authoritative confirmation of absence.
  Future<Availability> checkDocument(Receipt receipt);
}

final class UploadCoordinator {
  final Journal journal;
  final Provider provider;

  const UploadCoordinator(this.journal, this.provider);

  void _checkDestination(Upload upload) {
    if (upload.destination != provider.destination) {
      throw StateError('Upload belongs to a different account or self-chat.');
    }
  }

  /// Only the worker that commits the initial claim may dispatch a send.
  /// Subsequent calls can reconcile an uncertain outcome, never resend it.
  Future<Job> advance(Upload upload) async {
    _checkDestination(upload);
    final job = await journal.read(upload);
    if (job.phase != Phase.queued && job.phase != Phase.unresolved) {
      return job;
    }

    if (job.phase == Phase.queued) {
      final claimed = await journal.replace(
        Phase.queued,
        Job.unresolved(upload),
      );
      if (!claimed) return journal.read(upload);
    }

    Receipt? receipt;
    try {
      if (job.phase == Phase.queued) {
        receipt = await provider.sendDocument(upload);
      } else {
        final matches = await provider.findDocument(upload);
        if (matches != null && matches.length == 1) receipt = matches.single;
      }
    } on TimeoutException {
      // The provider may still have accepted the upload.
      return journal.read(upload);
    }

    if (receipt != null &&
        receipt.upload == upload &&
        receipt.finalMessageId.trim().isNotEmpty) {
      await journal.replace(Phase.unresolved, Job.confirmed(receipt));
    }
    return journal.read(upload);
  }

  /// Cancellation cannot retract an in-flight or confirmed document.
  Future<Job> cancelQueued(Upload upload) async {
    _checkDestination(upload);
    await journal.replace(Phase.queued, Job.cancelled(upload));
    return journal.read(upload);
  }

  Future<Job> refresh(Upload upload) async {
    _checkDestination(upload);
    final job = await journal.read(upload);
    if (job.phase != Phase.confirmed) return job;
    final receipt = job.receipt!;
    try {
      if (await provider.checkDocument(receipt) == Availability.missing) {
        await journal.replace(Phase.confirmed, Job.missing(receipt));
      }
    } on TimeoutException {
      // An unavailable provider says nothing about the attachment's existence.
    }
    return journal.read(upload);
  }
}
