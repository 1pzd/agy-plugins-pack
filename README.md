<div align="center">

<img src="assets/banner.svg" alt="Antigravity Plugins Pack Banner" width="880" />

# Antigravity Plugins Pack (`agy-plugins-pack`)

**11-in-1 curated plugin collection for Google Antigravity — UI aesthetics, usage & quota telemetry, token & speed optimizers, `SlashDeck`, modern web guidance, and DeepMind science suites in a single one-command install.**

[![Plugins](https://img.shields.io/badge/Plugins-11%20Bundled-38bdf8?style=flat-square)](#whats-included)
[![Interactive Builder](https://img.shields.io/badge/Interactive%20Builder-Live-0ea5e9?style=flat-square)](https://1pzd.github.io/agy-plugins-pack/)
[![Zero Deps](https://img.shields.io/badge/Dependencies-Zero%20npm%20install-34d399?style=flat-square)](#quick-install)
[![Platforms](https://img.shields.io/badge/Platforms-Windows%20%7C%20macOS%20%7C%20Linux-818cf8?style=flat-square)](#quick-install)
[![Pack License](https://img.shields.io/badge/Pack%20Scripts-Apache--2.0-f59e0b?style=flat-square)](LICENSE)

English · [简体中文](README.zh-CN.md) · [Interactive Builder](https://1pzd.github.io/agy-plugins-pack/) · [Discussions](https://github.com/1pzd/agy-plugins-pack/discussions) · [Third-Party Notices](THIRD-PARTY-NOTICES.md)

</div>

---

> [!IMPORTANT]
> **Third-Party Content & Attribution Notice**
>
> Except for **`agy-slash-deck` (SlashDeck)** created by [`1pzd`](https://github.com/1pzd/agy-slash-deck), **all other 10 plugins in `plugins/` are third-party or official open-source works created and owned by their respective authors and teams** (`eosglyph` / `0DNANCY`, `yuhuan-dev`, `inkwhite`, `daoif`, `Google Chrome`, and `Google DeepMind`), NOT authored by the maintainer of this repository.
>
> Every plugin keeps its original directory, `LICENSE`, `SKILL_LICENSES.md`, and copyright notice intact under its original license (`MIT`, `Apache-2.0`, or `GNU GPL-3.0`). **Please visit and star the upstream repositories below!** If any author wishes to update or remove their plugin from this bundle, please open an issue.

---

## Why This Bundle?

Setting up a fresh **Google Antigravity** environment usually means hunting down community GitHub repos, cloning multiple directories, installing Marketplace packs one by one, and checking compatibility.

`agy-plugins-pack` bundles **11 battle-tested plugins (~39.4 MB total, zero `npm install` needed)** into a single repository with:

- **One-line remote installers** (`install.ps1` / `install.sh`)
- **Prebuilt ZIP packs** (`all` 11 plugins or `dev` 6 lightweight plugins without science suites)
- **Non-destructive upgrades** (automatically preserves existing user configs like `config.json` and `notify.json`)
- **Full upstream credits & licenses** in [`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md)

---

## What's Included

### Core UI, Efficiency & Web (`--preset dev`, 6 plugins)

| Plugin | Version | Author / Upstream | License | What It Does |
| :--- | :---: | :--- | :---: | :--- |
| **[`agy-claude-studio`](plugins/agy-claude-studio)** | `2.3.0` | **eosglyph** (forked from **0DNANCY**) · [GitHub](https://github.com/eosglyph/agy-claude-studio) | MIT | Claude & Obsidian UI themes, glassmorphism, Gemini 4 Periodic Table selector, Clawd mascot, 5-language Swarm localization & mobile push alerts |
| **[`usage-monitor`](plugins/usage-monitor)** | `1.5.9` | **yuhuan-dev** · [GitHub](https://github.com/yuhuan-dev/antigravity-usage-monitor) | **GPL-3.0** | Live token speed, TTFT, context window usage, quota pools & historical usage telemetry sidecar |
| **[`agy-fast`](plugins/agy-fast)** | `0.3.4` | **inkwhite** (`INK-Q`) · [GitHub](https://github.com/INK-Q/agy-fast) | MIT | Batched search, atomic multi-hunk edits, symbol-aware slice reading, concurrent checks & session snapshots via MCP |
| **[`agy-tokless`](plugins/agy-tokless)** | `0.5.5` | **daoif** · [GitHub](https://github.com/daoif/tokless) | MIT | AST code skeletonizer (`repo-skeleton`), symbol slicing, stripped subagents & Prefix Cache / MCP audit (`agy-audit`) |
| **[`agy-slash-deck`](plugins/agy-slash-deck)** *(First-party)* | `1.1.1` | **1pzd** · [GitHub](https://github.com/1pzd/agy-slash-deck) | Apache-2.0 | Border shortcut button (`Alt + /`) expanding a searchable 5-language catalog of all `/slash` commands with 1-click insert/run |
| **[`modern-web-guidance-plugin`](plugins/modern-web-guidance-plugin)** | `0.0.195` | **Google Chrome** & Edge Community · [GitHub](https://github.com/GoogleChrome/modern-web-guidance) | Apache-2.0 | Up-to-date modern web platform best practices and Chrome Manifest V3 extension skills |

### Official Antigravity Science Suites (`--preset science`, 5 plugins)

| Plugin | Version | Author / Upstream | License | What It Does |
| :--- | :---: | :--- | :---: | :--- |
| **[`science-overview`](plugins/science-overview)** | `1.0.0` | **Google DeepMind** · [science-skills](https://github.com/google-deepmind/science-skills) | Apache-2.0 | Overview & highlights of the Antigravity for Science skill collection |
| **[`chemistry`](plugins/chemistry)** | `1.0.2` | **Google DeepMind** & Contributors · [science-skills](https://github.com/google-deepmind/science-skills) | Apache-2.0 | RDKit cheminformatics, 2D reaction mechanisms, cofolding, ChEMBL & PubChem tools |
| **[`genomics`](plugins/genomics)** | `1.0.2` | **Google DeepMind** & Contributors · [science-skills](https://github.com/google-deepmind/science-skills) | Apache-2.0 | AlphaGenome variant effect prediction, ClinVar, gnomAD, Ensembl, GTEx & OpenTargets |
| **[`scientific-literature`](plugins/scientific-literature)** | `1.0.2` | **Google DeepMind** & Contributors · [science-skills](https://github.com/google-deepmind/science-skills) | Apache-2.0 | arXiv, bioRxiv/medRxiv, EuropePMC, OpenAlex, ClinicalTrials.gov, openFDA & epigraphy search |
| **[`structural-biology`](plugins/structural-biology)** | `1.0.2` | **Google DeepMind** & Contributors · [science-skills](https://github.com/google-deepmind/science-skills) | Apache-2.0 | AlphaFold DB, interactive Mol* 3D viewer, PyMOL, PDB, UniProt, STRING & Reactome |

---

## Quick Install

All plugins install into `~/.gemini/config/plugins/<plugin-id>/` with **zero npm dependencies**.

### Option 1: One-Line Remote Install (Recommended)

**Windows (PowerShell):**
```powershell
# Install all 11 plugins
irm https://raw.githubusercontent.com/1pzd/agy-plugins-pack/main/install.ps1 | iex

# Or install only the 6 core UI/dev/speed plugins (skip science suites):
$env:AGY_PRESET = "dev"; irm https://raw.githubusercontent.com/1pzd/agy-plugins-pack/main/install.ps1 | iex
```

**macOS / Linux (`sh`):**
```bash
# Install all 11 plugins
curl -fsSL https://raw.githubusercontent.com/1pzd/agy-plugins-pack/main/install.sh | sh

# Or install only the 6 core UI/dev/speed plugins:
AGY_PRESET=dev curl -fsSL https://raw.githubusercontent.com/1pzd/agy-plugins-pack/main/install.sh | sh
```

### Option 2: Download Release ZIP

Download from [GitHub Releases](https://github.com/1pzd/agy-plugins-pack/releases/latest):
- **`agy-plugins-pack-all.zip`** — All 11 plugins
- **`agy-plugins-pack-dev.zip`** — 6 core UI/dev/efficiency/web plugins

Extract directly into your Antigravity plugins folder (`~/.gemini/config/plugins/` on macOS/Linux, `%USERPROFILE%\.gemini\config\plugins\` on Windows).

### Option 3: Git Clone & Selective CLI (`Node.js >= 18`)

```bash
git clone --depth 1 https://github.com/1pzd/agy-plugins-pack.git
cd agy-plugins-pack

node scripts/install.mjs --list                       # Inspect all 11 plugins
node scripts/install.mjs                              # Install all 11 plugins
node scripts/install.mjs --preset dev                 # Install 6 dev/UI/speed plugins
node scripts/install.mjs --only agy-slash-deck,agy-fast
node scripts/install.mjs --skip chemistry,genomics
node scripts/install.mjs --uninstall agy-tokless      # Remove specific plugin
```

---

## Post-Install Notes

1. **Launch Antigravity Desktop with remote debugging enabled** (`--remote-debugging-port=0`) so `Claude Studio` (`agy-claude-studio`) and `SlashDeck` (`agy-slash-deck`) can attach their UI overlays automatically.
2. **Restart Antigravity** (or start a new session) so MCP tools (`agy-fast`, `usage-monitor`, `structural-biology`) and hooks (`agy-fast` SessionStart) register cleanly.
3. **Optional `agy-tokless` global CLI**: If you want `tokless` / `repo-skeleton` / `agy-audit` directly on PATH, you can link `~/.gemini/config/plugins/agy-tokless` (`npm link` inside that folder) or run it via `node` as configured in its `rules/AGENTS.md`.
4. **Already customized Claude Studio?** `scripts/install.mjs` preserves existing `config.json`, `notify.json`, and `notify-state.json` unless `--force` is passed.

---

## Verification & Local Packaging

```bash
npm run check     # Verify all 11 plugin manifests in plugins/
npm test          # Run automated validation, installer & ZIP tests
npm run pack:zip  # Build dist/agy-plugins-pack-all.zip & dev.zip + SHA256SUMS.txt
```

## License

- **Pack scripts, manifest, and curation docs** (`scripts/`, `manifest.json`, `install.*`, `README*`): Licensed under [Apache License 2.0](LICENSE) by `1pzd`.
- **Bundled plugins** (`plugins/*`): Each subdirectory retains the original author's copyright and open-source license (`MIT`, `Apache-2.0`, or `GNU GPL-3.0`). See [`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md).
