# Contributing to `agy-plugins-pack`

Contributions are welcome! Whether you want to suggest a great open-source Google Antigravity plugin, bump a bundled version, or improve the cross-platform installers:

## Respecting Upstream Attribution

Every third-party plugin included in `plugins/` MUST:

1. Be distributed under a clear open-source license (MIT, Apache-2.0, BSD, GPL, etc.).
2. Preserve its original `LICENSE`, `SKILL_LICENSES.md`, and copyright headers unmodified.
3. Have complete attribution (`author`, `upstream`, `license`, `version`) recorded in `manifest.json` and `THIRD-PARTY-NOTICES.md`.
4. Contain zero user secrets, runtime `.git` directories, `node_modules`, `__pycache__`, or personal `config.json` files.

## Local Checks Before Opening a PR

```bash
npm run check
npm test
npm run pack:zip
```
