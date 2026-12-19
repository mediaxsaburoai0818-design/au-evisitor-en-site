import { FACTS as F } from "./_schema";
import type { PracticalPack } from "./_schema";

/**
 * ハンガリー語 – 入国後の実用ページ（data/pages-practical.ts / de-practical.ts の翻訳、2026-12-19）。
 * 読者: ハンガリー旅券の保有者（eVisitor 対象国＝申請可）。文体: 丁寧（Ön）。
 * ⚠️ 数値は F 経由のみ。事実は変えず言語だけ変える。
 * ⚠️ ハンガリーは豪州と Reciprocal Health Care Agreement を結んでいない（対象11か国に含まれない）→ 健康ページの結論は「協定なし＝旅行保険を推奨」。
 * ⚠️ ドイツ/オーストリア/スイス固有の記述は削除・中立化済み。SmartGate 画面・IPC 見本の言語一覧にハンガリー語は無い（英語原文どおり、追記しない）。
 */

const CHECKED = "2026. október 12.";
/** A 2026-11-15-én kiegészített oldalak ellenőrzési dátuma (angolul: 15 November 2026) */
const CHECKED_NOV = "2026. november 15.";
/** Magyar megjelenítés = F.seqFlatFare („50 cent”) */
const SEQ_FLAT_FARE = "50 cent";
/** Magyar tizedesvesszős véralkoholszint-határ (F.bacLimit alapján) */
const BAC = String(F.bacLimit).replace(".", ",");
const ADDED = "2026-12-19";

export const huPractical: PracticalPack = {
  ui: { faq: "Gyakori kérdések", source: "Forrás", related: "Kapcsolódó témák" },
  articles: [
    {
      slug: "erkezes-ausztraliaba",
      enSlug: "arriving-in-australia",
      added: ADDED,
      title: "Érkezés Ausztráliába: gyakorlati útmutató eVisitorral utazóknak",
      description:
        "A vízum felvezeti Önt a repülőre. Ami utána jön – SmartGate, készpénz, adó-visszatérítés, egészség, autóvezetés, vészhelyzetek – hivatalos források alapján ellenőrizve.",
      checked: CHECKED,
      practical: false,
      related: ["smartgate-ausztralia", "penz-es-borravalo", "egeszsegugyi-ellatas-latogatoknak"],
      blocks: [
        {
          p: `Az eVisitor (vagy az ETA, ha az Ön útlevele nem szerepel az eVisitor-listán) csak egy kérdésre ad választ: utazhat-e Ausztráliába, és alkalmanként legfeljebb ${F.stayMonths} hónapig ott tartózkodhat-e. Arról, hogy mi történik a repülőtéren, mit vihet magával, hogyan fizet, vagy mit tegyen, ha valami rosszul alakul, nem szól. Ezekről szólnak az alábbi oldalak. Minden oldalt az illetékes ausztrál hatóság alapján ellenőriztünk, és arra hivatkozunk.`,
        },
        { h2: "A határon" },
        { links: ["repuloterek-ausztralia", "smartgate-ausztralia", "kerdesek-a-hataron", "biobiztonsag-ausztralia", "vamkedvezmenyek", "gyogyszerek-bevitele", "atutazas-ausztralian"] },
        { h2: "Pénz" },
        { links: ["penz-es-borravalo", "adovisszaterites-trs"] },
        { h2: "Közlekedés és elérhetőség" },
        { links: ["tomegkozlekedes", "autovezetes-ausztraliaban", "telefon-es-sim-kartya", "konnektorok-es-feszultseg", "unnepnapok-ausztralia"] },
        { h2: "Egészség és biztonság" },
        { links: ["egeszsegugyi-ellatas-latogatoknak", "segelyhivo-szamok-ausztralia", "dohanyzas-vape-alkohol"] },
        { h2: "Hazautazás" },
        { links: ["folyadekok-kezipoggyaszban", "evisitor-ervenyesseg-es-tartozkodas", "kiutazas-es-visszaterles"] },
        {
          note: "Országos tömegközlekedési rendszer nincs – minden városnak saját kártyája és saját díjszabása van. A tömegközlekedésről szóló oldalunk Sydneyt, Délkelet-Queenslandet és Perth-t tárgyalja. Melbourne, Adelaide és más városok esetében tájékozódjon az adott város közlekedési hatóságánál.",
        },
      ],
    },
    {
      slug: "smartgate-ausztralia",
      enSlug: "smartgate-australia",
      added: ADDED,
      title: `SmartGate Ausztráliában: ki használhatja (${F.smartgateMinAge} éves kortól), és mire van ettől függetlenül szükség`,
      description: `Az érkezési SmartGate-kapuk az ABF próbaüzemében bármely érvényes útlevéllel használhatók ${F.smartgateMinAge} éves kortól. A papíralapú érkezési kártya továbbra is kötelező.`,
      checked: CHECKED,
      practical: true,
      related: ["erkezes-ausztraliaba", "gyogyszerek-bevitele", "folyadekok-kezipoggyaszban"],
      blocks: [
        {
          p: `A SmartGate-ek az Australian Border Force (ABF) automata útlevél-ellenőrző kapui Ausztrália nagy nemzetközi repülőterein. Érkezéskor a kapu beolvassa az útlevelét, fényképet készít, és összeveti vele az arcát. Ha ez sikerül, kinyomtat egy jegyet, és Ön továbbhaladhat.`,
        },
        { h2: "Ki használhatja az érkezési SmartGate-et" },
        {
          ul: [
            "Érvényes útlevéllel utazik",
            `Legalább ${F.smartgateMinHeight} magas`,
            `Legalább ${F.smartgateMinAge} éves`,
            `A ${F.smartgateAccompanyUnder} év alatti gyermekeket szülőnek vagy gondviselőnek kell kísérnie`,
          ],
        },
        {
          p: `Egészen a közelmúltig elektronikus útlevél (a borítón chip-szimbólum) kellett hozzá. Az ABF jelenleg minden útlevéllel teszteli az érkezési SmartGate-eket, így chip nélküli útlevél is működhet. Állampolgárságok szerinti listát az ABF nem tesz közzé: a fenti feltételek az útlevélre és az utazóra vonatkoznak, nem az útlevelet kiállító országra.`,
        },
        {
          note: `Az eVisitor és a SmartGate két különböző dolog. A vízum teszi lehetővé a beszállást és a belépést; a SmartGate csupán az útlevél-ellenőrzés módja. A kapu használata semmit sem változtat a vízumfeltételein.`,
        },
        { h2: "Az Incoming Passenger Card továbbra is érvényes" },
        {
          p: `A legtöbb utasnak papíralapú érkezési kártyát, az Incoming Passenger Cardot (IPC) kell kitöltenie. A repülőn vagy a terminálban osztják ki, és angolul kell kitölteni. Az ABF több nyelven is közzétesz lefordított mintakártyákat, hogy a kérdések érthetőbbek legyenek, a leadott kártyát azonban angolul kell kitöltenie.`,
        },
        {
          p: `A kijáratnál a SmartGate-jegyet és az Incoming Passenger Cardot a Border Force vagy a biobiztonsági ellenőrzés munkatársának adja át. Digitális alternatíva az Australia Travel Declaration: az ABF szerint (2026. november 15-i állapot) a webes űrlapja csak a Western Sydney International Airportra érkező járatokhoz érhető el; aki más ausztrál repülőtérre érkezik, ne töltse ki. Ellenőrizze az ABF tájékoztatását az érkezési repülőterére vonatkozóan.`,
        },
        { source: { label: "Australian Border Force — Australia Travel Declaration", url: "https://www.abf.gov.au/entering-and-leaving-australia/australia-travel-declaration" } },
        { h2: "A képernyők nyelvei" },
        {
          p: `Az érkezési SmartGate-ek képernyői angol nyelvűek, és további ${F.smartgateArrivalLanguages} nyelv választható, köztük német, holland, francia, olasz, spanyol, koreai, valamint egyszerűsített és hagyományos kínai. Az indulási SmartGate-ek angolul, japánul, koreaiul és mandarinul jelenítenek meg szöveget.`,
        },
        { h2: "Kiutazáskor" },
        {
          p: `Az indulási SmartGate-eket minden érvényes, géppel olvasható útlevéllel rendelkező utas használhatja. Ez nem érvényes, ha olyan személlyel utazik, akinek segítségre van szüksége az utasítások követéséhez – például csecsemővel vagy kisgyermekkel.`,
        },
        { source: { label: "Australian Border Force (ABF) — Ki használhatja az érkezési SmartGate-et", url: "https://www.abf.gov.au/entering-and-leaving-australia/smartgate/arrivals/who-can-use-smartgates" } },
        { source: { label: "Australian Border Force (ABF) — SmartGate kiutazáskor", url: "https://www.abf.gov.au/entering-and-leaving-australia/smartgate/departures" } },
        { source: { label: "Australian Border Force (ABF) — Incoming Passenger Card", url: "https://www.abf.gov.au/entering-and-leaving-australia/crossing-the-border/at-the-border/incoming-passenger-card-(ipc)" } },
      ],
      faq: [
        {
          q: "Használhatják a magyar állampolgárok a SmartGate-et?",
          a: `Az ABF nem tesz közzé állampolgárságok szerinti listát. Az érkezési SmartGate-ek az érvényes útlevéllel rendelkező, legalább ${F.smartgateMinAge} éves és legalább ${F.smartgateMinHeight} magas utasok számára érhetők el; az ABF jelenleg minden útlevéllel teszteli a kapukat.`,
        },
        {
          q: "Szükségem van az Incoming Passenger Cardra akkor is, ha a SmartGate-et használom?",
          a: "Igen. A SmartGate-jegyet a kitöltött Incoming Passenger Carddal együtt adja le a kijáratnál. A kártyát angolul kell kitölteni.",
        },
        {
          q: "Használhatja az ötéves gyermekem a SmartGate-et?",
          a: `Nem. Az érkezési SmartGate-ek használatához legalább ${F.smartgateMinAge} évesnek kell lenni. A kisebb gyermekekkel utazó családokat hatósági munkatárs ellenőrzi.`,
        },
      ],
    },
    {
      slug: "folyadekok-kezipoggyaszban",
      enSlug: "airport-security-liquids",
      added: ADDED,
      title: `Folyadékok az Ausztráliából induló járatokon: a ${F.lagsContainer}-es szabály és a porokra vonatkozó korlát`,
      description: `Ausztráliából induló nemzetközi járatok: folyadékok, aeroszolok és gélek legfeljebb ${F.lagsContainer}-es tartályokban, átlátszó tasakban. A porok mennyisége is korlátozott.`,
      checked: CHECKED,
      practical: true,
      related: ["adovisszaterites-trs", "gyogyszerek-bevitele", "erkezes-ausztraliaba"],
      blocks: [
        {
          p: `Ausztrália korlátozza a folyadékokat, aeroszolokat, géleket és bizonyos porokat a kézipoggyászban a nemzetközi járatokon. A feladott poggyászra és a legtöbb belföldi járatra ezek a korlátok nem vonatkoznak.`,
        },
        { h2: "Mikor érvényesek a korlátok" },
        {
          ul: [
            "Ha nemzetközi járattal hagyja el Ausztráliát",
            "Ha Ausztrálián keresztül száll át egyik országból a másikba",
            "Egy ausztráliai nemzetközi terminálról induló járat belföldi szakaszán",
            "Ausztráliába tartó járatra való beszálláskor, az Ausztrália előtti utolsó megállónál",
          ],
        },
        { h2: "Folyadékok, aeroszolok és gélek" },
        {
          ul: [
            `Egy tartály legfeljebb ${F.lagsContainer} (illetve 100 g) űrtartalmú lehet – nagyobb tartály akkor sem engedélyezett, ha csak részben van tele`,
            `Minden tartálynak bele kell férnie egy átlátszó, visszazárható műanyag tasakba, amelynek négy oldala együtt legfeljebb ${F.lagsBagPerimeterCm} cm (például 20 × 20 cm)`,
            "Személyenként egy tasak; az Ön gondozásában lévő személyek, köztük gyermekek tasakját is viheti",
            "Az aeroszoloknak kupakkal vagy zárral kell rendelkezniük",
          ],
        },
        {
          p: `A kenhető krémek és a lágy élelmiszerek folyadéknak vagy gélnek számítanak. A hivatalos lista a Vegemite-ot, a mogyoróvajat, a mézet és a joghurtot említi – olyan ajándékokat, amelyeken az utazók az ellenőrzésnél gyakran fennakadnak.`,
        },
        { h2: "Porok" },
        {
          p: `A szervetlen porokat – például sót, sós bőrradírt, homokot és egyes hintőporokat – legfeljebb ${F.powderLimit}-es tartályokban szabad vinni, és a személyenkénti összmennyiség nem haladhatja meg a ${F.powderLimit}-t. A szerves porok, például a tápszer, a kávé, a fehérjepor, a liszt, a fűszerek és a cukor, nincsenek korlátozva. Előfordulhat, hogy a porokat az ellenőrzésnél külön kell bemutatnia.`,
        },
        { h2: "Kivételek" },
        {
          ul: [
            "Babatermékek ésszerű mennyiségben",
            "A repülés alatt szükséges vényköteles és vény nélkül kapható gyógyszerek – előfordulhat, hogy igazolást, például orvosi levelet kell bemutatnia",
            "Orvostechnikai eszközök és orvosi felszerelések",
          ],
        },
        { h2: "Duty-free" },
        {
          p: `A repülőtéren vásárolt duty-free folyadékoknak abban a lezárt, sérülésbiztos tasakban kell maradniuk, amelybe becsomagolták őket, a vásárlási bizonylattal együtt.`,
        },
        { source: { label: "Department of Home Affairs (TravelSECURE) — Mit vihet magával és mit nem", url: "https://www.homeaffairs.gov.au/about-us/what-we-do/travelsecure/security-screening-at-airports/what-you-can-and-cant-bring" } },
      ],
      faq: [
        {
          q: "Az ausztrál belföldi járatokon is érvényesek a folyadékkorlátok?",
          a: "A legtöbb belföldi járaton nem. Érvényesek viszont egy nemzetközi terminálról induló járat belföldi szakaszán.",
        },
        {
          q: "Vihetek egy üveg Vegemite-ot a kézipoggyászomban?",
          a: `Csak legfeljebb ${F.lagsContainer}-es tartályban, a folyadékoknak szánt tasakban. A nagyobb üvegek a feladott poggyászba valók.`,
        },
        {
          q: "Korlátozott a tápszer?",
          a: "A por alakú tápszer szerves por, ezért nincs korlátozva. Az ésszerű mennyiségű babatermékekre nem vonatkoznak a folyadékkorlátok.",
        },
      ],
    },
    {
      slug: "penz-es-borravalo",
      enSlug: "money-and-tipping",
      added: ADDED,
      title: "Pénz Ausztráliában: készpénz, kártyás felárak, GST és borravaló",
      description: `Az árak tartalmazzák a ${F.gstPercent}%-os GST-t, a kártyás felárak 2026. október 1-jétől tilosak, a borravaló önkéntes. A ${F.cashReportThreshold} feletti készpénzt be kell jelenteni.`,
      checked: CHECKED,
      practical: true,
      related: ["adovisszaterites-trs", "telefon-es-sim-kartya", "unnepnapok-ausztralia"],
      blocks: [
        {
          p: `Ausztráliában ausztrál dollárral (AUD) fizetnek. Néhány szabályt érdemes ismernie, mielőtt bármit kifizet – ezek egyike nemrég változott.`,
        },
        { h2: "A címkén szereplő ár tartalmazza az adót" },
        {
          p: `A Goods and Services Tax (GST, az áfához hasonló forgalmi adó) mértéke ${F.gstPercent}%, és az üzleteknek a GST-t tartalmazó teljes árat kell feltüntetniük. Amit lát, azt fizeti a kasszánál.`,
        },
        { h2: "Nincs több kártyás felár" },
        {
          p: `2026. október 1-jétől az üzletek nem számíthatnak fel felárat a Visa-, Mastercard-, American Express- vagy eftpos-kártyás fizetésért – legyen szó hitel-, betéti vagy előre fizetett kártyáról. Ezt megelőzően sok kávézó és taxi százalékos felárat számolt fel kártyás fizetésnél. Ha most mégis kártyás felárat számolnak fel Önnek, érdemes rákérdezni.`,
        },
        {
          note: "A hétvégi és ünnepnapi felárak más kategóriába tartoznak, és továbbra is megengedettek – egyes kávézók és éttermek vasárnap és ünnepnapokon felárat számolnak fel. Emellett saját bankja is felszámíthat külföldi tranzakciós díjat; ez az Ön és a bankja közötti ügy.",
        },
        { h2: "Borravaló" },
        {
          p: `A Tourism Australia szerint a borravaló önkéntes, és a legtöbb helyen nem várják el. Az elegánsabb éttermekben jó kiszolgálásért mintegy 10% szokásos. Aki kávézóban vagy taxiban nem ad borravalót, azzal senkit sem sért meg.`,
        },
        { h2: `A ${F.cashReportThreshold} feletti készpénzt be kell jelenteni` },
        {
          p: `Nincs felső határa annak, mennyi pénzt vihet be Ausztráliába vagy vihet ki onnan. Ha azonban bármilyen pénznemben összesen ${F.cashReportThreshold} vagy annál nagyobb értékű készpénz és fizetőeszköz – például utazási csekk, csekk vagy pénzesutalvány – van Önnél, ezt be- és kiutazáskor is be kell jelentenie.`,
        },
        {
          ul: [
            "A vámellenőrzés előtt jelentse be online, az AUSTRAC űrlapján, és őrizze meg a visszaigazolást",
            "Ha nem tudja használni az online űrlapot, papíralapú nyomtatványt kaphat a Border Force-tól vagy a rendőrségtől",
            "Az Incoming Passenger Card 5. kérdése ugyanerre kérdez rá",
            "A bejelentés ingyenes. Törvénybe ütközik a készpénzt több utas között szétosztani, hogy az összeg a küszöb alatt maradjon",
          ],
        },
        { source: { label: "AUSTRAC — Pénz szállítása nemzetközi határokon át", url: "https://www.austrac.gov.au/individuals/moving-money-across-international-borders" } },
        { source: { label: "ACCC — Kártyás felárak (card surcharges)", url: "https://www.accc.gov.au/consumers/pricing/card-surcharges" } },
        { source: { label: "Tourism Australia — Fontos tudnivalók Ausztráliáról", url: "https://www.australia.com/en/facts-and-planning/about-australia/key-facts-about-australia.html" } },
      ],
      faq: [
        {
          q: `Tilos ${F.cashReportThreshold} vagy annál több készpénzt bevinni Ausztráliába?`,
          a: `Nem. Felső határ nincs. A ${F.cashReportThreshold} vagy annál nagyobb összegű készpénzt és hasonló fizetőeszközöket csupán be kell jelenteni.`,
        },
        {
          q: "Felszámíthatnak még az üzletek felárat a kártyás fizetésért?",
          a: `A Visa-, Mastercard-, American Express- és eftpos-kártyák esetében 2026. október 1-jétől már nem. A hétvégi és ünnepnapi felárak más kategóriába tartoznak, és továbbra is megengedettek.`,
        },
        {
          q: "Kell borravalót adnom Ausztráliában?",
          a: "Ez önkéntes. Az elegánsabb éttermekben mintegy 10% szokásos; máshol nem várják el.",
        },
      ],
    },
    {
      slug: "adovisszaterites-trs",
      enSlug: "tourist-refund-scheme",
      added: ADDED,
      title: `Tourist Refund Scheme (TRS): a GST visszaigénylése kiutazáskor (${F.trsMinSpend} felett)`,
      description: `Legalább ${F.trsMinSpend} egy kereskedőnél, az indulás előtti ${F.trsDays} napon belül, az áru Önnél van, a repülőtéren legkésőbb ${F.trsCutoffMinutes} perccel indulás előtt igényelve.`,
      checked: CHECKED,
      practical: true,
      related: ["penz-es-borravalo", "folyadekok-kezipoggyaszban", "erkezes-ausztraliaba"],
      blocks: [
        {
          p: `A látogatók visszaigényelhetik a GST-t – bor esetében a Wine Equalisation Taxot (WET) is – az Ausztráliában vásárolt és kiutazáskor magukkal vitt árukra. A Tourist Refund Scheme-et (TRS) az Australian Border Force intézi a repülőtéren, az indulás napján.`,
        },
        { h2: "A feltételek" },
        {
          ul: [
            `Egyetlen vállalkozásnál – egy ABN-nél (ausztrál cégazonosító számnál) – legalább ${F.trsMinSpend} összeget költött (a GST-vel együtt). Ez lehet ugyanazon vállalkozás több számlája is`,
            `Az árukat a kiutazása előtti ${F.trsDays} napon belül vásárolta`,
            "Megvannak az eredeti adószámlák (tax invoices). Az AUD 1,000 feletti számlákon szerepelnie kell az Ön nevének",
            "Az árukat kiutazáskor magánál tartja – postán vagy fuvarozással nem küldhetők el",
          ],
        },
        { h2: "Igénylés a repülőtéren" },
        {
          p: `Az indulás napján mutassa be útlevelét, beszállókártyáját, az árukat és az eredeti számlákat a TRS-pultnál, legkésőbb ${F.trsCutoffMinutes} perccel a menetrend szerinti indulás előtt. Az ABF azt javasolja, hogy ${F.trsArriveMinutes} perccel indulás előtt legyen ott, mert csúcsidőben hosszú lehet a sor.`,
        },
        {
          ul: [
            "Nem igényelhet online, az indulás napja előtt, sem belföldi repülőtéren",
            "Készpénzes visszatérítés nincs – az összeget hitelkártyára (Amex, Diners, JCB, Mastercard, UnionPay vagy Visa) vagy ausztrál bankszámlára utalják, általában 60 napon belül",
            "A hivatalos TRS-alkalmazás QR-kódként tárolja adatait és számláit, hogy gyorsabban haladjon a sor; a személyes igénylést nem váltja ki",
          ],
        },
        { h2: "Mire nem jár visszatérítés" },
        {
          ul: [
            "Szolgáltatásokra – szállás, túrák, taxi, bérautó",
            "Egészben vagy részben Ausztráliában elfogyasztott árukra, köztük ételekre, italokra, parfümre és étrend-kiegészítőkre",
            "A 22% alatti alkoholtartalmú boron kívüli alkoholra, valamint dohányárura",
            "Ajándékkártyákra és utalványokra, továbbá a hazaküldetett árukra",
          ],
        },
        { source: { label: "Australian Border Force (ABF) — Tourist Refund Scheme", url: "https://www.abf.gov.au/entering-and-leaving-australia/tourist-refund-scheme" } },
        { source: { label: "Australian Border Force (ABF) — Az igénylés benyújtása", url: "https://www.abf.gov.au/entering-and-leaving-australia/tourist-refund-scheme/making-the-claim" } },
      ],
      faq: [
        {
          q: `Összeadhatom különböző üzletek számláit, hogy elérjem a ${F.trsMinSpend} összeget?`,
          a: `Nem. A ${F.trsMinSpend} összeget egy vállalkozásnál (ugyanazon ABN-nél) kell elköltenie, de ez megoszolhat a vállalkozás több számlája között.`,
        },
        {
          q: "Kérhetem a visszatérítést készpénzben?",
          a: "Nem. A visszatérítést hitelkártyára vagy ausztrál bankszámlára utalják.",
        },
        {
          q: "Meddig nyújthatom be az igénylést?",
          a: `Legkésőbb ${F.trsCutoffMinutes} perccel a menetrend szerinti indulás előtt. Az ABF azt javasolja, hogy ${F.trsArriveMinutes} perccel indulás előtt legyen a TRS-pultnál.`,
        },
      ],
    },
    {
      slug: "egeszsegugyi-ellatas-latogatoknak",
      enSlug: "healthcare-for-visitors",
      added: ADDED,
      title: "Orvosi költségek Ausztráliában: Magyarországnak nincs egészségügyi egyezménye Ausztráliával",
      description: `Magyarország nem kötött kölcsönös egészségügyi egyezményt Ausztráliával – a kezelést Ön fizeti. Ilyen egyezménye csak ${F.rhcaCountries} országnak van.`,
      checked: CHECKED,
      practical: true,
      related: ["gyogyszerek-bevitele", "segelyhivo-szamok-ausztralia", "erkezes-ausztraliaba"],
      blocks: [
        {
          p: "A legfontosabb előre: Magyarországnak nincs Reciprocal Health Care Agreementje (RHCA, kölcsönös egészségügyi ellátásról szóló egyezménye) Ausztráliával. A Magyarországról érkező látogatók a kórházi, mentő- és orvosi költségeket teljes összegben maguk fizetik – hacsak nincs biztosításuk. Ezért javasoljuk, hogy kössön olyan utasbiztosítást, amely fedezi a külföldi orvosi költségeket.",
        },
        {
          note: "A Department of Home Affairs az eVisitor oldalán egyértelműen fogalmaz: Ön személyesen felel minden ausztráliai egészségügyi költségéért, és a hatóság egészségbiztosítást javasol.",
        },
        {
          p: "Ausztrália állami egészségügyi rendszere, a Medicare, a lakosok számára készült. A látogatók maguk fizetik a kezelésüket – kivéve, ha országuknak RHCA-ja van Ausztráliával.",
        },
        { h2: `A ${F.rhcaCountries} egyezményes ország` },
        {
          p: "Belgium, Finnország, Írország, Olaszország, Málta, Hollandia, Új-Zéland, Norvégia, Szlovénia, Svédország és az Egyesült Királyság.",
        },
        {
          note: "Magyarország nem szerepel ezen a listán. Egyezménye többek között Németországnak, Franciaországnak, Spanyolországnak, Ausztriának, Svájcnak, Dél-Koreának, Kínának és Tajvannak sincs. Az ezekből az országokból érkező látogatók minden kórházi, mentő- és orvosi költséget maguk viselnek, ha nincs biztosításuk.",
        },
        { h2: "Mit fedez az egyezmény (csak az egyezményes országok esetében)" },
        {
          ul: [
            "Orvosilag szükséges, kórházon kívüli ellátást (például háziorvosnál, GP-nél)",
            "Orvosilag szükséges ellátást állami betegként állami kórházban, fekvő- és járóbeteg-ellátásban egyaránt",
            "Egyes vényköteles gyógyszereket a PBS (Pharmaceutical Benefits Scheme) keretében, általános díjtétellel",
          ],
        },
        {
          p: "Az Írországból (és Új-Zélandról) érkező látogatók esetében csak az állami kórházi ellátás és a PBS-gyógyszerek tartoznak a fedezet alá – az orvosi vizitek nem. Ők nem regisztrálnak a Medicare-be, és a kórházban vagy a gyógyszertárban kell kérniük, hogy az egyezmény alapján lássák el őket.",
        },
        { h2: "Mit nem fedez" },
        {
          ul: [
            "Magánbetegként történő ellátást állami vagy magánkórházban",
            "Az Ausztráliába gyógykezelés céljából történő utazást",
            "Semmit, ami orvosilag nem szükséges",
          ],
        },
        { h2: "Meddig érvényes a fedezet" },
        {
          ul: [
            "Olaszország és Málta: az érkezéstől legfeljebb 6 hónapig, vagy a vízum lejártáig, ha az korábbi",
            "Egyesült Királyság és Írország: a vízum lejártáig",
            "Hollandia, Belgium, Norvégia és Szlovénia: amíg a hazai biztosítás, az EHIC (Európai Egészségbiztosítási Kártya) vagy a vízum le nem jár – amelyik előbb következik be",
          ],
        },
        { h2: "Regisztráció a Medicare-be" },
        {
          p: "Az egyezményes országokból érkező látogatók (Írország és Új-Zéland kivételével) regisztrálnak a Medicare-be, és sárga Medicare-kártyát kapnak. Ehhez útlevélre, vízumra és a hazai biztosítási fedezetük igazolására van szükségük – ez általában az EHIC (az Egyesült Királyság lakosainál a GHIC) vagy a nemzeti egészségbiztosítási kártya. Akik csak rövid ideig tartózkodnak Ausztráliában, és nincs szükségük ellátásra, nem kötelesek regisztrálni. A regisztráció előtti ellátás a regisztrációt követően is fedezet alá eshet.",
        },
        { source: { label: "Services Australia — Reciprocal Health Care Agreements", url: "https://www.servicesaustralia.gov.au/reciprocal-health-care-agreements" } },
        { source: { label: "Services Australia — Látogatás Ausztráliában", url: "https://www.servicesaustralia.gov.au/visiting-australia" } },
        { source: { label: "Department of Home Affairs — eVisitor (subclass 651): egészségbiztosítás", url: F.officialUrl } },
      ],
      faq: [
        {
          q: "Van Magyarországnak egészségügyi egyezménye Ausztráliával?",
          a: "Nincs. Magyarország nem kötött Reciprocal Health Care Agreementet Ausztráliával. A Magyarországról érkező látogatóknak olyan utasbiztosítást javaslunk, amely fedezi az orvosi költségeket.",
        },
        {
          q: "Kötelező az egészségbiztosítás az eVisitorhoz?",
          a: "A Department of Home Affairs javasolja, és felhívja a figyelmet arra, hogy Ön személyesen felel minden ausztráliai egészségügyi költségéért. Saját vízumfeltételeit a VEVO-ban vagy a vízum megadásáról szóló levélben ellenőrizheti.",
        },
        {
          q: "Mely európai országoknak van egyezménye Ausztráliával?",
          a: `Összesen ${F.rhcaCountries} országnak: Belgiumnak, Finnországnak, Írországnak, Olaszországnak, Máltának, Hollandiának, Norvégiának, Szlovéniának, Svédországnak és az Egyesült Királyságnak – továbbá Új-Zélandnak.`,
        },
      ],
    },
    {
      slug: "gyogyszerek-bevitele",
      enSlug: "bringing-medicines",
      added: ADDED,
      title: `Gyógyszerek bevitele Ausztráliába: a ${F.medicineSupplyMonths} hónapos szabály`,
      description: `Legfeljebb ${F.medicineSupplyMonths} havi készlet saját használatra, eredeti csomagolásban, vénnyel vagy orvosi levéllel – és bejelentve. Egyes gyógyszerek tilosak.`,
      checked: CHECKED,
      practical: true,
      related: ["egeszsegugyi-ellatas-latogatoknak", "folyadekok-kezipoggyaszban", "smartgate-ausztralia"],
      blocks: [
        {
          p: `Ausztrália engedély nélkül megengedi az utazóknak, hogy saját használatra gyógyszert vigyenek be – az úgynevezett „traveller's exemption” (utazói mentesség) alapján, ha annak feltételei teljesülnek. A mentesség az Önnel együtt utazó közeli családtagra is vonatkozik.`,
        },
        { h2: "A feltételek" },
        {
          ul: [
            `Legfeljebb ${F.medicineSupplyMonths} havi készletet vigyen magával`,
            "A gyógyszereket lehetőleg az eredeti, gyógyszertári címkével ellátott csomagolásban tartsa",
            "Tartsa magánál a vényt vagy orvosa levelét, amely tartalmazza a gyógyszer nevét és adagolását",
            "Érkezéskor minden gyógyszert jelentsen be az Australian Border Force-nak",
            "Gyógyszereit ne adja és ne adja el másnak, a megmaradt mennyiséget pedig kiutazáskor vigye magával",
          ],
        },
        { h2: "Erős fájdalomcsillapítók, ADHD-gyógyszerek és altatók" },
        {
          p: "Az Office of Drug Control egyértelművé teszi, hogy az olyan vényköteles gyógyszerek, mint a morfin, az oxikodon, a metadon, a metilfenidát, az Adderall és a benzodiazepinek, a traveller's exemption hatálya alá tartoznak – vénnyel vagy orvosi levéllel. Minden kodeintartalmú gyógyszerhez, erősségtől függetlenül, szintén vény vagy orvosi levél szükséges.",
        },
        { h2: "Gyógyszerek, amelyeket nem vihet be" },
        {
          ul: [
            "Abortívumok, például a mifeprisztón (RU486)",
            "Johimbe (johimbin)",
            "Aminofenazon, aminopirin, dipiron (metamizol)",
            "Amigdalin (laetril)",
          ],
        },
        {
          note: "A metamizol (dipiron) szerepel ezen a listán. Csomagolás előtt ellenőrizze ebből a szempontból az úti gyógyszeres csomagját.",
        },
        { h2: "Ha elfogy a gyógyszere" },
        {
          p: "Forduljon ausztrál orvoshoz (GP), hogy ausztrál vényt kapjon. A gyógyszerek otthonról való küldése korlátozott: a vényköteles gyógyszerekhez érvényes ausztrál vény szükséges, a küldemény nem haladhatja meg a 3 havi készletet, az ellenőrzött szereket és a vape-eket pedig egyáltalán nem lehet postázni.",
        },
        { source: { label: "Therapeutic Goods Administration (TGA) — Belépés Ausztráliába gyógyszerekkel", url: "https://www.tga.gov.au/resources/consumer-information-and-resources/travelling-medicines-and-medical-devices/entering-australia" } },
        { source: { label: "Office of Drug Control — Utazás Ausztráliába gyógyszerekkel", url: "https://www.odc.gov.au/travellers/travelling-or-australia-medicines-and-medical-devices" } },
        { source: { label: "TGA — Personal Importation Scheme", url: "https://www.tga.gov.au/products/unapproved-therapeutic-goods/access-pathways/personal-importation-scheme" } },
      ],
      faq: [
        {
          q: "Mennyi gyógyszert vihetek magammal Ausztráliába?",
          a: `Legfeljebb ${F.medicineSupplyMonths} havi készletet saját használatra vagy az Önnel utazó közeli családtag számára.`,
        },
        {
          q: "Vihetem magammal az ADHD-gyógyszereimet?",
          a: "Az olyan gyógyszerek, mint a metilfenidát és az Adderall, a traveller's exemption hatálya alá tartoznak, ha vény vagy orvosi levél van Önnél, és bejelenti őket.",
        },
        {
          q: "Küldhet nekem a családom gyógyszert Ausztráliába?",
          a: "Csak szigorú feltételekkel. A vényköteles gyógyszerekhez érvényes ausztrál vény szükséges, az ellenőrzött szereket pedig nem lehet postázni.",
        },
      ],
    },
    {
      slug: "dohanyzas-vape-alkohol",
      enSlug: "smoking-vaping-and-alcohol",
      added: ADDED,
      title: "Dohányzás, vape és alkohol Ausztráliában: szabályok, amelyeket a látogatók gyakran figyelmen kívül hagynak",
      description: `Vape csak gyógyszertárban kapható; az utazók ${F.vapeDevices} darabot vihetnek be saját kezelésükre. Alkohol ${F.legalAge} éves kortól, zárt közterekben dohányzási tilalom.`,
      checked: CHECKED,
      practical: true,
      related: ["autovezetes-ausztraliaban", "gyogyszerek-bevitele", "smartgate-ausztralia"],
      blocks: [
        {
          p: `Ausztrália a vape-eket (e-cigarettákat) gyógyászati termékként, nem pedig fogyasztási cikként szabályozza. Ez sok látogatót meglep – különösen azokat, akik otthon szupermarketben vagy trafikban vásárolnak vape-et.`,
        },
        { h2: "Vape" },
        {
          ul: [
            "Vape-et csak a részt vevő gyógyszertárak árusítanak. Dohányboltok, vape-boltok és újságárusok nem árusíthatnak vape-et, sem nikotinnal, sem anélkül",
            `A ${F.legalAge}. életévüket betöltött felnőttek legfeljebb 20 mg/mL nikotintartalmú vape-et adott esetben vény nélkül is vásárolhatnak gyógyszertárban, ahol az adott állam joga ezt megengedi – személyazonosító igazolvánnyal, egyhavi készletre korlátozva, és csak menta, mentol vagy dohány ízben`,
            "Saját használatra nem rendelhet vape-et külföldi weboldalakról, vénnyel sem",
            "Egyes államok tiltják a nikotinos vape birtoklását vény nélkül",
          ],
        },
        { h2: "Vape bevitele" },
        {
          p: `A repülővel vagy hajóval érkező utazók legfeljebb ${F.vapeDevices} vape-et, ${F.vapeAccessories} tartozékot (patront, kapszulát vagy podot) és ${F.vapeLiquid} folyadékot vihetnek be. A TGA szerint ezeknek az utazó saját kezelését vagy egy, az utazó gondozásában lévő, ugyanazon a járaton vagy hajón utazó személy kezelését kell szolgálniuk. A Border Force munkatársai lefoglalhatják azokat az árukat, amelyeket jogosulatlan behozatalnak ítélnek.`,
        },
        { h2: "Dohányzás" },
        {
          p: `${F.legalAge} év alatti személynek dohányárut eladni tilos. Zárt közterekben minden államban és territóriumban tilos a dohányzás – többek között a tömegközlekedési eszközökön, irodákban, bevásárlóközpontokban, mozikban és repülőtereken. A szabadtéri helyekre, például a vendéglátóhelyek teraszaira, a strandokra és a játszóterekre vonatkozó szabályok államonként eltérnek. A vámmentesen bevihető dohányáru mennyisége is korlátozott.`,
        },
        { h2: "Alkohol" },
        {
          ul: [
            `Alkoholt vásárolni vagy engedéllyel rendelkező vendéglátóhelyen fogyasztani ${F.legalAge} éves kortól lehet`,
            "Azt, hogy hol szabad a szabadban alkoholt fogyasztani, az államok és az önkormányzatok határozzák meg – sok közterület alkoholmentes övezet",
            `A járművezetőkre vonatkozó véralkoholszint-határ ${BAC} (azaz 0,5 ezrelék) – a tanuló és a próbaidős jogosítvánnyal rendelkező kezdő vezetők esetében pedig nulla`,
          ],
        },
        { source: { label: "TGA — Vape: tájékoztatás magánszemélyeknek", url: "https://www.tga.gov.au/products/unapproved-therapeutic-goods/therapeutic-vaping-goods/vaping-hub/vapes-information-individuals-and-patients" } },
        { source: { label: "Department of Health — Dohányzásra és dohánytermékekre vonatkozó törvények Ausztráliában", url: "https://www.health.gov.au/topics/smoking-vaping-and-tobacco/about-smoking/laws-in-australia" } },
        { source: { label: "Department of Health — Alkoholra vonatkozó törvények Ausztráliában", url: "https://www.health.gov.au/topics/alcohol/about-alcohol/alcohol-laws-in-australia" } },
      ],
      faq: [
        {
          q: "Vehetek vape-et Ausztráliában újságárusnál?",
          a: "Nem. Vape-et csak a részt vevő gyógyszertárak árusíthatnak. Más kereskedők számára mindenféle vape árusítása tilos.",
        },
        {
          q: "Hány vape-et vihetek be Ausztráliába?",
          a: `Legfeljebb ${F.vapeDevices} vape-et, ${F.vapeAccessories} tartozékot és ${F.vapeLiquid} folyadékot – saját kezelésre vagy az Ön gondozásában lévő, Önnel utazó személy számára.`,
        },
        {
          q: "Hány éves kortól lehet alkoholt fogyasztani Ausztráliában?",
          a: `${F.legalAge} éves kortól. Alkohol vásárlásához vagy engedéllyel rendelkező vendéglátóhelyen való fogyasztásához legalább ${F.legalAge} évesnek kell lennie.`,
        },
      ],
    },
    {
      slug: "segelyhivo-szamok-ausztralia",
      enSlug: "emergency-and-safety",
      added: ADDED,
      title: `Segélyhívó számok Ausztráliában: ${F.emergency}, ${F.emergencyMobile} – és miért nem működik a 911`,
      description: `${F.emergency}: rendőrség, tűzoltóság, mentők; ${F.emergencyMobile} csak mobilról. A 911-et nem irányítják át. Nem sürgős rendőrségi ügyek: ${F.policeAssistance}. Tolmács kérésre.`,
      checked: CHECKED,
      practical: true,
      related: ["egeszsegugyi-ellatas-latogatoknak", "telefon-es-sim-kartya", "autovezetes-ausztraliaban"],
      blocks: [
        {
          p: `A Triple Zero (${F.emergency}) Ausztrália segélyhívó száma a rendőrség, a tűzoltóság és a mentőszolgálat eléréséhez életveszélyes vagy sürgős helyzetekben. A hívás ingyenes – vezetékes telefonról, mobiltelefonról, nyilvános telefonról vagy műholdas telefonról egyaránt.`,
        },
        { h2: "A számok" },
        {
          ul: [
            `${F.emergency} — rendőrség, tűzoltóság, mentőszolgálat`,
            `${F.emergencyMobile} — csak mobiltelefonról működik, és ugyanahhoz a ${F.emergency}-s szolgálathoz kapcsol. Nem élvez elsőbbséget a ${F.emergency}-val szemben`,
            `${F.policeAssistance} — Police Assistance Line, nem sürgős rendőrségi ügyekre`,
            `${F.ses} — State Emergency Service, segítség árvíz, vihar és cunami esetén, ha nincs életveszély`,
            `Ne hívja a 911-et – a 911-re érkező hívásokat nem irányítják át a ${F.emergency}-ra`,
          ],
        },
        { h2: "Ha nem beszél angolul" },
        {
          p: `Hívja a ${F.emergency}-t, mondja azt, hogy „police”, „fire” vagy „ambulance”, és maradjon a vonalban. Tolmácsot biztosítanak.`,
        },
        { h2: "Mobiltelefon és hálózati lefedettség" },
        {
          ul: [
            `Ha az Ön hálózatán nincs térerő, a telefon automatikusan egy másik elérhető hálózatot használ a ${F.emergency} eléréséhez – akár SIM-kártya nélkül is`,
            `Ha egyik hálózaton sincs térerő, mobiltelefonról nem éri el a ${F.emergency}-t. Az ausztrál Outback nagy részén nincs lefedettség`,
            `A ${F.emergency} SMS-ben nem érhető el`,
            "Ha a hívás körülbelül 5 másodpercen belül nem jön létre, tegye le, és próbálja újra",
          ],
        },
        {
          note: `Ausztrália 3G-hálózatait lekapcsolták. Előfordulhat, hogy a 3G-s telefonok és egyes régebbi 4G-s telefonok – különösen a külföldön vásároltak – nem tudják hívni a ${F.emergency}-t. A szabályozó hatóság nem javasolja, hogy ezt a ${F.emergency} felhívásával tesztelje; kérdezze inkább mobilszolgáltatóját.`,
        },
        { source: { label: "Department of Infrastructure — Triple Zero (000)", url: "https://www.infrastructure.gov.au/media-communications/phone/triple-zero" } },
        { source: { label: "ACMA — A 3G-hálózat lekapcsolása", url: "https://www.acma.gov.au/3g-network-switch" } },
      ],
      faq: [
        {
          q: "Működik a 911 Ausztráliában?",
          a: `Nem. A 911-re érkező hívásokat nem irányítják át. Hívja a ${F.emergency}-t, vagy mobilról a ${F.emergencyMobile}-t.`,
        },
        {
          q: `Hívhatom a ${F.emergency}-t ausztrál SIM-kártya nélkül?`,
          a: `Igen, amíg bármelyik mobilhálózaton van térerő. A telefon a ${F.emergency} hívásához bármely elérhető hálózathoz csatlakozik, aktív SIM nélkül is.`,
        },
        {
          q: `Küldhetek SMS-t a ${F.emergency}-ra?`,
          a: `Nem. A ${F.emergency} SMS-ben nem érhető el.`,
        },
      ],
    },
    {
      slug: "telefon-es-sim-kartya",
      enSlug: "phones-and-sim-cards",
      added: ADDED,
      title: "Telefon és SIM-kártya Ausztráliában: személyazonosság-ellenőrzés és a 3G lekapcsolása",
      description:
        "Ausztrál feltöltőkártyás SIM csak személyazonosság-ellenőrzéssel – az Ön nevére kiállított útlevelet elfogadják. Előre ellenőrizze, hogy telefonja támogatja-e a 4G/5G-t.",
      checked: CHECKED,
      practical: true,
      related: ["segelyhivo-szamok-ausztralia", "konnektorok-es-feszultseg", "penz-es-borravalo"],
      blocks: [
        {
          p: "Roamingban használhatja otthoni előfizetését, vagy vásárolhat ausztrál feltöltőkártyás SIM-kártyát. A helyi SIM esetében két dologban tér el Ausztrália sok más országtól: a személyazonosság-ellenőrzésben és a 3G megszűnésében.",
        },
        { h2: "A személyazonosság-ellenőrzés" },
        {
          p: "A jogszabály szerint a mobilszolgáltatóknak a feltöltőkártyás előfizetés aktiválásakor rögzíteniük kell az Ön nevét, születési dátumát és címét, és ellenőrizniük kell személyazonosságát. Az Ön nevére kiállított útlevél az elfogadott dokumentumok közé tartozik – nem kell ausztrál útlevélnek lennie. A dokumentum nem lehet lejárt.",
        },
        {
          p: "A szolgáltatók más módon is ellenőrizhetik a személyazonosságot, például hatósági dokumentumokkal való egyeztetéssel, meglévő ügyfélfiókon, kártyás fizetésen vagy akkreditált digitális azonosító szolgáltatáson keresztül. Hogy egy adott szolgáltató hogyan teszi ezt – üzletben vagy online –, azt a szolgáltató dönti el.",
        },
        { h2: "Először a telefonját ellenőrizze" },
        {
          p: `Ausztrália 3G-hálózatait lekapcsolták. A csak 3G-s telefonok egyáltalán nem működnek, és egyes 4G-s telefonok, amelyek a hívásokhoz a 3G-re támaszkodnak, sem telefonálni, sem a segélyhívót elérni nem tudnak. Leginkább a régebbi 4G-s telefonokat és a külföldön vásárolt készülékeket érinti. A szolgáltatók nem aktiválhatnak olyan telefont, amelyről megállapítják, hogy nem tudja hívni a Triple Zerót (${F.emergency}).`,
        },
        {
          ul: [
            "Fizetés előtt kérje a szolgáltató megerősítését arról, hogy az Ön készüléke működik a 4G/5G-hálózatán, és támogatja a VoLTE-hívásokat",
            `Ne a ${F.emergency} felhívásával tesztelje a segélyhívást`,
          ],
        },
        {
          note: "A feltöltőkártyás előfizetésekre vonatkozó személyazonosság-ellenőrzési szabályokat 2026-ban felülvizsgálja a szabályozó hatóság (ACMA). Az alapelvek – útlevelet is elfogadó személyazonosság-ellenőrzés – évek óta érvényesek.",
        },
        { source: { label: "ACMA — Személyazonosság-ellenőrzés feltöltőkártyás mobiloknál", url: "https://www.acma.gov.au/id-checks-prepaid-mobiles" } },
        { source: { label: "Federal Register of Legislation — Identity Checks for Prepaid Mobile Carriage Services Determination 2017", url: "https://www.legislation.gov.au/F2017L00399/latest/text" } },
        { source: { label: "ACMA — Hogy a mobilok a 3G lekapcsolása után is elérjék a 000-t", url: "https://www.acma.gov.au/ensuring-mobiles-can-reach-000-after-3g-shutdown" } },
      ],
      faq: [
        {
          q: "Vásárolhatok magyar útlevéllel ausztrál SIM-kártyát?",
          a: "Igen. Az Ön nevére kiállított útlevél elfogadott személyazonosító dokumentum a feltöltőkártyás előfizetés aktiválásához. Nem lehet lejárt.",
        },
        {
          q: "Működik az otthoni telefonom Ausztráliában?",
          a: `A legtöbb újabb telefon igen, de a 3G-hálózatokat lekapcsolták. Előfordulhat, hogy a régebbi 4G-s telefonok és egyes külföldön vásárolt készülékek nem tudnak telefonálni vagy elérni a ${F.emergency}-t – ellenőriztesse készülékét a szolgáltatóval.`,
        },
      ],
    },
    {
      slug: "konnektorok-es-feszultseg",
      enSlug: "power-plugs",
      added: ADDED,
      title: `Konnektorok Ausztráliában: I típusú csatlakozó és ${F.voltage} ${F.frequency}`,
      description: `Ausztráliában két lapos, fordított V alakban álló érintkezős (I típusú) csatlakozót és ${F.voltage}, ${F.frequency} hálózatot használnak. Nézze meg töltője címkéjét.`,
      checked: CHECKED,
      practical: true,
      related: ["telefon-es-sim-kartya", "penz-es-borravalo", "erkezes-ausztraliaba"],
      blocks: [
        {
          p: `Az ausztrál konnektorokba két lapos, fordított V alakban álló fém érintkezővel rendelkező csatlakozó illik, néha középen egy harmadik érintkezővel. A Tourism Australia „Type 1”-nek nevezi; nemzetközileg többnyire I típusként ismert. A kerek érintkezős európai csatlakozók adapter nélkül nem illenek bele.`,
        },
        { h2: "Feszültség" },
        {
          p: `A hálózati feszültség ${F.voltage}, ${F.frequency} (a Tourism Australia a 220–240 V-os tartományt is említi). A legtöbb telefon- és laptoptöltő 100–240 V-ra készült, és egyszerű csatlakozóadapterrel is működik. Nézze meg a címkét: ha az nem fedi le a 230 V-ot, nem csak adapterre, hanem feszültségátalakítóra is szüksége lesz.`,
        },
        { h2: "Mit érdemes becsomagolni" },
        {
          ul: [
            "I típusú úti adaptert vagy többországos adaptert",
            "Feszültségátalakítót csak azokhoz a készülékekhez, amelyek nem 230 V-ra készültek",
          ],
        },
        { source: { label: "Tourism Australia — Hasznos tippek ausztráliai utazásához", url: "https://www.australia.com/en-us/facts-and-planning/about-australia/useful-tips.html" } },
        { source: { label: "Tourism Australia — A végső csomagolási lista Ausztráliához", url: "https://www.australia.com/en/facts-and-planning/planning-tools/ultimate-australia-packing-list.html" } },
      ],
      faq: [
        {
          q: "Szükségem van adapterre Ausztráliában?",
          a: "Igen, ha a csatlakozói nem az ausztrál, két lapos, fordított V alakban álló érintkezős típusnak felelnek meg. A kerek érintkezős európai csatlakozókhoz adapter kell.",
        },
        {
          q: "Szükségem van feszültségátalakítóra?",
          a: `Csak azokhoz a készülékekhez, amelyek nem ${F.voltage}-ra készültek. A 100–240 V jelölésű töltők egyszerű adapterrel is működnek.`,
        },
      ],
    },
    {
      slug: "unnepnapok-ausztralia",
      enSlug: "public-holidays",
      added: ADDED,
      title: "Ünnepnapok Ausztráliában 2026–2027: időpontok államonként",
      description:
        "Minden állam maga határozza meg ünnepnapjait. Mely időpontok érvényesek mindenhol, melyek térnek el, és mit jelent ez az Ön utazására nézve.",
      checked: CHECKED,
      practical: true,
      related: ["penz-es-borravalo", "autovezetes-ausztraliaban", "erkezes-ausztraliaba"],
      blocks: [
        {
          p: `Egységes országos lista nincs. Minden állam és territórium maga határozza meg ünnepnapjait, és maga dönti el, jár-e pótnap, ha egy ünnep hétvégére esik. Az alábbi időpontok a Fair Work Ombudsmantól, a szövetségi munkaügyi hatóságtól származnak.`,
        },
        { h2: "2026 hátralévő ünnepnapjai" },
        {
          ul: [
            "December 25., péntek — Christmas Day (karácsony, mindenhol)",
            "December 26., szombat — Boxing Day (karácsony másnapja; South Australiában: Proclamation Day holiday)",
            "December 28., hétfő — a Boxing Day pótünnepe a legtöbb államban és territóriumban; Tasmaniában maga a Boxing Day esik erre a hétfőre",
          ],
        },
        { h2: "2027: mindenhol érvényes időpontok" },
        {
          ul: [
            "Január 1., péntek — New Year's Day (újév)",
            "Január 26., kedd — Australia Day",
            "Március 26., péntek — Good Friday (nagypéntek)",
            "Március 29., hétfő — Easter Monday (húsvéthétfő)",
            "December 25., szombat — Christmas Day, december 27., hétfő pótünneppel",
          ],
        },
        { h2: "2027: ahol az államok eltérnek" },
        {
          ul: [
            "Nagyszombat (március 27.) és húsvétvasárnap (március 28.) Tasmaniában nem szerepel a listán; Western Australia nem sorolja fel a nagyszombatot",
            "Az Anzac Day április 25-re, vasárnapra esik. NSW és WA április 26-át, hétfőt is ünnepnappá teszi; az ACT, az NT és Queensland április 26-án, hétfőn tartja; SA, Tasmania és Victoria a vasárnapnál marad",
            "A King's Birthday a legtöbb államban június 14-én, hétfőn van – Western Australiában azonban szeptember 27-én, hétfőn, Queenslandben pedig október 4-én, hétfőn",
            "A Labour Day államtól függően márciusban (WA, Victoria, Tasmania), májusban (Queensland, NT) vagy októberben (NSW, ACT, SA) van",
            "A Boxing Day december 26-ra, vasárnapra esik, a legtöbb helyen december 28., kedd pótnappal; Tasmaniában a Boxing Day december 28-ra, keddre esik",
          ],
        },
        {
          note: "A 2027-es időpontok a Fair Work Ombudsman előzetes közzétételén alapulnak. A victoriai AFL Grand Final előtti péntek időpontja még nem ismert. Egyes regionális vagy csak egy városban érvényes ünnepnapok (például a Show Dayek) itt nem szerepelnek.",
        },
        { h2: "Mit jelent ez a látogatók számára" },
        {
          p: "A bankok és a hivatalok zárva tartanak. A városokban sok üzlet, kávézó és étterem nyitva van, a számlán esetenként ünnepnapi felárral. A tömegközlekedés többnyire csökkentett menetrend szerint jár. A hosszú hétvégék és a karácsonytól januárig tartó nyári szünet a helyiek fő utazási időszaka – szállást és bérautót foglaljon időben.",
        },
        { source: { label: "Fair Work Ombudsman — 2026-os ünnepnapok", url: "https://www.fairwork.gov.au/employment-conditions/public-holidays/2026-public-holidays" } },
        { source: { label: "Fair Work Ombudsman — 2027-es ünnepnapok", url: "https://www.fairwork.gov.au/employment-conditions/public-holidays/2027-public-holidays" } },
      ],
      faq: [
        {
          q: "Egész Ausztráliában ugyanazon a napon van a King's Birthday?",
          a: "Nem. A legtöbb állam június második hétfőjén tartja, Western Australia azonban szeptember végén, Queensland pedig október elején.",
        },
        {
          q: "Mindenhol ünnepnap a Boxing Day?",
          a: "Igen, de South Australiában Proclamation Day holiday a neve, és ha hétvégére esik, a pótnap államonként eltér.",
        },
      ],
    },
    {
      slug: "autovezetes-ausztraliaban",
      enSlug: "driving-in-australia",
      added: ADDED,
      title: "Autóvezetés Ausztráliában külföldi jogosítvánnyal: szabályok államonként",
      description: `Minden állam maga szabályozza: NSW-ben legfeljebb ${F.driveNswMonths} hónapig vezethet külföldi jogosítvánnyal, az NT-ben ${F.driveNtMonths} hónapig. Ha nem angol nyelvű: fordítás vagy IDP.`,
      checked: CHECKED,
      practical: true,
      related: ["unnepnapok-ausztralia", "segelyhivo-szamok-ausztralia", "dohanyzas-vape-alkohol"],
      blocks: [
        {
          p: `Ausztráliában bal oldali közlekedés van. A körforgalomban az óramutató járásával megegyező irányban haladnak, és a jobbról érkező járműveknek elsőbbséget kell adni. A sebességkorlátozások km/h-ban értendők: lakott területen 50 km/h, ha a táblák mást nem jeleznek, más utakon többnyire 100 km/h, egyes autópályákon pedig legfeljebb 110 km/h.`,
        },
        { h2: "A jogosítványok az államok hatáskörébe tartoznak" },
        {
          p: "Egységes országos szabály a látogatókra nincs. Minden állam és territórium maga dönti el, mennyi ideig vezethetnek a látogatók külföldi jogosítvánnyal, és mit kell ehhez maguknál tartaniuk. Ellenőrizze a szabályokat minden államban, ahol vezetni fog – egy körutazás több államon is átvezethet.",
        },
        {
          ul: [
            `New South Wales: a turisták és az ideiglenes látogatók érvényes külföldi jogosítvánnyal legfeljebb ${F.driveNswMonths} hónapig vezethetnek`,
            `Victoria: megengedett, ha kevesebb mint ${F.driveNswMonths} hónapja él és vezet Victoriában, az első érkezésétől számítva`,
            `Northern Territory: legfeljebb ${F.driveNtMonths} hónapig a látogatók és az új lakosok számára`,
            "Queensland, Western Australia, South Australia, Tasmania és az ACT: a látogatók érvényes külföldi jogosítvánnyal vezethetnek; a hivatalos oldalak nem neveznek meg rögzített határidőt a látogatók számára",
          ],
        },
        {
          note: "A Queenslandre, NSW-re, WA-ra és az ACT-re vonatkozóan olvasható három hónapos határidők az ausztrál állampolgárokra és az állandó vagy letelepedési vízummal rendelkezőkre vonatkoznak, nem a turistákra.",
        },
        { h2: "Ha a jogosítványa nem angol nyelvű" },
        {
          p: "Tartsa magánál jogosítványának angol fordítását vagy nemzetközi vezetői engedélyt (IDP, International Driving Permit), magával a jogosítvánnyal együtt. A részletek eltérnek: a Northern Territory azt javasolja, hogy utazás előtt szerezzen be IDP-t, vagy készíttessen hivatalos fordítást egy NT által engedélyezett fordítóval; Queensland elismert angol fordítás magánál tartását írja elő. Az IDP soha nem helyettesíti a nemzeti jogosítványt – mindkettőt tartsa magánál.",
        },
        { h2: "Mielőtt útnak indul" },
        {
          ul: [
            "Vezetés közben mindig legyen Önnél a jogosítványa",
            "A jogosítványának érvényesnek kell lennie, és az Ön által vezetett járműkategóriára kell szólnia",
            `A véralkoholszint-határ ${BAC} (azaz 0,5 ezrelék)`,
            "A települések közötti távolságok nagyok – tervezze meg a tankolásokat és a pihenőket",
          ],
        },
        { source: { label: "Transport for NSW — Látogatás külföldről", url: "https://www.nsw.gov.au/driving-boating-and-transport/driving-nsw/driver-and-rider-licences/visiting-or-moving-to-nsw/visiting-from-overseas-or-interstate" } },
        { source: { label: "VicRoads — Vezetés külföldi jogosítvánnyal", url: "https://www.vicroads.vic.gov.au/licences/convert-your-licence/driving-with-your-overseas-licence" } },
        { source: { label: "Queensland Government — Vezetés Queenslandben külföldi jogosítvánnyal", url: "https://www.qld.gov.au/transport/licensing/driver-licensing/overseas/driving" } },
        { source: { label: "NT Government — Jogosítványszabályok látogatóknak", url: "https://nt.gov.au/driving/licence/new-nt-residents-and-visitors/driver-licence-rules-for-new-nt-residents-and-visiting-drivers" } },
        { source: { label: "Tourism Australia — Autóvezetés Ausztráliában", url: "https://www.australia.com/en/facts-and-planning/getting-around/driving-in-australia.html" } },
      ],
      faq: [
        {
          q: "Szükségem van nemzetközi vezetői engedélyre Ausztráliában?",
          a: "Ha a jogosítványa angol nyelvű, általában nem. Ellenkező esetben tartson magánál angol fordítást vagy IDP-t a jogosítvánnyal együtt. A pontos szabály az államtól függ.",
        },
        {
          q: "Meddig vezethetek a magyar jogosítványommal?",
          a: `Ez az államtól függ: NSW-ben legfeljebb ${F.driveNswMonths} hónapig, Victoriában ${F.driveNswMonths} hónapnál rövidebb ott-tartózkodás alatt, az NT-ben legfeljebb ${F.driveNtMonths} hónapig. A többi állam nem nevez meg rögzített határidőt a látogatók számára.`,
        },
      ],
    },
    /* ── 2026-11-15 追加分（英語: major-airports / public-transport）。確認日 2026. november 15. ── */
    {
      slug: "repuloterek-ausztralia",
      enSlug: "major-airports",
      added: ADDED,
      title: "Érkezés a sydneyi, melbourne-i és brisbane-i repülőtérre: mit mondanak az üzemeltetők",
      description:
        "A nemzetközi termináltól a városba: Sydney, Melbourne, Brisbane és Western Sydney International – a repülőterek és a közlekedési hatóságok tájékoztatása alapján.",
      checked: CHECKED_NOV,
      practical: true,
      related: ["tomegkozlekedes", "smartgate-ausztralia", "kerdesek-a-hataron", "erkezes-ausztraliaba"],
      blocks: [
        {
          p: `Bármelyik repülőtéren száll is le, a határon ugyanazok a lépések következnek: útlevél-ellenőrzés (SmartGate vagy hatósági munkatárs), majd a poggyász, végül a biobiztonsági és a vámellenőrzés. Az ABF úgy írja le a SmartGate-eket, mint kapukat, amelyek „use facial recognition technology and your passport to check your identity and process you through Passport Control” – vagyis arcfelismeréssel és az Ön útlevelével ellenőrzik a személyazonosságát, és vezetik át az útlevél-ellenőrzésen. Ami eltér, az a városba vezető út. Ez az oldal csak azt adja vissza, amit a repülőtér-üzemeltetők és az államok közlekedési hatóságai közzétesznek.`,
        },
        { h2: "Sydney (SYD)" },
        {
          ul: [
            "A Sydney Airport szerint a repülőtér 8 km-re van a belvárostól (CBD), és vonattal, busszal, taxival és fuvarmegosztó szolgáltatásokkal is megközelíthető. A nemzetközi járatok a T1 International terminált használják.",
            "A vasútállomások a terminálok alatt találhatók. A T8 Airport & South vonal szerelvényei naponta 5 óra és éjfél között közlekednek.",
            "A repülőtéri állomásokon a menetdíjon felül állomáshasználati díjat (station access fee) is felszámítanak – az állomásokat magántulajdonban tartó vállalat. Ez nem számít bele az Opal napi, heti vagy péntek/hétvégi díjplafonjaiba.",
            `A belföldi és a nemzetközi repülőtéri állomás között az állomáshasználati díj ${F.sydneyStationFeeDomIntl}, plusz a menetdíj. A belföldi és a nemzetközi terminál közötti átszálláshoz a Transport for NSW a T8 vonatot vagy a 420-as buszt ajánlja.`,
            `Ha repülőtéri állomáson vásárol vagy tölt fel Opal-kártyát, a minimális összeg ${F.opalAirportMinTopUp}. Az Opal 60 perces átszállási kedvezménye a Sydney Airport állomásain nem érvényes.`,
            "A felnőtt menetdíjak előzetes regisztráció nélkül, érintéses hitel- vagy betéti kártyával is fizethetők.",
          ],
        },
        { source: { label: "Sydney Airport", url: "https://www.sydneyairport.com.au/" } },
        { source: { label: "Transport for NSW — Getting to and from Sydney Airport", url: "https://transportnsw.info/travel-info/airport-travel/getting-to-from-sydney-airport" } },
        { h2: "Western Sydney International (WSI)" },
        {
          p: `A Transport for NSW a repülőtér megnyitásának időpontjaként 2026. október 25-ét, vasárnapot jelöli meg. A hatóság szerint jelenleg nincs közvetlen vasúti kapcsolat a WSI-hez. Az ingyenes WSI Link busz ${F.wsiLinkEveryMinutes} percenként közlekedik a St Marys vasútállomás és a repülőtér között, vasárnaptól csütörtökig 4:30 és éjfél között, pénteken és szombaton 4:30 és 1 óra között. A repülőtérre vezető Sydney Metro-vonal még épül, és a WSI-n nincsenek rögzített taxiviteldíjak.`,
        },
        {
          p: "Az Australian Border Force webes űrlapot kínál az Australia Travel Declarationhöz, amely az ABF szerint „only available for flights arriving at Western Sydney International Airport” – vagyis csak a Western Sydney International Airportra érkező járatokhoz érhető el. Aki más ausztrál repülőtérre érkezik, ne töltse ki.",
        },
        {
          note: "A WSI aktuális működését magának a repülőtérnek a weboldalán nem tudtuk megerősíteni. Utazás előtt érdeklődjön légitársaságánál és a repülőtérnél.",
        },
        { source: { label: "Transport for NSW — Getting to and from Western Sydney International Airport", url: "https://transportnsw.info/travel-info/airport-travel/getting-to-from-western-sydney-international-airport-wsi" } },
        { source: { label: "Australian Border Force — Australia Travel Declaration", url: "https://www.abf.gov.au/entering-and-leaving-australia/australia-travel-declaration" } },
        { h2: "Melbourne (MEL)" },
        {
          ul: [
            "A Melbourne Airport szerint a repülőteret menetrend szerinti helyi buszjáratok, a SkyBus, valamint regionális és charterbuszok kötik össze a belvárossal és a környékkel.",
            "A repülőtér tájékoztatása szerint a belváros körülbelül 30 perces taxiútra van. Ne fogadjon el taxiajánlatot az 1-es, 2-es és 4-es terminál kijelölt taxiállomásain kívül.",
          ],
        },
        { source: { label: "Melbourne Airport — Getting to and from the airport", url: "https://www.melbourneairport.com.au/getting-to-from-the-airport" } },
        { h2: "Brisbane (BNE)" },
        {
          ul: [
            "Leszállás után a bevándorlási és útlevél-ellenőrzéshez megy, vagy SmartGate-hez, vagy hatósági munkatárshoz.",
            "Minden utas Passport Control-jegyet kap, amelyet a terminál elhagyása előtt a biobiztonsági és vámellenőrzés munkatársainak kell bemutatnia.",
            "A Brisbane Airport emlékeztet arra, hogy bizonyos tárgyakat be kell jelenteni az Incoming Passenger Cardon, és ennek elmulasztása bírsággal járhat.",
            "Az Airtrainhez lifttel menjen fel a 3. szintre, hagyja el a terminált, és a hídon át jut el az állomásra. A szerelvények csúcsidőben 15 percenként, egyébként 30 percenként közlekednek.",
            "Taxik éjjel-nappal indulnak a 2. szinten, az érkezési úton lévő taxiállomásról.",
          ],
        },
        { source: { label: "Brisbane Airport — International arrivals", url: "https://www.bne.com.au/passenger/passenger-information/international-arrivals" } },
        { source: { label: "Australian Border Force — SmartGates on arrival", url: "https://www.abf.gov.au/entering-and-leaving-australia/smartgates/arrivals" } },
        {
          note: "Perth, Adelaide, Cairns, Gold Coast, Darwin, Hobart és Canberra repülőterét itt nem tárgyaljuk, mert hivatalos oldalaikat nem tudtuk ellenőrizni. Tájékozódjon az adott repülőtér-üzemeltető weboldalán.",
        },
      ],
    },
    {
      slug: "tomegkozlekedes",
      enSlug: "public-transport",
      added: ADDED,
      title: "Tömegközlekedés Sydneyben, Délkelet-Queenslandben és Perth-ben: Opal, go card, SmartRider",
      description:
        "Minden ausztrál városnak saját díjrendszere van. Így fizetnek a látogatók Sydneyben (Opal), Délkelet-Queenslandben (go card) és Perth-ben (SmartRider).",
      checked: CHECKED_NOV,
      practical: true,
      related: ["repuloterek-ausztralia", "autovezetes-ausztraliaban", "penz-es-borravalo", "erkezes-ausztraliaba"],
      blocks: [
        {
          p: "Ausztráliában nincs országos tömegközlekedési kártya. Minden állam saját rendszert működtet saját szabályokkal, és az egyik város kártyája a másikban nem működik. Ez az oldal azt a három rendszert tárgyalja, amelyek hivatalos oldalait ellenőrizni tudtuk: Sydneyt és New South Walest, Délkelet-Queenslandet és Perth-t.",
        },
        { h2: "Sydney és NSW – Opal" },
        {
          ul: [
            "Az Opal a tömegközlekedés jegyrendszere Sydneyben, a Blue Mountainsben, a Central Coaston, a Hunter és az Illawarra régióban.",
            "Opal-kártyával vagy – a legtöbb díjtípusnál – érintéses hitel- vagy betéti kártyával (American Express, Mastercard, Visa) kell be- és kijelentkeznie (tap on, tap off). Az egész útra ugyanazt a kártyát, illetve eszközt használja.",
            "Az érintéses fizetés ugyanannyiba kerül, mint az Opal-menetdíj, és ugyanazokat az Opal-kedvezményeket nyújtja.",
            "Opal-kártya vagy érintéses fizetés nélkül Opal Single Trip Ticketre van szüksége, amely csak metróra, vonatra, kompra és villamosra (light rail) kapható.",
            "A felnőttek egy utazáson belül minden közlekedési eszközváltáskor $2 kedvezményt kapnak, csúcsidőn kívül pedig 30%-kal olcsóbbak a menetdíjak.",
            "A pénztárcában tartsa külön a kártyáit: a Transport for NSW figyelmeztet a „card clash” jelenségre, amikor a leolvasó a rossz kártyát érzékeli.",
          ],
        },
        {
          note: "A Sydney Airport állomásain a menetdíjon felül külön állomáshasználati díjat kell fizetni – lásd a repülőterekről szóló oldalt.",
        },
        { source: { label: "Transport for NSW — Opal", url: "https://transportnsw.info/tickets-fares/opal" } },
        { source: { label: "Transport for NSW — Fares", url: "https://transportnsw.info/tickets-fares/fares" } },
        { source: { label: "Transport for NSW — Contactless payments", url: "https://transportnsw.info/tickets-fares/contactless-payments" } },
        { h2: "Délkelet-Queensland – go card (Translink)" },
        {
          ul: [
            `A Translink szerint minden járaton egységesen ${SEQ_FLAT_FARE} a menetdíj – a távolságtól és a fizetési módtól függetlenül.`,
            "A go card a Translink összes buszán, vonatán (az Airtraint is beleértve), kompján és villamosán érvényes Brisbane agglomerációjában, Ipswichben, Moreton Bayben, a Redlandsben, a Sunshine Coaston és a Gold Coaston. Az Airtrainen az Airtrain díjszabása érvényes.",
            "Az érintéses fizetést Délkelet-Queensland összes vonatán, villamosán, kompján és buszán elfogadják.",
            `Ha elfelejt be- vagy kijelentkezni, ${F.seqDefaultFare} alapdíjat számíthatnak fel.`,
            "Az Apple Pay, a Samsung Pay és a Google Pay a mögöttük álló fizikai kártyától eltérő fizetési eszköznek számít – ezért ugyanazzal az eszközzel jelentkezzen be és ki.",
            "A Translink saját tájékoztatása szerint soha nem küld büntetést vagy bírságot SMS-ben.",
          ],
        },
        { source: { label: "Translink — go card", url: "https://translink.com.au/tickets-and-fares/go-card" } },
        { source: { label: "Translink — Contactless payments", url: "https://translink.com.au/tickets-and-fares/contactless-payments" } },
        { h2: "Perth – SmartRider (Transperth)" },
        {
          ul: [
            "A SmartRider a Transperth újratölthető chipkártyája. Érintéses bankkártyát is elfogadnak, a normál készpénzes díjszabás szerint; az érintéses fizetésre nem vonatkoznak kedvezmények.",
            "A Go Anywhere díj a teljes hálózaton belüli, három órán belüli utazásokat fedezi, a SmartRider- és az érintéses menetdíjak pedig automatikusan erre az összegre korlátozódnak.",
            "Vasárnap a SmartRider-kártyával rendelkezők és az érintéssel fizető utasok ingyen utaznak.",
            "A Transperth buszain a sofőrök nem fogadnak el készpénzt.",
            "A Transperth Airport Line nevű vonalat üzemeltet a repülőtérre.",
          ],
        },
        { source: { label: "Transperth — What is SmartRider", url: "https://www.transperth.wa.gov.au/SmartRider/What-is-SmartRider" } },
        { source: { label: "Transperth — Fares", url: "https://www.transperth.wa.gov.au/Tickets-Fares/Fares" } },
        {
          note: "Nem tárgyaljuk: Melbourne (myki) és Adelaide (metroCARD) rendszerét, mert hivatalos oldalaikat nem tudtuk elolvasni, valamint az általunk meg nem erősített menetdíjakat. Ezekről tájékozódjon az adott közlekedési hatóság weboldalán.",
        },
      ],
    },
  ],
};
