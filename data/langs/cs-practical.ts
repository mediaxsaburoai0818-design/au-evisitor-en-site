import { FACTS as F } from "./_schema";
import type { PracticalPack } from "./_schema";

/**
 * チェコ語 – 入国後の実用ページ（data/pages-practical.ts / de-practical.ts の翻訳、2026-12-19）。
 * 読者: チェコ旅券の保有者（eVisitor 対象国＝申請可）。文体: 丁寧（vy／非人称）。
 * ⚠️ 数値は F 経由のみ。事実は変えず言語だけ変える。
 * ⚠️ チェコは豪州と Reciprocal Health Care Agreement を結んでいない（対象11か国に含まれない）→ 健康ページの結論は「協定なし＝旅行保険を推奨」。
 * ⚠️ ドイツ/オーストリア/スイス固有の記述は削除・中立化済み。SmartGate 画面の言語一覧にチェコ語は無い（英語原文どおり、追記しない）。
 */

const CHECKED = "12. října 2026";
/** Datum ověření stránek doplněných 2026-11-15 (anglicky: 15 November 2026) */
const CHECKED_NOV = "15. listopadu 2026";
/** Český zápis = F.seqFlatFare („50 cent“) */
const SEQ_FLAT_FARE = "50 centů";
/** Český desetinný zápis limitu alkoholu v krvi (z F.bacLimit) */
const BAC = String(F.bacLimit).replace(".", ",");
const ADDED = "2026-12-19";

export const csPractical: PracticalPack = {
  ui: { faq: "Časté otázky", source: "Zdroj", related: "Související témata" },
  articles: [
    {
      slug: "prilet-do-australie",
      enSlug: "arriving-in-australia",
      added: ADDED,
      title: "Přílet do Austrálie: praktický průvodce pro cestující s eVisitor",
      description:
        "Vízum vás dostane do letadla. Co následuje potom – SmartGate, hotovost, vrácení daně, zdraví, řízení auta, nouzové situace – ověřeno v úředních zdrojích.",
      checked: CHECKED,
      practical: false,
      related: ["smartgate-australie", "penize-a-spropitne", "zdravotni-pece-pro-navstevniky"],
      blocks: [
        {
          p: `eVisitor (případně ETA, pokud váš pas na seznamu pro eVisitor není) odpovídá jen na jednu otázku: zda smíte odcestovat do Austrálie a pokaždé tam zůstat až ${F.stayMonths} měsíce. Neříká nic o tom, co se děje na letišti, co smíte dovézt, jak platit ani co dělat, když se něco pokazí. Tomu se věnují tyto stránky. Každá z nich byla ověřena u příslušného australského úřadu a obsahuje na něj odkaz.`,
        },
        { h2: "Na hranici" },
        { links: ["letiste-v-australii", "smartgate-australie", "otazky-na-hranici", "biologicka-bezpecnost-australie", "celni-limity", "leky-na-cesty", "tranzit-pres-australii"] },
        { h2: "Peníze" },
        { links: ["penize-a-spropitne", "vraceni-dane-trs"] },
        { h2: "Na cestách a na telefonu" },
        { links: ["verejna-doprava", "rizeni-auta-v-australii", "telefon-a-sim-karta", "zasuvky-a-napeti", "svatky-v-australii"] },
        { h2: "Zdraví a bezpečnost" },
        { links: ["zdravotni-pece-pro-navstevniky", "tisnova-cisla-australie", "koureni-vapovani-alkohol"] },
        { h2: "Zpáteční let" },
        { links: ["tekutiny-v-prirucnim-zavazadle", "evisitor-platnost-a-pobyt", "odjezd-a-opetovny-vstup"] },
        {
          note: "Austrálie nemá celostátní systém městské hromadné dopravy – každé město má vlastní kartu a vlastní tarifní pravidla. Naše stránka o veřejné dopravě pokrývá Sydney, jihovýchodní Queensland a Perth. Informace o Melbourne, Adelaide a dalších městech najdete u dopravce nebo dopravního úřadu daného města.",
        },
      ],
    },
    {
      slug: "smartgate-australie",
      enSlug: "smartgate-australia",
      added: ADDED,
      title: `SmartGate v Austrálii: kdo jej může použít (od ${F.smartgateMinAge} let) a co je stále potřeba`,
      description: `Brány SmartGate při příletu jsou v rámci zkušebního provozu ABF k dispozici cestujícím od ${F.smartgateMinAge} let s jakýmkoli platným pasem. Papírová příletová karta stále platí.`,
      checked: CHECKED,
      practical: true,
      related: ["prilet-do-australie", "leky-na-cesty", "tekutiny-v-prirucnim-zavazadle"],
      blocks: [
        {
          p: `SmartGate jsou automatické brány pasové kontroly Australian Border Force (ABF) na velkých mezinárodních letištích v Austrálii. Při příletu brána načte pas, pořídí fotografii a porovná s ní obličej cestujícího. Pokud vše souhlasí, vytiskne lístek a můžete pokračovat.`,
        },
        { h2: "Kdo může používat brány SmartGate při příletu" },
        {
          ul: [
            "Máte platný cestovní pas",
            `Měříte alespoň ${F.smartgateMinHeight}`,
            `Je vám alespoň ${F.smartgateMinAge} let`,
            `Děti mladší ${F.smartgateAccompanyUnder} let musí být v doprovodu rodiče nebo zákonného zástupce`,
          ],
        },
        {
          p: `Dříve byl nutný elektronický pas (se symbolem čipu na obálce). ABF nyní zkušebně zpřístupňuje brány SmartGate při příletu pro všechny pasy, takže může fungovat i pas bez čipu. ABF nezveřejňuje seznam státních příslušností: uvedená kritéria se týkají pasu a cestujícího, nikoli státu, který pas vydal.`,
        },
        {
          note: `eVisitor a SmartGate jsou dvě různé věci. Vízum vám umožňuje nastoupit do letadla a vstoupit do země; SmartGate je pouze způsob, jakým se kontroluje váš pas. Použití brány nemění podmínky vašeho víza.`,
        },
        { h2: "Incoming Passenger Card stále platí" },
        {
          p: `Většina cestujících musí vyplnit papírovou příletovou kartu, Incoming Passenger Card (IPC). Rozdává se v letadle nebo v terminálu a vyplňuje se anglicky. ABF zveřejňuje přeložené vzorové karty v několika jazycích, aby byly otázky srozumitelnější, kartu odevzdávanou na hranici však vyplňujete anglicky.`,
        },
        {
          p: `Při odchodu odevzdáte lístek ze SmartGate a Incoming Passenger Card úředníkovi Border Force nebo kontrole biologické bezpečnosti. Digitální alternativou je Australia Travel Declaration: podle ABF (stav k 15. listopadu 2026) je její online formulář k dispozici pouze pro lety přilétající na Western Sydney International Airport; pokud přilétáte na jiné australské letiště, nevyplňujte jej. Ověřte si informace ABF pro své letiště příletu.`,
        },
        { source: { label: "Australian Border Force — Australia Travel Declaration", url: "https://www.abf.gov.au/entering-and-leaving-australia/australia-travel-declaration" } },
        { h2: "Jazyky na obrazovkách" },
        {
          p: `Obrazovky bran SmartGate při příletu jsou v angličtině a nabízejí ${F.smartgateArrivalLanguages} dalších jazyků, mimo jiné němčinu, nizozemštinu, francouzštinu, italštinu, španělštinu, korejštinu a zjednodušenou i tradiční čínštinu. Brány SmartGate při odletu zobrazují angličtinu, japonštinu, korejštinu a mandarínštinu.`,
        },
        { h2: "Při odletu" },
        {
          p: `Brány SmartGate při odletu mohou používat všichni cestující s platným strojově čitelným pasem. To neplatí, pokud cestujete s někým, kdo potřebuje pomoc při plnění pokynů – například s kojencem nebo malým dítětem.`,
        },
        { source: { label: "Australian Border Force (ABF) — Kdo může používat brány SmartGate při příletu", url: "https://www.abf.gov.au/entering-and-leaving-australia/smartgate/arrivals/who-can-use-smartgates" } },
        { source: { label: "Australian Border Force (ABF) — SmartGate při odletu", url: "https://www.abf.gov.au/entering-and-leaving-australia/smartgate/departures" } },
        { source: { label: "Australian Border Force (ABF) — Incoming Passenger Card", url: "https://www.abf.gov.au/entering-and-leaving-australia/crossing-the-border/at-the-border/incoming-passenger-card-(ipc)" } },
      ],
      faq: [
        {
          q: "Mohou občané České republiky používat SmartGate?",
          a: `ABF nezveřejňuje seznam státních příslušností. Brány SmartGate při příletu jsou k dispozici cestujícím s platným pasem, kterým je alespoň ${F.smartgateMinAge} let a kteří měří alespoň ${F.smartgateMinHeight}; ABF je nyní zkušebně zpřístupňuje pro všechny pasy.`,
        },
        {
          q: "Potřebuji Incoming Passenger Card, i když použiji SmartGate?",
          a: "Ano. Lístek ze SmartGate odevzdáte při odchodu spolu s vyplněnou Incoming Passenger Card. Kartu je nutné vyplnit anglicky.",
        },
        {
          q: "Může pětileté dítě použít SmartGate?",
          a: `Ne. Pro použití bran SmartGate při příletu musí být cestujícímu alespoň ${F.smartgateMinAge} let. Rodiny s mladšími dětmi odbaví úředník.`,
        },
      ],
    },
    {
      slug: "tekutiny-v-prirucnim-zavazadle",
      enSlug: "airport-security-liquids",
      added: ADDED,
      title: `Tekutiny na letech z Austrálie: pravidlo ${F.lagsContainer} a limit pro prášky`,
      description: `Mezinárodní lety z Austrálie: tekutiny, aerosoly a gely v nádobách do ${F.lagsContainer} v průhledném sáčku. Omezeny jsou také prášky.`,
      checked: CHECKED,
      practical: true,
      related: ["vraceni-dane-trs", "leky-na-cesty", "prilet-do-australie"],
      blocks: [
        {
          p: `Austrálie omezuje tekutiny, aerosoly, gely a některé prášky v příručním zavazadle na mezinárodních letech. Limity se nevztahují na odbavená zavazadla ani na většinu vnitrostátních letů.`,
        },
        { h2: "Kdy limity platí" },
        {
          ul: [
            "Při odletu z Austrálie mezinárodním letem",
            "Při přestupu v Austrálii na cestě z jedné země do jiné",
            "Na vnitrostátním úseku letu, který odlétá z mezinárodního terminálu v Austrálii",
            "Před nástupem na let do Austrálie v posledním přístavu před Austrálií",
          ],
        },
        { h2: "Tekutiny, aerosoly a gely" },
        {
          ul: [
            `Každá nádoba smí mít nejvýše ${F.lagsContainer} (nebo 100 g) – větší nádoba není povolena, i když je naplněna jen částečně`,
            `Všechny nádoby se musí vejít do průhledného, opakovaně uzavíratelného plastového sáčku, jehož čtyři strany měří dohromady nejvýše ${F.lagsBagPerimeterCm} cm (například 20 × 20 cm)`,
            "Jeden sáček na osobu; můžete nést i sáčky osob, o které pečujete, včetně dětí",
            "Aerosoly musí mít víčko nebo pojistku",
          ],
        },
        {
          p: `Pomazánky a měkké potraviny se počítají jako tekutiny nebo gely. Úřední seznam uvádí Vegemite, arašídové máslo, med a jogurt – suvenýry, které cestujícím při kontrole často způsobí potíže.`,
        },
        { h2: "Prášky" },
        {
          p: `Anorganické prášky – například sůl, solné peelingy, písek a některé pudry – musí být v nádobách do ${F.powderLimit} a jejich celkové množství na osobu nesmí překročit ${F.powderLimit}. Organické prášky, jako je kojenecké mléko, káva, proteinové nápoje, mouka, koření a cukr, omezeny nejsou. Při kontrole může být nutné prášky ukázat zvlášť.`,
        },
        { h2: "Výjimky" },
        {
          ul: [
            "Potřeby pro kojence v přiměřeném množství",
            "Léky na předpis i volně prodejné léky potřebné během letu – může být vyžadován doklad, např. lékařské potvrzení",
            "Zdravotnické prostředky a zdravotnické vybavení",
          ],
        },
        { h2: "Duty-free" },
        {
          p: `Tekutiny zakoupené v letištních obchodech duty-free musí zůstat v zapečetěném bezpečnostním sáčku, do kterého byly zabaleny, spolu s dokladem o koupi.`,
        },
        { source: { label: "Department of Home Affairs (TravelSECURE) — Co smíte a nesmíte vzít s sebou", url: "https://www.homeaffairs.gov.au/about-us/what-we-do/travelsecure/security-screening-at-airports/what-you-can-and-cant-bring" } },
      ],
      faq: [
        {
          q: "Platí limity pro tekutiny i na vnitrostátních letech v Austrálii?",
          a: "Na většině vnitrostátních letů ne. Platí však na vnitrostátním úseku letu, který odlétá z mezinárodního terminálu.",
        },
        {
          q: "Mohu si vzít sklenici Vegemite do příručního zavazadla?",
          a: `Pouze v nádobě do ${F.lagsContainer} v sáčku na tekutiny. Větší sklenice patří do odbaveného zavazadla.`,
        },
        {
          q: "Je kojenecké mléko omezeno?",
          a: "Sušené kojenecké mléko je organický prášek a omezeno není. Potřeby pro kojence v přiměřeném množství jsou z limitů pro tekutiny vyňaty.",
        },
      ],
    },
    {
      slug: "penize-a-spropitne",
      enSlug: "money-and-tipping",
      added: ADDED,
      title: "Peníze v Austrálii: hotovost, poplatky za platbu kartou, GST a spropitné",
      description: `Ceny zahrnují ${F.gstPercent}% GST, příplatky za platbu kartou jsou od 1. října 2026 zakázány, spropitné je dobrovolné. Hotovost od ${F.cashReportThreshold} je nutné ohlásit.`,
      checked: CHECKED,
      practical: true,
      related: ["vraceni-dane-trs", "telefon-a-sim-karta", "svatky-v-australii"],
      blocks: [
        {
          p: `V Austrálii se platí australským dolarem (AUD). Několik pravidel je dobré znát ještě před prvním nákupem – jedno z nich se nedávno změnilo.`,
        },
        { h2: "Cena na cenovce zahrnuje daň" },
        {
          p: `Goods and Services Tax (GST, obdoba DPH) činí ${F.gstPercent} % a obchody musí uvádět celkovou cenu včetně GST. Částka na cenovce je částka, kterou zaplatíte u pokladny.`,
        },
        { h2: "Konec příplatků za platbu kartou" },
        {
          p: `Od 1. října 2026 už obchodníci nesmějí účtovat poplatek za platbu kartami Visa, Mastercard, American Express ani eftpos – bez ohledu na to, zda jde o kreditní, debetní nebo předplacenou kartu. Dříve mnoho kaváren a taxíků při platbě kartou připočítávalo procenta. Pokud vám nyní někdo poplatek za kartu připočte, zeptejte se proč.`,
        },
        {
          note: "Víkendové a sváteční příplatky jsou něco jiného a jsou nadále povoleny – některé kavárny a restaurace je účtují v neděli a o svátcích. Vaše vlastní banka si navíc může účtovat poplatek za zahraniční transakce; to je věc mezi vámi a vaší bankou.",
        },
        { h2: "Spropitné" },
        {
          p: `Podle Tourism Australia je spropitné dobrovolné a na většině míst se neočekává. V lepších restauracích je zvykem nechat za dobrou obsluhu přibližně 10 %. Když v kavárně nebo v taxíku spropitné nedáte, nikoho tím neurazíte.`,
        },
        { h2: `Hotovost od ${F.cashReportThreshold} je nutné ohlásit` },
        {
          p: `Horní hranice částky, kterou smíte do Austrálie dovézt nebo z ní vyvézt, neexistuje. Pokud však máte u sebe hotovost a platební prostředky, jako jsou cestovní šeky, šeky nebo peněžní poukázky – v jakékoli měně – v celkové hodnotě ${F.cashReportThreshold} nebo více, musíte to ohlásit při příjezdu i při odjezdu.`,
        },
        {
          ul: [
            "Hlášení podáte před celní kontrolou prostřednictvím online formuláře AUSTRAC; potvrzení si uschovejte",
            "Pokud online formulář použít nemůžete, papírový formulář vydá Border Force nebo policie",
            "Otázka 5 na Incoming Passenger Card se týká téhož",
            "Hlášení je bezplatné. Rozdělování hotovosti mezi více cestujících, aby se částka dostala pod limit, je nezákonné",
          ],
        },
        { source: { label: "AUSTRAC — Přeprava peněz přes mezinárodní hranice", url: "https://www.austrac.gov.au/individuals/moving-money-across-international-borders" } },
        { source: { label: "ACCC — Příplatky za platbu kartou (card surcharges)", url: "https://www.accc.gov.au/consumers/pricing/card-surcharges" } },
        { source: { label: "Tourism Australia — Základní fakta o Austrálii", url: "https://www.australia.com/en/facts-and-planning/about-australia/key-facts-about-australia.html" } },
      ],
      faq: [
        {
          q: `Je zakázáno dovézt do Austrálie ${F.cashReportThreshold} nebo více?`,
          a: `Ne. Horní hranice neexistuje. Částky od ${F.cashReportThreshold} v hotovosti a podobných platebních prostředcích je pouze nutné ohlásit.`,
        },
        {
          q: "Mohou obchody stále účtovat poplatek za platbu kartou?",
          a: `U karet Visa, Mastercard, American Express a eftpos od 1. října 2026 ne. Víkendové a sváteční příplatky jsou něco jiného a jsou nadále povoleny.`,
        },
        {
          q: "Dává se v Austrálii spropitné?",
          a: "Je to dobrovolné. V lepších restauracích je zvykem přibližně 10 %; jinde se to neočekává.",
        },
      ],
    },
    {
      slug: "vraceni-dane-trs",
      enSlug: "tourist-refund-scheme",
      added: ADDED,
      title: `Tourist Refund Scheme (TRS): vrácení GST při odletu (od ${F.trsMinSpend})`,
      description: `Od ${F.trsMinSpend} u jednoho prodejce během ${F.trsDays} dnů před odletem, zboží u sebe, žádost na letišti nejpozději ${F.trsCutoffMinutes} minut před odletem.`,
      checked: CHECKED,
      practical: true,
      related: ["penize-a-spropitne", "tekutiny-v-prirucnim-zavazadle", "prilet-do-australie"],
      blocks: [
        {
          p: `Návštěvníci si mohou nechat vrátit GST – a u vína také Wine Equalisation Tax (WET) – za zboží koupené v Austrálii, které při odjezdu vyvážejí. Tourist Refund Scheme (TRS) zajišťuje Australian Border Force na letišti v den odletu.`,
        },
        { h2: "Podmínky" },
        {
          ul: [
            `Utratili jste ${F.trsMinSpend} nebo více (včetně GST) u jedné firmy – pod jedním číslem ABN (australské identifikační číslo firmy). Může jít o více faktur téže firmy`,
            `Zboží jste koupili během ${F.trsDays} dnů před odjezdem z Austrálie`,
            "Máte originály daňových dokladů (tax invoices). Doklady na částku od AUD 1,000 musí obsahovat jméno kupujícího",
            "Zboží máte při odjezdu u sebe – nesmí být odesláno poštou ani jako náklad",
          ],
        },
        { h2: "Žádost na letišti" },
        {
          p: `V den odletu předložte u přepážky TRS pas, palubní vstupenku, zboží a originály dokladů, a to nejpozději ${F.trsCutoffMinutes} minut před plánovaným odletem. ABF doporučuje být tam ${F.trsArriveMinutes} minut před odletem, protože ve špičce bývají dlouhé fronty.`,
        },
        {
          ul: [
            "Žádost nelze podat online, před dnem odletu ani na vnitrostátním letišti",
            "Vrácení v hotovosti není možné – peníze přijdou na kreditní kartu (Amex, Diners, JCB, Mastercard, UnionPay nebo Visa) nebo na australský bankovní účet, obvykle do 60 dnů",
            "Oficiální aplikace TRS uloží údaje a doklady jako QR kód, což urychlí vyřízení u přepážky; osobní podání žádosti však nenahrazuje",
          ],
        },
        { h2: "Co se nevrací" },
        {
          ul: [
            "Služby – ubytování, výlety, taxi, pronájem aut",
            "Zboží zcela nebo částečně spotřebované v Austrálii, včetně jídla, nápojů, parfémů a doplňků stravy",
            "Alkohol jiný než víno s obsahem alkoholu pod 22 % a dále tabák",
            "Dárkové karty a poukázky a zboží zasílané domů",
          ],
        },
        { source: { label: "Australian Border Force (ABF) — Tourist Refund Scheme", url: "https://www.abf.gov.au/entering-and-leaving-australia/tourist-refund-scheme" } },
        { source: { label: "Australian Border Force (ABF) — Podání žádosti", url: "https://www.abf.gov.au/entering-and-leaving-australia/tourist-refund-scheme/making-the-claim" } },
      ],
      faq: [
        {
          q: `Mohu sčítat účtenky z různých obchodů, abych dosáhl(a) ${F.trsMinSpend}?`,
          a: `Ne. ${F.trsMinSpend} musíte utratit u jedné firmy (pod stejným ABN), částka však může být rozložena do více dokladů této firmy.`,
        },
        {
          q: "Lze vrácenou částku dostat v hotovosti?",
          a: "Ne. Vrácené částky přicházejí na kreditní kartu nebo na australský bankovní účet.",
        },
        {
          q: "Do kdy lze žádost podat?",
          a: `Nejpozději ${F.trsCutoffMinutes} minut před plánovaným odletem. ABF doporučuje být u přepážky TRS ${F.trsArriveMinutes} minut před odletem.`,
        },
      ],
    },
    {
      slug: "zdravotni-pece-pro-navstevniky",
      enSlug: "healthcare-for-visitors",
      added: ADDED,
      title: "Náklady na léčbu v Austrálii: Česká republika nemá s Austrálií zdravotní dohodu",
      description: `Česká republika nemá s Austrálií dohodu o vzájemné zdravotní péči – léčbu si hradíte sami. Takové dohody má jen ${F.rhcaCountries} zemí.`,
      checked: CHECKED,
      practical: true,
      related: ["leky-na-cesty", "tisnova-cisla-australie", "prilet-do-australie"],
      blocks: [
        {
          p: "To nejdůležitější na začátek: Česká republika nemá s Austrálií Reciprocal Health Care Agreement (RHCA, dohodu o vzájemné zdravotní péči). Návštěvníci z České republiky hradí náklady na nemocnici, záchrannou službu a lékaře v plné výši sami – pokud nemají pojištění. Proto doporučujeme sjednat si cestovní pojištění, které kryje léčebné výlohy v zahraničí.",
        },
        {
          note: "Department of Home Affairs to na stránce eVisitor uvádí výslovně: za veškeré náklady na zdravotní péči v Austrálii odpovídáte osobně a úřad doporučuje mít zdravotní pojištění.",
        },
        {
          p: "Australský veřejný zdravotní systém Medicare je určen pro obyvatele. Návštěvníci si léčbu hradí sami – pokud jejich země nemá s Austrálií RHCA.",
        },
        { h2: `${F.rhcaCountries} zemí s dohodou` },
        {
          p: "Belgie, Finsko, Irsko, Itálie, Malta, Nizozemsko, Nový Zéland, Norsko, Slovinsko, Švédsko a Spojené království.",
        },
        {
          note: "Česká republika na tomto seznamu není. Dohodu nemají ani mimo jiné Německo, Francie, Španělsko, Rakousko, Švýcarsko, Jižní Korea, Čína a Tchaj-wan. Návštěvníci z těchto zemí hradí veškeré náklady na nemocnici, záchrannou službu a lékaře, pokud nejsou pojištěni.",
        },
        { h2: "Co dohoda kryje (pouze pro země s dohodou)" },
        {
          ul: [
            "Zdravotně nezbytnou ambulantní péči mimo nemocnici (např. u praktického lékaře, GP)",
            "Zdravotně nezbytnou péči jako veřejný pacient ve veřejné nemocnici, lůžkovou i ambulantní",
            "Některé léky na předpis v rámci PBS (Pharmaceutical Benefits Scheme) za obecnou sazbu",
          ],
        },
        {
          p: "Návštěvníci z Irska (a Nového Zélandu) mají krytu pouze péči ve veřejné nemocnici a léky z PBS – bez návštěv u lékaře. Do Medicare se neregistrují a o péči podle dohody musí požádat personál nemocnice nebo lékárny.",
        },
        { h2: "Co dohoda nekryje" },
        {
          ul: [
            "Péči jako soukromý pacient ve veřejné či soukromé nemocnici",
            "Cestu do Austrálie za účelem léčby",
            "Nic, co není zdravotně nezbytné",
          ],
        },
        { h2: "Jak dlouho krytí platí" },
        {
          ul: [
            "Itálie a Malta: až 6 měsíců od příjezdu nebo do skončení platnosti víza, pokud nastane dříve",
            "Spojené království a Irsko: do skončení platnosti víza",
            "Nizozemsko, Belgie, Norsko a Slovinsko: do skončení platnosti domácího pojištění, karty EHIC (evropského průkazu zdravotního pojištění) nebo víza – podle toho, co nastane dříve",
          ],
        },
        { h2: "Registrace do Medicare" },
        {
          p: "Návštěvníci ze zemí s dohodou (kromě Irska a Nového Zélandu) se registrují do Medicare a dostanou žlutou kartu Medicare. Potřebují k tomu pas, vízum a doklad o pojištění v domovské zemi – nejčastěji kartu EHIC (pro obyvatele Spojeného království GHIC) nebo domácí kartu zdravotního pojištění. Kdo je v Austrálii krátce a péči nepotřebuje, registrovat se nemusí. Péče poskytnutá před registrací může být po registraci zpětně kryta.",
        },
        { source: { label: "Services Australia — Reciprocal Health Care Agreements", url: "https://www.servicesaustralia.gov.au/reciprocal-health-care-agreements" } },
        { source: { label: "Services Australia — Pobyt v Austrálii", url: "https://www.servicesaustralia.gov.au/visiting-australia" } },
        { source: { label: "Department of Home Affairs — eVisitor (subclass 651): zdravotní pojištění", url: F.officialUrl } },
      ],
      faq: [
        {
          q: "Má Česká republika s Austrálií zdravotní dohodu?",
          a: "Ne. Česká republika nemá s Austrálií Reciprocal Health Care Agreement. Návštěvníkům z České republiky doporučujeme cestovní pojištění, které kryje léčebné výlohy.",
        },
        {
          q: "Je zdravotní pojištění pro eVisitor povinné?",
          a: "Department of Home Affairs jej doporučuje a uvádí, že za veškeré náklady na zdravotní péči v Austrálii odpovídáte osobně. Podmínky svého víza si můžete ověřit ve VEVO nebo v dopise o udělení víza.",
        },
        {
          q: "Které evropské země mají s Austrálií dohodu?",
          a: `Celkem ${F.rhcaCountries} zemí: Belgie, Finsko, Irsko, Itálie, Malta, Nizozemsko, Norsko, Slovinsko, Švédsko a Spojené království – a k tomu Nový Zéland.`,
        },
      ],
    },
    {
      slug: "leky-na-cesty",
      enSlug: "bringing-medicines",
      added: ADDED,
      title: `Léky na cestu do Austrálie: pravidlo ${F.medicineSupplyMonths} měsíců`,
      description: `Až ${F.medicineSupplyMonths}měsíční zásoba pro vlastní potřebu, v původním balení, s receptem nebo lékařským potvrzením – a ohlášená. Některé léky jsou zakázané.`,
      checked: CHECKED,
      practical: true,
      related: ["zdravotni-pece-pro-navstevniky", "tekutiny-v-prirucnim-zavazadle", "smartgate-australie"],
      blocks: [
        {
          p: `Austrálie umožňuje cestujícím dovézt léky pro vlastní potřebu bez povolení – na základě tzv. „traveller's exemption“ (výjimky pro cestující), pokud jsou splněny její podmínky. Výjimka se vztahuje i na blízkého rodinného příslušníka, který s vámi cestuje.`,
        },
        { h2: "Podmínky" },
        {
          ul: [
            `Zásoba léků nesmí přesáhnout ${F.medicineSupplyMonths} měsíce`,
            "Léky je nejlepší ponechat v původním balení se štítkem z lékárny",
            "Mějte u sebe recept nebo lékařské potvrzení s názvem léku a dávkováním",
            "Při příletu musíte všechny léky ohlásit Australian Border Force",
            "Léky nesmíte nikomu dávat ani prodávat a nespotřebované si musíte při odjezdu odvézt",
          ],
        },
        { h2: "Silné léky proti bolesti, léky na ADHD a léky na spaní" },
        {
          p: "Office of Drug Control uvádí, že léky na předpis, jako je morfin, oxykodon, metadon, methylfenidát, Adderall a benzodiazepiny, spadají pod traveller's exemption – s receptem nebo lékařským potvrzením. Každý lék obsahující kodein, bez ohledu na dávku, rovněž vyžaduje recept nebo lékařské potvrzení.",
        },
        { h2: "Léky, které nesmíte dovézt" },
        {
          ul: [
            "Abortiva, jako je mifepriston (RU486)",
            "Yohimbe (johimbin)",
            "Aminofenazon, aminopyrin, dipyron (metamizol)",
            "Amygdalin (laetril)",
          ],
        },
        {
          note: "Metamizol (dipyron) je na tomto seznamu. Před balením si cestovní lékárničku v tomto ohledu zkontrolujte.",
        },
        { h2: "Když vám léky dojdou" },
        {
          p: "Navštivte australského lékaře (GP) a nechte si vystavit australský recept. Zasílání léků z domova je omezené: léky na předpis vyžadují platný australský recept, zásilka nesmí přesáhnout tříměsíční zásobu a kontrolované léky a e-cigarety se zasílat nesmějí vůbec.",
        },
        { source: { label: "Therapeutic Goods Administration (TGA) — Vstup do Austrálie s léky", url: "https://www.tga.gov.au/resources/consumer-information-and-resources/travelling-medicines-and-medical-devices/entering-australia" } },
        { source: { label: "Office of Drug Control — Cesta do Austrálie s léky", url: "https://www.odc.gov.au/travellers/travelling-or-australia-medicines-and-medical-devices" } },
        { source: { label: "TGA — Personal Importation Scheme", url: "https://www.tga.gov.au/products/unapproved-therapeutic-goods/access-pathways/personal-importation-scheme" } },
      ],
      faq: [
        {
          q: "Kolik léků si mohu vzít do Austrálie?",
          a: `Až ${F.medicineSupplyMonths}měsíční zásobu pro vlastní potřebu nebo pro blízkého rodinného příslušníka, který s vámi cestuje.`,
        },
        {
          q: "Mohu si vzít léky na ADHD?",
          a: "Léky jako methylfenidát a Adderall spadají pod traveller's exemption, pokud máte u sebe recept nebo lékařské potvrzení a na hranici je ohlásíte.",
        },
        {
          q: "Může mi rodina poslat léky do Austrálie?",
          a: "Pouze za přísných podmínek. Léky na předpis vyžadují platný australský recept a kontrolované léky se zasílat nesmějí.",
        },
      ],
    },
    {
      slug: "koureni-vapovani-alkohol",
      enSlug: "smoking-vaping-and-alcohol",
      added: ADDED,
      title: "Kouření, e-cigarety a alkohol v Austrálii: pravidla, která turisté přehlížejí",
      description: `E-cigarety jsou k dostání jen v lékárnách; cestující smějí dovézt ${F.vapeDevices} pro vlastní léčbu. Alkohol od ${F.legalAge} let, kouření v uzavřených veřejných prostorách zakázáno.`,
      checked: CHECKED,
      practical: true,
      related: ["rizeni-auta-v-australii", "leky-na-cesty", "smartgate-australie"],
      blocks: [
        {
          p: `Austrálie považuje e-cigarety (vapes) za léčivé přípravky, nikoli za běžné spotřební zboží. Mnoho návštěvníků to překvapí – zvláště ty, kteří si doma kupují e-cigarety v supermarketu nebo trafice.`,
        },
        { h2: "E-cigarety" },
        {
          ul: [
            "E-cigarety prodávají výhradně zapojené lékárny. Trafiky, obchody s e-cigaretami a večerky nesmějí prodávat e-cigarety s nikotinem ani bez něj",
            `Dospělí od ${F.legalAge} let si v některých případech mohou v lékárně bez receptu koupit e-cigarety s obsahem nikotinu nejvýše 20 mg/mL, pokud to umožňuje právo daného státu – po předložení dokladu totožnosti, v množství na jeden měsíc a pouze v mátové, mentolové nebo tabákové příchuti`,
            "E-cigarety pro vlastní potřebu nesmíte objednávat přes zahraniční webové stránky, a to ani s receptem",
            "Některé státy zakazují držení nikotinových e-cigaret bez receptu",
          ],
        },
        { h2: "Dovoz e-cigaret" },
        {
          p: `Cestující přijíždějící letadlem nebo lodí smějí dovézt až ${F.vapeDevices} e-cigarety, ${F.vapeAccessories} kusů příslušenství (cartridge, kapsle nebo pody) a ${F.vapeLiquid} náplně. Podle TGA musí sloužit k léčbě samotného cestujícího nebo osoby, o kterou na stejném letu či lodi pečuje. Úředníci Border Force mohou zadržet zboží, které považují za nezákonný dovoz.`,
        },
        { h2: "Kouření" },
        {
          p: `Prodej tabáku osobám mladším ${F.legalAge} let je zakázán. Kouření v uzavřených veřejných prostorách je zakázáno ve všech státech a teritoriích – mimo jiné ve veřejné dopravě, kancelářích, nákupních centrech, kinech a na letištích. Pravidla pro venkovní prostory, jako jsou zahrádky restaurací, pláže a dětská hřiště, se liší podle státu. Omezené je také bezcelní množství tabáku.`,
        },
        { h2: "Alkohol" },
        {
          ul: [
            `Kupovat alkohol nebo jej pít v podniku s licencí smíte od ${F.legalAge} let`,
            "O tom, kde se smí pít venku, rozhodují státy a obce – mnoho veřejných míst je bezalkoholovými zónami",
            `Povolená hladina alkoholu v krvi řidiče je ${BAC} (tedy 0,5 promile) – a nula pro řidiče v autoškole a začínající řidiče se zkušebním řidičským průkazem`,
          ],
        },
        { source: { label: "TGA — E-cigarety: informace pro jednotlivce", url: "https://www.tga.gov.au/products/unapproved-therapeutic-goods/therapeutic-vaping-goods/vaping-hub/vapes-information-individuals-and-patients" } },
        { source: { label: "Department of Health — Zákony o kouření a tabáku v Austrálii", url: "https://www.health.gov.au/topics/smoking-vaping-and-tobacco/about-smoking/laws-in-australia" } },
        { source: { label: "Department of Health — Zákony o alkoholu v Austrálii", url: "https://www.health.gov.au/topics/alcohol/about-alcohol/alcohol-laws-in-australia" } },
      ],
      faq: [
        {
          q: "Lze si v Austrálii koupit e-cigaretu v trafice?",
          a: "Ne. E-cigarety smějí prodávat výhradně zapojené lékárny. Ostatním prodejcům je prodej jakýchkoli e-cigaret zakázán.",
        },
        {
          q: "Kolik e-cigaret lze dovézt do Austrálie?",
          a: `Až ${F.vapeDevices} e-cigarety, ${F.vapeAccessories} kusů příslušenství a ${F.vapeLiquid} náplně – pro vlastní léčbu nebo pro doprovázenou osobu, o kterou pečujete.`,
        },
        {
          q: "Od kolika let se v Austrálii smí pít alkohol?",
          a: `Od ${F.legalAge} let. Ke koupi alkoholu nebo jeho konzumaci v podniku s licencí vám musí být alespoň ${F.legalAge} let.`,
        },
      ],
    },
    {
      slug: "tisnova-cisla-australie",
      enSlug: "emergency-and-safety",
      added: ADDED,
      title: `Tísňová čísla v Austrálii: ${F.emergency}, ${F.emergencyMobile} – a proč 911 nefunguje`,
      description: `${F.emergency} – policie, hasiči, záchranná služba; ${F.emergencyMobile} jen z mobilu. 911 se nepřesměrovává. Policie v nenaléhavých věcech: ${F.policeAssistance}. Tlumočník na požádání.`,
      checked: CHECKED,
      practical: true,
      related: ["zdravotni-pece-pro-navstevniky", "telefon-a-sim-karta", "rizeni-auta-v-australii"],
      blocks: [
        {
          p: `Triple Zero (${F.emergency}) je australské tísňové číslo policie, hasičů a záchranné služby pro situace ohrožující život nebo vyžadující okamžitý zásah. Volání je bezplatné – z pevné linky, mobilu, veřejného nebo satelitního telefonu.`,
        },
        { h2: "Čísla" },
        {
          ul: [
            `${F.emergency} — policie, hasiči, záchranná služba`,
            `${F.emergencyMobile} — funguje pouze z mobilního telefonu a spojí vás se stejnou službou ${F.emergency}. Nemá přednost před ${F.emergency}`,
            `${F.policeAssistance} — Police Assistance Line, pro policejní záležitosti, které nejsou nouzové`,
            `${F.ses} — State Emergency Service, pomoc při povodních, bouřích a tsunami, pokud nejde o ohrožení života`,
            `Nevolejte 911 – hovory na 911 se na ${F.emergency} nepřesměrovávají`,
          ],
        },
        { h2: "Když nemluvíte anglicky" },
        {
          p: `Zavolejte ${F.emergency}, řekněte „police“, „fire“ nebo „ambulance“ a nezavěšujte. Bude vám zajištěn tlumočník.`,
        },
        { h2: "Mobilní telefon a signál" },
        {
          ul: [
            `Pokud vaše síť nemá signál, telefon automaticky použije jinou dostupnou síť, aby se spojil s ${F.emergency} – i bez SIM karty`,
            `Pokud signál nemá žádná síť, z mobilu se s ${F.emergency} nespojíte. Velká část australského vnitrozemí (outbacku) signál nemá`,
            `${F.emergency} nelze kontaktovat SMS zprávou`,
            "Pokud se hovor nespojí přibližně do 5 sekund, zavěste a zkuste to znovu",
          ],
        },
        {
          note: `Australské sítě 3G byly vypnuty. Telefony 3G a některé starší telefony 4G – zejména ty koupené v zahraničí – se nemusí s ${F.emergency} spojit. Regulátor nedoporučuje ověřovat to voláním na ${F.emergency}; místo toho se zeptejte svého mobilního operátora.`,
        },
        { source: { label: "Department of Infrastructure — Triple Zero (000)", url: "https://www.infrastructure.gov.au/media-communications/phone/triple-zero" } },
        { source: { label: "ACMA — Vypnutí sítě 3G", url: "https://www.acma.gov.au/3g-network-switch" } },
      ],
      faq: [
        {
          q: "Funguje v Austrálii číslo 911?",
          a: `Ne. Hovory na 911 se nepřesměrovávají. Volejte ${F.emergency} nebo z mobilu ${F.emergencyMobile}.`,
        },
        {
          q: `Mohu volat ${F.emergency} bez australské SIM karty?`,
          a: `Ano, pokud má signál jakákoli mobilní síť. Telefon se s ${F.emergency} spojí přes kteroukoli dostupnou síť, i bez aktivní SIM karty.`,
        },
        {
          q: `Mohu na ${F.emergency} poslat SMS?`,
          a: `Ne. ${F.emergency} nelze kontaktovat SMS zprávou.`,
        },
      ],
    },
    {
      slug: "telefon-a-sim-karta",
      enSlug: "phones-and-sim-cards",
      added: ADDED,
      title: "Telefon a SIM karta v Austrálii: ověření totožnosti a vypnutí 3G",
      description:
        "Australská předplacená SIM karta jen po ověření totožnosti – pas vydaný na vaše jméno se přijímá. Předem si ověřte, zda váš telefon podporuje 4G/5G.",
      checked: CHECKED,
      practical: true,
      related: ["tisnova-cisla-australie", "zasuvky-a-napeti", "penize-a-spropitne"],
      blocks: [
        {
          p: "Můžete využít roaming v rámci svého domácího tarifu nebo si koupit australskou předplacenou SIM kartu (prepaid). U místní SIM karty jsou oproti mnoha jiným zemím dva rozdíly: ověření totožnosti a konec 3G.",
        },
        { h2: "Ověření totožnosti" },
        {
          p: "Operátoři musí ze zákona při aktivaci předplacené služby zaznamenat jméno, datum narození a adresu a ověřit totožnost. Pas vydaný na vaše jméno patří mezi přijímané doklady – nemusí jít o australský pas. Doklad nesmí být prošlý.",
        },
        {
          p: "Operátoři mohou totožnost ověřit i jinak, např. porovnáním s úředními doklady, přes existující zákaznický účet, platbu kartou nebo akreditovanou službu digitální identity. Způsob ověření – v prodejně nebo online – závisí na konkrétním operátorovi.",
        },
        { h2: "Nejprve zkontrolujte telefon" },
        {
          p: `Australské sítě 3G byly vypnuty. Telefony, které podporují pouze 3G, už vůbec nefungují, a některé telefony 4G, které pro hovory využívají 3G, nemohou volat ani se spojit s tísňovým číslem. Nejvíce se to týká starších telefonů 4G a zařízení koupených v zahraničí. Operátoři nesmějí telefon aktivovat, pokud zjistí, že se nemůže spojit s Triple Zero (${F.emergency}).`,
        },
        {
          ul: [
            "Před zaplacením si u operátora nechte potvrdit, že váš model funguje v jeho síti 4G/5G a podporuje hovory VoLTE",
            `Tísňové volání netestujte vytočením ${F.emergency}`,
          ],
        },
        {
          note: "Pravidla ověřování totožnosti u předplacených služeb regulátor (ACMA) v roce 2026 přezkoumává. Jejich hlavní zásady – ověření totožnosti, při kterém se přijímá pas – platí už řadu let.",
        },
        { source: { label: "ACMA — Ověření totožnosti u předplacených mobilních služeb", url: "https://www.acma.gov.au/id-checks-prepaid-mobiles" } },
        { source: { label: "Federal Register of Legislation — Identity Checks for Prepaid Mobile Carriage Services Determination 2017", url: "https://www.legislation.gov.au/F2017L00399/latest/text" } },
        { source: { label: "ACMA — Aby se mobily po vypnutí 3G spojily s 000", url: "https://www.acma.gov.au/ensuring-mobiles-can-reach-000-after-3g-shutdown" } },
      ],
      faq: [
        {
          q: "Mohu si s českým pasem koupit australskou SIM kartu?",
          a: "Ano. Pas vydaný na vaše jméno je přijímaným dokladem totožnosti při aktivaci předplacené služby. Nesmí být prošlý.",
        },
        {
          q: "Bude můj telefon z České republiky v Austrálii fungovat?",
          a: `Většina novějších telefonů ano, sítě 3G však byly vypnuty. Starší telefony 4G a některá zařízení koupená v zahraničí nemusí volat nebo se spojit s ${F.emergency} – nechte si model ověřit u operátora.`,
        },
      ],
    },
    {
      slug: "zasuvky-a-napeti",
      enSlug: "power-plugs",
      added: ADDED,
      title: `Zásuvky v Austrálii: zástrčka typu I a ${F.voltage} ${F.frequency}`,
      description: `V Austrálii se používá zástrčka se dvěma plochými kolíky ve tvaru obráceného V (typ I) a ${F.voltage}, ${F.frequency}. Zkontrolujte štítek nabíječky.`,
      checked: CHECKED,
      practical: true,
      related: ["telefon-a-sim-karta", "penize-a-spropitne", "prilet-do-australie"],
      blocks: [
        {
          p: `Do australských zásuvek pasuje zástrčka se dvěma plochými kovovými kolíky ve tvaru obráceného V, někdy se třetím kolíkem uprostřed. Tourism Australia ji označuje jako „Type 1“; mezinárodně se obvykle nazývá typ I. Evropské zástrčky s kulatými kolíky bez adaptéru nepasují.`,
        },
        { h2: "Napětí" },
        {
          p: `Napětí v síti je ${F.voltage}, ${F.frequency} (Tourism Australia uvádí také rozsah 220–240 V). Většina nabíječek telefonů a notebooků je určena pro 100–240 V a funguje jen s adaptérem. Zkontrolujte štítek: pokud nepokrývá 230 V, potřebujete transformátor (měnič napětí), nikoli jen adaptér.`,
        },
        { h2: "Co si sbalit" },
        {
          ul: [
            "Cestovní adaptér na typ I nebo univerzální adaptér pro více zemí",
            "Transformátor jen pro zařízení, která nejsou určena pro 230 V",
          ],
        },
        { source: { label: "Tourism Australia — Užitečné tipy pro cestu do Austrálie", url: "https://www.australia.com/en-us/facts-and-planning/about-australia/useful-tips.html" } },
        { source: { label: "Tourism Australia — Seznam věcí na cestu do Austrálie", url: "https://www.australia.com/en/facts-and-planning/planning-tools/ultimate-australia-packing-list.html" } },
      ],
      faq: [
        {
          q: "Potřebuji v Austrálii adaptér?",
          a: "Ano, pokud vaše zástrčky neodpovídají australskému typu se dvěma plochými kolíky ve tvaru obráceného V. Evropské zástrčky s kulatými kolíky adaptér potřebují.",
        },
        {
          q: "Potřebuji transformátor?",
          a: `Jen pro zařízení, která nejsou určena pro ${F.voltage}. Nabíječky s označením 100–240 V fungují jen s adaptérem.`,
        },
      ],
    },
    {
      slug: "svatky-v-australii",
      enSlug: "public-holidays",
      added: ADDED,
      title: "Svátky v Austrálii 2026–2027: data podle států",
      description:
        "Každý stát si stanovuje vlastní dny pracovního klidu. Která data platí v celé zemi, která se liší a co to znamená pro vaši cestu.",
      checked: CHECKED,
      practical: true,
      related: ["penize-a-spropitne", "rizeni-auta-v-australii", "prilet-do-australie"],
      blocks: [
        {
          p: `Jednotný celostátní seznam neexistuje. Každý stát a teritorium si samo stanovuje dny pracovního klidu a rozhoduje, zda se poskytuje náhradní volno, když svátek připadne na víkend. Níže uvedená data pocházejí od Fair Work Ombudsman, federálního úřadu pro pracovní podmínky.`,
        },
        { h2: "Zbývající dny pracovního klidu v roce 2026" },
        {
          ul: [
            "pá 25. prosince — Christmas Day (Boží hod vánoční, v celé zemi)",
            "so 26. prosince — Boxing Day (druhý svátek vánoční; v Jižní Austrálii: Proclamation Day holiday)",
            "po 28. prosince — náhradní volno za Boxing Day ve většině států a teritorií; v Tasmánii připadá na toto pondělí samotný Boxing Day",
          ],
        },
        { h2: "2027: data platná v celé zemi" },
        {
          ul: [
            "pá 1. ledna — New Year's Day (Nový rok)",
            "út 26. ledna — Australia Day",
            "pá 26. března — Good Friday (Velký pátek)",
            "po 29. března — Easter Monday (Velikonoční pondělí)",
            "so 25. prosince — Christmas Day, s pondělím 27. prosince jako náhradním volnem",
          ],
        },
        { h2: "2027: kde se státy liší" },
        {
          ul: [
            "Bílá sobota (27. března) a Velikonoční neděle (28. března) nejsou pro Tasmánii uvedeny; Západní Austrálie Bílou sobotu neuvádí",
            "Anzac Day připadá na neděli 25. dubna. NSW a WA přidávají pondělí 26. dubna; ACT, NT a Queensland jej slaví v pondělí 26. dubna; SA, Tasmánie a Victoria zůstávají u neděle",
            "King's Birthday připadá ve většině států na pondělí 14. června – v Západní Austrálii však na pondělí 27. září a v Queenslandu na pondělí 4. října",
            "Labour Day připadá podle státu na březen (WA, Victoria, Tasmánie), květen (Queensland, NT) nebo říjen (NSW, ACT, SA)",
            "Boxing Day připadá na neděli 26. prosince, s úterým 28. prosince jako náhradním volnem na většině míst; v Tasmánii připadá Boxing Day na úterý 28. prosince",
          ],
        },
        {
          note: "Data pro rok 2027 odpovídají předběžnému zveřejnění Fair Work Ombudsman. Pátek před AFL Grand Final ve Victorii zatím není stanoven. Některé regionální nebo jen v jednom městě platné dny volna (např. Show Days) zde uvedeny nejsou.",
        },
        { h2: "Co to znamená pro návštěvníky" },
        {
          p: "Banky a úřady jsou zavřené. Ve městech má mnoho obchodů, kaváren a restaurací otevřeno, někdy se svátečním příplatkem na účtu. Veřejná doprava jezdí obvykle podle omezeného jízdního řádu. Prodloužené víkendy a letní prázdniny od Vánoc do ledna jsou vrcholem cestovní sezóny místních – ubytování a auto si rezervujte s předstihem.",
        },
        { source: { label: "Fair Work Ombudsman — Dny pracovního klidu 2026", url: "https://www.fairwork.gov.au/employment-conditions/public-holidays/2026-public-holidays" } },
        { source: { label: "Fair Work Ombudsman — Dny pracovního klidu 2027", url: "https://www.fairwork.gov.au/employment-conditions/public-holidays/2027-public-holidays" } },
      ],
      faq: [
        {
          q: "Připadá King's Birthday v celé Austrálii na stejný den?",
          a: "Ne. Většina států jej slaví druhé pondělí v červnu, Západní Austrálie však koncem září a Queensland začátkem října.",
        },
        {
          q: "Je Boxing Day všude dnem pracovního klidu?",
          a: "Ano, i když se v Jižní Austrálii nazývá Proclamation Day holiday, a pokud připadne na víkend, náhradní volno se podle státu liší.",
        },
      ],
    },
    {
      slug: "rizeni-auta-v-australii",
      enSlug: "driving-in-australia",
      added: ADDED,
      title: "Řízení auta v Austrálii se zahraničním řidičským průkazem: pravidla podle států",
      description: `Každý stát to upravuje sám: NSW umožňuje řídit se zahraničním průkazem až ${F.driveNswMonths} měsíců, NT až ${F.driveNtMonths} měsíce. Průkaz, který není v angličtině: překlad nebo IDP.`,
      checked: CHECKED,
      practical: true,
      related: ["svatky-v-australii", "tisnova-cisla-australie", "koureni-vapovani-alkohol"],
      blocks: [
        {
          p: `V Austrálii se jezdí vlevo. Na kruhovém objezdu se jezdí ve směru hodinových ručiček a dává se přednost vozidlům zprava. Rychlostní limity se uvádějí v km/h: 50 km/h v obci, pokud není vyznačeno jinak, na ostatních silnicích obvykle 100 km/h a na některých dálnicích až 110 km/h.`,
        },
        { h2: "Řidičský průkaz je věcí států" },
        {
          p: "Jednotné celostátní pravidlo pro návštěvníky neexistuje. Každý stát a teritorium rozhoduje, jak dlouho smějí návštěvníci řídit se zahraničním průkazem a co musí mít u sebe. Ověřte si pravidla v každém státě, kterým projíždíte – cesta autem může vést přes několik z nich.",
        },
        {
          ul: [
            `Nový Jižní Wales (NSW): turisté a osoby s dočasným pobytem mohou řídit s platným zahraničním průkazem až ${F.driveNswMonths} měsíců`,
            `Victoria: povoleno, pokud ve Victorii bydlíte a řídíte kratší dobu než ${F.driveNswMonths} měsíců od prvního příjezdu`,
            `Severní teritorium (NT): až ${F.driveNtMonths} měsíce pro návštěvníky a nové obyvatele`,
            "Queensland, Západní Austrálie, Jižní Austrálie, Tasmánie a ACT: návštěvníci mohou řídit s platným zahraničním průkazem; oficiální stránky neuvádějí pro návštěvníky pevnou časovou hranici",
          ],
        },
        {
          note: "Tříměsíční lhůty, o kterých se lze dočíst v souvislosti s Queenslandem, NSW, WA a ACT, se týkají australských občanů a držitelů trvalých či pobytových víz, nikoli turistů.",
        },
        { h2: "Když průkaz není v angličtině" },
        {
          p: "Mějte u sebe anglický překlad řidičského průkazu nebo mezinárodní řidičský průkaz (IDP, International Driving Permit) spolu se samotným průkazem. Podrobnosti se liší: Severní teritorium doporučuje získat IDP před cestou nebo úřední překlad od pověřeného překladatele z NT; Queensland vyžaduje uznávaný překlad do angličtiny. IDP nikdy nenahrazuje domácí řidičský průkaz – u sebe musíte mít oba doklady.",
        },
        { h2: "Než vyrazíte na cestu" },
        {
          ul: [
            "Při řízení mějte řidičský průkaz vždy u sebe",
            "Průkaz musí být platný a pokrývat skupinu řízeného vozidla",
            `Povolená hladina alkoholu v krvi je ${BAC} (tedy 0,5 promile)`,
            "Vzdálenosti mezi obcemi jsou velké – naplánujte si zastávky na tankování a odpočinek",
          ],
        },
        { source: { label: "Transport for NSW — Příjezd ze zahraničí", url: "https://www.nsw.gov.au/driving-boating-and-transport/driving-nsw/driver-and-rider-licences/visiting-or-moving-to-nsw/visiting-from-overseas-or-interstate" } },
        { source: { label: "VicRoads — Řízení se zahraničním průkazem", url: "https://www.vicroads.vic.gov.au/licences/convert-your-licence/driving-with-your-overseas-licence" } },
        { source: { label: "Queensland Government — Řízení v Queenslandu se zahraničním průkazem", url: "https://www.qld.gov.au/transport/licensing/driver-licensing/overseas/driving" } },
        { source: { label: "NT Government — Pravidla pro řidičské průkazy návštěvníků", url: "https://nt.gov.au/driving/licence/new-nt-residents-and-visitors/driver-licence-rules-for-new-nt-residents-and-visiting-drivers" } },
        { source: { label: "Tourism Australia — Řízení auta po Austrálii", url: "https://www.australia.com/en/facts-and-planning/getting-around/driving-in-australia.html" } },
      ],
      faq: [
        {
          q: "Potřebuji v Austrálii mezinárodní řidičský průkaz?",
          a: "Pokud je váš průkaz v angličtině, obvykle ne. Jinak musíte mít u sebe anglický překlad nebo IDP spolu s průkazem. Přesné pravidlo závisí na státu.",
        },
        {
          q: "Jak dlouho mohu v Austrálii řídit s českým řidičským průkazem?",
          a: `Záleží na státu: až ${F.driveNswMonths} měsíců v NSW, při pobytu kratším než ${F.driveNswMonths} měsíců ve Victorii, až ${F.driveNtMonths} měsíce v NT. Ostatní státy pro návštěvníky pevnou hranici neuvádějí.`,
        },
      ],
    },
    /* ── Stránky doplněné 2026-11-15 (anglicky: major-airports / public-transport). Ověřeno 15. listopadu 2026. ── */
    {
      slug: "letiste-v-australii",
      enSlug: "major-airports",
      added: ADDED,
      title: "Přílet na letiště v Sydney, Melbourne a Brisbane: co uvádějí provozovatelé",
      description:
        "Z mezinárodního terminálu do města: Sydney, Melbourne, Brisbane a Western Sydney International – podle informací letišť a dopravních úřadů.",
      checked: CHECKED_NOV,
      practical: true,
      related: ["verejna-doprava", "smartgate-australie", "otazky-na-hranici", "prilet-do-australie"],
      blocks: [
        {
          p: `Na kterémkoli letišti jsou kroky na hranici stejné: pasová kontrola (SmartGate nebo úředník), poté zavazadla, poté biologická bezpečnost a clo. ABF popisuje brány SmartGate jako zařízení, která „use facial recognition technology and your passport to check your identity and process you through Passport Control“ – tedy využívají rozpoznávání obličeje a pas k ověření totožnosti a provedení pasovou kontrolou. Liší se cesta do města. Tato stránka uvádí pouze to, co zveřejňují provozovatelé letišť a státní dopravní úřady.`,
        },
        { h2: "Sydney (SYD)" },
        {
          ul: [
            "Podle Sydney Airport leží letiště 8 km od centra města (CBD) a dostanete se na něj vlakem, autobusem, taxíkem nebo přes aplikaci pro spolujízdu. Mezinárodní lety odbavuje terminál T1 International.",
            "Železniční stanice jsou pod terminály. Vlaky linky T8 Airport & South jezdí denně mezi 5:00 a půlnocí.",
            "Na letištních stanicích se kromě jízdného účtuje poplatek za přístup na stanici (station access fee) – vybírá jej firma, které stanice patří. Nezapočítává se do denních, týdenních ani páteční a víkendových stropů Opal.",
            `Mezi vnitrostátní a mezinárodní stanicí činí poplatek za přístup na stanici ${F.sydneyStationFeeDomIntl} plus jízdné. Pro přesun mezi vnitrostátním a mezinárodním terminálem Transport for NSW uvádí vlak T8 nebo autobus linky 420.`,
            `Při koupi nebo dobití karty Opal na letištní stanici je minimální částka ${F.opalAirportMinTopUp}. 60minutový přestup Opal na stanicích Sydney Airport neplatí.`,
            "Jízdenky pro dospělé lze zaplatit bezkontaktně kreditní nebo debetní kartou bez předchozí registrace.",
          ],
        },
        { source: { label: "Sydney Airport", url: "https://www.sydneyairport.com.au/" } },
        { source: { label: "Transport for NSW — Getting to and from Sydney Airport", url: "https://transportnsw.info/travel-info/airport-travel/getting-to-from-sydney-airport" } },
        { h2: "Western Sydney International (WSI)" },
        {
          p: `Transport for NSW uvádí jako datum otevření letiště neděli 25. října 2026. Podle úřadu zatím z WSI nevedou přímé železniční spoje. Bezplatný autobus WSI Link jezdí každých ${F.wsiLinkEveryMinutes} minut mezi stanicí St Marys a letištěm, od neděle do čtvrtka 4:30–24:00, v pátek a sobotu 4:30–1:00. Linka Sydney Metro na letiště je stále ve výstavbě a na WSI neplatí pevné sazby taxi.`,
        },
        {
          p: "Australian Border Force nabízí online formulář Australia Travel Declaration, který je podle ABF „only available for flights arriving at Western Sydney International Airport“ – tedy jen pro lety přilétající na Western Sydney International Airport. Pokud přilétáte na jiné australské letiště, nevyplňujte jej.",
        },
        {
          note: "Aktuální provoz WSI se nám nepodařilo ověřit na stránkách samotného letiště. Před cestou si informace ověřte u dopravce a na letišti.",
        },
        { source: { label: "Transport for NSW — Getting to and from Western Sydney International Airport", url: "https://transportnsw.info/travel-info/airport-travel/getting-to-from-western-sydney-international-airport-wsi" } },
        { source: { label: "Australian Border Force — Australia Travel Declaration", url: "https://www.abf.gov.au/entering-and-leaving-australia/australia-travel-declaration" } },
        { h2: "Melbourne (MEL)" },
        {
          ul: [
            "Podle Melbourne Airport je letiště s centrem města a okolím spojeno pravidelnými autobusovými linkami, autobusem SkyBus a regionálními i charterovými autobusy.",
            "Centrum města je podle letiště zhruba 30 minut jízdy taxíkem. Nepřijímejte nabídky na odvoz taxíkem mimo vyhrazená stanoviště u terminálů 1, 2 a 4.",
          ],
        },
        { source: { label: "Melbourne Airport — Getting to and from the airport", url: "https://www.melbourneairport.com.au/getting-to-from-the-airport" } },
        { h2: "Brisbane (BNE)" },
        {
          ul: [
            "Po přistání projdete imigrační a pasovou kontrolou – branou SmartGate nebo u úředníka.",
            "Každý cestující dostane lístek Passport Control, který před opuštěním terminálu předloží úředníkům biologické bezpečnosti a cla.",
            "Brisbane Airport připomíná, že některé předměty je nutné uvést na Incoming Passenger Card a za opomenutí hrozí pokuty.",
            "K vlaku Airtrain vyjeďte výtahem do úrovně 3, vyjděte z terminálu a přejděte lávkou na stanici. Vlaky jezdí ve špičce každých 15 minut, mimo ni každých 30 minut.",
            "Taxíky odjíždějí nepřetržitě ze stanoviště u příletové silnice v úrovni 2.",
          ],
        },
        { source: { label: "Brisbane Airport — International arrivals", url: "https://www.bne.com.au/passenger/passenger-information/international-arrivals" } },
        { source: { label: "Australian Border Force — SmartGates on arrival", url: "https://www.abf.gov.au/entering-and-leaving-australia/smartgates/arrivals" } },
        {
          note: "Perth, Adelaide, Cairns, Gold Coast, Darwin, Hobart a Canberru zde neuvádíme, protože jsme nemohli ověřit jejich oficiální stránky. Informace najdete na stránkách provozovatele daného letiště.",
        },
      ],
    },
    {
      slug: "verejna-doprava",
      enSlug: "public-transport",
      added: ADDED,
      title: "Veřejná doprava v Sydney, jihovýchodním Queenslandu a Perthu: Opal, go card, SmartRider",
      description:
        "Každé australské město má vlastní tarifní systém. Jak platí návštěvníci v Sydney (Opal), jihovýchodním Queenslandu (go card) a Perthu (SmartRider).",
      checked: CHECKED_NOV,
      practical: true,
      related: ["letiste-v-australii", "rizeni-auta-v-australii", "penize-a-spropitne", "prilet-do-australie"],
      blocks: [
        {
          p: "V Austrálii neexistuje celostátní karta veřejné dopravy. Každý stát provozuje vlastní systém s vlastními pravidly a karta z jednoho města nefunguje v jiném. Tato stránka popisuje tři systémy, jejichž oficiální stránky jsme mohli ověřit: Sydney a Nový Jižní Wales, jihovýchodní Queensland a Perth.",
        },
        { h2: "Sydney a NSW – Opal" },
        {
          ul: [
            "Opal je jízdenkový systém veřejné dopravy v Sydney, v Modrých horách (Blue Mountains), na Central Coast, v regionu Hunter a Illawarra.",
            "Při nástupu a výstupu přiložíte (tap on, tap off) kartu Opal nebo – u většiny druhů jízdenek – bezkontaktní kreditní či debetní kartu (American Express, Mastercard, Visa). Po celou cestu používejte stejnou kartu nebo stejné zařízení.",
            "Bezkontaktní platba stojí stejně jako jízda s Opal a přináší stejné výhody Opal.",
            "Bez karty Opal a bezkontaktní platby potřebujete jízdenku Opal Single Trip Ticket, která je k dispozici jen pro metro, vlak, trajekt a tramvaj (light rail).",
            "Dospělí dostanou slevu 2 $ za každý přestup mezi dopravními prostředky v rámci jedné cesty a mimo špičku jsou jízdy o 30 % levnější.",
            "Karty v peněžence mějte odděleně: Transport for NSW varuje před „card clash“, kdy čtečka strhne platbu z nesprávné karty.",
          ],
        },
        {
          note: "Na stanicích Sydney Airport se kromě jízdného účtuje zvláštní poplatek za přístup na stanici – podrobnosti na stránce o letištích.",
        },
        { source: { label: "Transport for NSW — Opal", url: "https://transportnsw.info/tickets-fares/opal" } },
        { source: { label: "Transport for NSW — Fares", url: "https://transportnsw.info/tickets-fares/fares" } },
        { source: { label: "Transport for NSW — Contactless payments", url: "https://transportnsw.info/tickets-fares/contactless-payments" } },
        { h2: "Jihovýchodní Queensland – go card (Translink)" },
        {
          ul: [
            `Podle Translink platí na všech linkách jednotné jízdné ${SEQ_FLAT_FARE} – bez ohledu na vzdálenost a způsob platby.`,
            "Karta go card funguje ve všech autobusech, vlacích (včetně Airtrain), trajektech a tramvajích Translink v aglomeraci Brisbane, v Ipswichi, Moreton Bay, Redlands, na Sunshine Coast a Gold Coast. V Airtrain platí tarify Airtrain.",
            "Bezkontaktní platba se přijímá ve všech vlacích, tramvajích, trajektech a autobusech v jihovýchodním Queenslandu.",
            `Pokud zapomenete kartu přiložit při nástupu nebo výstupu, může vám být účtováno standardní jízdné ve výši ${F.seqDefaultFare}.`,
            "Apple Pay, Samsung Pay a Google Pay se považují za jiný platební prostředek než fyzická karta, se kterou jsou propojeny – při nástupu i výstupu proto používejte stejný prostředek.",
            "Translink podle vlastních informací nikdy neposílá výzvy k platbě ani pokuty prostřednictvím SMS.",
          ],
        },
        { source: { label: "Translink — go card", url: "https://translink.com.au/tickets-and-fares/go-card" } },
        { source: { label: "Translink — Contactless payments", url: "https://translink.com.au/tickets-and-fares/contactless-payments" } },
        { h2: "Perth – SmartRider (Transperth)" },
        {
          ul: [
            "SmartRider je dobíjecí elektronická karta Transperth. Přijímají se i bezkontaktní bankovní karty, a to za běžné hotovostní jízdné; při bezkontaktní platbě se slevy neuplatňují.",
            "Jízdenka Go Anywhere pokrývá jízdy v celé síti během tří hodin a platby SmartRider i bezkontaktní platby se automaticky omezí na tuto částku.",
            "V neděli jezdí držitelé SmartRider a cestující platící bezkontaktně zdarma.",
            "V autobusech Transperth řidiči nepřijímají hotovost.",
            "Transperth provozuje linku Airport Line na letiště.",
          ],
        },
        { source: { label: "Transperth — What is SmartRider", url: "https://www.transperth.wa.gov.au/SmartRider/What-is-SmartRider" } },
        { source: { label: "Transperth — Fares", url: "https://www.transperth.wa.gov.au/Tickets-Fares/Fares" } },
        {
          note: "Neuvádíme: Melbourne (myki) a Adelaide (metroCARD), protože jsme nemohli načíst jejich oficiální stránky, ani poplatky, které se nepodařilo ověřit. Informace k nim najdete na stránkách příslušného dopravního úřadu.",
        },
      ],
    },
  ],
};
