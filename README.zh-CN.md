<div align="center">

<img src="assets/banner.svg" alt="Antigravity Plugins Pack Banner" width="880" />

# Antigravity 插件全家桶 (`agy-plugins-pack`)

**Google Antigravity 一站式开源插件合集：集齐 11 款精选插件（界面美学、用量监控、省流护栏、工具加速、`SlashDeck` 命令面板、现代 Web 指南与 5 大官方科研套件），一条命令全量安装。**

[![Plugins](https://img.shields.io/badge/Plugins-11%20个插件打包-38bdf8?style=flat-square)](#包含插件清单)
[![Interactive Builder](https://img.shields.io/badge/在线勾选生成器-Live-0ea5e9?style=flat-square)](https://1pzd.github.io/agy-plugins-pack/)
[![Zero Deps](https://img.shields.io/badge/Dependencies-零%20npm%20依赖-34d399?style=flat-square)](#快速安装)
[![Platforms](https://img.shields.io/badge/Platforms-Windows%20%7C%20macOS%20%7C%20Linux-818cf8?style=flat-square)](#快速安装)
[![Pack License](https://img.shields.io/badge/打包脚本协议-Apache--2.0-f59e0b?style=flat-square)](LICENSE)

[English](README.md) · 简体中文 · [在线勾选安装](https://1pzd.github.io/agy-plugins-pack/) · [社区讨论](https://github.com/1pzd/agy-plugins-pack/discussions) · [第三方版权声明](THIRD-PARTY-NOTICES.md)

</div>

---

> [!IMPORTANT]
> **第三方开源内容声明（必读）**
>
> 除 **`agy-slash-deck`（SlashDeck）** 为本仓库维护者 [`1pzd`](https://github.com/1pzd/agy-slash-deck) 原创开发外，**`plugins/` 目录下的其余 10 个插件均完全归各自原作者或官方团队所有**（包括 `eosglyph` / `0DNANCY`、`yuhuan-dev`、`inkwhite`、`daoif`、`Google Chrome` 与 `Google DeepMind`），**并非本仓库作者原创**。
>
> 本仓库仅严格遵循各项目原开源协议（`MIT`、`Apache-2.0`、`GNU GPL-3.0`）进行原样打包与便捷安装聚合，**完整保留全部原作者署名、`LICENSE`、`SKILL_LICENSES.md` 与原仓库链接**。
>
> **请点击下表原仓库链接为原作者点亮 Star ⭐！** 如任何原作者希望更新版本或从合集中移除，请随时提 Issue，我们将立即处理。

---

## 为什么做这个合集仓库？

每次在新电脑重装 Google Antigravity 时，都要分别去找社区神仙插件、克隆不同仓库、再进市场点一遍安装，非常繁琐。

`agy-plugins-pack` 将目前常用的 **11 款插件（总计约 39.4 MB，免 `npm install`）** 干净打包进同一个仓库，并提供：

- **Windows / macOS / Linux 一行命令自动装齐**
- **双版本 Release ZIP 离线包**（`all` 全部 11 个 / `dev` 轻量 6 个开发效率插件，不含科研套件）
- **升级不覆盖个人配置**（自动保留你现有的 `config.json`、`notify.json` 等个人设置）
- **完整第三方原作者署名与许可追踪**：[`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md)

---

## 包含插件清单

### 核心界面、省流与开发效率套件（`--preset dev`，共 6 个）

| 插件目录 | 版本 | 原作者 / 上游仓库 | 开源协议 | 核心作用 |
| :--- | :---: | :--- | :---: | :--- |
| **[`agy-claude-studio`](plugins/agy-claude-studio)** | `2.3.0` | **eosglyph**（Fork 自 **0DNANCY**）· [GitHub](https://github.com/eosglyph/agy-claude-studio) | MIT | Antigravity 原生美化：Claude 暖灰/黑曜石配色、毛玻璃、Gemini 4 元素周期表选择器、像素螃蟹 Clawd、Swarm 汉化与任务手机推送 |
| **[`usage-monitor`](plugins/usage-monitor)** | `1.5.9` | **yuhuan-dev** · [GitHub](https://github.com/yuhuan-dev/antigravity-usage-monitor) | **GPL-3.0** | 实时监控输出速度、TTFT 首字延迟、上下文占用率、模型配额池与历史 Token 账单统计侧边栏 |
| **[`agy-fast`](plugins/agy-fast)** | `0.3.4` | **inkwhite** (`INK-Q`) · [GitHub](https://github.com/INK-Q/agy-fast) | MIT | MCP 批量搜索、原子多文件编辑、符号精读与并发命令检查，大幅降低工具调用延迟 |
| **[`agy-tokless`](plugins/agy-tokless)** | `0.5.5` | **daoif** · [GitHub](https://github.com/daoif/tokless) | MIT | 代码语法骨架提取、按符号抗漂移切片、轻量净身子代理与 Prefix Cache / MCP 底座税账单审计 |
| **[`agy-slash-deck`](plugins/agy-slash-deck)** *(本人原创)* | `1.1.1` | **1pzd** · [GitHub](https://github.com/1pzd/agy-slash-deck) | Apache-2.0 | 边框快捷键（`Alt + /`）一键展开全部 `/` 斜杠命令的多语言中文详解，支持搜索、收藏与一键调用 |
| **[`modern-web-guidance-plugin`](plugins/modern-web-guidance-plugin)** | `0.0.195` | **Google Chrome** & Edge 社区 · [GitHub](https://github.com/GoogleChrome/modern-web-guidance) | Apache-2.0 | Google Chrome 官方现代 Web 最佳实践与 Chrome Manifest V3 扩展开发技能集 |

### 官方科研技能套件（`--preset science`，共 5 个）

| 插件目录 | 版本 | 原作者 / 上游仓库 | 开源协议 | 核心作用 |
| :--- | :---: | :--- | :---: | :--- |
| **[`science-overview`](plugins/science-overview)** | `1.0.0` | **Google DeepMind** · [science-skills](https://github.com/google-deepmind/science-skills) | Apache-2.0 | Antigravity for Science 官方科学套件总览与功能引导 |
| **[`chemistry`](plugins/chemistry)** | `1.0.2` | **Google DeepMind** & 贡献者 · [science-skills](https://github.com/google-deepmind/science-skills) | Apache-2.0 | RDKit 化学信息学、2D 反应机理绘制、协同折叠、ChEMBL 与 PubChem 分子检索 |
| **[`genomics`](plugins/genomics)** | `1.0.2` | **Google DeepMind** & 贡献者 · [science-skills](https://github.com/google-deepmind/science-skills) | Apache-2.0 | AlphaGenome 变异预测、ClinVar、gnomAD、Ensembl、GTEx 与 OpenTargets 基因组学工具 |
| **[`scientific-literature`](plugins/scientific-literature)** | `1.0.2` | **Google DeepMind** & 贡献者 · [science-skills](https://github.com/google-deepmind/science-skills) | Apache-2.0 | arXiv、bioRxiv/medRxiv、EuropePMC、OpenAlex、ClinicalTrials.gov、openFDA 与古籍分析 |
| **[`structural-biology`](plugins/structural-biology)** | `1.0.2` | **Google DeepMind** & 贡献者 · [science-skills](https://github.com/google-deepmind/science-skills) | Apache-2.0 | AlphaFold DB、交互式 Mol* 3D 结构浏览器、PyMOL、PDB、UniProt、STRING 与 Reactome |

---

## 快速安装

所有插件均安装至 `~/.gemini/config/plugins/<plugin-id>/`，**无需执行 `npm install`**。

### 方式一：一行命令远程安装（推荐）

**Windows (PowerShell)：**
```powershell
# 一键安装全部 11 个插件
irm https://raw.githubusercontent.com/1pzd/agy-plugins-pack/main/install.ps1 | iex

# 仅安装 6 个日常开发/界面/提效插件（跳过 5 个科研插件）：
$env:AGY_PRESET = "dev"; irm https://raw.githubusercontent.com/1pzd/agy-plugins-pack/main/install.ps1 | iex
```

**macOS / Linux (`sh`)：**
```bash
# 一键安装全部 11 个插件
curl -fsSL https://raw.githubusercontent.com/1pzd/agy-plugins-pack/main/install.sh | sh

# 仅安装 6 个日常开发/界面/提效插件：
AGY_PRESET=dev curl -fsSL https://raw.githubusercontent.com/1pzd/agy-plugins-pack/main/install.sh | sh
```

### 方式二：下载离线 ZIP 包解压即用

前往 [GitHub Releases](https://github.com/1pzd/agy-plugins-pack/releases/latest) 下载：
- **`agy-plugins-pack-all.zip`** —— 全部 11 个插件
- **`agy-plugins-pack-dev.zip`** —— 仅 6 个开发/界面/提效插件

直接将压缩包内容解压到你的 Antigravity 插件目录即可（Windows：`%USERPROFILE%\.gemini\config\plugins\`；macOS / Linux：`~/.gemini/config/plugins/`）。

### 方式三：Git 克隆后按需挑选安装（`Node.js >= 18`）

```bash
git clone --depth 1 https://github.com/1pzd/agy-plugins-pack.git
cd agy-plugins-pack

node scripts/install.mjs --list                       # 查看全部 11 个插件详情
node scripts/install.mjs                              # 安装全部 11 个插件
node scripts/install.mjs --preset dev                 # 仅安装 6 个开发效率插件
node scripts/install.mjs --only agy-slash-deck,agy-fast
node scripts/install.mjs --skip chemistry,genomics
node scripts/install.mjs --uninstall agy-tokless      # 卸载指定插件
```

---

## 安装后注意事项

1. **开启调试端口启动 Antigravity**：为 Antigravity 桌面快捷方式加上 `--remote-debugging-port=0`，`Claude Studio` 与 `SlashDeck` 的界面注入和边框快捷按钮才能自动生效。
2. **重启 Antigravity / 新开对话**：确保 `agy-fast`、`usage-monitor`、`structural-biology` 的 MCP 工具与 `SessionStart` 钩子正确挂载。
3. **升级不丢配置**：`scripts/install.mjs` 默认会保留你本地已有的 `config.json`、`notify.json`、`notify-state.json`（如需强制覆盖可加 `--force`）。
4. **若个别运行中文件提示占用（Windows `EPERM`）**：先完全退出 Antigravity 桌面端，再执行一次安装命令即可完成热文件更新。

---

## 本地校验与打包命令

```bash
npm run check     # 校验 11 个插件目录与 manifest
npm test          # 运行完整测试（清单、版权文件检查、模拟安装与 ZIP 解压）
npm run pack:zip  # 本地重新生成 all.zip / dev.zip 与 SHA256SUMS.txt
```

## 开源许可说明

- 本仓库自编安装脚本、打包工具与说明文档（`scripts/`、`manifest.json`、`install.*`、`README*`）基于 [Apache License 2.0](LICENSE) 发布。
- `plugins/` 目录下的所有插件均保留其原作者版权与各自开源协议（`MIT`、`Apache-2.0`、`GNU GPL-3.0`），详情见 [`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md)。
