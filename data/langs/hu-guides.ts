import { FACTS as F } from "./_schema";
import type { Article } from "./_schema";
const DECISION_HU = "néhány perc és néhány nap között"; // = F.decisionTypical（表示用・ハンガリー語）

/**
 * 英語ページの横展開（ハンガリー語版・2026-12-19）。モデル＝de-guides.ts（14本・同順・同 enSlug）。
 * ⚠️ 数値は F（data/facts.ts）から入れる。本文に直接書かない。
 * ⚠️ 読者＝ハンガリー旅券保持者。eVisitor 対象（36か国リストにハンガリーあり・無料）。
 *    ハンガリーは ETA 601 のリストに無い（公式 ETA 601 ページ）＝ETA を使えるかのように書かない。
 *    de 版の「ドイツは両方のリストにある」系の記述は「ハンガリーは eVisitor のリストだけ」に置き換え済み（pl-guides.ts / cs-guides.ts と同じ扱い）。
 * ⚠️ 文体は「Ön」で統一したビジネス文体。Markdown 禁止・アフィリエイトリンク禁止。
 * ⚠️ スラッグは evisitor-kit/slugs/hu.txt の対応表どおり。
 * ⚠️ new-passport-after-approval（uj-utlevel-a-megadas-utan）は公式（passport-details）どおり
 *    「ImmiAccount で旅券情報を更新→3営業日で既存ビザに紐付け」。再申請が必要なのは ETA 601 だけ。
 */
const ADDED = "2026-12-19";
const CHECKED = "2026. november 15.";
/** 表示用（ハンガリー語の小数点）= F.customsAlcoholLitres */
const ALCOHOL_L = String(F.customsAlcoholLitres).replace(".", ",");
const EVISITOR_SRC = { label: "Department of Home Affairs — eVisitor (subclass 651)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/evisitor-651" };
const ETA_SRC = { label: "Department of Home Affairs — Electronic Travel Authority (subclass 601)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/electronic-travel-authority-601" };
const DUTY_SRC = { label: "Australian Border Force / Home Affairs — Duty free concessions", url: "https://www.abf.gov.au/entering-and-leaving-australia/duty-free" };

export const huGuides: Article[] = [
  {
    slug: "kiutazas-es-visszaterles",
    enSlug: "leaving-and-returning",
    added: ADDED,
    title: "Kiutazás és visszatérés: újraindul a három hónap?",
    description:
      "Minden belépéssel újraindul a három hónapos időszak. Az egymást közvetlenül követő tartózkodások azonban kérdéseket vetnek fel, és a határőrök megtagadhatják a belépést.",
    related: ["erkezes-ausztraliaba", "adovisszaterites-trs", "folyadekok-kezipoggyaszban"],
    blocks: [
      {
        p: `Minden érkezéssel új, legfeljebb ${F.stayMonths} hónapos tartózkodási időszak kezdődik. Egy új-zélandi vagy bali kirándulás tehát valóban újraindítja az egyes tartózkodásokra vonatkozó időszakot – feltéve, hogy a vízuma még érvényes.`,
      },
      { h2: "Ez azonban továbbra is látogatói vízum" },
      {
        p: "Az eVisitort azzal a feltételezéssel adják meg, hogy Ön látogatóba érkezik. Aki tizenkét hónapból kilencet Ausztráliában tölt, és csak rövid időre hagyja el az országot, az már nem látogató – hanem látogatói vízummal ott él. A határőrök az útlevelében szereplő összes belépés mintázatát vizsgálják, nem csak az aktuálisat.",
      },
      { h2: "Mit kérhetnek Öntől az újbóli belépéskor" },
      {
        ul: [
          "Továbbutazásra vagy visszautazásra szóló repülőjegyet",
          "Elegendő anyagi fedezetet a tartózkodásra",
          "Igazolást arról, hogy hazatér: munka, tanulmányok, bérleti szerződés, család",
          "Indoklást, miért tér vissza ilyen hamar",
        ],
      },
      { h2: "Ha megtagadják a belépést" },
      {
        p: "Az érvényes vízum utazási engedély, nem pedig a belépés garanciája. Ha a tisztviselő nincs meggyőződve arról, hogy Ön valódi látogató, a vízumot közvetlenül a határon visszavonhatják, és Önt a legközelebbi elérhető járattal visszaküldik. Ez a bejegyzés minden későbbi kérelménél elkíséri.",
      },
      { source: EVISITOR_SRC },
      {
        note: `Az eVisitor abban a pillanatban jár le, amikor érvényessége megszűnik – ${F.validMonths} hónappal a megadás után. Mielőtt ennek az időszaknak a végére újabb utat foglal, ellenőrizze a megadás dátumát.`,
      },
    ],
  },
  {
    slug: "kerdesek-a-hataron",
    enSlug: "border-questions",
    added: ADDED,
    title: "Mit kérdeznek Öntől az ausztráliai érkezéskor",
    description:
      "A bevándorlási ellenőrzés, a vámellenőrzés és a biobiztonsági ellenőrzés három külön ellenőrzés, eltérő kérdésekkel. Aki megkülönbözteti őket, lényegesen gyorsabban jut át.",
    related: ["erkezes-ausztraliaba", "smartgate-ausztralia", "gyogyszerek-bevitele"],
    blocks: [
      {
        p: "Az érkező utasok nem egy, hanem három ellenőrzésen haladnak át. Ezeket különböző hatóságok végzik, és mindegyik mást vizsgál. Aki az egyik hatóság kérdésére úgy válaszol, mintha egy másikkal beszélne, saját magát tartja fel.",
      },
      { h2: "1. Bevándorlási ellenőrzés – valódi látogató-e Ön?" },
      {
        ul: [
          "Mennyi ideig marad, és hol lesz a szállása",
          "Van-e továbbutazásra vagy visszautazásra szóló repülőjegye",
          "Hogyan finanszírozza az utazást",
          "Szándékozik-e dolgozni – ezzel a vízummal ez nem megengedett",
        ],
      },
      { h2: "2. Vámellenőrzés – keletkezik-e vámfizetési kötelezettség?" },
      {
        p: `A vámmentes kereten felüli árukat és a bejelentési határt elérő készpénzt be kell jelentenie. Az általános árukra vonatkozó keret ${F.customsGoodsAllowance}, ha Ön ${F.customsAgeMin} éves vagy idősebb (${F.customsGoodsAllowanceMinor}, ha fiatalabb).`,
      },
      { h2: "3. Biobiztonság – mi van a csomagjában?" },
      {
        p: "Ezen az ellenőrzésen buknak el a felkészületlen utasok. Ausztrália rákérdez az élelmiszerekre, a növényi és állati eredetű termékekre, valamint mindenre, ami talajjal vagy édesvízzel érintkezett. A bejelentés semmibe sem kerül; a be nem jelentés a vízumába kerülhet.",
      },
      { h2: "Incoming Passenger Card" },
      {
        p: "A vámellenőrzéshez és a biobiztonsághoz szükséges adatokat az Incoming Passenger Card nevű kártyán adja meg, amelyet leszállás előtt tölt ki. Vegye komolyan: a kártya jogilag kötelező erejű nyilatkozat. Ha a tisztviselő be nem jelentett tárgyat talál a csomagjában, a kártya bizonyítja, hogy Ön azt nyilatkozta, nincs Önnél ilyen.",
      },
      { source: DUTY_SRC },
      {
        note: "Ha nem biztos abban, hogy valamit be kell-e jelenteni, jelölje be az „Igen” választ, és bízza a döntést a tisztviselőre. Aki olyan tárgyat jelent be, amelyről kiderül, hogy behozható, annak nem kell szankciótól tartania.",
      },
    ],
  },
  {
    slug: "biobiztonsag-ausztralia",
    enSlug: "biosecurity",
    added: ADDED,
    title: "Biobiztonság Ausztráliában: mit kell bejelentenie – és miért a vízumról van szó",
    description: `A be nem jelentett, biobiztonsági szempontból kockázatos árukért akár ${F.biosecurityPenaltyUnits} bírságegységnyi bírság jár – a vízummal rendelkezőknél pedig a vízum visszavonása és kitiltási időszak is.`,
    related: ["erkezes-ausztraliaba", "gyogyszerek-bevitele", "smartgate-ausztralia"],
    blocks: [
      {
        p: "Ausztrália sziget, amelynek mezőgazdaságát védeni kívánják. A biobiztonsági szabályok ezért szigorúak, és betartatásuk közvetlenül a repülőtéren történik, nem később egy hivatalban. Aki a nyilatkozatot formalitásnak tekinti, lebukik.",
      },
      { h2: "Szankciók" },
      {
        p: `A be nem jelentett áruért kiszabott bírság elérheti a ${F.biosecurityPenaltyUnits} bírságegységet (penalty units). Egy bírságegység dollárértékét jogszabály határozza meg, és rendszeresen emelkedik: a minisztérium oldala ${F.biosecurityFineDaff} összeget tüntet fel ${F.biosecurityPenaltyUnits} egységre, a miniszter 2023-as indexálási közleménye viszont ${F.biosecurityFineIndexed} összeget ugyanennyi, ${F.biosecurityPenaltyUnits} egységre. Mielőtt egy összegre hagyatkozna, ellenőrizze az aktuális értéket a hivatalos oldalon.`,
      },
      { h2: "A vízummal rendelkezők számára nem a bírság a legrosszabb" },
      {
        p: `A bírságot kapott utasokat jelenthetik vízumuk visszavonása céljából. A visszavont vízum a legközelebbi elérhető járattal történő kitoloncolást jelenti Ausztráliából, valamint ${F.visaCancelExclusionYears} éves időszakot, mielőtt újra kérelmet nyújthat be.`,
      },
      { h2: "Mit koboznak el ténylegesen" },
      {
        ul: [
          "Mindenféle élelmiszert – a repülőn kiosztott harapnivalókat is",
          "Húst, tejtermékeket, tojást, mézet és mindent, ami ezeket tartalmazza",
          "Friss gyümölcsöt és zöldséget, magvakat, diófélét",
          "Növényi anyagokat – fából készült tárgyakat, vesszőből font termékeket, virágokat",
          "Túracipőt, sátrat és sportfelszerelést talaj- vagy növénymaradványokkal",
          "Mindent, amit állatokkal végzett munkához vagy édesvízben használtak",
        ],
      },
      { h2: "Csomagolás előtt" },
      {
        ul: [
          "A cipőről és a felszerelésről otthon távolítsa el a földet, ne a sorban állva",
          "Az élelmiszert leszállás előtt fogyassza el vagy dobja ki",
          "A fából és vesszőből készült ajándéktárgyakat jelentse be – ezek kockázatos árunak számítanak, nem kuriózumnak",
        ],
      },
      { source: { label: "Department of Agriculture, Fisheries and Forestry — Infringement notices at the airport", url: "https://www.agriculture.gov.au/biosecurity-trade/policy/legislation/compliance/infringement-notice-scheme/infringement-notices-at-the-airport" } },
      {
        note: "A biobiztonsági ellenőrzés előtt hulladékgyűjtők állnak rendelkezésre. Használatuk semmibe sem kerül. Az viszont igen, ha a „Nem” bejelölése után egy tárggyal a csomagjában kapják rajta.",
      },
    ],
  },
  {
    slug: "vamkedvezmenyek",
    enSlug: "customs-allowances",
    added: ADDED,
    title: "Vámmentes keretek Ausztráliában: áruk, alkohol, dohány",
    description: `Felnőttek vámmentesen hozhatnak be ${F.customsGoodsAllowance} értékű árut, ${ALCOHOL_L} liter alkoholt és ${F.customsTobaccoGrams} g dohányt. Ami ezen felül van, azt be kell jelenteni.`,
    related: ["erkezes-ausztraliaba", "penz-es-borravalo", "adovisszaterites-trs", "dohanyzas-vape-alkohol"],
    blocks: [
      {
        p: "A vámellenőrzés a biobiztonságtól elkülönült, önálló ellenőrzés. A biobiztonság azt vizsgálja, jelent-e egy tárgy kockázatot Ausztráliára; a vámellenőrzés azt, keletkezik-e utána vám- és adófizetési kötelezettség. Az egyik ellenőrzésen átjuthat, a másikon pedig fennakadhat.",
      },
      { h2: "A vámmentes keretek" },
      {
        ul: [
          `Általános áruk: ${F.customsGoodsAllowance}, ha Ön ${F.customsAgeMin} éves vagy idősebb, ${F.customsGoodsAllowanceMinor}, ha ${F.customsAgeMin} évesnél fiatalabb`,
          `Alkohol: ${ALCOHOL_L} liter, ${F.customsAgeMin} éves kortól`,
          `Dohány: ${F.customsTobaccoGrams} gramm bármilyen formában, továbbá egy megkezdett csomag, ${F.customsAgeMin} éves kortól`,
        ],
      },
      { h2: "Gyakori tévedések" },
      {
        ul: [
          "Az Ausztráliába tartó úton vásárolt duty free áruk beleszámítanak a keretbe",
          "Az ajándékok is számítanak – a behozott dolgok értéke a döntő, nem az, hogy mit fizetett a saját holmijaiért",
          "A családok nem mindig vonhatják össze a kereteiket úgy, ahogyan feltételezik; mielőtt erre hagyatkozna, tájékozódjon",
        ],
      },
      { h2: "Ha túllépi a keretet" },
      {
        p: "Jelentse be az árut, és mutassa be a vásárlást igazoló dokumentumokat, hogy a vámot és az adókat ki lehessen számítani. Aki nem jelenti be a keret feletti árut, szankciót, büntetőeljárást vagy a vízum visszavonását kockáztatja. A bejelentés csupán annyit jelent, hogy megfizeti, ami esedékes.",
      },
      { source: DUTY_SRC },
      {
        note: `A határon fennálló bejelentési kötelezettség a készpénzre is vonatkozik: az összesen ${F.cashReportThreshold} vagy annál nagyobb értékű készpénzt és fizetőeszközöket, például utazási csekkeket be kell jelenteni – ennek módját a pénzről és borravalóról szóló oldalon találja.`,
      },
    ],
  },
  {
    slug: "munka-es-tanulas",
    enSlug: "working-and-studying",
    added: ADDED,
    title: "Mit nem szabad az eVisitorral: munka és három hónapnál hosszabb tanulás",
    description: `Az eVisitor látogatói vízum. Ausztrál munkáltatónál dolgozni nem megengedett, a tanulás ${F.studyMonths} hónapra korlátozódik.`,
    related: ["erkezes-ausztraliaba", "egeszsegugyi-ellatas-latogatoknak"],
    blocks: [
      {
        p: `Mivel az eVisitor ingyenes és gyorsan megadják, egyesek kötöttségek nélküli engedélynek tekintik arra, hogy ${F.stayMonths} hónapig bármit csináljanak. Nem az. Ez feltételekhez kötött látogatói vízum, és a feltételek betartását ellenőrzik.`,
      },
      { h2: "Munka" },
      {
        p: "Ausztrál munkáltatónál nem dolgozhat. Az üzleti látogatás keretében végzett tevékenységek nem minősülnek munkának: megbeszéléseken, tárgyalásokon vagy konferencián részt venni általában rendben van; elvégzett munkáért ausztrál cégtől fizetést kapni nem.",
      },
      { h2: "Távmunka Ausztrálián kívüli munkáltató számára" },
      {
        p: "A jelenlegi külföldi munkáltatója számára végzett távmunka szürke zóna, amely az adott esettől függ – és ezt a kérdést nem egy összehasonlító oldalnak kell Ön helyett eldöntenie. Ha az utazása a válaszon múlik, foglalás előtt tisztázza a Department of Home Affairs hivatallal.",
      },
      { h2: "Tanulás" },
      {
        p: `A tanulás ${F.studyMonths} hónapra korlátozódik. Egy rövid tanfolyam rendben van, egy teljes félév nem. Hosszabb tanulmányokhoz diákvízumra van szüksége, amelyet utazás előtt kell igényelnie.`,
      },
      { h2: "Miért fontosabb ez, mint amilyennek látszik" },
      {
        p: `A vízumfeltétel megsértése a vízum visszavonásához, kitoloncoláshoz és akár ${F.visaCancelExclusionYears} éves kitiltási időszakhoz vezethet. A hiba valódi ára nem a bírság – hanem az, hogy nem térhet vissza.`,
      },
      { source: EVISITOR_SRC },
    ],
  },
  {
    slug: "evisitor-elutasitas",
    enSlug: "if-your-application-is-refused",
    added: ADDED,
    title: "Mi történik, ha eVisitor-kérelmét elutasítják?",
    description:
      "Az elutasítás megváltoztatja a következő lépéseket. Mit érdemes ellenőrizni, mit kerüljön el, és miért általában hiba azonnal új kérelmet benyújtani.",
    related: ["evisitor-gyakori-hibak", "evisitor-vagy-eta", "elfogadott-utlevelek"],
    blocks: [
      {
        p: `Az eVisitor-kérelmek többségéről ${DECISION_HU} döntenek. Ha az Önét elutasítják, mindenekelőtt azt kell megértenie, miért.`,
      },
      { h2: "Ne nyújtsa be egyszerűen újra a kérelmet" },
      {
        p: "Aki ugyanazt a kérelmet nyújtja be újra, általában ugyanazt az eredményt kapja, és egy sor ismételt kérelem nem segít. Olvassa el a határozatot – abban szerepel az indok.",
      },
      { h2: "Gyakori okok" },
      {
        ul: [
          "Az útlevél nem szerepel az eVisitor listáján – ilyenkor az ETA vagy a látogatói vízum lehet a helyes út. A magyar útlevelet ez nem érinti; érintheti viszont például a más útlevéllel utazó útitársakat.",
          "Az adatok nem pontosan egyeztek az útlevéllel. A neveket, számokat és dátumokat úgy kell megadni, ahogyan az útlevélben szerepelnek.",
          "Egy egészségügyi vagy büntetett előéletre vonatkozó válasz automatikus döntés helyett egyedi vizsgálatot tett szükségessé.",
        ],
      },
      { h2: "Ha már lefoglalta a járatokat" },
      {
        p: "Ne utazzon abban a hitben, hogy a repülőtéren majd megoldódik. Érvényes vízum nélkül nem engedik fel a fedélzetre. Egyeztessen a légitársasággal a foglalás módosításáról, amíg tisztázza a helyes kérelmet.",
      },
      {
        note: `Az elutasítás nem azonos a visszavonással. Ha egy már meglévő vízumát vonják vissza, a későbbi kérelmeire akár ${F.visaCancelExclusionYears} éves kitiltási időszak vonatkozhat.`,
      },
      { source: { label: "Department of Home Affairs — eVisitor (subclass 651)", url: F.officialUrl } },
    ],
  },
  {
    slug: "evisitor-gyerekeknek",
    enSlug: "travelling-with-children",
    added: ADDED,
    title: "Szükségük van a gyerekeknek saját eVisitorra?",
    description:
      "Minden utazónak saját vízumra van szüksége, a csecsemőknek is. A gyerekekre nem terjed ki a szülők eVisitorja; a kérelem ugyanúgy zajlik.",
    related: ["erkezes-ausztraliaba", "smartgate-ausztralia", "egeszsegugyi-ellatas-latogatoknak"],
    blocks: [
      {
        p: "Igen. Az eVisitor útlevélhez kötött, ezért minden családtagnak sajátra van szüksége – még a szülő ölében utazó csecsemőnek is.",
      },
      { h2: "Hogyan igényelje gyermeke számára" },
      {
        p: "A kérelmet a gyermek nevére és a gyermek saját útlevelével kell benyújtani. A gyermek helyett szülő vagy törvényes képviselő töltheti ki. A vízum gyermekek számára is ingyenes; külön díj nincs.",
      },
      { h2: "Először ellenőrizze az útlevelet" },
      {
        p: `A gyermekútleveleket gyakran rövidebb időre állítják ki, mint a felnőttekét. Az olyan útlevél, amelynek érvényessége a vízum ${F.validMonths} hónapos érvényességi ideje alatt lejár, gyakori oka a későbbi nehézségeknek, mert a vízum ahhoz az útlevélhez kötött, amelyre megadták.`,
      },
      { h2: "Ha a gyermek csak az egyik szülővel vagy más személyekkel utazik" },
      {
        p: "Ausztrália a határon rákérdezhet a szülői felügyeletet gyakorló személyek hozzájárulására. A nem utazó szülő hozzájárulása és az esetleges felügyeleti iratok másolata nem a vízum feltétele, de megkíméli Önt egy előre látható késedelemtől.",
      },
      { source: { label: "Department of Home Affairs — eVisitor (subclass 651)", url: F.officialUrl } },
    ],
  },
  {
    slug: "uj-utlevel-a-megadas-utan",
    enSlug: "new-passport-after-approval",
    added: ADDED,
    title: "Új útlevél az eVisitor megadása után – mi a teendő?",
    description:
      "A vízum ahhoz az útlevélhez kötött, amelyre megadták. Az új útlevél nem érvényteleníti, de értesítenie kell a hatóságot.",
    related: ["evisitor-gyakori-hibak", "evisitor-allapot-ellenorzese", "evisitor-dokumentumok"],
    blocks: [
      {
        p: "Gyakran előfordul: az útlevelet lejárat, elvesztés vagy névváltozás miatt cserélik – és az ember azt hiszi, hogy a vízum elveszett. Nem veszett el. Magától azonban nem kerül át az új útlevélre.",
      },
      { h2: "Mi történik valójában" },
      {
        p: "Az eVisitor annak az útlevélnek a számához kapcsolódik, amelyre megadták. A légitársaságok és a határellenőrzési rendszerek a bemutatott útlevelet ellenőrzik. Ha ez az útlevél új, a kapcsolatot előbb frissíteni kell.",
      },
      { h2: "Mit kell tennie" },
      {
        ul: [
          "Jelentkezzen be az ImmiAccountba, és nyissa meg eVisitor-kérelmét.",
          "Válassza az „Update details”, majd a „Change of passport details” lehetőséget.",
          "Adja meg az új útlevél adatait és a változás okát, majd küldje el az adatokat.",
          "A Department of Home Affairs szerint az új útlevelet 3 munkanapon belül összekapcsolják meglévő vízumával.",
        ],
      },
      {
        p: "Ha a változást nem lehet az ImmiAccountban elvégezni – például mert nem tudja importálni a kérelmét az ImmiAccountba, vagy mert az útlevélben megváltozott a születési dátum –, a Home Affairs a „New Passport Details” webes űrlapra irányítja. Ott a feldolgozás akár 14 napig is tarthat.",
      },
      {
        note: "Intézze el, amint megkapta az új útlevelet, ne a repülőtéren. Ez az eVisitorra vonatkozik. Az ETA (subclass 601) nem vihető át új útlevélre – az új útlevéllel rendelkező ETA-tulajdonosok új ETA-t igényelnek.",
      },
      { source: { label: "Department of Home Affairs — You have a new passport", url: "https://immi.homeaffairs.gov.au/change-in-situation/passport-details" } },
    ],
  },
  {
    slug: "elfogadott-utlevelek",
    enSlug: "eligible-passports",
    added: ADDED,
    checked: CHECKED,
    title: `Mely útlevelekkel igényelhető az eVisitor? ${F.eligibleCountries} ország – és kik használják az ETA-t`,
    description: `Az eVisitor ${F.eligibleCountries} európai ország állampolgárai számára érhető el, Magyarországot is beleértve. A teljes lista, a nem jogosult brit útlevelek és összevetés az ETA-val.`,
    related: ["evisitor-vagy-eta", "mi-az-evisitor", "atutazas-ausztralian", "evisitor-alkalmazas"],
    blocks: [
      {
        p: `Az, hogy kaphat-e eVisitort (subclass 651), az állampolgárságától és az Ön birtokában lévő útlevéltől függ – nem attól, hol él. A Department of Home Affairs szerint a ${F.eligibleCountries} ország egyikének állampolgárának kell lennie, és ennek az országnak érvényes útlevelével kell rendelkeznie. Magyarország szerepel a listán.`,
      },
      { h2: `A ${F.eligibleCountries} eVisitor-ország` },
      {
        p: "Andorra, Ausztria, Belgium, Bulgária, Ciprus, Csehország, Dánia, Egyesült Királyság (csak British Citizen), Észtország, Finnország, Franciaország, Görögország, Hollandia, Horvátország, Írország, Izland, Lengyelország, Lettország, Liechtenstein, Litvánia, Luxemburg, Magyarország, Málta, Monaco, Németország, Norvégia, Olaszország, Portugália, Románia, San Marino Köztársaság, Spanyolország, Svájc, Svédország, Szlovákia, Szlovénia és Vatikán.",
      },
      { h2: "Nem jogosult útlevelek" },
      {
        ul: [
          "Az Egyesült Királyság esetében csak a British Citizen útlevelek szerepelnek a listán",
          "British National (Overseas), British Dependent Territories Citizen, British Overseas Citizen, British Protected Person és British Subject útlevéllel nem lehet igényelni",
          "Idegenútlevél, személyazonossági igazolás (certificate of identity) vagy más úti okmány, például titre de voyage nem használható",
          "Vatikán esetében az útlevélnek tartalmaznia kell, hogy Ön Vatikán (a Szentszék) állampolgára",
        ],
      },
      { h2: "Ha az útlevele nem szerepel a listán" },
      {
        p: `Az ETA (subclass 601) saját listával rendelkezik, amelyen ${F.etaEligibleCountries} útlevél szerepel. Ezek közé tartozik többek között Brunei, Hongkong (Kína különleges közigazgatási területe), Japán, Kanada, Malajzia, Szingapúr, Dél-Korea, Tajvan (a szolgálati és diplomata-útlevelek kivételével), az Egyesült Államok és az Egyesült Királyság – British National (Overseas). Az ETA ${F.etaFee} összegbe kerül az alkalmazás szolgáltatási díjaként. Más útlevelek birtokosai látogatói vízumra (subclass 600) lehetnek jogosultak.`,
      },
      { h2: "Mindkét listán szereplő útlevelek – Magyarország nincs köztük" },
      {
        p: `A két hivatalos lista összevetése alapján ${F.bothListsCountries} útlevél szerepel mindkettőn. A fennmaradó ${F.eligibleCountries - F.bothListsCountries} eVisitor-ország nem szerepel az ETA listáján: Bulgária, Ciprus, Csehország, Észtország, Horvátország, Lengyelország, Lettország, Litvánia, Magyarország, Románia, Szlovákia és Szlovénia. A magyar útlevél tehát csak az eVisitor listáján szerepel – magyar útlevéllel ETA nem igényelhető. A mindkét listán szereplő útlevelek esetében az ETA oldala azt írja, hogy az európai útlevelek birtokosai „jogosultak lehetnek” az eVisitorra („may be eligible”), és annak igénylése semmibe sem kerül.`,
      },
      { h2: "Esetek, amikor a Home Affairs más vízumot javasol" },
      {
        ul: [
          "Bármely országban hozott elítélés: a Home Affairs azt javasolja, hogy helyette látogatói vízumot (subclass 600) igényeljen, és figyelmeztet, hogy az elítélés ellenére eVisitorral történő beutazás a belépés megtagadásához vezethet",
          "Szakmai gyakorlat gyermekgondozási intézményben, orvosi, fogorvosi, ápolói vagy mentőápolói tanulmányok vagy képzés, illetve egészségügyi intézményekben vagy kórházakban való tartózkodás: igényeljen látogatói vízumot (subclass 600), és vegyen részt az egészségügyi vizsgálatokon",
          "Ausztrál állampolgárok sem eVisitort, sem ETA-t nem igényelhetnek, még akkor sem, ha jogosult útlevelük is van – Ausztráliába való belépéshez nincs szükségük vízumra",
          "Családok: minden családtag számára külön kérelem szükséges, a szülő útlevelébe bejegyzett gyermekek számára is",
        ],
      },
      { source: EVISITOR_SRC },
      { source: ETA_SRC },
      {
        note: "A listák változhatnak. Kérelem benyújtása előtt a hivatalos oldalon ellenőrizze azt az útlevelet, amellyel ténylegesen utazik.",
      },
    ],
    faq: [
      {
        q: "British National (Overseas) útlevelem van. Kaphatok eVisitort?",
        a: "Nem. A BN(O) útlevelek ki vannak zárva az eVisitorból. A BN(O) útlevél ehelyett az ETA (subclass 601) listáján szerepel.",
      },
      {
        q: "Magyarországon élek, de nem európai útlevelem van. Jogosult vagyok?",
        a: "Nem. Az eVisitorhoz a felsorolt országok egyikének állampolgársága és ennek az országnak érvényes útlevele szükséges. A lakóhelye ezen nem változtat.",
      },
    ],
  },
  {
    slug: "evisitor-gyakori-hibak",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    title: "Hogyan kerülje el a hibákat az eVisitornál – a Department of Home Affairs útmutatásai alapján",
    description:
      "Hibásan írt név, rossz dátumformátum, Ausztráliából benyújtott kérelem, foglalás a megadás előtt: a hibák, amelyekre a Home Affairs figyelmeztet.",
    related: ["evisitor-dokumentumok", "evisitor-elutasitas", "evisitor-igenyles-lepesrol-lepesre", "hivatalos-evisitor-oldal"],
    blocks: [
      {
        p: "Az eVisitor ingyenes, és általában gyorsan megadják – ez arra csábít, hogy sietve töltse ki a kérelmet. A Department of Home Affairs felsorolja azokat a pontokat, amelyeket érdemes ellenőrizni. Az alábbi pontok mindegyike az eVisitorról szóló oldaláról származik.",
      },
      { h2: "Elküldés előtt" },
      {
        ul: [
          "A neve ugyanúgy szerepel, mint az útlevélben, a további utóneveket is beleértve, és az eszköze automatikus javítása nem változtatta meg",
          "Az útlevele olyan országból származik, amely jogosult az eVisitorra",
          "A születési dátum dd/mm/yy formátumban (nap/hónap/év) van megadva",
          "Az e-mail-cím helyesen van megadva",
        ],
      },
      {
        p: "A Home Affairs figyelmeztet: ha a vízumot helytelen adatokkal adják meg, késedelem léphet fel, vagy megtagadhatják az Ön belépését Ausztráliába.",
      },
      { h2: "Kérelem rossz helyről" },
      {
        p: "A kérelem benyújtásakor Ausztrálián kívül kell tartózkodnia, és akkor is, amikor döntenek róla.",
      },
      { h2: "Foglalás a vízum megadása előtt" },
      {
        p: "A Home Affairs azt javasolja, hogy ne szervezze meg ausztráliai útját, amíg a hatóság írásban nem értesíti a vízum megadásáról.",
      },
      { h2: "Várakozás egy e-mailre, amely nem érkezik meg" },
      {
        p: "Ha a kérelem benyújtását követő 12 órán belül nem érkezik e-mail, ellenőrizze kérelme állapotát az ImmiAccountban.",
      },
      { h2: "Elítélés elhallgatása" },
      {
        p: "Ha bármely országban elítélték, a Home Affairs azt javasolja, hogy helyette látogatói vízumot (subclass 600) igényeljen. Ha mégis eVisitort igényel, minden bűncselekményt fel kell tüntetnie, és minden kérdésre igazat kell válaszolnia.",
      },
      { h2: "Hibák a tartózkodás alatt" },
      {
        ul: [
          "Munka: az eVisitor nem munkavállalási vízum. Ausztrál munkáltatónál végzett fizetett munka nem megengedett, és aki dolgozik vagy dolgozni szándékozik, a vízum visszavonását kockáztatja",
          "Az a feltételezés, hogy egy hajókörút újraindítja a tartózkodási időt: a Home Affairs szerint ez nem így van",
          "Hosszú vagy gyakori tartózkodások: a következő érkezéskor rákérdezhetnek az utazás céljára, és a vízumot visszavonhatják, ha nem tekintik valódi látogatónak",
          "A vízum lejárta utáni ott maradás más vízum nélkül: ekkor Ön jogellenesen tartózkodik Ausztráliában (unlawful non-citizen), és kitoloncolhatják",
        ],
      },
      { h2: "Ha az útitársai ETA-t igényelnek" },
      {
        p: "Önre mint magyar útlevél birtokosára az eVisitor vonatkozik – Magyarország nem szerepel az ETA listáján. Ha olyan személy utazik Önnel, akinek útlevele ETA-ra jogosít, az ETA oldaláról három pont fontos: az ETA adatainak pontosan egyezniük kell az útlevéllel, és a megadás után a Home Affairs már nem módosíthatja őket; az új útlevél megszünteti az ETA-t, és új kérelmet tesz szükségessé; továbbá további vizsgálatra történő továbbítás (referral) után az alkalmazásban benyújtott újabb ETA-kérelmek ugyanarra az eredményre vezetnek.",
      },
      { source: EVISITOR_SRC },
      { source: ETA_SRC },
      {
        note: "Ha a kérelem benyújtása után megváltozik a telefonszáma, e-mail-címe, lakcíme vagy útlevele, az eVisitor oldala azt kéri, hogy értesítse erről a hatóságot. Kövesse az ott leírt lépéseket.",
      },
    ],
  },
  {
    slug: "atutazas-ausztralian",
    enSlug: "transit",
    added: ADDED,
    checked: CHECKED,
    title: `Átutazás Ausztrálián: a ${F.twovHours} órás szabály és a tranzitvízum`,
    description: `Átutazáskor is vízumra vagy engedélyre van szükség. Mikor elég az eVisitor, a vízum nélküli ${F.twovHours} órás szabály és a ${F.transitVisaHours} órás tranzitvízum.`,
    related: ["elfogadott-utlevelek", "folyadekok-kezipoggyaszban", "repuloterek-ausztralia", "evisitor-vagy-eta"],
    blocks: [
      {
        p: "A Department of Home Affairs egyértelműen kimondja, hogy minden külföldinek vízumra vagy engedélyre van szüksége az Ausztráliába való belépéshez – rövid tartózkodás esetén és akkor is, ha átutazáskor nem hagyja el a repülőteret. Ezt az engedélyt háromféleképpen szerezheti meg.",
      },
      { h2: "1. Már van eVisitorja (vagy jogosult rá)" },
      {
        p: "A Home Affairs az eVisitort, az ETA-t, a látogatói vízumot és az APEC Business Travel Cardot azon vízumok között sorolja fel, amelyek lehetővé teszik az Ausztrálián való átutazást; ezek hosszabb tartózkodást is lehetővé tesznek. Ha útja ausztráliai átszállást tartalmaz, az eVisitor ezt lefedi.",
      },
      { h2: "2. Átutazás vízum nélkül (TWOV)" },
      {
        p: "Vízum nélkül csak akkor szállhat át, ha az alábbi feltételek mindegyike teljesül:",
      },
      {
        ul: [
          "Repülőgéppel érkezik Ausztráliába",
          `Megerősített repülőjeggyel rendelkezik, amellyel az érkezéstől számított ${F.twovHours} órán belül légi úton elhagyja Ausztráliát egy harmadik ország felé`,
          "Érvényes úti okmánnyal rendelkezik a célországba való belépéshez",
          "A csatlakozó járat előtt semmilyen okból nem kell útlevél-ellenőrzésen áthaladnia, sem elhagynia a tranzitterületet",
          "Olyan ország útlevelével rendelkezik, amely szerepel a TWOV listáján",
        ],
      },
      {
        p: "A két hivatalos lista összevetése alapján az eVisitor listáján szereplő minden ország a TWOV listáján is szerepel, amely ezen felül további országokat is tartalmaz. A Home Affairs figyelmeztet, hogy ezek az információk nem vonatkoznak a hontalan személyekre és a menekültekre.",
      },
      { h2: "Ha útlevél-ellenőrzésen kell áthaladnia" },
      {
        p: "A Home Affairs gyakori okként említi, hogy útlevél-ellenőrzésen kell áthaladni, ha a poggyászt fel kell venni és újra fel kell adni, vagy ha a csatlakozó járat másik terminálról indul – ehhez pedig vízum szükséges. Ha nem biztos abban, hogy jogosult a TWOV-ra, a Home Affairs a biztonság kedvéért vízum igénylését javasolja.",
      },
      { h2: "3. Tranzitvízum (subclass 771)" },
      {
        ul: [
          `Legfeljebb ${F.transitVisaHours} órás ausztráliai átutazáshoz`,
          "Ingyenes",
          "Minden utazó számára külön kérelem szükséges, a szülő útlevelébe bejegyzett csecsemők számára is",
          "A kérelem benyújtásakor és a döntéskor is Ausztrálián kívül kell tartózkodnia",
        ],
      },
      {
        note: "A Home Affairs figyelmeztet: ha már rendelkezik ausztrál vízummal, a tranzitvízum megadása valószínűleg megszünteti a másik vízumát. Az eVisitor már lehetővé teszi az átutazást.",
      },
      { source: { label: "Department of Home Affairs — Transit visa (subclass 771)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/transit-771" } },
      { source: { label: "Department of Home Affairs — Travellers eligible to transit without a visa", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/transit-771/travellers-eligible-to-transit-without-visa" } },
      { source: { label: "Department of Home Affairs — Transit facilities at Australian airports", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/transit-771/transit-facilities-at-australian-airports" } },
    ],
    faq: [
      {
        q: "Két járat között 10 órát várok Sydney-ben. Átszállhatok vízum nélkül?",
        a: `A TWOV keretében nem, mert ehhez az érkezéstől számított ${F.twovHours} órán belül induló, megerősített csatlakozó járatra van szükség. Vízumra van szüksége – magyar útlevéllel eVisitorra – vagy tranzitvízumra (subclass 771).`,
      },
      {
        q: "Minden repülőtéren van tranzitterület?",
        a: "A Home Affairs külön oldalt tesz közzé az ausztrál repülőterek tranzitlétesítményeiről. Tekintse át, és az Ön által használt repülőtérről kérdezze meg a légitársaságát.",
      },
    ],
  },
  {
    slug: "evisitor-alkalmazas",
    enSlug: "australian-eta-app",
    added: ADDED,
    checked: CHECKED,
    title: "Létezik eVisitor-alkalmazás? Nem – az Australian ETA App csak az ETA-hoz való",
    description: `Az eVisitort online, az ImmiAccountban igényelheti. Az Australian ETA App kizárólag az ETA-hoz (subclass 601) való, és ${F.etaFee} szolgáltatási díjba kerül. A magyar útlevél nem szerepel az ETA listáján.`,
    related: ["evisitor-vagy-eta", "evisitor-igenyles-lepesrol-lepesre", "hivatalos-evisitor-oldal", "elfogadott-utlevelek"],
    blocks: [
      {
        p: "Az eVisitorhoz nem létezik alkalmazás. A Home Affairs eVisitor-útmutatója szerint a kérelmet online, az ImmiAccounton keresztül nyújtja be, és ott ellenőrzi az állapotát is. Az alkalmazásboltokban megtalálható állami alkalmazás – az Australian ETA App – egy másik vízumhoz készült: az Electronic Travel Authority (subclass 601) igényléséhez.",
      },
      { h2: "Kinek kell az Australian ETA Appot használnia" },
      {
        p: `A Home Affairs szerint az ETA-ra jogosító útlevél birtokosainak az Australian ETA Appon keresztül kell ETA-t igényelniük. Az ETA-ért nem kell vízumkérelmi díjat fizetni, az alkalmazás használatáért azonban ${F.etaFee} összegű, vissza nem térítendő szolgáltatási díjat. Aki nem tudja használni az alkalmazást, a Home Affairs szerint az ImmiAccounton keresztül igényelhet más megfelelő vízumot; az európai útlevelek birtokosai jogosultak lehetnek az eVisitorra, amelyért nem kell kérelmi díjat fizetni.`,
      },
      { h2: "Az alkalmazásról" },
      {
        ul: [
          "Kiadó: Department of Home Affairs (az App Store-ban szolgáltatóként feltüntetve)",
          "Az Apple App Store-ból és a Google Playről ingyenesen letölthető; az App Store iOS 17.6 vagy újabb verziót ír elő",
          "Szükség van kamerával rendelkező okostelefonra bekapcsolt NFC-vel és helymeghatározással, érvényes e-mail-címre és fizetőeszközre a szolgáltatási díjhoz",
        ],
      },
      { h2: "Mit végez el az alkalmazásban" },
      {
        ul: [
          "Beolvassa az útlevelét, hogy a név, a születési dátum, az útlevélszám és a többi adat automatikusan kitöltődjön",
          "Ugyanazzal a telefonnal élő fényképet készít magáról; ez automatikusan elindul, amikor a képernyőn lévő ovális zöldre vált",
          "Megválaszolja a kérdéseket, kifizeti a szolgáltatási díjat, és elküldi a kérelmet",
          "Az ugyanarról az eszközről igénylő családok együtt küldhetik el és fizethetik ki a kérelmeket",
          "A kérelemhez valaki segíthet Önnek, de ennek során személyesen Ön mellett kell lennie",
          "Az alkalmazás „Visa check” funkciója mutatja kérelme állapotát",
        ],
      },
      { source: ETA_SRC },
      { source: EVISITOR_SRC },
      { source: { label: "Department of Home Affairs — ETA and AIA video guides", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/eta-and-aia-video-guides" } },
      { source: { label: "App Store — AustralianETA", url: "https://apps.apple.com/au/app/australianeta/id1527982364" } },
      { source: { label: "Google Play — AustralianETA", url: "https://play.google.com/store/apps/details?id=au.gov.homeaffairs.eta" } },
      {
        note: `A magyar útlevél az eVisitor listáján szerepel, nem az ETA listáján – az alkalmazásra tehát nincs szüksége, és magyar útlevéllel abban kérelmet sem nyújthat be. Igényeljen az ImmiAccountban – ott az eVisitor ${F.fee}.`,
      },
    ],
  },
  {
    slug: "hivatalos-evisitor-oldal",
    enSlug: "official-site",
    added: ADDED,
    checked: CHECKED,
    title: "Az eVisitor hivatalos oldala az ImmiAccount: hogyan ismerje fel, és hogyan kerülje el a csalásokat",
    description:
      "A Home Affairs az ImmiAccountot nevezi meg az ausztrál vízumkérelmek egyetlen hivatalos weboldalaként. A hivatalos címek és a hatóság csalásokkal kapcsolatos figyelmeztetései.",
    related: ["evisitor-igenyles-lepesrol-lepesre", "evisitor-koltseg", "evisitor-allapot-ellenorzese", "evisitor-gyakori-hibak"],
    blocks: [
      {
        p: "A Department of Home Affairs az ImmiAccountot bevándorlási portáljaként és „the only official website to use when applying for an Australian visa” megjelöléssel említi – vagyis az ausztrál vízumkérelem benyújtására szolgáló egyetlen hivatalos weboldalként. Az eVisitor kérelmi űrlapja az ImmiAccountban található.",
      },
      { h2: "Hivatalos címek" },
      {
        ul: [
          "Tájékoztatás az eVisitorról: immi.homeaffairs.gov.au",
          "Bejelentkezés az ImmiAccountba és kérelmek: online.immi.gov.au",
          "Australian ETA App (csak az ETA-hoz): kiadója a Department of Home Affairs",
        ],
      },
      { h2: "Mennyibe kerül a hivatalos út" },
      {
        p: "A Home Affairs így fogalmaz: „The eVisitor is free.” A hivatalos oldalon nem kell kérelmi díjat fizetni.",
      },
      { h2: "A Home Affairs csalásokkal kapcsolatos figyelmeztetései" },
      {
        ul: [
          "Az az e-mail, amely a Department of Home Affairs üzenetének adja ki magát, de a címe nem .gov.au végződésű, csalás",
          "Ha valaki a vízum kiadásáért pótdíjat kér Öntől (néha „CIS charge” néven), szakítsa meg a kapcsolatot – az ausztrál kormány a vízumok kiadásáért semmilyen pótdíjat nem szed",
          "Aki nem engedi, hogy betekintsen ImmiAccount-kérelmébe, valamit eltitkol Ön elől",
          "Az a vízummegadásról szóló levél, amelyet a VEVO (Visa Entitlement Verification Online) rendszerben nem talál, valószínűleg hamis",
          "A Home Affairs munkatársai telefonon mindig névvel mutatkoznak be, és soha nem kérdeznek bankkártyaadatokra vagy jelszavakra",
          "Kizárólag az ausztrál kormány hivatalos csatornáihoz forduljon: a Home Affairs weboldalaihoz, az Australian Biometric Collection Centres irodákhoz, illetve az Ön országában működő ausztrál nagykövetséghez, főbiztossághoz vagy konzulátushoz",
        ],
      },
      { h2: "Ha más igényel Ön helyett" },
      {
        p: "ImmiAccountot maga a kérelmező, a nevében eljáró családtag vagy a kérelemben segítő barát is létrehozhat. A Home Affairs figyelmeztet, hogy Ausztráliában tilos ellenszolgáltatás fejében segítséget nyújtani bevándorlási ügyekben, ha az illető nem regisztrált migrációs ügynök (Migration Agent) vagy Ausztráliában gyakorlati joggal rendelkező ügyvéd – és hogy a vízumfeltételek ellenőrzéséért akkor is Ön felel, ha a kérelmet más nyújtja be.",
      },
      { source: { label: "Department of Home Affairs — How to avoid being scammed", url: "https://immi.homeaffairs.gov.au/help-support/visa-scams/what-you-need-to-know" } },
      { source: { label: "Department of Home Affairs — Visa scams", url: "https://immi.homeaffairs.gov.au/help-support/visa-scams" } },
      { source: { label: "Department of Home Affairs — Applying online in ImmiAccount", url: "https://immi.homeaffairs.gov.au/help-support/applying-online-or-on-paper/online" } },
      { source: { label: "Department of Home Affairs — Who can help with your application", url: "https://immi.homeaffairs.gov.au/help-support/who-can-help-with-your-application/overview" } },
      { source: EVISITOR_SRC },
      {
        note: "Ez a weboldal független útmutató, nem kormányzati oldal. Kérelmeket és befizetéseket nem fogadunk.",
      },
    ],
  },
  {
    slug: "utazasi-engedelyek-osszehasonlitasa",
    enSlug: "travel-authorisations-compared",
    added: ADDED,
    title: "Milyen utazási engedélyre van szüksége? NZeTA, eVisitor, K-ETA, ESTA és társaik összehasonlítva",
    description:
      "Hasonló nevek, teljesen eltérő szabályok. Melyik rendszer melyik úti célra vonatkozik, mennyibe kerül, és milyen hibák származnak az összetévesztésükből.",
    related: ["evisitor-vagy-eta", "elfogadott-utlevelek", "evisitor-koltseg"],
    blocks: [
      {
        p: "Az elektronikus utazási engedélyek kívülről felcserélhetőnek tűnnek. Nem azok. Minden ország saját rendszert működtet, saját jogosult országlistával, saját árral és saját elképzeléssel arról, mi is valójában az adott dokumentum – egyesek vízumok, mások kifejezetten nem.",
      },
      {
        p: "Ez az oldal megmutatja, mi micsoda. Ausztrália és a magyar útlevél esetében ez az eVisitor – és ingyenes.",
      },
      {
        note: "Egy szabály mindenhol érvényes: a kérelmet az adott kormány saját weboldalán nyújtja be, és egyetlen ügynökség sem gyorsítja fel a döntést. Azok az oldalak, amelyek a hivatalos díj többszörösét számítják fel, ugyanazt az űrlapot töltik ki Ön helyett.",
      },
      { h2: "Ausztrália – eVisitor vagy ETA" },
      {
        p: `Az eVisitor (subclass 651) vízum, és ingyenes. Azok az utasok, akiknek útlevele nem szerepel az eVisitor listáján, helyette az ETA-t (subclass 601) használják, amely ${F.etaFee} összegbe kerül, és a hivatalos alkalmazásban igényelhető. Mindkettő legfeljebb ${F.stayMonths} hónapos tartózkodást tesz lehetővé, és ${F.validMonths} hónapig érvényes. Magyarország csak az eVisitor listáján szerepel – magyar útlevéllel az ETA nem jön szóba.`,
      },
      { h2: "Új-Zéland – NZeTA" },
      {
        p: "Indulás előtti utazási engedély vízummentes országok útlevelei számára, nem vízum. Az ára két részből áll: a kérelmi díjból és egy külön természetvédelmi és turisztikai illetékből – ezért a feltüntetett teljes összegek forrásonként eltérnek.",
      },
      { h2: "Dél-Korea – K-ETA" },
      {
        p: "Számos állampolgárság jelenleg ideiglenesen mentesül a K-ETA alól. Az első kérdés ezért az, hogy egyáltalán szüksége van-e rá – és csak utána az, hogyan igényelje.",
      },
      { h2: "Egyesült Királyság – ETA" },
      {
        p: "Legfeljebb 6 hónapos látogatásokra vonatkozik az Egyesült Királyságban, Jersey-n, Guernsey-n és a Man-szigeten. A GOV.UK £20 árat tüntet fel. A hivatalos szolgáltatáson keresztül igényelhető.",
      },
      { source: { label: "GOV.UK — Apply for an electronic travel authorisation (ETA)", url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta" } },
      { h2: "USA – ESTA, és Kanada – eTA" },
      {
        p: "Mindkét ország hasonló rendszert működtet a vízummentesen utazók számára. Díjaikat itt nem tüntetjük fel, mert az oldal megírásakor nem tudtuk az aktuális összegeket hivatalos forrásokból ellenőrizni – és egy elavult ár rosszabb, mint semmilyen. Ellenőrizze őket közvetlenül a hivatalos oldalakon, és csak ott.",
      },
      {
        ul: [
          "USA: esta.cbp.dhs.gov",
          "Kanada: canada.ca (Immigration, Refugees and Citizenship Canada)",
        ],
      },
      { h2: "Hibák, amelyek valóban pénzbe kerülnek" },
      {
        ul: [
          "Az a feltételezés, hogy egy engedély több országon át vezető utat is lefed. Minden úti célt külön kell megvizsgálni, azt az átszállást is, amelynek során elhagyja a repülőteret.",
          "Az a feltételezés, hogy vízumról van szó. Egyes engedélyek vízumok, mások nem – és ez a különbség határozza meg, mit tehet a helyszínen.",
          "Az a feltételezés, hogy a feltüntetett ár végleges. Több rendszer pótdíjat szed, vagy a kérelem módjától függően eltérő összeget számít fel.",
          "Kérelem fizetős közvetítőn keresztül abban a hitben, hogy gyorsabb lesz. Ugyanaz az űrlap és ugyanaz a döntés.",
        ],
      },
      { h2: "A saját útlevelét ellenőrizze, ne egy összefoglalót" },
      {
        p: "A jogosult országok listái változnak, és akinek két útlevele van, gyakran két különböző választ kap. A felsorolt rendszerek mindegyike kínál hivatalos ellenőrzési lehetőséget. Használja azt az útlevelet, amellyel ténylegesen utazik.",
      },
    ],
  },
];
