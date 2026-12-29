<p align="center">
  <img src="assets/hero.svg" alt="Lodestar UI — путеводная звезда в решениях об интерфейсах. Кроссплатформенная база знаний по UX/UI-дизайну для AI-агентов." width="100%" />
</p>

<p align="center">
  <a href="LICENSE"><img alt="лицензия MIT" src="https://img.shields.io/badge/license-MIT-1f6feb?labelColor=0d1a3a" /></a>
  <a href="https://agentskills.io"><img alt="совместимость с Agent Skills" src="https://img.shields.io/badge/Agent%20Skills-compatible-2ea44f?labelColor=0d1a3a" /></a>
  <img alt="40 справочных файлов" src="https://img.shields.io/badge/references-40-1f6feb?labelColor=0d1a3a" />
  <img alt="Источники проверены в декабре 2026 года" src="https://img.shields.io/badge/sources-Dec%202026-6f42c1?labelColor=0d1a3a" />
</p>

<p align="center">
  <a href="README.md">English</a> ·
  <a href="README.ru.md"><b>Русский</b></a> ·
  <a href="README.be.md">Беларуская</a> ·
  <a href="README.uk.md">Українська</a> ·
  <a href="README.kk.md">Қазақша</a> ·
  <a href="README.pl.md">Polski</a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.hi.md">हिन्दी</a>
</p>

**Lodestar UI** — это бесплатный [Agent Skill](https://agentskills.io) с открытым исходным кодом, который помогает AI-агентам, пишущим код, принимать решения на уровне старшего продуктового дизайнера, инженера дизайн-систем и специалиста по доступности.

Не нужно поднимать сервер, заводить API-ключи или настраивать MCP — только Markdown, который ваш агент читает, прежде чем приступить к дизайну. Один основной `SKILL.md` плюс **38 углублённых справочников и 2 карты источников** охватывают Apple HIG, Material 3 / M3 Expressive, Fluent 2, веб, WCAG 2.2, мастерство продакшена и борьбу с шаблонным AI-дизайном (anti-slop), UX-тексты, AI UX и агентный UX, исследования, дизайн-системы и отраслевые руководства — от оформления заказа до работы офлайн.

Работает с Claude Code, Codex, OpenCode, Google Antigravity, DeepSeek Harness, Hermes Agent, Cursor, Gemini CLI, GitHub Copilot и [ещё 70+ другими инструментами](https://github.com/vercel-labs/skills/blob/main/docs/agents.md).

> **Результат:** интерфейсы, которые ваш агент сможет уверенно обосновать, — подходящие для платформы, доступные по умолчанию, с живыми текстами, продуманным каждым состоянием и осознанным дизайном вместо усреднённых шаблонов из обучающих данных.

## Начните с одной строки

```bash
# macOS / Linux
curl -fsSL https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.sh | sh

# Windows PowerShell
irm https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.ps1 | iex
```

Установщик забирает последнюю версию навыка прямо с GitHub и копирует его во все поддерживаемые инструменты на вашем компьютере (Claude Code, Codex, OpenCode, Google Antigravity, DeepSeek Harness, Hermes Agent и общий каталог `~/.agents/skills`). Node.js не нужен, а повторный запуск обновляет навык. Предпочитаете `skills` CLI, установку в проект, один конкретный инструмент или плагин для Claude Code? [Все способы установки ↓](#install)

---

## Почему он ощущается иначе

Многие агенты способны сделать вполне приличный экран. Lodestar UI — про решения вокруг экрана и про те, что принимаются ещё до того, как кто-либо напишет CSS.

- **Сначала контекст, потом пиксели.** Навык сначала собирает небольшой контекстный пакет: пользователя и задачу, визуальное направление, проверенные токены, реальный контент. Это не даёт результату скатиться к одному и тому же безликому шаблону «sans-serif + яркий акцент».
- **Правила с доказательствами.** В основе каждого решения — конкретный источник («Apple HIG › Materials», «Material 3 › Buttons», «WCAG 2.2 SC 2.4.11», исследования NN/g), а авторские эвристики помечены как *Synthesis*. Никаких выдуманных стандартов.
- **Всё пространство состояний.** Обычное, наведение, фокус, нажатие, выбранное, отключённое, загрузка, пустое, частичное, ошибка, офлайн, нет доступа, длинный текст, текст 200%, RTL, тёмная тема, высокая контрастность, уменьшенная анимация.
- **Цикл, а не одноразовый макет.** Генерация → критика по опорной рубрике → исправление → повторная проверка. Для навыка «готово» — значит пройти чек-листы и финальную проверку перед релизом в продакшен, а не нарисовать красивый скриншот.
- **Понятный приоритет, когда рекомендации противоречат друг другу.** Доступность, безопасность и законодательство → цели пользователя и согласие → нормы платформы → согласованность продукта → бренд и эстетика.
- **Актуальность по умолчанию.** Источники проверены в **декабре 2026 года**, все ссылки рабочие, а карта происхождения показывает, что основано на внешних исследованиях, а что — авторские рекомендации по процессу.

---

<a id="examples"></a>

## Посмотрите в деле

Один и тот же промпт, одна и та же модель, чистый контекст — и **никакого дизайнерского жаргона и подсказок в задании**. Четыре субагента получили два обычных запроса: лендинг для PulseBoard и дашборд для Relay. В одной ветке был загружен Lodestar UI, в другой — запрещено использовать какие-либо навыки и читать репозиторий. После этого в HTML-файлы не вносили никаких изменений.

Разницу мы намеренно показываем так, как её увидел бы обычный посетитель: пронумерованные выноски указывают на конкретные детали экрана, а таблицы ниже простым языком объясняют, почему они важны. Промпты, исходные файлы, скриншоты и ограничения собраны в [`examples/`](examples/README.md).

### 1 · Лендинг PulseBoard: заслуживает ли он доверия?

<p align="center">
  <a href="examples/compare/pulseboard-comparison.png"><img src="examples/compare/pulseboard-comparison.png" alt="Сравнение лендинга PulseBoard бок о бок: слева — без навыка, справа — с Lodestar UI. Выноска 1 показывает выдуманные рейтинги и логотипы слева, а справа — метку «Пример данных»; выноска 2 — шаблонную рекомендацию слева и конкретный список действий справа." width="100%" /></a>
</p>

| # | Что замечает обычный посетитель | Без навыка | С Lodestar UI |
|---|---|---|---|
| **1** | **Можно ли поверить доказательствам?** | Пять звёзд — «4,9/5 от 380+ владельцев» — плюс «Нам доверяют 2 400+ магазинов, студий и кафе», шесть логотипов клиентов и зелёный значок **Онлайн**. Всё это придумано для вымышленного продукта. | Никаких выдуманных рейтингов, отзывов и логотипов клиентов. На дашборде стоит пометка **«Пример данных»**, а в подвале указано, что PulseBoard — вымышленный продукт и все цифры приведены для примера. |
| **2** | **Показывает ли превью реальную пользу?** | Красивый график выручки и одна шаблонная подсказка в одну строку: «Повторные заказы выросли на 22%». | Проработанный «понедельничный бриф», который объясняет, что изменилось и почему, а затем предлагает конкретные шаги — «Дозакажите овсяное молоко к среде», «Перенесите 60 $ из субботнего рекламного бюджета» — при этом на кону 340 $. |
| | **Понятны ли цены?** | Три тарифа за переключателем «месяц/год»; условия продления и владения данными разбросаны ниже по странице. | Обе цены рядом (например, 29 $/мес или 24 $/мес при годовой оплате), в долларах США за бизнес до налогов, 14-дневный пробный период, условия отмены и экспорта простыми словами. |

В полном размере: [без навыка](examples/pulseboard/without-skill.png) · [с Lodestar UI](examples/pulseboard/with-skill.png) · страницы целиком: [без навыка](examples/pulseboard/without-skill-full.jpg) / [с Lodestar UI](examples/pulseboard/with-skill-full.jpg) · исходный HTML в [`examples/pulseboard/`](examples/pulseboard/).

### 2 · Дашборд поддержки Relay: стена цифр или место для действий?

<p align="center">
  <a href="examples/compare/relay-comparison.png"><img src="examples/compare/relay-comparison.png" alt="Сравнение дашборда поддержки Relay бок о бок: слева — без навыка, справа — с Lodestar UI. Выноска 1 показывает шаблонное приветствие слева и чёткий заголовок «7 заявок требуют внимания» справа; выноска 2 — голые карточки KPI слева и метрики с целями и размерами выборок справа; выноска 3 — демо-данные без пометки слева и заметные метки «Пример данных» и «Демо-пространство» справа." width="100%" /></a>
</p>

| # | Что замечает обычный посетитель | Без навыка | С Lodestar UI |
|---|---|---|---|
| **1** | **С чего начать?** | «Доброе утро, Майя» и четыре крупных усреднённых показателя; настоящая очередь начинается ниже. | В заголовке прямо сказано: **«7 заявок требуют внимания прямо сейчас».** Главное на экране — очередь заявок, а наверху — просроченные и срочные. |
| **2** | **Что вообще означают эти цифры?** | «128 открытых заявок», «2 мин 14 с», «94,2%», «91,2%» с зелёными и красными стрелками — но ни целей, ни размеров выборок, ни ответа на вопрос «а с чем сравнивать?» для большинства из них. | У каждой метрики есть цель, период и выборка: «2 мин 34 с · Цель ≤ 4 мин · 168 ответов сегодня»; «92% · Цель ≥ 90% · 214 из 376 ответов»; «94,6% · Цель ≥ 95% · 159 из 168 в срок». |
| **3** | **Это настоящие данные?** | Рабочее пространство, команда и операторы с конкретными именами выглядят как настоящая работающая система; нигде не сказано, что данные демонстрационные. | Рядом с заголовком стоит **«Пример данных»**, а в боковой панели написано: «Демо-пространство — только примерные данные, без реальных записей клиентов». |

Оба дашборда помещаются на один экран 1440×1000. Без отдельной просьбы ветка с навыком также добавила работающую тёмную тему и поддержку высокого контраста: [посмотрите дополнительное сравнение тёмной темы](examples/compare/relay-dark-comparison.png).

**Честный вывод:** базовая версия — не заведомо слабый вариант, а компетентная и привлекательная страница. Навык меняет то, *что* страница делает: заменяет выдуманные доказательства честными примерными данными, превращает числа в решения с целями и контекстом, а также проверяет собственную работу (для PulseBoard: axe-core — 0 нарушений на 1440 и 390 px, нет горизонтальной прокрутки вплоть до 320 px, проверены состояния валидации, загрузки и успешной отправки формы). Один запуск на каждую ветку — это демонстрация, а не бенчмарк; с промптами, отчётами агентов и ограничениями можно ознакомиться в [`examples/README.md`](examples/README.md).

---

<a id="usage"></a>

## Что можно попросить

После установки навык срабатывает автоматически, когда задача связана с UI или UX. Его также можно вызвать напрямую:

- **OpenCode** — упомяните `@lodestar-ui` или просто задайте вопрос о дизайне; его загрузит инструмент `skill`.
- **Claude Code** — `/lodestar-ui` (при установке навыка) или `/lodestar-ui:lodestar-ui` (плагин).
- **Antigravity / Hermes Agent** — `/lodestar-ui`.
- **Codex / DeepSeek Harness / другие** — просто спросите обычными словами.

| Спросите у агента | Что вы получите в ответ |
|---|---|
| Спроектируйте экран оформления заказа для iOS с Apple Pay, сохранёнными картами и формой адреса. | Спецификацию экрана: структуру, состояния, токены, подписи VoiceOver и правила платформы, стоящие за каждым выбором. |
| Проверьте этот дашборд на проблемы UX и нарушения WCAG 2.2 AA. | Разбор с ранжированием по степени серьёзности (блокер / высокий / средний / низкий), ссылками на правила и конкретными исправлениями. |
| Проработайте пустое состояние, загрузку, ошибку и отказ в доступе для страницы «Участники команды». | Живые тексты и макеты для каждого состояния — а не заглушки вроде «Что-то пошло не так». |
| Дайте спецификацию компонента FilterChip для Android: варианты, состояния, управление с клавиатуры, TalkBack, токены. | Анатомию, все состояния, взаимодействие, семантику доступности, анимацию и ссылки на токены. |
| Проведите аудит этих микротекстов и перепишите сообщения об ошибках и надписи на кнопках. | Таблицу «контекст / текущий текст / новая версия» с обоснованием и подсчётом символов. |
| Спроектируйте сценарий согласования для AI-агента, который умеет отправлять письма и редактировать файлы. | Агентный UX с подтверждением, возможностью отменить или прервать действие, журналом действий и эскалацией к человеку. |
| Спроектируйте аналитический дашборд продакшен-уровня на основе токенов из нашего `DESIGN.md`, без шаблонного вида AI-дашборда. | План дашборда с приоритетом принятия решений, выбор графиков, правила плотности, состояния и критику на соответствие anti-slop. |
| Спроектируйте лендинг и страницу тарифов для SaaS — с реальными доказательствами и прозрачным ценообразованием. | Структуру страниц, правила hero-блока и CTA, таблицу сравнения, раскрытие условий ценообразования, FAQ и QA публичных страниц. |
| Переработайте эту страницу товара, опираясь на данные исследований о поиске и выборе товаров в e-commerce. | Обзор PDP и категории товаров: поиск, фасетные фильтры, варианты, отзывы, доставка и поведение на мобильных устройствах. |
| Напишите документацию для разработчиков и сообщения об ошибках CLI для нашего API. | Информационную архитектуру по Diátaxis, структуру руководств по задачам и API-справочника, доступные блоки кода и понятные сообщения об ошибках. |

---

<a id="install"></a>

## Установка и обновление

### Вариант 1 — однострочные установщики (рекомендуется · Node.js не требуется)

```bash
# macOS / Linux
curl -fsSL https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.sh | sh

# Windows PowerShell
irm https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.ps1 | iex
```

Установщики скачивают последнюю версию Lodestar UI с GitHub и копируют навык во все поддерживаемые инструменты: Claude Code, Codex, OpenCode, Google Antigravity, DeepSeek Harness (DSH), Hermes Agent и универсальный каталог `.agents/skills`. Запустите снова в любой момент, чтобы обновить; предыдущие копии аккуратно заменяются.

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

| Куда устанавливается | Путь |
|---|---|
| Claude Code | `~/.claude/skills/lodestar-ui` |
| Codex + универсальный `.agents` | `~/.agents/skills/lodestar-ui` |
| OpenCode | `~/.config/opencode/skills/lodestar-ui` |
| Google Antigravity | `~/.gemini/config/skills/lodestar-ui` |
| DeepSeek Harness (DSH) | `~/.dsh/skills/lodestar-ui` |
| Hermes Agent | `~/.hermes/skills/lodestar-ui` |

<details>
<summary><b>Другие способы установки: skills CLI, плагин для Claude Code, каталог OpenCode, ручное копирование или CLI из клона репозитория</b></summary>

### Вариант 2 — универсальный Agent Skills CLI (78+ инструментов)

Работает с Claude Code, Codex, OpenCode, Antigravity, Hermes Agent, Cursor, Gemini CLI, GitHub Copilot, Cline, Windsurf, Zed, Roo Code, Amp, Kiro, Warp, Qwen Code и [ещё 70+ другими инструментами](https://github.com/vercel-labs/skills/blob/main/docs/agents.md). Требуется Node.js 22.20+.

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

- Совет для Windows: добавьте `--copy`, если символические ссылки недоступны (`npx skills add ItsVilax/lodestar-ui -g -a claude-code --copy -y`).
- Обновление: `npx skills update -g`. Удаление: `npx skills remove lodestar-ui -g -a claude-code`.

### Вариант 3 — нативный маркетплейс плагинов Claude Code

```bash
claude plugin install lodestar-ui --marketplace ItsVilax/lodestar-ui
```

Или прямо в Claude Code:

```text
/plugin marketplace add ItsVilax/lodestar-ui
/plugin install lodestar-ui@lodestar
```

У плагина есть пространство имён, поэтому вызывайте его как `/lodestar-ui:lodestar-ui`. Если вы предпочитаете обычную команду `/lodestar-ui`, используйте вариант 1 или 2.

### Вариант 4 — удалённый каталог OpenCode (автосинхронизация через `opencode.jsonc`)

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "skills": [
    "https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/catalog/"
  ]
}
```

OpenCode загружает `catalog/index.json`, затем `catalog/lodestar-ui/*` (все 41 файл). В записи есть поле `version`: если увеличить его значение, кэшированные копии обновятся.

### Вариант 5 — ручное копирование

Скопируйте `skills/lodestar-ui/` в каталог навыков вашего инструмента:

```text
Claude Code        ~/.claude/skills/lodestar-ui/            (or .claude/skills/)
Codex              ~/.agents/skills/lodestar-ui/            (or .agents/skills/)
OpenCode           ~/.config/opencode/skills/lodestar-ui/   (or .opencode/skills/)
Antigravity        ~/.gemini/config/skills/lodestar-ui/     (or .agents/skills/)
DeepSeek Harness   ~/.dsh/skills/lodestar-ui/               (or .dsh/skills/)
Hermes Agent       ~/.hermes/skills/lodestar-ui/            (or .agents/skills/)
Universal          ~/.agents/skills/lodestar-ui/
```

### Вариант 6 — установщик CLI из клона репозитория (Node.js 18+)

У CLI `bin/lodestar-ui.mjs` нет зависимостей. Склонируйте репозиторий и запустите его напрямую:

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

> **Примечание:** npm-пакет `lodestar-ui` подготовлен в этом репозитории, но ещё не опубликован в публичном реестре npm — до публикации используйте варианты выше, основанные на GitHub.

</details>

<details>
<summary><b>Матрица поддержки инструментов (Claude Code, Codex, OpenCode, Cursor, Gemini CLI, Copilot и ещё 70+ других инструментов)</b></summary>

В таблице ниже `--harness <id>` — флаг для любого из однострочных установщиков, а `-a <id>` — краткая форма команды `npx skills add ItsVilax/lodestar-ui -g -a <id> -y`. ID инструментов: `claude-code`, `codex`, `opencode`, `antigravity`, `dsh`, `hermes`, `agents`.

| Инструмент | Как установить | Глобальный путь | Примечания |
|---|---|---|---|
| **Claude Code** | `--harness claude-code` · `-a claude-code` · или плагин | `~/.claude/skills/lodestar-ui` | Плагин → `/lodestar-ui:lodestar-ui`; навык → `/lodestar-ui` |
| **OpenAI Codex** | `--harness codex` · `-a codex` | `~/.agents/skills/lodestar-ui` | Загружается из общего для разных инструментов каталога `.agents/skills` |
| **OpenCode** | `--harness opencode` · удалённый каталог · `-a opencode` | `~/.config/opencode/skills/lodestar-ui` (нативный) / `~/.agents/skills/lodestar-ui` | Вызывается автоматически; упомяните `lodestar-ui` |
| **Google Antigravity** | `--harness antigravity` · `-a antigravity` | `~/.gemini/config/skills/lodestar-ui` | Для рабочего пространства: `.agents/skills/lodestar-ui`; вызов — `/lodestar-ui` |
| **DeepSeek Harness (DSH)** | `--harness dsh` · `-a deepseek-harness` | `~/.dsh/skills/lodestar-ui` | Для проекта: `.dsh/skills/lodestar-ui`; DSH также читает `.agents/skills` |
| **Hermes Agent** | `--harness hermes` · `-a hermes-agent` | `~/.hermes/skills/lodestar-ui` | Вызов через `/lodestar-ui` или просмотр в `/skills` |
| **Cursor** | `npx skills add ItsVilax/lodestar-ui -g -a cursor -y` | `~/.agents/skills/lodestar-ui` | Через открытый CLI `skills` |
| **Gemini CLI** | `npx skills add ItsVilax/lodestar-ui -g -a gemini-cli -y` | `~/.agents/skills/lodestar-ui` | Через открытый CLI `skills` |
| **GitHub Copilot** | `npx skills add ItsVilax/lodestar-ui -g -a github-copilot -y` | `~/.agents/skills/lodestar-ui` | Через открытый CLI `skills` |
| **Cline, Windsurf, Zed, Amp, Roo Code, Kiro, Warp, Qwen Code, …** | `npx skills add ItsVilax/lodestar-ui -g -a <agent> -y` | зависит от агента | Полные ID агентов: [документация skills](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) |
| **Все остальные** | `npx skills add ItsVilax/lodestar-ui -g --agent '*' -y` | зависит от агента | Устанавливается во все 78 поддерживаемых агентов |

Обновление и удаление: чтобы обновить, снова запустите любой установщик. Для удаления выполните `node bin/lodestar-ui.mjs remove --harness <id>` из клона репозитория, `npx skills remove lodestar-ui -g -a <id>` либо удалите каталог `<skills-dir>/lodestar-ui`.

</details>

---

<a id="inside"></a>

## Что внутри

Основной файл [`SKILL.md`](skills/lodestar-ui/SKILL.md) остаётся компактным (меньше 24 КБ), чтобы быстро загружаться: модель работы, порядок приоритетов, универсальные законы дизайна, кроссплатформенная шпаргалка, плейбуки, подсказки для принятия решений, красные флаги и соглашения о формате результатов. Углублённые справочники загружаются по мере необходимости из `references/`:

| Область | Файлы | Что охватывает |
|---|---:|---|
| **Платформы и системы** | 5 | Apple HIG (Liquid Glass, iPhone Duo, Generative AI), Material 3 / M3 Expressive / Android, Fluent 2 / Windows 11, веб и другие платформы (HarmonyOS, One UI, KDE, GNOME, игры, XR, ТВ, носимые устройства, голосовые интерфейсы). |
| **Основы и мастерство** | 8 | Доступность по WCAG 2.2, визуальный дизайн, бренд и арт-дирекшн, типографика, цвет и темизация, иконографика и изображения, анимация и состояния, дизайн-инженерия. |
| **Паттерны и компоненты** | 4 | Паттерны взаимодействия, архетипы страниц, паттерны для опытных пользователей, сложные компоненты. |
| **Контент, маркетинг и документация** | 4 | UX-тексты, публичные и маркетинговые страницы, документация для разработчиков и UX DevTools, поиск и выбор товаров в e-commerce. |
| **AI, агенты и мастерство продакшена** | 5 | AI UX, агентный дизайн и дизайн для агентов (MCP/A2A/ACP/AP2/NLWeb), верификация и оценка AI, мастерство продакшена и anti-slop, плейбук генерации. |
| **Отраслевые руководства** | 8 | Офлайн-работа и устойчивость, дашборды с высокой плотностью данных, коммерция и подписки, идентификация / безопасность / доверие, уведомления и обмен сообщениями, глобализация (i18n и ввод), хаптика / звук / голос, XR / автомобили / складные устройства. |
| **Исследования, системы и чек-листы** | 4 | Методы исследований, критика и редизайн, дизайн-системы и токены, чек-листы и шаблоны спецификаций и передачи в разработку. |
| **Источники и происхождение** | 2 | Канонические ссылки, исследовательские источники, карта происхождения (что взято из источников, а что написано автором) и что изменилось в 2025–2026 годах. |

<details>
<summary><b>Все 40 справочных файлов</b></summary>

**Платформы и системы**
- [`apple-hig.md`](skills/lodestar-ui/references/apple-hig.md) — Принципы Apple HIG, основы, паттерны, компоненты, способы ввода, правила для отдельных платформ, Liquid Glass, iPhone Duo, Generative AI.
- [`material-android.md`](skills/lodestar-ui/references/material-android.md) — Material 3, M3 Expressive, основы цвета, типографики, формы, анимации и компоновки, компоненты, Android, Wear OS, TV, XR, Auto.
- [`microsoft-fluent.md`](skills/lodestar-ui/references/microsoft-fluent.md) — Fluent 2, принципы Windows 11, токены, Mica/Acrylic, WinUI/Fluent React, доступность и рекомендации Microsoft по текстам.
- [`other-platforms.md`](skills/lodestar-ui/references/other-platforms.md) — HarmonyOS, One UI, KDE, GNOME, игры, эвристики для XR, телевизоры, носимые устройства, автомобильные и голосовые интерфейсы.
- [`web.md`](skills/lodestar-ui/references/web.md) — Семантический HTML, ARIA, фокус и клавиатурная навигация, формы, адаптивность, анимация, Core Web Vitals, i18n, PWA, токены.

**Основы и мастерство**
- [`accessibility.md`](skills/lodestar-ui/references/accessibility.md) — WCAG 2.2 (включая новые критерии), семантика и ARIA, отраслевые правила, возможности платформ, правовой контекст, тестирование.
- [`visual-design.md`](skills/lodestar-ui/references/visual-design.md) — Иерархия, отступы и сетки, типографика, цвет, иконки и изображения, анимация, элевация и форма, тёмная тема, визуализация данных, токены DTCG, правила мастерства NN/g, Carbon и Polaris, проверка AI-изображений.
- [`brand-and-art-direction.md`](skills/lodestar-ui/references/brand-and-art-direction.md) — Бренд-система, логотипы и знаки, отличительные бренд-активы, арт-дирекшн, бренд в продукте, сигналы доверия «сделано человеком/вручную», чек-лист бренда на соответствие anti-slop.
- [`typography-craft.md`](skills/lodestar-ui/references/typography-craft.md) — Роли и токены шрифтов, выбор гарнитур и читаемость, длина строки, интерлиньяж и трекинг, вариативные шрифты и OpenType, микротипографика, загрузка и производительность шрифтов, поддержка письменностей и доступность.
- [`color-and-theming.md`](skills/lodestar-ui/references/color-and-theming.md) — Тональные палитры (HCT/OKLCH), семантические роли и слои состояний, тёмные, высококонтрастные и динамические темы, контраст на отрендеренных пикселях, широкий цветовой охват и альфа-канал, палитры для визуализации данных, QA темизации.
- [`iconography-and-imagery.md`](skills/lodestar-ui/references/iconography-and-imagery.md) — Системы иконок, сетки, обводка и тестирование удобства, системы стилей иллюстраций, фотография и арт-дирекшн, доставка изображений, процесс проверки AI-изображений, управление активами.
- [`motion-and-states.md`](skills/lodestar-ui/references/motion-and-states.md) — Принципы и тайминги анимации, паттерны переходов (контейнер, общая ось, затухание, связанные переходы, View Transitions), микровзаимодействия, загрузка → контент, системы кнопок и состояний, уменьшенная анимация.
- [`design-engineering.md`](skills/lodestar-ui/references/design-engineering.md) — Вёрстка на CSS, контейнерные запросы, логические свойства, якорное позиционирование, `@starting-style`, View Transitions, LCP/INP/CLS, шрифты и изображения, фокус и прокрутка в SPA, паритет с нативными платформами, проверки в CI.

**Паттерны и компоненты**
- [`interaction-patterns.md`](skills/lodestar-ui/references/interaction-patterns.md) — Навигация и информационная архитектура, онбординг, формы, загрузка, ошибки и пустые состояния, модальность, действия и меню, списки и таблицы, поиск, настройки, аутентификация, деструктивные действия, этика.
- [`page-archetypes.md`](skills/lodestar-ui/references/page-archetypes.md) — Шаблон схемы страницы и архетипы приложений: аутентификация, онбординг, настройки и аккаунт, дашборд, поиск, список и детали, ошибки, биллинг и команда; сквозные макеты для нескольких страниц.
- [`power-user-patterns.md`](skills/lodestar-ui/references/power-user-patterns.md) — Модель взаимодействия с приоритетом клавиатуры, командная палитра, горячие клавиши, меню и контекстные меню, редактирование на месте, множественный выбор и массовые действия, перетаскивание и изменение порядка, панели, разделённый экран и вкладки, отмена действий и оптимистичный UI.
- [`complex-components.md`](skills/lodestar-ui/references/complex-components.md) — Подробные спецификации: комбобокс, автодополнение и множественный выбор, выбор даты и времени, загрузка файлов и зона перетаскивания, редактор форматированного текста, таблица данных, дерево, ползунки и счётчики, выбор цвета, календарь, тосты и баннеры, подсказки и поповеры, обучающие туры.

**Контент, маркетинг и документация**
- [`content-ux-writing.md`](skills/lodestar-ui/references/content-ux-writing.md) — Голос и тон, паттерны текстов интерфейса, доступное письмо, локализация, стилистические соглашения для разных платформ.
- [`marketing-and-public-pages.md`](skills/lodestar-ui/references/marketing-and-public-pages.md) — Главная страница, лендинг, тарифы, сравнение, доверие, социальные доказательства, FAQ, «О нас» и контакты, правила hero-блока и карусели, контраст текста на фоне изображений, состояния и QA публичных страниц.
- [`documentation-and-devtools-ux.md`](skills/lodestar-ui/references/documentation-and-devtools-ux.md) — Информационная архитектура документации по Diátaxis, структура руководств по задачам, API-справочника и журнала изменений, примеры кода и стайлгайды, вывод CLI и сообщения об ошибках, UX расширений VS Code и IDE, версионирование и поддержка.
- [`ecommerce-product-discovery.md`](skills/lodestar-ui/references/ecommerce-product-discovery.md) — Главная страница, категории, PLP и PDP, поиск и фасетные фильтры, медиаматериалы товаров, варианты, описания, отзывы, доставка, возвраты и допродажи по данным Baymard и NN/g; мобильные версии и доступность.

**AI, агенты и мастерство продакшена**
- [`ai-ux.md`](skills/lodestar-ui/references/ai-ux.md) — Модели взаимодействия, анатомия чата и копилота, UX отображения результатов, агентный AI, память, доверие и безопасность, 18 рекомендаций HAX, evals, антипаттерны, ориентиры на 2026 год.
- [`agentic-and-agent-facing.md`](skills/lodestar-ui/references/agentic-and-agent-facing.md) — Агентный UX, агенты как пользователи (дерево доступности, визуальное восприятие, API), интерфейсы, готовые для агентов, MCP/A2A/ACP/AP2/NLWeb, оговорка о llms.txt, стратегические механизмы отказа.
- [`verification-and-ai-evaluation.md`](skills/lodestar-ui/references/verification-and-ai-evaluation.md) — Стандарт доказательности, матрица тестирования реализации, axe/Playwright/Storybook/Accessibility Inspector, анализ скриншотов, Design2Code/UIClip/DesignBench, исследования NN/g о дизайне с AI (2024–2026), рубрика оценки на соответствие anti-slop, калибровка оценщика, протокол проверки актуальности.
- [`production-craft.md`](skills/lodestar-ui/references/production-craft.md) — Доказательная база anti-slop (NN/g, 2024–2026), контекстный пакет (DESIGN.md/UX), протокол генерации, планка визуального мастерства, направление бренда, визуальное тестирование, красные флаги, финальная проверка перед релизом в продакшен.
- [`generation-playbook.md`](skills/lodestar-ui/references/generation-playbook.md) — Обязательная последовательность AI-генерации, шаблоны (контекстный пакет UX, тестовые данные, направление, схема страницы, матрица состояний), разобранные примеры перехода от шаблонного варианта к продакшен-решению, опорная рубрика, контрольные точки остановки, оценка по результатам нескольких запусков.

**Отраслевые руководства**
- [`offline-and-resilience.md`](skills/lodestar-ui/references/offline-and-resilience.md) — Правила офлайн-UX от web.dev, модель состояний подключения, «офлайн по умолчанию» или «сохранение для офлайна», прозрачность стоимости, синхронизация между устройствами, UX разрешения конфликтов, чек-лист.
- [`data-dense-ui.md`](skills/lodestar-ui/references/data-dense-ui.md) — Таблицы, плотность, выбор и массовые действия, фильтры, пагинация и виртуализация, состояния, клавиатура и вспомогательные технологии, архетипы дашбордов и метрики, выбор и проработка графиков, доступность, чек-лист масштабирования.
- [`commerce-and-subscriptions.md`](skills/lodestar-ui/references/commerce-and-subscriptions.md) — Результаты исследований Baymard об оформлении заказа, правила оформления заказа, оплаты и цифровых кошельков, подписки, отмена, базовые требования FTC/BEUC/OECD по тёмным паттернам, исследование NN/g об отписке.
- [`identity-security-and-trust.md`](skills/lodestar-ui/references/identity-security-and-trust.md) — UX passkeys и FIDO, NIST 800-63B-4, RFC 9700, сессии, восстановление доступа и удаление, согласие и приватность, Safety by Design, ICO Children's Code, проверка возраста Ofcom, модерация, жалобы и апелляции.
- [`notifications-and-messaging.md`](skills/lodestar-ui/references/notifications-and-messaging.md) — Выбор канала по срочности (SMS, push, email, in-app), структура контента, особенности платформ, подготовка к запросу разрешения, прерываемость (CHI 2016), настройки уведомлений и отписка, визуальное мастерство и доступность email-рассылок и новостных писем.
- [`global-and-input.md`](skills/lodestar-ui/references/global-and-input.md) — Удлинение текстов, CLDR/ICU, имена, адреса и телефоны, шрифты и письменности, RTL и двунаправленный текст, логические свойства CSS, формы, автозаполнение, IME, валидация и сложные поля, паттерны ошибок GOV.UK.
- [`haptics-sound-and-voice.md`](skills/lodestar-ui/references/haptics-sound-and-voice.md) — Принципы хаптики Apple, Android и Microsoft, звуковые сигналы, мультимодальный дизайн голосовых и разговорных интерфейсов, чек-листы приватности и доступности.
- [`surfaces-xr-auto-foldables.md`](skills/lodestar-ui/references/surfaces-xr-auto-foldables.md) — visionOS, Android XR (гарнитуры и очки, аддитивные дисплеи), Meta Horizon OS, CarPlay/Android Auto, режимы работы складных и двухэкранных устройств, чек-листы.

**Исследования, системы и чек-листы**
- [`research-methods.md`](skills/lodestar-ui/references/research-methods.md) — Эвристики, качественные и количественные методы, сценарии тестирования, HEART/SUS/SEQ, A/B-тестирование, синтез результатов.
- [`design-critique-and-redesign.md`](skills/lodestar-ui/references/design-critique-and-redesign.md) — Фасилитация критики (NN/g), определение понятия «хорошо» для недетерминированного AI, цикл «судить — оценивать — итерировать», anti-slop-правила по умолчанию на основе доказательств, редизайн, сопротивление изменениям и HEART, спецификации Nathan Curtis, DTCG 2025.10.
- [`design-systems.md`](skills/lodestar-ui/references/design-systems.md) — Архитектура токенов, спецификации компонентов, документация, управление дизайн-системой, изучение публичных дизайн-систем, системы, удобные для AI, DESIGN.md от Google Labs и UX-контекст, DTCG 2025.10.
- [`checklists.md`](skills/lodestar-ui/references/checklists.md) — Универсальный дизайн-ревью, контроль WCAG перед релизом, чек-листы форм, навигации, AI, соответствия платформе, интерфейсов для агентов, офлайна, насыщенных данными интерфейсов, коммерции, идентификации и безопасности, i18n и ввода, хаптики и голоса, XR и автомобилей, верификации; финальный anti-slop-контроль перед выпуском (§19); чек-листы по маркетингу, архетипам страниц, мастерству, опытным пользователям, дизайн-инженерии, e-commerce, документации и email (§20–§25); шаблоны спецификаций и передачи в разработку.

**Источники и происхождение**
- [`sources.md`](skills/lodestar-ui/references/sources.md) — Канонические ссылки, исследовательские источники и источники протоколов, исследования в области визуального мастерства и работы с AI, карта доказательств и происхождения, что изменилось в 2025–2026 годах, руководство по обновлению.
- [`sources-extensions.md`](skills/lodestar-ui/references/sources-extensions.md) — Ссылки на источники v1.3.0 (NN/g, 2024–2026; Baymard, 2026; документация платформ и дизайн-систем, веб-стандарты, документация и стайлгайды) и карта происхождения.

</details>

В репозитории также есть `.claude-plugin/marketplace.json` и `plugins/lodestar-ui/` (плагин для Claude Code), `catalog/` (HTTP-каталог OpenCode), `bin/lodestar-ui.mjs` (CLI установщика), `install.sh`, `install.ps1` и `examples/` с исходным HTML и скриншотами, использованными выше.

---

<a id="dev"></a>

## Репозиторий и разработка

<details>
<summary><b>Структура проекта, команды сборки, валидация и чек-лист релиза</b></summary>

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

`plugins/lodestar-ui/skills/lodestar-ui/` и `catalog/lodestar-ui/` **генерируются** из `skills/lodestar-ui/` командой `npm run build` — никогда не редактируйте их вручную.

```bash
npm run build                      # validate + sync plugin and catalog copies
npm run check                      # fail if generated copies are out of sync
npm test                           # check + CLI dry-run
claude plugin validate .           # validate Claude marketplace (if Claude Code is installed)
claude plugin validate ./plugins/lodestar-ui
npx skills add ./ --list           # verify discovery by the open skills CLI
```

Проверки, которые выполняет `scripts/build.mjs`:

- Frontmatter для Agent Skills: `name: lodestar-ui`, длина `description` ≤ 1024 символов.
- Ограничения переносимости Antigravity: размер основного текста `SKILL.md` ≤ 24 000 байтов; каждый файл ≤ 800 строк и ≤ 45 KiB.
- Манифесты плагина и маркетплейса Claude соответствуют версии пакета.
- Копии плагина и каталога побайтово совпадают с `skills/lodestar-ui/`.

**Чек-лист релиза**

1. Отредактируйте `skills/lodestar-ui/` (канонический источник).
2. Поднимите версию в `package.json`, `plugins/lodestar-ui/.claude-plugin/plugin.json` и `skills/lodestar-ui/SKILL.md` (`metadata.version`).
3. Запустите `npm run build` и обновите `CHANGELOG.md`.
4. Сделайте коммит, отправьте изменения в репозиторий и опубликуйте пакет в npm командой `npm publish --access public`.
5. Пользователи обновляют навык командой `npx -y lodestar-ui install` (или `npx skills update -g`, повторным запуском однострочного установщика либо обновлением через `/plugin` в Claude Code).

</details>

---

## Источники, актуальность и лицензия

Lodestar UI — это авторская подборка и синтез публичных рекомендаций по дизайну; ссылки на все источники собраны в [`sources.md`](skills/lodestar-ui/references/sources.md) и [`sources-extensions.md`](skills/lodestar-ui/references/sources-extensions.md) (проверено в **декабре 2026 года**). Проект не воспроизводит проприетарную документацию — он формулирует принципы, пороги и правила принятия решений своими словами и со ссылками на источники. Для деталей, зависящих от конкретного релиза, навык требует от агентов сверяться с актуальными первоисточниками. Обновления выходят после Apple WWDC, Google I/O, Microsoft Build и изменений W3C/WAI.

[MIT](LICENSE) © 2026 ItsVilax · Для людей, которым важно, как ощущаются интерфейсы, — и для агентов, которые помогают им выпускать продукт.
