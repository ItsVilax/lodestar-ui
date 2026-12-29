<p align="center">
  <img src="assets/hero.svg" alt="Lodestar UI — пуцяводная зорка для рашэнняў у інтэрфейсах. Міжплатформенная база ведаў па UX/UI-дызайне для AI-агентаў." width="100%" />
</p>

<p align="center">
  <a href="LICENSE"><img alt="ліцэнзія MIT" src="https://img.shields.io/badge/license-MIT-1f6feb?labelColor=0d1a3a" /></a>
  <a href="https://agentskills.io"><img alt="сумяшчальнасць з Agent Skills" src="https://img.shields.io/badge/Agent%20Skills-compatible-2ea44f?labelColor=0d1a3a" /></a>
  <img alt="40 файлаў даведнікаў" src="https://img.shields.io/badge/references-40-1f6feb?labelColor=0d1a3a" />
  <img alt="крыніцы правераны ў снежні 2026 года" src="https://img.shields.io/badge/sources-Dec%202026-6f42c1?labelColor=0d1a3a" />
</p>

<p align="center">
  <a href="README.md">English</a> ·
  <a href="README.ru.md">Русский</a> ·
  <a href="README.be.md"><b>Беларуская</b></a> ·
  <a href="README.uk.md">Українська</a> ·
  <a href="README.kk.md">Қазақша</a> ·
  <a href="README.pl.md">Polski</a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.hi.md">हिन्दी</a>
</p>

**Lodestar UI** — бясплатны [Agent Skill](https://agentskills.io) з адкрытым кодам, які дае AI-агентам для праграмавання мысленне вопытнага прадуктовага дызайнера, інжынера дызайн-сістэм і спецыяліста па даступнасці.

Ніякіх сервераў для запуску, API-ключаў і наладкі MCP — толькі Markdown, які ваш агент чытае перад тым, як пачаць праектаваць. Адзін асноўны `SKILL.md` і **38 паглыбленых даведнікаў і 2 карты крыніц** ахопліваюць Apple HIG, Material 3 / M3 Expressive, Fluent 2, Web, WCAG 2.2, прадакшн-крафт і барацьбу са слопам, UX-тэксты, AI і агентны UX, даследаванні, дызайн-сістэмы і галіновыя даведнікі — ад афармлення заказу да працы офлайн.

Працуе з Claude Code, Codex, OpenCode, Google Antigravity, DeepSeek Harness, Hermes Agent, Cursor, Gemini CLI, GitHub Copilot і [70+ іншымі харнесамі](https://github.com/vercel-labs/skills/blob/main/docs/agents.md).

> **Вынік:** інтэрфейсы, за якія ваш агент можа адказаць — слушныя для платформы, даступныя па змаўчанні, з сапраўднымі тэкстамі, прадуманымі ўсімі станамі і свядомым выглядам замест усярэдненых густаў з трэніровачных даных.

## Пачніце адным радком

```bash
# macOS / Linux
curl -fsSL https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.sh | sh

# Windows PowerShell
irm https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.ps1 | iex
```

Інсталятар бярэ апошні навык напрамую з GitHub і капіруе яго ў кожны падтрымліваны харнес на вашым камп'ютары (Claude Code, Codex, OpenCode, Google Antigravity, DeepSeek Harness, Hermes Agent і агульны каталог `~/.agents/skills`). Node.js не патрэбны, а паўторны запуск абнаўляе навык. Аддаяце перавагу CLI `skills`, усталёўцы ў межах праекта, аднаму харнесу ці плагіну для Claude Code? [Глядзіце ўсе варыянты ўсталёўкі ↓](#install)

---

## Чаму ён успрымаецца інакш

Многія агенты могуць стварыць прыстойны на выгляд экран. Lodestar UI — гэта пра рашэнні вакол экрана і пра тыя, што прымаюцца яшчэ да таго, як хто-небудзь напіша першы радок CSS.

- **Кантэкст перад пікселямі.** Навык спачатку збірае невялікі кантэкстны пакет: карыстальнік і задача, візуальны кірунак, правераныя токены, сапраўдны кантэнт. Гэта не дае выніку зваліцца ў адзін і той жа тыповы шаблон «sans-serif + яркі акцэнт».
- **Правілы з доказам.** Рашэнні называюць сваю крыніцу — «Apple HIG › Materials», «Material 3 › Buttons», «WCAG 2.2 SC 2.4.11», даследаванні NN/g — а аўтарскія эўрыстыкі пазначаны як *Сінтэз*. Ніякіх выдуманых стандартаў.
- **Увесь спектр станаў.** Звычайны стан, навядзенне, фокус, націск, выбар, недаступнасць, загрузка, пусты стан, частковы стан, памылка, офлайн, адмова ў доступе, доўгі тэкст, тэкст 200%, RTL, цёмная тэма, высокая кантраснасць, паменшаны рух.
- **Цыкл, а не аднаразовы макет.** Генерацыя → крытыка па зафіксаванай рубрыцы → выпраўленне → паўторная праверка. Навык лічыць «гатовым» не стварэнне прыгожага скрыншота, а праходжанне чэк-лістаў і шлюзу выпуску ў прадакшн.
- **Зразумелыя прыярытэты, калі рэкамендацыі супярэчаць адна адной.** Даступнасць, бяспека і прававыя патрабаванні → мэты і згода карыстальніка → платформенныя канвенцыі → узгодненасць прадукту → брэнд і эстэтыка.
- **Актуальнасць па змаўчанні.** Крыніцы правераны ў **снежні 2026 года** і маюць актыўныя спасылкі, да іх дадаецца карта паходжання, якая паказвае, што грунтуецца на знешніх даследаваннях, а што з'яўляецца аўтарскай практычнай методыкай.

---

<a id="examples"></a>

## Паглядзіце ў дзеянні

Аднолькавы запыт, адна і тая ж мадэль, новы кантэкст — і **ніякага дызайнерскага жаргону ці падказак у брыфе**. Чатыры субагенты атрымалі два звычайныя запыты: лэндынг для PulseBoard і панэль кіравання для Relay. Адна група загрузіла Lodestar UI; другой сказалі не карыстацца ніякім навыкам і не чытаць рэпазіторый. Пасля гэтага ў HTML-файлах нічога не рэдагавалася.

Розніца наўмысна паказана так, як яе ўспрыняў бы звычайны наведвальнік: нумараваныя пазнакі паказваюць на канкрэтныя рэчы на экране, а табліцы ніжэй простай мовай тлумачаць, чаму яны важныя. Запыты, сырыя файлы, скрыншоты і абмежаванні — у [`examples/`](examples/README.md).

### 1 · Лэндынг PulseBoard: ці заслугоўвае ён даверу?

<p align="center">
  <a href="examples/compare/pulseboard-comparison.png"><img src="examples/compare/pulseboard-comparison.png" alt="Параўнанне бакамі лэндынгу PulseBoard: без навыка злева, з Lodestar UI справа. Пазнака 1 паказвае выдуманыя рэйтынгі і лагатыпы злева супраць надпісу Sample data справа; пазнака 2 — агульную канстатацыю супраць канкрэтнага спісу дзеянняў." width="100%" /></a>
</p>

| # | Што заўважае звычайны наведвальнік | Без навыка | З Lodestar UI |
|---|---|---|---|
| **1** | **Ці можна верыць доказам?** | Пяць зорак — «4.9/5 from 380+ owners» — плюс «Trusted by 2,400+ shops, studios & cafés», шэсць лагатыпаў кліентаў і зялёны значок **Live**. Усё гэта выдумана для выдуманага прадукту. | Ніякіх выдуманых рэйтынгаў, водгукаў ці лагатыпаў кліентаў. На панэлі стаіць штамм **Sample data**, а ў футэры сказана, што PulseBoard — выдуманы прадукт і кожная лічба з'яўляецца прыкладам. |
| **2** | **Ці паказвае прэв'ю сапраўдную каштоўнасць?** | Прыгожы графік даходаў і адна агульная парада ў радок: «Repeat orders are up 22%». | Прапрацаваны «Monday brief», які тлумачыць, што змянілася і чаму, а затым дае канкрэтныя наступныя крокі — «Reorder oat milk by Wednesday», «Move $60 of Saturday's ad budget» — калі на кону $340. |
| | **Ці зразумелыя цэны?** | Тры планы за пераключальнікам «месяц/год»; умовы падаўжэння і праваўласнасці на даныя раскіданыя ніжэй. | Абедзве цэны побач (напр., $29/mo ці $24/mo пры гадавой аплаце), USD на бізнес без падаткаў, 14-дзённы трыял, умовы скасавання і экспарту простымі словамі. |

Поўны памер: [без навыка](examples/pulseboard/without-skill.png) · [з Lodestar UI](examples/pulseboard/with-skill.png) · поўныя старонкі: [без](examples/pulseboard/without-skill-full.jpg) / [з](examples/pulseboard/with-skill-full.jpg) · зыходны HTML у [`examples/pulseboard/`](examples/pulseboard/).

### 2 · Панэль падтрымкі Relay: сцяна лічбаў ці месца для дзеянняў?

<p align="center">
  <a href="examples/compare/relay-comparison.png"><img src="examples/compare/relay-comparison.png" alt="Параўнанне бакамі панэлі падтрымкі Relay: без навыка злева, з Lodestar UI справа. Пазнака 1 паказвае агульнае прывітанне супраць зразумелага загалоўка «7 tickets need attention»; пазнака 2 — голыя карткі KPI супраць метрык з мэтамі і памерамі выбарак; пазнака 3 — непазначаныя дэма-даныя супраць бачных пазнак Sample data і Demo workspace." width="100%" /></a>
</p>

| # | Што заўважае звычайны наведвальнік | Без навыка | З Lodestar UI |
|---|---|---|---|
| **1** | **Што мне зрабіць першым?** | «Good morning, Maya» і чатыры вялікія сярэднія лічбы; сама чарга пачынаецца ніжэй. | Загаловак гаворыць прама: **«7 tickets need attention right now.»** Чарга тыкетаў — галоўнае на экране, а пратэрмінаваныя і тэрміновыя тыкеты — уверсе. |
| **2** | **Ці нешта азначаюць гэтыя лічбы?** | «128 open tickets», «2m 14s», «94.2%», «91.2%» з зялёнымі/чырвонымі стрэлкамі — але без мэтаў, без памераў выбарак і без «у параўнанні з чым?» для большасці з іх. | Кожная метрыка мае мэту, перыяд і выбарку: «2m 34s · Target ≤ 4m · 168 replies today»; «92% · Target ≥ 90% · 214 of 376 replies»; «94.6% · Target ≥ 95% · 159 of 168 met». |
| **3** | **Гэта сапраўдныя даныя?** | Названая прастора, каманда і агенты падаюцца як працуючая аперацыя; нішто не паказвае, што даныя — дэма. | **Sample data** стаіць побач з загалоўкам, а ў бакавой панэлі сказана: «Demo workspace — sample data only, no live customer records.» |

Абедзве панэлі змяшчаюцца на адным экране пры 1440×1000. Нават без просьбы група з навыкам дадала працоўную цёмную тэму і падтрымку высокай кантраснасці: [глядзіце дадатковае параўнанне цёмнай тэмы](examples/compare/relay-dark-comparison.png).

**Сумленны вынік:** базавы варыянт — не штучная мішэнь, гэта прафесійна зробленая і прывабная старонка. Навык змяняе тое, што старонка *робіць*: замяняе выдуманыя доказы сумленнымі ўзорнымі данымі, ператварае лічбы ў рашэнні з мэтамі і кантэкстам і правярае ўласную працу (для PulseBoard: axe-core 0 парушэнняў на 1440px і 390px, няма гарызантальнага перапаўнення да 320px уключна, правераны станы валідацыі, загрузкі і поспеху формы). Адзін запуск на групу — гэта дэманстрацыя, а не бэнчмарк; запыты, справаздачы агентаў і абмежаванні глядзіце ў [`examples/README.md`](examples/README.md).

---

<a id="usage"></a>

## Што можна папрасіць

Пасля ўсталёўкі навык запускаецца аўтаматычна, калі задача тычыцца UI ці UX. Вы можаце выклікаць яго і напрамую:

- **OpenCode** — згадайце `@lodestar-ui` ці проста задайце пытанне па дызайне; яго загрузіць інструмент `skill`.
- **Claude Code** — `/lodestar-ui` (усталёўка навыка) ці `/lodestar-ui:lodestar-ui` (плагін).
- **Antigravity / Hermes Agent** — `/lodestar-ui`.
- **Codex / DeepSeek Harness / іншыя** — проста спытайце звычайнымі словамі.

| Запыт да агента | Што атрымаеце ў адказ |
|---|---|
| Спраектуй экран афармлення замовы для iOS з Apple Pay, захаванымі карткамі і формай адраса. | Спецыфікацыю экрана: кампаноўка, станы, токены, меткі VoiceOver і платформенныя правілы, на якіх грунтуецца кожнае рашэнне. |
| Правер гэту панэль кіравання на праблемы UX і парушэнні WCAG 2.2 AA. | Агляд з ранжыраваннем па сур'ёзнасці (Blocker / High / Medium / Low), спасылкамі на правілы і канкрэтнымі выпраўленнямі. |
| Напішы тэксты для пустога стану, загрузкі, памылкі і адмовы ў доступе на старонцы «Удзельнікі каманды». | Сапраўдныя тэксты і кампаноўку для кожнага стану — а не заглушкі накшталт «Нешта пайшло не так». |
| Дай мне спецыфікацыю кампанента FilterChip для Android: варыянты, станы, клавіятура, TalkBack, токены. | Анатомію, усе станы, узаемадзеянне, семантыку даступнасці, рух і спасылкі на токены. |
| Правер гэтыя мікратэксты і перапішы памылкі і кнопкі. | Табліцу «кантэкст / бягучы тэкст / новы тэкст» з абгрунтаваннем і колькасцю знакаў. |
| Спраектуй працэс зацвярджэння для AI-агента, які можа адпраўляць лісты і рэдагаваць файлы. | Агентны UX з пацвярджэннем, адменай/скасаваннем, журналам аўдыту і эскалацыяй да чалавека. |
| Спраектуй аналітычную панэль прадакшн-узроўню на нашых токенах `DESIGN.md`, без тыповага выгляду AI-панэлі. | План панэлі, пабудаваны вакол рашэнняў, выбар дыяграм, правілы шчыльнасці, станы і крытыку на прадмет слопу. |
| Спраектуй лэндынг і старонку тарыфаў SaaS, падмацаваныя сапраўднымі доказамі і празрыстымі цэнамі. | Структуру старонкі, правілы для hero/CTA, параўнальную табліцу, раскрыццё цэн, FAQ і QA публічных старонак. |
| Пераспраектуй гэту старонку тавару, абапіраючыся на даныя даследаванняў пра пошук пакупнікоў у э-камэрцыі. | Агляд PDP/катэгорыі, які ахоплівае пошук, фасеты, варыянты, водгукі, дастаўку і паводзіны на мабільных. |
| Напішы дакументацыю для распрацоўшчыкаў і тэксты памылак CLI для нашага API. | Інфармацыйную архітэктуру па Diátaxis, структуру даведніка па задачах/API, даступныя блокі кода і карысныя тэксты памылак. |

---

<a id="install"></a>

## Усталёўка і абнаўленне

### Варыянт 1 — аднарадковыя інсталятары (рэкамендуецца · Node.js не патрэбны)

```bash
# macOS / Linux
curl -fsSL https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.sh | sh

# Windows PowerShell
irm https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.ps1 | iex
```

Інсталятары спампоўваюць апошнюю версію Lodestar UI з GitHub і капіруюць навык у кожны падтрымліваны харнес: Claude Code, Codex, OpenCode, Google Antigravity, DeepSeek Harness (DSH), Hermes Agent і ўніверсальны каталог `.agents/skills`. Каб абнавіць, запусціце ў любы час; папярэднія копіі акуратна заменяцца.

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

| Куды ўсталёўваецца | Шлях |
|---|---|
| Claude Code | `~/.claude/skills/lodestar-ui` |
| Codex + універсальны `.agents` | `~/.agents/skills/lodestar-ui` |
| OpenCode | `~/.config/opencode/skills/lodestar-ui` |
| Google Antigravity | `~/.gemini/config/skills/lodestar-ui` |
| DeepSeek Harness (DSH) | `~/.dsh/skills/lodestar-ui` |
| Hermes Agent | `~/.hermes/skills/lodestar-ui` |

<details>
<summary><b>Іншыя спосабы ўсталяваць: skills CLI, плагін Claude Code, каталог OpenCode, ручное капіраванне або CLI з клона</b></summary>

### Варыянт 2 — універсальны Agent Skills CLI (78+ харнесаў)

Працуе з Claude Code, Codex, OpenCode, Antigravity, Hermes Agent, Cursor, Gemini CLI, GitHub Copilot, Cline, Windsurf, Zed, Roo Code, Amp, Kiro, Warp, Qwen Code і [70+ іншымі](https://github.com/vercel-labs/skills/blob/main/docs/agents.md). Патрабуецца Node.js 22.20+.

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

- Парада для Windows: дадайце `--copy`, калі сімвалічныя спасылкі недаступныя (`npx skills add ItsVilax/lodestar-ui -g -a claude-code --copy -y`).
- Абнаўленне: `npx skills update -g`. Выдаленне: `npx skills remove lodestar-ui -g -a claude-code`.

### Варыянт 3 — натыўны маркетплейс плагінаў Claude Code

```bash
claude plugin install lodestar-ui --marketplace ItsVilax/lodestar-ui
```

Або ўнутры Claude Code:

```text
/plugin marketplace add ItsVilax/lodestar-ui
/plugin install lodestar-ui@lodestar
```

Плагін мае прастору назваў, таму выклікайце яго як `/lodestar-ui:lodestar-ui`. Калі вам больш падабаецца звычайная каманда `/lodestar-ui`, скарыстайцеся варыянтам 1 ці 2.

### Варыянт 4 — аддалены каталог OpenCode (аўтасінхранізацыя праз `opencode.jsonc`)

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "skills": [
    "https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/catalog/"
  ]
}
```

OpenCode запытвае `catalog/index.json`, затым `catalog/lodestar-ui/*` (усе 41 файл). У запісе ёсць `version`; яго павелічэнне абнаўляе закэшаваныя копіі.

### Варыянт 5 — ручное капіраванне

Скапіруйце `skills/lodestar-ui/` у каталог навыкаў вашага харнеса:

```text
Claude Code        ~/.claude/skills/lodestar-ui/            (or .claude/skills/)
Codex              ~/.agents/skills/lodestar-ui/            (or .agents/skills/)
OpenCode           ~/.config/opencode/skills/lodestar-ui/   (or .opencode/skills/)
Antigravity        ~/.gemini/config/skills/lodestar-ui/     (or .agents/skills/)
DeepSeek Harness   ~/.dsh/skills/lodestar-ui/               (or .dsh/skills/)
Hermes Agent       ~/.hermes/skills/lodestar-ui/            (or .agents/skills/)
Universal          ~/.agents/skills/lodestar-ui/
```

### Варыянт 6 — CLI-інсталятар з клона (Node.js 18+)

CLI у `bin/lodestar-ui.mjs` не мае залежнасцей. Скапіруйце рэпазіторый і запусціце яго напрамую:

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

> **Заўвага:** пакет `lodestar-ui` у npm падрыхтаваны ў гэтым рэпазіторыі, але яшчэ не апублікаваны ў публічным рэестры npm — да таго часу карыстайцеся варыянтамі на аснове GitHub, пералічанымі вышэй.

</details>

<details>
<summary><b>Матрыца падтрымкі харнесаў (Claude Code, Codex, OpenCode, Cursor, Gemini CLI, Copilot і яшчэ 70+)</b></summary>

У табліцы ніжэй `--harness <id>` — гэта сцяг для абодвух аднарадковых інсталятараў, а `-a <id>` — кароткая форма для `npx skills add ItsVilax/lodestar-ui -g -a <id> -y`. ID харнесаў: `claude-code`, `codex`, `opencode`, `antigravity`, `dsh`, `hermes`, `agents`.

| Харнес | Усталёўка | Глабальнае размяшчэнне | Заўвагі |
|---|---|---|---|
| **Claude Code** | `--harness claude-code` · `-a claude-code` · ці плагін | `~/.claude/skills/lodestar-ui` | Плагін → `/lodestar-ui:lodestar-ui`; навык → `/lodestar-ui` |
| **OpenAI Codex** | `--harness codex` · `-a codex` | `~/.agents/skills/lodestar-ui` | Загружаецца з міжінструментальнага `.agents/skills` |
| **OpenCode** | `--harness opencode` · аддалены каталог · `-a opencode` | `~/.config/opencode/skills/lodestar-ui` (натыўна) / `~/.agents/skills/lodestar-ui` | Выклікаецца аўтаматычна; згадайце `lodestar-ui` |
| **Google Antigravity** | `--harness antigravity` · `-a antigravity` | `~/.gemini/config/skills/lodestar-ui` | Прастора праекта: `.agents/skills/lodestar-ui`; выклік `/lodestar-ui` |
| **DeepSeek Harness (DSH)** | `--harness dsh` · `-a deepseek-harness` | `~/.dsh/skills/lodestar-ui` | Праект: `.dsh/skills/lodestar-ui`; DSH таксама чытае `.agents/skills` |
| **Hermes Agent** | `--harness hermes` · `-a hermes-agent` | `~/.hermes/skills/lodestar-ui` | Выклік `/lodestar-ui` або прагляд праз `/skills` |
| **Cursor** | `npx skills add ItsVilax/lodestar-ui -g -a cursor -y` | `~/.agents/skills/lodestar-ui` | Праз адкрыты `skills` CLI |
| **Gemini CLI** | `npx skills add ItsVilax/lodestar-ui -g -a gemini-cli -y` | `~/.agents/skills/lodestar-ui` | Праз адкрыты `skills` CLI |
| **GitHub Copilot** | `npx skills add ItsVilax/lodestar-ui -g -a github-copilot -y` | `~/.agents/skills/lodestar-ui` | Праз адкрыты `skills` CLI |
| **Cline, Windsurf, Zed, Amp, Roo Code, Kiro, Warp, Qwen Code, …** | `npx skills add ItsVilax/lodestar-ui -g -a <agent> -y` | для кожнага агента | Поўныя ID агентаў: [дакументацыя skills](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) |
| **Усё астатняе** | `npx skills add ItsVilax/lodestar-ui -g --agent '*' -y` | для кожнага агента | Усталёўвае ва ўсе 78 падтрымліваных агентаў |

Абнаўленне / выдаленне: каб абнавіць, запусціце любы інсталятар паўторна. Выдаліць можна з клона камандай `node bin/lodestar-ui.mjs remove --harness <id>`, праз `npx skills remove lodestar-ui -g -a <id>` або выдаліўшы папку `<skills-dir>/lodestar-ui`.

</details>

---

<a id="inside"></a>

## Што ўнутры

Асноўны [`SKILL.md`](skills/lodestar-ui/SKILL.md) застаецца кампактным (менш за 24 KB), каб хутка загружацца: мадэль працы, парадак прыярытэтаў, універсальныя законы дызайну, міжплатформенная шпаргалка, плэйбукі, хуткія правілы прыняцця рашэнняў, чырвоныя сцягі і пагадненні па выніковых матэрыялах. Паглыбленыя матэрыялы падгружаюцца па запыце з `references/`:

| Кірунак | Файлы | Што ахоплівае |
|---|---:|---|
| **Платформы і сістэмы** | 5 | Apple HIG (Liquid Glass, iPhone Duo, Generative AI), Material 3 / M3 Expressive / Android, Fluent 2 / Windows 11, Web і іншыя платформы (HarmonyOS, One UI, KDE, GNOME, гульні, XR, TV, насiмыя прылады, голас). |
| **Асновы і майстэрства** | 8 | Даступнасць WCAG 2.2, візуальны дызайн, брэнд і арт-дырэкцыя, тыпаграфіка, колер і тэматызацыя, іканаграфія і выявы, рух і станы, дызайн-інжынерыя. |
| **Патэрны і кампаненты** | 4 | Патэрны ўзаемадзеяння, архетыпы старонак, патэрны для вопытных карыстальнікаў, складаныя кампаненты. |
| **Кантэнт, маркетынг і дакументацыя** | 4 | UX-тэксты, публічныя і маркетынгавыя старонкі, дакументацыя для распрацоўшчыкаў і UX DevTools, пошук тавараў у э-камэрцыі. |
| **AI, агенты і прадакшн-крафт** | 5 | AI UX, агентны дызайн і дызайн для агентаў (MCP/A2A/ACP/AP2/NLWeb), верыфікацыя і ацэнка AI, прадакшн-крафт і барацьба са слопам, плэйбук генерацыі. |
| **Галіновыя даведнікі** | 8 | Офлайн і ўстойлівасць, панэлі з вялікай колькасцю даных, камерцыя і падпіскі, ідэнтыфікацыя/бяспека/давер, апавяшчэнні і паведамленні, глабальная i18n/увод, тактыльная аддача/гук/голас, XR/аўта/складаныя прылады. |
| **Даследаванні, сістэмы і чэк-лісты** | 4 | Метады даследаванняў, крытыка і рэдызайн, дызайн-сістэмы і токены, чэк-лісты і шаблоны спецыфікацый/перадачы. |
| **Крыніцы і паходжанне** | 2 | Кананічныя спасылкі, даследчыя крыніцы, карта паходжання (запазычанае vs. аўтарскае) і што змянілася ў 2025–2026 гадах. |

<details>
<summary><b>Прагляд усіх 40 файлаў даведнікаў</b></summary>

**Платформы і сістэмы**
- [`apple-hig.md`](skills/lodestar-ui/references/apple-hig.md) — прынцыпы, асновы, патэрны, кампаненты, увод, правілы для асобных платформаў Apple HIG, Liquid Glass, iPhone Duo, Generative AI.
- [`material-android.md`](skills/lodestar-ui/references/material-android.md) — Material 3, M3 Expressive, асновы колеру/тыпаграфікі/формы/руху/кампаноўкі, кампаненты, Android, Wear OS, TV, XR, Auto.
- [`microsoft-fluent.md`](skills/lodestar-ui/references/microsoft-fluent.md) — Fluent 2, прынцыпы Windows 11, токены, Mica/Acrylic, WinUI/Fluent React, даступнасць і тэксты Microsoft.
- [`other-platforms.md`](skills/lodestar-ui/references/other-platforms.md) — HarmonyOS, One UI, KDE, GNOME, гульні, эўрыстыкі XR, TV, насiмыя прылады, аўтамабілі, голас.
- [`web.md`](skills/lodestar-ui/references/web.md) — семантычны HTML, ARIA, фокус/клавіятура, формы, адаптыўнасць, рух, Core Web Vitals, i18n, PWA, токены.

**Асновы і майстэрства**
- [`accessibility.md`](skills/lodestar-ui/references/accessibility.md) — WCAG 2.2 (уключаючы новыя крытэрыі), семантыка/ARIA, галіновыя правілы, магчымасці платформ, прававы кантэкст, тэставанне.
- [`visual-design.md`](skills/lodestar-ui/references/visual-design.md) — іерархія, прабелы/сетка, тыпаграфіка, колер, іконкі/выявы, рух, вышыня/форма, цёмная тэма, візуалізацыя даных, токены DTCG, правілы майстэрства NN/g/Carbon/Polaris, агляд AI-выяў.
- [`brand-and-art-direction.md`](skills/lodestar-ui/references/brand-and-art-direction.md) — брэнд-сістэма, лагатып/знакі, адметныя актывы, арт-дырэкцыя, брэнд у прадукце, сігналы даверу да чалавечага/ручной працы, чэк-ліст супраць слопу для брэнда.
- [`typography-craft.md`](skills/lodestar-ui/references/typography-craft.md) — ролі/токены шрыфтоў, выбар шрыфта/чытальнасць, даўжыня радка/інтэрліньяж/трэкінг, варыятыўныя шрыфты/OpenType, мікратыпаграфіка, загрузка шрыфтоў/прадукцыйнасць, пакрыццё пісьменнасцей/даступнасць.
- [`color-and-theming.md`](skills/lodestar-ui/references/color-and-theming.md) — танальныя палітры (HCT/OKLCH), семантычныя ролі/слаі станаў, цёмныя/HC/дынамічныя тэмы, кантраст на адрэндэраных пікселях, шырокі гамут/альфа, палітры для візуалізацыі даных, QA тэматызацыі.
- [`iconography-and-imagery.md`](skills/lodestar-ui/references/iconography-and-imagery.md) — сістэмы іконок/сеткі/абрысы/тэставанне зручнасці, сістэмы стыляў ілюстрацый, фатаграфія/арт-дырэкцыя, дастаўка выяў, працэс агляду AI-выяў, кіраванне актывамі.
- [`motion-and-states.md`](skills/lodestar-ui/references/motion-and-states.md) — прынцыпы/тэймінг руху, патэрны пераходаў (кантэйнер/агульная вось/затуханне/звязаныя/View Transitions), мікраўзаемадзеянні, загрузка→кантэнт, сістэмы кнопак/станаў, паменшаны рух.
- [`design-engineering.md`](skills/lodestar-ui/references/design-engineering.md) — кампаноўка CSS/кантэйнерныя запыты/лагічныя ўласцівасці/якарнае пазіцыянаванне/`@starting-style`/View Transitions, LCP/INP/CLS, шрыфты/выявы, фокус/пракрутка ў SPA, парытэт з натыўнымі платформамі, CI-верыфікацыя.

**Патэрны і кампаненты**
- [`interaction-patterns.md`](skills/lodestar-ui/references/interaction-patterns.md) — навігацыя/ІА, анбордынг, формы, загрузка, памылкі/пустыя станы, мадальнасць, дзеянні/меню, спісы/табліцы, пошук, налады, аўтэнтыфікацыя, незваротныя дзеянні, этыка.
- [`page-archetypes.md`](skills/lodestar-ui/references/page-archetypes.md) — шаблон блакіта старонкі + архетыпы праграм: аўтэнтыфікацыя, анбордынг, налады/акаўнт, панэль кіравання, пошук, спіс-дэтайл, памылкі, білінг/каманда; міжстаронкавыя кампаноўкі.
- [`power-user-patterns.md`](skills/lodestar-ui/references/power-user-patterns.md) — клавіятурная мадэль, камандная палітра, гацоткі, меню/кантэкстныя меню, інлайн-рэдагаванне, мульцівыбар/масавыя дзеянні, перацягванне/парадак, панэлі/раздзелены экран/укладкі, адмена/аптымістычны UI.
- [`complex-components.md`](skills/lodestar-ui/references/complex-components.md) — паглыбленыя спецыфікацыі: камбобокс/аўтадапаўненне/мульцівыбар, выбар даты/часу, загрузка/зона скідання, рэдактар багатага тэксту, табліца даных, дрэва, слайдары/лічыльнікі, выбар колеру, каляндар, тост/банер, тултып/паповер, туры.

**Кантэнт, маркетынг і дакументацыя**
- [`content-ux-writing.md`](skills/lodestar-ui/references/content-ux-writing.md) — голас/тон, патэрны тэкстаў UI, даступныя тэксты, лакалізацыя, стылістычныя пагадненні па платформах.
- [`marketing-and-public-pages.md`](skills/lodestar-ui/references/marketing-and-public-pages.md) — галоўная/лэндынг/тарыфы/параўнанне/давер/сацыяльныя доказы/FAQ/пра нас/кантакты, правілы hero і каруселі, кантраст тэксту па-над выявай, станы і QA публічных старонак.
- [`documentation-and-devtools-ux.md`](skills/lodestar-ui/references/documentation-and-devtools-ux.md) — ІА дакументацыі па Diátaxis, анатомія task/API/changelog, прыклады кода/стылявыя даведнікі, CLI і вывад памылак, UX пашырэнняў VS Code/IDE, версіяванне/суправаджэнне.
- [`ecommerce-product-discovery.md`](skills/lodestar-ui/references/ecommerce-product-discovery.md) — галоўная/катэгорыя/PLP/PDP/пошук/фасеты паводле Baymard/NN/g, медыя тавараў/варыянты/апісанні/водгукі/дастаўка/вяртанне/крос-сэл, мабільныя/даступнасць.

**AI, агенты і прадакшн-крафт**
- [`ai-ux.md`](skills/lodestar-ui/references/ai-ux.md) — мадэлі ўзаемадзеяння, анатомія чату/капілота, UX вынікаў, агентны AI, памяць, давер/бяспека, 18 кіраўніцтваў HAX, ацэнкі, антыпатэрны, арыенціры на 2026.
- [`agentic-and-agent-facing.md`](skills/lodestar-ui/references/agentic-and-agent-facing.md) — агентны UX, агенты як карыстальнікі (дрэва даступнасці, зрок, API), інтэрфейсы, гатовыя для агентаў, MCP/A2A/ACP/AP2/NLWeb, засцярога пра llms.txt, стратэгічныя адмовы ад падключэння.
- [`verification-and-ai-evaluation.md`](skills/lodestar-ui/references/verification-and-ai-evaluation.md) — стандарт доказаў, матрыца тэстаў рэалізацыі, axe/Playwright/Storybook/Accessibility Inspector, агляд скрыншотаў, Design2Code/UIClip/DesignBench, даследаванні NN/g пра AI-дызайн (2024–2026), рубрыка ацэнкі супраць слопу, каліброўка суддзі, пратакол актуальнасці.
- [`production-craft.md`](skills/lodestar-ui/references/production-craft.md) — доказы супраць слопу (NN/g 2024–2026), кантэкстны пакет (DESIGN.md/UX), пратакол генерацыі, планка візуальнага майстэрства, кірунак брэнда, візуальнае тэставанне, чырвоныя сцягі, шлюз выпуску ў прадакшн.
- [`generation-playbook.md`](skills/lodestar-ui/references/generation-playbook.md) — абавязковая паслядоўнасць AI-генерацыі, шаблоны (кантэкстны пакет UX, мак-даныя, кірунак, блакіт старонкі, матрыца станаў), працоўныя прыклады ад слопу да прадакшну, зафіксаваная рубрыка, стоп-шлюзы, ацэнка па некалькіх запусках.

**Галіновыя даведнікі**
- [`offline-and-resilience.md`](skills/lodestar-ui/references/offline-and-resilience.md) — правілы офлайн-UX ад web.dev, мадэль станаў злучэння, офлайн па змаўчанні vs. захаванне для офлайну, празрыстасць выдаткаў, сінхранізацыя паміж прыладамі, UX канфліктаў, чэк-ліст.
- [`data-dense-ui.md`](skills/lodestar-ui/references/data-dense-ui.md) — табліцы, шчыльнасць, выбар/масавыя дзеянні, фільтры, пагінацыя/віртуалізацыя, станы, клавіятура/дапаможныя тэхналогіі, архетыпы/метрыкі панэляў, выбар/майстэрства дыяграм, даступнасць, чэк-ліст для маштабу.
- [`commerce-and-subscriptions.md`](skills/lodestar-ui/references/commerce-and-subscriptions.md) — вынікі Baymard па афармленні заказу, правілы checkout/аплаты/гамандцоў, падпіскі, скасаванне, базавыя патрабаванні FTC/BEUC/OECD супраць цёмных патэрнаў, даследаванне NN/g пра адпіску.
- [`identity-security-and-trust.md`](skills/lodestar-ui/references/identity-security-and-trust.md) — UX passkeys/FIDO, NIST 800-63B-4, RFC 9700, сесіі/аднаўленне/выдаленне, згода/прыватнасць, Safety by Design, ICO Children's Code, узроставая праверка Ofcom, мадэрацыя/скаргі/апеляцыі.
- [`notifications-and-messaging.md`](skills/lodestar-ui/references/notifications-and-messaging.md) — выбар канала па тэрміновасці (SMS/push/email/in-app), анатомія кантэнту, асаблівасці платформ, падрыхтоўка да запыту дазволу, перапыннасць (CHI 2016), налады і адпіска, візуальнае майстэрства і даступнасць email/рассылкі.
- [`global-and-input.md`](skills/lodestar-ui/references/global-and-input.md) — пашырэнне тэксту, CLDR/ICU, імёны/адрасы/тэлефоны, шрыфты/пісьменнасці, RTL/bidi, лагічны CSS, формы/аўтазапаўненне/IME/валідацыя/складаныя палі, патэрны памылак GOV.UK.
- [`haptics-sound-and-voice.md`](skills/lodestar-ui/references/haptics-sound-and-voice.md) — прынцыпы тактыльнай аддачы Apple/Android/Microsoft, гукавыя сігналы, мультымадальны голас/дызайн размовы, чэк-лісты прыватнасці/даступнасці.
- [`surfaces-xr-auto-foldables.md`](skills/lodestar-ui/references/surfaces-xr-auto-foldables.md) — visionOS, Android XR (шлемы vs. акуляры, адытыўныя дысплеі), Meta Horizon OS, CarPlay/Android Auto, становішчы складання/двухэкранныя прылады, чэк-лісты.

**Даследаванні, сістэмы і чэк-лісты**
- [`research-methods.md`](skills/lodestar-ui/references/research-methods.md) — эўрыстыкі, якасныя/колькасныя метады, сцэнарыі тэстаў, HEART/SUS/SEQ, A/B-тэставанне, сінтэз.
- [`design-critique-and-redesign.md`](skills/lodestar-ui/references/design-critique-and-redesign.md) — правядзенне крытыкі (NN/g), вызначэнне «добрага» для недэтэрмінаванага AI, суджэнне–ацэнка–ітэрацыя, заснаваныя на доказах антыслоп-стандарты, рэдызайн/непрыманне змен/HEART, спецыфікацыі Nathan Curtis, DTCG 2025.10.
- [`design-systems.md`](skills/lodestar-ui/references/design-systems.md) — архітэктура токенаў, спецыфікацыі кампанентаў, дакументацыя, кіраванне, навучанне на публічных сістэмах, AI-зручныя сістэмы, Google Labs DESIGN.md + кантэкст UX, DTCG 2025.10.
- [`checklists.md`](skills/lodestar-ui/references/checklists.md) — універсальны агляд дызайну, шлюз выпуску WCAG, формы, навігацыя, AI, адпаведнасць платформе, інтэрфейсы для агентаў, офлайн, шчыльнасць даных, камерцыя, ідэнтыфікацыя/бяспека, i18n/увод, тактыльны водгук/голас, XR/аўта, чэк-лісты верыфікацыі, прадакшн-шлюз супраць слопу (§19), чэк-лісты маркетынгу/архетыпаў старонак/майстэрства/для вопытных карыстальнікаў/дызайн-інжынерыі/э-камэрцыі/дакументацыі-email (§20–§25), шаблоны спецыфікацый/перадачы.

**Крыніцы і паходжанне**
- [`sources.md`](skills/lodestar-ui/references/sources.md) — кананічныя спасылкі, даследчыя/пратакольныя крыніцы, даследаванні візуальнага/AI-майстэрства, карта доказаў і паходжання, што змянілася ў 2025–2026 гадах, даведнік па абнаўленні.
- [`sources-extensions.md`](skills/lodestar-ui/references/sources-extensions.md) — спасылкі на крыніцы v1.3.0 (NN/g 2024–2026, Baymard 2026, дакументацыя платформ/дызайн-сістэм, вэб-стандарты, дакументацыя/стылявыя даведнікі) + карта паходжання.

</details>

У рэпазіторыі таксама ёсць: `.claude-plugin/marketplace.json` + `plugins/lodestar-ui/` (плагін Claude Code), `catalog/` (HTTP-каталог OpenCode), `bin/lodestar-ui.mjs` (CLI-інсталятар), `install.sh`, `install.ps1` і `examples/` з сырым HTML і скрыншотамі, выкарыстанымі вышэй.

---

<a id="dev"></a>

## Рэпазіторый і распрацоўка

<details>
<summary><b>Структура, каманды зборкі, валідацыя і чэк-ліст выпуску</b></summary>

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

`plugins/lodestar-ui/skills/lodestar-ui/` і `catalog/lodestar-ui/` **генеруюцца** з `skills/lodestar-ui/` камандай `npm run build` — ніколі не рэдагуйце іх уручную.

```bash
npm run build                      # validate + sync plugin and catalog copies
npm run check                      # fail if generated copies are out of sync
npm test                           # check + CLI dry-run
claude plugin validate .           # validate Claude marketplace (if Claude Code is installed)
claude plugin validate ./plugins/lodestar-ui
npx skills add ./ --list           # verify discovery by the open skills CLI
```

Валідацыя, якую выконвае `scripts/build.mjs`:

- Frontmatter Agent Skills: `name: lodestar-ui`, `description` ≤ 1024 сімвалаў.
- Абмежаванні пераноснасці Antigravity: цела `SKILL.md` ≤ 24 000 байт; кожны файл ≤ 800 радкоў і ≤ 45 KiB.
- Маніфесты плагіна/маркетплейса Claude адпавядаюць версіі пакета.
- Копіі плагіна і каталога пабайтава ідэнтычныя `skills/lodestar-ui/`.

**Чэк-ліст выпуску**

1. Адрэдагуйце `skills/lodestar-ui/` (кананічная крыніца).
2. Павялічце версію ў `package.json`, `plugins/lodestar-ui/.claude-plugin/plugin.json` і `skills/lodestar-ui/SKILL.md` (`metadata.version`).
3. Запусціце `npm run build`; абнавіце `CHANGELOG.md`.
4. Зрабіце коміт і адпраўце змены; апублікуйце ў npm камандай `npm publish --access public`.
5. Карыстальнікі абнаўляюцца праз `npx -y lodestar-ui install` (ці `npx skills update -g`, паўторны запуск аднарадковай каманды або абнаўленне праз `/plugin` у Claude Code).

</details>

---

## Крыніцы, актуальнасць і ліцэнзія

Lodestar UI — гэта адабраны сінтэз публічных кіраўніцтваў па дызайне; кожная крыніца мае спасылку ў [`sources.md`](skills/lodestar-ui/references/sources.md) і [`sources-extensions.md`](skills/lodestar-ui/references/sources-extensions.md) (праверана **ў снежні 2026 года**). Ён не ўзнаўляе прапрыетарную дакументацыю — у ім прынцыпы, парогі і правілы прыняцця рашэнняў выкладзены ўласнымі словамі са спасылкамі. Што да дэталяў канкрэтных выпускаў, то навык прапануе агентам правяраць актуальныя крыніцы. Рытм абнаўленняў: пасля Apple WWDC, Google I/O, Microsoft Build і змен у W3C/WAI.

[MIT](LICENSE) © 2026 ItsVilax · Створана для людзей, якім важна, як адчуваюцца інтэрфейсы, — і для агентаў, якія дапамагаюць іх выпускаць.
