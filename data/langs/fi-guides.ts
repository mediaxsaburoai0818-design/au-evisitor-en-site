import { FACTS as F } from "./_schema";
import type { Article } from "./_schema";
const DECISION_FI = "muutamasta minuutista muutamaan päivään"; // = F.decisionTypical（表示用・フィンランド語）

/**
 * フィンランド語版ガイド（2026-12-19）。de-guides.ts（14本）の翻訳。英語の data/pages.ts が事実の出典。
 * ⚠️ 数値は F（data/facts.ts）から入れる。本文に直接書かない。
 * ⚠️ 読者＝フィンランド旅券保持者。フィンランドは eVisitor 651 リスト（無料）と ETA 601 リストの両方に載る
 *    （ドイツと同じ状況）→ 結論は「無料の eVisitor を選ぶ」。sinä／受動態の中立的な文体で統一。
 * ⚠️ ドイツ語版でドイツを名指ししていた箇所はフィンランドに置き換え（eVisitor・ETA 両リスト掲載は公式で確認済み）。
 * ⚠️ new-passport-after-approval（uusi-passi-myontamisen-jalkeen）は公式（passport-details・2026/9/10更新）どおり
 *    「ImmiAccount で旅券情報を更新→3営業日で既存ビザに紐付け」。再申請が必要なのは ETA 601 だけ。
 * ⚠️ スラッグは evisitor-kit/slugs/fi.txt の対応表どおり（fi.ts・fi-practical.ts と並行作成）。
 */
const ADDED = "2026-12-19";
const CHECKED = "15. marraskuuta 2026";
/** 表示用（フィンランド語の小数点）= F.customsAlcoholLitres */
const ALCOHOL_L = String(F.customsAlcoholLitres).replace(".", ",");
const EVISITOR_SRC = { label: "Department of Home Affairs — eVisitor (subclass 651)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/evisitor-651" };
const ETA_SRC = { label: "Department of Home Affairs — Electronic Travel Authority (subclass 601)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/electronic-travel-authority-601" };
const DUTY_SRC = { label: "Australian Border Force / Home Affairs — Duty free concessions", url: "https://www.abf.gov.au/entering-and-leaving-australia/duty-free" };

export const fiGuides: Article[] = [
  {
    slug: "maasta-poistuminen-ja-paluu",
    enSlug: "leaving-and-returning",
    added: ADDED,
    title: "Maasta poistuminen ja paluu: alkaako uusi kolmen kuukauden jakso?",
    description:
      "Jokainen maahantulo käynnistää kolmen kuukauden jakson alusta. Peräkkäiset oleskelut herättävät kuitenkin kysymyksiä, ja rajaviranomainen voi evätä maahantulon.",
    related: ["saapuminen-australiaan", "veronpalautus-trs", "nesteet-kasimatkatavaroissa"],
    blocks: [
      {
        p: `Jokaisesta saapumisesta alkaa uusi enintään ${F.stayMonths} kuukauden jakso. Käynti Uudessa-Seelannissa tai Balilla todella nollaa oleskeluajan kerrallaan – kunhan viisumisi on edelleen voimassa.`,
      },
      { h2: "Kyse on silti vierailijaviisumista" },
      {
        p: "eVisitor myönnetään sillä edellytyksellä, että tulet maahan vierailulle. Joka viettää Australiassa yhdeksän kuukautta kahdestatoista ja poistuu maasta vain lyhyesti, ei ole vierailulla – hän asuu maassa vierailijaviisumilla. Rajaviranomaiset tarkastelevat passisi kaikkien maahantulojen muodostamaa kokonaisuutta, eivät vain kyseistä saapumista.",
      },
      { h2: "Mitä paluun yhteydessä voidaan pyytää näyttämään" },
      {
        ul: [
          "Jatko- tai paluulento",
          "Riittävät varat oleskelun ajaksi",
          "Näyttö siitä, että palaat kotiin: työ, opinnot, vuokrasopimus, perhe",
          "Syy sille, miksi palaat näin pian",
        ],
      },
      { h2: "Jos maahantulo evätään" },
      {
        p: "Voimassa oleva viisumi on lupa matkustaa, ei takuu maahan pääsystä. Jos virkailija ei ole vakuuttunut siitä, että olet aito vierailija, viisumi voidaan peruuttaa rajalla ja sinut palautetaan seuraavalla vapaalla lennolla. Tapahtuma seuraa mukanasi kaikissa tulevissa hakemuksissa.",
      },
      { source: EVISITOR_SRC },
      {
        note: `eVisitor päättyy sillä hetkellä, kun sen voimassaolo päättyy – ${F.validMonths} kuukautta myöntämisestä. Tarkista myöntämispäivä ennen kuin varaat uuden matkan tämän jakson loppupuolelle.`,
      },
    ],
  },
  {
    slug: "kysymykset-rajalla",
    enSlug: "border-questions",
    added: ADDED,
    title: "Mitä Australiaan saapuessa kysytään",
    description:
      "Maahanmuutto, tulli ja bioturvallisuus ovat kolme erillistä tarkastusta, joissa kysytään eri asioita. Kun ne pitää erillään, pääsee läpi selvästi nopeammin.",
    related: ["saapuminen-australiaan", "smartgate-australia", "laakkeiden-mukaan-ottaminen"],
    blocks: [
      {
        p: "Saapuvat matkustajat eivät läpäise yhtä vaan kolme tarkastusta. Niitä hoitavat eri viranomaiset, ja kukin kiinnittää huomiota eri asioihin. Joka vastaa yhden tahon kysymykseen toiselle tarkoitetulla vastauksella, hidastaa vain omaa kulkuaan.",
      },
      { h2: "1. Maahanmuutto – oletko aito vierailija?" },
      {
        ul: [
          "Kuinka kauan aiot oleskella ja missä majoitut",
          "Onko sinulla jatko- tai paluulento",
          "Miten rahoitat matkasi",
          "Aiotko tehdä töitä – tällä viisumilla se ei ole sallittua",
        ],
      },
      { h2: "2. Tulli – onko maksettavaa?" },
      {
        p: `Tullittoman rajan ylittävät tavarat ja ilmoitusrajan ylittävä käteinen on ilmoitettava. Yleisten tavaroiden tullittomuusraja on ${F.customsGoodsAllowance}, jos olet ${F.customsAgeMin}-vuotias tai vanhempi (${F.customsGoodsAllowanceMinor}, jos olet nuorempi).`,
      },
      { h2: "3. Bioturvallisuus – mitä matkatavaroissasi on?" },
      {
        p: "Tähän tarkastukseen valmistautumattomat matkustajat kompastuvat. Australia kysyy elintarvikkeista, kasvi- ja eläinperäisistä tuotteista sekä kaikesta, mikä on ollut kosketuksissa maan tai makean veden kanssa. Ilmoittaminen ei maksa mitään; ilmoittamatta jättäminen voi maksaa viisumin.",
      },
      { h2: "Incoming Passenger Card" },
      {
        p: "Tulliin ja bioturvallisuuteen liittyvät tiedot ilmoitetaan Incoming Passenger Card -kortilla, joka täytetään ennen laskeutumista. Suhtaudu siihen vakavasti: kortti on oikeudellisesti sitova ilmoitus. Jos virkailija löytää matkatavaroistasi ilmoittamattoman tavaran, kortti toimii näyttönä siitä, että ilmoitit, ettei sinulla ole mitään ilmoitettavaa.",
      },
      { source: DUTY_SRC },
      {
        note: "Jos et ole varma, pitääkö jokin ilmoittaa, rastita ”Kyllä” ja anna virkailijan päättää. Sallituksi osoittautuvan tavaran ilmoittamisesta ei tarvitse pelätä seuraamuksia.",
      },
    ],
  },
  {
    slug: "bioturvallisuus-australia",
    enSlug: "biosecurity",
    added: ADDED,
    title: "Bioturvallisuus Australiassa: mitä on ilmoitettava – ja miksi viisumi on vaakalaudalla",
    description: `Ilmoittamattomista bioturvallisuustuotteista voi seurata enintään ${F.biosecurityPenaltyUnits} sakkoyksikön sakko – ja viisumin haltijalle viisumin peruutus ja maahantulokielto.`,
    related: ["saapuminen-australiaan", "laakkeiden-mukaan-ottaminen", "smartgate-australia"],
    blocks: [
      {
        p: "Australia on saari, jonka maataloutta halutaan suojella. Siksi bioturvallisuussäännöt ovat tiukat, ja niitä valvotaan lentoasemalla eikä vasta jälkikäteen toimistossa. Joka pitää ilmoitusta muodollisuutena, jää kiinni.",
      },
      { h2: "Seuraamus" },
      {
        p: `Ilmoittamattomista tavaroista annettava sakko (infringement notice) voi olla enintään ${F.biosecurityPenaltyUnits} sakkoyksikköä (penalty units). Sakkoyksikön dollarimäärä on säädetty laissa ja sitä korotetaan säännöllisesti: ministeriön sivulla mainitaan ${F.biosecurityFineDaff} ${F.biosecurityPenaltyUnits} yksiköstä, kun taas ministerin vuoden 2023 tarkistusta koskeva ilmoitus mainitsee ${F.biosecurityFineIndexed} samoista ${F.biosecurityPenaltyUnits} yksiköstä. Tarkista voimassa oleva summa virallisesta lähteestä ennen kuin luotat siihen.`,
      },
      { h2: "Viisumin haltijalle sakko ei ole pahinta" },
      {
        p: `Sakon saaneista matkustajista voidaan tehdä ilmoitus viisumin peruuttamiseksi. Peruutettu viisumi tarkoittaa poistamista Australiasta seuraavalla vapaalla lennolla ja ${F.visaCancelExclusionYears} vuoden kieltoaikaa, ennen kuin uutta hakemusta voi tehdä.`,
      },
      { h2: "Mihin oikeasti puututaan" },
      {
        ul: [
          "Kaikenlaiset elintarvikkeet – myös lentokoneessa jaetut välipalat",
          "Liha, maitotuotteet, munat, hunaja ja kaikki, mikä niitä sisältää",
          "Tuoreet hedelmät ja vihannekset, siemenet, pähkinät",
          "Kasviperäinen materiaali – puuesineet, punontatuotteet, kukat",
          "Vaelluskengät, teltat ja urheiluvälineet, joissa on maata tai kasvinjäänteitä",
          "Kaikki, mitä on käytetty eläinten parissa tai makeassa vedessä",
        ],
      },
      { h2: "Ennen pakkaamista" },
      {
        ul: [
          "Puhdista maa-aines kengistä ja varusteista kotona, ei vasta jonossa",
          "Syö tai hävitä ruoat ennen laskeutumista",
          "Ilmoita puiset ja punotut matkamuistot – niitä pidetään riskitavarana, ei kuriositeetteina",
        ],
      },
      { source: { label: "Department of Agriculture, Fisheries and Forestry — Infringement notices at the airport", url: "https://www.agriculture.gov.au/biosecurity-trade/policy/legislation/compliance/infringement-notice-scheme/infringement-notices-at-the-airport" } },
      {
        note: "Ennen bioturvallisuustarkastusta on jäteastioita. Niiden käyttäminen ei maksa mitään. Jos tavara löytyy matkatavaroista sen jälkeen, kun olet rastittanut ”Ei”, se sen sijaan maksaa.",
      },
    ],
  },
  {
    slug: "tullittomat-maarat",
    enSlug: "customs-allowances",
    added: ADDED,
    title: "Tullittomat määrät Australiassa: tavarat, alkoholi, tupakka",
    description: `Aikuinen saa tuoda tullitta tavaroita ${F.customsGoodsAllowance} arvosta, ${ALCOHOL_L} litraa alkoholia ja ${F.customsTobaccoGrams} g tupakkaa. Tämän ylittävä osuus on ilmoitettava.`,
    related: ["saapuminen-australiaan", "raha-ja-tipit", "veronpalautus-trs", "tupakka-vape-alkoholi"],
    blocks: [
      {
        p: "Tulli on oma tarkastuksensa, erillään bioturvallisuudesta. Bioturvallisuudessa kysytään, aiheuttaako tavara riskin Australialle; tullissa kysytään, onko siitä maksettava tullia ja veroja. Yhden tarkastuksen voi läpäistä ja silti pysähtyä toiseen.",
      },
      { h2: "Tullittomat määrät" },
      {
        ul: [
          `Yleiset tavarat: ${F.customsGoodsAllowance}, jos olet ${F.customsAgeMin}-vuotias tai vanhempi, ${F.customsGoodsAllowanceMinor}, jos olet alle ${F.customsAgeMin}-vuotias`,
          `Alkoholi: ${ALCOHOL_L} litraa, ${F.customsAgeMin} vuoden iästä alkaen`,
          `Tupakka: ${F.customsTobaccoGrams} grammaa missä tahansa muodossa sekä yksi avattu pakkaus, ${F.customsAgeMin} vuoden iästä alkaen`,
        ],
      },
      { h2: "Yleiset väärinkäsitykset" },
      {
        ul: [
          "Menomatkalla ostetut tax free -tuotteet lasketaan mukaan tullittomaan määrään",
          "Lahjat lasketaan mukaan – ratkaisevaa on mukana kuljetettavien tavaroiden arvo, ei se, mitä olet maksanut itsellesi",
          "Perheet eivät aina voi yhdistää tullittomia määriään niin kuin olettavat; tarkista asia ennen kuin luotat siihen",
        ],
      },
      { h2: "Jos raja ylittyy" },
      {
        p: "Ilmoita tavarat ja esitä ostokuitit, jotta tulli ja verot voidaan laskea. Joka jättää ilmoittamatta tullittoman määrän ylittävät tavarat, ottaa riskin seuraamuksista, syytteestä tai viisumin peruutuksesta. Ilmoittaminen tarkoittaa vain sen maksamista, mikä on maksettava.",
      },
      { source: DUTY_SRC },
      {
        note: `Myös käteisrahalle on rajalla ilmoitusvelvollisuus: käteinen ja maksuvälineet, kuten matkasekit, on ilmoitettava, jos niiden yhteisarvo on ${F.cashReportThreshold} tai enemmän – ohjeet ovat rahaa ja tippejä käsittelevällä sivulla.`,
      },
    ],
  },
  {
    slug: "tyo-ja-opiskelu",
    enSlug: "working-and-studying",
    added: ADDED,
    title: "Mikä eVisitorilla ei ole sallittua: työnteko ja yli kolmen kuukauden opinnot",
    description: `eVisitor on vierailijaviisumi. Työskentely australialaiselle työnantajalle ei ole sallittua, ja opiskelu on rajattu ${F.studyMonths} kuukauteen.`,
    related: ["saapuminen-australiaan", "terveydenhuolto-matkailijoille"],
    blocks: [
      {
        p: `Koska eVisitor on maksuton ja myönnetään nopeasti, jotkut pitävät sitä väljänä lupana tehdä ${F.stayMonths} kuukauden ajan mitä tahansa. Sitä se ei ole. Kyse on ehdollisesta vierailijaviisumista, ja ehtoja valvotaan.`,
      },
      { h2: "Työnteko" },
      {
        p: "Australialaiselle työnantajalle ei saa työskennellä. Liikematkan toiminta on eri asia kuin työnteko: tapaamisiin, neuvotteluihin tai konferenssiin osallistuminen on yleensä sallittua, mutta australialaisen yrityksen maksama palkka tehdystä työstä ei.",
      },
      { h2: "Etätyö Australian ulkopuoliselle työnantajalle" },
      {
        p: "Etätyö nykyiselle ulkomaiselle työnantajalle on harmaa alue, joka riippuu tapauksesta – eikä se ole kysymys, jonka vertailusivuston pitäisi ratkaista puolestasi. Jos matkasi riippuu vastauksesta, selvitä asia Department of Home Affairsilta ennen varaamista.",
      },
      { h2: "Opiskelu" },
      {
        p: `Opiskelu on rajattu ${F.studyMonths} kuukauteen. Lyhytkurssi on sallittu, kokonainen lukukausi ei. Pidempää opiskelua varten tarvitaan opiskelijaviisumi, joka haetaan ennen matkaa.`,
      },
      { h2: "Miksi tämä on tärkeämpää kuin miltä näyttää" },
      {
        p: `Viisumiehdon rikkominen voi johtaa viisumin peruutukseen, maasta poistamiseen ja enintään ${F.visaCancelExclusionYears} vuoden kieltoaikaan. Virheen todellinen hinta ei ole sakko – vaan se, ettet pääse palaamaan.`,
      },
      { source: EVISITOR_SRC },
    ],
  },
  {
    slug: "evisitor-hylatty",
    enSlug: "if-your-application-is-refused",
    added: ADDED,
    title: "Mitä tapahtuu, jos eVisitor-hakemus hylätään?",
    description:
      "Hylkäys muuttaa sitä, mitä seuraavaksi kannattaa tehdä. Mitä tarkistaa, mitä välttää ja miksi välitön uusi hakemus on yleensä väärä ratkaisu.",
    related: ["evisitor-yleiset-virheet", "evisitor-vai-eta", "hyvaksytyt-passit"],
    blocks: [
      {
        p: `Useimpien eVisitor-hakemusten käsittely kestää ${DECISION_FI}. Jos hakemuksesi hylätään, tärkeintä on ensin ymmärtää, miksi.`,
      },
      { h2: "Älä vain hae uudelleen" },
      {
        p: "Saman hakemuksen uudelleen lähettäminen johtaa yleensä samaan tulokseen, eikä toistuvista hakemuksista ole hyötyä. Lue päätös – siinä kerrotaan syy.",
      },
      { h2: "Yleisiä syitä" },
      {
        ul: [
          "Passi ei ole eVisitor-luettelossa – silloin oikea reitti voi olla ETA tai vierailijaviisumi. Suomen passiin tämä ei päde; se koskee esimerkiksi matkaseuralaisia, joilla on toisen maan passi.",
          "Tiedot eivät vastanneet passia täsmälleen. Nimet, numerot ja päivämäärät on syötettävä niin kuin ne ovat passissa.",
          "Terveyteen tai rikostaustaan liittyvä tieto vaati tapauskohtaisen tarkastelun automaattisen päätöksen sijaan.",
        ],
      },
      { h2: "Jos lennot on jo varattu" },
      {
        p: "Älä lähde matkaan olettaen, että asia selviää lentoasemalla. Ilman voimassa olevaa viisumia et pääse koneeseen. Neuvottele lentoyhtiön kanssa varauksen muuttamisesta sillä välin, kun selvität oikean hakemuksen.",
      },
      {
        note: `Hylkäys ei ole sama asia kuin peruutus. Jos jo myönnetty viisumi peruutetaan, tuleviin hakemuksiin voi kohdistua enintään ${F.visaCancelExclusionYears} vuoden kieltoaika.`,
      },
      { source: { label: "Department of Home Affairs — eVisitor (subclass 651)", url: F.officialUrl } },
    ],
  },
  {
    slug: "evisitor-lapsille",
    enSlug: "travelling-with-children",
    added: ADDED,
    title: "Tarvitsevatko lapset oman eVisitorin?",
    description:
      "Jokainen matkustaja tarvitsee oman viisumin, myös vauvat. Lapset eivät kuulu vanhempien eVisitorin piiriin; hakemus tehdään samalla tavalla.",
    related: ["saapuminen-australiaan", "smartgate-australia", "terveydenhuolto-matkailijoille"],
    blocks: [
      {
        p: "Kyllä. eVisitor on sidottu passiin, joten jokainen perheenjäsen tarvitsee oman – myös vauva, joka matkustaa vanhemman sylissä.",
      },
      { h2: "Näin haet lapselle" },
      {
        p: "Hakemus tehdään lapsen nimissä ja lapsen omalla passilla. Vanhempi tai huoltaja voi täyttää sen lapsen puolesta. Viisumi on maksuton myös lapsille; erillistä maksua ei ole.",
      },
      { h2: "Tarkista ensin passi" },
      {
        p: `Lasten passit myönnetään usein lyhyemmäksi ajaksi kuin aikuisten. Passi, joka vanhenee viisumin ${F.validMonths} kuukauden voimassaoloaikana, on yleinen myöhempien ongelmien syy, koska viisumi on sidottu siihen passiin, jolle se on myönnetty.`,
      },
      { h2: "Jos lapsi matkustaa vain toisen vanhemman tai muiden kanssa" },
      {
        p: "Australia voi kysyä rajalla huoltajien suostumuksesta. Mukana matkustamattoman vanhemman suostumus ja kopio mahdollisista huoltoasiakirjoista eivät ole viisumin edellytys, mutta ne säästävät ennakoitavalta viivytykseltä.",
      },
      { source: { label: "Department of Home Affairs — eVisitor (subclass 651)", url: F.officialUrl } },
    ],
  },
  {
    slug: "uusi-passi-myontamisen-jalkeen",
    enSlug: "new-passport-after-approval",
    added: ADDED,
    title: "Uusi passi eVisitorin myöntämisen jälkeen – mitä nyt?",
    description:
      "Viisumi on sidottu siihen passiin, jolle se myönnettiin. Uusi passi ei mitätöi sitä, mutta viranomaiselle on ilmoitettava.",
    related: ["evisitor-yleiset-virheet", "evisitor-tilan-tarkistus", "evisitor-asiakirjat"],
    blocks: [
      {
        p: "Tätä tapahtuu jatkuvasti: passi uusitaan, korvataan katoamisen jälkeen tai myönnetään uudelleen nimenmuutoksen vuoksi – ja oletetaan, että viisumi on menetetty. Se ei ole. Se ei kuitenkaan myöskään siirry uuteen passiin itsestään.",
      },
      { h2: "Mitä todellisuudessa tapahtuu" },
      {
        p: "eVisitor pysyy liitettynä siihen passinumeroon, jolle se myönnettiin. Lentoyhtiöt ja rajajärjestelmät tarkistavat esittämäsi passin. Jos passi on uusi, liitos on ensin päivitettävä.",
      },
      { h2: "Mitä sinun kannattaa tehdä" },
      {
        ul: [
          "Kirjaudu ImmiAccountiin ja avaa eVisitor-hakemuksesi.",
          "Valitse ”Update details” ja sen jälkeen ”Change of passport details”.",
          "Syötä uuden passin tiedot ja muutoksen syy ja lähetä tiedot.",
          "Department of Home Affairsin mukaan uusi passi liitetään olemassa olevaan viisumiisi 3 työpäivän kuluessa.",
        ],
      },
      {
        p: "Jos muutosta ei voi tehdä ImmiAccountissa – esimerkiksi koska hakemusta ei voi tuoda ImmiAccountiin tai koska passin syntymäaika on muuttunut –, Home Affairs ohjaa käyttämään verkkolomaketta ”New Passport Details”. Sen käsittely kestää enintään 14 päivää.",
      },
      {
        note: "Hoida asia heti, kun uusi passi on saapunut, äläkä vasta lentoasemalla. Tämä koskee eVisitoria. ETA:ta (subclass 601) ei voi siirtää uuteen passiin – ETA:n haltijat hakevat uudella passilla uuden ETA:n.",
      },
      { source: { label: "Department of Home Affairs — You have a new passport", url: "https://immi.homeaffairs.gov.au/change-in-situation/passport-details" } },
    ],
  },
  {
    slug: "hyvaksytyt-passit",
    enSlug: "eligible-passports",
    added: ADDED,
    checked: CHECKED,
    title: `Millä passeilla saa eVisitorin? ${F.eligibleCountries} maata – ja kuka käyttää ETA:ta`,
    description: `eVisitor on avoin ${F.eligibleCountries} Euroopan maan kansalaisille. Täydellinen luettelo, brittiläiset passit, jotka eivät kelpaa, ja vertailu ETA:han.`,
    related: ["evisitor-vai-eta", "mika-on-evisitor", "kauttakulku-australian-kautta", "evisitor-sovellus"],
    blocks: [
      {
        p: `Se, saatko eVisitorin (subclass 651), riippuu kansalaisuudestasi ja passistasi – ei siitä, missä asut. Department of Home Affairsin mukaan sinun on oltava jonkin ${F.eligibleCountries} maan kansalainen ja sinulla on oltava kyseisen maan voimassa oleva passi. Suomi kuuluu näihin maihin.`,
      },
      { h2: `${F.eligibleCountries} eVisitor-maata` },
      {
        p: "Alankomaat, Andorra, Belgia, Bulgaria, Espanja, Irlanti, Islanti, Italia, Itävalta, Kreikka, Kroatia, Kypros, Latvia, Liechtenstein, Liettua, Luxemburg, Malta, Monaco, Norja, Portugali, Puola, Ranska, Romania, Ruotsi, Saksa, San Marinon tasavalta, Slovakia, Slovenia, Suomi, Sveitsi, Tanska, Tšekki, Unkari, Vatikaanivaltio, Viro ja Yhdistynyt kuningaskunta (vain British Citizen).",
      },
      { h2: "Passit, jotka eivät kelpaa" },
      {
        ul: [
          "Yhdistyneen kuningaskunnan osalta luettelossa ovat vain British Citizen -passit",
          "British National (Overseas)-, British Dependent Territories Citizen-, British Overseas Citizen-, British Protected Person- tai British Subject -passeja ei voi käyttää",
          "Muukalaispassia, henkilöllisyystodistusta (certificate of identity) tai muuta matkustusasiakirjaa, kuten titre de voyage -asiakirjaa, ei voi käyttää",
          "Vatikaanivaltion osalta passista on käytävä ilmi, että olet Vatikaanivaltion (Pyhän istuimen) kansalainen",
        ],
      },
      { h2: "Jos passisi ei ole luettelossa" },
      {
        p: `ETA:lla (subclass 601) on oma ${F.etaEligibleCountries} passin luettelonsa. Siihen kuuluvat muun muassa Brunei, Hongkong (Kiinan erityishallintoalue), Japani, Kanada, Malesia, Singapore, Etelä-Korea, Taiwan (pois lukien virka- ja diplomaattipassit), Yhdysvallat ja Yhdistynyt kuningaskunta – British National (Overseas). ETA maksaa ${F.etaFee} sovelluksen palvelumaksuna. Muiden passien haltijat voivat olla oikeutettuja vierailijaviisumiin (subclass 600).`,
      },
      { h2: "Passit, jotka ovat molemmissa luetteloissa" },
      {
        p: `Kahden virallisen luettelon vertailumme mukaan ${F.bothListsCountries} passia on molemmissa. Loput ${F.eligibleCountries - F.bothListsCountries} eVisitor-maata eivät ole ETA-luettelossa: Bulgaria, Viro, Kroatia, Latvia, Liettua, Puola, Romania, Slovakia, Slovenia, Tšekki, Unkari ja Kypros. Suomi on molemmissa luetteloissa. Molemmissa luetteloissa olevien passien osalta ETA-sivulla todetaan, että eurooppalaisten passien haltijat ”voivat olla” oikeutettuja eVisitoriin (”may be eligible”) ja että sen hakeminen on maksutonta.`,
      },
      { h2: "Tapaukset, joissa Home Affairs ohjaa toiseen viisumiin" },
      {
        ul: [
          "Tuomio missä tahansa maassa: Home Affairs neuvoo hakemaan sen sijaan vierailijaviisumia (subclass 600) ja huomauttaa, että maahantulo eVisitorilla tuomiosta huolimatta voi johtaa maahantulon epäämiseen",
          "Koulutus lastenhoitopaikassa, lääkärin, hammaslääkärin, sairaanhoitajan tai ensihoitajan opinnot tai koulutus taikka oleskelu terveydenhuollon laitoksissa tai sairaaloissa: hae vierailijaviisumia (subclass 600) ja käy terveystarkastuksissa",
          "Australian kansalaiset eivät voi hakea eVisitoria eivätkä ETA:ta, vaikka heillä olisi lisäksi kelpaava passi – he eivät tarvitse viisumia Australiaan",
          "Perheet: jokaiselle perheenjäsenelle tarvitaan oma hakemus, myös lapsille, jotka on merkitty vanhemman passiin",
        ],
      },
      { source: EVISITOR_SRC },
      { source: ETA_SRC },
      {
        note: "Luettelot voivat muuttua. Tarkista virallinen sivu ennen hakemista sen passin osalta, jolla todella matkustat.",
      },
    ],
    faq: [
      {
        q: "Minulla on British National (Overseas) -passi. Saanko eVisitorin?",
        a: "Et. BN(O)-passit on suljettu eVisitorin ulkopuolelle. BN(O)-passi on sen sijaan ETA:n (subclass 601) luettelossa.",
      },
      {
        q: "Asun Suomessa, mutta minulla on muu kuin eurooppalainen passi. Olenko oikeutettu?",
        a: "Et. eVisitor edellyttää jonkin luettelon maan kansalaisuutta ja kyseisen maan voimassa olevaa passia. Asuinpaikkasi ei muuta tätä.",
      },
    ],
  },
  {
    slug: "evisitor-yleiset-virheet",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    title: "Vältä eVisitor-virheet – Department of Home Affairsin ohjeiden mukaan",
    description:
      "Väärin kirjoitettu nimi, väärä päivämäärämuoto, hakemus Australiasta käsin, varaaminen ennen myöntämistä: virheet, joista Home Affairs varoittaa.",
    related: ["evisitor-asiakirjat", "evisitor-hylatty", "evisitor-hakemus-vaihe-vaiheelta", "virallinen-evisitor-sivu"],
    blocks: [
      {
        p: "eVisitor on maksuton ja myönnetään yleensä nopeasti – se houkuttelee täyttämään hakemuksen kiireessä. Department of Home Affairs luettelee kohdat, jotka kannattaa tarkistaa. Jokainen alla oleva kohta on peräisin sen eVisitor-sivulta.",
      },
      { h2: "Ennen lähettämistä" },
      {
        ul: [
          "Nimesi on kirjoitettu kuten passissa, muut etunimet mukaan lukien, eikä laitteesi automaattinen korjaus ole muuttanut sitä",
          "Passisi on jostakin eVisitoriin oikeutetusta maasta",
          "Syntymäaikasi on syötetty muodossa dd/mm/yy (päivä/kuukausi/vuosi)",
          "Sähköpostiosoitteesi on kirjoitettu oikein",
        ],
      },
      {
        p: "Home Affairs varoittaa: jos viisumi myönnetään virheellisillä tiedoilla, seurauksena voi olla viivästyksiä tai maahantulon epääminen Australiaan.",
      },
      { h2: "Hakemus väärästä paikasta" },
      {
        p: "Sinun on oltava Australian ulkopuolella hakemusta tehdessäsi ja myös silloin, kun siitä päätetään.",
      },
      { h2: "Varaaminen ennen myöntämistä" },
      {
        p: "Home Affairs neuvoo olemaan järjestämättä matkaa Australiaan ennen kuin viranomainen on ilmoittanut kirjallisesti, että viisumi on myönnetty.",
      },
      { h2: "Odottaminen sähköpostia, joka ei tule" },
      {
        p: "Jos sähköpostia ei tule 12 tunnin kuluessa hakemuksesta, tarkista hakemuksesi tila ImmiAccountissa.",
      },
      { h2: "Tuomion salaaminen" },
      {
        p: "Jos sinut on tuomittu missä tahansa maassa, Home Affairs neuvoo hakemaan sen sijaan vierailijaviisumia (subclass 600). Jos haet silti eVisitoria, sinun on ilmoitettava kaikki rikokset ja vastattava jokaiseen kysymykseen totuudenmukaisesti.",
      },
      { h2: "Virheet oleskelun aikana" },
      {
        ul: [
          "Työnteko: eVisitor ei ole työviisumi. Palkkatyö australialaiselle työnantajalle ei ole sallittua, ja joka tekee töitä tai aikoo tehdä, ottaa riskin viisumin peruutuksesta",
          "Oletus, että edestakainen risteily nollaa oleskeluajan: Home Affairsin mukaan näin ei ole",
          "Pitkät tai toistuvat oleskelut: seuraavalla saapumiskerralla sinulta voidaan kysyä matkasi tarkoitusta, ja viisumi voidaan peruuttaa, jos sinua ei pidetä aitona vierailijana",
          "Jääminen maahan viisumin päätyttyä ilman muuta viisumia: silloin oleskelet Australiassa laittomasti (unlawful non-citizen) ja sinut voidaan poistaa maasta",
        ],
      },
      { h2: "Jos matkaseuralaiset hakevat ETA:ta" },
      {
        p: "Suomen passin haltijana sinuun sovelletaan eVisitoria. Jos mukana matkustaa joku, jolla on ETA-passi, ETA-sivulta on tärkeää huomata kolme asiaa: ETA:n tietojen on vastattava passia täsmälleen, eikä Home Affairs voi muuttaa niitä myöntämisen jälkeen; uusi passi päättää ETA:n ja edellyttää uutta hakemusta; ja jatkokäsittelyyn ohjaamisen (referral) jälkeen uudet ETA-hakemukset sovelluksessa johtavat samaan tulokseen.",
      },
      { source: EVISITOR_SRC },
      { source: ETA_SRC },
      {
        note: "Jos puhelinnumerosi, sähköpostiosoitteesi, osoitteesi tai passisi muuttuu hakemuksen jälkeen, eVisitor-sivulla pyydetään ilmoittamaan siitä viranomaiselle. Noudata sivulla annettuja ohjeita.",
      },
    ],
  },
  {
    slug: "kauttakulku-australian-kautta",
    enSlug: "transit",
    added: ADDED,
    checked: CHECKED,
    title: `Kauttakulku Australian kautta: ${F.twovHours} tunnin sääntö ja kauttakulkuviisumi`,
    description: `Myös kauttakulussa tarvitaan viisumi tai lupa. Milloin eVisitor riittää, ${F.twovHours} tunnin sääntö ilman viisumia ja ${F.transitVisaHours} tunnin kauttakulkuviisumi.`,
    related: ["hyvaksytyt-passit", "nesteet-kasimatkatavaroissa", "lentoasemat-australia", "evisitor-vai-eta"],
    blocks: [
      {
        p: "Department of Home Affairs tekee selväksi, että kaikki muut kuin Australian kansalaiset tarvitsevat viisumin tai luvan Australiaan saapumiseen – myös lyhyissä pysähdyksissä ja kauttakulussa, vaikka lentoasemalta ei poistuttaisi. Lupa voi syntyä kolmella tavalla.",
      },
      { h2: "1. Sinulla on jo eVisitor (tai olet siihen oikeutettu)" },
      {
        p: "Home Affairs mainitsee eVisitorin, ETA:n, vierailijaviisumin ja APEC Business Travel Cardin viisumeina, jotka sallivat kauttakulun Australian kautta; ne mahdollistavat myös pidemmän oleskelun. Jos matkaasi sisältyy välilasku Australiassa, eVisitor kattaa sen.",
      },
      { h2: "2. Kauttakulku ilman viisumia (TWOV)" },
      {
        p: "Ilman viisumia voit vaihtaa konetta vain, jos kaikki seuraavat ehdot täyttyvät:",
      },
      {
        ul: [
          "Saavut Australiaan lentoteitse",
          `Sinulla on vahvistettu lippu, jolla poistut Australiasta lentoteitse kolmanteen maahan ${F.twovHours} tunnin kuluessa saapumisesta`,
          "Sinulla on voimassa oleva matkustusasiakirja määränpääsi maahan saapumista varten",
          "Sinun ei tarvitse mistään syystä kulkea passintarkastuksen läpi tai poistua kauttakulkualueelta ennen jatkolentoa",
          "Sinulla on sellaisen maan passi, joka on TWOV-luettelossa",
        ],
      },
      {
        p: "Kahden virallisen luettelon vertailumme mukaan jokainen eVisitor-luettelon maa on myös TWOV-luettelossa, joka kattaa lisäksi muita maita. Home Affairs huomauttaa, että nämä tiedot eivät koske kansalaisuudettomia henkilöitä eivätkä pakolaisia.",
      },
      { h2: "Jos joudut kulkemaan passintarkastuksen läpi" },
      {
        p: "Yleisinä syinä passintarkastuksen läpi kulkemiseen Home Affairs mainitsee matkatavaroiden noutamisen ja uudelleen lähettämisen sekä jatkolennon toiselta terminaalilta – ja niihin tarvitaan viisumi. Jos et ole varma, täytätkö TWOV:n ehdot, Home Affairs neuvoo hakemaan viisumin varmuuden vuoksi.",
      },
      { h2: "3. Kauttakulkuviisumi (subclass 771)" },
      {
        ul: [
          `Kauttakulkuun Australian kautta enintään ${F.transitVisaHours} tunnin ajaksi`,
          "Maksuton",
          "Jokaiselle matkustajalle tarvitaan oma hakemus, myös vauvoille, jotka on merkitty vanhemman passiin",
          "Sinun on oltava Australian ulkopuolella hakemusta tehtäessä ja siitä päätettäessä",
        ],
      },
      {
        note: "Home Affairs varoittaa: jos sinulla on jo viisumi Australiaan, kauttakulkuviisumin myöntäminen todennäköisesti päättää toisen viisumisi. eVisitor sallii jo kauttakulun.",
      },
      { source: { label: "Department of Home Affairs — Transit visa (subclass 771)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/transit-771" } },
      { source: { label: "Department of Home Affairs — Travellers eligible to transit without a visa", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/transit-771/travellers-eligible-to-transit-without-visa" } },
      { source: { label: "Department of Home Affairs — Transit facilities at Australian airports", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/transit-771/transit-facilities-at-australian-airports" } },
    ],
    faq: [
      {
        q: "Välilaskuni Sydneyssä kahden lennon välillä kestää 10 tuntia. Voinko vaihtaa konetta ilman viisumia?",
        a: `Et TWOV:n kautta, koska siihen tarvitaan vahvistettu jatkolento ${F.twovHours} tunnin kuluessa saapumisesta. Tarvitset viisumin – Suomen passilla eVisitorin tai kauttakulkuviisumin (subclass 771).`,
      },
      {
        q: "Onko jokaisella lentoasemalla kauttakulkualue?",
        a: "Home Affairs julkaisee sivun Australian lentoasemien kauttakulkupalveluista. Tarkista se ja kysy lentoyhtiöltäsi käyttämästäsi lentoasemasta.",
      },
    ],
  },
  {
    slug: "evisitor-sovellus",
    enSlug: "australian-eta-app",
    added: ADDED,
    checked: CHECKED,
    title: "Onko eVisitorille sovellusta? Ei – Australian ETA App on vain ETA:ta varten",
    description: `eVisitor haetaan verkossa ImmiAccountissa. Australian ETA App on tarkoitettu vain ETA:lle (subclass 601), ja sen palvelumaksu on ${F.etaFee}.`,
    related: ["evisitor-vai-eta", "evisitor-hakemus-vaihe-vaiheelta", "virallinen-evisitor-sivu", "hyvaksytyt-passit"],
    blocks: [
      {
        p: "eVisitorille ei ole sovellusta. Home Affairsin eVisitor-ohjeen mukaan haku tehdään verkossa ImmiAccountin kautta, ja siellä tarkistetaan myös hakemuksen tila. Sovelluskaupoista löytyvä valtion sovellus – Australian ETA App – on tarkoitettu toiselle viisumille: Electronic Travel Authority (subclass 601).",
      },
      { h2: "Kenen on käytettävä Australian ETA Appia" },
      {
        p: `Home Affairsin mukaan ETA:han oikeutetun passin haltijoiden on haettava ETA:ta Australian ETA Appin kautta. ETA:sta ei peritä viisumihakemusmaksua, mutta sovelluksen käytöstä peritään ${F.etaFee} palvelumaksu, jota ei palauteta. Jos sovellusta ei voi käyttää, Home Affairsin mukaan ImmiAccountin kautta voi hakea muuta sopivaa viisumia; eurooppalaisten passien haltijat voivat olla oikeutettuja eVisitoriin, josta ei peritä hakemusmaksua.`,
      },
      { h2: "Sovelluksesta" },
      {
        ul: [
          "Julkaisija: Department of Home Affairs (merkitty App Storessa tarjoajaksi)",
          "Lataus Apple App Storesta ja Google Playsta on maksuton; App Store edellyttää iOS 17.6:ta tai uudempaa",
          "Tarvitset älypuhelimen, jossa on kamera, päälle kytketty NFC ja päälle kytketyt sijaintipalvelut, voimassa olevan sähköpostiosoitteen ja maksuvälineen palvelumaksua varten",
        ],
      },
      { h2: "Mitä sovelluksessa tehdään" },
      {
        ul: [
          "Passin skannaus, joka täyttää automaattisesti nimen, syntymäajan, passinumeron ja muut tiedot",
          "Live-kuva itsestäsi samalla puhelimella; kuva otetaan automaattisesti, kun ruudun soikio muuttuu vihreäksi",
          "Kysymyksiin vastaaminen, palvelumaksun maksaminen ja lähettäminen",
          "Samalla laitteella hakevat perheet voivat lähettää ja maksaa yhdessä",
          "Joku voi auttaa sinua hakemuksessa, mutta hänen on oltava paikalla henkilökohtaisesti",
          "Sovelluksen ”Visa check” -toiminto näyttää hakemuksesi tilan",
        ],
      },
      { source: ETA_SRC },
      { source: EVISITOR_SRC },
      { source: { label: "Department of Home Affairs — ETA and AIA video guides", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/eta-and-aia-video-guides" } },
      { source: { label: "App Store — AustralianETA", url: "https://apps.apple.com/au/app/australianeta/id1527982364" } },
      { source: { label: "Google Play — AustralianETA", url: "https://play.google.com/store/apps/details?id=au.gov.homeaffairs.eta" } },
      {
        note: `Suomen passi on eVisitor-luettelossa, joten et tarvitse sovellusta. Hae ImmiAccountissa – siellä eVisitor maksaa ${F.fee}.`,
      },
    ],
  },
  {
    slug: "virallinen-evisitor-sivu",
    enSlug: "official-site",
    added: ADDED,
    checked: CHECKED,
    title: "Virallinen eVisitor-sivu on ImmiAccount: näin tunnistat sen ja vältät huijaukset",
    description:
      "Home Affairs kutsuu ImmiAccountia ainoaksi viralliseksi verkkosivustoksi Australian viisumihakemuksille. Viralliset osoitteet ja viranomaisen huijausvaroitukset.",
    related: ["evisitor-hakemus-vaihe-vaiheelta", "evisitor-hinta", "evisitor-tilan-tarkistus", "evisitor-yleiset-virheet"],
    blocks: [
      {
        p: "Department of Home Affairs kutsuu ImmiAccountia maahanmuuttoportaalikseen ja ”the only official website to use when applying for an Australian visa” – ainoaksi viralliseksi verkkosivustoksi Australian viisumin hakemiseen. eVisitorin hakulomake on ImmiAccountissa.",
      },
      { h2: "Viralliset osoitteet" },
      {
        ul: [
          "Tietoa eVisitorista: immi.homeaffairs.gov.au",
          "Kirjautuminen ImmiAccountiin ja hakemukset: online.immi.gov.au",
          "Australian ETA App (vain ETA:ta varten): julkaisijana Department of Home Affairs",
        ],
      },
      { h2: "Mitä virallinen reitti maksaa" },
      {
        p: "Home Affairs kirjoittaa: ”The eVisitor is free.” Virallisella sivulla ei peritä hakemusmaksua.",
      },
      { h2: "Home Affairsin huijausvaroitukset" },
      {
        ul: [
          "Sähköposti, joka väittää olevansa Department of Home Affairsilta mutta jonka osoite ei pääty .gov.au, on huijaus",
          "Jos joku vaatii lisämaksua viisumisi myöntämisestä (joskus nimellä ”CIS charge”), katkaise yhteydenpito – Australian hallitus ei peri lisämaksuja viisumien myöntämisestä",
          "Joka ei anna sinun nähdä hakemustasi ImmiAccountissa, salaa sinulta jotain",
          "Viisumin myöntämiskirje, jota et löydä VEVO-palvelusta (Visa Entitlement Verification Online), on todennäköisesti väärennös",
          "Home Affairsin työntekijät kertovat puhelimessa aina nimensä eivätkä koskaan kysy luottokorttitietoja tai salasanoja",
          "Asioi vain Australian hallituksen virallisten tahojen kanssa: Home Affairsin verkkosivusto, Australian Biometric Collection Centres tai Australian suurlähetystö, korkea edustusto tai konsulaatti maassasi",
        ],
      },
      { h2: "Jos joku muu hakee puolestasi" },
      {
        p: "ImmiAccountin voi luoda hakija itse, perheenjäsen hänen puolestaan tai ystävä, joka auttaa hakemuksessa. Home Affairs huomauttaa, että Australiassa on kiellettyä auttaa maksua vastaan maahanmuuttoasioissa, ellei ole rekisteröity Migration Agent tai Australiassa toimiluvan saanut asianajaja – ja että vastuu viisumin ehtojen tarkistamisesta säilyy sinulla, vaikka joku muu jättäisi hakemuksen.",
      },
      { source: { label: "Department of Home Affairs — How to avoid being scammed", url: "https://immi.homeaffairs.gov.au/help-support/visa-scams/what-you-need-to-know" } },
      { source: { label: "Department of Home Affairs — Visa scams", url: "https://immi.homeaffairs.gov.au/help-support/visa-scams" } },
      { source: { label: "Department of Home Affairs — Applying online in ImmiAccount", url: "https://immi.homeaffairs.gov.au/help-support/applying-online-or-on-paper/online" } },
      { source: { label: "Department of Home Affairs — Who can help with your application", url: "https://immi.homeaffairs.gov.au/help-support/who-can-help-with-your-application/overview" } },
      { source: EVISITOR_SRC },
      {
        note: "Tämä sivusto on riippumaton opas eikä viranomaisen sivusto. Emme ota vastaan hakemuksia emmekä maksuja.",
      },
    ],
  },
  {
    slug: "matkaluvat-vertailussa",
    enSlug: "travel-authorisations-compared",
    added: ADDED,
    title: "Minkä matkaluvan tarvitset? NZeTA, eVisitor, K-ETA, ESTA ja muut vertailussa",
    description:
      "Samankaltaiset nimet, täysin erilaiset säännöt. Mikä järjestelmä koskee mitäkin kohdetta, mitä se maksaa ja mitä virheitä sekaannuksista syntyy.",
    related: ["evisitor-vai-eta", "hyvaksytyt-passit", "evisitor-hinta"],
    blocks: [
      {
        p: "Sähköiset matkaluvat näyttävät ulkoapäin keskenään vaihdettavilta. Sitä ne eivät ole. Jokaisella maalla on oma järjestelmänsä, oma luettelonsa oikeutetuista, oma hintansa ja oma käsityksensä siitä, mikä asiakirja ylipäätään on – osa on viisumeita, osa nimenomaisesti ei.",
      },
      {
        p: "Tällä sivulla näytetään, mikä on mitäkin. Australiaan se on eVisitor, ja se on maksuton.",
      },
      {
        note: "Yksi sääntö pätee kaikkialla: hakemus tehdään viranomaisen omalla verkkosivustolla, eikä mikään välittäjä voi nopeuttaa päätöstä. Sivustot, jotka perivät moninkertaisen hinnan virallisiin maksuihin verrattuna, täyttävät puolestasi saman lomakkeen.",
      },
      { h2: "Australia – eVisitor tai ETA" },
      {
        p: `eVisitor (subclass 651) on viisumi ja maksuton. Matkustajat, joiden passi ei ole eVisitor-luettelossa, käyttävät sen sijaan ETA:ta (subclass 601), joka maksaa ${F.etaFee} ja haetaan virallisessa sovelluksessa. Molemmat sallivat enintään ${F.stayMonths} kuukauden oleskelut ja ovat voimassa ${F.validMonths} kuukautta.`,
      },
      { h2: "Uusi-Seelanti – NZeTA" },
      {
        p: "Ennen matkaa haettava matkalupa viisumivapaiden maiden passeille, ei viisumi. Kustannus koostuu kahdesta osasta: hakemusmaksusta ja erillisestä luonnonsuojelu- ja matkailumaksusta – siksi ilmoitetut kokonaissummat vaihtelevat lähteestä riippuen.",
      },
      { h2: "Etelä-Korea – K-ETA" },
      {
        p: "Monet kansalaisuudet on tällä hetkellä väliaikaisesti vapautettu K-ETA:sta. Ensimmäinen kysymys on siksi, tarvitsetko sitä lainkaan – ja vasta sen jälkeen, miten sitä haetaan.",
      },
      { h2: "Yhdistynyt kuningaskunta – ETA" },
      {
        p: "Koskee enintään 6 kuukauden vierailuja Yhdistyneeseen kuningaskuntaan, Jerseylle, Guernseylle ja Mansaarelle. GOV.UK ilmoittaa hinnaksi £20. Haku tehdään virallisen palvelun kautta.",
      },
      { source: { label: "GOV.UK — Apply for an electronic travel authorisation (ETA)", url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta" } },
      { h2: "Yhdysvallat – ESTA, ja Kanada – eTA" },
      {
        p: "Molemmilla mailla on vastaavat järjestelmät viisumivapaille matkustajille. Niiden maksuja emme mainitse tässä, koska emme pystyneet tätä sivua kirjoittaessamme vahvistamaan voimassa olevia summia virallisista lähteistä – ja vanhentunut hinta on huonompi kuin ei hintaa lainkaan. Tarkista suoraan viralliset sivut, ja vain ne.",
      },
      {
        ul: [
          "Yhdysvallat: esta.cbp.dhs.gov",
          "Kanada: canada.ca (Immigration, Refugees and Citizenship Canada)",
        ],
      },
      { h2: "Virheet, jotka oikeasti maksavat" },
      {
        ul: [
          "Oletus, että yksi lupa kattaa usean maan matkan. Jokainen kohde on tarkasteltava erikseen, myös välilasku, jonka aikana poistut lentoasemalta.",
          "Oletus, että kyse on viisumista. Osa on, osa ei – ja ero ratkaisee, mitä paikan päällä saa tehdä.",
          "Oletus, että ilmoitettu hinta on lopullinen. Useat järjestelmät perivät lisämaksun tai eri summan hakureitistä riippuen.",
          "Hakemus maksullisen välittäjän kautta siinä uskossa, että se on nopeampaa. Lomake ja päätös ovat samat.",
        ],
      },
      { h2: "Tarkista oma passisi, älä yhteenvetoa" },
      {
        p: "Oikeutettujen luettelot muuttuvat, ja kahden passin haltija saa usein kaksi eri vastausta. Jokainen mainituista järjestelmistä tarjoaa virallisen tarkistuksen. Käytä sitä sen passin osalta, jolla todella matkustat.",
      },
    ],
  },
];
