# tiny-duration: an Apex verify demo

A tiny library (`parseDuration("1h30m")` → milliseconds) used to show [Apex verify](https://github.com/apex-engine-dev/apex-verify) on real pull requests.

Each demo pull request is an AI-style change to this library. The library's own tests pass on all of them. Apex verify writes checks from the pull request's description (never from the change), proves each one fails on the old code, and comments with its verdict.

See the [pull requests](../../pulls?q=is%3Apr) for the verdicts. The workflow is [.github/workflows/apex-verify.yml](.github/workflows/apex-verify.yml): eleven lines.
