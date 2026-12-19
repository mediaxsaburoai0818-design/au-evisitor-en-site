import { FACTS as F, type LangContent } from "./_schema";
const DECISION = "muutamasta minuutista muutamaan päivään"; // = F.decisionTypical（表示用・フィンランド語の出格→入格）

/**
 * フィンランド語（/fi/）。読者＝フィンランドのパスポート保持者。
 *
 * ⚠️ 数値は F（data/facts.ts）から入れる。文中に直接書かない。
 * ⚠️ フィンランドはeVisitorの対象36か国に含まれる（2026-12-19 immi.homeaffairs.gov.au の evisitor-651 で確認）
 *    ＝「あなたは対象です・無料です」と言い切れる。ドイツ語版（de.ts）と同じく、
 *    「対象であることを前提に、無料であることと申請の流れ」を主役にしている。
 * ⚠️ フィンランドはETA（subclass 601）の対象国にも含まれる（electronic-travel-authority-601 で確認）＝ドイツと同じ状況。
 *    ただし有料（F.etaFee）なので、ドイツ語版と同じく無料のeVisitorを案内する。
 * ⚠️ フィンランドはEU加盟国。プライバシーポリシーはGDPRで書いてよい。
 * ⚠️ 名前の綴り：ドイツ語版の MUELLER 例は使わない。ä/ö の機械読取部分での表記例は一次情報で未確認のため、
 *    「機械読取部分の綴りをそのまま写す」とだけ書く（具体例を作らない）。
 * ⚠️ 呼びかけは sinä／受動態の中立的な文体。役所の手続きの説明なので砕けすぎない。
 */
export const fi: LangContent = {
  code: "fi",
  htmlLang: "fi",
  label: "Suomi",
  audience: "Suomi",
  meta: {
    title: `eVisitor (subclass 651) suomalaisille: maksuton viisumi Australiaan`,
    description: `Suomalaiset tarvitsevat Australiaan eVisitor-viisumin (subclass 651): maksuton, voimassa ${F.validMonths} kuukautta, enintään ${F.stayMonths} kuukautta maahantuloa kohden. Hae vain virallisesti.`,
  },
  header: {
    site: "eVisitor-opas",
    tagline: "Australia · eVisitor-viisumi (subclass 651)",
    official: "Virallinen sivu",
  },
  hero: {
    eyebrow: "Australia · eVisitor · subclass 651",
    h1Before: "Suomalaisille eVisitor-viisumi on ",
    h1Highlight: "maksuton",
    h1After: "",
    lead: `Suomi on yksi niistä ${F.eligibleCountries} maasta, joiden kansalaisille Australia myöntää eVisitor-viisumin. Viranomainen ei peri siitä maksua: ${F.fee}. Viisumi on voimassa ${F.validMonths} kuukautta, ja kukin oleskelu voi kestää enintään ${F.stayMonths} kuukautta maahantuloa kohden.`,
    ctaPrimary: "Hae virallisella sivulla",
    ctaSecondary: "Mitä se oikeasti maksaa?",
    disclaimer: "Riippumaton opas · ei yhteydessä Australian hallitukseen · Tarkistettu",
    imageAlt: "Aurinkoinen Australian rannikko, turkoosi meri ja kultainen hiekkaranta",
  },
  stats: [
    { v: F.fee, l: "Maksu", s: "Ei hakemusmaksua" },
    { v: `${F.validMonths} kk`, l: "Voimassaolo", s: "Rajaton määrä maahantuloja" },
    { v: `${F.stayMonths} kk`, l: "Oleskelu maahantuloa kohden", s: "Loma tai liikematka" },
    { v: F.eligibleCountries.toString(), l: "Oikeutetut maat", s: "Suomi on mukana" },
  ],
  whatIs: {
    h2: "Mikä eVisitor-viisumi on?",
    p1: "eVisitor (subclass 651) on täysimittainen Australian turistiviisumi, joka myönnetään sähköisesti. Se liitetään passiisi – passiin ei tule tarraa eikä leimaa. Viisumi kattaa matkailun ja liikematkoihin liittyvät vierailut.",
    p2: `Viisumi on voimassa ${F.validMonths} kuukautta myöntämisestä, se sallii rajattoman määrän maahantuloja, ja kukin oleskelu voi kestää enintään ${F.stayMonths} kuukautta. Sinun on oltava Australian ulkopuolella sekä hakemusta jättäessäsi että viisumia myönnettäessä.`,
  },
  features: [
    {
      h: "Viisumi, ei matkustuslupa",
      p: "Toisin kuin esimerkiksi Uuden-Seelannin NZeTA, eVisitor on oikea viisumi. Se myönnetään sähköisesti ja tarkistetaan automaattisesti lähtöselvityksessä.",
    },
    {
      h: "Suomi on oikeutettu",
      p: `Kaikki EU-maat sekä Yhdistynyt kuningaskunta (vain British Citizen -passit), Islanti, Norja ja Sveitsi kuuluvat ${F.eligibleCountries} oikeutetun maan joukkoon. Jos sinulla ei ole mitään näistä passeista, tarvitset sen sijaan ETA:n.`,
    },
    {
      h: "Maksuton – vain virallisella sivulla",
      p: `Viranomainen ei peri maksua. Jos näet verkossa eVisitorille hinnan, maksat lomakkeen täyttämisestä, et viisumista. Vertailun vuoksi: muiden passien haltijoiden käyttämä ETA maksaa ${F.etaFee}.`,
    },
  ],
  eligibility: {
    h2: "Mikä viisumi koskee mitäkin passia?",
    lead: "”Maksuton” koskee vain eVisitoria, ja eVisitor koskee vain eurooppalaisia passeja. Juuri tässä syntyy useimmat väärinkäsitykset.",
    th: ["Passisi", "Viisumi", "Hinta", "Hakutapa"],
    rows: [
      [
        `EU, Yhdistynyt kuningaskunta (vain British Citizen), Islanti, Norja, Sveitsi ja muut Euroopan maat (yhteensä ${F.eligibleCountries}) – myös Suomi`,
        "eVisitor (subclass 651)",
        F.fee,
        "Department of Home Affairsin verkkosivusto (ImmiAccount)",
      ],
      [
        "Japani, Yhdysvallat, Kanada, Singapore, Malesia, Etelä-Korea ja muut",
        "ETA (subclass 601)",
        F.etaFee,
        "Vain virallisen sovelluksen kautta",
      ],
      ["Ei oikeutta kumpaankaan", "Turistiviisumi (subclass 600)", "maksullinen", "Department of Home Affairsin verkkosivusto"],
    ],
    note: `ETA:a ei voi hakea verkkosivustolla, vaan ainoastaan virallisella sovelluksella, joka lukee passin sirun. eVisitorissa asia on päinvastoin: ei sovellusta, vain verkkosivusto. Tarkistettu 17.8.2026.`,
  },
  steps: {
    h2: "Näin haet eVisitoria",
    items: [
      {
        h: "Tarkista passisi",
        p: "Suomalaisen passisi on oltava voimassa hakemusta jättäessäsi, ja sen olisi hyvä kattaa koko suunniteltu matka. Viisumi liitetään juuri tähän passiin.",
      },
      {
        h: "Hae Australian ulkopuolelta",
        p: "Hakemus tehdään Department of Home Affairsin verkkosivustolla ImmiAccount-tilin kautta. Sinun on oltava Australian ulkopuolella sekä hakiessasi että viisumia myönnettäessä.",
      },
      {
        h: "Vastaa terveyttä ja rikostaustaa koskeviin kysymyksiin",
        p: "Ilmoitat terveydentilasi ja mahdollisen rikostaustasi. Yksinkertaiset hakemukset ratkaistaan automaattisesti; tarkistusta vaativat tiedot ovat yleisin syy viivästyksiin.",
      },
      {
        h: "Odota vahvistussähköpostia",
        p: `Monet hakemukset ratkaistaan ajassa, joka vaihtelee ${DECISION}, mutta sitä ei taata. Hae viisumia ennen kuin teet varauksia, joita ei voi perua, ja säilytä vahvistus matka-asiakirjojesi kanssa.`,
      },
    ],
    cta: "Aloita virallisella eVisitor-sivulla",
  },
  rules: {
    h2: "Mikä on sallittua – ja mikä ei",
    allowedH: "Sallittua",
    allowed: [
      "Loma sekä perheen ja ystävien tapaaminen",
      "Liikematkoihin liittyvä toiminta: tapaamiset, neuvottelut, konferenssit",
      `Opiskelu tai koulutus enintään ${F.studyMonths} kuukauden ajan`,
      "Rajaton määrä maasta poistumisia ja paluita voimassaoloaikana",
    ],
    deniedH: "Ei sallittua",
    denied: [
      "Työskentely australialaiselle työnantajalle",
      `Yli ${F.stayMonths} kuukauden oleskelu yhdellä maahantulolla`,
      "Hakeminen Australiassa oleskellessa",
      "Tavaroiden tai palvelujen myynti yleisölle",
    ],
  },
  border: {
    h2: "Maahantulossa",
    p: "Ota mukaan sama passi, jolla hait viisumia – viisumi on liitetty siihen sähköisesti, eikä mitään tarvitse tulostaa. Suurilla lentoasemilla oikeutetut matkustajat voivat käyttää automaattisia SmartGate-portteja. Maahantulosta päättää paikan päällä Australian Border Force. Australia valvoo tiukasti elintarvikkeita sekä kasvi- ja eläinperäisiä tuotteita koskevia bioturvallisuussääntöjä: jos olet epävarma, ilmoita kaikki.",
  },
  faq: {
    h2: "Usein kysyttyä",
    items: [
      {
        q: "Onko eVisitor todella maksuton?",
        a: `Kyllä. Department of Home Affairs ei peri eVisitorista (subclass 651) viisumimaksua eikä palvelumaksua. Kaupalliset sivustot, jotka ilmoittavat hinnan, laskuttavat lomakkeen täyttämisestä – se ei ole tarpeen.`,
      },
      {
        q: "Kuinka kauan saan oleskella Australiassa?",
        a: `Enintään ${F.stayMonths} kuukautta maahantuloa kohden. Itse viisumi on voimassa ${F.validMonths} kuukautta myöntämisestä ja sallii sinä aikana rajattoman määrän maahantuloja – voit siis tulla maahan useita kertoja, kunhan kukin oleskelu pysyy ${F.stayMonths} kuukauden rajassa.`,
      },
      {
        q: "Saanko tehdä töitä eVisitorilla?",
        a: `Et. Työskentely australialaiselle työnantajalle ei ole sallittua. Liikematkoihin liittyvä toiminta, kuten tapaamiset, neuvottelut ja konferenssit, on sallittua, ja voit opiskella tai osallistua koulutukseen enintään ${F.studyMonths} kuukauden ajan. Palkkatyö on kielletty.`,
      },
      {
        q: "Voinko hakea, jos olen jo Australiassa?",
        a: "Et. Sinun on oltava Australian ulkopuolella sekä hakiessasi että viisumia myönnettäessä. Jos olet jo maassa ja haluat jäädä pidempään, tarvitset toisen viisumin.",
      },
      {
        q: "Takaako eVisitor pääsyn maahan?",
        a: "Ei. Se oikeuttaa matkustamaan Australiaan. Itse maahantulosta päättää Australian Border Force saapumisen yhteydessä.",
      },
      {
        q: "Tarvitsevatko lapset oman eVisitorin?",
        a: "Kyllä. Jokainen matkustaja tarvitsee oman viisumin, myös vauvat, sekä oman oikeutetun passin.",
      },
      {
        q: "Entä jos matkustan toisella passilla?",
        a: "Viisumi on sidottu passiin, jolla hait sitä. Jos matkustat toisella passilla, sinun on haettava uudelleen. Pidä siksi aina mukana sama passi, jonka ilmoitit hakemuksessa.",
      },
    ],
  },
  cta: {
    h2: "Hae eVisitoria",
    p: "Hakemus on maksuton, ja se tehdään Department of Home Affairsin verkkosivustolla. Olemme riippumaton opas emmekä voi jättää hakemusta puolestasi.",
    button: "Viralliselle eVisitor-sivulle",
  },
  footer: {
    disclaimer:
      "Tämä on riippumaton opas. Se ei ole yhteydessä Australian hallitukseen eikä Department of Home Affairsiin, emmekä jätä hakemuksia. eVisitor on maksuton – hae sitä aina virallisella verkkosivustolla.",
  },
  ui: {
    updated: "Tarkistettu",
    backToTop: "Alkuun",
    languages: "Kieli",
    articles: "Lisää aiheita",
    readMore: "Lue lisää",
    updatedLabel: "17.8.2026",
  },
  pages: [
    {
      slug: "mika-on-evisitor",
      title: "Mikä on eVisitor-viisumi (subclass 651)?",
      description:
        "eVisitor on oikea viisumi, ei matkustuslupa. Kuka sen saa, mitä sillä saa tehdä ja missä rajat kulkevat.",
      added: "2026-12-19",
      blocks: [
        { h2: "Viisumi, ei ESTA:n vastine" },
        {
          p: "eVisitor (subclass 651) on täysimittainen Australian turistiviisumi, joka myönnetään sähköisesti ja liitetään passiisi. Tarraa tai leimaa ei ole. Vertaus Yhdysvaltojen ESTA:an tai Uuden-Seelannin NZeTA:an johtaa harhaan: ne ovat maahantulolupia, eVisitor taas on viisumi.",
        },
        {
          p: `Suomi on yksi niistä ${F.eligibleCountries} maasta, joille tämä viisumi on tarkoitettu. Jos sinulla on jokin näistä passeista, haet eVisitoria – ja maksat siitä ${F.fee}.`,
        },
        { h2: "Mikä on sallittua" },
        {
          ul: [
            "Matkailu sekä perheen ja ystävien tapaaminen",
            "Liikematkoihin liittyvä toiminta: neuvottelut, messut, konferenssit",
            `Opiskelu tai koulutus enintään ${F.studyMonths} kuukauden ajan`,
            "Rajaton määrä maahantuloja voimassaoloaikana",
          ],
        },
        { h2: "Mikä ei ole sallittua" },
        {
          ul: [
            "Työskentely australialaiselle työnantajalle",
            "Tavaroiden tai palvelujen myynti yleisölle",
            "Sairaanhoito matkan tarkoituksena",
            `Yli ${F.stayMonths} kuukauden oleskelu maahantuloa kohden`,
          ],
        },
        {
          note: "Jos haluat tehdä töitä, tarvitset toisen viisumin. eVisitoria ei voi jälkikäteen muuttaa sellaiseksi.",
        },
        { h2: "Edellytys: olet Australian ulkopuolella" },
        {
          p: "Sinun on oltava Australian ulkopuolella sekä hakemusta jättäessäsi että viisumia myönnettäessä. eVisitoria ei voi hakea eikä jatkaa Australiasta käsin.",
        },
      ],
    },
    {
      slug: "evisitor-hinta",
      title: "Mitä eVisitor oikeasti maksaa?",
      description:
        "Viranomainen ei peri maksua. Miksi hintoja silti näkyy kaikkialla ja mistä tunnistat virallisen sivun.",
      added: "2026-12-19",
      blocks: [
        { h2: "Vastaus: ei mitään" },
        {
          p: `Department of Home Affairs ei peri eVisitorista maksua: ${F.fee}. Palvelumaksua tai käsittelymaksua ei myöskään ole. Hakemukseen ei tarvita luottokorttia.`,
        },
        { h2: "Miksi hintoja sitten näkyy kaikkialla?" },
        {
          p: "Jos näet verkossa eVisitorille hinnan, kyse on välittäjän palkkiosta lomakkeen täyttämisestä. Viisumi ei sen ansiosta myönny nopeammin eikä varmemmin. Tällaiset sivustot eivät ole kiellettyjä, mutta maksat jostakin, minkä voit hoitaa itse muutamassa minuutissa.",
        },
        { h2: "Sekaantumisen vaara: ETA maksaa" },
        {
          p: `Jos sinulla ei ole mitään ${F.eligibleCountries} oikeutetusta passista, tarvitset eVisitorin sijaan ETA:n (subclass 601). Se maksaa ${F.etaFee}, ja sitä haetaan ainoastaan sovelluksella. Verkossa näkyvät hinnat koskevat usein ETA:a – eivät sinun viisumiasi.`,
        },
        {
          note: "Muistisääntö: suomalainen passi → eVisitor → maksuton. Jos joku mainitsee hinnan, hän tarkoittaa joko palvelua tai toista viisumia.",
        },
        { h2: "Mistä tunnistat virallisen sivun" },
        {
          ul: [
            "Osoite päättyy immi.homeaffairs.gov.au",
            "Maksua ei pyydetä",
            "Mainoksia tai lisämaksullista pikakäsittelyä ei ole",
          ],
        },
      ],
    },
    {
      slug: "evisitor-asiakirjat",
      title: "Mitä asiakirjoja hakemukseen tarvitaan?",
      description:
        "eVisitoriin ei tarvita valokuvaa eikä maksutietoja. Mitä todella kysytään ja mitkä tiedot johtavat lisäselvityksiin.",
      added: "2026-12-19",
      blocks: [
        { h2: "Ei valokuvaa, ei maksutietoja" },
        {
          p: "Tämä on selvin ero muihin matkustuslupiin: eVisitoria varten ei tarvitse ladata passikuvaa eikä antaa luottokorttitietoja. Kumpaakaan ei tarvita, koska viisumi on maksuton ja se myönnetään pelkkien tietojen perusteella.",
        },
        { h2: "Mitä kannattaa pitää valmiina" },
        {
          ul: [
            "Passi: numero, myöntämis- ja voimassaolon päättymispäivä, myöntänyt valtio",
            "Henkilötiedot täsmälleen niin kuin ne on kirjoitettu passiin",
            "Sähköpostiosoite, jota pystyt lukemaan matkalla",
            "Tiedot oleskelun tarkoituksesta ja matkan likimääräisestä ajankohdasta",
          ],
        },
        { h2: "Kohdat, joissa tulee ongelmia" },
        {
          p: "Lisäksi kysytään terveydestä ja rikostaustasta. Jos ilmoitat tässä jotakin – esimerkiksi aiemman tuberkuloosin tai tuomion – hakemusta ei automaattisesti hylätä, mutta viranomainen voi pyytää selvityksiä. Silloin käsittely kestää tavallista muutamaa minuuttia pidempään.",
        },
        {
          note: "Virheelliset tiedot ovat suurempi riski kuin itse asia. Avoimesti kerrottu tausta johtaa harvemmin hylkäykseen kuin salattu.",
        },
        { h2: "Kirjoita nimi täsmälleen" },
        {
          p: "Ääkköset ja kaksiosaiset nimet ovat yleisin virheiden lähde. Kopioi kirjoitusasu täsmälleen passisi koneluettavasta osasta, sillä kirjaimet voivat olla siinä kirjoitettu eri tavalla kuin passin henkilötietosivulla. Jos nimi poikkeaa, viisumia ei välttämättä löydetä lähtöselvityksessä.",
        },
      ],
    },
    {
      slug: "evisitor-kasittelyaika",
      title: "Kuinka kauan käsittely kestää?",
      description:
        "Yleensä minuutteja, joskus päiviä. Mikä hidastaa käsittelyä ja miksi maksullista pikakäsittelyä ei ole.",
      added: "2026-12-19",
      blocks: [
        { h2: "Yleensä hyvin nopeasti" },
        {
          p: `Useimmat hakemukset tarkistetaan automaattisesti ja ratkaistaan muutamassa minuutissa. Viranomaisen mukaan tyypillinen käsittelyaika vaihtelee ${DECISION}. Se ei ole takuu – se on kokemusperäinen arvio.`,
        },
        { h2: "Mikä pidentää käsittelyä" },
        {
          ul: [
            "Terveyttä tai rikostaustaa koskevat tiedot, jotka johtavat manuaaliseen tarkistukseen",
            "Erot hakemuksen ja passin tietojen välillä",
            "Pian vanheneva passi",
            "Aiemmat Australian viisumihylkäykset",
          ],
        },
        { h2: "Maksullista pikakäsittelyä ei ole" },
        {
          p: "Kukaan palveluntarjoaja ei voi nopeuttaa viisumin myöntämistä. Joka myy lisämaksullista pikakäsittelyä, myy jotakin, mitä viranomainen ei tarjoa. Käsittelyjärjestystä ei voi ostaa.",
        },
        {
          note: `Varaa silti pelivaraa: hae viisumia heti kun matkan ajankohta on selvillä, älä vasta lähtöpäivänä. Viisumi on voimassa ${F.validMonths} kuukautta – aikainen hakemus ei maksa sinulle mitään.`,
        },
      ],
    },
    {
      slug: "evisitor-tilan-tarkistus",
      title: "Tilan tarkistus: onko viisumini myönnetty?",
      description:
        "Näin tarkistat eVisitorisi tilan, jos sähköpostia ei tule – ja missä passinumeroa ei pidä koskaan syöttää.",
      added: "2026-12-19",
      blocks: [
        { h2: "Vahvistus tulee sähköpostilla" },
        {
          p: "Myöntämisen jälkeen saat vahvistuksen ilmoittamaasi osoitteeseen. Tulostettavaa asiakirjaa ei ole eikä sellaista vaadita: viisumi on liitetty sähköisesti passiisi ja se tarkistetaan automaattisesti lähtöselvityksessä.",
        },
        { h2: "Jos sähköpostia ei tule" },
        {
          ul: [
            "Tarkista roskaposti- ja mainoskansiot",
            "Tarkista, oliko hakemuksen osoitteessa kirjoitusvirhe",
            "Tarkista tila suoraan VEVO-palvelusta (Visa Entitlement Verification Online)",
          ],
        },
        { h2: "VEVO on virallinen tapa" },
        {
          p: "VEVO on Australian viranomaisen maksuton tietopalvelu. Siitä näet, onko passiisi tallennettu viisumi ja mikä se on. Myös lentoyhtiöt käyttävät tätä tietokantaa.",
        },
        {
          note: "Syötä passinumerosi vain sivuilla, joiden osoite päättyy homeaffairs.gov.au. Maksullista ”tilan tarkistusta” tarjoavia kolmansia osapuolia et tarvitse.",
        },
      ],
    },
    {
      slug: "evisitor-usein-kysytyt-kysymykset",
      title: "Usein kysyttyä eVisitorista",
      description:
        "Lyhyet vastaukset kysymyksiin, joita esitetään useimmin ennen Australian-matkaa.",
      added: "2026-12-19",
      blocks: [
        { h2: "Tarvitsenko suomalaisena ylipäätään viisumin?" },
        {
          p: "Kyllä. Australiaan ei pääse turistina ilman viisumia. Viisumi tarvitaan myös välilaskulla, jos poistut kauttakulkualueelta. Suomalaisille passeille on tarkoitettu eVisitor.",
        },
        { h2: "Pitääkö viisumi tulostaa?" },
        {
          p: "Ei. Se on liitetty sähköisesti passiin. Moni ottaa vahvistussähköpostin silti mukaan – siitä ei ole haittaa, mutta se ei ole välttämätöntä.",
        },
        { h2: "Minulla on uusi passi. Onko viisumi edelleen voimassa?" },
        {
          p: "Kyllä, kunhan liität uuden passin viisumiin. Se tehdään päivittämällä passitiedot ImmiAccountissa (Update details → Change of passport details). Department of Home Affairsin mukaan uusi passi liitetään olemassa olevaan eVisitoriisi 3 työpäivän kuluessa. Uutta eVisitor-hakemusta ei tarvita. Vain ETA:n (subclass 601) haltijoiden on haettava uudelleen uudella passilla.",
        },
        { h2: "Minulla on kaksi kansalaisuutta. Mikä passi pätee?" },
        {
          p: "Se passi, jolla tulet maahan. Hae viisumia juuri tälle passille ja matkusta myös sillä.",
        },
        { h2: "Voinko jatkaa viisumia paikan päällä?" },
        {
          p: `Et. eVisitoria ei voi Australiassa jatkaa eikä hakea uudelleen. Jos haluat jäädä yli ${F.stayMonths} kuukaudeksi, tarvitset toisen viisumin – ja asia on selvitettävä ajoissa.`,
        },
        { h2: "Onko matkavakuutus pakollinen?" },
        {
          p: "Ei viisumin kannalta. Australia ei vaadi todistusta. Koska sairaanhoito on matkailijoille kallista, vakuutusta suositellaan silti vahvasti.",
        },
      ],
    },
    {
      slug: "tietoa-sivustosta",
      title: "Tietoa sivustosta ja ylläpitäjästä",
      description:
        "Tiedot tämän Australian eVisitor-viisumia käsittelevän riippumattoman oppaan ylläpitäjästä sekä sisältöä ja vastuuta koskevat huomautukset.",
      added: "2026-12-19",
      blocks: [
        { h2: "Kuka sivustoa ylläpitää" },
        {
          p: "Tämä verkkosivusto on riippumaton, toimituksellinen opas Australian eVisitor-viisumiin (subclass 651). Sitä ei ylläpidä mikään viranomainen, eikä se ole yhteydessä Australian hallitukseen tai Department of Home Affairsiin.",
        },
        {
          p: "Ylläpitäjä: MediaX Co., Ltd. (Japani). Yhteydenotot osoitteeseen webmaster@mediax.biz.",
        },
        { h2: "Mitä emme tee" },
        {
          ul: [
            "Emme jätä viisumihakemuksia emmekä ota niitä vastaan.",
            "Emme peri maksuja tämän sivuston tiedoista.",
            "Emme anna oikeudellista neuvontaa emmekä maahanmuuttoneuvontaa.",
          ],
        },
        { h2: "Sisältö ja ajantasaisuus" },
        {
          p: "Kaikki tiedot perustuvat Department of Home Affairsin julkaisuihin ilmoitettuna tarkistuspäivänä. Maahanmuuttosäännöt muuttuvat; ratkaiseva on aina virallinen sivu. Jos löydät virheen, kirjoita meille – korjaamme sen.",
        },
        {
          note: "Matkaasi koskevia päätöksiä tehdessäsi tarkista tiedot aina sivustolta immi.homeaffairs.gov.au.",
        },
      ],
    },
    {
      slug: "tietosuoja",
      title: "Tietosuojaseloste",
      description:
        "Mitä tietoja tämä verkkosivusto kerää, miksi niitä kerätään ja mitkä oikeudet sinulla on EU:n yleisen tietosuoja-asetuksen (GDPR) mukaan.",
      added: "2026-12-19",
      blocks: [
        { h2: "Lyhyesti" },
        {
          p: "Tämä verkkosivusto on staattinen tietosivu. Emme vaadi rekisteröitymistä, emme myy tuotteita emmekä kysy passitietoja. Henkilötietoja käsitellään vain siinä laajuudessa kuin sivuston toiminta teknisesti edellyttää.",
        },
        { h2: "Palvelimen lokitiedot" },
        {
          p: "Sivusto toimitetaan Cloudflare Pagesin kautta. Sivua avattaessa palveluntarjoaja käsittelee teknisesti välttämättömiä tietoja, kuten IP-osoitteen, päivämäärän ja kellonajan, avatun osoitteen sekä selaimen ja käyttöjärjestelmän tiedot. Tietoja käytetään sivuston turvalliseen toimintaan ja hyökkäysten torjuntaan.",
        },
        { h2: "Evästeet ja analytiikka" },
        {
          p: "Emme käytä mainosevästeitä emmekä kolmansien osapuolten seurantaskriptejä. Jos kävijämittaus otetaan myöhemmin käyttöön, kerromme siitä tässä ennen kuin se aktivoidaan.",
        },
        { h2: "Ulkoiset linkit" },
        {
          p: "Linkitämme Australian viranomaisten virallisille sivuille. Linkitettyjen sivujen sisällöstä vastaavat niiden ylläpitäjät, ja niihin sovelletaan niiden omia tietosuojakäytäntöjä.",
        },
        { h2: "Oikeutesi" },
        {
          ul: [
            "Oikeus saada tieto sinua koskevista käsiteltävistä tiedoista",
            "Virheellisten tietojen oikaisu",
            "Tietojen poistaminen, jos säilytysvelvollisuutta ei ole",
            "Käsittelyn rajoittaminen ja vastustaminen",
            "Valituksen tekeminen tietosuojavalvontaviranomaiselle",
          ],
        },
        {
          p: "Tietosuojaa koskevat kysymykset voit lähettää osoitteeseen webmaster@mediax.biz.",
        },
      ],
    },
    {
      slug: "kayttoehdot",
      title: "Käyttöehdot",
      description:
        "Ehdot tämän Australian eVisitor-viisumia käsittelevän riippumattoman oppaan käytölle.",
      added: "2026-12-19",
      blocks: [
        { h2: "Sivuston tarkoitus" },
        {
          p: "Tämän verkkosivuston sisältö on tarkoitettu yleiseksi tiedoksi Australian eVisitor-viisumista. Se ei ole oikeudellista neuvontaa eikä maahanmuuttoneuvontaa, eikä se luo toimeksiantosuhdetta.",
        },
        { h2: "Emme käsittele hakemuksia" },
        {
          p: "Emme ole välittäjä emmekä viranomainen. Hakemukset jätetään ainoastaan Department of Home Affairsin virallisella verkkosivustolla. Emme vastaanota hakemuksia, maksuja emmekä passitietoja.",
        },
        { h2: "Vastuu" },
        {
          p: "Pyrimme huolellisesti tarkistettuihin ja ajantasaisiin tietoihin, mutta emme voi taata niiden täydellisyyttä ja oikeellisuutta. Vastaamme tietojen käytöstä aiheutuneista vahingoista vain tahallisuuden tai törkeän huolimattomuuden perusteella.",
        },
        { h2: "Tekijänoikeus" },
        {
          p: "Sivuston tekstit ja ulkoasu ovat tekijänoikeudella suojattuja. Kokonaisten sivujen kopioiminen ilman lupaa ei ole sallittua; lyhyet lainaukset lähdemaininnan ja linkin kanssa ovat tervetulleita.",
        },
        { h2: "Muutokset" },
        {
          p: "Voimme muuttaa näitä ehtoja, jos sivusto tai oikeudelliset vaatimukset muuttuvat. Voimassa on aina tällä sivulla julkaistu versio.",
        },
      ],
    },
  ],
  articles: [
    {
      slug: "evisitor-hakemus-vaihe-vaiheelta",
      title: "eVisitorin hakeminen: virallinen lomake vaihe vaiheelta",
      description:
        "ImmiAccountista vahvistussähköpostiin: mitä tietoja virallinen eVisitor-lomake kysyy ja mihin hakemukset tyypillisesti juuttuvat.",
      added: "2026-12-19",
      blocks: [
        {
          p: `eVisitor-hakemus (subclass 651) tehdään kokonaan verkossa Department of Home Affairsin verkkosivustolla. Se maksaa ${F.fee}. Tarvitset voimassa olevan passin, sähköpostiosoitteen ja noin viisitoista minuuttia aikaa.`,
        },
        { h2: "1. Luo ImmiAccount" },
        {
          p: "Kaikki hakemukset tehdään ImmiAccount-nimisen käyttäjätilin kautta. Luo tili sähköpostiosoitteella, jota käytät pysyvästi: päätös lähetetään juuri tähän osoitteeseen.",
        },
        { h2: "2. Henkilö- ja passitiedot" },
        {
          p: "Kirjoita nimi, passin numero sekä myöntämis- ja päättymispäivä täsmälleen niin kuin ne ovat passissa – ääkkösiä ja yhdysmerkkejä myöten. Poikkeamat ovat yleisin syy lisäkysymyksiin.",
        },
        {
          ul: [
            "Passin on oltava voimassa hakemusta jätettäessä.",
            "Viisumi sidotaan tähän yhteen passiin.",
            "Jos saat uuden passin, päivitä passitiedot ImmiAccountissa; uutta hakemusta ei tarvita.",
          ],
        },
        { h2: "3. Terveys ja rikostausta" },
        {
          p: "Vastaat kysymyksiin tuberkuloosista, Australiassa suunnitelluista hoidoista ja tuomioista. Vastaa totuudenmukaisesti: virheelliset tiedot johtavat hylkäykseen ja voivat vaikeuttaa tulevia hakemuksia.",
        },
        {
          note: "Yksinkertaiset hakemukset ratkaistaan usein automaattisesti. Heti kun jokin tieto vaatii tarkistusta, käsittely voi kestää huomattavasti pidempään – älä siis hae vasta juuri ennen lähtöä.",
        },
        { h2: "4. Lähetä ja odota päätöstä" },
        {
          p: `Lähettämisen jälkeen saat vahvistuksen ImmiAccountiin. Monet päätökset tehdään ajassa, joka vaihtelee ${DECISION}. Tallenna myöntämisilmoitus, vaikka sitä ei kysytä lähtöselvityksessä – se on helpoin todiste, jos kysymyksiä herää.`,
        },
        { h2: "Mihin hakemukset juuttuvat" },
        {
          ul: [
            "Hakeminen Australiasta käsin – se ei ole mahdollista.",
            "Kirjoitusvirheet passin numerossa.",
            "Kirjoitusvirhe sähköpostiosoitteessa, jolloin päätös ei koskaan saavu perille.",
            "Maksulliset lomakkeentäyttäjät, jotka perivät maksun, vaikka viisumi on maksuton.",
          ],
        },
      ],
    },
    {
      slug: "evisitor-vai-eta",
      title: "eVisitor vai ETA? Mikä viisumi koskee mitäkin passia",
      description: `Australialla on kaksi sähköistä turistiviisumia. eVisitor on maksuton ja koskee eurooppalaisia passeja, ETA maksaa ${F.etaFee} ja sitä haetaan vain sovelluksella.`,
      added: "2026-12-19",
      blocks: [
        {
          p: "Australia myöntää lyhyille matkoille kaksi sähköistä viisumia, jotka sekoitetaan helposti keskenään. Ero ei ole matkan tarkoituksessa vaan kansalaisuudessa.",
        },
        { h2: "eVisitor (subclass 651)" },
        {
          ul: [
            `${F.eligibleCountries} Euroopan maan passeille, Suomi mukaan lukien`,
            `Maksu: ${F.fee}`,
            `Voimassa ${F.validMonths} kuukautta, oleskelu enintään ${F.stayMonths} kuukautta maahantuloa kohden`,
            "Haetaan verkkosivustolla (ImmiAccount) – sovellusta ei ole",
          ],
        },
        { h2: "ETA (subclass 601)" },
        {
          ul: [
            "Esimerkiksi Japanin, Yhdysvaltojen, Kanadan, Singaporen, Malesian ja Etelä-Korean passeille",
            `Maksu: ${F.etaFee}`,
            "Haetaan ainoastaan virallisella sovelluksella, joka lukee passin sirun",
            "Voimassaolo ja oleskelun kesto vastaavat pääosin eVisitoria",
          ],
        },
        { h2: "Mitä tämä tarkoittaa käytännössä" },
        {
          p: "Suomalaisella passilla haet eVisitoria etkä maksa mitään. Jos matkustat yhdessä henkilön kanssa, jolla on muu kuin eurooppalainen passi, hän tarvitsee ETA:n ja siten NFC-toiminnolla varustetun älypuhelimen – ota tämä huomioon, kun varaatte matkan yhdessä.",
        },
        {
          note: `Jos et ole oikeutettu kumpaankaan, tarvitset maksullisen turistiviisumin (subclass 600). Tilanne 17.8.2026.`,
        },
      ],
    },
    {
      slug: "evisitor-voimassaolo-ja-oleskelu",
      title: "Voimassaolo, oleskelun kesto ja useat maahantulot",
      description: `Miten ${F.validMonths} kuukauden voimassaolo ja ${F.stayMonths} kuukauden oleskelu maahantuloa kohden liittyvät toisiinsa – esimerkkejä pidemmistä matkoista.`,
      added: "2026-12-19",
      blocks: [
        {
          p: `eVisitorissa sekoitetaan usein kaksi ajanjaksoa: viisumin voimassaolo (${F.validMonths} kuukautta) ja yksittäisen oleskelun sallittu kesto (${F.stayMonths} kuukautta).`,
        },
        { h2: "Voimassaolo" },
        {
          p: `Viisumi on voimassa ${F.validMonths} kuukautta myöntämispäivästä – ei maahantulosta. Jos passisi vanhenee aiemmin, viisumia ei voi käyttää passin vanhenemisen jälkeen.`,
        },
        { h2: "Oleskelu" },
        {
          p: `Kukin yksittäinen maahantulo voi kestää enintään ${F.stayMonths} kuukautta. Voimassaoloaikana voit tulla maahan niin monta kertaa kuin haluat, kunhan kukin oleskelu pysyy tässä rajassa.`,
        },
        { h2: "Esimerkki pidemmästä matkasta" },
        {
          ul: [
            "Viisumi myönnetään maaliskuussa: se on voimassa seuraavan vuoden maaliskuuhun.",
            `Maahantulo huhtikuussa, oleskelu heinäkuuhun – se on ${F.stayMonths} kuukautta eli enimmäisaika.`,
            "Matka Uuteen-Seelantiin ja sen jälkeen uusi maahantulo Australiaan: laskenta alkaa alusta.",
          ],
        },
        {
          note: "Lyhyet maasta poistumiset ja paluut pelkästään määräajan nollaamiseksi herättävät huomiota rajatarkastuksessa. Maahantulosta ja sallitusta kestosta päättää Australian Border Force tapauskohtaisesti.",
        },
        { h2: "Jos haluat jäädä pidempään" },
        {
          p: "eVisitorin jatkamista maassa ei ole tarjolla. Jos haluat jäädä pidempään, sinun on haettava toista viisumia – ja yleensä Australian ulkopuolelta.",
        },
      ],
    },
  ],
};
