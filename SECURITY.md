# Security Policy

This project does not currently have a backend or production data store. Security work still matters because contributors may add file import, save-game handling, generated data and deployment automation later.

## Reporting Issues

For now, open a private report with the maintainers before publishing details publicly. If GitHub Security Advisories are enabled for the repository, use that channel.

Do not attach proprietary game files, ISO images, extracted databases or private credentials to reports.

## Current Security Expectations

- Do not use `eval` or dynamic code execution for saves, fixtures or user-provided data.
- Validate imported JSON at the boundary before using it.
- Keep save formats versioned once save/load exists.
- Do not commit tokens, private keys or local deployment credentials.
- Do not add dependencies with unclear maintenance or license status without discussion.
- Keep original-game artifacts out of Git and out of browser runtime code.

## Supported Versions

The project is pre-release. Security fixes should target `master` until a release branch policy exists.
