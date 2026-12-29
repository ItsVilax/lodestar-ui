<p align="center">
  <img src="assets/hero.svg" alt="Lodestar UI — इंटरफ़ेस के फ़ैसलों का मार्गदर्शक तारा। AI एजेंट्स के लिए क्रॉस-प्लेटफ़ॉर्म UX/UI डिज़ाइन नॉलेज बेस।" width="100%" />
</p>

<p align="center">
  <a href="LICENSE"><img alt="MIT लाइसेंस" src="https://img.shields.io/badge/license-MIT-1f6feb?labelColor=0d1a3a" /></a>
  <a href="https://agentskills.io"><img alt="Agent Skills के साथ संगत" src="https://img.shields.io/badge/Agent%20Skills-compatible-2ea44f?labelColor=0d1a3a" /></a>
  <img alt="40 संदर्भ फ़ाइलें" src="https://img.shields.io/badge/references-40-1f6feb?labelColor=0d1a3a" />
  <img alt="स्रोत दिसंबर 2026 में जाँचे गए" src="https://img.shields.io/badge/sources-Dec%202026-6f42c1?labelColor=0d1a3a" />
</p>

<p align="center">
  <a href="README.md">English</a> ·
  <a href="README.ru.md">Русский</a> ·
  <a href="README.be.md">Беларуская</a> ·
  <a href="README.uk.md">Українська</a> ·
  <a href="README.kk.md">Қазақша</a> ·
  <a href="README.pl.md">Polski</a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.hi.md"><b>हिन्दी</b></a>
</p>

**Lodestar UI** एक मुफ़्त, ओपन-सोर्स [Agent Skill](https://agentskills.io) है, जो AI कोडिंग एजेंट्स को एक सीनियर प्रोडक्ट डिज़ाइनर, डिज़ाइन-सिस्टम्स इंजीनियर और एक्सेसिबिलिटी स्पेशलिस्ट की समझ देती है।

कोई सर्वर चलाने की ज़रूरत नहीं, कोई API key नहीं, कोई MCP सेटअप नहीं — बस Markdown, जिसे आपका एजेंट डिज़ाइन करने से पहले पढ़ता है। एक मुख्य `SKILL.md` और साथ में **38 गहन संदर्भ और 2 स्रोत-मैप** — जो Apple HIG, Material 3 / M3 Expressive, Fluent 2, Web, WCAG 2.2, प्रोडक्शन शिल्प और anti-slop, UX राइटिंग, AI और एजेंटिक UX, रिसर्च, डिज़ाइन सिस्टम्स, और चेकआउट से लेकर ऑफ़लाइन तक के डोमेन गाइड्स को कवर करते हैं।

यह Claude Code, Codex, OpenCode, Google Antigravity, DeepSeek Harness, Hermes Agent, Cursor, Gemini CLI, GitHub Copilot और [70+ अन्य हार्नेस](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) के साथ काम करता है।

> **नतीजा:** ऐसे इंटरफ़ेस जिन्हें आपका एजेंट सही ठहरा सके — प्लेटफ़ॉर्म के लिए सही, शुरू से ही एक्सेसिबल, असली कॉपी के साथ, हर स्टेट पर सोच-विचार, और ट्रेनिंग-डेटा के औसतपन के बजाय एक सोचा-समझा लुक।

## एक लाइन में शुरुआत

```bash
# macOS / Linux
curl -fsSL https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.sh | sh

# Windows PowerShell
irm https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.ps1 | iex
```

इंस्टॉलर सीधे GitHub से नवीनतम स्किल खींचता है और उसे आपकी मशीन के हर सपोर्टेड हार्नेस (Claude Code, Codex, OpenCode, Google Antigravity, DeepSeek Harness, Hermes Agent, और साझा `~/.agents/skills` डायरेक्टरी) में कॉपी कर देता है। Node.js की ज़रूरत नहीं, और इसे दोबारा चलाने पर स्किल अपडेट हो जाती है। `skills` CLI, प्रोजेक्ट-लोकल इंस्टॉल, कोई एक हार्नेस, या Claude Code प्लगइन पसंद है? [इंस्टॉल के सभी विकल्प देखें ↓](#install)

---

## यह अलग क्यों लगता है

कई एजेंट्स ठीक-ठाक दिखने वाली स्क्रीन बना सकते हैं। Lodestar UI की बात स्क्रीन के आसपास के फ़ैसलों की है — और उन फ़ैसलों की भी, जो कोई भी CSS लिखने से पहले ही लिए जाते हैं।

- **पिक्सल से पहले कॉन्टेक्स्ट।** स्किल पहले एक छोटा कॉन्टेक्स्ट पैक बनाती है: यूज़र और टास्क, विज़ुअल दिशा, वैलिडेटेड टोकन, असली कंटेंट। इससे आउटपुट हर बार उसी आम-सी sans-serif + चमकीले एक्सेंट वाले टेम्पलेट में सिमट नहीं जाता।
- **सबूत के साथ नियम।** हर फ़ैसला अपना स्रोत बताता है — "Apple HIG › Materials", "Material 3 › Buttons", "WCAG 2.2 SC 2.4.11", NN/g रिसर्च — और खुद लिखे गए ह्यूरिस्टिक्स पर *Synthesis* का लेबल लगता है। कोई गढ़े हुए स्टैंडर्ड नहीं।
- **पूरा स्टेट स्पेस।** डिफ़ॉल्ट, hover, focus, pressed, selected, disabled, loading, empty, partial, error, offline, permission-denied, लंबा टेक्स्ट, 200% टेक्स्ट, RTL, डार्क मोड, हाई कॉन्ट्रास्ट, रिड्यूस्ड मोशन।
- **एक लूप, न कि एक-बार का मॉकअप।** बनाएँ → तय रूब्रिक के ख़िलाफ़ समीक्षा करें → ठीक करें → फिर से जाँचें। स्किल "हो गया" का मतलब चेकलिस्ट और प्रोडक्शन रिलीज़ गेट पास करना मानती है, न कि बस एक सुंदर स्क्रीनशॉट बना लेना।
- **गाइडलाइन टकराएँ तो साफ़ प्राथमिकता।** एक्सेसिबिलिटी, सेफ़्टी और कानूनी → यूज़र के लक्ष्य और सहमति → प्लेटफ़ॉर्म की परंपराएँ → प्रोडक्ट की एकरूपता → ब्रांड और सौंदर्य।
- **डिफ़ॉल्ट रूप से अप-टू-डेट।** स्रोत **दिसंबर 2026** में जाँचे गए हैं, लाइव लिंक के साथ — और एक प्रोवेनेंस मैप भी, जो दिखाता है कि क्या बाहरी रिसर्च पर आधारित है और क्या खुद लिखा गया वर्कफ़्लो गाइडेंस है।

---

<a id="examples"></a>

## इसे काम करते हुए देखें

वही प्रॉम्प्ट, वही मॉडल, नया कॉन्टेक्स्ट — और **ब्रीफ़ में डिज़ाइन की कोई शब्दावली या इशारा नहीं**। चार सबएजेंट्स को दो आम रिक्वेस्ट मिलीं: PulseBoard के लिए एक लैंडिंग पेज और Relay के लिए एक डैशबोर्ड। एक समूह ने Lodestar UI लोड किया; दूसरे समूह से कहा गया कि कोई भी स्किल इस्तेमाल न करे और न ही रिपॉज़िटरी पढ़े। बाद में HTML फ़ाइलों में कुछ भी एडिट नहीं किया गया।

फ़र्क़ को जानबूझकर वैसे ही दिखाया गया है जैसे एक आम विज़िटर उसे अनुभव करेगा: नंबर वाले कॉलआउट स्क्रीन पर ठोस चीज़ों की ओर इशारा करते हैं, और नीचे दी गई टेबलें आसान भाषा में समझाती हैं कि वे क्यों मायने रखती हैं। प्रॉम्प्ट, कच्ची फ़ाइलें, स्क्रीनशॉट और सीमाएँ [`examples/`](examples/README.md) में हैं।

### 1 · PulseBoard लैंडिंग पेज: क्या यह आपका भरोसा जीतता है?

<p align="center">
  <a href="examples/compare/pulseboard-comparison.png"><img src="examples/compare/pulseboard-comparison.png" alt="PulseBoard लैंडिंग पेज की साथ-साथ तुलना: बाईं ओर स्किल के बिना, दाईं ओर Lodestar UI के साथ। कॉलआउट 1 बाईं ओर गढ़ी हुई रेटिंग और लोगो बनाम दाईं ओर 'नमूना डेटा' लेबल को दर्शाता है; कॉलआउट 2 एक आम-सी इनसाइट बनाम ठोस एक्शन लिस्ट को दर्शाता है।" width="100%" /></a>
</p>

| # | आम विज़िटर की नज़र में क्या आता है | स्किल के बिना | Lodestar UI के साथ |
|---|---|---|---|
| **1** | **क्या मैं सबूत पर भरोसा कर सकता हूँ?** | पाँच सितारे — “380+ मालिकों की ओर से 4.9/5” — साथ में “2,400+ दुकानों, स्टूडियो और कैफ़े का भरोसा”, छह क्लाइंट लोगो और हरा **लाइव** बैज। यह सब एक काल्पनिक प्रोडक्ट के लिए गढ़ा गया है। | कोई गढ़ी हुई रेटिंग, समीक्षाएँ या क्लाइंट लोगो नहीं। डैशबोर्ड पर **नमूना डेटा** की मुहर है, और फ़ुटर बताता है कि PulseBoard काल्पनिक है और हर आँकड़ा सिर्फ़ उदाहरण है। |
| **2** | **क्या प्रीव्यू असली फ़ायदा दिखाता है?** | दिखने में अच्छा रेवेन्यू चार्ट और एक आम-सी एक-लाइन टिप: “दोबारा ऑर्डर 22% बढ़े हैं”। | एक पूरा “सोमवार ब्रीफ़”, जो बताता है क्या बदला और क्यों, फिर ठोस अगले कदम देता है — “बुधवार तक ओट मिल्क दोबारा मँगाएँ”, “शनिवार के विज्ञापन बजट का $60 कहीं और लगाएँ” — और इसमें $340 दाँव पर हैं। |
| | **क्या प्राइसिंग साफ़ है?** | मासिक/वार्षिक स्विच के पीछे तीन प्लान; रिन्यूअल और डेटा-ओनरशिप की जानकारी नीचे बिखरी पड़ी है। | दोनों कीमतें साथ-साथ (जैसे $29/mo या सालाना बिलिंग पर $24/mo), हर बिज़नेस के लिए टैक्स से पहले USD में, 14-दिन का ट्रायल, कैंसिलेशन और एक्सपोर्ट की शर्तें आसान शब्दों में। |

फ़ुल-साइज़: [स्किल के बिना](examples/pulseboard/without-skill.png) · [Lodestar UI के साथ](examples/pulseboard/with-skill.png) · पूरे पेज: [बिना स्किल](examples/pulseboard/without-skill-full.jpg) / [स्किल के साथ](examples/pulseboard/with-skill-full.jpg) · सोर्स HTML [`examples/pulseboard/`](examples/pulseboard/) में।

### 2 · Relay सपोर्ट डैशबोर्ड: आँकड़ों की दीवार या कुछ करने की जगह?

<p align="center">
  <a href="examples/compare/relay-comparison.png"><img src="examples/compare/relay-comparison.png" alt="Relay सपोर्ट डैशबोर्ड की साथ-साथ तुलना: बाईं ओर स्किल के बिना, दाईं ओर Lodestar UI के साथ। कॉलआउट 1 एक आम-से ग्रीटिंग बनाम साफ़ '7 टिकटों पर ध्यान चाहिए' हेडर को दर्शाता है; कॉलआउट 2 खाली KPI कार्ड्स बनाम टार्गेट और सैंपल साइज़ वाले मेट्रिक्स को दर्शाता है; कॉलआउट 3 बिना लेबल वाले डेमो डेटा बनाम दिखने वाले 'नमूना डेटा' और 'डेमो वर्कस्पेस' लेबल को दर्शाता है।" width="100%" /></a>
</p>

| # | आम विज़िटर की नज़र में क्या आता है | स्किल के बिना | Lodestar UI के साथ |
|---|---|---|---|
| **1** | **सबसे पहले मुझे क्या करना चाहिए?** | “गुड मॉर्निंग, माया” और चार बड़े आम-से आँकड़े; असली कतार उनके नीचे शुरू होती है। | हेडर साफ़ बता देता है: **“अभी 7 टिकटों पर ध्यान चाहिए।”** स्क्रीन पर मुख्य चीज़ टिकट कतार है, और सबसे ऊपर समय-सीमा टूट चुके और अर्जेंट टिकट हैं। |
| **2** | **क्या इन आँकड़ों का कोई मतलब है?** | “128 खुले टिकट”, “2m 14s”, “94.2%”, “91.2%” हरे/लाल तीरों के साथ — लेकिन कोई टार्गेट नहीं, कोई सैंपल साइज़ नहीं, और ज़्यादातर के लिए “किसके मुकाबले?” का जवाब भी नहीं। | हर मेट्रिक के साथ एक टार्गेट, एक अवधि और एक सैंपल है: “2m 34s · टार्गेट ≤ 4m · आज 168 जवाब”; “92% · टार्गेट ≥ 90% · 376 में से 214 जवाब”; “94.6% · टार्गेट ≥ 95% · 168 में से 159 समय पर”। |
| **3** | **क्या यह असली डेटा है?** | नामित वर्कस्पेस, टीम और एजेंट्स को लाइव ऑपरेशन के रूप में पेश किया गया है; कहीं नहीं बताया गया कि डेटा डेमो है। | शीर्षक के ठीक पास **नमूना डेटा** लिखा है, और साइडबार कहता है “डेमो वर्कस्पेस — सिर्फ़ नमूना डेटा, कोई लाइव कस्टमर रिकॉर्ड नहीं।” |

दोनों डैशबोर्ड 1440×1000 पर एक ही स्क्रीन में समा जाते हैं। बिना कहे, स्किल वाले समूह ने काम करने वाला डार्क थीम और हाई-कॉन्ट्रास्ट सपोर्ट भी जोड़ा: [बोनस डार्क-मोड तुलना देखें](examples/compare/relay-dark-comparison.png)।

**ईमानदार निष्कर्ष:** बेसलाइन कोई कमज़ोर मुकाबला नहीं है — वह एक सक्षम, आकर्षक पेज है। स्किल इस बात को बदलती है कि पेज *क्या करता है*: वह गढ़े हुए सबूतों की जगह ईमानदार नमूना डेटा रखती है, आँकड़ों को टार्गेट और संदर्भ के साथ फ़ैसलों में बदलती है, और अपना काम खुद जाँचती है (PulseBoard के लिए: 1440px और 390px पर axe-core 0 उल्लंघन, 320px तक कोई हॉरिज़ॉन्टल ओवरफ़्लो नहीं, फ़ॉर्म के वैलिडेशन/लोडिंग/सफलता स्टेट्स जाँचे गए)। हर समूह के लिए एक रन एक प्रदर्शन है, कोई बेंचमार्क नहीं; प्रॉम्प्ट, एजेंट रिपोर्ट और सीमाएँ [`examples/README.md`](examples/README.md) में पढ़ें।

---

<a id="usage"></a>

## आप क्या माँग सकते हैं

इंस्टॉल होने के बाद, जब भी कोई टास्क UI या UX से जुड़ा हो, स्किल अपने आप चालू हो जाती है। आप इसे सीधे भी बुला सकते हैं:

- **OpenCode** — `@lodestar-ui` का ज़िक्र करें या सीधे कोई डिज़ाइन सवाल पूछें; `skill` टूल इसे लोड कर लेता है।
- **Claude Code** — `/lodestar-ui` (स्किल इंस्टॉल) या `/lodestar-ui:lodestar-ui` (प्लगइन)।
- **Antigravity / Hermes Agent** — `/lodestar-ui`।
- **Codex / DeepSeek Harness / अन्य** — बस आम भाषा में पूछें।

| अपने एजेंट से पूछें | आपको क्या मिलता है |
|---|---|
| iOS के लिए Apple Pay, सेव किए गए कार्ड और पता फ़ॉर्म वाली चेकआउट स्क्रीन डिज़ाइन करो। | एक स्क्रीन स्पेक: लेआउट, स्टेट्स, टोकन, VoiceOver लेबल, और हर चुनाव के पीछे की प्लेटफ़ॉर्म वजह। |
| इस डैशबोर्ड को UX समस्याओं और WCAG 2.2 AA उल्लंघनों के लिए रिव्यू करो। | गंभीरता के क्रम में रिव्यू (Blocker / High / Medium / Low), नियमों के हवाले और ठोस सुधारों के साथ। |
| "Team members" पेज के लिए empty, loading, error और permission-denied स्टेट्स लिखो। | हर स्टेट के लिए असली कॉपी और लेआउट — "Something went wrong" जैसे प्लेसहोल्डर नहीं। |
| Android के लिए FilterChip का कंपोनेंट स्पेक दो: वेरिएंट, स्टेट्स, कीबोर्ड, TalkBack, टोकन। | एनाटॉमी, सभी स्टेट्स, इंटरैक्शन, एक्सेसिबिलिटी सिमैंटिक्स, मोशन और टोकन रेफ़रेंस। |
| इस माइक्रोकॉपी का ऑडिट करो और एरर और बटन दोबारा लिखो। | एक कॉन्टेक्स्ट / मौजूदा कॉपी / नई कॉपी टेबल, वजह और कैरेक्टर काउंट के साथ। |
| ऐसे AI एजेंट के लिए अप्रूवल फ़्लो डिज़ाइन करो जो ईमेल भेज सकता है और फ़ाइलें एडिट कर सकता है। | एजेंटिक UX — कन्फ़र्मेशन, undo/cancel, ऑडिट ट्रेल और इंसान तक एस्केलेशन के साथ। |
| हमारे `DESIGN.md` टोकन इस्तेमाल करते हुए प्रोडक्शन-ग्रेड एनालिटिक्स डैशबोर्ड डिज़ाइन करो, जिसमें आम AI-डैशबोर्ड वाला लुक न हो। | फ़ैसलों को प्राथमिकता देने वाला डैशबोर्ड प्लान, चार्ट के चुनाव, डेंसिटी नियम, स्टेट्स और anti-slop समीक्षा। |
| असली सबूत और पारदर्शी प्राइसिंग पर टिकी एक SaaS लैंडिंग पेज और प्राइसिंग पेज डिज़ाइन करो। | पेज स्ट्रक्चर, हीरो/CTA नियम, तुलना टेबल, प्राइसिंग डिस्क्लोज़र, FAQ और पब्लिक-पेज QA। |
| ई-कॉमर्स डिस्कवरी के सबूतों के आधार पर इस प्रोडक्ट डिटेल पेज को फिर से डिज़ाइन करो। | PDP/कैटेगरी रिव्यू — सर्च, फ़ैसेट, वेरिएंट, रिव्यू, शिपिंग और मोबाइल बर्ताव को कवर करते हुए। |
| हमारी API के लिए डेवलपर डॉक्स और CLI एरर आउटपुट लिखो। | Diátaxis आधारित IA, टास्क/API रेफ़रेंस स्ट्रक्चर, एक्सेसिबल कोड ब्लॉक और मददगार एरर कॉपी। |

---

<a id="install"></a>

## इंस्टॉल और अपडेट

### विकल्प 1 — वन-लाइन इंस्टॉलर (अनुशंसित · Node.js की ज़रूरत नहीं)

```bash
# macOS / Linux
curl -fsSL https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.sh | sh

# Windows PowerShell
irm https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.ps1 | iex
```

इंस्टॉलर GitHub से नवीनतम Lodestar UI फ़ेच करते हैं और स्किल को हर सपोर्टेड हार्नेस में कॉपी करते हैं: Claude Code, Codex, OpenCode, Google Antigravity, DeepSeek Harness (DSH), Hermes Agent, और सार्वभौमिक `.agents/skills` डायरेक्टरी। अपडेट के लिए इसे कभी भी दोबारा चलाएँ; पिछली कॉपियाँ साफ़-सुथरे ढंग से बदल दी जाती हैं।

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

| कहाँ जाता है | पाथ |
|---|---|
| Claude Code | `~/.claude/skills/lodestar-ui` |
| Codex + universal `.agents` | `~/.agents/skills/lodestar-ui` |
| OpenCode | `~/.config/opencode/skills/lodestar-ui` |
| Google Antigravity | `~/.gemini/config/skills/lodestar-ui` |
| DeepSeek Harness (DSH) | `~/.dsh/skills/lodestar-ui` |
| Hermes Agent | `~/.hermes/skills/lodestar-ui` |

<details>
<summary><b>इंस्टॉल के और तरीके: skills CLI, Claude Code प्लगइन, OpenCode कैटलॉग, मैन्युअल कॉपी, या सोर्स से CLI</b></summary>

### विकल्प 2 — Universal Agent Skills CLI (78+ हार्नेस)

Claude Code, Codex, OpenCode, Antigravity, Hermes Agent, Cursor, Gemini CLI, GitHub Copilot, Cline, Windsurf, Zed, Roo Code, Amp, Kiro, Warp, Qwen Code और [70+ अन्य](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) के साथ काम करता है। Node.js 22.20+ चाहिए।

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

- Windows टिप: अगर सिमलिंक उपलब्ध नहीं हैं तो `--copy` जोड़ें (`npx skills add ItsVilax/lodestar-ui -g -a claude-code --copy -y`)।
- अपडेट: `npx skills update -g`। हटाएँ: `npx skills remove lodestar-ui -g -a claude-code`।

### विकल्प 3 — Claude Code का नेटिव प्लगइन मार्केटप्लेस

```bash
claude plugin install lodestar-ui --marketplace ItsVilax/lodestar-ui
```

या Claude Code के अंदर:

```text
/plugin marketplace add ItsVilax/lodestar-ui
/plugin install lodestar-ui@lodestar
```

प्लगइन नेमस्पेस्ड है, इसलिए इसे `/lodestar-ui:lodestar-ui` से बुलाएँ। अगर आपको सादा `/lodestar-ui` कमांड पसंद है, तो विकल्प 1 या 2 इस्तेमाल करें।

### विकल्प 4 — OpenCode रिमोट कैटलॉग (`opencode.jsonc` से ऑटो-सिंक)

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "skills": [
    "https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/catalog/"
  ]
}
```

OpenCode `catalog/index.json` फिर `catalog/lodestar-ui/*` (सभी 41 फ़ाइलें) फ़ेच करता है। एंट्री में एक `version` होता है; उसे बढ़ाने पर कैश की गई कॉपियाँ रिफ़्रेश हो जाती हैं।

### विकल्प 5 — मैन्युअल कॉपी

`skills/lodestar-ui/` को अपने हार्नेस की skills डायरेक्टरी में कॉपी करें:

```text
Claude Code        ~/.claude/skills/lodestar-ui/            (or .claude/skills/)
Codex              ~/.agents/skills/lodestar-ui/            (or .agents/skills/)
OpenCode           ~/.config/opencode/skills/lodestar-ui/   (or .opencode/skills/)
Antigravity        ~/.gemini/config/skills/lodestar-ui/     (or .agents/skills/)
DeepSeek Harness   ~/.dsh/skills/lodestar-ui/               (or .dsh/skills/)
Hermes Agent       ~/.hermes/skills/lodestar-ui/            (or .agents/skills/)
Universal          ~/.agents/skills/lodestar-ui/
```

### विकल्प 6 — क्लोन से इंस्टॉलर CLI (Node.js 18+)

`bin/lodestar-ui.mjs` में मौजूद CLI में कोई डिपेंडेंसी नहीं है। रिपॉज़िटरी क्लोन करें और इसे सीधे चलाएँ:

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

> **नोट:** `lodestar-ui` npm पैकेज इस रिपॉज़िटरी में तैयार है, लेकिन अभी सार्वजनिक npm रजिस्ट्री पर पब्लिश नहीं हुआ है — जब तक पब्लिश न हो, ऊपर दिए GitHub-आधारित विकल्प इस्तेमाल करें।

</details>

<details>
<summary><b>हार्नेस सपोर्ट मैट्रिक्स (Claude Code, Codex, OpenCode, Cursor, Gemini CLI, Copilot और 70+ अन्य)</b></summary>

नीचे दी गई टेबल में `--harness <id>` दोनों वन-लाइन इंस्टॉलर का फ़्लैग है, और `-a <id>` `npx skills add ItsVilax/lodestar-ui -g -a <id> -y` का शॉर्ट रूप है। हार्नेस IDs: `claude-code`, `codex`, `opencode`, `antigravity`, `dsh`, `hermes`, `agents`।

| हार्नेस | इंस्टॉल करें | ग्लोबल लोकेशन | नोट्स |
|---|---|---|---|
| **Claude Code** | `--harness claude-code` · `-a claude-code` · या प्लगइन | `~/.claude/skills/lodestar-ui` | प्लगइन → `/lodestar-ui:lodestar-ui`; स्किल → `/lodestar-ui` |
| **OpenAI Codex** | `--harness codex` · `-a codex` | `~/.agents/skills/lodestar-ui` | क्रॉस-टूल `.agents/skills` से लोड होता है |
| **OpenCode** | `--harness opencode` · रिमोट कैटलॉग · `-a opencode` | `~/.config/opencode/skills/lodestar-ui` (नेटिव) / `~/.agents/skills/lodestar-ui` | अपने आप चालू; `lodestar-ui` का ज़िक्र करें |
| **Google Antigravity** | `--harness antigravity` · `-a antigravity` | `~/.gemini/config/skills/lodestar-ui` | वर्कस्पेस स्कोप: `.agents/skills/lodestar-ui`; `/lodestar-ui` से बुलाएँ |
| **DeepSeek Harness (DSH)** | `--harness dsh` · `-a deepseek-harness` | `~/.dsh/skills/lodestar-ui` | प्रोजेक्ट: `.dsh/skills/lodestar-ui`; DSH `.agents/skills` भी पढ़ता है |
| **Hermes Agent** | `--harness hermes` · `-a hermes-agent` | `~/.hermes/skills/lodestar-ui` | `/lodestar-ui` से बुलाएँ या `/skills` ब्राउज़ करें |
| **Cursor** | `npx skills add ItsVilax/lodestar-ui -g -a cursor -y` | `~/.agents/skills/lodestar-ui` | ओपन `skills` CLI के ज़रिए |
| **Gemini CLI** | `npx skills add ItsVilax/lodestar-ui -g -a gemini-cli -y` | `~/.agents/skills/lodestar-ui` | ओपन `skills` CLI के ज़रिए |
| **GitHub Copilot** | `npx skills add ItsVilax/lodestar-ui -g -a github-copilot -y` | `~/.agents/skills/lodestar-ui` | ओपन `skills` CLI के ज़रिए |
| **Cline, Windsurf, Zed, Amp, Roo Code, Kiro, Warp, Qwen Code, …** | `npx skills add ItsVilax/lodestar-ui -g -a <agent> -y` | हर एजेंट के हिसाब से | पूरी एजेंट IDs: [skills डॉक्स](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) |
| **बाकी सब** | `npx skills add ItsVilax/lodestar-ui -g --agent '*' -y` | हर एजेंट के हिसाब से | सभी 78 सपोर्टेड एजेंट्स में इंस्टॉल करता है |

अपडेट / हटाना: अपडेट के लिए कोई भी इंस्टॉलर दोबारा चलाएँ। हटाने के लिए क्लोन से `node bin/lodestar-ui.mjs remove --harness <id>`, या `npx skills remove lodestar-ui -g -a <id>`, या `<skills-dir>/lodestar-ui` फ़ोल्डर डिलीट करें।

</details>

---

<a id="inside"></a>

## अंदर क्या है

मुख्य [`SKILL.md`](skills/lodestar-ui/SKILL.md) छोटा (24 KB से कम) रहता है ताकि जल्दी लोड हो: ऑपरेटिंग मॉडल, प्राथमिकता क्रम, सार्वभौमिक डिज़ाइन नियम, क्रॉस-प्लेटफ़ॉर्म क्विक रेफ़रेंस, प्लेबुक, निर्णय के शॉर्टकट, रेड फ़्लैग और डिलीवरेबल से जुड़ी परंपराएँ। गहन जानकारी `references/` से ज़रूरत पर लोड होती है:

| क्षेत्र | फ़ाइलें | इसमें क्या है |
|---|---:|---|
| **प्लेटफ़ॉर्म और सिस्टम्स** | 5 | Apple HIG (Liquid Glass, iPhone Duo, Generative AI), Material 3 / M3 Expressive / Android, Fluent 2 / Windows 11, Web, और अन्य प्लेटफ़ॉर्म (HarmonyOS, One UI, KDE, GNOME, गेम्स, XR, TV, वियरेबल्स, वॉइस)। |
| **बुनियादें और शिल्प** | 8 | WCAG 2.2 एक्सेसिबिलिटी, विज़ुअल डिज़ाइन, ब्रांड और आर्ट डायरेक्शन, टाइपोग्राफ़ी, रंग और थीमिंग, आइकनोग्राफ़ी और इमेजरी, मोशन और स्टेट्स, डिज़ाइन इंजीनियरिंग। |
| **पैटर्न और कंपोनेंट्स** | 4 | इंटरैक्शन पैटर्न, पेज आर्किटाइप, पावर-यूज़र पैटर्न, जटिल कंपोनेंट्स। |
| **कंटेंट, मार्केटिंग और डॉक्स** | 4 | UX राइटिंग, पब्लिक/मार्केटिंग पेज, डेवलपर डॉक्स और DevTools UX, ई-कॉमर्स प्रोडक्ट डिस्कवरी। |
| **AI, एजेंट्स और प्रोडक्शन शिल्प** | 5 | AI UX, एजेंटिक और एजेंट-फ़ेसिंग डिज़ाइन (MCP/A2A/ACP/AP2/NLWeb), वेरिफ़िकेशन और AI मूल्यांकन, प्रोडक्शन शिल्प और anti-slop, जनरेशन प्लेबुक। |
| **डोमेन गाइड्स** | 8 | ऑफ़लाइन और रेज़िलिएंस, डेटा-सघन डैशबोर्ड, कॉमर्स और सब्सक्रिप्शन, पहचान/सुरक्षा/भरोसा, नोटिफ़िकेशन और मैसेजिंग, ग्लोबल i18n/इनपुट, हैप्टिक्स/साउंड/वॉइस, XR/ऑटो/फ़ोल्डेबल्स। |
| **रिसर्च, सिस्टम्स और चेकलिस्ट** | 4 | रिसर्च मेथड्स, समीक्षा और रीडिज़ाइन, डिज़ाइन सिस्टम्स और टोकन, चेकलिस्ट और स्पेक/हैंडऑफ़ टेम्पलेट्स। |
| **स्रोत और प्रोवेनेंस** | 2 | कैननिकल लिंक, रिसर्च स्रोत, प्रोवेनेंस मैप (बाहरी स्रोत बनाम खुद लिखा), और 2025–2026 में क्या बदला। |

<details>
<summary><b>सभी 40 संदर्भ फ़ाइलें देखें</b></summary>

**प्लेटफ़ॉर्म और सिस्टम्स**
- [`apple-hig.md`](skills/lodestar-ui/references/apple-hig.md) — Apple HIG के सिद्धांत, बुनियादें, पैटर्न, कंपोनेंट्स, इनपुट, हर प्लेटफ़ॉर्म के नियम, Liquid Glass, iPhone Duo, Generative AI।
- [`material-android.md`](skills/lodestar-ui/references/material-android.md) — Material 3, M3 Expressive, रंग/टाइप/शेप/मोशन/लेआउट की बुनियादें, कंपोनेंट्स, Android, Wear OS, TV, XR, Auto।
- [`microsoft-fluent.md`](skills/lodestar-ui/references/microsoft-fluent.md) — Fluent 2, Windows 11 के सिद्धांत, टोकन, Mica/Acrylic, WinUI/Fluent React, Microsoft की एक्सेसिबिलिटी और राइटिंग।
- [`other-platforms.md`](skills/lodestar-ui/references/other-platforms.md) — HarmonyOS, One UI, KDE, GNOME, गेम्स, XR ह्यूरिस्टिक्स, TV, वियरेबल्स, ऑटोमोटिव, वॉइस।
- [`web.md`](skills/lodestar-ui/references/web.md) — सिमैंटिक HTML, ARIA, फ़ोकस/कीबोर्ड, फ़ॉर्म, रिस्पॉन्सिव, मोशन, Core Web Vitals, i18n, PWA, टोकन।

**बुनियादें और शिल्प**
- [`accessibility.md`](skills/lodestar-ui/references/accessibility.md) — WCAG 2.2 (नए मानदंडों सहित), सिमैंटिक्स/ARIA, डोमेन नियम, प्लेटफ़ॉर्म फ़ीचर, कानूनी संदर्भ, टेस्टिंग।
- [`visual-design.md`](skills/lodestar-ui/references/visual-design.md) — हायरार्की, स्पेसिंग/ग्रिड, टाइपोग्राफ़ी, रंग, आइकन/इमेजरी, मोशन, एलिवेशन/शेप, डार्क मोड, डेटा विज़, DTCG टोकन, NN/g/Carbon/Polaris के शिल्प नियम, AI-इमेज रिव्यू।
- [`brand-and-art-direction.md`](skills/lodestar-ui/references/brand-and-art-direction.md) — ब्रांड सिस्टम, लोगो/मार्क्स, ख़ास पहचान वाले एसेट्स, आर्ट डायरेक्शन, प्रोडक्ट में ब्रांड, भरोसे के इंसानी/हाथ से बने संकेत, ब्रांड anti-slop चेकलिस्ट।
- [`typography-craft.md`](skills/lodestar-ui/references/typography-craft.md) — टाइप रोल/टोकन, टाइपफ़ेस का चुनाव/पठनीयता, मेज़र/लीडिंग/ट्रैकिंग, वेरिएबल फ़ॉन्ट/OpenType, माइक्रो-टाइपोग्राफ़ी, फ़ॉन्ट लोडिंग/परफ़ॉर्मेंस, लिपि कवरेज/एक्सेसिबिलिटी।
- [`color-and-theming.md`](skills/lodestar-ui/references/color-and-theming.md) — टोनल पैलेट (HCT/OKLCH), सिमैंटिक रोल/स्टेट लेयर, डार्क/HC/डायनैमिक थीम, रेंडर हुए पिक्सल पर कॉन्ट्रास्ट, वाइड गैमट/अल्फ़ा, डेटा-विज़ पैलेट, थीमिंग QA।
- [`iconography-and-imagery.md`](skills/lodestar-ui/references/iconography-and-imagery.md) — आइकन सिस्टम/ग्रिड/स्ट्रोक/यूज़ेबिलिटी टेस्टिंग, इलस्ट्रेशन स्टाइल सिस्टम, फ़ोटोग्राफ़ी/आर्ट डायरेक्शन, इमेज डिलीवरी, AI-इमेज रिव्यू वर्कफ़्लो, एसेट गवर्नेंस।
- [`motion-and-states.md`](skills/lodestar-ui/references/motion-and-states.md) — मोशन के सिद्धांत/टाइमिंग, ट्रांज़िशन पैटर्न (container/shared-axis/fade/connected/View Transitions), माइक्रो-इंटरैक्शन, loading→content, बटन/स्टेट सिस्टम, रिड्यूस्ड मोशन।
- [`design-engineering.md`](skills/lodestar-ui/references/design-engineering.md) — CSS लेआउट/कंटेनर क्वेरी/लॉजिकल प्रॉप्स/एंकर पोज़िशनिंग/`@starting-style`/View Transitions, LCP/INP/CLS, फ़ॉन्ट/इमेज, SPA फ़ोकस/स्क्रॉल, नेटिव के साथ बराबरी, CI वेरिफ़िकेशन।

**पैटर्न और कंपोनेंट्स**
- [`interaction-patterns.md`](skills/lodestar-ui/references/interaction-patterns.md) — नेविगेशन/IA, ऑनबोर्डिंग, फ़ॉर्म, लोडिंग, एरर/खाली स्टेट्स, मोडैलिटी, एक्शन/मेन्यू, लिस्ट/टेबल, सर्च, सेटिंग्स, ऑथ, विनाशकारी एक्शन, नैतिकता।
- [`page-archetypes.md`](skills/lodestar-ui/references/page-archetypes.md) — पेज ब्लूप्रिंट टेम्पलेट + ऐप आर्किटाइप: ऑथ, ऑनबोर्डिंग, सेटिंग्स/अकाउंट, डैशबोर्ड, सर्च, लिस्ट-डिटेल, एरर, बिलिंग/टीम; कई पेजों पर फैले लेआउट।
- [`power-user-patterns.md`](skills/lodestar-ui/references/power-user-patterns.md) — कीबोर्ड-फ़र्स्ट मॉडल, कमांड पैलेट, शॉर्टकट, मेन्यू/कॉन्टेक्स्ट मेन्यू, इनलाइन एडिटिंग, मल्टी-सेलेक्ट/बल्क, ड्रैग-ड्रॉप/रीऑर्डर, पेन/स्प्लिट व्यू/टैब, undo/ऑप्टिमिस्टिक UI।
- [`complex-components.md`](skills/lodestar-ui/references/complex-components.md) — गहन स्पेक: कॉम्बोबॉक्स/ऑटोकम्प्लीट/मल्टी-सेलेक्ट, डेट/टाइम पिकर, अपलोड/ड्रॉपज़ोन, रिच टेक्स्ट एडिटर, डेटा ग्रिड, ट्री, स्लाइडर/स्टेपर, कलर पिकर, कैलेंडर, टोस्ट/बैनर, टूलटिप/पॉपओवर, टूर।

**कंटेंट, मार्केटिंग और डॉक्स**
- [`content-ux-writing.md`](skills/lodestar-ui/references/content-ux-writing.md) — वॉइस/टोन, UI कॉपी पैटर्न, एक्सेसिबल राइटिंग, लोकलाइज़ेशन, हर प्लेटफ़ॉर्म की स्टाइल परंपराएँ।
- [`marketing-and-public-pages.md`](skills/lodestar-ui/references/marketing-and-public-pages.md) — होमपेज/लैंडिंग/प्राइसिंग/तुलना/भरोसा/सोशल प्रूफ़/FAQ/अबाउट/कॉन्टैक्ट, हीरो और कैरोसेल के नियम, इमेज पर टेक्स्ट का कॉन्ट्रास्ट, पब्लिक-पेज स्टेट्स/QA।
- [`documentation-and-devtools-ux.md`](skills/lodestar-ui/references/documentation-and-devtools-ux.md) — Diátaxis डॉक्स IA, टास्क/API/चेंजलॉग की बनावट, कोड सैंपल/स्टाइल गाइड, CLI और एरर आउटपुट, VS Code/IDE एक्सटेंशन UX, वर्ज़निंग/मेंटेनेंस।
- [`ecommerce-product-discovery.md`](skills/lodestar-ui/references/ecommerce-product-discovery.md) — Baymard/NN/g होमपेज/कैटेगरी/PLP/PDP/सर्च/फ़ैसेट, प्रोडक्ट मीडिया/वेरिएंट/विवरण/रिव्यू/शिपिंग/रিটার্ন/क्रॉस-सेल, मोबाइल/एक्सेसिबिलिटी।

**AI, एजेंट्स और प्रोडक्शन शिल्प**
- [`ai-ux.md`](skills/lodestar-ui/references/ai-ux.md) — इंटरैक्शन मॉडल, चैट/कोपायलट की बनावट, आउटपुट UX, एजेंटिक AI, मेमोरी, भरोसा/सुरक्षा, HAX 18 गाइडलाइन, evals, anti-patterns, 2026 के पॉइंटर।
- [`agentic-and-agent-facing.md`](skills/lodestar-ui/references/agentic-and-agent-facing.md) — एजेंटिक UX, एजेंट बतौर यूज़र (एक्सेसिबिलिटी ट्री, विज़न, API), एजेंट-रेडी इंटरफ़ेस, MCP/A2A/ACP/AP2/NLWeb, llms.txt की सावधानी, रणनीतिक opt-out।
- [`verification-and-ai-evaluation.md`](skills/lodestar-ui/references/verification-and-ai-evaluation.md) — सबूत का स्टैंडर्ड, इम्प्लीमेंटेशन टेस्ट मैट्रिक्स, axe/Playwright/Storybook/Accessibility Inspector, स्क्रीनशॉट रिव्यू, Design2Code/UIClip/DesignBench, NN/g के AI डिज़ाइन अध्ययन (2024–2026), anti-slop मूल्यांकन रूब्रिक, जज कैलिब्रेशन, फ़्रेशनेस प्रोटोकॉल।
- [`production-craft.md`](skills/lodestar-ui/references/production-craft.md) — Anti-slop सबूत (NN/g 2024–2026), कॉन्टेक्स्ट पैक (DESIGN.md/UX), जनरेशन प्रोटोकॉल, विज़ुअल शिल्प की कसौटी, ब्रांड दिशा, विज़ुअल टेस्टिंग, रेड फ़्लैग, प्रोडक्शन रिलीज़ गेट।
- [`generation-playbook.md`](skills/lodestar-ui/references/generation-playbook.md) — अनिवार्य AI जनरेशन क्रम, टेम्पलेट (UX कॉन्टेक्स्ट पैक, मॉक डेटा, दिशा, पेज ब्लूप्रिंट, स्टेट मैट्रिक्स), slop→production के हल किए उदाहरण, तय रूब्रिक, स्टॉप गेट, कई रन का मूल्यांकन।

**डोमेन गाइड्स**
- [`offline-and-resilience.md`](skills/lodestar-ui/references/offline-and-resilience.md) — web.dev के ऑफ़लाइन UX नियम, कनेक्टिविटी स्टेट मॉडल, डिफ़ॉल्ट रूप से ऑफ़लाइन बनाम ऑफ़लाइन के लिए सेव करना, कॉस्ट की पारदर्शिता, मल्टी-डिवाइस सिंक, कॉन्फ़्लिक्ट UX, चेकलिस्ट।
- [`data-dense-ui.md`](skills/lodestar-ui/references/data-dense-ui.md) — टेबल, डेंसिटी, सेलेक्शन/बल्क एक्शन, फ़िल्टर, पेजिनेशन/वर्चुअलाइज़ेशन, स्टेट्स, कीबोर्ड/AT, डैशबोर्ड आर्किटाइप/मेट्रिक्स, चार्ट का चुनाव/शिल्प, एक्सेसिबिलिटी, स्केल चेकलिस्ट।
- [`commerce-and-subscriptions.md`](skills/lodestar-ui/references/commerce-and-subscriptions.md) — Baymard के चेकआउट निष्कर्ष, चेकआउट/पेमेंट/वॉलेट नियम, सब्सक्रिप्शन, कैंसिलेशन, FTC/BEUC/OECD dark-pattern बेसलाइन, NN/g की अनसब्सक्राइब रिसर्च।
- [`identity-security-and-trust.md`](skills/lodestar-ui/references/identity-security-and-trust.md) — Passkeys/FIDO UX, NIST 800-63B-4, RFC 9700, सेशन/रिकवरी/डिलीशन, सहमति/प्राइवेसी, Safety by Design, ICO Children's Code, Ofcom एज अश्योरेंस, मॉडरेशन/रिपोर्ट/अपील।
- [`notifications-and-messaging.md`](skills/lodestar-ui/references/notifications-and-messaging.md) — तात्कालिकता के हिसाब से चैनल का चुनाव (SMS/push/email/in-app), कंटेंट की बनावट, प्लेटफ़ॉर्म की ख़ासियतें, परमिशन प्राइमिंग, इंटरप्टिबिलिटी (CHI 2016), प्राथमिकताएँ और अनसब्सक्राइब, ईमेल/न्यूज़लेटर का विज़ुअल शिल्प और एक्सेसिबिलिटी।
- [`global-and-input.md`](skills/lodestar-ui/references/global-and-input.md) — टेक्स्ट एक्सपैंशन, CLDR/ICU, नाम/पते/फ़ोन, फ़ॉन्ट/लिपियाँ, RTL/bidi, लॉजिकल CSS, फ़ॉर्म/ऑटोफ़िल/IME/वैलिडेशन/जटिल फ़ील्ड, GOV.UK के एरर पैटर्न।
- [`haptics-sound-and-voice.md`](skills/lodestar-ui/references/haptics-sound-and-voice.md) — Apple/Android/Microsoft के हैप्टिक्स सिद्धांत, साउंड क्यू, मल्टीमॉडल वॉइस/कन्वर्सेशन डिज़ाइन, प्राइवेसी/एक्सेसिबिलिटी चेकलिस्ट।
- [`surfaces-xr-auto-foldables.md`](skills/lodestar-ui/references/surfaces-xr-auto-foldables.md) — visionOS, Android XR (हेडसेट बनाम चश्मे, एडिटिव डिस्प्ले), Meta Horizon OS, CarPlay/Android Auto, फ़ोल्डेबल्स/डुअल-स्क्रीन की स्थितियाँ, चेकलिस्ट।

**रिसर्च, सिस्टम्स और चेकलिस्ट**
- [`research-methods.md`](skills/lodestar-ui/references/research-methods.md) — ह्यूरिस्टिक्स, क्वालिटेटिव/क्वांटिटेटिव तरीके, टेस्ट स्क्रिप्ट, HEART/SUS/SEQ, A/B टेस्टिंग, सिंथेसिस।
- [`design-critique-and-redesign.md`](skills/lodestar-ui/references/design-critique-and-redesign.md) — समीक्षा का संचालन (NN/g), नॉन-डिटर्मिनिस्टिक AI के लिए "अच्छा" तय करना, judge–evaluate–iterate, सबूत आधारित anti-slop डिफ़ॉल्ट, रीडिज़ाइन/बदलाव से हिचक/HEART, Nathan Curtis के स्पेक, DTCG 2025.10।
- [`design-systems.md`](skills/lodestar-ui/references/design-systems.md) — टोकन आर्किटेक्चर, कंपोनेंट स्पेक, डॉक्युमेंटेशन, गवर्नेंस, पब्लिक सिस्टम्स से सीखना, AI-फ़्रेंडली सिस्टम्स, Google Labs DESIGN.md + UX कॉन्टेक्स्ट, DTCG 2025.10।
- [`checklists.md`](skills/lodestar-ui/references/checklists.md) — सार्वभौमिक डिज़ाइन रिव्यू, WCAG रिलीज़ गेट, फ़ॉर्म, नेविगेशन, AI, प्लेटफ़ॉर्म-फ़िट, एजेंट-फ़ेसिंग, ऑफ़लाइन, डेटा-सघन, कॉमर्स, पहचान/सुरक्षा, i18n/इनपुट, हैप्टिक्स/वॉइस, XR/ऑटो, वेरिफ़िकेशन चेकलिस्ट, प्रोडक्शन anti-slop गेट (§19), मार्केटिंग/पेज आर्किटाइप/शिल्प/पावर-यूज़र/डिज़ाइन-इंजीनियरिंग/ई-कॉमर्स/डॉक्स-ईमेल चेकलिस्ट (§20–§25), स्पेक/हैंडऑफ़ टेम्पलेट।

**स्रोत और प्रोवेनेंस**
- [`sources.md`](skills/lodestar-ui/references/sources.md) — कैननिकल लिंक, रिसर्च/प्रोटोकॉल स्रोत, विज़ुअल/AI-शिल्प रिसर्च, सबूत और प्रोवेनेंस मैप, 2025–2026 में क्या बदला, अपडेट गाइड।
- [`sources-extensions.md`](skills/lodestar-ui/references/sources-extensions.md) — v1.3.0 के स्रोत लिंक (NN/g 2024–2026, Baymard 2026, प्लेटफ़ॉर्म/डिज़ाइन-सिस्टम डॉक्स, वेब स्टैंडर्ड, डॉक्स/स्टाइल गाइड) + प्रोवेनेंस मैप।

</details>

रिपॉज़िटरी में ये भी शामिल हैं: `.claude-plugin/marketplace.json` + `plugins/lodestar-ui/` (Claude Code प्लगइन), `catalog/` (OpenCode HTTP कैटलॉग), `bin/lodestar-ui.mjs` (इंस्टॉलर CLI), `install.sh`, `install.ps1`, और `examples/` जिसमें ऊपर इस्तेमाल किया गया कच्चा HTML और स्क्रीनशॉट हैं।

---

<a id="dev"></a>

## रिपॉज़िटरी और डेवलपमेंट

<details>
<summary><b>लेआउट, बिल्ड कमांड, वैलिडेशन और रिलीज़ चेकलिस्ट</b></summary>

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

`plugins/lodestar-ui/skills/lodestar-ui/` और `catalog/lodestar-ui/` को `skills/lodestar-ui/` से `npm run build` के ज़रिए **जनरेट** किया जाता है — इन्हें कभी हाथ से एडिट न करें।

```bash
npm run build                      # validate + sync plugin and catalog copies
npm run check                      # fail if generated copies are out of sync
npm test                           # check + CLI dry-run
claude plugin validate .           # validate Claude marketplace (if Claude Code is installed)
claude plugin validate ./plugins/lodestar-ui
npx skills add ./ --list           # verify discovery by the open skills CLI
```

`scripts/build.mjs` द्वारा लागू वैलिडेशन:

- Agent Skills फ़्रंटमैटर: `name: lodestar-ui`, `description` ≤ 1024 अक्षर।
- Antigravity पोर्टेबिलिटी सीमाएँ: `SKILL.md` का बॉडी ≤ 24,000 bytes; हर फ़ाइल ≤ 800 लाइनें और ≤ 45 KiB।
- Claude प्लगइन/मार्केटप्लेस मैनिफ़ेस्ट पैकेज वर्ज़न से मेल खाते हैं।
- प्लगइन और कैटलॉग कॉपियाँ `skills/lodestar-ui/` से बाइट-दर-बाइट समान हैं।

**रिलीज़ चेकलिस्ट**

1. `skills/lodestar-ui/` (कैननिकल स्रोत) को एडिट करें।
2. `package.json`, `plugins/lodestar-ui/.claude-plugin/plugin.json`, और `skills/lodestar-ui/SKILL.md` (`metadata.version`) में वर्ज़न बढ़ाएँ।
3. `npm run build` चलाएँ; `CHANGELOG.md` अपडेट करें।
4. कमिट और पुश करें; `npm publish --access public` से npm पर पब्लिश करें।
5. यूज़र `npx -y lodestar-ui install` से अपडेट करते हैं (या `npx skills update -g`, वन-लाइनर दोबारा चलाकर, या Claude Code में `/plugin` अपडेट से)।

</details>

---

## स्रोत, नवीनता और लाइसेंस

Lodestar UI सार्वजनिक डिज़ाइन गाइडलाइनों का चुनिंदा संश्लेषण है; हर स्रोत [`sources.md`](skills/lodestar-ui/references/sources.md) और [`sources-extensions.md`](skills/lodestar-ui/references/sources-extensions.md) में लिंक है (**दिसंबर 2026** में जाँचा गया)। यह मालिकाना डॉक्युमेंटेशन की नकल नहीं करता — बल्कि सिद्धांतों, सीमाओं और निर्णय-नियमों को अपने शब्दों में, हवालों के साथ समेटता है। रिलीज़ से जुड़ी ख़ास जानकारी के लिए स्किल एजेंट्स को लाइव स्रोत जाँचने का निर्देश देती है। अपडेट का शेड्यूल: Apple WWDC, Google I/O, Microsoft Build और W3C/WAI में बदलावों के बाद।

[MIT](LICENSE) © 2026 ItsVilax · उन लोगों के लिए बना है जिन्हें इंटरफ़ेस के एहसास की परवाह है — और उन एजेंट्स के लिए भी, जो उन्हें शिप करने में मदद करते हैं।
