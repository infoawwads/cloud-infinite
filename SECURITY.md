# Security design and reporting

[Documentation home](README.md) · Proposed controls, pending implementation and review

## Reporting a concern

Please keep credentials, private files and exploit details out of public issues. Use GitHub's private vulnerability reporting option if available. If unavailable, request a private contact in a public issue without describing the vulnerability. Maintainers should establish and test a private reporting channel before distributing builds.

## Protection boundaries

| Risk | Proposed protection | Remaining exposure |
|---|---|---|
| Someone reads Saved Messages | Encrypt vault contents, filenames, thumbnails and sensitive metadata before upload | Normal files, ciphertext size, timing and visible markers remain observable |
| Lost phone | Platform-protected keys, encrypted local stores, app lock and prompt vault relock | An unlocked or compromised device can reveal data |
| Modified attachment | Authenticate contents and context before opening, exporting or marking as verified | Authentication cannot make deleted bytes available |
| Account takeover | Require separate vault unlock material. Limit operations to the verified self-chat. | An attacker with the account could remove attachments or recovery records |
| Session misuse | Treat TDLib as a full client session. Keep the adapter narrow and test its destination checks. | The Saved Messages boundary is enforced by application code |
| Untrusted filename or preview | Sanitize paths, contain writes and disable active content and remote preview requests | External apps receive a copy when the user explicitly exports |

## Vault lifecycle

The following is a proposed key hierarchy for review, not a production cryptographic specification.

1. Create a random vault root key with a maintained cryptographic library. Derive a wrapping key from the user's vault password with Argon2id, a random salt and versioned parameters benchmarked on both mobile platforms.
2. Use a library-supported authenticated wrapping mechanism to protect the root key independently with the password-derived key and a high-entropy recovery key. Ask the user to save the recovery key separately and confirm it.
3. Store versioned encrypted key envelopes with the required vault recovery records in Saved Messages after explicit consent. Explain that these records are mandatory for the proposed portable vault. If declined, leave Vault disabled. Never send an unwrapped key or password.
4. Protect each file with a fresh data key. Use a reviewed authenticated encryption format, with AES-256-GCM as the candidate for bounded records. Bind account, vault, file and format identity to the authenticated context. Use library-managed nonce handling and a reviewed streaming format for large files. Do not design a custom chunk cipher.
5. Store the wrapped file key and required parsing information with the encrypted payload so optional folder snapshots are never the only key source. Validate the full payload before exposing a completed file. Clean up failed temporary output.
6. On lock, close vault views, purge decrypted thumbnails and release key material where supported. Defer private backup while locked. A biometric shortcut may unlock protected local material but cannot replace a recovery secret on a new phone.

## Recovery and rotation

A working restore needs the Telegram account, intact payloads and key records, plus the vault password or recovery key. Neither secret alone recreates missing records. With the root key unlocked, a password change can replace its password wrapper. Older copied envelopes may still accept an old password. Treat actual key compromise as a separate rotation and re-encryption problem.

Optional organization backup must also support Normal-only users. Offer a separate recovery setup using the reviewed key-management service and a distinct catalog key. Keep vault fields under vault protection. Never downgrade to plaintext snapshots if setup is skipped.

## Review checklist

- Validate malformed headers, excessive key-derivation parameters, truncation, reordered segments and wrong-account payloads.
- Review OS backup exclusions, cache journals, screenshots, logs, native crash output and temporary exports.
- Test recovery on a second device before shipping. Verify that password loss and permanently missing records are explained accurately.
- Review libraries, pin dependencies, document format versions and arrange independent security review. No security audit is claimed.

Design references include [RFC 9106 on Argon2](https://www.rfc-editor.org/rfc/rfc9106.html) and [Tink's streaming AEAD guidance](https://developers.google.com/tink/streaming-aead).
