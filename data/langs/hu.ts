import { FACTS as F, type LangContent } from "./_schema";
const DECISION = "néhány perctől néhány napig"; // = F.decisionTypical（表示用・ハンガリー語）

/**
 * ハンガリー語（/hu/）。読者＝ハンガリーのパスポート保持者。
 *
 * ⚠️ 数値は F（data/facts.ts）から入れる。文中に直接書かない。
 * ⚠️ ハンガリーはeVisitorの対象36か国に含まれる（2026-12-19 immi.homeaffairs.gov.au の evisitor-651 で確認）
 *    ＝「あなたは対象です・無料です」と言い切れる。ドイツ語版（de.ts）と同じく、
 *    「対象であることを前提に、無料であることと申請の流れ」を主役にしている。
 * ⚠️ ハンガリーはETA（subclass 601）の対象国ではない。
 *    「ハンガリー人はETAも選べる」とは書かない（比較表・比較記事とも）。
 * ⚠️ 敬称は「Ön」（丁寧形）で統一。役所の手続きの説明なので砕けた口調にしない。
 */
export const hu: LangContent = {
  code: "hu",
  htmlLang: "hu",
  label: "Magyar",
  audience: "Magyarország",
  meta: {
    title: `eVisitor (subclass 651) magyar állampolgároknak: ingyenesen Ausztráliába`,
    description: `Magyar állampolgároknak Ausztráliába eVisitor vízum (subclass 651) kell: ingyenes, ${F.validMonths} hónapig érvényes, beutazásonként legfeljebb ${F.stayMonths} hónap tartózkodás. Kizárólag a hivatalos oldalon igényelje.`,
  },
  header: {
    site: "eVisitor útmutató",
    tagline: "Ausztrália · eVisitor vízum (subclass 651)",
    official: "Hivatalos oldal",
  },
  hero: {
    eyebrow: "Ausztrália · eVisitor · subclass 651",
    h1Before: "Magyar állampolgároknak az eVisitor vízum ",
    h1Highlight: "ingyenes",
    h1After: "",
    lead: `Magyarország azon ${F.eligibleCountries} ország egyike, amelyek állampolgárai számára Ausztrália az eVisitor vízumot biztosítja. A hatóság ezért nem számít fel díjat: ${F.fee}. A vízum ${F.validMonths} hónapig érvényes, és beutazásonként legfeljebb ${F.stayMonths} hónap tartózkodást tesz lehetővé.`,
    ctaPrimary: "Igénylés a hivatalos oldalon",
    ctaSecondary: "Mennyibe kerül valójában?",
    disclaimer: "Független útmutató · nem áll kapcsolatban az ausztrál kormánnyal · Állapot:",
    imageAlt: "Napsütéses ausztrál tengerpart türkizkék vízzel és aranyszínű homokkal",
  },
  stats: [
    { v: F.fee, l: "Díj", s: "Nincs igénylési díj" },
    { v: `${F.validMonths} hónap`, l: "Érvényesség", s: "Korlátlan számú beutazás" },
    { v: `${F.stayMonths} hónap`, l: "Tartózkodás beutazásonként", s: "Turizmus vagy üzleti látogatás" },
    { v: F.eligibleCountries.toString(), l: "Jogosult országok", s: "Magyarország is köztük van" },
  ],
  whatIs: {
    h2: "Mi az eVisitor vízum?",
    p1: "Az eVisitor (subclass 651) teljes értékű ausztrál látogatói vízum, amelyet elektronikusan adnak ki. Az útleveléhez kapcsolódik – nincs matrica és nincs pecsét. Turisztikai utazásra és üzleti látogatói tevékenységre jogosít.",
    p2: `A megadástól számított ${F.validMonths} hónapig érvényes, korlátlan számú beutazást tesz lehetővé, és minden egyes tartózkodás legfeljebb ${F.stayMonths} hónapig tarthat. Az igényléskor és a vízum megadásakor is Ausztrálián kívül kell tartózkodnia.`,
  },
  features: [
    {
      h: "Vízum, nem utazási engedély",
      p: "Az eVisitor – például az új-zélandi NZeTA-val ellentétben – valódi vízum. Elektronikusan adják ki, és a beszállásnál (check-in) automatikusan ellenőrzik.",
    },
    {
      h: "Magyarország jogosult",
      p: `Az EU valamennyi tagállama, valamint az Egyesült Királyság (csak British Citizen útlevél), Izland, Norvégia és Svájc a ${F.eligibleCountries} jogosult ország között van. Akinek nincs ilyen útlevele, annak eVisitor helyett ETA kell.`,
    },
    {
      h: "Ingyenes – csak a hivatalos oldalon",
      p: `A hatóság semmilyen díjat nem kér. Ha az interneten árat lát egy eVisitorért, az az űrlap kitöltéséért fizetendő szolgáltatási díj, nem a vízum ára. Összehasonlításképpen: más útlevelek esetén az ETA ${F.etaFee}.`,
    },
  ],
  eligibility: {
    h2: "Melyik útlevélhez melyik vízum tartozik?",
    lead: "Az „ingyenes” csak az eVisitorra vonatkozik, az eVisitor pedig csak európai útlevelekre. A legtöbb félreértés éppen itt keletkezik.",
    th: ["Az Ön útlevele", "Vízum", "Költség", "Igénylés módja"],
    rows: [
      [
        `EU, Egyesült Királyság (csak British Citizen), Izland, Norvégia, Svájc és további európai országok (összesen ${F.eligibleCountries}) – köztük Magyarország`,
        "eVisitor (subclass 651)",
        F.fee,
        "A Department of Home Affairs weboldala (ImmiAccount)",
      ],
      [
        "Japán, USA, Kanada, Szingapúr, Malajzia, Dél-Korea és további országok",
        "ETA (subclass 601)",
        F.etaFee,
        "Csak a hivatalos alkalmazáson keresztül",
      ],
      ["Egyikre sem jogosult", "Látogatói vízum (subclass 600)", "díjköteles", "A Department of Home Affairs weboldala"],
    ],
    note: `Az ETA nem igényelhető weboldalon, csak a hivatalos alkalmazással, amely beolvassa az útlevél chipjét. Az eVisitornál fordítva van: nincs alkalmazás, csak a weboldal. Ellenőrizve: 2026. augusztus 17.`,
  },
  steps: {
    h2: "Így igényelheti az eVisitort",
    items: [
      {
        h: "Ellenőrizze az útlevelét",
        p: "Magyar útlevelének az igényléskor érvényesnek kell lennie, és célszerű, hogy a tervezett utazás teljes idejére is érvényes legyen. A vízum pontosan ehhez az útlevélhez kapcsolódik.",
      },
      {
        h: "Az igénylést Ausztrálián kívülről nyújtsa be",
        p: "Az igénylés a Department of Home Affairs weboldalán, ImmiAccount fiókkal történik. Az igényléskor és a megadáskor is Ausztrálián kívül kell lennie.",
      },
      {
        h: "Adjon meg adatokat egészségi állapotáról és büntetett előéletéről",
        p: "Nyilatkoznia kell egészségi állapotáról és esetleges büntetett előéletéről. Az egyszerű kérelmekről automatikusan döntenek; az ellenőrzést igénylő adatok a késedelmek leggyakoribb okai.",
      },
      {
        h: "Várja meg a visszaigazoló e-mailt",
        p: `Sok kérelemről ${DECISION} terjedő idő alatt döntenek, de ez nem garantált. Igényelje a vízumot, mielőtt vissza nem téríthető foglalásokat tenne, és a visszaigazolást tartsa az úti okmányai mellett.`,
      },
    ],
    cta: "Kezdés a hivatalos eVisitor oldalon",
  },
  rules: {
    h2: "Mi megengedett – és mi nem",
    allowedH: "Megengedett",
    allowed: [
      "Szabadság, családlátogatás, baráti látogatás",
      "Üzleti látogatói tevékenység: tárgyalások, megbeszélések, konferenciák",
      `Tanulás vagy képzés legfeljebb ${F.studyMonths} hónapig`,
      "Korlátlan számú ki- és beutazás az érvényességi időn belül",
    ],
    deniedH: "Nem megengedett",
    denied: [
      "Munkavégzés ausztrál munkáltatónak",
      `Egy beutazás alkalmával ${F.stayMonths} hónapnál hosszabb tartózkodás`,
      "Igénylés Ausztráliában tartózkodva",
      "Áruk vagy szolgáltatások értékesítése a nyilvánosság számára",
    ],
  },
  border: {
    h2: "Beutazáskor",
    p: "Ugyanazzal az útlevéllel utazzon, amellyel az igénylést benyújtotta – a vízum elektronikusan kapcsolódik hozzá, nincs mit kinyomtatni. A nagy repülőtereken a jogosult utasok használhatják az automatikus SmartGate kapukat. A beléptetésről a helyszínen az Australian Border Force dönt. Ausztrália szigorúan alkalmazza az élelmiszerekre, valamint a növényi és állati eredetű termékekre vonatkozó biobiztonsági előírásokat: kétség esetén mindent jelentsen be.",
  },
  faq: {
    h2: "Gyakori kérdések",
    items: [
      {
        q: "Valóban ingyenes az eVisitor?",
        a: `Igen. A Department of Home Affairs az eVisitorért (subclass 651) sem vízumdíjat, sem szolgáltatási díjat nem számít fel. Az árat feltüntető kereskedelmi weboldalak az űrlap kitöltéséért kérnek pénzt – erre nincs szükség.`,
      },
      {
        q: "Mennyi ideig maradhatok Ausztráliában?",
        a: `Beutazásonként legfeljebb ${F.stayMonths} hónapig. Maga a vízum a megadástól számított ${F.validMonths} hónapig érvényes, és ezalatt korlátlan számú beutazást tesz lehetővé – vagyis többször is beutazhat, ha minden tartózkodás belefér a ${F.stayMonths} hónapos korlátba.`,
      },
      {
        q: "Dolgozhatok eVisitorral?",
        a: `Nem. Ausztrál munkáltatónál nem vállalhat munkát. Üzleti látogatói tevékenység – megbeszélések, tárgyalások, konferenciák – megengedett, és legfeljebb ${F.studyMonths} hónapig tanulhat vagy képzésen vehet részt. Fizetett munka nem végezhető.`,
      },
      {
        q: "Igényelhetem, ha már Ausztráliában vagyok?",
        a: "Nem. Az igényléskor és a megadáskor is Ausztrálián kívül kell tartózkodnia. Ha már az országban van, és tovább szeretne maradni, másik vízumra van szüksége.",
      },
      {
        q: "Garantálja az eVisitor a beutazást?",
        a: "Nem. Lehetővé teszi az Ausztráliába utazást. Magáról a beléptetésről érkezéskor az Australian Border Force dönt.",
      },
      {
        q: "A gyerekeknek külön eVisitor kell?",
        a: "Igen. Minden utazónak – a csecsemőket is beleértve – saját vízum és saját, jogosult útlevél kell.",
      },
      {
        q: "Mi a helyzet, ha másik útlevéllel utazom?",
        a: "A vízum ahhoz az útlevélhez kapcsolódik, amellyel igényelte. Ha másik útlevéllel utazik, újra igényelnie kell. Ezért mindig azt az útlevelet vigye magával, amelyet az igénylésben megadott.",
      },
    ],
  },
  cta: {
    h2: "Igényelje eVisitor vízumát",
    p: "Az igénylés ingyenes, és a Department of Home Affairs weboldalán történik. Független útmutató vagyunk, az Ön nevében nem tudunk kérelmet benyújtani.",
    button: "Tovább a hivatalos eVisitor oldalra",
  },
  footer: {
    disclaimer:
      "Ez egy független útmutató. Nem áll kapcsolatban az ausztrál kormánnyal vagy a Department of Home Affairs-szel, és kérelmeket sem nyújtunk be. Az eVisitor ingyenes – mindig a hivatalos weboldalon igényelje.",
  },
  ui: {
    updated: "Állapot",
    backToTop: "Vissza az elejére",
    languages: "Nyelv",
    articles: "További témák",
    readMore: "Tovább",
    updatedLabel: "2026. augusztus 17.",
  },
  pages: [
    {
      slug: "mi-az-evisitor",
      title: "Mi az eVisitor vízum (subclass 651)?",
      description:
        "Az eVisitor valódi vízum, nem utazási engedély. Ki kaphatja meg, mire jogosít, és hol vannak a határai.",
      added: "2026-12-19",
      blocks: [
        { h2: "Vízum, nem az ESTA megfelelője" },
        {
          p: "Az eVisitor (subclass 651) teljes értékű ausztrál látogatói vízum, amelyet elektronikusan adnak ki, és az útleveléhez kapcsolódik. Nincs sem matrica, sem pecsét. Az amerikai ESTA-val vagy az új-zélandi NZeTA-val való összevetés félrevezető: azok beutazási engedélyek, az eVisitor viszont vízum.",
        },
        {
          p: `Magyarország azon ${F.eligibleCountries} ország egyike, amelyek számára ez a vízum rendelkezésre áll. Aki ilyen útlevéllel rendelkezik, eVisitort igényel – és ${F.fee} fizet érte.`,
        },
        { h2: "Mi megengedett" },
        {
          ul: [
            "Turizmus, családlátogatás, baráti látogatás",
            "Üzleti látogatói tevékenység: tárgyalások, vásárok, konferenciák",
            `Tanulás vagy képzés legfeljebb ${F.studyMonths} hónapig`,
            "Korlátlan számú beutazás az érvényességi időn belül",
          ],
        },
        { h2: "Mi nem megengedett" },
        {
          ul: [
            "Munkavégzés ausztrál munkáltatónak",
            "Áruk vagy szolgáltatások értékesítése a nyilvánosság számára",
            "Orvosi kezelés mint az utazás célja",
            `Beutazásonként ${F.stayMonths} hónapnál hosszabb tartózkodás`,
          ],
        },
        {
          note: "Aki dolgozni szeretne, annak másik vízum kell. Az eVisitor erre utólag nem alakítható át.",
        },
        { h2: "Feltétel: Ön Ausztrálián kívül tartózkodik" },
        {
          p: "Az igényléskor és a megadáskor is Ausztrálián kívül kell tartózkodnia. Ausztráliából az eVisitor nem igényelhető és nem is hosszabbítható meg.",
        },
      ],
    },
    {
      slug: "evisitor-koltseg",
      title: "Mennyibe kerül valójában az eVisitor?",
      description:
        "A hatóság nem kér díjat. Miért lát mégis mindenhol árakat, és miről ismeri fel a hivatalos oldalt.",
      added: "2026-12-19",
      blocks: [
        { h2: "A válasz: semmibe" },
        {
          p: `Az eVisitorért a Department of Home Affairs nem kér díjat: ${F.fee}. Szolgáltatási díj és ügyintézési átalány sincs. Az igényléshez nincs szüksége bankkártyára.`,
        },
        { h2: "Akkor miért látni mindenhol árakat?" },
        {
          p: "Ha az interneten összeget lát egy eVisitorért, az egy közvetítő díja az űrlap kitöltéséért. A vízumot ettől sem gyorsabban, sem nagyobb biztonsággal nem adják meg. Az ilyen oldalak nem tilosak, de olyasmiért fizet, amit néhány perc alatt maga is elintézhet.",
        },
        { h2: "Könnyű összekeverni: az ETA fizetős" },
        {
          p: `Akinek nincs a ${F.eligibleCountries} jogosult útlevél egyike, annak eVisitor helyett ETA (subclass 601) kell. Ennek díja ${F.etaFee}, és kizárólag alkalmazáson keresztül igényelhető. Az interneten látható árak gyakran az ETA-ra vonatkoznak – nem a magyar útlevélhez tartozó vízumra.`,
        },
        {
          note: "Röviden: magyar útlevél → eVisitor → ingyenes. Aki árat mond, az vagy egy szolgáltatásra, vagy egy másik vízumra gondol.",
        },
        { h2: "Miről ismeri fel a hivatalos oldalt" },
        {
          ul: [
            "A cím immi.homeaffairs.gov.au végződésű",
            "Nem kérnek fizetést",
            "Nincs reklám és nincs felárért kínált sürgősségi ügyintézés",
          ],
        },
      ],
    },
    {
      slug: "evisitor-dokumentumok",
      title: "Milyen dokumentumokra van szükség az igényléshez?",
      description:
        "Az eVisitorhoz sem fénykép, sem fizetési adat nem kell. Mit kérdeznek valójában, és mely adatok vonnak maguk után további kérdéseket.",
      added: "2026-12-19",
      blocks: [
        { h2: "Nincs fénykép, nincs fizetési adat" },
        {
          p: "Ez a legszembetűnőbb különbség más utazási engedélyekhez képest: az eVisitorhoz nem kell útlevélfotót feltöltenie, és bankkártyát sem kell megadnia. Mindkettő elmarad, mert a vízum ingyenes, és kizárólag adatok alapján adják meg.",
        },
        { h2: "Mit készítsen elő" },
        {
          ul: [
            "Útlevél: szám, kiállítás és lejárat dátuma, kiállító állam",
            "Személyes adatok pontosan úgy, ahogy az útlevélben szerepelnek",
            "Kapcsolattartási e-mail-cím, amelyet utazás közben is elér",
            "Az utazás célja és hozzávetőleges időszaka",
          ],
        },
        { h2: "Az adatok, amelyeknél elakadhat" },
        {
          p: "Kérdéseket tesznek fel az egészségi állapotra és a büntetett előéletre is. Aki itt valamit megad – például korábbi tuberkulózist vagy elítélést –, nem kap automatikusan elutasítást, de a hatóság igazolásokat kérhet. Ilyenkor az elbírálás tovább tart a szokásos néhány percnél.",
        },
        {
          note: "A valótlan adatok nagyobb kockázatot jelentenek, mint maga a körülmény. A feltárt előzmény ritkábban vezet elutasításhoz, mint az elhallgatott.",
        },
        { h2: "A nevet pontosan vegye át" },
        {
          p: "Az ékezetes betűk és a több tagból álló nevek a leggyakoribb hibaforrások. Az írásmódot pontosan az útlevél géppel olvasható sávjából vegye át – ott az ékezetes betűk ékezet nélkül szerepelnek, például KOVACS a KOVÁCS helyett. Ha a név eltér, előfordulhat, hogy a vízumot a beszállásnál nem találják meg.",
        },
      ],
    },
    {
      slug: "evisitor-elbiralasi-ido",
      title: "Mennyi ideig tart az elbírálás?",
      description:
        "Általában percekig, néha napokig. Mi lassítja az elbírálást, és miért nincs fizetős gyorsított ügyintézés.",
      added: "2026-12-19",
      blocks: [
        { h2: "Általában nagyon gyors" },
        {
          p: `A legtöbb kérelmet automatikusan ellenőrzik, és néhány percen belül döntenek róla. A hatóság tipikus időtartamként ${DECISION} terjedő időt ad meg. Ez nem garancia, hanem tapasztalati érték.`,
        },
        { h2: "Mi hosszabbítja meg az elbírálást" },
        {
          ul: [
            "Egészségi állapotra vagy büntetett előéletre vonatkozó adatok, amelyek kézi ellenőrzést indítanak",
            "Eltérések a kérelem és az útlevél adatai között",
            "Hamarosan lejáró útlevél",
            "Korábbi ausztrál vízumelutasítás",
          ],
        },
        { h2: "Nincs fizetős gyorsított ügyintézés" },
        {
          p: "Egyetlen szolgáltató sem tudja felgyorsítani a vízum megadását. Aki felárért sürgősségi ügyintézést árul, olyasmit árul, amit a hatóság nem kínál. Az ellenőrzés sorrendje nem vásárolható meg.",
        },
        {
          note: `Ennek ellenére számoljon tartalékidővel: igényelje a vízumot, amint az utazás időpontja eldőlt, ne az indulás napján. ${F.validMonths} hónapig érvényes – a korai igénylés semmibe sem kerül.`,
        },
      ],
    },
    {
      slug: "evisitor-allapot-ellenorzese",
      title: "Állapot ellenőrzése: megadták a vízumomat?",
      description:
        "Hogyan ellenőrizheti eVisitora állapotát, ha nem érkezik e-mail – és hol ne adja meg soha az útlevélszámát.",
      added: "2026-12-19",
      blocks: [
        { h2: "A visszaigazolás e-mailben érkezik" },
        {
          p: "A megadás után visszaigazolást kap a megadott címre. Kinyomtatható dokumentum nincs, és nem is kérik: a vízum elektronikusan kapcsolódik az útleveléhez, és a beszállásnál automatikusan lekérdezik.",
        },
        { h2: "Ha nem érkezik e-mail" },
        {
          ul: [
            "Nézze meg a spam- és a reklámmappát",
            "Ellenőrizze, hogy a kérelemben megadott cím elírás nélkül szerepelt-e",
            "Kérdezze le az állapotot közvetlenül a VEVO (Visa Entitlement Verification Online) szolgáltatásban",
          ],
        },
        { h2: "A VEVO a hivatalos út" },
        {
          p: "A VEVO az ausztrál hatóság ingyenes tájékoztató szolgáltatása. Itt láthatja, hogy tartozik-e vízum az útleveléhez, és ha igen, melyik. Ehhez az adatbázishoz a légitársaságok is hozzáférnek.",
        },
        {
          note: "Útlevélszámát kizárólag homeaffairs.gov.au végződésű oldalakon adja meg. Olyan harmadik félre, amely díj ellenében „állapot-ellenőrzést” kínál, nincs szüksége.",
        },
      ],
    },
    {
      slug: "evisitor-gyik",
      title: "Gyakori kérdések az eVisitorról",
      description:
        "Rövid válaszok azokra a kérdésekre, amelyek egy ausztráliai utazás előtt a leggyakrabban felmerülnek.",
      added: "2026-12-19",
      blocks: [
        { h2: "Magyar állampolgárként egyáltalán kell vízum?" },
        {
          p: "Igen. Ausztrália nem ismeri a vízummentes beutazást turisták számára. Olyan átszálláshoz is vízum kell, amelynél elhagyja a tranzitzónát. Magyar útlevél esetén az eVisitor a megfelelő vízum.",
        },
        { h2: "Ki kell nyomtatnom a vízumot?" },
        {
          p: "Nem. Elektronikusan kapcsolódik az útlevélhez. Sokan ennek ellenére magukkal viszik a visszaigazoló e-mailt – ez nem árt, de nem kötelező.",
        },
        { h2: "Új útlevelem van. Érvényes marad a vízum?" },
        {
          p: "Igen, ha az új útlevelet hozzákapcsoltatja. Ehhez frissítse útlevéladatait az ImmiAccountban (Update details → Change of passport details). A Department of Home Affairs szerint az új útlevelet 3 munkanapon belül összekapcsolják meglévő eVisitorával. Új eVisitor-kérelemre nincs szükség. Csak az ETA (subclass 601) birtokosainak kell az új útlevéllel újra igényelniük.",
        },
        { h2: "Kettős állampolgár vagyok. Melyik útlevél számít?" },
        {
          p: "Az, amellyel beutazik. Pontosan erre az útlevélre igényelje a vízumot, és utazzon is ezzel.",
        },
        { h2: "Meghosszabbíthatom a helyszínen?" },
        {
          p: `Nem. Az eVisitor Ausztrálián belül sem meg nem hosszabbítható, sem újra nem igényelhető. Aki ${F.stayMonths} hónapnál tovább szeretne maradni, annak másik vízum kell – és ezt időben tisztáznia kell.`,
        },
        { h2: "Kötelező az utasbiztosítás?" },
        {
          p: "A vízumhoz nem. Ausztrália nem kér igazolást. Mivel a látogatók orvosi ellátása drága, biztosítás kötése ennek ellenére erősen ajánlott.",
        },
      ],
    },
    {
      slug: "az-oldalrol",
      title: "Impresszum és az üzemeltető adatai",
      description:
        "Az ausztrál eVisitor vízumról szóló független útmutató üzemeltetőjének adatai, valamint tájékoztatás a tartalomról és a felelősségről.",
      added: "2026-12-19",
      blocks: [
        { h2: "Ki üzemelteti ezt az oldalt" },
        {
          p: "Ez a weboldal független, szerkesztett útmutató az ausztrál eVisitor vízumról (subclass 651). Nem hatóság üzemelteti, és nem áll kapcsolatban az ausztrál kormánnyal vagy a Department of Home Affairs-szel.",
        },
        {
          p: "Üzemeltető: MediaX Co., Ltd. (Japán). Megkereséseit a webmaster@mediax.biz címre küldheti.",
        },
        { h2: "Amit nem teszünk" },
        {
          ul: [
            "Nem nyújtunk be vízumkérelmet, és nem fogadunk be kérelmeket.",
            "Az oldalon található információkért nem kérünk díjat.",
            "Nem adunk jogi és bevándorlási tanácsot.",
          ],
        },
        { h2: "Tartalom és naprakészség" },
        {
          p: "Minden adat a Department of Home Affairs közleményein alapul, a feltüntetett ellenőrzési dátum szerint. A bevándorlási szabályok változnak; mindig a hivatalos oldal az irányadó. Ha hibát talál, írjon nekünk – kijavítjuk.",
        },
        {
          note: "Az utazásával kapcsolatos döntések előtt mindig ellenőrizze az adatokat az immi.homeaffairs.gov.au oldalon.",
        },
      ],
    },
    {
      slug: "adatvedelem",
      title: "Adatvédelmi tájékoztató",
      description:
        "Milyen adatokat gyűjt ez a weboldal, miért, és milyen jogok illetik meg Önt a GDPR alapján.",
      added: "2026-12-19",
      blocks: [
        { h2: "Röviden" },
        {
          p: "Ez a weboldal statikus tájékoztató oldal. Nem kérünk regisztrációt, nem árusítunk termékeket, és nem kérdezünk útlevéladatokat. Személyes adatokat csak az oldal működéséhez technikailag szükséges mértékben kezelünk.",
        },
        { h2: "Szervernaplók" },
        {
          p: "Az oldalt a Cloudflare Pages szolgálja ki. Megnyitáskor a szolgáltató technikailag szükséges adatokat kezel, például IP-címet, dátumot és időpontot, a megnyitott címet, valamint a böngésző és az operációs rendszer adatait. Ezek az adatok a biztonságos működést és a támadások elhárítását szolgálják.",
        },
        { h2: "Sütik és elemzés" },
        {
          p: "Nem használunk reklámcélú sütiket, és harmadik féltől származó követőszkripteket sem építünk be. Ha a jövőben látogatottságmérést vezetnénk be, azt még az aktiválás előtt itt jelezzük.",
        },
        { h2: "Külső hivatkozások" },
        {
          p: "Az ausztrál hatóságok hivatalos oldalaira hivatkozunk. A hivatkozott oldalak tartalmáért azok üzemeltetői felelősek; ott a saját adatvédelmi szabályaik érvényesek.",
        },
        { h2: "Az Ön jogai" },
        {
          ul: [
            "Tájékoztatás az Önre vonatkozóan kezelt adatokról",
            "A pontatlan adatok helyesbítése",
            "Törlés, amennyiben nincs megőrzési kötelezettség",
            "Az adatkezelés korlátozása és tiltakozás",
            "Panasz benyújtása adatvédelmi felügyeleti hatóságnál",
          ],
        },
        {
          p: "Adatvédelmi kérdéseivel a webmaster@mediax.biz címen érhet el minket.",
        },
      ],
    },
    {
      slug: "felhasznalasi-feltetelek",
      title: "Felhasználási feltételek",
      description:
        "Az ausztrál eVisitor vízumról szóló független útmutató használatának feltételei.",
      added: "2026-12-19",
      blocks: [
        { h2: "Az oldal célja" },
        {
          p: "A weboldal tartalma általános tájékoztatást nyújt az ausztrál eVisitor vízumról. Nem minősül jogi vagy bevándorlási tanácsadásnak, és nem hoz létre megbízási jogviszonyt.",
        },
        { h2: "Nem intézünk kérelmeket" },
        {
          p: "Nem vagyunk sem közvetítő, sem hatóság. Kérelmet kizárólag a Department of Home Affairs hivatalos weboldalán lehet benyújtani. Nem kapunk kérelmeket, díjakat és útlevéladatokat.",
        },
        { h2: "Felelősség" },
        {
          p: "Törekszünk a gondosan ellenőrzött, naprakész adatokra, de azok teljességéért és helyességéért nem vállalhatunk garanciát. Az információk felhasználásából eredő károkért csak szándékosság vagy súlyos gondatlanság esetén felelünk.",
        },
        { h2: "Szerzői jog" },
        {
          p: "Az oldal szövegei és kialakítása szerzői jogi védelem alatt állnak. Teljes oldalak átvétele engedély nélkül nem megengedett; rövid idézeteket forrásmegjelöléssel és hivatkozással szívesen látunk.",
        },
        { h2: "Változások" },
        {
          p: "A feltételeket módosíthatjuk, ha az oldal vagy a jogi követelmények változnak. Mindig az ezen az oldalon közzétett változat érvényes.",
        },
      ],
    },
  ],
  articles: [
    {
      slug: "evisitor-igenyles-lepesrol-lepesre",
      title: "eVisitor igénylése: lépésről lépésre a hivatalos űrlapon",
      description:
        "Az ImmiAccounttól a visszaigazoló e-mailig: milyen adatokat kér a hivatalos eVisitor-űrlap, és hol szoktak elakadni a kérelmek.",
      added: "2026-12-19",
      blocks: [
        {
          p: `Az eVisitor (subclass 651) igénylése teljes egészében online, a Department of Home Affairs weboldalán történik. Díja: ${F.fee}. Szüksége lesz egy érvényes útlevélre, egy e-mail-címre és körülbelül tizenöt percre.`,
        },
        { h2: "1. ImmiAccount létrehozása" },
        {
          p: "Minden kérelem egy ImmiAccount nevű felhasználói fiókon keresztül zajlik. Olyan e-mail-címmel hozza létre, amelyet tartósan használ: a döntést pontosan erre a címre küldik.",
        },
        { h2: "2. Személyes és útlevéladatok" },
        {
          p: "A nevet, az útlevélszámot, a kiállítás és a lejárat dátumát pontosan úgy adja meg, ahogy az útlevélben szerepel – az ékezeteket és a kötőjeleket is beleértve. Az eltérések a további kérdések leggyakoribb okai.",
        },
        {
          ul: [
            "Az útlevélnek az igényléskor érvényesnek kell lennie.",
            "A vízum ehhez az egy útlevélhez kapcsolódik.",
            "Új útlevél esetén frissítse az útlevéladatokat az ImmiAccountban; új kérelemre nincs szükség.",
          ],
        },
        { h2: "3. Egészségi állapot és büntetett előélet" },
        {
          p: "Kérdésekre válaszol a tuberkulózisról, a tervezett ausztráliai kezelésekről és az elítélésekről. Válaszoljon a valóságnak megfelelően: a valótlan adatok elutasításhoz vezetnek, és a későbbi kérelmeket is hátrányosan érinthetik.",
        },
        {
          note: "Az egyszerű kérelmekről gyakran automatikusan döntenek. Ha valamelyik adatot ellenőrizni kell, ez jóval tovább tarthat – ezért ne közvetlenül az indulás előtt igényeljen.",
        },
        { h2: "4. Beküldés és a döntés megvárása" },
        {
          p: `A beküldés után visszaigazolást kap az ImmiAccountban. Sok döntés ${DECISION} terjedő idő alatt születik meg. Mentse el a megadásról szóló értesítést, még ha a beszállásnál nem is kérik – ez a legegyszerűbb igazolás, ha kérdés merül fel.`,
        },
        { h2: "Hol akadnak el a kérelmek" },
        {
          ul: [
            "Igénylés Ausztráliából – ez nem lehetséges.",
            "Elírás az útlevélszámban.",
            "Elírt e-mail-cím, így a döntés soha nem érkezik meg.",
            "Fizetős űrlapkitöltő szolgáltatások, amelyek díjat kérnek, pedig a vízum ingyenes.",
          ],
        },
      ],
    },
    {
      slug: "evisitor-vagy-eta",
      title: "eVisitor vagy ETA? Melyik útlevélhez melyik vízum tartozik",
      description: `Ausztráliának két elektronikus látogatói vízuma van. Az eVisitor ingyenes és európai útlevelekre vonatkozik, az ETA díja ${F.etaFee}, és csak alkalmazáson keresztül igényelhető.`,
      added: "2026-12-19",
      blocks: [
        {
          p: "Ausztrália rövid utazásokra két elektronikus vízumot ad ki, amelyeket könnyű összekeverni. A különbség nem az utazás céljában, hanem az állampolgárságban rejlik.",
        },
        { h2: "eVisitor (subclass 651)" },
        {
          ul: [
            `${F.eligibleCountries} európai ország útlevelére, köztük a magyarra`,
            `Díj: ${F.fee}`,
            `${F.validMonths} hónapig érvényes, beutazásonként legfeljebb ${F.stayMonths} hónap tartózkodás`,
            "Igénylés a weboldalon (ImmiAccount) – nincs hozzá alkalmazás",
          ],
        },
        { h2: "ETA (subclass 601)" },
        {
          ul: [
            "Például japán, amerikai, kanadai, szingapúri, malajziai és dél-koreai útlevelekre",
            `Díj: ${F.etaFee}`,
            "Igénylés kizárólag a hivatalos alkalmazással, amely beolvassa az útlevél chipjét",
            "Érvényessége és a tartózkodás időtartama lényegében megegyezik az eVisitoréval",
          ],
        },
        { h2: "Mit jelent ez a gyakorlatban" },
        {
          p: "Magyar útlevéllel eVisitort igényel, és semmit sem fizet. Ha olyan személlyel utazik együtt, akinek nem európai útlevele van, neki ETA kell, ehhez pedig NFC-képes okostelefon – ezzel számoljon, ha közösen foglalnak.",
        },
        {
          note: `Aki egyikre sem jogosult, annak a díjköteles látogatói vízum (subclass 600) kell. Állapot: 2026. augusztus 17.`,
        },
      ],
    },
    {
      slug: "evisitor-ervenyesseg-es-tartozkodas",
      title: "Érvényesség, tartózkodási idő és többszöri beutazás",
      description: `Hogyan viszonyul egymáshoz a ${F.validMonths} hónapos érvényesség és a beutazásonkénti ${F.stayMonths} hónapos tartózkodás – példákkal hosszabb utazásokra.`,
      added: "2026-12-19",
      blocks: [
        {
          p: `Az eVisitornál gyakran összekeverik a két időtartamot: a vízum érvényességét (${F.validMonths} hónap) és egy-egy tartózkodás megengedett hosszát (${F.stayMonths} hónap).`,
        },
        { h2: "Az érvényesség" },
        {
          p: `A vízum a megadás napjától számított ${F.validMonths} hónapig érvényes – nem a beutazástól. Ha az útlevele korábban lejár, a vízum is csak az útlevél lejártáig használható.`,
        },
        { h2: "A tartózkodás" },
        {
          p: `Minden egyes beutazás legfeljebb ${F.stayMonths} hónapig tarthat. Az érvényességi időn belül bármennyiszer beutazhat, ha minden tartózkodás e határon belül marad.`,
        },
        { h2: "Példa hosszabb utazásra" },
        {
          ul: [
            "Megadás márciusban: a vízum a következő év márciusáig érvényes.",
            `Beutazás áprilisban, tartózkodás júliusig – ez ${F.stayMonths} hónap, tehát a felső határ.`,
            "Kiutazás Új-Zélandra, majd ismételt beutazás Ausztráliába: új számítás kezdődik.",
          ],
        },
        {
          note: "A kizárólag a határidő újraindítását célzó rövid ki- és beutazások feltűnnek a határellenőrzésen. A beléptetésről és a megengedett időtartamról esetenként az Australian Border Force dönt.",
        },
        { h2: "Ha tovább szeretne maradni" },
        {
          p: "Az eVisitor az országon belül nem hosszabbítható meg. Aki tovább szeretne maradni, annak másik vízumot kell igényelnie – általában Ausztrálián kívülről.",
        },
      ],
    },
  ],
};
