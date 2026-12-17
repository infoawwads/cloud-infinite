# Contributing to Cloud Infinite

[Documentation home](README.md)

The project is in design review. The most useful contributions now are questions about recovery, usability findings with synthetic examples and improvements to acceptance criteria. The maintainers have not selected a license. Please discuss substantial contributions before submitting code.

## Propose a change

1. Check [existing issues](https://github.com/infoawwads/cloud-infinite/issues) where available. Describe one user problem and what success looks like.
2. Identify the relevant requirement in the [SRS](SRS.md). Describe the impact on offline use, account isolation, data loss and recovery.
3. For a documentation change, make a focused branch in your fork. Update related diagrams, requirements and test cases together.
4. Preview Markdown on GitHub. Check links, diagram labels, mobile readability and consistency between Normal and Private Vault.
5. In the pull request, explain the change, evidence, unresolved questions and tests you did not run.

## Check the Dart prototype

Use Dart 3.11.5 from the repository root. The [CI workflow](.github/workflows/transfer-core.yml) runs the same checks for pushes to main and pull requests.

```sh
cd packages/transfer_core
dart pub get --enforce-lockfile
dart format --output=none --set-exit-if-changed .
dart analyze --fatal-infos
dart test
dart run example/main.dart
```

For a recovery bug, include the starting job phase, simulated provider reply, final phase and number of sends. Keep fake implementations in the example or tests so that the library stays independent of fixtures.

## Keep examples safe

Use fictional accounts and synthetic documents. Never include Telegram credentials, authorization codes, session databases, real message exports, vault keys or screenshots with private information. Follow [security reporting](SECURITY.md) for sensitive findings.

## Pull request checklist

- [ ] The change addresses one clear problem.
- [ ] Claims distinguish proposed behavior from verified results.
- [ ] Relevant requirement and test IDs agree.
- [ ] No real user data or credentials appear in the diff.
- [ ] Any new external dependency, permission or remote data flow is explained.
