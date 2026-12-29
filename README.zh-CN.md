<p align="center">
  <img src="assets/hero.svg" alt="Lodestar UI — 为界面决策指明方向的指引星。面向 AI agent 的跨平台 UX/UI 设计知识库。" width="100%" />
</p>

<p align="center">
  <a href="LICENSE"><img alt="MIT 许可证" src="https://img.shields.io/badge/license-MIT-1f6feb?labelColor=0d1a3a" /></a>
  <a href="https://agentskills.io"><img alt="兼容 Agent Skills" src="https://img.shields.io/badge/Agent%20Skills-compatible-2ea44f?labelColor=0d1a3a" /></a>
  <img alt="40 个参考文件" src="https://img.shields.io/badge/references-40-1f6feb?labelColor=0d1a3a" />
  <img alt="来源核查于 2026 年 12 月" src="https://img.shields.io/badge/sources-Dec%202026-6f42c1?labelColor=0d1a3a" />
</p>

<p align="center">
  <a href="README.md">English</a> ·
  <a href="README.ru.md">Русский</a> ·
  <a href="README.be.md">Беларуская</a> ·
  <a href="README.uk.md">Українська</a> ·
  <a href="README.kk.md">Қазақша</a> ·
  <a href="README.pl.md">Polski</a> ·
  <a href="README.zh-CN.md"><b>简体中文</b></a> ·
  <a href="README.hi.md">हिन्दी</a>
</p>

**Lodestar UI** 是一个免费、开源的 [Agent Skill](https://agentskills.io)，为 AI 编程 agent 赋予资深产品设计师、设计系统工程师和无障碍专家的判断力。

无需运行服务器，无需 API key，也无需配置 MCP——只需要你的 agent 在设计前读一读 Markdown。一个核心 `SKILL.md`，加上 **38 篇深度参考和 2 份来源映射**，覆盖 Apple HIG、Material 3 / M3 Expressive、Fluent 2、Web、WCAG 2.2、生产级工艺与反 AI 味、UX 写作、AI 与 agentic UX、研究、设计系统，以及从结账到离线的各类领域指南。

它支持 Claude Code、Codex、OpenCode、Google Antigravity、DeepSeek Harness、Hermes Agent、Cursor、Gemini CLI、GitHub Copilot 以及[另外 70+ 个 harness](https://github.com/vercel-labs/skills/blob/main/docs/agents.md)。

> **最终效果：** 你的 agent 交付的界面经得起推敲——契合平台规范，默认无障碍可用，文案真实，每个状态都考虑周全，视觉风格经过有意设计，而非训练数据算出的平均值。

## 一行命令开始

```bash
# macOS / Linux
curl -fsSL https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.sh | sh

# Windows PowerShell
irm https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.ps1 | iex
```

安装脚本会直接从 GitHub 拉取最新版 skill，并复制到你机器上所有受支持的 harness（Claude Code、Codex、OpenCode、Google Antigravity、DeepSeek Harness、Hermes Agent，以及共享的 `~/.agents/skills` 目录）。无需 Node.js，重复运行即可更新 skill。更想用 `skills` CLI、项目内安装、只装到单个 harness，或者 Claude Code 插件？[查看所有安装方式 ↓](#install)

---

## 为什么它不一样

很多 agent 都能做出看起来还不错的界面。Lodestar UI 关注的是界面背后的决策——以及在写第一行 CSS 之前就要做出的那些决策。

- **先有上下文，再有像素。** 这个 skill 会先构建一个小型上下文包：用户与任务、视觉方向、经过校验的 token、真实内容。这样输出就不会塌缩成千篇一律的无衬线字体 + 高亮强调色模板。
- **规则有据可查。** 每项决策都会注明来源——“Apple HIG › Materials”“Material 3 › Buttons”“WCAG 2.2 SC 2.4.11”、NN/g 研究——而作者归纳的启发式规则会标注为 *Synthesis*。绝不杜撰标准。
- **完整的状态空间。** 默认、悬停、聚焦、按下、选中、禁用、加载中、空状态、部分数据、错误、离线、无权限、长文本、200% 文本、RTL、深色模式、高对比度、减弱动态效果。
- **形成闭环，而非一次性效果图。** 生成 → 对照锚定评分细则评审 → 修正 → 再次验证。这个 skill 把“完成”定义为通过检查清单和生产发布门禁，而不是产出一张漂亮的截图。
- **准则冲突时，优先级清晰。** 无障碍、安全与法律合规 → 用户目标与同意 → 平台惯例 → 产品一致性 → 品牌与美学。
- **默认保持最新。** 来源已于 **2026 年 12 月**核查，附有有效链接，并提供一份溯源映射，说明哪些内容植根于外部研究、哪些是作者编写的工作流指南。

---

<a id="examples"></a>

## 实际效果

相同的提示词、相同的模型、全新的上下文——而且**任务简报中没有任何设计术语或暗示**。四个 subagent 收到了两个普通的请求：为 PulseBoard 做一个落地页，为 Relay 做一个仪表盘。一组加载了 Lodestar UI；另一组则被要求不要使用任何 skill，也不得读取本仓库。之后没有对 HTML 文件做任何编辑。

差异有意按照普通访客的真实体验方式来呈现：带编号的标注指向屏幕上的具体细节，下面的表格则用平实的语言解释这些细节为何重要。提示词、原始文件、截图和局限性说明见 [`examples/`](examples/README.md)。

### 1 · PulseBoard 落地页：它能赢得你的信任吗？

<p align="center">
  <a href="examples/compare/pulseboard-comparison.png"><img src="examples/compare/pulseboard-comparison.png" alt="PulseBoard 落地页的并排对比：左侧为未使用 skill，右侧为使用 Lodestar UI。标注 1 指出左侧虚构的评分和 logo，对照右侧的“示例数据”标签；标注 2 指出泛泛而谈的洞察，对照具体的行动清单。" width="100%" /></a>
</p>

| # | 普通访客会注意到什么 | 未使用 skill | 使用 Lodestar UI |
|---|---|---|---|
| **1** | **这些证明可信吗？** | 五星——“4.9/5，来自 380+ 位店主”——外加“深受 2,400+ 家店铺、工作室和咖啡馆信赖”、六个客户 logo 和一个绿色的 **实时** 徽章。这一切都是为一个虚构产品编造出来的。 | 没有虚构的评分、评价或客户 logo。仪表盘上标有 **示例数据**，页脚也说明 PulseBoard 是虚构的，每个数字都只是示例。 |
| **2** | **预览能体现真实价值吗？** | 一张看起来不错的营收图表和一句泛泛而谈的建议：“复购订单增长了 22%”。 | 一份完整演示的“周一简报”，说明发生了什么变化以及原因，然后给出具体的下一步行动——“周三前补订燕麦奶”“从周六广告预算中挪出 $60”——涉及金额 $340。 |
| | **定价是否清楚？** | 三档方案藏在一个月付/年付切换开关后面；续费和数据归属的细节则散落在更下方。 | 两种价格并排展示（例如 $29/mo，或按年计费 $24/mo），以美元计价、按企业计费、不含税，14 天试用，取消与导出条款用直白的语言写明。 |

大图：[未使用 skill](examples/pulseboard/without-skill.png) · [使用 Lodestar UI](examples/pulseboard/with-skill.png) · 完整页面：[未使用](examples/pulseboard/without-skill-full.jpg) / [使用](examples/pulseboard/with-skill-full.jpg) · 源 HTML 位于 [`examples/pulseboard/`](examples/pulseboard/)。

### 2 · Relay 客服支持仪表盘：数字墙，还是行动的地方？

<p align="center">
  <a href="examples/compare/relay-comparison.png"><img src="examples/compare/relay-comparison.png" alt="Relay 客服支持仪表盘的并排对比：左侧为未使用 skill，右侧为使用 Lodestar UI。标注 1 指出泛泛的问候语，对照清晰的“7 张工单需要处理”页头；标注 2 指出只有裸数字的 KPI 卡片，对照带目标和样本量的指标；标注 3 指出未标注的演示数据，对照清晰可见的“示例数据”和“演示工作区”标签。" width="100%" /></a>
</p>

| # | 普通访客会注意到什么 | 未使用 skill | 使用 Lodestar UI |
|---|---|---|---|
| **1** | **我应该先做什么？** | 一句“早上好，Maya”加四个醒目的大号平均数值；真正的队列从它们下面才开始。 | 页头直接挑明：**“现在有 7 张工单需要处理。”** 工单队列是屏幕上的主体，已超时和紧急的工单排在最前面。 |
| **2** | **这些数字有意义吗？** | “128 张未关闭工单”“2m 14s”“94.2%”“91.2%”，配上绿色/红色箭头——但大多数数字既没有目标值，也没有样本量，更没有说明“是在跟什么相比？”。 | 每个指标都附有目标、统计周期和样本：“2m 34s · 目标 ≤ 4m · 今日 168 条回复”；“92% · 目标 ≥ 90% · 376 条回复中有 214 条”；“94.6% · 目标 ≥ 95% · 168 条中有 159 条达标”。 |
| **3** | **这是真实数据吗？** | 有具体名称的工作区、团队和客服人员，看起来像在实时运营；没有任何地方说明这是演示数据。 | 标题旁标有 **示例数据**，侧边栏也写着“演示工作区——仅含示例数据，不含任何真实客户记录。” |

两个仪表盘都能在 1440×1000 的单屏内完整显示。使用 skill 的一组还主动加入了可用的深色主题和高对比度支持：[查看附带的深色模式对比](examples/compare/relay-dark-comparison.png)。

**坦率地说：** 基线并不是一个刻意示弱的稻草人——它是一张扎实、好看的页面。这个 skill 改变的是页面*真正做的事*：用诚实的示例数据取代编造的佐证，把数字变成有目标、有上下文支撑的决策，并且会检查自己的产出（以 PulseBoard 为例：在 1440px 和 390px 下 axe-core 0 项违规，低至 320px 仍无水平溢出，并测试了表单的校验、加载和成功状态）。每组仅运行一次，这只是一次演示，而非基准测试；提示词、agent 报告和局限性说明见 [`examples/README.md`](examples/README.md)。

---

<a id="usage"></a>

## 你可以让它做什么

安装完成后，只要任务涉及 UI 或 UX，这个 skill 就会自动触发。你也可以直接调用它：

- **OpenCode** — 提及 `@lodestar-ui`，或直接问一个设计问题；`skill` 工具会加载它。
- **Claude Code** — `/lodestar-ui`（skill 安装）或 `/lodestar-ui:lodestar-ui`（插件）。
- **Antigravity / Hermes Agent** — `/lodestar-ui`。
- **Codex / DeepSeek Harness / 其他** — 用自然语言直接提问即可。

| 向你的 agent 提问 | 你会得到什么 |
|---|---|
| 为 iOS 设计一个带 Apple Pay、已保存银行卡和地址表单的结账页面。 | 一份页面规范：布局、状态、token、VoiceOver 标签，以及每项选择背后的平台规则。 |
| 审查这个仪表盘的 UX 问题以及 WCAG 2.2 AA 违规项。 | 一份按严重程度分级的审查报告（Blocker / High / Medium / Low），附规则引用和具体修复方案。 |
| 为“团队成员”页面编写空状态、加载中、错误和无权限状态。 | 每种状态都有真实可用的文案和布局——而不是“出了点问题”这类占位文案。 |
| 给我一份 Android 上 FilterChip 的组件规范：变体、状态、键盘交互、TalkBack、token。 | 组件结构、所有状态、交互、无障碍语义、动效和 token 引用。 |
| 审查这段微文案，重写其中的错误提示和按钮文案。 | 一张“上下文 / 当前文案 / 重写文案”表格，附修改理由和字符数。 |
| 为一个能发送邮件和编辑文件的 AI agent 设计审批流程。 | 包含确认、撤销/取消、审计追踪和人工介入机制的 agentic UX。 |
| 使用我们 `DESIGN.md` 中的 token 设计一个生产级分析仪表盘，避免千篇一律的 AI 仪表盘观感。 | 一份决策优先的仪表盘方案、图表选型、密度规则、状态设计，以及反 AI 味点评。 |
| 设计一个有真实佐证和透明定价支撑的 SaaS 落地页与定价页。 | 页面结构、hero 区/CTA 规则、对比表、定价披露、FAQ，以及公开页面质量检查。 |
| 根据电商商品发现相关研究证据，重新设计这个商品详情页。 | 覆盖搜索、筛选维度、变体、评价、配送和移动端表现的 PDP/类目页审查。 |
| 为我们的 API 编写开发者文档和 CLI 错误输出。 | 基于 Diátaxis 的信息架构、任务/API 参考结构、无障碍代码块和切实有用的错误文案。 |

---

<a id="install"></a>

## 安装与更新

### 方式 1 — 一行安装脚本（推荐 · 无需 Node.js）

```bash
# macOS / Linux
curl -fsSL https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.sh | sh

# Windows PowerShell
irm https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.ps1 | iex
```

安装脚本会从 GitHub 获取最新版 Lodestar UI，并把 skill 复制到所有受支持的 harness：Claude Code、Codex、OpenCode、Google Antigravity、DeepSeek Harness (DSH)、Hermes Agent，以及通用的 `.agents/skills` 目录。随时重新运行即可更新；旧副本会被干净地替换。

```bash
# macOS / Linux — choose harnesses, project scope, custom dirs, or preview
curl -fsSL https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.sh | sh -s -- --harness claude-code,codex,opencode,dsh
curl -fsSL https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.sh | sh -s -- --project --harness all
curl -fsSL https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.sh | sh -s -- --dir ./my-skills --dry-run
```

```powershell
# Windows — download install.ps1 for flags, or preset options via environment variables
.\install.ps1 --project --harness opencode,claude-code
$env:LODESTAR_HARNESS = 'claude-code,dsh'; irm https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.ps1 | iex
```

| 安装位置 | 路径 |
|---|---|
| Claude Code | `~/.claude/skills/lodestar-ui` |
| Codex + 通用 `.agents` | `~/.agents/skills/lodestar-ui` |
| OpenCode | `~/.config/opencode/skills/lodestar-ui` |
| Google Antigravity | `~/.gemini/config/skills/lodestar-ui` |
| DeepSeek Harness (DSH) | `~/.dsh/skills/lodestar-ui` |
| Hermes Agent | `~/.hermes/skills/lodestar-ui` |

<details>
<summary><b>更多安装方式：skills CLI、Claude Code 插件、OpenCode 目录、手动复制，或从源码运行 CLI</b></summary>

### 方式 2 — 通用 Agent Skills CLI（78+ 个 harness）

支持 Claude Code、Codex、OpenCode、Antigravity、Hermes Agent、Cursor、Gemini CLI、GitHub Copilot、Cline、Windsurf、Zed、Roo Code、Amp、Kiro、Warp、Qwen Code 以及[另外 70+ 个 harness](https://github.com/vercel-labs/skills/blob/main/docs/agents.md)。需要 Node.js 22.20+。

```bash
# Auto-detect installed agents, install globally
npx skills add ItsVilax/lodestar-ui -g

# Install globally into every agent the CLI supports
npx skills add ItsVilax/lodestar-ui -g --agent '*' -y

# Or pick your harnesses explicitly
npx skills add ItsVilax/lodestar-ui -g -a claude-code -a codex -a opencode -a antigravity -a hermes-agent -y

# Project-local instead of global: drop -g
npx skills add ItsVilax/lodestar-ui -a claude-code -y
```

- Windows 提示：如果无法创建符号链接，请加上 `--copy`（`npx skills add ItsVilax/lodestar-ui -g -a claude-code --copy -y`）。
- 更新：`npx skills update -g`。移除：`npx skills remove lodestar-ui -g -a claude-code`。

### 方式 3 — Claude Code 原生插件市场

```bash
claude plugin install lodestar-ui --marketplace ItsVilax/lodestar-ui
```

或者在 Claude Code 中执行：

```text
/plugin marketplace add ItsVilax/lodestar-ui
/plugin install lodestar-ui@lodestar
```

插件带命名空间，因此调用方式是 `/lodestar-ui:lodestar-ui`。如果你更想用简洁的 `/lodestar-ui` 命令，请使用方式 1 或 2。

### 方式 4 — OpenCode 远程目录（通过 `opencode.jsonc` 自动同步）

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "skills": [
    "https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/catalog/"
  ]
}
```

OpenCode 会先获取 `catalog/index.json`，再获取 `catalog/lodestar-ui/*`（共 41 个文件）。条目中带有 `version`；提升版本号即可刷新缓存副本。

### 方式 5 — 手动复制

将 `skills/lodestar-ui/` 复制到你所用 harness 的 skills 目录：

```text
Claude Code        ~/.claude/skills/lodestar-ui/            (or .claude/skills/)
Codex              ~/.agents/skills/lodestar-ui/            (or .agents/skills/)
OpenCode           ~/.config/opencode/skills/lodestar-ui/   (or .opencode/skills/)
Antigravity        ~/.gemini/config/skills/lodestar-ui/     (or .agents/skills/)
DeepSeek Harness   ~/.dsh/skills/lodestar-ui/               (or .dsh/skills/)
Hermes Agent       ~/.hermes/skills/lodestar-ui/            (or .agents/skills/)
Universal          ~/.agents/skills/lodestar-ui/
```

### 方式 6 — 从克隆仓库运行安装 CLI（Node.js 18+）

`bin/lodestar-ui.mjs` 中的 CLI 没有任何依赖。克隆仓库后可直接运行：

```bash
git clone https://github.com/ItsVilax/lodestar-ui.git
cd lodestar-ui

node bin/lodestar-ui.mjs install
node bin/lodestar-ui.mjs install --harness claude-code,codex,opencode,dsh
node bin/lodestar-ui.mjs install --project --harness all
node bin/lodestar-ui.mjs install --dir ./my-skills
node bin/lodestar-ui.mjs status
node bin/lodestar-ui.mjs remove --harness claude-code
```

> **注意：** `lodestar-ui` npm 包已在本仓库中准备好，但尚未发布到公共 npm registry——在发布之前，请使用上面的 GitHub 安装方式。

</details>

<details>
<summary><b>Harness 支持矩阵（Claude Code、Codex、OpenCode、Cursor、Gemini CLI、Copilot 以及另外 70+ 个）</b></summary>

下表中，`--harness <id>` 是两种一行安装脚本共用的参数，`-a <id>` 是 `npx skills add ItsVilax/lodestar-ui -g -a <id> -y` 的简写形式。Harness ID：`claude-code`、`codex`、`opencode`、`antigravity`、`dsh`、`hermes`、`agents`。

| Harness | 安装方式 | 全局位置 | 说明 |
|---|---|---|---|
| **Claude Code** | `--harness claude-code` · `-a claude-code` · 或使用插件 | `~/.claude/skills/lodestar-ui` | 插件 → `/lodestar-ui:lodestar-ui`；skill → `/lodestar-ui` |
| **OpenAI Codex** | `--harness codex` · `-a codex` | `~/.agents/skills/lodestar-ui` | 从跨工具的 `.agents/skills` 加载 |
| **OpenCode** | `--harness opencode` · 远程目录 · `-a opencode` | `~/.config/opencode/skills/lodestar-ui`（原生）/ `~/.agents/skills/lodestar-ui` | 自动调用；提及 `lodestar-ui` 即可 |
| **Google Antigravity** | `--harness antigravity` · `-a antigravity` | `~/.gemini/config/skills/lodestar-ui` | 工作区范围：`.agents/skills/lodestar-ui`；调用 `/lodestar-ui` |
| **DeepSeek Harness (DSH)** | `--harness dsh` · `-a deepseek-harness` | `~/.dsh/skills/lodestar-ui` | 项目范围：`.dsh/skills/lodestar-ui`；DSH 也会读取 `.agents/skills` |
| **Hermes Agent** | `--harness hermes` · `-a hermes-agent` | `~/.hermes/skills/lodestar-ui` | 调用 `/lodestar-ui`，或浏览 `/skills` |
| **Cursor** | `npx skills add ItsVilax/lodestar-ui -g -a cursor -y` | `~/.agents/skills/lodestar-ui` | 通过开放的 `skills` CLI |
| **Gemini CLI** | `npx skills add ItsVilax/lodestar-ui -g -a gemini-cli -y` | `~/.agents/skills/lodestar-ui` | 通过开放的 `skills` CLI |
| **GitHub Copilot** | `npx skills add ItsVilax/lodestar-ui -g -a github-copilot -y` | `~/.agents/skills/lodestar-ui` | 通过开放的 `skills` CLI |
| **Cline, Windsurf, Zed, Amp, Roo Code, Kiro, Warp, Qwen Code, …** | `npx skills add ItsVilax/lodestar-ui -g -a <agent> -y` | 视 agent 而定 | 完整 agent ID：[skills 文档](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) |
| **其他所有 harness** | `npx skills add ItsVilax/lodestar-ui -g --agent '*' -y` | 视 agent 而定 | 安装到全部 78 个受支持的 agent |

更新 / 移除：重新运行任意安装脚本即可更新。移除方式：在克隆的仓库中运行 `node bin/lodestar-ui.mjs remove --harness <id>`、运行 `npx skills remove lodestar-ui -g -a <id>`，或删除 `<skills-dir>/lodestar-ui` 文件夹。

</details>

---

<a id="inside"></a>

## 内容一览

核心的 [`SKILL.md`](skills/lodestar-ui/SKILL.md) 保持精简（不到 24 KB），以便快速加载：包含运作模型、优先级顺序、通用设计法则、跨平台速查、操作手册、决策捷径、警示信号和交付约定。深度内容按需从 `references/` 加载：

| 领域 | 文件数 | 内容 |
|---|---:|---|
| **平台与系统** | 5 | Apple HIG（Liquid Glass、iPhone Duo、Generative AI）、Material 3 / M3 Expressive / Android、Fluent 2 / Windows 11、Web，以及其他平台（HarmonyOS、One UI、KDE、GNOME、游戏、XR、TV、可穿戴设备、语音）。 |
| **基础与工艺** | 8 | WCAG 2.2 无障碍、视觉设计、品牌与艺术指导、字体排印、色彩与主题、图标与图像、动效与状态、设计工程。 |
| **模式与组件** | 4 | 交互模式、页面范式、高级用户模式、复杂组件。 |
| **内容、营销与文档** | 4 | UX 写作、公开/营销页面、开发者文档与 DevTools UX、电商商品发现。 |
| **AI、agent 与生产级工艺** | 5 | AI UX、agentic 与面向 agent 的设计（MCP/A2A/ACP/AP2/NLWeb）、验证与 AI 评估、生产级工艺与反 AI 味、生成操作手册。 |
| **领域指南** | 8 | 离线与韧性、数据密集型仪表盘、商务与订阅、身份/安全/信任、通知与消息、全球化 i18n/输入、触觉/声音/语音、XR/车载/折叠屏。 |
| **研究、系统与检查清单** | 4 | 研究方法、评审与重设计、设计系统与 token、检查清单与规范/交接模板。 |
| **来源与溯源** | 2 | 权威链接、研究来源、溯源映射（外部来源 vs. 作者原创），以及 2025–2026 年的变化。 |

<details>
<summary><b>浏览全部 40 个参考文件</b></summary>

**平台与系统**
- [`apple-hig.md`](skills/lodestar-ui/references/apple-hig.md) — Apple HIG 原则、基础、模式、组件、输入方式、各平台规则、Liquid Glass、iPhone Duo、Generative AI。
- [`material-android.md`](skills/lodestar-ui/references/material-android.md) — Material 3、M3 Expressive、色彩/字体/形状/动效/布局基础、组件、Android、Wear OS、TV、XR、Auto。
- [`microsoft-fluent.md`](skills/lodestar-ui/references/microsoft-fluent.md) — Fluent 2、Windows 11 设计原则、token、Mica/Acrylic、WinUI/Fluent React、Microsoft 无障碍与写作规范。
- [`other-platforms.md`](skills/lodestar-ui/references/other-platforms.md) — HarmonyOS、One UI、KDE、GNOME、游戏、XR 启发式规则、TV、可穿戴设备、车载、语音。
- [`web.md`](skills/lodestar-ui/references/web.md) — 语义化 HTML、ARIA、焦点/键盘、表单、响应式、动效、Core Web Vitals、i18n、PWA、token。

**基础与工艺**
- [`accessibility.md`](skills/lodestar-ui/references/accessibility.md) — WCAG 2.2（含新增准则）、语义/ARIA、各领域规则、平台特性、法律背景、测试。
- [`visual-design.md`](skills/lodestar-ui/references/visual-design.md) — 层级、间距/网格、字体排印、色彩、图标/图像、动效、高度/形状、深色模式、数据可视化、DTCG token、NN/g/Carbon/Polaris 工艺规则、AI 图像审查。
- [`brand-and-art-direction.md`](skills/lodestar-ui/references/brand-and-art-direction.md) — 品牌系统、logo/标识、独特资产、艺术指导、产品内品牌呈现、人工/手作信任信号、品牌反 AI 味检查清单。
- [`typography-craft.md`](skills/lodestar-ui/references/typography-craft.md) — 字体角色/token、字体选择/可读性、行宽/行距/字距、可变字体/OpenType、微观排印、字体加载/性能、文字系统覆盖/无障碍。
- [`color-and-theming.md`](skills/lodestar-ui/references/color-and-theming.md) — 色调色板（HCT/OKLCH）、语义角色/状态层、深色/高对比度/动态主题、实际渲染像素上的对比度、广色域/透明度、数据可视化配色、主题质量检查。
- [`iconography-and-imagery.md`](skills/lodestar-ui/references/iconography-and-imagery.md) — 图标系统/网格/描边/可用性测试、插画风格系统、摄影/艺术指导、图像交付、AI 图像审查工作流、资产管理规范。
- [`motion-and-states.md`](skills/lodestar-ui/references/motion-and-states.md) — 动效原则/时长节奏、过渡模式（容器/共享轴/淡入淡出/连接过渡/View Transitions）、微交互、加载→内容、按钮/状态系统、减弱动态效果。
- [`design-engineering.md`](skills/lodestar-ui/references/design-engineering.md) — CSS 布局/容器查询/逻辑属性/锚点定位/`@starting-style`/View Transitions、LCP/INP/CLS、字体/图像、SPA 焦点/滚动、原生平台一致性、CI 验证。

**模式与组件**
- [`interaction-patterns.md`](skills/lodestar-ui/references/interaction-patterns.md) — 导航/信息架构（IA）、新手引导、表单、加载、错误/空状态、模态、操作/菜单、列表/表格、搜索、设置、认证、破坏性操作、伦理。
- [`page-archetypes.md`](skills/lodestar-ui/references/page-archetypes.md) — 页面蓝图模板 + 应用页面范式：认证、新手引导、设置/账户、仪表盘、搜索、列表-详情、错误、账单/团队；跨页面布局。
- [`power-user-patterns.md`](skills/lodestar-ui/references/power-user-patterns.md) — 键盘优先模型、命令面板、快捷键、菜单/上下文菜单、行内编辑、多选/批量操作、拖放/重新排序、窗格/分屏/标签页、撤销/乐观 UI。
- [`complex-components.md`](skills/lodestar-ui/references/complex-components.md) — 深度规范：combobox/自动补全/多选、日期/时间选择器、上传/拖放区、富文本编辑器、数据网格、树形视图、滑块/步进器、取色器、日历、toast/banner、工具提示/弹出层、产品导览。

**内容、营销与文档**
- [`content-ux-writing.md`](skills/lodestar-ui/references/content-ux-writing.md) — 语气/语调、UI 文案模式、无障碍写作、本地化、各平台风格惯例。
- [`marketing-and-public-pages.md`](skills/lodestar-ui/references/marketing-and-public-pages.md) — 首页/落地页/定价页/对比页/信任页/社会证明/FAQ/关于/联系、hero 区与轮播规则、图上文字对比度、公开页面状态/质量检查。
- [`documentation-and-devtools-ux.md`](skills/lodestar-ui/references/documentation-and-devtools-ux.md) — Diátaxis 文档信息架构、任务/API/更新日志结构、代码示例/风格指南、CLI 与错误输出、VS Code/IDE 扩展 UX、版本管理与维护。
- [`ecommerce-product-discovery.md`](skills/lodestar-ui/references/ecommerce-product-discovery.md) — Baymard/NN/g 的首页/类目页/PLP/PDP/搜索/筛选维度研究、商品媒体/变体/描述/评价/配送/退货/交叉销售、移动端/无障碍。

**AI、agent 与生产级工艺**
- [`ai-ux.md`](skills/lodestar-ui/references/ai-ux.md) — 交互模型、聊天/copilot 结构、输出 UX、agentic AI、记忆、信任/安全、HAX 18 准则、评估（evals）、反模式、2026 年要点。
- [`agentic-and-agent-facing.md`](skills/lodestar-ui/references/agentic-and-agent-facing.md) — Agentic UX、将 agent 视为使用者（无障碍树、视觉、API）、agent-ready 界面、MCP/A2A/ACP/AP2/NLWeb、llms.txt 的注意事项、策略性退出选项。
- [`verification-and-ai-evaluation.md`](skills/lodestar-ui/references/verification-and-ai-evaluation.md) — 证据标准、实现测试矩阵、axe/Playwright/Storybook/Accessibility Inspector、截图审查、Design2Code/UIClip/DesignBench、NN/g AI 设计研究（2024–2026）、反 AI 味评估细则、评审校准、时效性核查协议。
- [`production-craft.md`](skills/lodestar-ui/references/production-craft.md) — 反 AI 味证据（NN/g 2024–2026）、上下文包（DESIGN.md/UX）、生成协议、视觉工艺标准、品牌方向、视觉测试、警示信号、生产发布门禁。
- [`generation-playbook.md`](skills/lodestar-ui/references/generation-playbook.md) — 强制的 AI 生成顺序、模板（UX 上下文包、模拟数据、设计方向、页面蓝图、状态矩阵）、从 AI 味到生产级的实战示例、锚定评分细则、停止门禁、多轮运行评估。

**领域指南**
- [`offline-and-resilience.md`](skills/lodestar-ui/references/offline-and-resilience.md) — web.dev 离线 UX 规则、连接状态模型、默认离线 vs 保存供离线使用、费用透明度、多设备同步、冲突处理 UX、检查清单。
- [`data-dense-ui.md`](skills/lodestar-ui/references/data-dense-ui.md) — 表格、密度、选择/批量操作、筛选、分页/虚拟滚动、状态、键盘/辅助技术（AT）、仪表盘范式/指标、图表选型/工艺、无障碍、规模化检查清单。
- [`commerce-and-subscriptions.md`](skills/lodestar-ui/references/commerce-and-subscriptions.md) — Baymard 结账研究发现、结账/支付/钱包规则、订阅、取消、FTC/BEUC/OECD 暗黑模式基线、NN/g 退订研究。
- [`identity-security-and-trust.md`](skills/lodestar-ui/references/identity-security-and-trust.md) — Passkeys/FIDO UX、NIST 800-63B-4、RFC 9700、会话/恢复/删除账号、同意/隐私、Safety by Design、ICO Children's Code、Ofcom 年龄保障、内容审核/举报/申诉。
- [`notifications-and-messaging.md`](skills/lodestar-ui/references/notifications-and-messaging.md) — 按紧急程度选择渠道（SMS/推送/邮件/应用内）、内容结构、平台差异、权限引导、可打断性（CHI 2016）、偏好设置与退订、邮件/Newsletter 的视觉工艺与无障碍。
- [`global-and-input.md`](skills/lodestar-ui/references/global-and-input.md) — 文本膨胀、CLDR/ICU、姓名/地址/电话、字体/文字系统、RTL/双向文本、逻辑 CSS、表单/自动填充/IME/校验/复杂字段、GOV.UK 错误模式。
- [`haptics-sound-and-voice.md`](skills/lodestar-ui/references/haptics-sound-and-voice.md) — Apple/Android/Microsoft 触觉反馈原则、声音提示、多模态语音/对话设计、隐私/无障碍检查清单。
- [`surfaces-xr-auto-foldables.md`](skills/lodestar-ui/references/surfaces-xr-auto-foldables.md) — visionOS、Android XR（头显 vs 眼镜、加色显示）、Meta Horizon OS、CarPlay/Android Auto、折叠屏/双屏形态、检查清单。

**研究、系统与检查清单**
- [`research-methods.md`](skills/lodestar-ui/references/research-methods.md) — 启发式评估、定性/定量方法、测试脚本、HEART/SUS/SEQ、A/B 测试、研究综合。
- [`design-critique-and-redesign.md`](skills/lodestar-ui/references/design-critique-and-redesign.md) — 设计评审引导（NN/g）、为非确定性 AI 定义“好”、评判–评估–迭代、基于证据的反 AI 味默认准则、重设计/变化厌恶/HEART、Nathan Curtis 规范、DTCG 2025.10。
- [`design-systems.md`](skills/lodestar-ui/references/design-systems.md) — Token 架构、组件规范、文档、治理、借鉴公开设计系统、AI 友好型系统、Google Labs DESIGN.md + UX 上下文、DTCG 2025.10。
- [`checklists.md`](skills/lodestar-ui/references/checklists.md) — 通用设计评审、WCAG 发布门禁、表单、导航、AI、平台适配、面向 agent、离线、数据密集型、商务、身份/安全、i18n/输入、触觉/语音、XR/车载、验证检查清单、生产反 AI 味门禁（§19）、营销/页面范式/工艺/高级用户/设计工程/电商/文档-邮件检查清单（§20–§25）、规范/交接模板。

**来源与溯源**
- [`sources.md`](skills/lodestar-ui/references/sources.md) — 权威链接、研究/协议来源、视觉/AI 工艺研究、证据与溯源映射、2025–2026 年的变化、更新指南。
- [`sources-extensions.md`](skills/lodestar-ui/references/sources-extensions.md) — v1.3.0 来源链接（NN/g 2024–2026、Baymard 2026、平台/设计系统文档、Web 标准、文档/风格指南）+ 溯源映射。

</details>

仓库中还包含：`.claude-plugin/marketplace.json` + `plugins/lodestar-ui/`（Claude Code 插件）、`catalog/`（OpenCode HTTP 目录）、`bin/lodestar-ui.mjs`（安装 CLI）、`install.sh`、`install.ps1`，以及 `examples/`（内含上文用到的原始 HTML 和截图）。

---

<a id="dev"></a>

## 仓库与开发

<details>
<summary><b>目录结构、构建命令、校验与发布检查清单</b></summary>

```text
lodestar-ui/
├── skills/lodestar-ui/            # canonical skill source (edit here)
│   ├── SKILL.md
│   └── references/*.md
├── plugins/lodestar-ui/           # Claude Code plugin (generated skill copy + manifest + icon)
├── catalog/                       # OpenCode HTTP catalog (generated copy)
├── .claude-plugin/marketplace.json
├── bin/lodestar-ui.mjs            # installer CLI (published on npm)
├── scripts/build.mjs              # validation + sync
├── install.sh / install.ps1       # one-line installers
├── examples/                      # real with-skill / without-skill comparison artifacts
├── assets/                        # icon + README hero
├── package.json
├── CHANGELOG.md
└── LICENSE
```

`plugins/lodestar-ui/skills/lodestar-ui/` 和 `catalog/lodestar-ui/` 都是从 `skills/lodestar-ui/` 经 `npm run build` **生成**的——切勿手动编辑。

```bash
npm run build                      # validate + sync plugin and catalog copies
npm run check                      # fail if generated copies are out of sync
npm test                           # check + CLI dry-run
claude plugin validate .           # validate Claude marketplace (if Claude Code is installed)
claude plugin validate ./plugins/lodestar-ui
npx skills add ./ --list           # verify discovery by the open skills CLI
```

`scripts/build.mjs` 强制执行的校验规则：

- Agent Skills frontmatter：`name: lodestar-ui`，`description` ≤ 1024 个字符。
- Antigravity 可移植性限制：`SKILL.md` 正文 ≤ 24,000 字节；每个文件 ≤ 800 行且 ≤ 45 KiB。
- Claude 插件/市场清单与包版本保持一致。
- 插件和目录副本与 `skills/lodestar-ui/` 逐字节一致。

**发布检查清单**

1. 编辑 `skills/lodestar-ui/`（权威来源）。
2. 升级 `package.json`、`plugins/lodestar-ui/.claude-plugin/plugin.json` 和 `skills/lodestar-ui/SKILL.md` 中的版本号（`metadata.version`）。
3. 运行 `npm run build`；更新 `CHANGELOG.md`。
4. 提交并推送；使用 `npm publish --access public` 发布到 npm。
5. 用户通过 `npx -y lodestar-ui install` 更新（或运行 `npx skills update -g`、重新运行一行安装命令，或在 Claude Code 中执行 `/plugin` 更新）。

</details>

---

## 来源、时效性与许可

Lodestar UI 是对公开设计准则的精选综合；所有来源都链接在 [`sources.md`](skills/lodestar-ui/references/sources.md) 和 [`sources-extensions.md`](skills/lodestar-ui/references/sources-extensions.md) 中（核查于 **2026 年 12 月**）。它不复制专有文档——而是用原创表述来阐明原则、阈值和决策规则，并附上引用。对于与具体版本相关的细节，这个 skill 会指示 agent 核查最新来源。更新节奏：在 Apple WWDC、Google I/O、Microsoft Build 以及 W3C/WAI 变更之后更新。

[MIT](LICENSE) © 2026 ItsVilax · 献给在意界面感受的人，也献给帮助他们把产品交付上线的 agent。
