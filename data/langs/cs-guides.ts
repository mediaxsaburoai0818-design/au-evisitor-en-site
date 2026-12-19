import { FACTS as F } from "./_schema";
import type { Article } from "./_schema";
const DECISION_CS = "od několika minut do několika dnů"; // = F.decisionTypical（表示用・チェコ語）

/**
 * 英語ページの横展開（チェコ語版・2026-12-19）。モデル＝de-guides.ts（14本・同順・同 enSlug）。
 * ⚠️ 数値は F（data/facts.ts）から入れる。本文に直接書かない。
 * ⚠️ 読者＝チェコ旅券保持者。eVisitor 対象（36か国リストにチェコあり・無料）。
 *    チェコは ETA 601 のリストに無い（2026-12-19 公式ページで確認）＝ETA を使えるかのように書かない。
 *    de 版の「ドイツは両方のリストにある」系の記述は「チェコは eVisitor のリストだけ」に置き換え済み（pl-guides.ts と同じ扱い）。
 * ⚠️ 文体は「vy」（敬称の2人称複数）で統一したビジネス文体。Markdown 禁止・アフィリエイトリンク禁止。
 * ⚠️ スラッグは evisitor-kit/slugs/cs.txt の対応表どおり。
 * ⚠️ new-passport-after-approval（novy-pas-po-udeleni）は公式（passport-details）どおり
 *    「ImmiAccount で旅券情報を更新→3営業日で既存ビザに紐付け」。再申請が必要なのは ETA 601 だけ。
 */
const ADDED = "2026-12-19";
const CHECKED = "15. listopadu 2026";
/** 表示用（チェコ語の小数点）= F.customsAlcoholLitres */
const ALCOHOL_L = String(F.customsAlcoholLitres).replace(".", ",");
const EVISITOR_SRC = { label: "Department of Home Affairs — eVisitor (subclass 651)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/evisitor-651" };
const ETA_SRC = { label: "Department of Home Affairs — Electronic Travel Authority (subclass 601)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/electronic-travel-authority-601" };
const DUTY_SRC = { label: "Australian Border Force / Home Affairs — Duty free concessions", url: "https://www.abf.gov.au/entering-and-leaving-australia/duty-free" };

export const csGuides: Article[] = [
  {
    slug: "odjezd-a-opetovny-vstup",
    enSlug: "leaving-and-returning",
    added: ADDED,
    title: "Odjezd a opětovný vstup: začínají znovu tři měsíce?",
    description:
      "Každý vstup spouští tříměsíční lhůtu znovu. Pobyty bezprostředně po sobě však vyvolávají otázky a hraniční úředníci mohou vstup odepřít.",
    related: ["prilet-do-australie", "vraceni-dane-trs", "tekutiny-v-prirucnim-zavazadle"],
    blocks: [
      {
        p: `S každým příletem začíná nové období pobytu až na ${F.stayMonths} měsíce. Výlet na Nový Zéland nebo na Bali tedy lhůtu pro každý pobyt skutečně vynuluje – pokud je vaše vízum stále platné.`,
      },
      { h2: "Stále jde ale o návštěvnické vízum" },
      {
        p: "eVisitor se uděluje za předpokladu, že přijíždíte na návštěvu. Kdo v Austrálii stráví devět měsíců z dvanácti a zemi opouští vždy jen nakrátko, není na návštěvě – žije tam na návštěvnické vízum. Hraniční úředníci posuzují vzorec všech vstupů ve vašem pasu, nikoli jen ten aktuální.",
      },
      { h2: "Co po vás mohou při opětovném vstupu chtít" },
      {
        ul: [
          "Letenku na další cestu nebo zpáteční letenku",
          "Dostatek prostředků na pobyt",
          "Doklady, že se vracíte domů: práce, studium, nájemní smlouva, rodina",
          "Důvod, proč se vracíte tak brzy",
        ],
      },
      { h2: "Když je vstup odepřen" },
      {
        p: "Platné vízum je povolení k cestě, nikoli záruka vstupu. Pokud úředník není přesvědčen, že jste skutečný návštěvník, může být vízum zrušeno přímo na hranici a vy budete posláni zpět nejbližším dostupným letem. Tento záznam vás pak provází u všech budoucích žádostí.",
      },
      { source: EVISITOR_SRC },
      {
        note: `Váš eVisitor končí okamžikem, kdy vyprší jeho platnost – ${F.validMonths} měsíců od udělení. Než si ke konci tohoto období rezervujete další cestu, zkontrolujte datum udělení.`,
      },
    ],
  },
  {
    slug: "otazky-na-hranici",
    enSlug: "border-questions",
    added: ADDED,
    title: "Na co se vás zeptají po příletu do Austrálie",
    description:
      "Imigrační kontrola, celní kontrola a biologická bezpečnost jsou tři samostatné kontroly s odlišnými otázkami. Kdo je rozlišuje, projde výrazně rychleji.",
    related: ["prilet-do-australie", "smartgate-australie", "leky-na-cesty"],
    blocks: [
      {
        p: "Přilétající cestující neprocházejí jednou, ale třemi kontrolami. Provádějí je různé úřady a každý sleduje něco jiného. Kdo na otázku jednoho úřadu odpovídá tak, jako by mluvil s jiným, sám se zdržuje.",
      },
      { h2: "1. Imigrační kontrola – jste skutečný návštěvník?" },
      {
        ul: [
          "Jak dlouho zůstanete a kde budete ubytováni",
          "Zda máte letenku na další cestu nebo zpáteční letenku",
          "Jak cestu financujete",
          "Zda hodláte pracovat – na toto vízum to není dovoleno",
        ],
      },
      { h2: "2. Celní kontrola – vzniká povinnost platit clo?" },
      {
        p: `Zboží nad rámec osvobození od cla a hotovost od ohlašovacího limitu musíte přihlásit. Limit pro běžné zboží činí ${F.customsGoodsAllowance}, pokud je vám ${F.customsAgeMin} let nebo více (${F.customsGoodsAllowanceMinor}, pokud jste mladší).`,
      },
      { h2: "3. Biologická bezpečnost – co máte v zavazadle?" },
      {
        p: "Na této kontrole neuspějí nepřipravení cestující. Austrálie se ptá na potraviny, rostlinné a živočišné produkty a na vše, co přišlo do styku s půdou nebo sladkou vodou. Přihlášení vás nic nestojí; nepřihlášení vás může stát vízum.",
      },
      { h2: "Incoming Passenger Card" },
      {
        p: "Údaje pro celní kontrolu a biologickou bezpečnost uvádíte na kartě Incoming Passenger Card, kterou vyplníte před přistáním. Berte ji vážně: karta je právně závazné prohlášení. Pokud úředník najde ve vašem zavazadle nepřihlášenou věc, slouží karta jako doklad, že jste uvedli, že nic takového nevezete.",
      },
      { source: DUTY_SRC },
      {
        note: "Pokud si nejste jisti, zda je třeba něco přihlásit, zaškrtněte „Ano“ a rozhodnutí nechte na úředníkovi. Kdo přihlásí věc, která se ukáže jako povolená, nemusí se obávat žádné sankce.",
      },
    ],
  },
  {
    slug: "biologicka-bezpecnost-australie",
    enSlug: "biosecurity",
    added: ADDED,
    title: "Biologická bezpečnost v Austrálii: co musíte přihlásit – a proč jde o vízum",
    description: `Za nepřihlášené zboží podléhající biologické bezpečnosti hrozí pokuta až ${F.biosecurityPenaltyUnits} pokutových jednotek – a držitelům víz zrušení víza a lhůta zákazu.`,
    related: ["prilet-do-australie", "leky-na-cesty", "smartgate-australie"],
    blocks: [
      {
        p: "Austrálie je ostrov se zemědělstvím, které chce chránit. Pravidla biologické bezpečnosti jsou proto přísná a vymáhají se přímo na letišti, ne až později na úřadě. Kdo považuje prohlášení za formalitu, bude přistižen.",
      },
      { h2: "Sankce" },
      {
        p: `Pokuta za nepřihlášené zboží může činit až ${F.biosecurityPenaltyUnits} pokutových jednotek (penalty units). Dolarová hodnota jedné pokutové jednotky je stanovena zákonem a pravidelně se zvyšuje: stránka ministerstva uvádí ${F.biosecurityFineDaff} za ${F.biosecurityPenaltyUnits} jednotek, oznámení ministra o valorizaci z roku 2023 naopak ${F.biosecurityFineIndexed} za stejných ${F.biosecurityPenaltyUnits} jednotek. Než se na částku spolehnete, ověřte si aktuální výši na oficiální stránce.`,
      },
      { h2: "Pro držitele víz není pokuta to nejhorší" },
      {
        p: `Cestující, kteří dostanou pokutu, mohou být nahlášeni ke zrušení víza. Zrušené vízum znamená vyhoštění z Austrálie nejbližším dostupným letem a lhůtu ${F.visaCancelExclusionYears} let, než můžete znovu podat žádost.`,
      },
      { h2: "Co se skutečně zabavuje" },
      {
        ul: [
          "Potraviny všeho druhu – i svačiny rozdávané v letadle",
          "Maso, mléčné výrobky, vejce, med a vše, co je obsahuje",
          "Čerstvé ovoce a zelenina, semena, ořechy",
          "Rostlinný materiál – dřevěné předměty, proutěné výrobky, květiny",
          "Turistická obuv, stany a sportovní vybavení se zbytky půdy nebo rostlin",
          "Vše, co se používalo při práci se zvířaty nebo ve sladké vodě",
        ],
      },
      { h2: "Před balením" },
      {
        ul: [
          "Odstraňte půdu z obuvi a vybavení doma, ne až ve frontě",
          "Potraviny před přistáním snězte nebo vyhoďte",
          "Suvenýry ze dřeva a proutí přihlaste – považují se za rizikové zboží, ne za kuriozity",
        ],
      },
      { source: { label: "Department of Agriculture, Fisheries and Forestry — Infringement notices at the airport", url: "https://www.agriculture.gov.au/biosecurity-trade/policy/legislation/compliance/infringement-notice-scheme/infringement-notices-at-the-airport" } },
      {
        note: "Před kontrolou biologické bezpečnosti jsou připraveny nádoby na odpad. Jejich použití vás nic nestojí. Být přistižen s věcí v zavazadle poté, co jste zaškrtli „Ne“, naopak ano.",
      },
    ],
  },
  {
    slug: "celni-limity",
    enSlug: "customs-allowances",
    added: ADDED,
    title: "Osvobození od cla v Austrálii: zboží, alkohol, tabák",
    description: `Dospělí mohou bez cla dovézt zboží v hodnotě ${F.customsGoodsAllowance}, ${ALCOHOL_L} litru alkoholu a ${F.customsTobaccoGrams} g tabáku. Co je nad tento rámec, musíte přihlásit.`,
    related: ["prilet-do-australie", "penize-a-spropitne", "vraceni-dane-trs", "koureni-vapovani-alkohol"],
    blocks: [
      {
        p: "Celní kontrola je samostatná kontrola, oddělená od biologické bezpečnosti. Biologická bezpečnost se ptá, zda věc představuje riziko pro Austrálii; celní kontrola se ptá, zda z ní vzniká povinnost zaplatit clo a daně. Jednou kontrolou můžete projít a druhou být zastaveni.",
      },
      { h2: "Limity osvobození" },
      {
        ul: [
          `Běžné zboží: ${F.customsGoodsAllowance}, pokud je vám ${F.customsAgeMin} let nebo více, ${F.customsGoodsAllowanceMinor}, pokud je vám méně než ${F.customsAgeMin} let`,
          `Alkohol: ${ALCOHOL_L} litru, od ${F.customsAgeMin} let`,
          `Tabák: ${F.customsTobaccoGrams} gramů v jakékoli podobě a k tomu jedno načaté balení, od ${F.customsAgeMin} let`,
        ],
      },
      { h2: "Časté omyly" },
      {
        ul: [
          "Zboží duty free zakoupené cestou do Austrálie se započítává do limitu",
          "Dárky se počítají také – rozhoduje hodnota toho, co vezete, nikoli to, co jste zaplatili za věci pro sebe",
          "Rodiny nemohou své limity vždy sčítat tak, jak předpokládají; než se na to spolehnete, ověřte si to",
        ],
      },
      { h2: "Pokud limit překročíte" },
      {
        p: "Přihlaste zboží a předložte doklady o koupi, aby bylo možné vyměřit clo a daně. Kdo nepřihlásí zboží nad rámec limitu, riskuje sankce, trestní stíhání nebo zrušení víza. Přihlásit zboží znamená pouze zaplatit to, co je splatné.",
      },
      { source: DUTY_SRC },
      {
        note: `Ohlašovací povinnost na hranici platí i pro hotovost: hotovost a platební prostředky, jako jsou cestovní šeky, v celkové hodnotě ${F.cashReportThreshold} nebo více je nutné přihlásit – jak na to, najdete na stránce o penězích a spropitném.`,
      },
    ],
  },
  {
    slug: "prace-a-studium",
    enSlug: "working-and-studying",
    added: ADDED,
    title: "Co na eVisitor není dovoleno: práce a studium delší než tři měsíce",
    description: `eVisitor je návštěvnické vízum. Práce pro australského zaměstnavatele není dovolena, studium je omezeno na ${F.studyMonths} měsíce.`,
    related: ["prilet-do-australie", "zdravotni-pece-pro-navstevniky"],
    blocks: [
      {
        p: `Protože je eVisitor zdarma a uděluje se rychle, někteří ho považují za nezávazné povolení dělat po ${F.stayMonths} měsíce cokoli. To není. Jde o návštěvnické vízum s podmínkami a tyto podmínky se vymáhají.`,
      },
      { h2: "Práce" },
      {
        p: "Nesmíte pracovat pro australského zaměstnavatele. Činnosti při obchodní návštěvě jsou něco jiného než práce: účast na jednáních, vyjednáváních nebo konferenci je zpravidla v pořádku; nechat se australskou firmou zaplatit za vykonanou práci nikoli.",
      },
      { h2: "Práce na dálku pro zaměstnavatele mimo Austrálii" },
      {
        p: "Práce na dálku pro vašeho stávajícího zaměstnavatele v zahraničí je šedá zóna, která závisí na konkrétním případu – a není to otázka, kterou by za vás měl rozhodovat srovnávací web. Pokud na odpovědi závisí vaše cesta, vyjasněte si ji před rezervací s Department of Home Affairs.",
      },
      { h2: "Studium" },
      {
        p: `Studium je omezeno na ${F.studyMonths} měsíce. Krátký kurz je v pořádku, celý semestr ne. Na delší studium potřebujete studentské vízum, o které požádáte před cestou.`,
      },
      { h2: "Proč je to důležitější, než se zdá" },
      {
        p: `Porušení podmínky víza může vést ke zrušení víza, vyhoštění a lhůtě zákazu až ${F.visaCancelExclusionYears} let. Skutečnou cenou chyby není pokuta – ale to, že se nebudete moci vrátit.`,
      },
      { source: EVISITOR_SRC },
    ],
  },
  {
    slug: "evisitor-zamitnuti",
    enSlug: "if-your-application-is-refused",
    added: ADDED,
    title: "Co se stane, když je vaše žádost o eVisitor zamítnuta?",
    description:
      "Zamítnutí mění, co máte udělat dál. Co si ověřit, čemu se vyhnout a proč je okamžité podání nové žádosti většinou chyba.",
    related: ["evisitor-caste-chyby", "evisitor-nebo-eta", "opravnene-pasy"],
    blocks: [
      {
        p: `O většině žádostí o eVisitor se rozhodne v rozmezí ${DECISION_CS}. Pokud je ta vaše zamítnuta, měli byste především pochopit proč.`,
      },
      { h2: "Nepodávejte žádost jednoduše znovu" },
      {
        p: "Kdo podá stejnou žádost znovu, obvykle dostane stejný výsledek, a řada opakovaných žádostí vám nepomůže. Přečtěte si rozhodnutí – uvádí důvod.",
      },
      { h2: "Časté důvody" },
      {
        ul: [
          "Pas není na seznamu eVisitor – správnou cestou pak může být ETA nebo návštěvnické vízum. Českého pasu se to netýká; týká se to například spolucestujících s jiným pasem.",
          "Údaje přesně neodpovídaly pasu. Jména, čísla a data je nutné zadat tak, jak jsou uvedena v pasu.",
          "Odpověď týkající se zdraví nebo trestní minulosti vyžadovala posouzení místo automatického rozhodnutí.",
        ],
      },
      { h2: "Pokud už máte rezervované lety" },
      {
        p: "Necestujte v domnění, že se to vyřeší na letišti. Bez platného víza vás na palubu nepustí. Domluvte se s leteckou společností na změně rezervace, zatímco si vyjasníte správnou žádost.",
      },
      {
        note: `Zamítnutí není totéž co zrušení. Pokud je zrušeno vízum, které již máte, může se na budoucí žádosti vztahovat lhůta zákazu až ${F.visaCancelExclusionYears} let.`,
      },
      { source: { label: "Department of Home Affairs — eVisitor (subclass 651)", url: F.officialUrl } },
    ],
  },
  {
    slug: "evisitor-pro-deti",
    enSlug: "travelling-with-children",
    added: ADDED,
    title: "Potřebují děti vlastní eVisitor?",
    description:
      "Každá cestující osoba potřebuje vlastní vízum, i kojenci. Děti nejsou kryty eVisitorem rodičů; žádost probíhá stejně.",
    related: ["prilet-do-australie", "smartgate-australie", "zdravotni-pece-pro-navstevniky"],
    blocks: [
      {
        p: "Ano. eVisitor je vázán na pas, proto každý člen rodiny potřebuje vlastní – i miminko, které letí na klíně rodiče.",
      },
      { h2: "Jak požádat pro dítě" },
      {
        p: "Žádost se podává na jméno dítěte a s vlastním pasem dítěte. Vyplnit ji za dítě může rodič nebo zákonný zástupce. I pro děti je vízum zdarma; zvláštní poplatek neexistuje.",
      },
      { h2: "Nejprve zkontrolujte pas" },
      {
        p: `Dětské pasy se často vydávají na kratší dobu než pasy pro dospělé. Pas, jehož platnost skončí během ${F.validMonths} měsíců platnosti víza, je častou příčinou pozdějších potíží, protože vízum je vázáno na pas, pro který bylo uděleno.`,
      },
      { h2: "Pokud dítě cestuje jen s jedním rodičem nebo s jinými osobami" },
      {
        p: "Austrálie se může na hranici ptát na souhlas osob s rodičovskou odpovědností. Souhlas rodiče, který necestuje, a kopie případných dokladů o péči nejsou podmínkou víza, ušetří vám ale předvídatelné zdržení.",
      },
      { source: { label: "Department of Home Affairs — eVisitor (subclass 651)", url: F.officialUrl } },
    ],
  },
  {
    slug: "novy-pas-po-udeleni",
    enSlug: "new-passport-after-approval",
    added: ADDED,
    title: "Nový pas po udělení eVisitor – co teď?",
    description:
      "Vízum je vázáno na pas, pro který bylo uděleno. Nový pas ho neruší, musíte však informovat úřad.",
    related: ["evisitor-caste-chyby", "evisitor-kontrola-stavu", "evisitor-doklady"],
    blocks: [
      {
        p: "Stává se to neustále: pas se vymění po skončení platnosti, po ztrátě nebo po změně jména – a člověk předpokládá, že vízum přišlo vniveč. Nepřišlo. Samo se však na nový pas nepřevede.",
      },
      { h2: "Co se skutečně děje" },
      {
        p: "eVisitor zůstává propojen s číslem pasu, pro který byl udělen. Letecké společnosti a hraniční systémy kontrolují pas, který předložíte. Pokud je tento pas nový, musí být propojení nejprve aktualizováno.",
      },
      { h2: "Co byste měli udělat" },
      {
        ul: [
          "Přihlaste se do ImmiAccount a otevřete svou žádost o eVisitor.",
          "Zvolte „Update details“ a poté „Change of passport details“.",
          "Zadejte údaje nového pasu a důvod změny a údaje odešlete.",
          "Podle Department of Home Affairs bude nový pas propojen s vaším stávajícím vízem do 3 pracovních dnů.",
        ],
      },
      {
        p: "Pokud změnu nelze provést v ImmiAccount – například proto, že svou žádost nemůžete do ImmiAccount importovat, nebo proto, že se v pasu změnilo datum narození –, odkazuje Home Affairs na webový formulář „New Passport Details“. Zpracování tam trvá až 14 dní.",
      },
      {
        note: "Vyřiďte to, jakmile nový pas obdržíte, ne až na letišti. To platí pro eVisitor. ETA (subclass 601) nelze převést na nový pas – držitelé ETA s novým pasem žádají o novou ETA.",
      },
      { source: { label: "Department of Home Affairs — You have a new passport", url: "https://immi.homeaffairs.gov.au/change-in-situation/passport-details" } },
    ],
  },
  {
    slug: "opravnene-pasy",
    enSlug: "eligible-passports",
    added: ADDED,
    checked: CHECKED,
    title: `Které pasy opravňují k eVisitor? ${F.eligibleCountries} zemí – a kdo využívá ETA`,
    description: `eVisitor je určen státním příslušníkům ${F.eligibleCountries} evropských zemí včetně Česka. Úplný seznam, britské pasy bez nároku a srovnání s ETA.`,
    related: ["evisitor-nebo-eta", "co-je-evisitor", "tranzit-pres-australii", "evisitor-aplikace"],
    blocks: [
      {
        p: `Zda můžete získat eVisitor (subclass 651), závisí na vašem státním občanství a pasu, který máte – nikoli na tom, kde žijete. Podle Department of Home Affairs musíte být státním příslušníkem jedné z ${F.eligibleCountries} zemí a mít platný pas této země. Česko na seznamu je.`,
      },
      { h2: `${F.eligibleCountries} zemí eVisitor` },
      {
        p: "Andorra, Belgie, Bulharsko, Česko, Dánsko, Estonsko, Finsko, Francie, Chorvatsko, Irsko, Island, Itálie, Kypr, Lichtenštejnsko, Litva, Lotyšsko, Lucembursko, Maďarsko, Malta, Monako, Německo, Nizozemsko, Norsko, Polsko, Portugalsko, Rakousko, Republika San Marino, Rumunsko, Řecko, Slovensko, Slovinsko, Spojené království (pouze British Citizen), Španělsko, Švédsko, Švýcarsko a Vatikán.",
      },
      { h2: "Pasy, které neopravňují" },
      {
        ul: [
          "U Spojeného království jsou na seznamu pouze pasy British Citizen",
          "Pasy British National (Overseas), British Dependent Territories Citizen, British Overseas Citizen, British Protected Person ani British Subject použít nelze",
          "Nelze použít cizinecký pas, průkaz totožnosti (certificate of identity) ani jiný cestovní doklad, jako je titre de voyage",
          "U Vatikánu musí pas uvádět, že jste státním příslušníkem Vatikánu (Svatého stolce)",
        ],
      },
      { h2: "Pokud váš pas na seznamu není" },
      {
        p: `ETA (subclass 601) má vlastní seznam s ${F.etaEligibleCountries} pasy. Patří k nim mimo jiné Brunej, Hongkong (zvláštní administrativní oblast Číny), Japonsko, Kanada, Malajsie, Singapur, Jižní Korea, Tchaj-wan (s výjimkou služebních a diplomatických pasů), USA a Spojené království – British National (Overseas). ETA stojí ${F.etaFee} jako servisní poplatek aplikace. Držitelé jiných pasů mohou mít nárok na návštěvnické vízum (subclass 600).`,
      },
      { h2: "Pasy na obou seznamech – Česko mezi nimi není" },
      {
        p: `Podle našeho porovnání obou oficiálních seznamů je na obou ${F.bothListsCountries} pasů. Zbývajících ${F.eligibleCountries - F.bothListsCountries} zemí eVisitor na seznamu ETA není: Bulharsko, Česko, Estonsko, Chorvatsko, Kypr, Litva, Lotyšsko, Maďarsko, Polsko, Rumunsko, Slovensko a Slovinsko. Český pas je tedy pouze na seznamu eVisitor – s českým pasem o ETA požádat nelze. U pasů z obou seznamů stránka ETA uvádí, že držitelé evropských pasů „mohou“ mít nárok na eVisitor („may be eligible“) a že žádost o něj nic nestojí.`,
      },
      { h2: "Případy, kdy Home Affairs odkazuje na jiné vízum" },
      {
        ul: [
          "Odsouzení v jakékoli zemi: Home Affairs doporučuje požádat místo toho o návštěvnické vízum (subclass 600) a upozorňuje, že vstup na eVisitor navzdory odsouzení může vést k odepření vstupu",
          "Odborná příprava v zařízení péče o děti, studium nebo příprava v oboru lékař, zubní lékař, zdravotní sestra nebo záchranář nebo pobyt ve zdravotnických zařízeních či nemocnicích: požádejte o návštěvnické vízum (subclass 600) a absolvujte zdravotní prohlídky",
          "Australští občané nemohou požádat ani o eVisitor, ani o ETA, i když mají navíc oprávněný pas – ke vstupu do Austrálie vízum nepotřebují",
          "Rodiny: pro každého člena rodiny je nutná samostatná žádost, i pro děti zapsané v pasu rodiče",
        ],
      },
      { source: EVISITOR_SRC },
      { source: ETA_SRC },
      {
        note: "Seznamy se mohou měnit. Před podáním žádosti si na oficiální stránce ověřte pas, se kterým skutečně cestujete.",
      },
    ],
    faq: [
      {
        q: "Mám pas British National (Overseas). Dostanu eVisitor?",
        a: "Ne. Pasy BN(O) jsou z eVisitor vyloučeny. Pas BN(O) je místo toho na seznamu ETA (subclass 601).",
      },
      {
        q: "Žiji v Česku, ale mám mimoevropský pas. Mám nárok?",
        a: "Ne. eVisitor vyžaduje státní občanství jedné z uvedených zemí a platný pas této země. Místo vašeho bydliště na tom nic nemění.",
      },
    ],
  },
  {
    slug: "evisitor-caste-chyby",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    title: "Jak se vyhnout chybám u eVisitor – s pokyny Department of Home Affairs",
    description:
      "Chybně zapsané jméno, nesprávný formát data, žádost podaná z Austrálie, rezervace před udělením: chyby, před kterými varuje Home Affairs.",
    related: ["evisitor-doklady", "evisitor-zamitnuti", "evisitor-zadost-krok-za-krokem", "oficialni-stranka-evisitor"],
    blocks: [
      {
        p: "eVisitor je zdarma a obvykle se uděluje rychle – to svádí k vyplnění žádosti ve spěchu. Department of Home Affairs uvádí body, které byste měli zkontrolovat. Každý z následujících bodů pochází z jeho stránky o eVisitor.",
      },
      { h2: "Před odesláním" },
      {
        ul: [
          "Vaše jméno je zapsáno stejně jako v pasu, včetně dalších křestních jmen, a nezměnila ho automatická oprava vašeho zařízení",
          "Váš pas pochází z jedné ze zemí, které mají nárok na eVisitor",
          "Datum narození je zadáno ve formátu dd/mm/yy (den/měsíc/rok)",
          "E-mailová adresa je zadána správně",
        ],
      },
      {
        p: "Home Affairs varuje: pokud je vízum uděleno s nesprávnými údaji, může dojít ke zdržení nebo vám může být odepřen vstup do Austrálie.",
      },
      { h2: "Žádost z nesprávného místa" },
      {
        p: "Při podání žádosti musíte být mimo Austrálii, a stejně tak ve chvíli, kdy se o ní rozhoduje.",
      },
      { h2: "Rezervace před udělením víza" },
      {
        p: "Home Affairs doporučuje neorganizovat cestu do Austrálie, dokud vám úřad písemně nesdělí, že vízum bylo uděleno.",
      },
      { h2: "Čekání na e-mail, který nepřichází" },
      {
        p: "Pokud do 12 hodin od podání žádosti nepřijde žádný e-mail, zkontrolujte stav své žádosti v ImmiAccount.",
      },
      { h2: "Zamlčení odsouzení" },
      {
        p: "Pokud jste byli v jakékoli zemi odsouzeni, Home Affairs doporučuje požádat místo toho o návštěvnické vízum (subclass 600). Pokud přesto žádáte o eVisitor, musíte uvést všechny trestné činy a na každou otázku odpovědět pravdivě.",
      },
      { h2: "Chyby během pobytu" },
      {
        ul: [
          "Práce: eVisitor není pracovní vízum. Placená práce pro australského zaměstnavatele není dovolena a kdo pracuje nebo pracovat zamýšlí, riskuje zrušení víza",
          "Předpoklad, že okružní plavba vynuluje délku pobytu: podle Home Affairs tomu tak není",
          "Dlouhé nebo časté pobyty: při dalším příletu se vás mohou zeptat na účel cesty a vízum může být zrušeno, pokud nejste považováni za skutečného návštěvníka",
          "Setrvání po skončení platnosti víza bez jiného víza: pak pobýváte v Austrálii nelegálně (unlawful non-citizen) a můžete být deportováni",
        ],
      },
      { h2: "Pokud spolucestující žádají o ETA" },
      {
        p: "Pro vás jako držitele českého pasu platí eVisitor – Česko na seznamu ETA není. Pokud s vámi cestuje někdo s pasem, který opravňuje k ETA, jsou důležité tři body ze stránky ETA: údaje v ETA musí přesně odpovídat pasu a Home Affairs je po udělení již nemůže změnit; nový pas ETA ukončuje a vyžaduje novou žádost; a po postoupení k dalšímu posouzení (referral) vedou další žádosti o ETA v aplikaci ke stejnému výsledku.",
      },
      { source: EVISITOR_SRC },
      { source: ETA_SRC },
      {
        note: "Pokud se po podání žádosti změní vaše telefonní číslo, e-mailová adresa, adresa nebo pas, stránka eVisitor žádá, abyste o tom úřad informovali. Postupujte podle kroků uvedených na této stránce.",
      },
    ],
  },
  {
    slug: "tranzit-pres-australii",
    enSlug: "transit",
    added: ADDED,
    checked: CHECKED,
    title: `Tranzit přes Austrálii: pravidlo ${F.twovHours} hodin a tranzitní vízum`,
    description: `I při tranzitu potřebujete vízum nebo povolení. Kdy stačí eVisitor, pravidlo ${F.twovHours} hodin bez víza a ${F.transitVisaHours}hodinové tranzitní vízum.`,
    related: ["opravnene-pasy", "tekutiny-v-prirucnim-zavazadle", "letiste-v-australii", "evisitor-nebo-eta"],
    blocks: [
      {
        p: "Department of Home Affairs jasně uvádí, že všichni cizinci potřebují ke vstupu do Austrálie vízum nebo povolení – i při krátkých pobytech a při tranzitu bez opuštění letiště. Toto povolení lze získat třemi způsoby.",
      },
      { h2: "1. Už máte eVisitor (nebo na něj máte nárok)" },
      {
        p: "Home Affairs uvádí eVisitor, ETA, návštěvnické vízum a APEC Business Travel Card mezi víza, která umožňují tranzit přes Austrálii; umožňují také delší pobyt. Pokud vaše cesta zahrnuje mezipřistání v Austrálii, eVisitor ho pokrývá.",
      },
      { h2: "2. Tranzit bez víza (TWOV)" },
      {
        p: "Bez víza můžete přestupovat jen tehdy, jsou-li splněny všechny následující podmínky:",
      },
      {
        ul: [
          "Do Austrálie přilétáte letadlem",
          `Máte potvrzenou letenku, se kterou Austrálii opustíte letecky do třetí země do ${F.twovHours} hodin od příletu`,
          "Máte platný cestovní doklad pro vstup do cílové země",
          "Před navazujícím letem nemusíte z žádného důvodu procházet pasovou kontrolou ani opouštět tranzitní prostor",
          "Máte pas země, která je na seznamu TWOV",
        ],
      },
      {
        p: "Podle našeho porovnání obou oficiálních seznamů je každá země ze seznamu eVisitor také na seznamu TWOV, který navíc zahrnuje další země. Home Affairs upozorňuje, že tyto informace neplatí pro osoby bez státní příslušnosti a uprchlíky.",
      },
      { h2: "Pokud musíte projít pasovou kontrolou" },
      {
        p: "Jako časté důvody, proč musíte projít pasovou kontrolou, uvádí Home Affairs vyzvednutí a opětovné odbavení zavazadel a navazující let z jiného terminálu – a k tomu potřebujete vízum. Pokud si nejste jisti, zda máte nárok na TWOV, doporučuje Home Affairs pro jistotu požádat o vízum.",
      },
      { h2: "3. Tranzitní vízum (subclass 771)" },
      {
        ul: [
          `Pro tranzit přes Austrálii v délce nejvýše ${F.transitVisaHours} hodin`,
          "Zdarma",
          "Pro každou cestující osobu je nutná samostatná žádost, i pro miminka zapsaná v pasu rodiče",
          "Při podání žádosti i při rozhodnutí musíte být mimo Austrálii",
        ],
      },
      {
        note: "Home Affairs varuje: pokud již máte vízum do Austrálie, udělení tranzitního víza vaše jiné vízum pravděpodobně ukončí. eVisitor tranzit již umožňuje.",
      },
      { source: { label: "Department of Home Affairs — Transit visa (subclass 771)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/transit-771" } },
      { source: { label: "Department of Home Affairs — Travellers eligible to transit without a visa", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/transit-771/travellers-eligible-to-transit-without-visa" } },
      { source: { label: "Department of Home Affairs — Transit facilities at Australian airports", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/transit-771/transit-facilities-at-australian-airports" } },
    ],
    faq: [
      {
        q: "Mezi dvěma lety čekám v Sydney 10 hodin. Mohu přestoupit bez víza?",
        a: `Ne v rámci TWOV, protože k tomu potřebujete potvrzený navazující let do ${F.twovHours} hodin od příletu. Potřebujete vízum – s českým pasem eVisitor – nebo tranzitní vízum (subclass 771).`,
      },
      {
        q: "Má každé letiště tranzitní prostor?",
        a: "Home Affairs zveřejňuje stránku o tranzitních zařízeních na australských letištích. Prohlédněte si ji a na letiště, které využíváte, se zeptejte své letecké společnosti.",
      },
    ],
  },
  {
    slug: "evisitor-aplikace",
    enSlug: "australian-eta-app",
    added: ADDED,
    checked: CHECKED,
    title: "Existuje aplikace eVisitor? Ne – Australian ETA App slouží jen pro ETA",
    description: `O eVisitor žádáte online v ImmiAccount. Australian ETA App slouží pouze pro ETA (subclass 601) a stojí ${F.etaFee} jako servisní poplatek. Český pas na seznamu ETA není.`,
    related: ["evisitor-nebo-eta", "evisitor-zadost-krok-za-krokem", "oficialni-stranka-evisitor", "opravnene-pasy"],
    blocks: [
      {
        p: "Pro eVisitor žádná aplikace neexistuje. Průvodce eVisitor od Home Affairs uvádí, že žádost podáváte online přes ImmiAccount a tam také kontrolujete její stav. Státní aplikace, kterou najdete v obchodech s aplikacemi – Australian ETA App –, je určena pro jiné vízum: Electronic Travel Authority (subclass 601).",
      },
      { h2: "Kdo musí používat Australian ETA App" },
      {
        p: `Podle Home Affairs musí držitelé pasu, který opravňuje k ETA, žádat o ETA přes Australian ETA App. Za ETA se neplatí poplatek za žádost o vízum, za používání aplikace však nevratný servisní poplatek ${F.etaFee}. Kdo aplikaci použít nemůže, může podle Home Affairs požádat přes ImmiAccount o jiné vhodné vízum; držitelé evropských pasů mohou mít nárok na eVisitor, za který se poplatek za žádost neplatí.`,
      },
      { h2: "O aplikaci" },
      {
        ul: [
          "Vydavatel: Department of Home Affairs (v App Store uveden jako poskytovatel)",
          "Stažení z Apple App Store a Google Play je zdarma; App Store uvádí iOS 17.6 nebo novější",
          "Potřebujete chytrý telefon s fotoaparátem, zapnutým NFC a zapnutými polohovými službami, platnou e-mailovou adresu a platební prostředek na servisní poplatek",
        ],
      },
      { h2: "Co v aplikaci uděláte" },
      {
        ul: [
          "Naskenujete pas, aby se automaticky vyplnilo jméno, datum narození, číslo pasu a další údaje",
          "Stejným telefonem pořídíte svou živou fotografii; spustí se automaticky, když ovál na obrazovce zezelená",
          "Odpovíte na otázky, zaplatíte servisní poplatek a žádost odešlete",
          "Rodiny, které žádají na stejném zařízení, mohou žádosti odeslat a zaplatit společně",
          "Se žádostí vám může někdo pomoci, musí však být přitom osobně s vámi",
          "Funkce „Visa check“ v aplikaci zobrazuje stav vaší žádosti",
        ],
      },
      { source: ETA_SRC },
      { source: EVISITOR_SRC },
      { source: { label: "Department of Home Affairs — ETA and AIA video guides", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/eta-and-aia-video-guides" } },
      { source: { label: "App Store — AustralianETA", url: "https://apps.apple.com/au/app/australianeta/id1527982364" } },
      { source: { label: "Google Play — AustralianETA", url: "https://play.google.com/store/apps/details?id=au.gov.homeaffairs.eta" } },
      {
        note: `Český pas je na seznamu eVisitor, nikoli na seznamu ETA – aplikaci tedy nepotřebujete a s českým pasem v ní žádost podat nelze. Požádejte v ImmiAccount – tam eVisitor stojí ${F.fee}.`,
      },
    ],
  },
  {
    slug: "oficialni-stranka-evisitor",
    enSlug: "official-site",
    added: ADDED,
    checked: CHECKED,
    title: "Oficiální stránkou eVisitor je ImmiAccount: jak ji poznat a vyhnout se podvodům",
    description:
      "Home Affairs označuje ImmiAccount za jedinou oficiální webovou stránku pro žádosti o australská víza. Oficiální adresy a varování úřadu před podvody.",
    related: ["evisitor-zadost-krok-za-krokem", "evisitor-cena", "evisitor-kontrola-stavu", "evisitor-caste-chyby"],
    blocks: [
      {
        p: "Department of Home Affairs označuje ImmiAccount za svůj imigrační portál a za „the only official website to use when applying for an Australian visa“ – jedinou oficiální webovou stránku pro podání žádosti o australské vízum. Formulář žádosti o eVisitor se nachází v ImmiAccount.",
      },
      { h2: "Oficiální adresy" },
      {
        ul: [
          "Informace o eVisitor: immi.homeaffairs.gov.au",
          "Přihlášení do ImmiAccount a žádosti: online.immi.gov.au",
          "Australian ETA App (pouze pro ETA): vydává Department of Home Affairs",
        ],
      },
      { h2: "Kolik stojí oficiální cesta" },
      {
        p: "Home Affairs píše: „The eVisitor is free.“ Na oficiální stránce se poplatek za žádost neplatí.",
      },
      { h2: "Varování Home Affairs před podvody" },
      {
        ul: [
          "E-mail, který se vydává za zprávu od Department of Home Affairs, ale jehož adresa nekončí na .gov.au, je podvod",
          "Pokud po vás někdo požaduje dodatečný poplatek za vydání víza (někdy nazývaný „CIS charge“), přerušte kontakt – australská vláda za vydání víz žádné dodatečné poplatky nevybírá",
          "Kdo vám nedovolí nahlédnout do vaší žádosti v ImmiAccount, něco před vámi skrývá",
          "Dopis o udělení víza, které v systému VEVO (Visa Entitlement Verification Online) nenajdete, je pravděpodobně padělaný",
          "Zaměstnanci Home Affairs se po telefonu vždy představí jménem a nikdy se neptají na údaje platební karty ani na hesla",
          "Obracejte se pouze na oficiální místa australské vlády: webové stránky Home Affairs, Australian Biometric Collection Centres nebo australské velvyslanectví, vysoký komisariát či konzulát ve vaší zemi",
        ],
      },
      { h2: "Pokud za vás žádá někdo jiný" },
      {
        p: "ImmiAccount si může založit sám žadatel, člen rodiny jeho jménem nebo přítel, který se žádostí pomáhá. Home Affairs upozorňuje, že v Austrálii je zakázáno pomáhat za úplatu v imigračních záležitostech, pokud dotyčný není registrovaným migračním agentem (Migration Agent) nebo advokátem s oprávněním v Austrálii – a že za ověření podmínek víza zůstáváte odpovědní vy, i když žádost podává někdo jiný.",
      },
      { source: { label: "Department of Home Affairs — How to avoid being scammed", url: "https://immi.homeaffairs.gov.au/help-support/visa-scams/what-you-need-to-know" } },
      { source: { label: "Department of Home Affairs — Visa scams", url: "https://immi.homeaffairs.gov.au/help-support/visa-scams" } },
      { source: { label: "Department of Home Affairs — Applying online in ImmiAccount", url: "https://immi.homeaffairs.gov.au/help-support/applying-online-or-on-paper/online" } },
      { source: { label: "Department of Home Affairs — Who can help with your application", url: "https://immi.homeaffairs.gov.au/help-support/who-can-help-with-your-application/overview" } },
      { source: EVISITOR_SRC },
      {
        note: "Tento web je nezávislý průvodce, nikoli vládní stránka. Nepřijímáme žádosti ani platby.",
      },
    ],
  },
  {
    slug: "cestovni-povoleni-srovnani",
    enSlug: "travel-authorisations-compared",
    added: ADDED,
    title: "Jaké cestovní povolení potřebujete? NZeTA, eVisitor, K-ETA, ESTA a další ve srovnání",
    description:
      "Podobné názvy, zcela odlišná pravidla. Který systém platí pro kterou destinaci, kolik stojí a jaké chyby vznikají záměnou.",
    related: ["evisitor-nebo-eta", "opravnene-pasy", "evisitor-cena"],
    blocks: [
      {
        p: "Elektronická cestovní povolení se zvenčí zdají zaměnitelná. Nejsou. Každá země provozuje vlastní systém s vlastním seznamem oprávněných zemí, vlastní cenou a vlastní představou o tom, čím dokument vlastně je – některá jsou víza, jiná výslovně ne.",
      },
      {
        p: "Tato stránka ukazuje, co je co. Pro Austrálii a český pas je to eVisitor – a je zdarma.",
      },
      {
        note: "Jedno pravidlo platí všude: žádáte na vlastní webové stránce dané vlády a žádná agentura rozhodnutí neurychlí. Weby, které účtují násobek oficiálního poplatku, za vás vyplní stejný formulář.",
      },
      { h2: "Austrálie – eVisitor, nebo ETA" },
      {
        p: `eVisitor (subclass 651) je vízum a je zdarma. Cestující, jejichž pas není na seznamu eVisitor, využívají místo něj ETA (subclass 601), která stojí ${F.etaFee} a žádá se o ni v oficiální aplikaci. Obě umožňují pobyty až na ${F.stayMonths} měsíce a platí ${F.validMonths} měsíců. Česko je pouze na seznamu eVisitor – s českým pasem ETA nepřichází v úvahu.`,
      },
      { h2: "Nový Zéland – NZeTA" },
      {
        p: "Cestovní povolení před odjezdem pro pasy zemí bez vízové povinnosti, nikoli vízum. Cena se skládá ze dvou částí: poplatku za žádost a samostatného poplatku na ochranu přírody a cestovní ruch – proto se uváděné celkové částky podle zdroje liší.",
      },
      { h2: "Jižní Korea – K-ETA" },
      {
        p: "Mnoho státních příslušností je v současnosti od K-ETA dočasně osvobozeno. První otázkou proto je, zda ji vůbec potřebujete – a teprve potom, jak o ni požádat.",
      },
      { h2: "Spojené království – ETA" },
      {
        p: "Platí pro návštěvy až na 6 měsíců ve Spojeném království, na Jersey, Guernsey a ostrově Man. GOV.UK uvádí cenu £20. Žádá se přes oficiální službu.",
      },
      { source: { label: "GOV.UK — Apply for an electronic travel authorisation (ETA)", url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta" } },
      { h2: "USA – ESTA, a Kanada – eTA" },
      {
        p: "Obě země provozují podobné systémy pro cestující bez vízové povinnosti. Jejich poplatky zde neuvádíme, protože jsme v době psaní této stránky nemohli aktuální částky ověřit v oficiálních zdrojích – a zastaralá cena je horší než žádná. Ověřte si je přímo na oficiálních stránkách, a jen tam.",
      },
      {
        ul: [
          "USA: esta.cbp.dhs.gov",
          "Kanada: canada.ca (Immigration, Refugees and Citizenship Canada)",
        ],
      },
      { h2: "Chyby, které skutečně stojí peníze" },
      {
        ul: [
          "Předpoklad, že jedno povolení pokrývá cestu několika zeměmi. Každou destinaci je třeba posoudit zvlášť, i mezipřistání, při kterém opouštíte letiště.",
          "Předpoklad, že jde o vízum. Některá povolení vízem jsou, jiná ne – a tento rozdíl rozhoduje o tom, co smíte na místě dělat.",
          "Předpoklad, že uvedená cena je konečná. Několik systémů vybírá dodatečný poplatek nebo účtuje jinou částku podle způsobu podání žádosti.",
          "Žádost přes placeného zprostředkovatele v domnění, že to bude rychlejší. Je to stejný formulář a stejné rozhodnutí.",
        ],
      },
      { h2: "Ověřte si svůj vlastní pas, ne shrnutí" },
      {
        p: "Seznamy oprávněných zemí se mění a kdo má dva pasy, často dostane dvě různé odpovědi. Každý z uvedených systémů nabízí oficiální ověření. Použijte ho pro pas, se kterým skutečně cestujete.",
      },
    ],
  },
];
