<p align="center">
  <img src="assets/hero.svg" alt="Lodestar UI — gwiazda przewodnia w decyzjach projektowych. Międzyplatformowa baza wiedzy o UX/UI dla agentów AI." width="100%" />
</p>

<p align="center">
  <a href="LICENSE"><img alt="licencja MIT" src="https://img.shields.io/badge/license-MIT-1f6feb?labelColor=0d1a3a" /></a>
  <a href="https://agentskills.io"><img alt="Zgodność z Agent Skills" src="https://img.shields.io/badge/Agent%20Skills-compatible-2ea44f?labelColor=0d1a3a" /></a>
  <img alt="40 plików referencyjnych" src="https://img.shields.io/badge/references-40-1f6feb?labelColor=0d1a3a" />
  <img alt="Źródła sprawdzone w grudniu 2026" src="https://img.shields.io/badge/sources-Dec%202026-6f42c1?labelColor=0d1a3a" />
</p>

<p align="center">
  <a href="README.md">English</a> ·
  <a href="README.ru.md">Русский</a> ·
  <a href="README.be.md">Беларуская</a> ·
  <a href="README.uk.md">Українська</a> ·
  <a href="README.kk.md">Қазақша</a> ·
  <a href="README.pl.md"><b>Polski</b></a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.hi.md">हिन्दी</a>
</p>

**Lodestar UI** to darmowy, otwartoźródłowy [Agent Skill](https://agentskills.io), który sprawia, że agenci programistyczni AI myślą jak doświadczony projektant produktu, inżynier systemów projektowych i specjalista ds. dostępności.

Bez serwera do uruchamiania, bez kluczy API, bez konfigurowania MCP — tylko Markdown, który twój agent czyta, zanim zabierze się za projektowanie. Jeden główny plik `SKILL.md` oraz **38 pogłębionych dokumentów referencyjnych i 2 mapy źródeł** obejmują Apple HIG, Material 3 / M3 Expressive, Fluent 2, Web, WCAG 2.2, rzemiosło produkcyjne i anti-slop, UX writing, UX AI i UX agentowy, badania, systemy projektowe oraz przewodniki domenowe od checkoutu po tryb offline.

Działa z Claude Code, Codex, OpenCode, Google Antigravity, DeepSeek Harness, Hermes Agent, Cursor, Gemini CLI, GitHub Copilot oraz [70+ innymi harnessami](https://github.com/vercel-labs/skills/blob/main/docs/agents.md).

> **Efekt:** interfejsy, których twój agent może bronić — zgodne z platformą, domyślnie dostępne, z prawdziwymi tekstami, z każdym przemyślanym stanem i świadomym wyglądem zamiast średniej z danych treningowych.

## Zacznij od jednej linii

```bash
# macOS / Linux
curl -fsSL https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.sh | sh

# Windows PowerShell
irm https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.ps1 | iex
```

Instalator pobiera najnowszą wersję skilla prosto z GitHuba i kopiuje go do każdego obsługiwanego harnessu na twoim komputerze (Claude Code, Codex, OpenCode, Google Antigravity, DeepSeek Harness, Hermes Agent oraz wspólny katalog `~/.agents/skills`). Nie wymaga Node.js, a ponowne uruchomienie aktualizuje skilla. Wolisz CLI `skills`, instalację lokalną w projekcie, jeden konkretny harness albo wtyczkę Claude Code? [Zobacz wszystkie opcje instalacji ↓](#install)

---

## Dlaczego jest inny

Wiele agentów potrafi wygenerować przyzwoicie wyglądający ekran. W Lodestar UI chodzi o decyzje wokół ekranu — i o te, które zapadają, zanim ktoś napisze pierwszą linię CSS.

- **Kontekst przed pikselami.** Skill najpierw tworzy niewielki pakiet kontekstu: użytkownika i zadanie, kierunek wizualny, zweryfikowane tokeny, prawdziwe treści. Dzięki temu wynik nie zamienia się w kolejny generyczny szablon: bezszeryfowy font i jaskrawy akcent.
- **Zasady z dowodami.** Decyzje podają źródło — „Apple HIG › Materials”, „Material 3 › Buttons”, „WCAG 2.2 SC 2.4.11”, badania NN/g — a autorskie heurystyki są oznaczone jako *Synthesis*. Żadnych wymyślonych standardów.
- **Cała przestrzeń stanów.** Stan domyślny, hover, focus, wciśnięty, wybrany, wyłączony, ładowanie, pusty, częściowy, błąd, offline, brak uprawnień, długi tekst, tekst powiększony do 200%, RTL, tryb ciemny, wysoki kontrast, ograniczony ruch.
- **Pętla, a nie jednorazowy mockup.** Wygeneruj → skrytykuj według rubryki z kotwicami → popraw → zweryfikuj ponownie. Skill uznaje zadanie za „gotowe”, gdy przechodzi ono listy kontrolne i produkcyjną bramkę wydania — a nie wtedy, gdy powstanie ładny zrzut ekranu.
- **Jasny priorytet, gdy wytyczne się ścierają.** Dostępność, bezpieczeństwo i wymogi prawne → cele użytkownika i zgoda → konwencje platformy → spójność produktu → marka i estetyka.
- **Aktualność w standardzie.** Źródła sprawdzono w **grudniu 2026**, z działającymi linkami, a do tego mapa pochodzenia, która pokazuje, co opiera się na badaniach zewnętrznych, a co jest autorskim przewodnikiem po workflow.

---

<a id="examples"></a>

## Zobacz, jak to działa

Ten sam prompt, ten sam model, świeży kontekst — i **żadnego żargonu projektowego ani podpowiedzi w briefie**. Cztery subagenty otrzymały dwa zwykłe polecenia: stronę landingową dla PulseBoard i dashboard dla Relay. Jedna grupa miała wczytany Lodestar UI; druga miała nie korzystać z żadnego skilla ani nie zaglądać do repozytorium. Później niczego nie edytowano w plikach HTML.

Różnicę celowo pokazano tak, jak zobaczyłby ją zwykły odwiedzający stronę: numerowane oznaczenia wskazują konkretne elementy na ekranie, a tabele poniżej wyjaśniają prostym językiem, dlaczego mają znaczenie. Prompty, surowe pliki, zrzuty ekranu i ograniczenia znajdują się w [`examples/`](examples/README.md).

### 1 · Strona landingowa PulseBoard: czy zdobywa twoje zaufanie?

<p align="center">
  <a href="examples/compare/pulseboard-comparison.png"><img src="examples/compare/pulseboard-comparison.png" alt="Porównanie obok siebie strony landingowej PulseBoard: po lewej bez skilla, po prawej z Lodestar UI. Oznaczenie 1 wskazuje po lewej wymyślone oceny i logotypy, a po prawej etykietę „Dane przykładowe”; oznaczenie 2 zestawia ogólną wskazówkę z konkretną listą działań." width="100%" /></a>
</p>

| # | Co zauważa zwykły odwiedzający | Bez skilla | Z Lodestar UI |
|---|---|---|---|
| **1** | **Czy mogę uwierzyć w dowody?** | Pięć gwiazdek — „4,9/5 od 380+ właścicieli” — plus „Zaufało nam 2 400+ sklepów, studiów i kawiarni”, sześć logotypów klientów i zielona plakietka **Na żywo**. Wszystko to wymyślono dla fikcyjnego produktu. | Żadnych wymyślonych ocen, recenzji ani logotypów klientów. Dashboard jest opatrzony pieczątką **Dane przykładowe**, a stopka informuje, że PulseBoard jest fikcyjny, a każda liczba to przykład. |
| **2** | **Czy podgląd pokazuje realną wartość?** | Ładnie wyglądający wykres przychodów i jedna ogólna, jednolinijkowa wskazówka: „Powtórne zamówienia wzrosły o 22%”. | Rozpisany „Poniedziałkowy brief”, który mówi, co się zmieniło i dlaczego, a potem podaje konkretne kolejne kroki — „Ponów zamówienie mleka owsianego do środy”, „Przenieś 60 $ z sobotniego budżetu reklamowego” — a na szali jest 340 $. |
| | **Czy cennik jest jasny?** | Trzy plany za przełącznikiem miesięcznie/rocznie; szczegóły odnowienia i własności danych są porozrzucane niżej na stronie. | Obie ceny obok siebie (np. 29 $/mies. lub 24 $/mies. przy rozliczeniu rocznym), kwoty w USD na firmę przed podatkiem, 14-dniowy okres próbny, warunki anulowania i eksportu wyrażone prostym językiem. |

W pełnym rozmiarze: [bez skilla](examples/pulseboard/without-skill.png) · [z Lodestar UI](examples/pulseboard/with-skill.png) · pełne strony: [bez](examples/pulseboard/without-skill-full.jpg) / [z](examples/pulseboard/with-skill-full.jpg) · źródłowy HTML w [`examples/pulseboard/`](examples/pulseboard/).

### 2 · Dashboard wsparcia Relay: ściana liczb czy miejsce do działania?

<p align="center">
  <a href="examples/compare/relay-comparison.png"><img src="examples/compare/relay-comparison.png" alt="Porównanie obok siebie dashboardu wsparcia Relay: po lewej bez skilla, po prawej z Lodestar UI. Oznaczenie 1 wskazuje ogólne powitanie kontra czytelny nagłówek „7 zgłoszeń wymaga uwagi”; oznaczenie 2 zestawia gołe karty KPI z metrykami zawierającymi cele i wielkości próby; oznaczenie 3 zestawia nieoznaczone dane demo z widocznymi etykietami „Dane przykładowe” i „Przestrzeń robocza demo”." width="100%" /></a>
</p>

| # | Co zauważa zwykły odwiedzający | Bez skilla | Z Lodestar UI |
|---|---|---|---|
| **1** | **Od czego zacząć?** | „Dzień dobry, Maya” i cztery duże, uśrednione wskaźniki; właściwa kolejka zaczyna się dopiero pod nimi. | Nagłówek mówi wprost: **„7 zgłoszeń wymaga natychmiastowej uwagi.”** Głównym elementem na ekranie jest kolejka zgłoszeń, a na górze znajdują się zgłoszenia z naruszonym SLA i pilne. |
| **2** | **Czy te liczby coś znaczą?** | „128 otwartych zgłoszeń”, „2 min 14 s”, „94,2%”, „91,2%” ze zielonymi/czerwonymi strzałkami — ale bez celów, bez wielkości próby i bez odpowiedzi na pytanie „w porównaniu z czym?” w przypadku większości z nich. | Każda metryka ma cel, okres i próbę: „2 min 34 s · Cel ≤ 4 min · 168 odpowiedzi dziś”; „92% · Cel ≥ 90% · 214 z 376 odpowiedzi”; „94,6% · Cel ≥ 95% · 159 z 168 spełnionych”. |
| **3** | **Czy to prawdziwe dane?** | Nazwana przestrzeń robocza, zespół i konsultanci są przedstawieni jako operacja na żywo; nic nie mówi, że dane są demonstracyjne. | **Dane przykładowe** widnieją obok tytułu, a pasek boczny głosi: „Przestrzeń robocza demo — wyłącznie dane przykładowe, żadnych prawdziwych danych klientów.” |

Oba dashboardy mieszczą się na jednym ekranie przy 1440×1000. Grupa ze skillem dodała też, choć nikt o to nie prosił, działający ciemny motyw i obsługę wysokiego kontrastu: [zobacz dodatkowe porównanie trybu ciemnego](examples/compare/relay-dark-comparison.png).

**Uczciwy wniosek:** grupa bazowa nie jest chochołem — to kompetentna, atrakcyjna strona. Skill zmienia to, co strona *robi*: zastępuje wymyślone dowody uczciwymi danymi przykładowymi, zamienia liczby w decyzje z celami i kontekstem oraz sam sprawdza swoją pracę (dla PulseBoard: axe-core 0 naruszeń przy 1440 i 390 px, brak przepełnienia w poziomie aż do 320 px, przetestowane stany walidacji, ładowania i sukcesu formularza). Jeden przebieg na grupę to demonstracja, a nie benchmark; przeczytaj prompty, raporty agentów i ograniczenia w [`examples/README.md`](examples/README.md).

---

<a id="usage"></a>

## O co możesz poprosić

Po instalacji skill włącza się automatycznie, gdy zadanie dotyczy UI lub UX. Możesz też wywołać go bezpośrednio:

- **OpenCode** — wspomnij `@lodestar-ui` albo po prostu zadaj pytanie o projektowanie; załaduje go narzędzie `skill`.
- **Claude Code** — `/lodestar-ui` (instalacja jako skill) lub `/lodestar-ui:lodestar-ui` (wtyczka).
- **Antigravity / Hermes Agent** — `/lodestar-ui`.
- **Codex / DeepSeek Harness / inne** — po prostu zapytaj zwykłym językiem.

| Zapytaj agenta | Co dostajesz |
|---|---|
| Zaprojektuj ekran checkoutu dla iOS z Apple Pay, zapisanymi kartami i formularzem adresu. | Specyfikację ekranu: układ, stany, tokeny, etykiety VoiceOver i zasady platformy stojące za każdym wyborem. |
| Przejrzyj ten dashboard pod kątem problemów UX i naruszeń WCAG 2.2 AA. | Przegląd uszeregowany według wagi (Blocker / High / Medium / Low) z cytatami reguł i konkretnymi poprawkami. |
| Napisz stany pusty, ładowania, błędu i braku uprawnień dla strony „Członkowie zespołu”. | Prawdziwe teksty i układ dla każdego stanu — a nie placeholdery typu „Coś poszło nie tak”. |
| Przygotuj specyfikację komponentu FilterChip na Androida: warianty, stany, klawiaturę, TalkBack, tokeny. | Anatomię, wszystkie stany, interakcję, semantykę dostępności, ruch i odwołania do tokenów. |
| Przeaudytuj ten mikrotekst i przepisz komunikaty błędów oraz przyciski. | Tabelę kontekst / obecny tekst / nowa wersja z uzasadnieniem i liczbą znaków. |
| Zaprojektuj proces zatwierdzania dla agenta AI, który może wysyłać e-maile i edytować pliki. | UX agentowy z potwierdzaniem, cofaniem/anulowaniem, ścieżką audytu i eskalacją do człowieka. |
| Zaprojektuj dashboard analityczny gotowy na produkcję, oparty na naszych tokenach z `DESIGN.md`, bez generycznego wyglądu dashboardu AI. | Plan dashboardu nastawiony na decyzje, dobór wykresów, zasady gęstości, stany i krytykę anti-slop. |
| Zaprojektuj stronę landing page i stronę cenową SaaS oparte na prawdziwych dowodach i przejrzystych cenach. | Strukturę strony, zasady hero/CTA, tabelę porównawczą, ujawnianie informacji o cenach, FAQ i QA strony publicznej. |
| Przeprojektuj tę stronę szczegółów produktu, korzystając z dowodów z badań product discovery w e-commerce. | Przegląd PDP/kategorii obejmujący wyszukiwanie, fasety, warianty, recenzje, dostawę i zachowanie na urządzeniach mobilnych. |
| Napisz dokumentację developerską i komunikaty błędów CLI dla naszego API. | Architekturę informacji opartą na Diátaxis, strukturę dokumentacji zadań/API, dostępne bloki kodu i pomocne komunikaty błędów. |

---

<a id="install"></a>

## Instalacja i aktualizacja

### Opcja 1 — instalatory jednolinijkowe (zalecane · bez Node.js)

```bash
# macOS / Linux
curl -fsSL https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.sh | sh

# Windows PowerShell
irm https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.ps1 | iex
```

Instalatory pobierają najnowszą wersję Lodestar UI z GitHuba i kopiują skill do każdego obsługiwanego harnessu: Claude Code, Codex, OpenCode, Google Antigravity, DeepSeek Harness (DSH), Hermes Agent oraz uniwersalnego katalogu `.agents/skills`. Uruchom ponownie w dowolnej chwili, aby zaktualizować; poprzednie kopie są czysto nadpisywane.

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

| Gdzie trafia | Ścieżka |
|---|---|
| Claude Code | `~/.claude/skills/lodestar-ui` |
| Codex + uniwersalny `.agents` | `~/.agents/skills/lodestar-ui` |
| OpenCode | `~/.config/opencode/skills/lodestar-ui` |
| Google Antigravity | `~/.gemini/config/skills/lodestar-ui` |
| DeepSeek Harness (DSH) | `~/.dsh/skills/lodestar-ui` |
| Hermes Agent | `~/.hermes/skills/lodestar-ui` |

<details>
<summary><b>Więcej sposobów instalacji: CLI skills, wtyczka Claude Code, katalog OpenCode, ręczne kopiowanie lub CLI z kodu źródłowego</b></summary>

### Opcja 2 — uniwersalne CLI Agent Skills (78+ harnessów)

Działa z Claude Code, Codex, OpenCode, Antigravity, Hermes Agent, Cursor, Gemini CLI, GitHub Copilot, Cline, Windsurf, Zed, Roo Code, Amp, Kiro, Warp, Qwen Code oraz [70+ innymi harnessami](https://github.com/vercel-labs/skills/blob/main/docs/agents.md). Wymaga Node.js 22.20+.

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

- Wskazówka dla Windows: dodaj `--copy`, jeśli dowiązania symboliczne są niedostępne (`npx skills add ItsVilax/lodestar-ui -g -a claude-code --copy -y`).
- Aktualizacja: `npx skills update -g`. Usuwanie: `npx skills remove lodestar-ui -g -a claude-code`.

### Opcja 3 — natywny marketplace wtyczek Claude Code

```bash
claude plugin install lodestar-ui --marketplace ItsVilax/lodestar-ui
```

Albo wewnątrz Claude Code:

```text
/plugin marketplace add ItsVilax/lodestar-ui
/plugin install lodestar-ui@lodestar
```

Wtyczka działa w przestrzeni nazw, więc wywołuj ją jako `/lodestar-ui:lodestar-ui`. Jeśli wolisz zwykłą komendę `/lodestar-ui`, skorzystaj z opcji 1 lub 2.

### Opcja 4 — zdalny katalog OpenCode (automatyczna synchronizacja przez `opencode.jsonc`)

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "skills": [
    "https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/catalog/"
  ]
}
```

OpenCode pobiera `catalog/index.json`, a następnie `catalog/lodestar-ui/*` (wszystkie 41 plików). Wpis zawiera `version`; podniesienie tej wartości odświeża kopie z pamięci podręcznej.

### Opcja 5 — ręczne kopiowanie

Skopiuj `skills/lodestar-ui/` do katalogu skills swojego harnessu:

```text
Claude Code        ~/.claude/skills/lodestar-ui/            (or .claude/skills/)
Codex              ~/.agents/skills/lodestar-ui/            (or .agents/skills/)
OpenCode           ~/.config/opencode/skills/lodestar-ui/   (or .opencode/skills/)
Antigravity        ~/.gemini/config/skills/lodestar-ui/     (or .agents/skills/)
DeepSeek Harness   ~/.dsh/skills/lodestar-ui/               (or .dsh/skills/)
Hermes Agent       ~/.hermes/skills/lodestar-ui/            (or .agents/skills/)
Universal          ~/.agents/skills/lodestar-ui/
```

### Opcja 6 — CLI instalatora ze sklonowanego repozytorium (Node.js 18+)

CLI w `bin/lodestar-ui.mjs` nie ma żadnych zależności. Sklonuj repozytorium i uruchom je bezpośrednio:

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

> **Uwaga:** pakiet npm `lodestar-ui` jest przygotowany w tym repozytorium, ale nie jest jeszcze opublikowany w publicznym rejestrze npm — do tego czasu korzystaj z opcji powyżej opartych na GitHubie.

</details>

<details>
<summary><b>Macierz obsługi harnessów (Claude Code, Codex, OpenCode, Cursor, Gemini CLI, Copilot i 70+ innych)</b></summary>

W poniższej tabeli `--harness <id>` to flaga dla obu instalatorów jednolinijkowych, a `-a <id>` to skrócona forma polecenia `npx skills add ItsVilax/lodestar-ui -g -a <id> -y`. Identyfikatory harnessów: `claude-code`, `codex`, `opencode`, `antigravity`, `dsh`, `hermes`, `agents`.

| Harness | Instalacja przez | Lokalizacja globalna | Uwagi |
|---|---|---|---|
| **Claude Code** | `--harness claude-code` · `-a claude-code` · lub wtyczka | `~/.claude/skills/lodestar-ui` | Wtyczka → `/lodestar-ui:lodestar-ui`; skill → `/lodestar-ui` |
| **OpenAI Codex** | `--harness codex` · `-a codex` | `~/.agents/skills/lodestar-ui` | Wczytuje się ze wspólnego dla narzędzi katalogu `.agents/skills` |
| **OpenCode** | `--harness opencode` · zdalny katalog · `-a opencode` | `~/.config/opencode/skills/lodestar-ui` (natywnie) / `~/.agents/skills/lodestar-ui` | Wywoływany automatycznie; wspomnij `lodestar-ui` |
| **Google Antigravity** | `--harness antigravity` · `-a antigravity` | `~/.gemini/config/skills/lodestar-ui` | Zakres projektu: `.agents/skills/lodestar-ui`; wywołaj `/lodestar-ui` |
| **DeepSeek Harness (DSH)** | `--harness dsh` · `-a deepseek-harness` | `~/.dsh/skills/lodestar-ui` | Projekt: `.dsh/skills/lodestar-ui`; DSH czyta też `.agents/skills` |
| **Hermes Agent** | `--harness hermes` · `-a hermes-agent` | `~/.hermes/skills/lodestar-ui` | Wywołaj `/lodestar-ui` lub przejrzyj `/skills` |
| **Cursor** | `npx skills add ItsVilax/lodestar-ui -g -a cursor -y` | `~/.agents/skills/lodestar-ui` | Przez otwarte CLI `skills` |
| **Gemini CLI** | `npx skills add ItsVilax/lodestar-ui -g -a gemini-cli -y` | `~/.agents/skills/lodestar-ui` | Przez otwarte CLI `skills` |
| **GitHub Copilot** | `npx skills add ItsVilax/lodestar-ui -g -a github-copilot -y` | `~/.agents/skills/lodestar-ui` | Przez otwarte CLI `skills` |
| **Cline, Windsurf, Zed, Amp, Roo Code, Kiro, Warp, Qwen Code, …** | `npx skills add ItsVilax/lodestar-ui -g -a <agent> -y` | zależnie od agenta | Pełne identyfikatory agentów: [dokumentacja skills](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) |
| **Wszystko inne** | `npx skills add ItsVilax/lodestar-ui -g --agent '*' -y` | zależnie od agenta | Instaluje we wszystkich 78 obsługiwanych agentach |

Aktualizacja / usuwanie: aby zaktualizować, uruchom ponownie dowolny instalator. Usuń przez `node bin/lodestar-ui.mjs remove --harness <id>` z klona repozytorium, `npx skills remove lodestar-ui -g -a <id>` lub skasuj folder `<skills-dir>/lodestar-ui`.

</details>

---

<a id="inside"></a>

## Co jest w środku

Główny plik [`SKILL.md`](skills/lodestar-ui/SKILL.md) pozostaje zwarty (poniżej 24 KB), żeby szybko się wczytywał: model działania, kolejność priorytetów, uniwersalne prawa projektowania, międzyplatformowa ściągawka, playbooki, skróty decyzyjne, czerwone flagi i konwencje dostarczanych materiałów. Pogłębione omówienia wczytują się na żądanie z `references/`:

| Obszar | Pliki | Co obejmuje |
|---|---:|---|
| **Platformy i systemy** | 5 | Apple HIG (Liquid Glass, iPhone Duo, Generative AI), Material 3 / M3 Expressive / Android, Fluent 2 / Windows 11, Web oraz inne platformy (HarmonyOS, One UI, KDE, GNOME, gry, XR, TV, urządzenia noszone, głos). |
| **Podstawy i rzemiosło** | 8 | dostępność WCAG 2.2, projektowanie wizualne, marka i kierunek artystyczny, typografia, kolor i tematy, ikonografia i obrazy, ruch i stany, inżynieria projektowa. |
| **Wzorce i komponenty** | 4 | wzorce interakcji, archetypy stron, wzorce dla zaawansowanych użytkowników, złożone komponenty. |
| **Treści, marketing i dokumentacja** | 4 | UX writing, strony publiczne/marketingowe, dokumentacja developerska i UX DevTools, odkrywanie produktów w e-commerce. |
| **AI, agenci i rzemiosło produkcyjne** | 5 | UX AI, projektowanie agentowe i dla agentów (MCP/A2A/ACP/AP2/NLWeb), weryfikacja i ewaluacja AI, rzemiosło produkcyjne i anti-slop, playbook generowania. |
| **Przewodniki domenowe** | 8 | offline i odporność, dashboardy gęste od danych, commerce i subskrypcje, tożsamość/bezpieczeństwo/zaufanie, powiadomienia i komunikacja, globalne i18n/input, haptyka/dźwięk/głos, XR/auto/urządzenia składane. |
| **Badania, systemy i listy kontrolne** | 4 | metody badań, krytyka i redesign, systemy projektowe i tokeny, listy kontrolne oraz szablony specyfikacji/przekazywania. |
| **Źródła i pochodzenie** | 2 | kanoniczne linki, źródła badań, mapa pochodzenia (źródła zewnętrzne vs. treści autorskie) i co zmieniło się w latach 2025–2026. |

<details>
<summary><b>Przeglądaj wszystkie 40 plików referencyjnych</b></summary>

**Platformy i systemy**
- [`apple-hig.md`](skills/lodestar-ui/references/apple-hig.md) — zasady Apple HIG, podstawy, wzorce, komponenty, sposoby wprowadzania danych, reguły dla poszczególnych platform, Liquid Glass, iPhone Duo, Generative AI.
- [`material-android.md`](skills/lodestar-ui/references/material-android.md) — Material 3, M3 Expressive, podstawy koloru, typografii, kształtu, ruchu i układu, komponenty, Android, Wear OS, TV, XR, Auto.
- [`microsoft-fluent.md`](skills/lodestar-ui/references/microsoft-fluent.md) — Fluent 2, zasady Windows 11, tokeny, Mica/Acrylic, WinUI/Fluent React, dostępność i wytyczne pisania Microsoftu.
- [`other-platforms.md`](skills/lodestar-ui/references/other-platforms.md) — HarmonyOS, One UI, KDE, GNOME, gry, heurystyki XR, TV, urządzenia noszone, motoryzacja, głos.
- [`web.md`](skills/lodestar-ui/references/web.md) — semantyczny HTML, ARIA, focus i klawiatura, formularze, responsywność, ruch, Core Web Vitals, i18n, PWA, tokeny.

**Podstawy i rzemiosło**
- [`accessibility.md`](skills/lodestar-ui/references/accessibility.md) — WCAG 2.2 (w tym nowe kryteria), semantyka/ARIA, reguły domenowe, funkcje platform, kontekst prawny, testowanie.
- [`visual-design.md`](skills/lodestar-ui/references/visual-design.md) — hierarchia, odstępy/siatka, typografia, kolor, ikony/obrazy, ruch, wysokość/kształt, tryb ciemny, wizualizacja danych, tokeny DTCG, zasady rzemiosła NN/g/Carbon/Polaris, przegląd obrazów generowanych przez AI.
- [`brand-and-art-direction.md`](skills/lodestar-ui/references/brand-and-art-direction.md) — system marki, logo/znaki, wyróżniające zasoby, kierunek artystyczny, marka w produkcie, ludzkie/rękodzielnicze sygnały zaufania, lista kontrolna anti-slop dla marki.
- [`typography-craft.md`](skills/lodestar-ui/references/typography-craft.md) — role i tokeny typograficzne, dobór krojów/czytelność, długość wiersza/interlinia/odstępy między literami, fonty zmienne/OpenType, mikrotipografia, wczytywanie i wydajność fontów, obsługa pism/dostępność.
- [`color-and-theming.md`](skills/lodestar-ui/references/color-and-theming.md) — palety tonalne (HCT/OKLCH), role semantyczne/warstwy stanów, motywy ciemne/HC/dynamiczne, kontrast na wyrenderowanych pikselach, szeroka gama/alfa, palety do wizualizacji danych, QA motywów.
- [`iconography-and-imagery.md`](skills/lodestar-ui/references/iconography-and-imagery.md) — systemy ikon/siatka/kontur/testy użyteczności, systemy stylu ilustracji, fotografia/kierunek artystyczny, dostarczanie obrazów, proces przeglądu obrazów AI, zarządzanie zasobami.
- [`motion-and-states.md`](skills/lodestar-ui/references/motion-and-states.md) — zasady ruchu/timing, wzorce przejść (container/shared-axis/fade/connected/View Transitions), mikrointerakcje, ładowanie→treść, systemy przycisków/stanów, ograniczony ruch.
- [`design-engineering.md`](skills/lodestar-ui/references/design-engineering.md) — układ CSS/container queries/właściwości logiczne/pozycjonowanie kotwiczące/`@starting-style`/View Transitions, LCP/INP/CLS, fonty/obrazy, focus i przewijanie w SPA, parytet z natywnymi rozwiązaniami, weryfikacja w CI.

**Wzorce i komponenty**
- [`interaction-patterns.md`](skills/lodestar-ui/references/interaction-patterns.md) — nawigacja/IA, onboarding, formularze, ładowanie, błędy/stany puste, modalność, akcje/menu, listy/tabele, wyszukiwanie, ustawienia, uwierzytelnianie, akcje destrukcyjne, etyka.
- [`page-archetypes.md`](skills/lodestar-ui/references/page-archetypes.md) — szablon schematu strony + archetypy aplikacji: uwierzytelnianie, onboarding, ustawienia/konto, dashboard, wyszukiwanie, lista–szczegóły, błędy, rozliczenia/zespół; układy między stronami.
- [`power-user-patterns.md`](skills/lodestar-ui/references/power-user-patterns.md) — model pracy z klawiaturą, paleta komend, skróty, menu/menu kontekstowe, edycja w miejscu, wielokrotny wybór/operacje zbiorcze, przeciąganie i upuszczanie/zmiana kolejności, panele/widok podzielony/karty, cofanie/optymistyczny interfejs.
- [`complex-components.md`](skills/lodestar-ui/references/complex-components.md) — pogłębione specyfikacje: combobox/autouzupełnianie/wielokrotny wybór, selektor daty i czasu, przesyłanie/dropzone, edytor tekstu sformatowanego, siatka danych, drzewo, suwaki/steppery, wybór koloru, kalendarz, toast/baner, tooltip/popover, samouczki.

**Treści, marketing i dokumentacja**
- [`content-ux-writing.md`](skills/lodestar-ui/references/content-ux-writing.md) — głos i ton, wzorce tekstów UI, dostępne pisanie, lokalizacja, konwencje stylu dla poszczególnych platform.
- [`marketing-and-public-pages.md`](skills/lodestar-ui/references/marketing-and-public-pages.md) — strona główna/landing page/cennik/porównanie/zaufanie/dowód społeczny/FAQ/o nas/kontakt, zasady hero i karuzeli, kontrast tekstu na obrazie, stany i QA stron publicznych.
- [`documentation-and-devtools-ux.md`](skills/lodestar-ui/references/documentation-and-devtools-ux.md) — architektura informacji dokumentacji według Diátaxis, anatomia zadań/API/changelogu, przykłady kodu/przewodniki stylu, CLI i komunikaty błędów, UX rozszerzeń VS Code/IDE, wersjonowanie/konserwacja.
- [`ecommerce-product-discovery.md`](skills/lodestar-ui/references/ecommerce-product-discovery.md) — Baymard/NN/g: strona główna/kategoria/PLP/PDP/wyszukiwanie/fasety, multimedia produktu/warianty/opisy/recenzje/dostawa/zwroty/sprzedaż krzyżowa, mobile/dostępność.

**AI, agenci i rzemiosło produkcyjne**
- [`ai-ux.md`](skills/lodestar-ui/references/ai-ux.md) — modele interakcji, anatomia czatu/copilota, UX wyników, AI agentowe, pamięć, zaufanie/bezpieczeństwo, 18 wytycznych HAX, ewaluacje, antywzorce, wskazówki na 2026.
- [`agentic-and-agent-facing.md`](skills/lodestar-ui/references/agentic-and-agent-facing.md) — UX agentowy, agenci jako użytkownicy (drzewo dostępności, wizja, API), interfejsy gotowe na agentów, MCP/A2A/ACP/AP2/NLWeb, zastrzeżenie dotyczące llms.txt, strategiczne opt-outy.
- [`verification-and-ai-evaluation.md`](skills/lodestar-ui/references/verification-and-ai-evaluation.md) — standard dowodów, macierz testów wdrożeniowych, axe/Playwright/Storybook/Accessibility Inspector, przegląd zrzutów ekranu, Design2Code/UIClip/DesignBench, badania NN/g nad projektowaniem z AI (2024–2026), rubryka oceny anti-slop, kalibracja oceniającego, protokół aktualności.
- [`production-craft.md`](skills/lodestar-ui/references/production-craft.md) — dowody przeciw slopowi (NN/g 2024–2026), pakiet kontekstu (DESIGN.md/UX), protokół generowania, poprzeczka rzemiosła wizualnego, kierunek marki, testy wizualne, czerwone flagi, produkcyjna bramka wydania.
- [`generation-playbook.md`](skills/lodestar-ui/references/generation-playbook.md) — obowiązkowa sekwencja generowania z AI, szablony (pakiet kontekstu UX, dane mockowe, kierunek, schemat strony, macierz stanów), przykłady przejścia slop→produkcja, rubryka z kotwicami, bramki zatrzymania, ewaluacja wielu przebiegów.

**Przewodniki domenowe**
- [`offline-and-resilience.md`](skills/lodestar-ui/references/offline-and-resilience.md) — zasady UX offline z web.dev, model stanów łączności, offline domyślnie vs zapisywanie do trybu offline, przejrzystość kosztów, synchronizacja między urządzeniami, UX konfliktów, lista kontrolna.
- [`data-dense-ui.md`](skills/lodestar-ui/references/data-dense-ui.md) — tabele, gęstość, zaznaczanie/operacje zbiorcze, filtry, paginacja/wirtualizacja, stany, klawiatura/technologie wspomagające, archetypy i metryki dashboardów, dobór wykresów/rzemiosło, dostępność, lista kontrolna skalowania.
- [`commerce-and-subscriptions.md`](skills/lodestar-ui/references/commerce-and-subscriptions.md) — wnioski z badań Baymard nad checkoutem, zasady checkoutu/płatności/portfeli, subskrypcje, anulowanie, podstawa FTC/BEUC/OECD w zakresie dark patterns, badania NN/g nad rezygnacją z subskrypcji.
- [`identity-security-and-trust.md`](skills/lodestar-ui/references/identity-security-and-trust.md) — UX passkeys/FIDO, NIST 800-63B-4, RFC 9700, sesje/odzyskiwanie/usuwanie, zgoda/prywatność, Safety by Design, ICO Children's Code, weryfikacja wieku Ofcom, moderacja/zgłaszanie/odwołania.
- [`notifications-and-messaging.md`](skills/lodestar-ui/references/notifications-and-messaging.md) — dobór kanału według pilności (SMS/push/e-mail/w aplikacji), anatomia treści, specyfika platform, wcześniejsze przygotowanie do prośby o zgodę, możliwość przerwania (CHI 2016), preferencje i rezygnacja z subskrypcji, rzemiosło wizualne i dostępność e-maili/newsletterów.
- [`global-and-input.md`](skills/lodestar-ui/references/global-and-input.md) — rozszerzanie tekstu, CLDR/ICU, imiona/adresy/telefony, fonty/pisma, RTL/bidi, logiczny CSS, formularze/autouzupełnianie/IME/walidacja/złożone pola, wzorce błędów GOV.UK.
- [`haptics-sound-and-voice.md`](skills/lodestar-ui/references/haptics-sound-and-voice.md) — zasady haptyki Apple/Android/Microsoft, sygnały dźwiękowe, multimodalne projektowanie głosowe/konwersacyjne, listy kontrolne prywatności/dostępności.
- [`surfaces-xr-auto-foldables.md`](skills/lodestar-ui/references/surfaces-xr-auto-foldables.md) — visionOS, Android XR (gogle vs okulary, wyświetlacze addytywne), Meta Horizon OS, CarPlay/Android Auto, urządzenia składane/układy z dwoma ekranami, listy kontrolne.

**Badania, systemy i listy kontrolne**
- [`research-methods.md`](skills/lodestar-ui/references/research-methods.md) — heurystyki, metody jakościowe/ilościowe, scenariusze testów, HEART/SUS/SEQ, testy A/B, synteza.
- [`design-critique-and-redesign.md`](skills/lodestar-ui/references/design-critique-and-redesign.md) — prowadzenie krytyki projektowej (NN/g), definiowanie „dobrego” dla niedeterministycznego AI, schemat oceń–ewaluuj–iteruj, oparte na dowodach domyślne zasady anti-slop, redesign/niechęć do zmian/HEART, specyfikacje Nathana Curtisa, DTCG 2025.10.
- [`design-systems.md`](skills/lodestar-ui/references/design-systems.md) — architektura tokenów, specyfikacje komponentów, dokumentacja, zarządzanie, nauka od systemów publicznych, systemy przyjazne AI, Google Labs DESIGN.md + kontekst UX, DTCG 2025.10.
- [`checklists.md`](skills/lodestar-ui/references/checklists.md) — uniwersalny przegląd projektu, bramka wydania WCAG, formularze, nawigacja, AI, dopasowanie do platformy, interfejsy dla agentów, offline, gęste dane, commerce, tożsamość/bezpieczeństwo, i18n/input, haptyka/głos, XR/auto, listy kontrolne weryfikacji, produkcyjna bramka anti-slop (§19), listy kontrolne marketingu/archetypów stron/rzemiosła/zaawansowanych użytkowników/inżynierii projektowej/e-commerce/dokumentacji i e-maili (§20–§25), szablony specyfikacji/przekazywania.

**Źródła i pochodzenie**
- [`sources.md`](skills/lodestar-ui/references/sources.md) — linki kanoniczne, źródła badań/protokołów, badania nad rzemiosłem wizualnym/AI, mapa dowodów i pochodzenia, co zmieniło się w latach 2025–2026, przewodnik aktualizacji.
- [`sources-extensions.md`](skills/lodestar-ui/references/sources-extensions.md) — linki źródłowe v1.3.0 (NN/g 2024–2026, Baymard 2026, dokumentacja platform i systemów projektowych, standardy webowe, dokumentacja/przewodniki stylu) + mapa pochodzenia.

</details>

W repozytorium są też: `.claude-plugin/marketplace.json` + `plugins/lodestar-ui/` (wtyczka Claude Code), `catalog/` (katalog HTTP OpenCode), `bin/lodestar-ui.mjs` (CLI instalatora), `install.sh`, `install.ps1` oraz `examples/` z surowym HTML i zrzutami ekranu użytymi powyżej.

---

<a id="dev"></a>

## Repozytorium i rozwój

<details>
<summary><b>Struktura, komendy budowania, walidacja i lista kontrolna wydania</b></summary>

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

`plugins/lodestar-ui/skills/lodestar-ui/` i `catalog/lodestar-ui/` są **generowane** z `skills/lodestar-ui/` przez `npm run build` — nigdy nie edytuj ich ręcznie.

```bash
npm run build                      # validate + sync plugin and catalog copies
npm run check                      # fail if generated copies are out of sync
npm test                           # check + CLI dry-run
claude plugin validate .           # validate Claude marketplace (if Claude Code is installed)
claude plugin validate ./plugins/lodestar-ui
npx skills add ./ --list           # verify discovery by the open skills CLI
```

Walidacja wymuszana przez `scripts/build.mjs`:

- Frontmatter Agent Skills: `name: lodestar-ui`, `description` ≤ 1024 znaki.
- Limity przenośności Antigravity: treść `SKILL.md` ≤ 24 000 bajtów; każdy plik ≤ 800 linii i ≤ 45 KiB.
- Manifesty wtyczki/marketplace'u Claude są zgodne z wersją pakietu.
- Kopie wtyczki i katalogu są bajtowo identyczne z `skills/lodestar-ui/`.

**Lista kontrolna wydania**

1. Edytuj `skills/lodestar-ui/` (źródło kanoniczne).
2. Podnieś wersję w `package.json`, `plugins/lodestar-ui/.claude-plugin/plugin.json` i `skills/lodestar-ui/SKILL.md` (`metadata.version`).
3. Uruchom `npm run build`; zaktualizuj `CHANGELOG.md`.
4. Zrób commit i wypchnij zmiany; opublikuj w npm przez `npm publish --access public`.
5. Użytkownicy aktualizują przez `npx -y lodestar-ui install` (albo `npx skills update -g`, ponowne uruchomienie instalatora jednolinijkowego lub aktualizację `/plugin` w Claude Code).

</details>

---

## Źródła, aktualność i licencja

Lodestar UI to starannie dobrana synteza publicznych wytycznych projektowych; każde źródło jest podlinkowane w [`sources.md`](skills/lodestar-ui/references/sources.md) i [`sources-extensions.md`](skills/lodestar-ui/references/sources-extensions.md) (sprawdzone w **grudniu 2026**). Nie powiela zastrzeżonej dokumentacji — zapisuje zasady, progi i reguły decyzyjne własnymi słowami, z przypisami. W sprawach specyficznych dla danego wydania skill instruuje agentów, by weryfikowali źródła na bieżąco. Rytm aktualizacji: po Apple WWDC, Google I/O, Microsoft Build oraz zmianach w W3C/WAI.

[MIT](LICENSE) © 2026 ItsVilax · Dla ludzi, którym zależy na tym, jak odbierane są interfejsy — i dla agentów, którzy pomagają je dostarczać.
