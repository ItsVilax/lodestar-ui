<p align="center">
  <img src="assets/hero.svg" alt="Lodestar UI — интерфейс шешімдеріне бағыт сілтейтін темірқазық. AI агенттеріне арналған платформааралық UX/UI дизайн білім қоры." width="100%" />
</p>

<p align="center">
  <a href="LICENSE"><img alt="MIT лицензиясы" src="https://img.shields.io/badge/license-MIT-1f6feb?labelColor=0d1a3a" /></a>
  <a href="https://agentskills.io"><img alt="Agent Skills үйлесімді" src="https://img.shields.io/badge/Agent%20Skills-compatible-2ea44f?labelColor=0d1a3a" /></a>
  <img alt="40 анықтамалық файл" src="https://img.shields.io/badge/references-40-1f6feb?labelColor=0d1a3a" />
  <img alt="Дереккөздер 2026 жылғы желтоқсанда тексерілді" src="https://img.shields.io/badge/sources-Dec%202026-6f42c1?labelColor=0d1a3a" />
</p>

<p align="center">
  <a href="README.md">English</a> ·
  <a href="README.ru.md">Русский</a> ·
  <a href="README.be.md">Беларуская</a> ·
  <a href="README.uk.md">Українська</a> ·
  <a href="README.kk.md"><b>Қазақша</b></a> ·
  <a href="README.pl.md">Polski</a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.hi.md">हिन्दी</a>
</p>

**Lodestar UI** — код жазатын AI агенттерге аға өнім дизайнерінің, дизайн-жүйелер инженерінің және қолжетімділік жөніндегі маманның пайымдау қабілетін беретін тегін, ашық бастапқы коды бар [Agent Skill](https://agentskills.io).

Сервер іске қосудың, API кілттерінің, MCP баптауының қажеті жоқ — агентеңіз дизайн жасамас бұрын оқитын Markdown ғана. Бір негізгі `SKILL.md` және **38 тереңдетілген анықтама мен 2 дереккөз картасы** Apple HIG, Material 3 / M3 Expressive, Fluent 2, Web, WCAG 2.2, өндірістік шеберлік пен anti-slop, UX жазуы, AI және агенттік UX, зерттеулер, дизайн-жүйелер және checkout бетінен offline режиміне дейінгі салалық нұсқаулықтарды қамтиды.

Ол Claude Code, Codex, OpenCode, Google Antigravity, DeepSeek Harness, Hermes Agent, Cursor, Gemini CLI, GitHub Copilot және [тағы 70+ harness](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) сияқты жүйелермен жұмыс істейді.

> **Нәтижесі:** агентеңіз дәлелдеп бере алатын интерфейстер — платформаға сай, әдепкіде-ақ қолжетімді, нақты мәтінмен, әр күйі ойластырылған және оқыту деректерінің орташа көрінісі емес, әдейі таңдалған көрініспен.

## Бір жолмен бастаңыз

```bash
# macOS / Linux
curl -fsSL https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.sh | sh

# Windows PowerShell
irm https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.ps1 | iex
```

Орнатқыш соңғы skill-ді тікелей GitHub-тан жүктеп, оны компьютеріңіздегі барлық қолдау көрсетілетін harness ішіне көшіреді (Claude Code, Codex, OpenCode, Google Antigravity, DeepSeek Harness, Hermes Agent және ортақ `~/.agents/skills` қалтасы). Node.js қажет емес, әрі оны қайта іске қосу skill-ді жаңартады. `skills` CLI, жоба ішінде орнату, бір ғана harness немесе Claude Code плагині керек пе? [Барлық орнату нұсқаларын көру ↓](#install)

---

## Неліктен бұл өзгеше әсер қалдырады

Көптеген агенттер әжептәуір көрінетін экран жасай алады. Ал Lodestar UI экранның айналасындағы шешімдерге — тіпті біреу CSS жазбай тұрып қабылданатын шешімдерге де — баса назар аударады.

- **Пиксельден бұрын — контекст.** Skill алдымен шағын контекст жиынтығын құрастырады: пайдаланушы мен міндет, визуалды бағыт, валидациядан өткен токендер, нақты мазмұн. Бұл нәтиженің бірдей жалпыға ортақ sans-serif + ашық акцент үлгісіне айналып кетуіне жол бермейді.
- **Дәлелді ережелер.** Шешімдер өз дереккөзін атайды — «Apple HIG › Materials», «Material 3 › Buttons», «WCAG 2.2 SC 2.4.11», NN/g зерттеулері — ал авторлық эвристикалар *Synthesis* деп белгіленеді. Ойдан шығарылған стандарттар жоқ.
- **Күйлердің толық спектрі.** Әдепкі, hover, focus, басылған, таңдалған, өшірілген, жүктелу, бос, ішінара, қате, offline, рұқсаттан бас тартылған, ұзын мәтін, 200% мәтін, RTL, қараңғы режим, жоғары контраст, қозғалысты азайту.
- **Бір реттік макет емес, цикл.** Генерация → бекітілген рубрика бойынша сын → түзету → қайта тексеру. Skill «дайын» дегенді әдемі скриншот жасау емес, тексеру тізімдері мен өндірістік релиз қақпасынан өту деп түсінеді.
- **Нұсқаулықтар қақтығысқанда басымдық анық.** Қолжетімділік, қауіпсіздік және заңдылық → пайдаланушы мақсаттары мен келісімі → платформа конвенциялары → өнімнің біртұтастығы → бренд пен эстетика.
- **Әдепкіде-ақ өзекті.** Дереккөздер **2026 жылғы желтоқсанда** тексерілді; белсенді сілтемелер мен қайсысы сыртқы зерттеулерге негізделгенін, қайсысы авторлық жұмыс нұсқаулығы екенін көрсететін шығу тегі картасы бар.

---

<a id="examples"></a>

## Іс жүзінде қалай көрінеді

Бірдей промпт, бірдей модель, жаңа контекст — әрі **тапсырмада дизайн жаргоны да, ишара да жоқ**. Төрт subagent екі қарапайым сұрау алды: PulseBoard үшін лендинг беті және Relay үшін dashboard. Бір топ Lodestar UI-ды жүктеді; екіншісіне ешқандай skill пайдаланбау немесе репозиторийді оқымау айтылды. Кейін HTML файлдарында ештеңе өзгертілген жоқ.

Айырмашылық қарапайым келуші сезінетіндей етіп әдейі көрсетілген: нөмірленген белгілер экрандағы нақты нәрселерді нұсқайды, ал төмендегі кестелер олардың неге маңызды екенін қарапайым тілмен түсіндіреді. Промпттар, бастапқы файлдар, скриншоттар және шектеулер [`examples/`](examples/README.md) ішінде.

### 1 · PulseBoard лендинг беті: ол сеніміңізге лайық па?

<p align="center">
  <a href="examples/compare/pulseboard-comparison.png"><img src="examples/compare/pulseboard-comparison.png" alt="PulseBoard лендинг бетін қатар салыстыру: сол жақта — skill-сіз, оң жақта — Lodestar UI-мен. 1-белгі сол жақтағы ойдан шығарылған рейтингтер мен логотиптерді оң жақтағы «Үлгі деректер» белгісімен салыстырады; 2-белгі жалпылама түйінді нақты әрекеттер тізімімен салыстырады." width="100%" /></a>
</p>

| # | Қарапайым келуші нені байқайды | Skill-сіз | Lodestar UI-мен |
|---|---|---|---|
| **1** | **Дәлелге сене аламын ба?** | Бес жұлдыз — «380+ иесінен 4.9/5» — қоса «2,400+ дүкен, студия мен кафе сенеді» деген жазу, алты клиент логотипі және жасыл **Белсенді** белгісі. Мұның бәрі ойдан шығарылған өнім үшін әдейі ойлап табылған. | Ойдан шығарылған рейтингтер, пікірлер немесе клиент логотиптері жоқ. Dashboard-та **Үлгі деректер** деп белгіленген, ал беттің төменгі бөлігінде PulseBoard ойдан шығарылған өнім және әрбір көрсеткіш тек мысал екені жазылған. |
| **2** | **Алдын ала қарау нақты құндылықты көрсете ме?** | Әдемі көрінетін түсім диаграммасы және бір ғана жалпылама бір жолдық кеңес: «Қайталама тапсырыстар 22%-ға өсті». | Не өзгергенін және оның себебін айтып, содан кейін нақты келесі қадамдарды ұсынатын «Дүйсенбілік қысқаша есеп»: «Сұлы сүтін сәрсенбіге дейін қайта тапсырыңыз», «Сенбідегі жарнама бюджетінің $60-ын қайта бөліңіз» — ал тәуекелде $340 тұр. |
| | **Баға түсінікті ме?** | Айлық/жылдық ауыстырғыштың артында үш тариф; жаңарту және деректерге иелік ету туралы мәліметтер төменіректе шашыраңқы орналасқан. | Екі баға қатар көрсетілген (мысалы, айына $29 немесе жылдық төлеммен айына $24), бір бизнес үшін салыққа дейінгі баға USD-мен көрсетілген, 14 күндік сынақ мерзімі, бас тарту және экспорт шарттары қарапайым сөздермен баяндалған. |

Толық өлшем: [skill-сіз](examples/pulseboard/without-skill.png) · [Lodestar UI-мен](examples/pulseboard/with-skill.png) · толық беттер: [skill-сіз](examples/pulseboard/without-skill-full.jpg) / [Lodestar UI-мен](examples/pulseboard/with-skill-full.jpg) · бастапқы HTML [`examples/pulseboard/`](examples/pulseboard/) қалтасында.

### 2 · Relay қолдау dashboard-ы: сандар қабырғасы ма, әлде әрекет етуге арналған орын ба?

<p align="center">
  <a href="examples/compare/relay-comparison.png"><img src="examples/compare/relay-comparison.png" alt="Relay қолдау dashboard-ын қатар салыстыру: сол жақта — skill-сіз, оң жақта — Lodestar UI-мен. 1-белгі жалпылама сәлемдесуді «7 өтінімге назар аудару қажет» деген анық тақырыппен салыстырады; 2-белгі жалаң KPI карталарын мақсатты мәндері мен іріктеме көлемдері бар метрикалармен салыстырады; 3-белгі белгісі жоқ демо деректерді көрінетін «Үлгі деректер» және «Демо жұмыс кеңістігі» белгілерімен салыстырады." width="100%" /></a>
</p>

| # | Қарапайым келуші нені байқайды | Skill-сіз | Lodestar UI-мен |
|---|---|---|---|
| **1** | **Алдымен не істеуім керек?** | «Қайырлы таң, Майя» және төрт үлкен орташа сан; нақты кезек олардан төмен басталады. | Тақырыпта ашық жазылған: **«Қазір 7 өтінімге назар аудару қажет.»** Экрандағы ең басты нәрсе — өтінім кезегі, ал мерзімі өткен және шұғыл өтінімдер ең жоғарыда тұр. |
| **2** | **Сандардың мағынасы бар ма?** | «128 ашық өтінім», «2м 14с», «94.2%», «91.2%» және жасыл/қызыл көрсеткілер — бірақ көбінде мақсатты мән де, іріктеме көлемі де, «немен салыстырғанда?» деген жауап та жоқ. | Әрбір метрикада мақсатты мән, кезең және іріктеме көрсетілген: «2м 34с · Мақсат ≤ 4м · Бүгін 168 жауап»; «92% · Мақсат ≥ 90% · 376 жауаптың 214-і»; «94.6% · Мақсат ≥ 95% · 168 жауаптың 159-ы талапқа сай». |
| **3** | **Бұл нақты деректер ме?** | Атауы бар жұмыс кеңістігі, команда және агенттер жұмыс істеп тұрған нақты операция ретінде көрсетілген; деректердің демо екені еш жерде жазылмаған. | Тақырыптың қасында **Үлгі деректер** тұр, ал бүйірлік панельде «Демо жұмыс кеңістігі — тек үлгі деректер, нақты клиент жазбалары жоқ» деп жазылған. |

Екі dashboard та 1440×1000 өлшемінде бір экранға сыяды. Сұралмаса да, skill жүктелген топ жұмыс істейтін қараңғы тақырып пен жоғары контраст қолдауын да қосты: [қосымша қараңғы режим салыстыруын қараңыз](examples/compare/relay-dark-comparison.png).

**Шыншыл қорытынды:** бастапқы нұсқа — әдейі әлсіз қарсылас емес, ол сауатты жасалған, тартымды бет. Skill беттің *не істейтінін* өзгертеді: ойдан шығарылған дәлелді адал үлгі деректермен алмастырады, сандарды мақсатты мәндер мен контекст арқылы шешімдерге айналдырады және өз жұмысын өзі тексереді (PulseBoard үшін: 1440px және 390px өлшемдерінде axe-core 0 бұзушылық, 320px-ке дейін көлденең жылжыту жоқ, нысанның валидация/жүктелу/сәттілік күйлері тексерілген). Әр топ үшін бір іске қосу — бұл көрсету, бенчмарк емес; промпттарды, агент есептерін және шектеулерді [`examples/README.md`](examples/README.md) файлынан оқыңыз.

---

<a id="usage"></a>

## Агенттен не сұрауға болады

Орнатылғаннан кейін міндет UI немесе UX-ке қатысты болғанда, skill өздігінен іске қосылады. Оны тікелей де шақыруға болады:

- **OpenCode** — `@lodestar-ui` деп еске түсіріңіз немесе дизайн туралы сұрақ қоя салыңыз; оны `skill` құралы жүктейді.
- **Claude Code** — `/lodestar-ui` (skill орнатуы) немесе `/lodestar-ui:lodestar-ui` (плагин).
- **Antigravity / Hermes Agent** — `/lodestar-ui`.
- **Codex / DeepSeek Harness / басқалары** — қарапайым тілмен сұрай беріңіз.

| Агентке қоятын сұрағыңыз | Не аласыз |
|---|---|
| Apple Pay, сақталған карталар және мекенжай нысаны бар iOS-ке арналған checkout экранын жасаңыз. | Экран спецификациясы: орналасу, күйлер, токендер, VoiceOver белгілері және әрбір таңдаудың негізіндегі платформа ережелері. |
| Осы dashboard-ты UX мәселелері мен WCAG 2.2 AA бұзушылықтарына тексеріңіз. | Ережелерге сілтемелері мен нақты түзетулері бар, ауырлығы бойынша реттелген шолу (Blocker / High / Medium / Low). |
| «Команда мүшелері» беті үшін бос, жүктелу, қате және рұқсат берілмеген күйлерін жазыңыз. | Әр күй үшін нақты мәтін мен орналасу — «Бірдеңе қате кетті» сияқты орын толтырғыштар емес. |
| Android-тегі FilterChip үшін компонент спецификациясын беріңіз: нұсқалар, күйлер, пернетақта, TalkBack, токендер. | Құрылымы, барлық күйлері, өзара әрекеттесуі, қолжетімділік семантикасы, қозғалыс және токендерге сілтемелер. |
| Осы микротекстке аудит жүргізіп, қате хабарлары мен батырмаларды қайта жазыңыз. | Негіздемесі мен таңба саны көрсетілген «контекст / ағымдағы мәтін / жаңа нұсқа» кестесі. |
| Электрондық хат жіберіп, файлдарды өңдей алатын AI агентке арналған бекіту ағынын жасаңыз. | Растау, кері қайтару/тоқтату, аудит ізі және адамға эскалациясы бар агенттік UX. |
| Біздің `DESIGN.md` токендерімізді пайдаланып, жалпыға ортақ AI-dashboard көрінісінсіз өндірістік деңгейдегі аналитикалық dashboard жасаңыз. | Шешімге бірінші кезекте мән беретін dashboard жоспары, диаграмма таңдауы, тығыздық ережелері, күйлер және anti-slop сыны. |
| Нақты дәлелдер мен ашық баға белгілеуге негізделген SaaS landing және баға бетін жасаңыз. | Бет құрылымы, hero/CTA ережелері, салыстыру кестесі, баға туралы ақпаратты ашу, FAQ және жария беттің QA-сы. |
| Электрондық саудадағы өнім іздеу дәлелдерін пайдаланып, осы өнім туралы бетті қайта жасаңыз. | Іздеу, фасеттер, нұсқалар, пікірлер, жеткізу және мобильді мінез-құлықты қамтитын PDP/санат шолуы. |
| API-іміз үшін әзірлеушілер құжаттамасы мен CLI қате шығысын жазыңыз. | Diátaxis негізіндегі ақпараттық архитектура, тапсырма/API анықтамасының құрылымы, қолжетімді код блоктары және көмектесетін қате мәтіндері. |

---

<a id="install"></a>

## Орнату және жаңарту

### 1-нұсқа — бір жолды орнатқыштар (ұсынылады · Node.js қажет емес)

```bash
# macOS / Linux
curl -fsSL https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.sh | sh

# Windows PowerShell
irm https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.ps1 | iex
```

Орнатқыштар Lodestar UI-дың соңғы нұсқасын GitHub-тан жүктеп, skill-ді Claude Code, Codex, OpenCode, Google Antigravity, DeepSeek Harness (DSH), Hermes Agent және әмбебап `.agents/skills` қалтасын қоса алғанда, барлық қолдау көрсетілетін harness ішіне көшіреді. Жаңарту үшін кез келген уақытта қайта іске қосыңыз; алдыңғы көшірмелер толық алмастырылады.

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

| Қай жерге орнайды | Жол |
|---|---|
| Claude Code | `~/.claude/skills/lodestar-ui` |
| Codex + әмбебап `.agents` | `~/.agents/skills/lodestar-ui` |
| OpenCode | `~/.config/opencode/skills/lodestar-ui` |
| Google Antigravity | `~/.gemini/config/skills/lodestar-ui` |
| DeepSeek Harness (DSH) | `~/.dsh/skills/lodestar-ui` |
| Hermes Agent | `~/.hermes/skills/lodestar-ui` |

<details>
<summary><b>Орнатудың басқа жолдары: skills CLI, Claude Code плагині, OpenCode каталогы, қолмен көшіру немесе бастапқы кодтан CLI</b></summary>

### 2-нұсқа — әмбебап Agent Skills CLI (78+ harness)

Ол Claude Code, Codex, OpenCode, Antigravity, Hermes Agent, Cursor, Gemini CLI, GitHub Copilot, Cline, Windsurf, Zed, Roo Code, Amp, Kiro, Warp, Qwen Code және [тағы 70+](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) сияқты құралдармен жұмыс істейді. Node.js 22.20+ қажет.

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

- Windows кеңесі: символдық сілтемелер қолжетімсіз болса, `--copy` қосыңыз (`npx skills add ItsVilax/lodestar-ui -g -a claude-code --copy -y`).
- Жаңарту: `npx skills update -g`. Жою: `npx skills remove lodestar-ui -g -a claude-code`.

### 3-нұсқа — Claude Code-тың өзіндік плагин маркетплейсі

```bash
claude plugin install lodestar-ui --marketplace ItsVilax/lodestar-ui
```

Немесе Claude Code ішінде:

```text
/plugin marketplace add ItsVilax/lodestar-ui
/plugin install lodestar-ui@lodestar
```

Плагин аттар кеңістігіне орналасқандықтан, оны `/lodestar-ui:lodestar-ui` деп шақырыңыз. Қарапайым `/lodestar-ui` пәрменін ұнатсаңыз, 1 немесе 2-нұсқаны пайдаланыңыз.

### 4-нұсқа — OpenCode қашықтағы каталогы (`opencode.jsonc` арқылы автоматты синхрондалады)

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "skills": [
    "https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/catalog/"
  ]
}
```

OpenCode алдымен `catalog/index.json`, содан кейін `catalog/lodestar-ui/*` (барлық 41 файл) жүктейді. Жазбада `version` өрісі болады; оны көтеру кэштегі көшірмелерді жаңартады.

### 5-нұсқа — қолмен көшіру

`skills/lodestar-ui/` қалтасын harness-ыңыздың skills қалтасына көшіріңіз:

```text
Claude Code        ~/.claude/skills/lodestar-ui/            (or .claude/skills/)
Codex              ~/.agents/skills/lodestar-ui/            (or .agents/skills/)
OpenCode           ~/.config/opencode/skills/lodestar-ui/   (or .opencode/skills/)
Antigravity        ~/.gemini/config/skills/lodestar-ui/     (or .agents/skills/)
DeepSeek Harness   ~/.dsh/skills/lodestar-ui/               (or .dsh/skills/)
Hermes Agent       ~/.hermes/skills/lodestar-ui/            (or .agents/skills/)
Universal          ~/.agents/skills/lodestar-ui/
```

### 6-нұсқа — клоннан орнатушы CLI (Node.js 18+)

`bin/lodestar-ui.mjs` ішіндегі CLI-дың ешқандай тәуелділігі жоқ. Репозиторийді клондап, оны тікелей іске қосыңыз:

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

> **Ескертпе:** `lodestar-ui` npm пакеті осы репозиторийде дайындалып қойған, бірақ әлі жалпыға қолжетімді npm тізілімінде жарияланған жоқ — ол жарияланғанша жоғарыдағы GitHub-қа негізделген нұсқаларды пайдаланыңыз.

</details>

<details>
<summary><b>Harness қолдау матрицасы (Claude Code, Codex, OpenCode, Cursor, Gemini CLI, Copilot және тағы 70+)</b></summary>

Төмендегі кестеде `--harness <id>` — екі бір жолды орнатқыштың да жалаушасы, ал `-a <id>` — `npx skills add ItsVilax/lodestar-ui -g -a <id> -y` пәрменінің қысқа түрі. Harness ID-лері: `claude-code`, `codex`, `opencode`, `antigravity`, `dsh`, `hermes`, `agents`.

| Harness | Орнату тәсілі | Жаһандық орналасу жолы | Ескертпелер |
|---|---|---|---|
| **Claude Code** | `--harness claude-code` · `-a claude-code` · немесе плагин | `~/.claude/skills/lodestar-ui` | Плагин → `/lodestar-ui:lodestar-ui`; skill → `/lodestar-ui` |
| **OpenAI Codex** | `--harness codex` · `-a codex` | `~/.agents/skills/lodestar-ui` | Құралдар арасындағы `.agents/skills` қалтасынан жүктеледі |
| **OpenCode** | `--harness opencode` · қашықтағы каталог · `-a opencode` | `~/.config/opencode/skills/lodestar-ui` (native) / `~/.agents/skills/lodestar-ui` | Автоматты түрде шақырылады; `lodestar-ui` деп еске түсіріңіз |
| **Google Antigravity** | `--harness antigravity` · `-a antigravity` | `~/.gemini/config/skills/lodestar-ui` | Жұмыс кеңістігі деңгейі: `.agents/skills/lodestar-ui`; `/lodestar-ui` деп шақырыңыз |
| **DeepSeek Harness (DSH)** | `--harness dsh` · `-a deepseek-harness` | `~/.dsh/skills/lodestar-ui` | Жоба: `.dsh/skills/lodestar-ui`; DSH `.agents/skills` қалтасын да оқиды |
| **Hermes Agent** | `--harness hermes` · `-a hermes-agent` | `~/.hermes/skills/lodestar-ui` | `/lodestar-ui` деп шақырыңыз немесе `/skills` тізімін қараңыз |
| **Cursor** | `npx skills add ItsVilax/lodestar-ui -g -a cursor -y` | `~/.agents/skills/lodestar-ui` | Ашық `skills` CLI арқылы |
| **Gemini CLI** | `npx skills add ItsVilax/lodestar-ui -g -a gemini-cli -y` | `~/.agents/skills/lodestar-ui` | Ашық `skills` CLI арқылы |
| **GitHub Copilot** | `npx skills add ItsVilax/lodestar-ui -g -a github-copilot -y` | `~/.agents/skills/lodestar-ui` | Ашық `skills` CLI арқылы |
| **Cline, Windsurf, Zed, Amp, Roo Code, Kiro, Warp, Qwen Code, …** | `npx skills add ItsVilax/lodestar-ui -g -a <agent> -y` | агент бойынша | Толық агент ID-лері: [skills құжаттамасы](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) |
| **Қалғанының бәрі** | `npx skills add ItsVilax/lodestar-ui -g --agent '*' -y` | агент бойынша | Қолдау көрсетілетін барлық 78 агентке орнатылады |

Жаңарту / жою: жаңарту үшін кез келген орнатқышты қайта іске қосыңыз. Жою үшін клоннан `node bin/lodestar-ui.mjs remove --harness <id>` немесе `npx skills remove lodestar-ui -g -a <id>` пәрменін орындаңыз, не `<skills-dir>/lodestar-ui` қалтасын жойыңыз.

</details>

---

<a id="inside"></a>

## Ішінде не бар

Негізгі [`SKILL.md`](skills/lodestar-ui/SKILL.md) файлы шағын (24 КБ-тан аз) болып қалады, сондықтан жылдам жүктеледі: жұмыс моделі, басымдық тәртібі, әмбебап дизайн заңдары, платформааралық жылдам анықтама, playbook-тар, шешімге жеткізетін қысқа жолдар, тәуекел белгілері және нәтиже тапсыру конвенциялары. Тереңдетілген материалдар `references/` қалтасынан қажетіне қарай жүктеледі:

| Сала | Файлдар | Не қамтиды |
|---|---:|---|
| **Платформалар және жүйелер** | 5 | Apple HIG (Liquid Glass, iPhone Duo, Generative AI), Material 3 / M3 Expressive / Android, Fluent 2 / Windows 11, Web және басқа платформалар (HarmonyOS, One UI, KDE, GNOME, ойындар, XR, TV, киілетін құрылғылар, дауыс). |
| **Негіздер және шеберлік** | 8 | WCAG 2.2 қолжетімділігі, визуалды дизайн, бренд және арт-бағыт, типографика, түс және тақырыптау, иконография және бейнелер, қозғалыс және күйлер, дизайн-инженерия. |
| **Үлгілер және компоненттер** | 4 | Өзара әрекет үлгілері, бет архетиптері, қуатты пайдаланушы үлгілері, күрделі компоненттер. |
| **Мазмұн, маркетинг және құжаттама** | 4 | UX жазуы, жария/маркетинг беттері, әзірлеушілер құжаттамасы және DevTools UX, электрондық саудада өнімді табу. |
| **AI, агенттер және өндірістік шеберлік** | 5 | AI UX, агенттік және агентке арналған дизайн (MCP/A2A/ACP/AP2/NLWeb), верификация және AI бағалау, өндірістік шеберлік және anti-slop, генерация playbook-ы. |
| **Салалық нұсқаулықтар** | 8 | Offline және төзімділік, дерекке бай dashboard-тар, сауда және жазылымдар, сәйкестендіру/қауіпсіздік/сенім, хабарламалар және месседжинг, жаһандық i18n/енгізу, гаптика/дыбыс/дауыс, XR/авто/бүктелетін құрылғылар. |
| **Зерттеу, жүйелер және тексеру тізімдері** | 4 | Зерттеу әдістері, сын және қайта дизайн, дизайн-жүйелер және токендер, тексеру тізімдері және спецификация/тапсыру үлгілері. |
| **Дереккөздер және шығу тегі** | 2 | Канондық сілтемелер, зерттеу дереккөздері, шығу тегі картасы (алынған vs. авторлық), 2025–2026 жылдары не өзгергені. |

<details>
<summary><b>Барлық 40 анықтамалық файлды шолыңыз</b></summary>

**Платформалар және жүйелер**
- [`apple-hig.md`](skills/lodestar-ui/references/apple-hig.md) — Apple HIG қағидаттары, негіздері, үлгілері, компоненттері, енгізу тәсілдері, платформалық ережелер, Liquid Glass, iPhone Duo, Generative AI.
- [`material-android.md`](skills/lodestar-ui/references/material-android.md) — Material 3, M3 Expressive, түс/қаріп/пішін/қозғалыс/орналасу негіздері, компоненттер, Android, Wear OS, TV, XR, Auto.
- [`microsoft-fluent.md`](skills/lodestar-ui/references/microsoft-fluent.md) — Fluent 2, Windows 11 қағидаттары, токендер, Mica/Acrylic, WinUI/Fluent React, Microsoft қолжетімділігі және жазу тәсілдері.
- [`other-platforms.md`](skills/lodestar-ui/references/other-platforms.md) — HarmonyOS, One UI, KDE, GNOME, ойындар, XR эвристикасы, TV, киілетін құрылғылар, автомобиль, дауыс.
- [`web.md`](skills/lodestar-ui/references/web.md) — Семантикалық HTML, ARIA, фокус/пернетақта, нысандар, адаптивтілік, қозғалыс, Core Web Vitals, i18n, PWA, токендер.

**Негіздер және шеберлік**
- [`accessibility.md`](skills/lodestar-ui/references/accessibility.md) — WCAG 2.2 (жаңа критерийлерді қоса), семантика/ARIA, салалық ережелер, платформа мүмкіндіктері, заңдық контекст, тестілеу.
- [`visual-design.md`](skills/lodestar-ui/references/visual-design.md) — Иерархия, аралық/тор, типографика, түс, иконкалар/бейнелер, қозғалыс, биіктік/пішін, қараңғы режим, деректер визуализациясы, DTCG токендері, NN/g/Carbon/Polaris шеберлік ережелері, AI-бейнелерді тексеру.
- [`brand-and-art-direction.md`](skills/lodestar-ui/references/brand-and-art-direction.md) — Бренд жүйесі, логотип/таңбалар, ерекше активтер, арт-бағыт, өнімдегі бренд, адами/қолмен жасалған сенім сигналдары, брендтің anti-slop тексеру тізімі.
- [`typography-craft.md`](skills/lodestar-ui/references/typography-craft.md) — Қаріп рөлдері/токендері, қаріп таңдау/оқылымдылық, жол ұзындығы/жоларалық/әріп аралығы, айнымалы қаріптер/OpenType, микротипографика, қаріп жүктеу/өнімділік, жазу жүйелерін қамту/қолжетімділік.
- [`color-and-theming.md`](skills/lodestar-ui/references/color-and-theming.md) — Тоналды палитралар (HCT/OKLCH), семантикалық рөлдер/күй қабаттары, қараңғы/HC/динамикалық тақырыптар, шығарылған пиксельдердегі контраст, кең гамут/альфа, деректер визуализациясы палитралары, тақырыптау QA.
- [`iconography-and-imagery.md`](skills/lodestar-ui/references/iconography-and-imagery.md) — Иконка жүйелері/тор/сызық/қолданушылық тестілеу, иллюстрация стилі жүйелері, фотография/арт-бағыт, бейне жеткізу, AI-бейнелерді тексеру жұмыс ағыны, активтерді басқару.
- [`motion-and-states.md`](skills/lodestar-ui/references/motion-and-states.md) — Қозғалыс қағидаттары/уақыттау, ауысу үлгілері (container/shared-axis/fade/connected/View Transitions), микроөзара әрекеттер, жүктелу→мазмұн, батырма/күй жүйелері, қозғалысты азайту.
- [`design-engineering.md`](skills/lodestar-ui/references/design-engineering.md) — CSS орналасуы/container queries/логикалық қасиеттер/anchor positioning/`@starting-style`/View Transitions, LCP/INP/CLS, қаріптер/бейнелер, SPA фокусы/жылжуы, native паритет, CI верификациясы.

**Үлгілер және компоненттер**
- [`interaction-patterns.md`](skills/lodestar-ui/references/interaction-patterns.md) — Навигация/IA, onboarding, нысандар, жүктелу, қателер/бос күйлер, модальділік, әрекеттер/мәзірлер, тізімдер/кестелер, іздеу, баптаулар, аутентификация, жойқын әрекеттер, этика.
- [`page-archetypes.md`](skills/lodestar-ui/references/page-archetypes.md) — Бет блюпринтінің үлгісі + қосымша архетиптері: аутентификация, onboarding, баптаулар/аккаунт, dashboard, іздеу, list-detail, қателер, төлем/команда; бетаралық орналасулар.
- [`power-user-patterns.md`](skills/lodestar-ui/references/power-user-patterns.md) — Пернетақтаға бірінші кезекте сүйенетін модель, пәрмен палитрасы, жарлықтар, мәзірлер/контекстік мәзірлер, кірістірілген өңдеу, көп таңдау/топтамалық әрекеттер, сүйреп тастау/қайта реттеу, панельдер/бөлінген көрініс/қойындылар, кері қайтару/оптимистік UI.
- [`complex-components.md`](skills/lodestar-ui/references/complex-components.md) — Терең спецификациялар: combobox/autocomplete/multi-select, күн/уақыт таңдағыш, жүктеу/dropzone, бай мәтін редакторы, деректер торы, ағаш, жүгірткілер/санақтық, түс таңдағыш, күнтізбе, toast/banner, tooltip/popover, турлар.

**Мазмұн, маркетинг және құжаттама**
- [`content-ux-writing.md`](skills/lodestar-ui/references/content-ux-writing.md) — Дауыс/тон, UI мәтін үлгілері, қолжетімді жазу, локализация, платформа бойынша стиль конвенциялары.
- [`marketing-and-public-pages.md`](skills/lodestar-ui/references/marketing-and-public-pages.md) — Басты бет/landing/бағалар/салыстыру/сенім/әлеуметтік дәлел/FAQ/біз туралы/байланыс, hero және карусель ережелері, сурет үстіндегі мәтін контрасты, жария беттердің күйлері/QA.
- [`documentation-and-devtools-ux.md`](skills/lodestar-ui/references/documentation-and-devtools-ux.md) — Diátaxis құжаттама IA-сы, тапсырма/API/changelog анатомиясы, код үлгілері/стиль нұсқаулықтары, CLI және қате шығарылымы, VS Code/IDE кеңейтімінің UX-і, нұсқалау/сүйемелдеу.
- [`ecommerce-product-discovery.md`](skills/lodestar-ui/references/ecommerce-product-discovery.md) — Baymard/NN/g басты бет/санат/PLP/PDP/іздеу/фасеттер, өнім медиасы/нұсқалар/сипаттамалар/пікірлер/жеткізу/қайтару/кросс-сату, мобильді/қолжетімділік.

**AI, агенттер және өндірістік шеберлік**
- [`ai-ux.md`](skills/lodestar-ui/references/ai-ux.md) — Өзара әрекет модельдері, чат/copilot анатомиясы, шығыс UX-і, агенттік AI, жады, сенім/қауіпсіздік, HAX 18 нұсқаулығы, бағалаулар (evals), антипаттерндер, 2026 жылғы бағыттар.
- [`agentic-and-agent-facing.md`](skills/lodestar-ui/references/agentic-and-agent-facing.md) — Агенттік UX, агенттер пайдаланушы ретінде (қолжетімділік ағашы, көру, API), агентке дайын интерфейстер, MCP/A2A/ACP/AP2/NLWeb, llms.txt туралы ескертпе, стратегиялық бас тартулар.
- [`verification-and-ai-evaluation.md`](skills/lodestar-ui/references/verification-and-ai-evaluation.md) — Дәлел стандарты, іске асыруды тексеру матрицасы, axe/Playwright/Storybook/Accessibility Inspector, скриншоттарды шолу, Design2Code/UIClip/DesignBench, NN/g AI дизайн зерттеулері (2024–2026), anti-slop бағалау рубрикасы, бағалаушыны калибрлеу, өзектілік протоколы.
- [`production-craft.md`](skills/lodestar-ui/references/production-craft.md) — Anti-slop дәлелдері (NN/g 2024–2026), контекст жиынтығы (DESIGN.md/UX), генерация протоколы, визуалды шеберлік деңгейі, бренд бағыты, визуалды тестілеу, тәуекел белгілері, өндірістік релиз қақпасы.
- [`generation-playbook.md`](skills/lodestar-ui/references/generation-playbook.md) — Міндетті AI генерация тізбегі, үлгілер (UX контекст жиынтығы, жалған деректер, бағыт, бет блюпринті, күй матрицасы), slop→өндіріс жолындағы толық талданған мысалдар, бекітілген рубрика, тоқтату қақпалары, бірнеше рет іске қосу арқылы бағалау.

**Салалық нұсқаулықтар**
- [`offline-and-resilience.md`](skills/lodestar-ui/references/offline-and-resilience.md) — web.dev-тің offline UX ережелері, байланыс күйлерінің моделі, әдепкіде offline vs. кейінге сақтау, шығындардың ашықтығы, көп құрылғылы синхрондау, қақтығыстар UX-і, тексеру тізімі.
- [`data-dense-ui.md`](skills/lodestar-ui/references/data-dense-ui.md) — Кестелер, тығыздық, таңдау/топтамалық әрекеттер, сүзгілер, беттеу/виртуализация, күйлер, пернетақта/AT, dashboard архетиптері/метрикалар, диаграмма таңдау/шеберлік, қолжетімділік, масштабтау тексеру тізімі.
- [`commerce-and-subscriptions.md`](skills/lodestar-ui/references/commerce-and-subscriptions.md) — Baymard-тың checkout бойынша тұжырымдары, checkout/төлем/әмиян ережелері, жазылымдар, жазылымнан бас тарту, FTC/BEUC/OECD dark-pattern негіздемесі, NN/g-дің жазылымнан бас тарту туралы зерттеуі.
- [`identity-security-and-trust.md`](skills/lodestar-ui/references/identity-security-and-trust.md) — Passkeys/FIDO UX, NIST 800-63B-4, RFC 9700, сессиялар/қалпына келтіру/жою, келісім/құпиялылық, Safety by Design, ICO Children's Code, Ofcom-ның жас шамасын растауы, модерация/шағым/апелляция.
- [`notifications-and-messaging.md`](skills/lodestar-ui/references/notifications-and-messaging.md) — Шұғылдығына қарай арна таңдау (SMS/push/email/қосымша ішінде), мазмұн анатомиясы, платформа ерекшеліктері, рұқсатты алдын ала дайындау, interruptibility (CHI 2016), қалаулар және жазылымнан бас тарту, email/newsletter визуалды шеберлігі және қолжетімділігі.
- [`global-and-input.md`](skills/lodestar-ui/references/global-and-input.md) — Мәтіннің кеңеюі, CLDR/ICU, атаулар/мекенжайлар/телефондар, қаріптер/жазу жүйелері, RTL/bidi, логикалық CSS, нысандар/автотолтыру/IME/валидация/күрделі өрістер, GOV.UK қате үлгілері.
- [`haptics-sound-and-voice.md`](skills/lodestar-ui/references/haptics-sound-and-voice.md) — Apple/Android/Microsoft гаптика қағидаттары, дыбыс белгілері, мультимодальды дауыс/әңгіме дизайны, құпиялылық/қолжетімділік тексеру тізімдері.
- [`surfaces-xr-auto-foldables.md`](skills/lodestar-ui/references/surfaces-xr-auto-foldables.md) — visionOS, Android XR (шлемдер мен көзілдіріктер, қосымша дисплейлер), Meta Horizon OS, CarPlay/Android Auto, бүктелетін/екі экранды қалыптар, тексеру тізімдері.

**Зерттеу, жүйелер және тексеру тізімдері**
- [`research-methods.md`](skills/lodestar-ui/references/research-methods.md) — Эвристикалар, сапалық/сандық әдістер, тест сценарийлері, HEART/SUS/SEQ, A/B тестілеу, синтез.
- [`design-critique-and-redesign.md`](skills/lodestar-ui/references/design-critique-and-redesign.md) — Сынды ұйымдастыру (NN/g), нәтижесі болжамсыз AI үшін «жақсы» ұғымын анықтау, бағалаушы–бағалау–қайталау, дәлелге негізделген anti-slop әдепкі мәндері, қайта дизайн/өзгеріске қарсылық/HEART, Nathan Curtis спецификациялары, DTCG 2025.10.
- [`design-systems.md`](skills/lodestar-ui/references/design-systems.md) — Токен архитектурасы, компонент спецификациялары, құжаттама, басқару, жария жүйелерден үйрену, AI-ге қолайлы жүйелер, Google Labs DESIGN.md + UX контексті, DTCG 2025.10.
- [`checklists.md`](skills/lodestar-ui/references/checklists.md) — Әмбебап дизайн шолуы, WCAG релиз қақпасы, нысандар, навигация, AI, платформаға сәйкестік, агентке арналған, offline, дерекке бай, сауда, сәйкестендіру/қауіпсіздік, i18n/енгізу, гаптика/дауыс, XR/авто, верификация тексеру тізімдері, өндірістік anti-slop қақпасы (§19), маркетинг/бет архетиптері/шеберлік/қуатты пайдаланушы/дизайн-инженерия/электрондық сауда/құжаттама-email тексеру тізімдері (§20–§25), спецификация/тапсыру үлгілері.

**Дереккөздер және шығу тегі**
- [`sources.md`](skills/lodestar-ui/references/sources.md) — Канондық сілтемелер, зерттеу/протокол дереккөздері, визуалды/AI-шеберлік зерттеулері, дәлелдер және шығу тегі картасы, 2025–2026 жылдары не өзгергені, жаңарту нұсқаулығы.
- [`sources-extensions.md`](skills/lodestar-ui/references/sources-extensions.md) — v1.3.0 дереккөз сілтемелері (NN/g 2024–2026, Baymard 2026, платформа/дизайн-жүйе құжаттамасы, веб-стандарттар, құжаттама/стиль нұсқаулықтары) + шығу тегі картасы.

</details>

Репозиторийде сонымен қатар: `.claude-plugin/marketplace.json` + `plugins/lodestar-ui/` (Claude Code плагині), `catalog/` (OpenCode HTTP каталогы), `bin/lodestar-ui.mjs` (орнатушы CLI), `install.sh`, `install.ps1` және жоғарыда пайдаланылған бастапқы HTML мен скриншоттар бар `examples/` қалтасы.

---

<a id="dev"></a>

## Репозиторий және әзірлеу

<details>
<summary><b>Құрылым, құрастыру пәрмендері, валидация және релиз тексеру тізімі</b></summary>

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

`plugins/lodestar-ui/skills/lodestar-ui/` және `catalog/lodestar-ui/` `skills/lodestar-ui/` қалтасынан `npm run build` арқылы **генерацияланады** — оларды ешқашан қолмен өңдемеңіз.

```bash
npm run build                      # validate + sync plugin and catalog copies
npm run check                      # fail if generated copies are out of sync
npm test                           # check + CLI dry-run
claude plugin validate .           # validate Claude marketplace (if Claude Code is installed)
claude plugin validate ./plugins/lodestar-ui
npx skills add ./ --list           # verify discovery by the open skills CLI
```

`scripts/build.mjs` арқылы міндеттелетін валидация:

- Agent Skills frontmatter: `name: lodestar-ui`, `description` ≤ 1024 таңба.
- Antigravity портативтілік шектеулері: `SKILL.md` негізгі бөлігі ≤ 24,000 байт; әрбір файл ≤ 800 жол және ≤ 45 KiB.
- Claude плагині/маркетплейс манифесттері пакет нұсқасына сәйкес келеді.
- Плагин және каталог көшірмелері `skills/lodestar-ui/` қалтасымен байт-байт сәйкес келеді.

**Релиз тексеру тізімі**

1. `skills/lodestar-ui/` (канондық дереккөз) қалтасын өңдеңіз.
2. `package.json`, `plugins/lodestar-ui/.claude-plugin/plugin.json` және `skills/lodestar-ui/SKILL.md` (`metadata.version`) ішіндегі нұсқаны көтеріңіз.
3. `npm run build` пәрменін орындап, `CHANGELOG.md` файлын жаңартыңыз.
4. Коммит жасап, push етіңіз; npm-ге `npm publish --access public` арқылы жариялаңыз.
5. Пайдаланушылар `npx -y lodestar-ui install` арқылы жаңартады (немесе `npx skills update -g`, бір жолды орнатқышты қайта іске қосу, не Claude Code ішінде `/plugin` жаңартуы).

</details>

---

## Дереккөздер, өзектілік және лицензия

Lodestar UI — жария дизайн нұсқаулықтарының мұқият іріктелген синтезі; әрбір дереккөз [`sources.md`](skills/lodestar-ui/references/sources.md) және [`sources-extensions.md`](skills/lodestar-ui/references/sources-extensions.md) файлдарында сілтемеленген (**2026 жылғы желтоқсанда** тексерілген). Ол меншікті құжаттаманы көшірмейді — қағидаттар, шекті мәндер мен шешім ережелерін сілтемелерімен бірге өз сөзімен жеткізеді. Релизге тән мәліметтер үшін skill агенттерге дереккөздердің тірі нұсқасын тексеруді тапсырады. Жаңарту кезеңділігі: Apple WWDC, Google I/O, Microsoft Build және W3C/WAI өзгерістерінен кейін.

[MIT](LICENSE) © 2026 ItsVilax · Интерфейстердің қалай әсер қалдыратынына мән беретін адамдарға — және оларға өнімді шығаруға көмектесетін агенттерге арналған.
