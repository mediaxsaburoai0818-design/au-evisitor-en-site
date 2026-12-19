import { FACTS as F, type LangContent } from "./_schema";
const DECISION = "od několika minut do několika dnů"; // = F.decisionTypical（表示用・チェコ語）

/**
 * チェコ語（/cs/）。読者＝チェコのパスポート保持者。
 *
 * ⚠️ 数値は F（data/facts.ts）から入れる。文中に直接書かない。
 * ⚠️ チェコはeVisitorの対象36か国に含まれる（2026-12-19 immi.homeaffairs.gov.au の evisitor-651 で確認）
 *    ＝「あなたは対象です・無料です」と言い切れる。ドイツ語版（de.ts）・ポーランド語版（pl.ts）と同じく、
 *    「対象であることを前提に、無料であることと申請の流れ」を主役にしている。
 * ⚠️ チェコはETA（subclass 601）の対象国ではない。
 *    「チェコ人はETAも選べる」とは書かない（比較表・比較記事とも）。
 * ⚠️ 敬語は vy（丁寧形の2人称複数）で統一。役所の手続きの説明なので砕けた口調にしない。
 */
export const cs: LangContent = {
  code: "cs",
  htmlLang: "cs",
  label: "Čeština",
  audience: "Česko",
  meta: {
    title: `eVisitor (subclass 651) pro Čechy: do Austrálie zdarma`,
    description: `Občané Česka potřebují do Austrálie vízum eVisitor (subclass 651): zdarma, platnost ${F.validMonths} měsíců, pobyt až ${F.stayMonths} měsíce při každém vstupu. Žádejte pouze na oficiální stránce.`,
  },
  header: {
    site: "Průvodce eVisitor",
    tagline: "Austrálie · vízum eVisitor (subclass 651)",
    official: "Oficiální stránka",
  },
  hero: {
    eyebrow: "Austrálie · eVisitor · subclass 651",
    h1Before: "Pro Čechy je vízum eVisitor ",
    h1Highlight: "zdarma",
    h1After: "",
    lead: `Česko patří mezi ${F.eligibleCountries} zemí, jejichž občanům Austrálie uděluje vízum eVisitor. Úřad za něj nevybírá žádný poplatek: ${F.fee}. Vízum platí ${F.validMonths} měsíců a umožňuje pobyty až ${F.stayMonths} měsíce při každém vstupu.`,
    ctaPrimary: "Požádat na oficiální stránce",
    ctaSecondary: "Kolik to doopravdy stojí?",
    disclaimer: "Nezávislý průvodce · bez vazby na australskou vládu · Aktualizováno",
    imageAlt: "Slunečné australské pobřeží s tyrkysovou vodou a zlatou písečnou pláží",
  },
  stats: [
    { v: F.fee, l: "Poplatek", s: "Žádný poplatek za žádost" },
    { v: `${F.validMonths} měsíců`, l: "Platnost", s: "Neomezený počet vstupů" },
    { v: `${F.stayMonths} měsíce`, l: "Pobyt při jednom vstupu", s: "Dovolená nebo služební cesta" },
    { v: F.eligibleCountries.toString(), l: "Oprávněné země", s: "Včetně Česka" },
  ],
  whatIs: {
    h2: "Co je vízum eVisitor?",
    p1: "eVisitor (subclass 651) je plnohodnotné návštěvnické vízum do Austrálie udělované elektronicky. Je propojeno s vaším cestovním pasem – nedostanete žádný štítek ani razítko. Umožňuje turistické cesty a služební návštěvy.",
    p2: `Platí ${F.validMonths} měsíců od udělení, umožňuje neomezený počet vstupů a každý pobyt může trvat až ${F.stayMonths} měsíce. Při podání žádosti i při udělení víza se musíte nacházet mimo Austrálii.`,
  },
  features: [
    {
      h: "Vízum, nikoli cestovní povolení",
      p: "Na rozdíl například od novozélandského NZeTA je eVisitor skutečné vízum. Uděluje se elektronicky a při odbavení se automaticky ověřuje.",
    },
    {
      h: "Česko je oprávněnou zemí",
      p: `Všechny státy EU a také Spojené království (pouze pasy British Citizen), Island, Norsko a Švýcarsko patří mezi ${F.eligibleCountries} oprávněných zemí. Kdo žádný z těchto pasů nemá, potřebuje místo toho ETA.`,
    },
    {
      h: "Zdarma – pouze na oficiální stránce",
      p: `Úřad nevybírá žádný poplatek. Pokud na internetu vidíte cenu za eVisitor, platíte za vyplnění formuláře, nikoli za vízum. Pro srovnání: ETA pro jiné pasy stojí ${F.etaFee}.`,
    },
  ],
  eligibility: {
    h2: "Jaké vízum platí pro jaký pas?",
    lead: "„Zdarma“ platí jen pro eVisitor a eVisitor platí jen pro evropské pasy. Právě zde vzniká nejvíce nedorozumění.",
    th: ["Váš pas", "Vízum", "Cena", "Způsob podání"],
    rows: [
      [
        `EU, Spojené království (pouze British Citizen), Island, Norsko, Švýcarsko a další evropské země (celkem ${F.eligibleCountries}) – včetně Česka`,
        "eVisitor (subclass 651)",
        F.fee,
        "Webová stránka Department of Home Affairs (ImmiAccount)",
      ],
      [
        "Japonsko, USA, Kanada, Singapur, Malajsie, Jižní Korea a další",
        "ETA (subclass 601)",
        F.etaFee,
        "Pouze přes oficiální aplikaci",
      ],
      ["Bez nároku na obě víza", "Návštěvnické vízum (subclass 600)", "zpoplatněno", "Webová stránka Department of Home Affairs"],
    ],
    note: `O ETA nelze požádat přes webovou stránku, pouze přes oficiální aplikaci, která načítá čip v pasu. U eVisitor je tomu naopak: žádná aplikace, pouze webová stránka. Ověřeno 17. srpna 2026.`,
  },
  steps: {
    h2: "Jak požádat o eVisitor",
    items: [
      {
        h: "Zkontrolujte cestovní pas",
        p: "Váš český cestovní pas musí být při podání žádosti platný a měl by pokrývat plánovanou cestu. Vízum se váže přesně k tomuto pasu.",
      },
      {
        h: "Žádost podejte mimo Austrálii",
        p: "Žádost se podává na webové stránce Department of Home Affairs prostřednictvím účtu ImmiAccount. Při podání i při udělení se musíte nacházet mimo Austrálii.",
      },
      {
        h: "Uveďte údaje o zdraví a trestní minulosti",
        p: "Prohlásíte svůj zdravotní stav a případné záznamy v trestním rejstříku. Jednoduché žádosti se vyřizují automaticky; údaje, které je třeba prověřit, jsou nejčastější příčinou zdržení.",
      },
      {
        h: "Počkejte na potvrzovací e-mail",
        p: `Mnoho žádostí je vyřízeno v rozmezí ${DECISION}, zaručeno to však není. Požádejte o vízum dříve, než provedete nevratné rezervace, a potvrzení uchovejte u svých cestovních dokladů.`,
      },
    ],
    cta: "Začít na oficiální stránce eVisitor",
  },
  rules: {
    h2: "Co je povoleno – a co ne",
    allowedH: "Povoleno",
    allowed: [
      "Dovolená, návštěva rodiny a přátel",
      "Služební návštěvy: schůzky, jednání, konference",
      `Studium nebo školení až do ${F.studyMonths} měsíců`,
      "Neomezený počet odjezdů a opětovných vstupů během platnosti",
    ],
    deniedH: "Nepovoleno",
    denied: [
      "Práce pro australského zaměstnavatele",
      `Pobyty delší než ${F.stayMonths} měsíce při jednom vstupu`,
      "Podání žádosti během pobytu v Austrálii",
      "Prodej zboží nebo služeb veřejnosti",
    ],
  },
  border: {
    h2: "Při vstupu do země",
    p: "Vezměte si s sebou stejný cestovní pas, se kterým jste žádali – vízum je s ním elektronicky propojeno, nic se netiskne. Na velkých letištích mohou oprávnění cestující využít automatické brány SmartGate. O vstupu rozhoduje na místě Australian Border Force. Austrálie přísně uplatňuje pravidla biologické bezpečnosti pro potraviny a rostlinné a živočišné produkty: v případě pochybností vše raději proclete.",
  },
  faq: {
    h2: "Časté otázky",
    items: [
      {
        q: "Je eVisitor opravdu zdarma?",
        a: `Ano. Department of Home Affairs za eVisitor (subclass 651) nevybírá žádný vízový ani servisní poplatek. Komerční weby, které uvádějí cenu, si účtují vyplnění formuláře – to však není nutné.`,
      },
      {
        q: "Jak dlouho mohu v Austrálii zůstat?",
        a: `Až ${F.stayMonths} měsíce při každém vstupu. Samotné vízum platí ${F.validMonths} měsíců od udělení a v této době umožňuje neomezený počet vstupů – můžete tedy přicestovat opakovaně, pokud každý pobyt dodrží limit ${F.stayMonths} měsíců.`,
      },
      {
        q: "Mohu s eVisitor pracovat?",
        a: `Ne. Zaměstnání u australského zaměstnavatele není povoleno. Služební návštěvy, jako jsou schůzky, jednání a konference, jsou přípustné a můžete až ${F.studyMonths} měsíce studovat nebo se účastnit školení. Placená práce je vyloučena.`,
      },
      {
        q: "Mohu podat žádost, když už jsem v Austrálii?",
        a: "Ne. Při podání žádosti i při udělení víza se musíte nacházet mimo Austrálii. Pokud už jste v zemi a chcete zůstat déle, potřebujete jiné vízum.",
      },
      {
        q: "Zaručuje eVisitor vstup do země?",
        a: "Ne. Opravňuje k cestě do Austrálie. O samotném vstupu rozhoduje při příletu Australian Border Force.",
      },
      {
        q: "Potřebují děti vlastní eVisitor?",
        a: "Ano. Každý cestující potřebuje vlastní vízum, včetně kojenců, a každý také vlastní oprávněný cestovní pas.",
      },
      {
        q: "Co platí při cestě s druhým pasem?",
        a: "Vízum je vázáno na pas, se kterým jste žádali. Pokud cestujete s jiným pasem, musíte požádat znovu. Mějte proto vždy u sebe stejný pas, který jste uvedli v žádosti.",
      },
    ],
  },
  cta: {
    h2: "Požádejte o svůj eVisitor",
    p: "Žádost je zdarma a podává se na webové stránce Department of Home Affairs. Jsme nezávislý průvodce a žádost za vás podat nemůžeme.",
    button: "Na oficiální stránku eVisitor",
  },
  footer: {
    disclaimer:
      "Toto je nezávislý průvodce. Nemá žádnou vazbu na australskou vládu ani na Department of Home Affairs a nepodáváme žádné žádosti. eVisitor je zdarma – žádejte o něj vždy přes oficiální webovou stránku.",
  },
  ui: {
    updated: "Aktualizováno",
    backToTop: "Nahoru",
    languages: "Jazyk",
    articles: "Další témata",
    readMore: "Číst dále",
    updatedLabel: "17. srpna 2026",
  },
  pages: [
    {
      slug: "co-je-evisitor",
      title: "Co je vízum eVisitor (subclass 651)?",
      description:
        "eVisitor je skutečné vízum, nikoli cestovní povolení. Kdo ho dostane, co s ním smíte a kde jsou jeho hranice.",
      added: "2026-12-19",
      blocks: [
        { h2: "Vízum, nikoli obdoba ESTA" },
        {
          p: "eVisitor (subclass 651) je plnohodnotné australské návštěvnické vízum, které se uděluje elektronicky a je propojeno s vaším cestovním pasem. Nedostanete štítek ani razítko. Srovnání s americkým ESTA nebo novozélandským NZeTA je zavádějící: ta jsou povoleními ke vstupu, eVisitor je vízum.",
        },
        {
          p: `Česko patří mezi ${F.eligibleCountries} zemí, pro které je toto vízum určeno. Kdo má jeden z těchto pasů, žádá o eVisitor – a platí za něj ${F.fee}.`,
        },
        { h2: "Co je povoleno" },
        {
          ul: [
            "Turistika, návštěva rodiny a přátel",
            "Služební návštěvy: jednání, veletrhy, konference",
            `Studium nebo vzdělávání až do ${F.studyMonths} měsíců`,
            "Neomezený počet vstupů během platnosti",
          ],
        },
        { h2: "Co povoleno není" },
        {
          ul: [
            "Práce pro australského zaměstnavatele",
            "Prodej zboží nebo služeb veřejnosti",
            "Lékařské ošetření jako účel cesty",
            `Pobyty delší než ${F.stayMonths} měsíce při jednom vstupu`,
          ],
        },
        {
          note: "Kdo chce pracovat, potřebuje jiné vízum. eVisitor nelze dodatečně převést.",
        },
        { h2: "Podmínka: nacházíte se mimo Austrálii" },
        {
          p: "Při podání žádosti i při udělení víza se musíte nacházet mimo Austrálii. Z Austrálie o eVisitor nelze požádat a nelze ho tam ani prodloužit.",
        },
      ],
    },
    {
      slug: "evisitor-cena",
      title: "Kolik eVisitor doopravdy stojí?",
      description:
        "Úřad nevybírá žádný poplatek. Proč se přesto všude objevují ceny a jak poznáte oficiální stránku.",
      added: "2026-12-19",
      blocks: [
        { h2: "Odpověď: nic" },
        {
          p: `Za eVisitor Department of Home Affairs nevybírá žádný poplatek: ${F.fee}. Neexistuje ani servisní poplatek či paušál za vyřízení. K podání žádosti nepotřebujete platební kartu.`,
        },
        { h2: "Proč se tedy všude objevují ceny?" },
        {
          p: "Pokud na internetu vidíte částku za eVisitor, jde o honorář zprostředkovatele za vyplnění formuláře. Vízum tím nebude uděleno rychleji ani s větší jistotou. Takové weby nejsou zakázané, ale platíte za něco, co sami zvládnete za několik minut.",
        },
        { h2: "Pozor na záměnu: ETA je placená" },
        {
          p: `Kdo nemá žádný z ${F.eligibleCountries} oprávněných pasů, potřebuje místo eVisitor vízum ETA (subclass 601). To stojí ${F.etaFee} a žádá se o něj výhradně přes aplikaci. Ceny uváděné na internetu se často týkají ETA – nikoli víza pro český pas.`,
        },
        {
          note: "Stručně: český pas → eVisitor → zdarma. Kdo uvádí cenu, má na mysli buď službu zprostředkovatele, nebo jiné vízum.",
        },
        { h2: "Jak poznáte oficiální stránku" },
        {
          ul: [
            "Adresa končí na immi.homeaffairs.gov.au",
            "Nevyžaduje se žádná platba",
            "Nejsou zde reklamy ani expresní vyřízení za příplatek",
          ],
        },
      ],
    },
    {
      slug: "evisitor-doklady",
      title: "Jaké doklady potřebujete k žádosti?",
      description:
        "Pro eVisitor nepotřebujete fotografii ani platební údaje. Co se ve skutečnosti vyplňuje a které údaje vedou k doplňujícím dotazům.",
      added: "2026-12-19",
      blocks: [
        { h2: "Žádná fotografie, žádné platební údaje" },
        {
          p: "To je nejnápadnější rozdíl oproti jiným cestovním povolením: pro eVisitor nemusíte nahrávat pasovou fotografii ani zadávat platební kartu. Obojí odpadá, protože vízum je zdarma a uděluje se čistě na základě údajů.",
        },
        { h2: "Co byste měli mít připraveno" },
        {
          ul: [
            "Cestovní pas: číslo, datum vydání a platnosti, vydávající stát",
            "Osobní údaje přesně tak, jak jsou zapsány v pasu",
            "Kontaktní e-mailovou adresu, ke které máte přístup i na cestách",
            "Údaje o účelu pobytu a přibližném termínu cesty",
          ],
        },
        { h2: "Údaje, u kterých se to zadrhává" },
        {
          p: "Dotazy se týkají také zdraví a trestní minulosti. Kdo zde něco uvede – například prodělanou tuberkulózu nebo odsouzení – nedostane automaticky zamítnutí, úřad si však může vyžádat doklady. Vyřízení pak trvá déle než obvyklé minuty.",
        },
        {
          note: "Nepravdivé údaje jsou větší riziko než samotná skutečnost. Přiznaná minulost vede k zamítnutí méně často než zamlčená.",
        },
        { h2: "Jména přepište přesně" },
        {
          p: "Česká diakritika a dvojitá příjmení jsou nejčastějším zdrojem chyb. Pravopis přepište přesně ze strojově čitelné zóny pasu – tam jsou písmena jako Č, Ř nebo Ž zapsána bez diakritiky. Pokud se jméno liší, vízum nemusí být při odbavení nalezeno.",
        },
      ],
    },
    {
      slug: "evisitor-doba-vyrizeni",
      title: "Jak dlouho trvá vyřízení?",
      description:
        "Většinou minuty, někdy dny. Co vyřízení zdržuje a proč neexistuje placené expresní vyřízení.",
      added: "2026-12-19",
      blocks: [
        { h2: "Zpravidla velmi rychle" },
        {
          p: `Většina žádostí se prověřuje automaticky a rozhodnutí přijde během několika minut. Úřad uvádí jako typické rozmezí ${DECISION}. Není to záruka – jde o orientační údaj.`,
        },
        { h2: "Co vyřízení prodlužuje" },
        {
          ul: [
            "Údaje o zdraví nebo trestní minulosti, které vyvolají ruční prověření",
            "Rozdíly mezi žádostí a údaji v pasu",
            "Cestovní pas, kterému brzy končí platnost",
            "Dřívější zamítnutí víza do Austrálie",
          ],
        },
        { h2: "Placené expresní vyřízení neexistuje" },
        {
          p: "Žádný poskytovatel nemůže udělení víza urychlit. Kdo prodává expresní vyřízení za příplatek, prodává něco, co úřad nenabízí. Pořadí prověřování si koupit nelze.",
        },
        {
          note: `Přesto si naplánujte rezervu: požádejte o vízum hned, jakmile znáte termín cesty, ne až v den odletu. Vízum platí ${F.validMonths} měsíců – včasná žádost vás nic nestojí.`,
        },
      ],
    },
    {
      slug: "evisitor-kontrola-stavu",
      title: "Kontrola stavu: bylo mé vízum uděleno?",
      description:
        "Jak ověřit stav svého eVisitor, pokud nepřišel e-mail – a kam své číslo pasu nikdy nezadávat.",
      added: "2026-12-19",
      blocks: [
        { h2: "Potvrzení přichází e-mailem" },
        {
          p: "Po udělení obdržíte potvrzení na uvedenou adresu. Dokument k tisku neexistuje a ani se nevyžaduje: vízum je elektronicky propojeno s vaším pasem a při odbavení se automaticky ověřuje.",
        },
        { h2: "Když e-mail nepřijde" },
        {
          ul: [
            "Zkontrolujte složku spamu a hromadné pošty",
            "Ověřte, zda adresa v žádosti neobsahovala překlep",
            "Zjistěte stav přímo přes VEVO (Visa Entitlement Verification Online)",
          ],
        },
        { h2: "VEVO je oficiální cesta" },
        {
          p: "VEVO je bezplatná informační služba australského úřadu. Zjistíte v ní, zda a jaké vízum je k vašemu pasu uloženo. Do této databáze nahlížejí i letecké společnosti.",
        },
        {
          note: "Číslo pasu zadávejte výhradně na stránkách, které končí na homeaffairs.gov.au. Placenou „kontrolu stavu“ u externích firem nepotřebujete.",
        },
      ],
    },
    {
      slug: "evisitor-caste-dotazy",
      title: "Časté dotazy k eVisitor",
      description:
        "Stručné odpovědi na otázky, které se před cestou do Austrálie kladou nejčastěji.",
      added: "2026-12-19",
      blocks: [
        { h2: "Potřebuji jako občan Česka vůbec vízum?" },
        {
          p: "Ano. Austrálie nezná bezvízový vstup pro turisty. Vízum potřebujete i při přestupu, pokud opouštíte tranzitní prostor. Pro české pasy je určen eVisitor.",
        },
        { h2: "Musím si vízum vytisknout?" },
        {
          p: "Ne. Je elektronicky propojeno s pasem. Mnoho cestujících si potvrzovací e-mail přesto bere s sebou – neuškodí to, ale není to nutné.",
        },
        { h2: "Mám nový cestovní pas. Platí vízum dál?" },
        {
          p: "Ano, pokud k němu nový pas necháte připojit. K tomu aktualizujete údaje o pasu v ImmiAccount (Update details → Change of passport details). Podle Department of Home Affairs je nový pas s vaším stávajícím eVisitor propojen do 3 pracovních dnů. Nová žádost o eVisitor není nutná. Novou žádost s novým pasem musí podat pouze držitelé ETA (subclass 601).",
        },
        { h2: "Mám dvojí občanství. Který pas platí?" },
        {
          p: "Ten pas, se kterým vstupujete do země. Požádejte o vízum přesně pro tento pas a pak s ním také cestujte.",
        },
        { h2: "Mohu vízum prodloužit na místě?" },
        {
          p: `Ne. eVisitor nelze v Austrálii prodloužit ani o něj znovu požádat. Kdo chce zůstat déle než ${F.stayMonths} měsíce, potřebuje jiné vízum – a musí to vyřešit včas.`,
        },
        { h2: "Je cestovní pojištění povinné?" },
        {
          p: "Pro vízum ne. Austrálie žádný doklad nevyžaduje. Protože je lékařská péče pro návštěvníky drahá, pojištění se přesto důrazně doporučuje.",
        },
      ],
    },
    {
      slug: "o-webu",
      title: "O webu a údaje o provozovateli",
      description:
        "Údaje o provozovateli tohoto nezávislého průvodce australským vízem eVisitor a informace o obsahu a odpovědnosti.",
      added: "2026-12-19",
      blocks: [
        { h2: "Kdo tento web provozuje" },
        {
          p: "Tento web je nezávislý redakční průvodce australským vízem eVisitor (subclass 651). Neprovozuje ho žádný úřad a nemá žádnou vazbu na australskou vládu ani na Department of Home Affairs.",
        },
        {
          p: "Provozovatel: MediaX Co., Ltd. (Japonsko). Dotazy prosím zasílejte na webmaster@mediax.biz.",
        },
        { h2: "Co neděláme" },
        {
          ul: [
            "Nepodáváme žádosti o víza a žádosti nepřijímáme.",
            "Za informace na tomto webu nevybíráme žádné poplatky.",
            "Neposkytujeme právní ani imigrační poradenství.",
          ],
        },
        { h2: "Obsah a aktuálnost" },
        {
          p: "Všechny údaje vycházejí z informací zveřejněných Department of Home Affairs k uvedenému datu ověření. Imigrační pravidla se mění; rozhodující je vždy oficiální stránka. Pokud najdete chybu, napište nám – opravíme ji.",
        },
        {
          note: "Před rozhodnutím o své cestě si údaje vždy ověřte na immi.homeaffairs.gov.au.",
        },
      ],
    },
    {
      slug: "ochrana-osobnich-udaju",
      title: "Ochrana osobních údajů",
      description:
        "Jaké údaje tento web zpracovává, proč je zpracovává a jaká práva máte podle GDPR.",
      added: "2026-12-19",
      blocks: [
        { h2: "Stručně" },
        {
          p: "Tento web je statická informační stránka. Nevyžadujeme registraci, neprodáváme produkty a nežádáme údaje z pasu. Osobní údaje se zpracovávají pouze v rozsahu technicky nezbytném pro provoz stránky.",
        },
        { h2: "Serverové logy" },
        {
          p: "Stránka je doručována prostřednictvím Cloudflare Pages. Při návštěvě poskytovatel zpracovává technicky nezbytné údaje, jako je IP adresa, datum a čas, navštívená adresa a údaje o prohlížeči a operačním systému. Tyto údaje slouží k bezpečnému provozu a k obraně proti útokům.",
        },
        { h2: "Cookies a analytika" },
        {
          p: "Nepoužíváme reklamní cookies a nevkládáme sledovací skripty třetích stran. Pokud bychom v budoucnu doplnili měření návštěvnosti, upozorníme na to na tomto místě dříve, než bude aktivní.",
        },
        { h2: "Externí odkazy" },
        {
          p: "Odkazujeme na oficiální stránky australských úřadů. Za obsah odkazovaných stránek odpovídají jejich provozovatelé; platí tam jejich vlastní pravidla ochrany osobních údajů.",
        },
        { h2: "Vaše práva" },
        {
          ul: [
            "Přístup k údajům, které o vás zpracováváme",
            "Oprava nepřesných údajů",
            "Výmaz, pokud nebrání povinnost uchování",
            "Omezení zpracování a námitka",
            "Stížnost u dozorového úřadu pro ochranu osobních údajů",
          ],
        },
        {
          p: "S dotazy k ochraně osobních údajů se na nás můžete obrátit na webmaster@mediax.biz.",
        },
      ],
    },
    {
      slug: "podminky-uziti",
      title: "Podmínky užití",
      description:
        "Podmínky používání tohoto nezávislého průvodce australským vízem eVisitor.",
      added: "2026-12-19",
      blocks: [
        { h2: "Účel tohoto webu" },
        {
          p: "Obsah tohoto webu slouží k obecné informaci o australském vízu eVisitor. Nepředstavuje právní ani imigrační poradenství a nezakládá žádný smluvní vztah.",
        },
        { h2: "Žádné zpracování žádostí" },
        {
          p: "Nejsme zprostředkovatel ani úřad. Žádosti se podávají výhradně na oficiální webové stránce Department of Home Affairs. Nepřijímáme žádosti, poplatky ani údaje z pasu.",
        },
        { h2: "Odpovědnost" },
        {
          p: "Snažíme se o pečlivě ověřené a aktuální údaje, nemůžeme však zaručit jejich úplnost a správnost. Za škody vzniklé použitím těchto informací odpovídáme pouze v případě úmyslu nebo hrubé nedbalosti.",
        },
        { h2: "Autorská práva" },
        {
          p: "Texty a grafická podoba tohoto webu jsou chráněny autorským právem. Přebírání celých stránek bez souhlasu není dovoleno; krátké citace s uvedením zdroje a odkazem jsou vítány.",
        },
        { h2: "Změny" },
        {
          p: "Tyto podmínky můžeme upravit, pokud se změní web nebo právní požadavky. Platí vždy znění zveřejněné na této stránce.",
        },
      ],
    },
  ],
  articles: [
    {
      slug: "evisitor-zadost-krok-za-krokem",
      title: "Žádost o eVisitor: krok za krokem oficiálním formulářem",
      description:
        "Od ImmiAccount po potvrzovací e-mail: jaké údaje oficiální formulář eVisitor vyžaduje a na čem žádosti obvykle uváznou.",
      added: "2026-12-19",
      blocks: [
        {
          p: `Žádost o eVisitor (subclass 651) se podává celá online na webové stránce Department of Home Affairs. Stojí ${F.fee}. Potřebujete platný cestovní pas, e-mailovou adresu a zhruba patnáct minut času.`,
        },
        { h2: "1. Založte si ImmiAccount" },
        {
          p: "Všechny žádosti se podávají přes uživatelský účet ImmiAccount. Založte ho s e-mailovou adresou, kterou používáte dlouhodobě: rozhodnutí přijde právě na ni.",
        },
        { h2: "2. Osobní údaje a údaje o pasu" },
        {
          p: "Jméno, číslo pasu, datum vydání a platnosti přepište přesně tak, jak jsou uvedeny v pasu – včetně diakritiky a spojovníků. Rozdíly jsou nejčastější příčinou doplňujících dotazů.",
        },
        {
          ul: [
            "Pas musí být při podání žádosti platný.",
            "Vízum se váže k tomuto jedinému pasu.",
            "Při novém pasu aktualizujete údaje o pasu v ImmiAccount; nová žádost není nutná.",
          ],
        },
        { h2: "3. Zdraví a trestní minulost" },
        {
          p: "Odpovídáte na otázky o tuberkulóze, plánované léčbě v Austrálii a odsouzeních. Odpovídejte pravdivě: nepravdivé údaje vedou k zamítnutí a mohou zatížit budoucí žádosti.",
        },
        {
          note: "Jednoduché žádosti se často vyřizují automaticky. Jakmile je třeba některý údaj prověřit, může to trvat výrazně déle – proto nežádejte až těsně před odletem.",
        },
        { h2: "4. Odeslání a čekání na rozhodnutí" },
        {
          p: `Po odeslání obdržíte potvrzení v ImmiAccount. Mnoho rozhodnutí padne v rozmezí ${DECISION}. Oznámení o udělení si uložte, i když se při odbavení nevyžaduje – je to nejjednodušší doklad pro případ dotazů.`,
        },
        { h2: "Na čem žádosti uváznou" },
        {
          ul: [
            "Podání žádosti z Austrálie – to není možné.",
            "Překlepy v čísle pasu.",
            "Překlep v e-mailové adrese, takže rozhodnutí nikdy nedorazí.",
            "Placení vyplňovatelé formulářů, kteří si účtují poplatek, ačkoli je vízum zdarma.",
          ],
        },
      ],
    },
    {
      slug: "evisitor-nebo-eta",
      title: "eVisitor, nebo ETA? Jaké vízum platí pro jaký pas",
      description: `Austrálie má dvě elektronická návštěvnická víza. eVisitor je zdarma a platí pro evropské pasy, ETA stojí ${F.etaFee} a žádá se o ni pouze přes aplikaci.`,
      added: "2026-12-19",
      blocks: [
        {
          p: "Pro krátké cesty Austrálie uděluje dvě elektronická víza, která se snadno zamění. Rozdíl nespočívá v účelu cesty, ale ve státní příslušnosti.",
        },
        { h2: "eVisitor (subclass 651)" },
        {
          ul: [
            `Pro pasy ${F.eligibleCountries} evropských zemí, včetně Česka`,
            `Poplatek: ${F.fee}`,
            `Platnost ${F.validMonths} měsíců, pobyt až ${F.stayMonths} měsíce při každém vstupu`,
            "Žádost přes webovou stránku (ImmiAccount) – aplikace pro něj neexistuje",
          ],
        },
        { h2: "ETA (subclass 601)" },
        {
          ul: [
            "Pro pasy zemí jako Japonsko, USA, Kanada, Singapur, Malajsie, Jižní Korea",
            `Poplatek: ${F.etaFee}`,
            "Žádost výhradně přes oficiální aplikaci, která načítá čip v pasu",
            "Platnost a délka pobytu v zásadě odpovídají eVisitor",
          ],
        },
        { h2: "Co to znamená v praxi" },
        {
          p: "S českým pasem žádáte o eVisitor a nic neplatíte. Pokud s vámi cestuje osoba s mimoevropským pasem, potřebuje ETA, a tedy chytrý telefon s NFC – počítejte s tím při společné rezervaci.",
        },
        {
          note: `Kdo nemá nárok na ani jedno z nich, potřebuje zpoplatněné návštěvnické vízum (subclass 600). Stav k 17. srpnu 2026.`,
        },
      ],
    },
    {
      slug: "evisitor-platnost-a-pobyt",
      title: "Platnost, délka pobytu a opakované vstupy",
      description: `Jak spolu souvisí ${F.validMonths} měsíců platnosti a ${F.stayMonths} měsíce pobytu při každém vstupu – s příklady pro delší cesty.`,
      added: "2026-12-19",
      blocks: [
        {
          p: `U eVisitor se často zaměňují dvě období: platnost víza (${F.validMonths} měsíců) a povolená délka jednoho pobytu (${F.stayMonths} měsíce).`,
        },
        { h2: "Platnost" },
        {
          p: `Vízum platí ${F.validMonths} měsíců ode dne udělení – nikoli od vstupu. Pokud vašemu pasu skončí platnost dříve, končí s ním i možnost vízum využívat.`,
        },
        { h2: "Pobyt" },
        {
          p: `Každý jednotlivý pobyt může trvat až ${F.stayMonths} měsíce. Během platnosti můžete vstupovat libovolně často, pokud každý pobyt tento limit dodrží.`,
        },
        { h2: "Příklad delší cesty" },
        {
          ul: [
            "Udělení v březnu: vízum platí do března následujícího roku.",
            `Vstup v dubnu, pobyt do července – to jsou ${F.stayMonths} měsíce, tedy horní hranice.`,
            "Odjezd na Nový Zéland a poté opětovný vstup do Austrálie: začíná nové počítání.",
          ],
        },
        {
          note: "Krátké odjezdy a opětovné vstupy jen za účelem „vynulování“ lhůty budí pozornost při hraniční kontrole. O vstupu a povolené délce pobytu rozhoduje v každém jednotlivém případě Australian Border Force.",
        },
        { h2: "Pokud chcete zůstat déle" },
        {
          p: "Prodloužení eVisitor v Austrálii není možné. Kdo chce zůstat déle, musí požádat o jiné vízum – zpravidla mimo Austrálii.",
        },
      ],
    },
  ],
};
