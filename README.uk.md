<p align="center">
  <img src="assets/hero.svg" alt="Lodestar UI — провідна зірка для рішень в інтерфейсах. Кросплатформна база знань з UX/UI-дизайну для AI-агентів." width="100%" />
</p>

<p align="center">
  <a href="LICENSE"><img alt="ліцензія MIT" src="https://img.shields.io/badge/license-MIT-1f6feb?labelColor=0d1a3a" /></a>
  <a href="https://agentskills.io"><img alt="Сумісність з Agent Skills" src="https://img.shields.io/badge/Agent%20Skills-compatible-2ea44f?labelColor=0d1a3a" /></a>
  <img alt="40 файлів довідника" src="https://img.shields.io/badge/references-40-1f6feb?labelColor=0d1a3a" />
  <img alt="Джерела перевірено у грудні 2026 року" src="https://img.shields.io/badge/sources-Dec%202026-6f42c1?labelColor=0d1a3a" />
</p>

<p align="center">
  <a href="README.md">English</a> ·
  <a href="README.ru.md">Русский</a> ·
  <a href="README.be.md">Беларуская</a> ·
  <a href="README.uk.md"><b>Українська</b></a> ·
  <a href="README.kk.md">Қазақша</a> ·
  <a href="README.pl.md">Polski</a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.hi.md">हिन्दी</a>
</p>

**Lodestar UI** — безкоштовний [Agent Skill](https://agentskills.io) з відкритим кодом, який дає AI-агентам для програмування вміння ухвалювати рішення на рівні старшого продуктового дизайнера, інженера дизайн-систем і фахівця з доступності.

Жодних серверів для запуску, API-ключів чи налаштування MCP — лише Markdown, який ваш агент читає перед тим, як проєктувати. Один основний `SKILL.md` і **38 глибоких довідників та 2 карти джерел** охоплюють Apple HIG, Material 3 / M3 Expressive, Fluent 2, Web, WCAG 2.2, продакшн-майстерність і боротьбу з шаблонністю, UX-копірайтинг, AI та агентний UX, дослідження, дизайн-системи й тематичні посібники від оформлення замовлення до офлайну.

Працює з Claude Code, Codex, OpenCode, Google Antigravity, DeepSeek Harness, Hermes Agent, Cursor, Gemini CLI, GitHub Copilot і [ще 70+ іншими середовищами](https://github.com/vercel-labs/skills/blob/main/docs/agents.md).

> **Результат:** інтерфейси, які ваш агент може обґрунтувати — доречні для платформи, доступні за замовчуванням, зі справжніми текстами, продумані в кожному стані й із виваженим виглядом замість усереднених шаблонів із навчальних даних.

## Почніть з одного рядка

```bash
# macOS / Linux
curl -fsSL https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.sh | sh

# Windows PowerShell
irm https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.ps1 | iex
```

Інсталятор завантажує найновішу версію навички просто з GitHub і копіює її в кожне підтримуване середовище на вашому комп’ютері (Claude Code, Codex, OpenCode, Google Antigravity, DeepSeek Harness, Hermes Agent і спільну теку `~/.agents/skills`). Node.js не потрібен, а повторний запуск оновлює навичку. Віддаєте перевагу CLI `skills`, встановленню в межах проєкту, одному середовищу чи плагіну для Claude Code? [Перегляньте всі варіанти встановлення ↓](#install)

---

## Чому він відчувається інакше

Багато агентів здатні зробити пристойний на вигляд екран. Lodestar UI — про рішення навколо екрана й про ті, що ухвалюються ще до того, як хтось напише CSS.

- **Контекст до пікселів.** Навичка спершу збирає невеликий контекстний пакет: користувач і завдання, візуальний напрям, перевірені токени, реальний контент. Це не дає результату звестися до того самого шаблону «звичайний sans-serif + яскравий акцент».
- **Правила з доказами.** Кожне рішення вказує джерело — «Apple HIG › Materials», «Material 3 › Buttons», «WCAG 2.2 SC 2.4.11», дослідження NN/g — а авторські евристики позначено як *Synthesis*. Жодних вигаданих стандартів.
- **Увесь простір станів.** Звичайний, наведення, фокус, натискання, вибраний, вимкнений, завантаження, порожній, частковий, помилка, офлайн, відмова в дозволі, довгий текст, текст 200%, RTL, темна тема, висока контрастність, зменшена анімація.
- **Цикл, а не одноразовий макет.** Генерувати → критикувати за зафіксованою рубрикою → виправляти → переперевіряти. Навичка вважає роботу «готовою», коли пройдено чеклісти й релізний гейт для продакшену, а не коли вийшов гарний скриншот.
- **Чітка пріоритетність, коли настанови суперечать одна одній.** Доступність, безпека й закон → цілі користувача та згода → платформні конвенції → узгодженість продукту → бренд і естетика.
- **Актуальність за замовчуванням.** Джерела перевірено у **грудні 2026 року**, з робочими посиланнями, а карта походження показує, що ґрунтується на зовнішніх дослідженнях, а що є авторськими рекомендаціями з робочого процесу.

---

<a id="examples"></a>

## Подивіться в дії

Той самий промпт, та сама модель, свіжий контекст — і **жодного дизайнерського жаргону чи підказок у брифі**. Чотири субагенти отримали два звичайні запити: лендинг для PulseBoard і панель для Relay. В одній гілці завантажили Lodestar UI; в іншій — сказали не використовувати жодних навичок і не читати репозиторій. Після цього жоден HTML-файл не редагували.

Різницю навмисно показано так, як її побачив би звичайний відвідувач: пронумеровані виноски вказують на конкретні деталі на екрані, а таблиці нижче простою мовою пояснюють, чому вони важливі. Промпти, вихідні файли, скриншоти й обмеження — у [`examples/`](examples/README.md).

### 1 · Лендинг PulseBoard: чи заслуговує він на довіру?

<p align="center">
  <a href="examples/compare/pulseboard-comparison.png"><img src="examples/compare/pulseboard-comparison.png" alt="Порівняння лендингу PulseBoard бок о бок: ліворуч — без навички, праворуч — з Lodestar UI. Виноска 1 позначає вигадані оцінки й логотипи ліворуч проти позначки «Зразкові дані» праворуч; виноска 2 позначає загальний висновок проти конкретного списку дій." width="100%" /></a>
</p>

| # | Що помічає звичайний відвідувач | Без навички | З Lodestar UI |
|---|---|---|---|
| **1** | **Чи можна вірити доказам?** | П’ять зірок — «4,9/5 від 380+ власників» — а ще «Нам довіряють 2 400+ магазинів, студій і кафе», шість логотипів клієнтів і зелений бейдж **Наживо**. Усе це вигадано для неіснуючого продукту. | Жодних вигаданих оцінок, відгуків чи логотипів клієнтів. Панель позначено **Зразкові дані**, а в нижній частині сторінки зазначено, що PulseBoard вигаданий, а кожен показник — приклад. |
| **2** | **Чи показує попередній перегляд справжню цінність?** | Гарний на вигляд графік доходу й одна загальна порада в один рядок: «Повторні замовлення зросли на 22%». | Опрацьований «Понеділковий бриф», який пояснює, що змінилося й чому, а потім дає конкретні наступні кроки — «Повторно замовте вівсяне молоко до середи», «Перенесіть $60 із суботнього рекламного бюджету» — а на кону $340. |
| | **Чи зрозумілі тарифи?** | Три плани за перемикачем «місяць/рік»; деталі про поновлення й володіння даними розкидані далі на сторінці. | Обидві ціни поруч (наприклад, $29/міс. або $24/міс. за річної оплати), USD на один бізнес без податків, 14-денна пробна версія, умови скасування й експорту простими словами. |

У повному розмірі: [без навички](examples/pulseboard/without-skill.png) · [з Lodestar UI](examples/pulseboard/with-skill.png) · повні сторінки: [без навички](examples/pulseboard/without-skill-full.jpg) / [з Lodestar UI](examples/pulseboard/with-skill-full.jpg) · вихідний HTML у [`examples/pulseboard/`](examples/pulseboard/).

### 2 · Панель підтримки Relay: стіна цифр чи місце для дій?

<p align="center">
  <a href="examples/compare/relay-comparison.png"><img src="examples/compare/relay-comparison.png" alt="Порівняння панелі підтримки Relay бок о бок: ліворуч — без навички, праворуч — з Lodestar UI. Виноска 1 позначає загальне привітання проти чіткого заголовка «7 тікетів потребують уваги»; виноска 2 позначає голі картки KPI проти метрик із цільовими значеннями й розмірами вибірок; виноска 3 позначає непідписані демо-дані проти видимих позначок «Зразкові дані» й «Демо-простір»." width="100%" /></a>
</p>

| # | Що помічає звичайний відвідувач | Без навички | З Lodestar UI |
|---|---|---|---|
| **1** | **Що робити передусім?** | «Доброго ранку, Майє» і чотири великі усереднені показники; справжня черга починається аж під ними. | Заголовок прямо це каже: **«7 тікетів потребують уваги просто зараз».** Черга тікетів — головне на екрані, а прострочені й термінові тікети — вгорі. |
| **2** | **Чи щось означають ці числа?** | «128 відкритих тікетів», «2 хв 14 с», «94,2%», «91,2%» із зеленими/червоними стрілками — але без цільових значень, без розмірів вибірок і без відповіді на «порівняно з чим?» для більшості з них. | Кожна метрика має цільове значення, період і вибірку: «2 хв 34 с · Ціль ≤ 4 хв · 168 відповідей сьогодні»; «92% · Ціль ≥ 90% · 214 із 376 відповідей»; «94,6% · Ціль ≥ 95% · 159 із 168 — у межах цілі». |
| **3** | **Це справжні дані?** | Робочу область, команду й агентів названо конкретними іменами й подано як реальну систему в роботі; ніде не сказано, що дані демонстраційні. | **Зразкові дані** стоять поруч із заголовком, а в бічній панелі написано: «Демо-простір — лише зразкові дані, жодних реальних записів клієнтів». |

Обидві панелі вміщуються на одному екрані 1440×1000. Гілка з навичкою також без прохання додала робочу темну тему й підтримку високої контрастності: [дивіться бонусне порівняння темної теми](examples/compare/relay-dark-comparison.png).

**Чесний підсумок:** базовий варіант — не солом’яне опудало, а цілком компетентна й приваблива сторінка. Навичка змінює те, що сторінка *робить*: вона замінює вигадані докази чесними зразковими даними, перетворює числа на рішення з цільовими значеннями й контекстом і перевіряє власну роботу (для PulseBoard: axe-core показав 0 порушень на 1440px і 390px, горизонтального переповнення немає аж до 320px, перевірено стани валідації/завантаження/успіху форми). Один запуск на гілку — це демонстрація, а не бенчмарк; читайте промпти, звіти агентів і обмеження в [`examples/README.md`](examples/README.md).

---

<a id="usage"></a>

## Що можна попросити

Після встановлення навичка спрацьовує автоматично, щойно завдання стосується UI або UX. Її також можна викликати напряму:

- **OpenCode** — згадайте `@lodestar-ui` або просто поставте запитання про дизайн; її завантажить інструмент `skill`.
- **Claude Code** — `/lodestar-ui` (встановлення навички) або `/lodestar-ui:lodestar-ui` (плагін).
- **Antigravity / Hermes Agent** — `/lodestar-ui`.
- **Codex / DeepSeek Harness / інші** — просто запитайте звичайною мовою.

| Запитайте у свого агента | Що ви отримаєте |
|---|---|
| Спроєктуйте екран оформлення замовлення для iOS з Apple Pay, збереженими картками та формою адреси. | Специфікацію екрана: компонування, стани, токени, підписи для VoiceOver і платформні правила, що стоять за кожним рішенням. |
| Перевірте цю панель керування на UX-проблеми та порушення WCAG 2.2 AA. | Огляд із ранжуванням за серйозністю (Blocker / High / Medium / Low), цитатами правил і конкретними виправленнями. |
| Напишіть стани порожнечі, завантаження, помилки та відмови в доступі для сторінки «Учасники команди». | Справжні тексти й компонування для кожного стану — а не заглушки на кшталт «Щось пішло не так». |
| Дайте специфікацію компонента FilterChip для Android: варіанти, стани, клавіатура, TalkBack, токени. | Анатомію, усі стани, взаємодію, семантику доступності, анімацію й посилання на токени. |
| Проведіть аудит цього мікрокопірайтингу й перепишіть тексти помилок і кнопок. | Таблицю «контекст / поточний текст / нова редакція» з обґрунтуванням і кількістю символів. |
| Спроєктуйте процес затвердження для AI-агента, який може надсилати електронні листи й редагувати файли. | Агентний UX із підтвердженням, скасуванням/відкатом, журналом аудиту та передачею людині. |
| Спроєктуйте аналітичну панель продакшн-рівня на наших токенах із `DESIGN.md` без типового вигляду «AI-дашборда». | План панелі, що насамперед допомагає ухвалювати рішення, вибір графіків, правила щільності, стани й критику на предмет шаблонності. |
| Спроєктуйте лендинг і сторінку тарифів для SaaS з реальними доказами й прозорим ціноутворенням. | Структуру сторінок, правила для hero-блоку й CTA, таблицю порівняння, розкриття умов тарифів, FAQ і QA публічних сторінок. |
| Перепроєктуйте цю сторінку товару, спираючись на дослідження про пошук і вибір товарів в e-commerce. | Огляд PDP і категорій, що охоплює пошук, фасети, варіанти, відгуки, доставку й поведінку на мобільних. |
| Напишіть документацію для розробників і тексти помилок CLI для нашого API. | Інформаційну архітектуру за Diátaxis, структуру довідки для завдань та API, доступні блоки коду й корисні тексти помилок. |

---

<a id="install"></a>

## Встановлення та оновлення

### Варіант 1 — однорядкові інсталятори (рекомендовано · Node.js не потрібен)

```bash
# macOS / Linux
curl -fsSL https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.sh | sh

# Windows PowerShell
irm https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.ps1 | iex
```

Інсталятори завантажують останню версію Lodestar UI з GitHub і копіюють навичку в кожне підтримуване середовище: Claude Code, Codex, OpenCode, Google Antigravity, DeepSeek Harness (DSH), Hermes Agent і універсальну теку `.agents/skills`. Щоб оновити, запускайте їх повторно в будь-який момент; попередні копії акуратно замінюються.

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

| Куди встановлюється | Шлях |
|---|---|
| Claude Code | `~/.claude/skills/lodestar-ui` |
| Codex + universal `.agents` | `~/.agents/skills/lodestar-ui` |
| OpenCode | `~/.config/opencode/skills/lodestar-ui` |
| Google Antigravity | `~/.gemini/config/skills/lodestar-ui` |
| DeepSeek Harness (DSH) | `~/.dsh/skills/lodestar-ui` |
| Hermes Agent | `~/.hermes/skills/lodestar-ui` |

<details>
<summary><b>Більше способів встановлення: skills CLI, плагін для Claude Code, каталог OpenCode, ручне копіювання або CLI з вихідного коду</b></summary>

### Варіант 2 — Universal Agent Skills CLI (78+ середовищ)

Працює з Claude Code, Codex, OpenCode, Antigravity, Hermes Agent, Cursor, Gemini CLI, GitHub Copilot, Cline, Windsurf, Zed, Roo Code, Amp, Kiro, Warp, Qwen Code і [ще 70+ іншими](https://github.com/vercel-labs/skills/blob/main/docs/agents.md). Потрібен Node.js 22.20+.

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

- Порада для Windows: додайте `--copy`, якщо символьні посилання недоступні (`npx skills add ItsVilax/lodestar-ui -g -a claude-code --copy -y`).
- Оновити: `npx skills update -g`. Видалити: `npx skills remove lodestar-ui -g -a claude-code`.

### Варіант 3 — нативний маркетплейс плагінів Claude Code

```bash
claude plugin install lodestar-ui --marketplace ItsVilax/lodestar-ui
```

Або всередині Claude Code:

```text
/plugin marketplace add ItsVilax/lodestar-ui
/plugin install lodestar-ui@lodestar
```

Плагін має простір імен, тож викликайте його як `/lodestar-ui:lodestar-ui`. Якщо вам зручніша звичайна команда `/lodestar-ui`, скористайтеся варіантом 1 або 2.

### Варіант 4 — віддалений каталог OpenCode (автосинхронізація через `opencode.jsonc`)

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "skills": [
    "https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/catalog/"
  ]
}
```

OpenCode завантажує `catalog/index.json`, а потім `catalog/lodestar-ui/*` (усі 41 файл). Запис містить `version`; після її підвищення кешовані копії оновлюються.

### Варіант 5 — ручне копіювання

Скопіюйте `skills/lodestar-ui/` у теку навичок вашого середовища:

```text
Claude Code        ~/.claude/skills/lodestar-ui/            (or .claude/skills/)
Codex              ~/.agents/skills/lodestar-ui/            (or .agents/skills/)
OpenCode           ~/.config/opencode/skills/lodestar-ui/   (or .opencode/skills/)
Antigravity        ~/.gemini/config/skills/lodestar-ui/     (or .agents/skills/)
DeepSeek Harness   ~/.dsh/skills/lodestar-ui/               (or .dsh/skills/)
Hermes Agent       ~/.hermes/skills/lodestar-ui/            (or .agents/skills/)
Universal          ~/.agents/skills/lodestar-ui/
```

### Варіант 6 — CLI-інсталятор із клону (Node.js 18+)

CLI у `bin/lodestar-ui.mjs` не має залежностей. Клонуйте репозиторій і запускайте його напряму:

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

> **Примітка:** npm-пакет `lodestar-ui` підготовлено в цьому репозиторії, але ще не опубліковано в публічному реєстрі npm — до публікації користуйтеся наведеними вище варіантами на основі GitHub.

</details>

<details>
<summary><b>Матриця підтримки середовищ (Claude Code, Codex, OpenCode, Cursor, Gemini CLI, Copilot і ще 70+)</b></summary>

У таблиці нижче `--harness <id>` — прапорець для будь-якого з однорядкових інсталяторів, а `-a <id>` — коротка форма для `npx skills add ItsVilax/lodestar-ui -g -a <id> -y`. Ідентифікатори середовищ: `claude-code`, `codex`, `opencode`, `antigravity`, `dsh`, `hermes`, `agents`.

| Середовище | Як встановити | Глобальне розташування | Примітки |
|---|---|---|---|
| **Claude Code** | `--harness claude-code` · `-a claude-code` · або плагін | `~/.claude/skills/lodestar-ui` | Плагін → `/lodestar-ui:lodestar-ui`; навичка → `/lodestar-ui` |
| **OpenAI Codex** | `--harness codex` · `-a codex` | `~/.agents/skills/lodestar-ui` | Завантажується зі спільної для різних інструментів теки `.agents/skills` |
| **OpenCode** | `--harness opencode` · віддалений каталог · `-a opencode` | `~/.config/opencode/skills/lodestar-ui` (нативно) / `~/.agents/skills/lodestar-ui` | Викликається автоматично; згадайте `lodestar-ui` |
| **Google Antigravity** | `--harness antigravity` · `-a antigravity` | `~/.gemini/config/skills/lodestar-ui` | У межах робочої області: `.agents/skills/lodestar-ui`; виклик `/lodestar-ui` |
| **DeepSeek Harness (DSH)** | `--harness dsh` · `-a deepseek-harness` | `~/.dsh/skills/lodestar-ui` | Проєкт: `.dsh/skills/lodestar-ui`; DSH також читає `.agents/skills` |
| **Hermes Agent** | `--harness hermes` · `-a hermes-agent` | `~/.hermes/skills/lodestar-ui` | Виклик `/lodestar-ui` або перегляд `/skills` |
| **Cursor** | `npx skills add ItsVilax/lodestar-ui -g -a cursor -y` | `~/.agents/skills/lodestar-ui` | Через відкритий CLI `skills` |
| **Gemini CLI** | `npx skills add ItsVilax/lodestar-ui -g -a gemini-cli -y` | `~/.agents/skills/lodestar-ui` | Через відкритий CLI `skills` |
| **GitHub Copilot** | `npx skills add ItsVilax/lodestar-ui -g -a github-copilot -y` | `~/.agents/skills/lodestar-ui` | Через відкритий CLI `skills` |
| **Cline, Windsurf, Zed, Amp, Roo Code, Kiro, Warp, Qwen Code, …** | `npx skills add ItsVilax/lodestar-ui -g -a <agent> -y` | для кожного агента | Повні ідентифікатори агентів: [документація skills](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) |
| **Усе інше** | `npx skills add ItsVilax/lodestar-ui -g --agent '*' -y` | для кожного агента | Встановлюється для всіх 78 підтримуваних агентів |

Оновлення / видалення: щоб оновити, повторно запустіть будь-який інсталятор. Видалити можна командою `node bin/lodestar-ui.mjs remove --harness <id>` із клону репозиторію, командою `npx skills remove lodestar-ui -g -a <id>` або видаленням теки `<skills-dir>/lodestar-ui`.

</details>

---

<a id="inside"></a>

## Що всередині

Основний [`SKILL.md`](skills/lodestar-ui/SKILL.md) залишається компактним (менше ніж 24 КБ), щоб швидко завантажуватися: операційна модель, порядок пріоритетів, універсальні закони дизайну, кросплатформна швидка довідка, плейбуки, підказки для рішень, червоні прапорці й конвенції щодо результатів. Глибокі матеріали завантажуються за потреби з `references/`:

| Напрям | Файли | Що охоплює |
|---|---:|---|
| **Платформи та системи** | 5 | Apple HIG (Liquid Glass, iPhone Duo, Generative AI), Material 3 / M3 Expressive / Android, Fluent 2 / Windows 11, Web та інші платформи (HarmonyOS, One UI, KDE, GNOME, ігри, XR, ТБ, носимі пристрої, голос). |
| **Основи та майстерність** | 8 | Доступність за WCAG 2.2, візуальний дизайн, бренд і артдирекшн, типографіка, колір і теми, іконографіка та зображення, анімація і стани, дизайн-інженерія. |
| **Патерни та компоненти** | 4 | Патерни взаємодії, архетипи сторінок, патерни для досвідчених користувачів, складні компоненти. |
| **Контент, маркетинг і документація** | 4 | UX-копірайтинг, публічні/маркетингові сторінки, документація для розробників і UX DevTools, пошук і вибір товарів в e-commerce. |
| **AI, агенти та продакшн-майстерність** | 5 | AI UX, агентний дизайн і дизайн для агентів (MCP/A2A/ACP/AP2/NLWeb), верифікація й оцінювання AI, продакшн-майстерність і боротьба з шаблонністю, посібник із генерації. |
| **Тематичні посібники** | 8 | Офлайн і стійкість, насичені даними панелі, комерція й підписки, ідентичність/безпека/довіра, сповіщення й обмін повідомленнями, міжнародні інтерфейси (i18n) і введення, тактильний відгук/звук/голос, XR/авто/розкладні пристрої. |
| **Дослідження, системи та чеклісти** | 4 | Методи досліджень, критика й редизайн, дизайн-системи та токени, чеклісти й шаблони специфікацій/передавання. |
| **Джерела та походження** | 2 | Канонічні посилання, дослідницькі джерела, карта походження (запозичене vs. авторське) і що змінилося у 2025–2026 роках. |

<details>
<summary><b>Переглянути всі 40 файлів довідника</b></summary>

**Платформи та системи**
- [`apple-hig.md`](skills/lodestar-ui/references/apple-hig.md) — принципи Apple HIG, основи, патерни, компоненти, способи введення, правила для окремих платформ, Liquid Glass, iPhone Duo, Generative AI.
- [`material-android.md`](skills/lodestar-ui/references/material-android.md) — Material 3, M3 Expressive, основи кольору/типографіки/форми/анімації/компонування, компоненти, Android, Wear OS, ТБ, XR, Auto.
- [`microsoft-fluent.md`](skills/lodestar-ui/references/microsoft-fluent.md) — Fluent 2, принципи Windows 11, токени, Mica/Acrylic, WinUI/Fluent React, доступність і правила письма Microsoft.
- [`other-platforms.md`](skills/lodestar-ui/references/other-platforms.md) — HarmonyOS, One UI, KDE, GNOME, ігри, евристики для XR, ТБ, носимі пристрої, автомобільні системи, голос.
- [`web.md`](skills/lodestar-ui/references/web.md) — семантичний HTML, ARIA, фокус/клавіатура, форми, адаптивність, анімація, Core Web Vitals, i18n, PWA, токени.

**Основи та майстерність**
- [`accessibility.md`](skills/lodestar-ui/references/accessibility.md) — WCAG 2.2 (зокрема нові критерії), семантика/ARIA, галузеві правила, платформні можливості, правовий контекст, тестування.
- [`visual-design.md`](skills/lodestar-ui/references/visual-design.md) — ієрархія, інтервали/сітка, типографіка, колір, іконки/зображення, анімація, висота/форма, темна тема, візуалізація даних, токени DTCG, правила майстерності NN/g/Carbon/Polaris, перевірка AI-зображень.
- [`brand-and-art-direction.md`](skills/lodestar-ui/references/brand-and-art-direction.md) — бренд-система, логотип/знаки, впізнавані активи, артдирекшн, бренд у продукті, сигнали довіри «людське/ручне», брендовий чекліст проти шаблонності.
- [`typography-craft.md`](skills/lodestar-ui/references/typography-craft.md) — ролі/токени шрифтів, вибір шрифтів/читабельність, довжина рядка/інтерліньяж/трекінг, варіативні шрифти/OpenType, мікротипографіка, завантаження шрифтів/продуктивність, покриття писемностей/доступність.
- [`color-and-theming.md`](skills/lodestar-ui/references/color-and-theming.md) — тональні палітри (HCT/OKLCH), семантичні ролі/шари станів, темна/HC/динамічна теми, контраст на відрендерених пікселях, широка колірна гама/альфа, палітри для візуалізації даних, QA тем.
- [`iconography-and-imagery.md`](skills/lodestar-ui/references/iconography-and-imagery.md) — системи іконок/сітка/обведення/тестування зручності, системи стилів ілюстрацій, фотографія/артдирекшн, доставка зображень, процес перевірки AI-зображень, керування активами.
- [`motion-and-states.md`](skills/lodestar-ui/references/motion-and-states.md) — принципи анімації/таймінги, патерни переходів (контейнер/спільна вісь/згасання/пов’язані/View Transitions), мікровзаємодії, завантаження→контент, системи кнопок/станів, зменшена анімація.
- [`design-engineering.md`](skills/lodestar-ui/references/design-engineering.md) — CSS-компонування/контейнерні запити/логічні властивості/позиціонування за якорями/`@starting-style`/View Transitions, LCP/INP/CLS, шрифти/зображення, фокус/прокручування в SPA, паритет із нативними платформами, перевірка в CI.

**Патерни та компоненти**
- [`interaction-patterns.md`](skills/lodestar-ui/references/interaction-patterns.md) — навігація/інформаційна архітектура, онбординг, форми, завантаження, помилки/порожні стани, модальність, дії/меню, списки/таблиці, пошук, налаштування, автентифікація, деструктивні дії, етика.
- [`page-archetypes.md`](skills/lodestar-ui/references/page-archetypes.md) — шаблон схеми сторінки + архетипи застосунків: автентифікація, онбординг, налаштування/акаунт, панель керування, пошук, список-деталі, помилки, оплата/команда; наскрізні компонування сторінок.
- [`power-user-patterns.md`](skills/lodestar-ui/references/power-user-patterns.md) — модель із пріоритетом клавіатури, палітра команд, гарячі клавіші, меню/контекстні меню, редагування на місці, множинний вибір/масові дії, перетягування/зміна порядку, панелі/розділений вигляд/вкладки, скасування/оптимістичний UI.
- [`complex-components.md`](skills/lodestar-ui/references/complex-components.md) — докладні специфікації: комбобокс/автодоповнення/множинний вибір, вибір дати/часу, завантаження/зона перетягування, редактор форматованого тексту, таблиця даних, дерево, повзунки/лічильники, вибір кольору, календар, тост/банер, підказка/поповер, тури.

**Контент, маркетинг і документація**
- [`content-ux-writing.md`](skills/lodestar-ui/references/content-ux-writing.md) — голос/тон, патерни текстів інтерфейсу, доступне письмо, локалізація, стильові конвенції для різних платформ.
- [`marketing-and-public-pages.md`](skills/lodestar-ui/references/marketing-and-public-pages.md) — головна сторінка/лендинг/тарифи/порівняння/довіра/соціальні докази/FAQ/про нас/контакти, правила для hero-блоку й каруселей, контраст тексту поверх зображень, стани/QA публічних сторінок.
- [`documentation-and-devtools-ux.md`](skills/lodestar-ui/references/documentation-and-devtools-ux.md) — інформаційна архітектура документації за Diátaxis, структура сторінок завдань/API/журналу змін, приклади коду/стайлгайди, вивід CLI та помилок, UX розширень VS Code/IDE, версіювання/супровід.
- [`ecommerce-product-discovery.md`](skills/lodestar-ui/references/ecommerce-product-discovery.md) — дослідження Baymard/NN/g щодо головної сторінки/категорій/PLP/PDP/пошуку/фасетів, медіа товару/варіанти/описи/відгуки/доставка/повернення/крос-сейл, мобільна версія/доступність.

**AI, агенти та продакшн-майстерність**
- [`ai-ux.md`](skills/lodestar-ui/references/ai-ux.md) — моделі взаємодії, анатомія чату/копілота, UX виводу, агентний AI, пам’ять, довіра/безпека, 18 настанов HAX, оцінювання, антипатерни, орієнтири на 2026 рік.
- [`agentic-and-agent-facing.md`](skills/lodestar-ui/references/agentic-and-agent-facing.md) — агентний UX, агенти як користувачі (дерево доступності, візуальне сприйняття, API), інтерфейси, готові для агентів, MCP/A2A/ACP/AP2/NLWeb, застереження щодо llms.txt, стратегічні відмови.
- [`verification-and-ai-evaluation.md`](skills/lodestar-ui/references/verification-and-ai-evaluation.md) — стандарт доказів, матриця тестів реалізації, axe/Playwright/Storybook/Accessibility Inspector, огляд скриншотів, Design2Code/UIClip/DesignBench, дослідження дизайну з AI від NN/g (2024–2026), рубрика оцінювання проти шаблонності, калібрування суддів, протокол актуальності.
- [`production-craft.md`](skills/lodestar-ui/references/production-craft.md) — докази проти шаблонності (NN/g 2024–2026), контекстний пакет (DESIGN.md/UX), протокол генерації, планка візуальної майстерності, бренд-напрям, візуальне тестування, червоні прапорці, релізний гейт для продакшену.
- [`generation-playbook.md`](skills/lodestar-ui/references/generation-playbook.md) — обов’язкова послідовність генерації з AI, шаблони (UX-контекстний пакет, тестові дані, напрям, схема сторінки, матриця станів), розібрані приклади «шаблон → продакшн», зафіксована рубрика, стоп-гейти, оцінювання кількох запусків.

**Тематичні посібники**
- [`offline-and-resilience.md`](skills/lodestar-ui/references/offline-and-resilience.md) — правила офлайн-UX від web.dev, модель станів з’єднання, «офлайн за замовчуванням» проти «зберегти для офлайну», прозорість витрат, синхронізація між пристроями, UX конфліктів, чекліст.
- [`data-dense-ui.md`](skills/lodestar-ui/references/data-dense-ui.md) — таблиці, щільність, вибір/масові дії, фільтри, пагінація/віртуалізація, стани, клавіатура/допоміжні технології, архетипи панелей/метрики, вибір графіків/майстерність, доступність, чекліст масштабування.
- [`commerce-and-subscriptions.md`](skills/lodestar-ui/references/commerce-and-subscriptions.md) — висновки Baymard про оформлення замовлення, правила оформлення/оплати/гаманців, підписки, скасування, базові вимоги FTC/BEUC/OECD щодо темних патернів, дослідження NN/g про відписку.
- [`identity-security-and-trust.md`](skills/lodestar-ui/references/identity-security-and-trust.md) — UX passkeys/FIDO, NIST 800-63B-4, RFC 9700, сесії/відновлення/видалення, згода/приватність, Safety by Design, Children's Code від ICO, перевірка віку Ofcom, модерація/скарги/оскарження.
- [`notifications-and-messaging.md`](skills/lodestar-ui/references/notifications-and-messaging.md) — вибір каналу за терміновістю (SMS/push/email/у застосунку), структура контенту, платформні особливості, підготовка до запиту дозволу, доречність переривання (CHI 2016), налаштування й відписка, візуальна майстерність і доступність email/розсилок.
- [`global-and-input.md`](skills/lodestar-ui/references/global-and-input.md) — розширення тексту, CLDR/ICU, імена/адреси/телефони, шрифти/писемності, RTL/bidi, логічний CSS, форми/автозаповнення/IME/валідація/складні поля, патерни помилок GOV.UK.
- [`haptics-sound-and-voice.md`](skills/lodestar-ui/references/haptics-sound-and-voice.md) — принципи тактильного відгуку Apple/Android/Microsoft, звукові сигнали, мультимодальний голосовий/розмовний дизайн, чеклісти приватності/доступності.
- [`surfaces-xr-auto-foldables.md`](skills/lodestar-ui/references/surfaces-xr-auto-foldables.md) — visionOS, Android XR (гарнітури проти окулярів, адитивні дисплеї), Meta Horizon OS, CarPlay/Android Auto, положення розкладних і двоекранних пристроїв, чеклісти.

**Дослідження, системи та чеклісти**
- [`research-methods.md`](skills/lodestar-ui/references/research-methods.md) — евристики, якісні/кількісні методи, сценарії тестів, HEART/SUS/SEQ, A/B-тестування, синтез.
- [`design-critique-and-redesign.md`](skills/lodestar-ui/references/design-critique-and-redesign.md) — фасилітація критики (NN/g), визначення «добре» для недетермінованого AI, судити–оцінювати–ітерувати, засновані на доказах основи проти шаблонності, редизайн/опір змінам/HEART, специфікації Nathan Curtis, DTCG 2025.10.
- [`design-systems.md`](skills/lodestar-ui/references/design-systems.md) — архітектура токенів, специфікації компонентів, документація, управління, навчання на публічних системах, системи, дружні до AI, DESIGN.md від Google Labs + UX-контекст, DTCG 2025.10.
- [`checklists.md`](skills/lodestar-ui/references/checklists.md) — універсальний огляд дизайну, WCAG-гейт перед релізом, чеклісти для форм, навігації, AI, відповідності платформі, інтерфейсів для агентів, офлайну, насичених даними інтерфейсів, комерції, ідентичності/безпеки, i18n/введення, тактильного відгуку/голосу, XR/авто, верифікації, продакшн-гейт проти шаблонності (§19), чеклісти для маркетингу/архетипів сторінок/майстерності/досвідчених користувачів/дизайн-інженерії/e-commerce/документації-email (§20–§25), шаблони специфікацій/передавання.

**Джерела та походження**
- [`sources.md`](skills/lodestar-ui/references/sources.md) — канонічні посилання, джерела досліджень/протоколів, дослідження візуальної майстерності/AI, карта доказів і походження, що змінилося у 2025–2026 роках, посібник з оновлення.
- [`sources-extensions.md`](skills/lodestar-ui/references/sources-extensions.md) — посилання на джерела v1.3.0 (NN/g 2024–2026, Baymard 2026, документація платформ/дизайн-систем, вебстандарти, документація/стайлгайди) + карта походження.

</details>

У репозиторії також є: `.claude-plugin/marketplace.json` + `plugins/lodestar-ui/` (плагін для Claude Code), `catalog/` (HTTP-каталог OpenCode), `bin/lodestar-ui.mjs` (CLI-інсталятор), `install.sh`, `install.ps1` і `examples/` із вихідним HTML і скриншотами, використаними вище.

---

<a id="dev"></a>

## Репозиторій і розробка

<details>
<summary><b>Структура, команди збірки, валідація та чекліст релізу</b></summary>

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

`plugins/lodestar-ui/skills/lodestar-ui/` і `catalog/lodestar-ui/` **генеруються** з `skills/lodestar-ui/` командою `npm run build` — ніколи не редагуйте їх вручну.

```bash
npm run build                      # validate + sync plugin and catalog copies
npm run check                      # fail if generated copies are out of sync
npm test                           # check + CLI dry-run
claude plugin validate .           # validate Claude marketplace (if Claude Code is installed)
claude plugin validate ./plugins/lodestar-ui
npx skills add ./ --list           # verify discovery by the open skills CLI
```

Валідація, яку забезпечує `scripts/build.mjs`:

- Frontmatter Agent Skills: `name: lodestar-ui`, `description` ≤ 1024 символів.
- Обмеження переносності Antigravity: тіло `SKILL.md` ≤ 24 000 байтів; кожен файл ≤ 800 рядків і ≤ 45 КіБ.
- Маніфести плагіна/маркетплейсу Claude відповідають версії пакета.
- Копії плагіна й каталогу побайтово ідентичні `skills/lodestar-ui/`.

**Чекліст релізу**

1. Відредагуйте `skills/lodestar-ui/` (канонічне джерело).
2. Підвищте версію в `package.json`, `plugins/lodestar-ui/.claude-plugin/plugin.json` і `skills/lodestar-ui/SKILL.md` (`metadata.version`).
3. Запустіть `npm run build`; оновіть `CHANGELOG.md`.
4. Зробіть коміт і запуште зміни; опублікуйте в npm командою `npm publish --access public`.
5. Користувачі оновлюються командою `npx -y lodestar-ui install` (або `npx skills update -g`, повторним запуском однорядкової команди чи оновленням через `/plugin` у Claude Code).

</details>

---

## Джерела, актуальність і ліцензія

Lodestar UI — це ретельно дібраний синтез публічних настанов із дизайну; кожне джерело наведено з посиланням у [`sources.md`](skills/lodestar-ui/references/sources.md) і [`sources-extensions.md`](skills/lodestar-ui/references/sources-extensions.md) (перевірено у **грудні 2026 року**). Він не відтворює пропрієтарну документацію — принципи, порогові значення й правила ухвалення рішень викладено оригінальними словами з посиланнями. Для деталей, що стосуються конкретних релізів, навичка радить агентам перевіряти актуальні джерела. Періодичність оновлень: після Apple WWDC, Google I/O, Microsoft Build і змін W3C/WAI.

[MIT](LICENSE) © 2026 ItsVilax · Для людей, яким небайдуже, як відчуваються інтерфейси, — і для агентів, що допомагають їх випускати.
