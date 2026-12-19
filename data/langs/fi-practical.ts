import { FACTS as F } from "./_schema";
import type { PracticalPack } from "./_schema";

/**
 * フィンランド語 – 入国後の実用ページ（data/pages-practical.ts / de-practical.ts の翻訳、2026-12-19）。
 * 読者: フィンランド旅券の保有者（eVisitor 対象国＝申請可）。文体: 受動態・中立（sinä を多用しない）。
 * ⚠️ 数値は F 経由のみ。事実は変えず言語だけ変える。
 * ⚠️ フィンランドは豪州と Reciprocal Health Care Agreement を結んでいる（対象11か国の1つ）→ 健康ページの結論は「協定あり＝Medicare 登録で公的医療」（nl/it/no-practical.ts と同じ型）。
 *    ただし英語原文の補償期間リストにフィンランドは無い（伊・マルタ／英・愛／蘭・白・諾・スロベニアのみ）→ 期間は書かず「協定による・Services Australia で確認」とする。
 *    在住国の保険証明は英語原文どおり「EHIC または国民健康保険カード（＝Kela-kortti）」。協定があっても保険不要とは書かない。
 * ⚠️ ドイツ/オーストリア/スイス固有の記述は削除・中立化済み。IPC 見本・SmartGate 画面の言語一覧にフィンランド語は無い（英語原文どおり、追記しない）。
 */

const CHECKED = "12. lokakuuta 2026";
/** 2026-11-15 lisättyjen sivujen tarkistuspäivä (englanniksi: 15 November 2026) */
const CHECKED_NOV = "15. marraskuuta 2026";
/** Suomenkielinen esitys F.seqFlatFare-arvosta («50 cent») */
const SEQ_FLAT_FARE = "50 senttiä";
/** Promilleraja desimaalipilkulla (F.bacLimit) */
const BAC = String(F.bacLimit).replace(".", ",");
const ADDED = "2026-12-19";

export const fiPractical: PracticalPack = {
  ui: { faq: "Usein kysyttyä", source: "Lähde", related: "Lisää aiheita" },
  articles: [
    {
      slug: "saapuminen-australiaan",
      enSlug: "arriving-in-australia",
      added: ADDED,
      title: "Saapuminen Australiaan: käytännön opas eVisitor-matkailijoille",
      description:
        "Viisumi vie koneeseen. Mitä sen jälkeen tapahtuu – SmartGate, käteinen, veronpalautus, terveys, autoilu ja hätätilanteet – tarkistettu virallisista lähteistä.",
      checked: CHECKED,
      practical: false,
      related: ["smartgate-australia", "raha-ja-tipit", "terveydenhuolto-matkailijoille"],
      blocks: [
        {
          p: `eVisitor (tai ETA, jos passi ei ole eVisitor-listalla) vastaa vain yhteen kysymykseen: saako Australiaan matkustaa ja oleskella siellä enintään ${F.stayMonths} kuukautta kerrallaan. Siitä, mitä lentoasemalla tapahtuu, mitä maahan saa tuoda, miten maksetaan tai mitä tehdä, jos jokin menee pieleen, viisumi ei kerro mitään. Näistä asioista kertovat nämä sivut. Jokainen sivu on tarkistettu toimivaltaisen australialaisen viranomaisen tiedoista, ja siihen on linkitetty.`,
        },
        { h2: "Rajalla" },
        { links: ["lentoasemat-australia", "smartgate-australia", "kysymykset-rajalla", "bioturvallisuus-australia", "tullittomat-maarat", "laakkeiden-mukaan-ottaminen", "kauttakulku-australian-kautta"] },
        { h2: "Raha" },
        { links: ["raha-ja-tipit", "veronpalautus-trs"] },
        { h2: "Liikkuminen ja yhteydet" },
        { links: ["julkinen-liikenne", "autolla-ajo-australiassa", "puhelin-ja-sim-kortti", "pistorasiat-ja-sahko", "pyhapaivat-australia"] },
        { h2: "Terveys ja turvallisuus" },
        { links: ["terveydenhuolto-matkailijoille", "hatanumerot-australia", "tupakka-vape-alkoholi"] },
        { h2: "Kotimatka" },
        { links: ["nesteet-kasimatkatavaroissa", "evisitor-voimassaolo-ja-oleskelu", "maasta-poistuminen-ja-paluu"] },
        {
          note: "Australiassa ei ole yhtä valtakunnallista joukkoliikennejärjestelmää – jokaisella kaupungilla on oma korttinsa ja omat hinnoittelusääntönsä. Julkista liikennettä käsittelevä sivumme kattaa Sydneyn, Kaakkois-Queenslandin ja Perthin. Jos olet menossa Melbourneen, Adelaideen tai muihin kaupunkeihin, tarkista tiedot kyseisen kaupungin liikenneviranomaiselta.",
        },
      ],
    },
    {
      slug: "smartgate-australia",
      enSlug: "smartgate-australia",
      added: ADDED,
      title: `SmartGate Australiassa: kuka voi käyttää (${F.smartgateMinAge} vuotta täyttäneet) ja mitä tarvitaan edelleen`,
      description: `Saapuvien SmartGate-portit ovat ABF:n kokeilussa avoinna ${F.smartgateMinAge} vuotta täyttäneille matkustajille millä tahansa voimassa olevalla passilla. Paperinen saapumiskortti on silti täytettävä.`,
      checked: CHECKED,
      practical: true,
      related: ["saapuminen-australiaan", "laakkeiden-mukaan-ottaminen", "nesteet-kasimatkatavaroissa"],
      blocks: [
        {
          p: `SmartGatet ovat Australian Border Forcen (ABF) automaattisia passintarkastusportteja Australian suurimmilla kansainvälisillä lentoasemilla. Saavuttaessa portti lukee passin, ottaa kuvan ja vertaa kasvoja passiin. Kun tarkastus menee läpi, portti tulostaa lipukkeen, ja matka jatkuu.`,
        },
        { h2: "Kuka voi käyttää saapuvien SmartGate-portteja" },
        {
          ul: [
            "Matkustat voimassa olevalla passilla",
            `Olet vähintään ${F.smartgateMinHeight} pitkä`,
            `Olet täyttänyt ${F.smartgateMinAge} vuotta`,
            `Alle ${F.smartgateAccompanyUnder}-vuotiaiden lasten on oltava vanhemman tai huoltajan seurassa`,
          ],
        },
        {
          p: `Vielä hiljattain vaadittiin sähköinen passi (kannessa sirun symboli). ABF kokeilee parhaillaan saapuvien SmartGate-portteja kaikilla passeilla, joten myös passi ilman sirua voi toimia. ABF ei julkaise kansallisuuksien luetteloa: yllä olevat ehdot koskevat passia ja matkustajaa, eivät passin myöntänyttä maata.`,
        },
        {
          note: `eVisitor ja SmartGate ovat kaksi eri asiaa. Viisumi antaa luvan nousta koneeseen ja saapua maahan; SmartGate on vain tapa, jolla passi tarkastetaan. Portin käyttäminen ei muuta viisumiehtoja.`,
        },
        { h2: "Incoming Passenger Card on edelleen voimassa" },
        {
          p: `Useimpien matkustajien on täytettävä paperinen saapumiskortti, Incoming Passenger Card (IPC). Se jaetaan koneessa tai terminaalissa, ja se täytetään englanniksi. ABF julkaisee kortista käännettyjä malleja – muun muassa saksaksi, ranskaksi, hollanniksi, italiaksi, espanjaksi, koreaksi ja kiinaksi – jotta kysymykset voi ymmärtää, mutta palautettavaan korttiin vastataan englanniksi.`,
        },
        {
          p: `Uloskäynnillä SmartGate-lipuke ja Incoming Passenger Card annetaan Border Forcen tai bioturvallisuustarkastuksen virkailijalle. Australia Travel Declaration on digitaalinen vaihtoehto: ABF:n mukaan (15. marraskuuta 2026) verkkolomake on käytettävissä vain Western Sydney International Airportille laskeutuvilla lennoilla; muille australialaisille lentoasemille saavuttaessa sitä ei täytetä. Tarkista ABF:n sivulta saapumislentoasemasi tiedot.`,
        },
        { source: { label: "Australian Border Force — Australia Travel Declaration", url: "https://www.abf.gov.au/entering-and-leaving-australia/australia-travel-declaration" } },
        { h2: "Näyttöjen kielet" },
        {
          p: `Saapuvien SmartGate-porttien näytöt ovat englanniksi, ja lisäksi voi valita ${F.smartgateArrivalLanguages} muuta kieltä, muun muassa saksan, hollannin, ranskan, italian, espanjan, korean sekä yksinkertaistetun ja perinteisen kiinan. Lähtevien SmartGate-porttien näytöt ovat englanniksi, japaniksi, koreaksi ja mandariinikiinaksi.`,
        },
        { h2: "Maasta lähdettäessä" },
        {
          p: `Kaikki matkustajat, joilla on voimassa oleva koneluettava passi, voivat käyttää lähtevien SmartGate-portteja. Tämä ei kuitenkaan koske tilannetta, jossa matkustat jonkun kanssa, joka tarvitsee apua ohjeiden noudattamisessa – esimerkiksi vauvan tai pienen lapsen kanssa.`,
        },
        { source: { label: "Australian Border Force (ABF) — Kuka voi käyttää saapuvien SmartGate-portteja", url: "https://www.abf.gov.au/entering-and-leaving-australia/smartgate/arrivals/who-can-use-smartgates" } },
        { source: { label: "Australian Border Force (ABF) — SmartGate maasta lähdettäessä", url: "https://www.abf.gov.au/entering-and-leaving-australia/smartgate/departures" } },
        { source: { label: "Australian Border Force (ABF) — Incoming Passenger Card", url: "https://www.abf.gov.au/entering-and-leaving-australia/crossing-the-border/at-the-border/incoming-passenger-card-(ipc)" } },
      ],
      faq: [
        {
          q: "Voivatko suomalaiset käyttää SmartGatea?",
          a: `ABF ei julkaise kansallisuuksien luetteloa. Saapuvien SmartGate-portit ovat avoinna voimassa olevan passin haltijoille, jotka ovat täyttäneet ${F.smartgateMinAge} vuotta ja ovat vähintään ${F.smartgateMinHeight} pitkiä; ABF kokeilee portteja parhaillaan kaikilla passeilla.`,
        },
        {
          q: "Onko Incoming Passenger Card täytettävä, vaikka käyttäisin SmartGatea?",
          a: "Kyllä. SmartGate-lipuke annetaan uloskäynnillä yhdessä täytetyn Incoming Passenger Cardin kanssa. Kortti täytetään englanniksi.",
        },
        {
          q: "Voiko viisivuotias lapseni käyttää SmartGatea?",
          a: `Ei. Saapuvien SmartGate-porttien käyttäjän on oltava täyttänyt ${F.smartgateMinAge} vuotta. Nuorempien lasten perheet asioivat virkailijan luona.`,
        },
      ],
    },
    {
      slug: "nesteet-kasimatkatavaroissa",
      enSlug: "airport-security-liquids",
      added: ADDED,
      title: `Nesteet lennoilla Australiasta: ${F.lagsContainer}-sääntö ja jauheiden raja`,
      description: `Kansainväliset lennot Australiasta: nesteet, aerosolit ja geelit enintään ${F.lagsContainer}:n pakkauksissa yhdessä läpinäkyvässä pussissa. Myös jauheita on rajoitettu.`,
      checked: CHECKED,
      practical: true,
      related: ["veronpalautus-trs", "laakkeiden-mukaan-ottaminen", "saapuminen-australiaan"],
      blocks: [
        {
          p: `Australia rajoittaa nesteitä, aerosoleja, geelejä ja tiettyjä jauheita käsimatkatavaroissa kansainvälisillä lennoilla. Rajoitukset eivät koske ruumaan kirjattavia matkatavaroita eivätkä useimpia kotimaan lentoja.`,
        },
        { h2: "Milloin rajoitukset ovat voimassa" },
        {
          ul: [
            "Kun lähdet Australiasta kansainvälisellä lennolla",
            "Kun vaihdat konetta Australiassa matkalla maasta toiseen",
            "Kotimaan osuudella lennolla, joka lähtee kansainvälisestä terminaalista Australiassa",
            "Ennen Australiaan suuntautuvalle lennolle nousemista, lennon viimeisellä pysähdyspaikalla ennen Australiaa",
          ],
        },
        { h2: "Nesteet, aerosolit ja geelit" },
        {
          ul: [
            `Kunkin pakkauksen tilavuus saa olla enintään ${F.lagsContainer} (tai 100 g) – suurempi pakkaus ei ole sallittu, vaikka se olisi vain osittain täynnä`,
            `Kaikkien pakkausten on mahduttava yhteen läpinäkyvään, uudelleen suljettavaan muovipussiin, jonka neljän sivun yhteispituus on enintään ${F.lagsBagPerimeterCm} cm (esimerkiksi 20 × 20 cm)`,
            "Yksi pussi henkilöä kohden; mukana voi olla pussit myös henkilöille, joista olet vastuussa, kuten lapsille",
            "Aerosoleissa on oltava korkki tai lukitus",
          ],
        },
        {
          p: `Levitteet ja pehmeät elintarvikkeet katsotaan nesteiksi tai geeleiksi. Virallinen luettelo mainitsee Vegemiten, maapähkinävoin, hunajan ja jogurtin – matkamuistoja, joiden kanssa matkustajat usein pysäytetään turvatarkastuksessa.`,
        },
        { h2: "Jauheet" },
        {
          p: `Epäorgaaniset jauheet – esimerkiksi suola, suolakuorinta, hiekka ja jotkin talkit – on pakattava enintään ${F.powderLimit}:n pakkauksiin, eikä niiden yhteismäärä henkilöä kohden saa ylittää ${F.powderLimit}. Orgaanisia jauheita, kuten äidinmaidonkorviketta, kahvia, proteiinijauhetta, jauhoja, mausteita ja sokeria, ei ole rajoitettu. Jauheet voidaan pyytää esittämään tarkastuksessa erikseen.`,
        },
        { h2: "Poikkeukset" },
        {
          ul: [
            "Vauvatarvikkeet kohtuullisina määrinä",
            "Lennon aikana tarvittavat resepti- ja itsehoitolääkkeet – asiakirjoja, kuten lääkärintodistusta, voidaan pyytää",
            "Lääkinnälliset laitteet ja apuvälineet",
          ],
        },
        { h2: "Tax free" },
        {
          p: `Lentoasemalta ostettujen tax free -nesteiden on oltava sinetöidyssä, peukaloinnin paljastavassa pussissa, johon ne on pakattu, kuitin kanssa.`,
        },
        { source: { label: "Department of Home Affairs (TravelSECURE) — Mitä saa ja ei saa ottaa mukaan", url: "https://www.homeaffairs.gov.au/about-us/what-we-do/travelsecure/security-screening-at-airports/what-you-can-and-cant-bring" } },
      ],
      faq: [
        {
          q: "Koskevatko nesterajoitukset myös Australian kotimaan lentoja?",
          a: "Useimpia kotimaan lentoja ne eivät koske. Ne ovat kuitenkin voimassa sellaisen lennon kotimaan osuudella, joka lähtee kansainvälisestä terminaalista.",
        },
        {
          q: "Voinko ottaa Vegemite-purkin käsimatkatavaroihin?",
          a: `Vain enintään ${F.lagsContainer}:n pakkauksessa nestepussissa. Suuremmat purkit on pakattava ruumaan menevään matkatavaraan.`,
        },
        {
          q: "Onko äidinmaidonkorviketta rajoitettu?",
          a: "Jauhemainen äidinmaidonkorvike on orgaaninen jauhe, eikä sitä ole rajoitettu. Vauvatarvikkeet kohtuullisina määrinä on vapautettu nesterajoituksista.",
        },
      ],
    },
    {
      slug: "raha-ja-tipit",
      enSlug: "money-and-tipping",
      added: ADDED,
      title: "Raha Australiassa: käteinen, korttimaksulisät, GST ja tipit",
      description: `Hinnat sisältävät ${F.gstPercent} %:n GST:n, korttimaksulisät on kielletty 1. lokakuuta 2026 alkaen ja tippi on vapaaehtoinen. Vähintään ${F.cashReportThreshold}:n käteisvarat on ilmoitettava.`,
      checked: CHECKED,
      practical: true,
      related: ["veronpalautus-trs", "puhelin-ja-sim-kortti", "pyhapaivat-australia"],
      blocks: [
        {
          p: `Australiassa maksetaan Australian dollareilla (AUD). Ennen kuin maksat mitään, kannattaa tuntea muutama sääntö – ja yksi niistä on muuttunut hiljattain.`,
        },
        { h2: "Hintalapun hinta sisältää veron" },
        {
          p: `Goods and Services Tax (GST, arvonlisäveroa vastaava vero) on ${F.gstPercent} %, ja kauppojen on ilmoitettava kokonaishinta GST mukaan lukien. Näkyvä hinta on se, joka kassalla maksetaan.`,
        },
        { h2: "Ei enää korttimaksulisiä" },
        {
          p: `1. lokakuuta 2026 alkaen kaupat eivät enää saa periä lisämaksua Visa-, Mastercard-, American Express- tai eftpos-maksuista – oli kyse luotto-, debit- tai prepaid-kortista. Ennen tätä päivämäärää monet kahvilat ja taksit lisäsivät korttimaksuun prosenttilisän. Jos korttimaksulisää peritään edelleen, siitä kannattaa kysyä.`,
        },
        {
          note: "Viikonloppu- ja pyhäpäivälisät ovat eri asia ja edelleen sallittuja – jotkin kahvilat ja ravintolat korottavat hintoja hieman sunnuntaisin ja pyhäpäivinä. Oma pankkisi voi lisäksi periä maksun ulkomailla käytöstä; se on sinun ja pankkisi välinen asia.",
        },
        { h2: "Tipit" },
        {
          p: `Tourism Australian mukaan tippi on vapaaehtoinen, eikä sitä odoteta useimmissa paikoissa. Paremmissa ravintoloissa noin 10 % hyvästä palvelusta on tavallista. Tipin jättäminen antamatta kahvilassa tai taksissa ei loukkaa ketään.`,
        },
        { h2: `Vähintään ${F.cashReportThreshold}:n käteisvarat on ilmoitettava` },
        {
          p: `Australiaan tuotavan tai sieltä vietävän rahan määrälle ei ole ylärajaa. Jos mukana on kuitenkin käteistä ja maksuvälineitä, kuten matkashekkejä, shekkejä tai postiosoituksia – missä tahansa valuutassa – yhteisarvoltaan ${F.cashReportThreshold} tai enemmän, ne on ilmoitettava sekä maahan saavuttaessa että maasta lähdettäessä.`,
        },
        {
          ul: [
            "Ilmoitus tehdään verkossa AUSTRAC-lomakkeella ennen tullitarkastusta, ja vahvistus kannattaa säilyttää",
            "Jos verkkolomaketta ei voi käyttää, paperilomakkeen saa Border Forcelta tai poliisilta",
            "Incoming Passenger Cardin kysymys 5 koskee samaa asiaa",
            "Ilmoitus on maksuton. Käteisen jakaminen usean matkustajan kesken rajan alittamiseksi on laitonta",
          ],
        },
        { source: { label: "AUSTRAC — Rahan siirtäminen kansainvälisten rajojen yli", url: "https://www.austrac.gov.au/individuals/moving-money-across-international-borders" } },
        { source: { label: "ACCC — Korttimaksulisät (card surcharges)", url: "https://www.accc.gov.au/consumers/pricing/card-surcharges" } },
        { source: { label: "Tourism Australia — Keskeisiä tietoja Australiasta", url: "https://www.australia.com/en/facts-and-planning/about-australia/key-facts-about-australia.html" } },
      ],
      faq: [
        {
          q: `Onko ${F.cashReportThreshold}:n tai suuremman summan tuominen Australiaan kielletty?`,
          a: `Ei. Ylärajaa ei ole. Vähintään ${F.cashReportThreshold}:n käteis- ja vastaavat maksuvälineet on vain ilmoitettava.`,
        },
        {
          q: "Saavatko kaupat edelleen periä lisämaksua korttimaksusta?",
          a: `Eivät Visa-, Mastercard-, American Express- ja eftpos-maksuista 1. lokakuuta 2026 alkaen. Viikonloppu- ja pyhäpäivälisät ovat eri asia ja edelleen sallittuja.`,
        },
        {
          q: "Pitäisikö Australiassa antaa tippiä?",
          a: "Se on vapaaehtoista. Paremmissa ravintoloissa noin 10 % on tavallista; muualla sitä ei odoteta.",
        },
      ],
    },
    {
      slug: "veronpalautus-trs",
      enSlug: "tourist-refund-scheme",
      added: ADDED,
      title: `Tourist Refund Scheme (TRS): GST takaisin maasta lähdettäessä (alkaen ${F.trsMinSpend})`,
      description: `Vähintään ${F.trsMinSpend} yhdeltä myyjältä ${F.trsDays} päivän sisällä ennen lähtöä, tuotteet mukana, hakemus lentoasemalla viimeistään ${F.trsCutoffMinutes} minuuttia ennen lähtöä.`,
      checked: CHECKED,
      practical: true,
      related: ["raha-ja-tipit", "nesteet-kasimatkatavaroissa", "saapuminen-australiaan"],
      blocks: [
        {
          p: `Matkailijat voivat saada takaisin GST:n – ja viinin osalta Wine Equalisation Taxin (WET) – Australiasta ostamistaan tuotteista, jotka he vievät mukanaan maasta. Tourist Refund Schemeä (TRS) hoitaa Australian Border Force lentoasemalla lähtöpäivänä.`,
        },
        { h2: "Ehdot" },
        {
          ul: [
            `Olet käyttänyt ${F.trsMinSpend} tai enemmän (GST mukaan lukien) yhdessä yrityksessä – yhdellä ABN-numerolla (australialainen yritystunnus). Laskuja voi olla useita samalta yritykseltä`,
            `Olet ostanut tuotteet ${F.trsDays} päivän sisällä ennen maasta lähtöä`,
            "Sinulla on alkuperäiset verolaskut (tax invoices). Vähintään AUD 1,000:n laskujen on oltava sinun nimissäsi",
            "Tuotteet ovat mukanasi maasta lähdettäessä – niitä ei voi lähettää postitse tai rahtina",
          ],
        },
        { h2: "Hakemus lentoasemalla" },
        {
          p: `Lähtöpäivänä TRS-tiskillä esitetään passi, tarkastuskortti, tuotteet ja alkuperäiset laskut viimeistään ${F.trsCutoffMinutes} minuuttia ennen aikataulun mukaista lähtöä. ABF suosittelee olemaan paikalla ${F.trsArriveMinutes} minuuttia ennen lähtöä, koska jonot voivat ruuhka-aikoina olla pitkiä.`,
        },
        {
          ul: [
            "Hakemusta ei voi tehdä verkossa, ennen lähtöpäivää eikä kotimaan lentoasemalla",
            "Käteistä ei makseta – palautus maksetaan luottokortille (Amex, Diners, JCB, Mastercard, UnionPay tai Visa) tai australialaiselle pankkitilille, yleensä 60 päivän kuluessa",
            "Virallinen TRS-sovellus tallentaa tietosi ja laskusi QR-koodiksi, mikä nopeuttaa jonossa asiointia; se ei korvaa hakemusta tiskillä",
          ],
        },
        { h2: "Mitä ei palauteta" },
        {
          ul: [
            "Palvelut – majoitus, retket, taksi, vuokra-auto",
            "Tuotteet, jotka on kokonaan tai osittain käytetty Australiassa, muun muassa ruoka, juomat, hajuvedet ja ravintolisät",
            "Alkoholi lukuun ottamatta alle 22 %:n viiniä sekä tupakka",
            "Lahjakortit ja arvosetelit sekä kotiin lähetettävät tuotteet",
          ],
        },
        { source: { label: "Australian Border Force (ABF) — Tourist Refund Scheme", url: "https://www.abf.gov.au/entering-and-leaving-australia/tourist-refund-scheme" } },
        { source: { label: "Australian Border Force (ABF) — Näin haet palautusta", url: "https://www.abf.gov.au/entering-and-leaving-australia/tourist-refund-scheme/making-the-claim" } },
      ],
      faq: [
        {
          q: `Voinko yhdistää eri kauppojen kuitteja, jotta ${F.trsMinSpend} täyttyy?`,
          a: `Et. ${F.trsMinSpend} on käytettävä yhdessä yrityksessä (sama ABN), mutta summa voi jakautua useammalle saman yrityksen laskulle.`,
        },
        {
          q: "Voiko palautuksen saada käteisenä?",
          a: "Ei. Palautukset maksetaan luottokortille tai australialaiselle pankkitilille.",
        },
        {
          q: "Mikä on hakemuksen viimeinen määräaika?",
          a: `Viimeistään ${F.trsCutoffMinutes} minuuttia ennen aikataulun mukaista lähtöä. ABF suosittelee olemaan TRS-tiskillä ${F.trsArriveMinutes} minuuttia ennen lähtöä.`,
        },
      ],
    },
    {
      slug: "terveydenhuolto-matkailijoille",
      enSlug: "healthcare-for-visitors",
      added: ADDED,
      title: "Terveydenhuolto Australiassa suomalaisille: Medicare sairaanhoitosopimuksen kautta",
      description: `Suomi on yksi ${F.rhcaCountries} maasta, joilla on sairaanhoitosopimus Australian kanssa: passilla, viisumilla ja EHIC-kortilla tai Kela-kortilla pääsee julkisen Medicare-terveydenhuollon piiriin.`,
      checked: CHECKED,
      practical: true,
      related: ["laakkeiden-mukaan-ottaminen", "hatanumerot-australia", "saapuminen-australiaan"],
      blocks: [
        {
          p: `Hyviä uutisia suomalaisille: Suomella on Australian kanssa vastavuoroinen sairaanhoitosopimus, Reciprocal Health Care Agreement (RHCA). Matkailijana voit siksi rekisteröityä Medicareen, Australian julkiseen terveydenhuoltojärjestelmään, ja saada lääketieteellisesti välttämättömän hoidon korvattua alla kuvatulla tavalla.`,
        },
        { h2: "Rekisteröityminen Medicareen" },
        {
          p: "Sopimusmaista tulevat matkailijat rekisteröityvät Medicareen ja saavat keltaisen Medicare-kortin. Tarvitset passin, viisumin ja todisteen kotimaasi sairausvakuutuksesta – yleensä eurooppalaisen sairaanhoitokortin (EHIC) tai kansallisen sairausvakuutuskortin, Suomessa Kela-kortin. Jos olet Australiassa vain lyhyesti etkä tarvitse hoitoa, rekisteröityminen ei ole tarpeen. Ennen rekisteröitymistä saatu hoito voi silti tulla korvatuksi, kun olet rekisteröitynyt.",
        },
        { h2: "Kuinka kauan oikeus hoitoon kestää" },
        {
          p: "Hoito-oikeuden kesto riippuu kunkin maan sopimuksesta. Tällä sivulla ei ilmoiteta Suomen sopimuksen voimassaoloaikaa, koska emme ole voineet vahvistaa sitä. Tarkista kesto Services Australian sairaanhoitosopimuksia käsittelevältä sivulta ennen matkaa.",
        },
        { h2: "Mitä sopimus kattaa" },
        {
          ul: [
            "Lääketieteellisesti välttämätön hoito sairaalan ulkopuolella (esimerkiksi yleislääkärillä, GP)",
            "Lääketieteellisesti välttämätön hoito julkisena potilaana (public patient) julkisessa sairaalassa, sekä osasto- että avohoidossa",
            "Jotkin reseptilääkkeet PBS-järjestelmän (Pharmaceutical Benefits Scheme) kautta yleisellä hinnalla",
          ],
        },
        { h2: "Mitä sopimus ei kata" },
        {
          ul: [
            "Hoito yksityispotilaana (private patient) julkisessa tai yksityisessä sairaalassa",
            "Matkustaminen Australiaan hoitoa saamaan",
            "Mikään, mikä ei ole lääketieteellisesti välttämätöntä",
          ],
        },
        {
          note: "Sopimus ei tee vakuutusta tarpeettomaksi. Department of Home Affairs toteaa eVisitor-sivullaan, että olet henkilökohtaisesti vastuussa kaikista terveydenhuoltokuluistasi Australiassa, ja suosittelee sairausvakuutusta.",
        },
        { h2: `${F.rhcaCountries} sopimusmaata` },
        {
          p: "Alankomaat, Belgia, Irlanti, Iso-Britannia, Italia, Malta, Norja, Ruotsi, Slovenia, Suomi ja Uusi-Seelanti. Saksalla, Ranskalla, Espanjalla, Itävallalla ja Sveitsillä ei ole sopimusta: näiden maiden passeilla matkustavat seuralaiset maksavat kaikki sairaala-, ambulanssi- ja lääkärikulut itse, ellei heillä ole vakuutusta.",
        },
        { source: { label: "Services Australia — Reciprocal Health Care Agreements", url: "https://www.servicesaustralia.gov.au/reciprocal-health-care-agreements" } },
        { source: { label: "Services Australia — Vierailu Australiassa", url: "https://www.servicesaustralia.gov.au/visiting-australia" } },
        { source: { label: "Department of Home Affairs — eVisitor (subclass 651): sairausvakuutus", url: F.officialUrl } },
      ],
      faq: [
        {
          q: "Onko Suomella sairaanhoitosopimus Australian kanssa?",
          a: "Kyllä. Suomella on Reciprocal Health Care Agreement Australian kanssa. Passilla, viisumilla ja EHIC-kortilla tai Kela-kortilla voit rekisteröityä Medicareen.",
        },
        {
          q: "Onko sairausvakuutus eVisitorin edellytys?",
          a: "Department of Home Affairs suosittelee sitä ja muistuttaa, että olet henkilökohtaisesti vastuussa kaikista terveydenhuoltokuluistasi Australiassa. Tarkista omat viisumiehtosi VEVOsta tai myöntöpäätöksestä. Hoitoa yksityispotilaana sopimus ei kata.",
        },
        {
          q: "Kuinka kauan suomalainen on hoidon piirissä?",
          a: "Kesto riippuu sopimuksesta. Tarkista Suomen sopimuksen voimassaoloaika Services Australian sivulta (Reciprocal Health Care Agreements) ennen matkaa.",
        },
      ],
    },
    {
      slug: "laakkeiden-mukaan-ottaminen",
      enSlug: "bringing-medicines",
      added: ADDED,
      title: `Lääkkeiden vieminen Australiaan: ${F.medicineSupplyMonths} kuukauden sääntö`,
      description: `Enintään ${F.medicineSupplyMonths} kuukauden tarve omaan käyttöön, alkuperäispakkauksissa, reseptin tai lääkärintodistuksen kanssa – ja tulliin ilmoitettuna. Jotkin lääkkeet ovat kiellettyjä.`,
      checked: CHECKED,
      practical: true,
      related: ["terveydenhuolto-matkailijoille", "nesteet-kasimatkatavaroissa", "smartgate-australia"],
      blocks: [
        {
          p: `Australia sallii matkustajien tuoda lääkkeitä omaan käyttöön ilman lupaa – niin sanotun «traveller's exemption» -poikkeuksen (matkustajapoikkeus) perusteella, kunhan ehtoja noudatetaan. Poikkeus koskee myös mukana matkustavaa lähiomaista.`,
        },
        { h2: "Ehdot" },
        {
          ul: [
            `Ota mukaan enintään ${F.medicineSupplyMonths} kuukauden tarve`,
            "Säilytä lääkkeet mahdollisuuksien mukaan alkuperäispakkauksissa apteekin etiketin kanssa",
            "Ota mukaan resepti tai lääkärin todistus, jossa mainitaan lääkkeen nimi ja annostus",
            "Ilmoita kaikki lääkkeet Australian Border Forcelle saavuttaessa",
            "Älä anna tai myy lääkkeitäsi muille, ja ota jäljelle jääneet mukaasi lähtiessäsi",
          ],
        },
        { h2: "Vahvat kipulääkkeet, ADHD-lääkkeet ja unilääkkeet" },
        {
          p: "Office of Drug Control täsmentää, että reseptilääkkeet, kuten morfiini, oksikodoni, metadoni, metyylifenidaatti, Adderall ja bentsodiatsepiinit, kuuluvat traveller's exemption -poikkeuksen piiriin – reseptin tai lääkärintodistuksen kanssa. Kaikki kodeiinia sisältävät lääkkeet vahvuudesta riippumatta vaativat myös reseptin tai lääkärintodistuksen.",
        },
        { h2: "Lääkkeet, joita ei saa tuoda" },
        {
          ul: [
            "Raskaudenkeskeytykseen käytettävät aineet, kuten mifepristoni (RU486)",
            "Yohimbe (johimbiini)",
            "Aminofenatsoni, aminopyriini, dipyroni (metamitsoli)",
            "Amygdaliini (laetriili)",
          ],
        },
        {
          note: "Käy matkalääkkeesi läpi tämän luettelon aineiden varalta ennen pakkaamista.",
        },
        { h2: "Jos lääkkeet loppuvat" },
        {
          p: "Hakeudu australialaiselle lääkärille (GP) saadaksesi australialaisen reseptin. Kotoa lähetettäviä lääkkeitä on rajoitettu: reseptilääkkeet edellyttävät voimassa olevaa australialaista reseptiä, lähetys saa sisältää enintään 3 kuukauden tarpeen, eikä valvottuja lääkkeitä tai vapeja saa lähettää lainkaan.",
        },
        { source: { label: "Therapeutic Goods Administration (TGA) — Saapuminen Australiaan lääkkeiden kanssa", url: "https://www.tga.gov.au/resources/consumer-information-and-resources/travelling-medicines-and-medical-devices/entering-australia" } },
        { source: { label: "Office of Drug Control — Matkustaminen Australiaan lääkkeiden kanssa", url: "https://www.odc.gov.au/travellers/travelling-or-australia-medicines-and-medical-devices" } },
        { source: { label: "TGA — Personal Importation Scheme", url: "https://www.tga.gov.au/products/unapproved-therapeutic-goods/access-pathways/personal-importation-scheme" } },
      ],
      faq: [
        {
          q: "Kuinka paljon lääkkeitä Australiaan saa viedä?",
          a: `Enintään ${F.medicineSupplyMonths} kuukauden tarpeen omaan käyttöön tai mukana matkustavalle lähiomaiselle.`,
        },
        {
          q: "Voinko ottaa ADHD-lääkkeeni mukaan?",
          a: "Metyylifenidaatin ja Adderallin kaltaiset lääkkeet kuuluvat traveller's exemption -poikkeuksen piiriin, kun mukana on resepti tai lääkärintodistus ja lääkkeet ilmoitetaan.",
        },
        {
          q: "Voiko perheeni lähettää minulle lääkkeitä Australiaan?",
          a: "Vain tiukoin ehdoin. Reseptilääkkeet edellyttävät voimassa olevaa australialaista reseptiä, eikä valvottuja lääkkeitä saa lähettää.",
        },
      ],
    },
    {
      slug: "tupakka-vape-alkoholi",
      enSlug: "smoking-vaping-and-alcohol",
      added: ADDED,
      title: "Tupakointi, vapet ja alkoholi Australiassa: säännöt, jotka matkailijoilta jäävät huomaamatta",
      description: `Vapeja myydään vain apteekeissa; matkustaja voi tuoda ${F.vapeDevices} omaan hoitoonsa. Alkoholi ${F.legalAge} vuoden iästä, tupakointikielto suljetuissa julkisissa tiloissa.`,
      checked: CHECKED,
      practical: true,
      related: ["autolla-ajo-australiassa", "laakkeiden-mukaan-ottaminen", "smartgate-australia"],
      blocks: [
        {
          p: `Australia sääntelee vapeja (sähkösavukkeita) terapeuttisina tuotteina, ei kulutustavaroina. Se yllättää monet matkailijat – etenkin ne, jotka kotimaassaan ostavat vapeja kaupasta tai kioskista.`,
        },
        { h2: "Vapet" },
        {
          ul: [
            "Vapeja myyvät vain osallistuvat apteekit. Tupakkakaupat, vape-liikkeet ja kioskit eivät saa myydä vapeja, nikotiinilla tai ilman",
            `${F.legalAge} vuotta täyttäneet aikuiset voivat mahdollisesti ostaa apteekista ilman reseptiä vapeja, joiden nikotiinipitoisuus on enintään 20 mg/mL, jos osavaltion lainsäädäntö sen sallii – henkilöllisyystodistusta vastaan, enintään kuukauden tarve ja vain minttu-, mentoli- tai tupakkamakuisina`,
            "Vapeja ei voi tilata omaan käyttöön ulkomaisilta verkkosivuilta, ei edes reseptillä",
            "Jotkin osavaltiot kieltävät nikotiinivapejen hallussapidon ilman reseptiä",
          ],
        },
        { h2: "Vapejen tuominen" },
        {
          p: `Lento- tai laivamatkustajat voivat tuoda enintään ${F.vapeDevices} vapea, ${F.vapeAccessories} lisäosaa (patruunoita, kapseleita tai podeja) ja ${F.vapeLiquid} nestettä. TGA:n mukaan niiden on oltava tarkoitettu matkustajan omaan hoitoon tai saman lennon tai laivan henkilön hoitoon, josta matkustaja on vastuussa. Border Force voi takavarikoida tuotteita, joita se pitää laittomana tuontina.`,
        },
        { h2: "Tupakointi" },
        {
          p: `Tupakan myynti alle ${F.legalAge}-vuotiaille on kielletty. Tupakointi on kielletty suljetuissa julkisissa tiloissa kaikissa osavaltioissa ja territorioissa – muun muassa julkisessa liikenteessä, toimistoissa, kauppakeskuksissa, elokuvateattereissa ja lentoasemilla. Ulkotilojen, kuten terassien, rantojen ja leikkipuistojen, säännöt vaihtelevat osavaltioittain. Myös tullittomasti tuotavan tupakan määrää on rajoitettu.`,
        },
        { h2: "Alkoholi" },
        {
          ul: [
            `Alkoholia saa ostaa ja anniskeluluvan saaneessa paikassa juoda ${F.legalAge} vuoden iästä`,
            "Ulkona juomisesta päättävät osavaltiot ja kunnat – monet julkiset paikat ovat alkoholittomia alueita",
            `Kuljettajien promilleraja on veren alkoholipitoisuus ${BAC} (vastaa 0,5 promillea) – ja nolla opetuslupaa käyttäville ja koeajokortin haltijoille`,
          ],
        },
        { source: { label: "TGA — Vapet: tietoa yksityishenkilöille", url: "https://www.tga.gov.au/products/unapproved-therapeutic-goods/therapeutic-vaping-goods/vaping-hub/vapes-information-individuals-and-patients" } },
        { source: { label: "Department of Health — Tupakointia ja tupakkaa koskeva lainsäädäntö Australiassa", url: "https://www.health.gov.au/topics/smoking-vaping-and-tobacco/about-smoking/laws-in-australia" } },
        { source: { label: "Department of Health — Alkoholilainsäädäntö Australiassa", url: "https://www.health.gov.au/topics/alcohol/about-alcohol/alcohol-laws-in-australia" } },
      ],
      faq: [
        {
          q: "Voiko Australiassa ostaa vapen kioskista?",
          a: "Ei. Vapeja saavat myydä vain osallistuvat apteekit. Muut myyjät eivät saa myydä minkäänlaisia vapeja.",
        },
        {
          q: "Kuinka monta vapea Australiaan saa tuoda?",
          a: `Enintään ${F.vapeDevices} vapea, ${F.vapeAccessories} lisäosaa ja ${F.vapeLiquid} nestettä – omaan hoitoon tai mukana matkustavalle henkilölle, josta olet vastuussa.`,
        },
        {
          q: "Minkä ikäisenä Australiassa saa juoda alkoholia?",
          a: `${F.legalAge} vuoden. Alkoholin ostaminen ja juominen anniskeluluvan saaneessa paikassa edellyttävät, että olet täyttänyt ${F.legalAge} vuotta.`,
        },
      ],
    },
    {
      slug: "hatanumerot-australia",
      enSlug: "emergency-and-safety",
      added: ADDED,
      title: `Hätänumerot Australiassa: ${F.emergency}, ${F.emergencyMobile} – ja miksi 911 ei toimi`,
      description: `${F.emergency} poliisi, palokunta ja ambulanssi; ${F.emergencyMobile} vain matkapuhelimesta. 911 ei yhdisty. Poliisi muissa kuin hätätilanteissa: ${F.policeAssistance}. Tulkki pyydettäessä.`,
      checked: CHECKED,
      practical: true,
      related: ["terveydenhuolto-matkailijoille", "puhelin-ja-sim-kortti", "autolla-ajo-australiassa"],
      blocks: [
        {
          p: `Triple Zero (${F.emergency}) on Australian hätänumero poliisille, palokunnalle ja ambulanssille henkeä uhkaavissa tai kiireellisissä tilanteissa. Puhelut ovat maksuttomia – lankapuhelimesta, matkapuhelimesta, yleisöpuhelimesta tai satelliittipuhelimesta.`,
        },
        { h2: "Numerot" },
        {
          ul: [
            `${F.emergency} — poliisi, palokunta, ambulanssi`,
            `${F.emergencyMobile} — toimii vain matkapuhelimesta ja yhdistää samaan ${F.emergency}-palveluun. Sillä ei ole etusijaa ${F.emergency}-numeroon nähden`,
            `${F.policeAssistance} — Police Assistance Line, poliisiasioihin, jotka eivät ole hätätilanteita`,
            `${F.ses} — State Emergency Service, apua tulvissa, myrskyissä ja tsunameissa, kun hengenvaaraa ei ole`,
            `Älä soita numeroon 911 – puheluita numeroon 911 ei yhdistetä numeroon ${F.emergency}`,
          ],
        },
        { h2: "Jos et puhu englantia" },
        {
          p: `Soita numeroon ${F.emergency}, sano «police», «fire» tai «ambulance» ja pysy linjalla. Paikalle hankitaan tulkki.`,
        },
        { h2: "Matkapuhelin ja kuuluvuus" },
        {
          ul: [
            `Jos omalla verkollasi ei ole kuuluvuutta, puhelin käyttää automaattisesti toista saatavilla olevaa verkkoa tavoittaakseen numeron ${F.emergency} – myös ilman SIM-korttia`,
            `Jos millään verkolla ei ole kuuluvuutta, numeroa ${F.emergency} ei voi tavoittaa matkapuhelimella. Suuressa osassa Australian sisämaata (outback) ei ole kuuluvuutta`,
            `Numeroon ${F.emergency} ei voi ottaa yhteyttä tekstiviestillä`,
            "Jos puhelu ei yhdisty noin 5 sekunnissa, katkaise puhelu ja yritä uudelleen",
          ],
        },
        {
          note: `Australian 3G-verkko on suljettu. 3G-puhelimet ja jotkin vanhemmat 4G-puhelimet – etenkin ulkomailta ostetut – eivät välttämättä pysty soittamaan numeroon ${F.emergency}. Valvova viranomainen ei suosittele testaamaan tätä soittamalla numeroon ${F.emergency}; kysy sen sijaan operaattoriltasi.`,
        },
        { source: { label: "Department of Infrastructure — Triple Zero (000)", url: "https://www.infrastructure.gov.au/media-communications/phone/triple-zero" } },
        { source: { label: "ACMA — 3G-verkon sulkeminen", url: "https://www.acma.gov.au/3g-network-switch" } },
      ],
      faq: [
        {
          q: "Toimiiko 911 Australiassa?",
          a: `Ei. Puheluita numeroon 911 ei yhdistetä. Soita numeroon ${F.emergency} tai matkapuhelimesta numeroon ${F.emergencyMobile}.`,
        },
        {
          q: `Voinko soittaa numeroon ${F.emergency} ilman australialaista SIM-korttia?`,
          a: `Kyllä, kunhan jollakin matkapuhelinverkolla on kuuluvuutta. Puhelin muodostaa yhteyden mihin tahansa saatavilla olevaan verkkoon soittaakseen numeroon ${F.emergency}, myös ilman aktiivista SIM-korttia.`,
        },
        {
          q: `Voinko lähettää tekstiviestin numeroon ${F.emergency}?`,
          a: `Et. Numeroon ${F.emergency} ei voi ottaa yhteyttä tekstiviestillä.`,
        },
      ],
    },
    {
      slug: "puhelin-ja-sim-kortti",
      enSlug: "phones-and-sim-cards",
      added: ADDED,
      title: "Puhelin ja SIM-kortti Australiassa: henkilöllisyyden tarkistus ja 3G-verkon sulkeminen",
      description:
        "Australialainen prepaid-liittymä vain henkilöllisyyden tarkistuksella – omalla nimelläsi oleva passi hyväksytään. Tarkista etukäteen, että puhelimesi tukee 4G/5G-verkkoa.",
      checked: CHECKED,
      practical: true,
      related: ["hatanumerot-australia", "pistorasiat-ja-sahko", "raha-ja-tipit"],
      blocks: [
        {
          p: "Voit käyttää kotimaan liittymääsi verkkovierailulla tai ostaa australialaisen prepaid-SIM-kortin. Paikallisessa SIM-kortissa on kaksi eroa moniin muihin maihin verrattuna: henkilöllisyyden tarkistus ja 3G-verkon loppuminen.",
        },
        { h2: "Henkilöllisyyden tarkistus" },
        {
          p: "Lain mukaan operaattoreiden on prepaid-liittymää aktivoitaessa kirjattava nimesi, syntymäaikasi ja osoitteesi sekä tarkistettava henkilöllisyytesi. Omalla nimelläsi myönnetty passi kuuluu hyväksyttyihin asiakirjoihin – sen ei tarvitse olla australialainen passi. Asiakirja ei saa olla vanhentunut.",
        },
        {
          p: "Operaattorit voivat tarkistaa henkilöllisyyden myös muilla tavoin, esimerkiksi vertaamalla virallisiin asiakirjoihin, olemassa olevaan asiakastiliin, korttimaksuun tai akkreditoituun digitaaliseen tunnistuspalveluun. Sen, miten tietty operaattori tarkistuksen tekee – myymälässä tai verkossa – päättää operaattori itse.",
        },
        { h2: "Tarkista puhelimesi ensin" },
        {
          p: `Australian 3G-verkko on suljettu. Pelkkää 3G:tä tukevat puhelimet eivät enää toimi lainkaan, ja jotkin 4G-puhelimet, jotka käyttävät puheluihin 3G-verkkoa, eivät pysty soittamaan eivätkä tavoittamaan hätänumeroa. Tämä koskee erityisesti vanhempia 4G-puhelimia ja ulkomailta ostettuja puhelimia. Operaattorit eivät saa aktivoida puhelinta, jonka ne toteavat kykenemättömäksi soittamaan Triple Zero -numeroon (${F.emergency}).`,
        },
        {
          ul: [
            "Pyydä operaattoria vahvistamaan ennen maksamista, että puhelinmallisi toimii sen 4G/5G-verkossa ja tukee VoLTE-puheluita",
            `Älä testaa hätäpuheluita soittamalla numeroon ${F.emergency}`,
          ],
        },
        {
          note: "Valvova viranomainen (ACMA) tarkastelee vuonna 2026 prepaid-liittymien henkilöllisyyden tarkistusta koskevia sääntöjä. Pääperiaatteet – henkilöllisyyden tarkistus, jossa passi hyväksytään – ovat olleet voimassa jo vuosia.",
        },
        { source: { label: "ACMA — Prepaid-liittymien henkilöllisyyden tarkistus", url: "https://www.acma.gov.au/id-checks-prepaid-mobiles" } },
        { source: { label: "Federal Register of Legislation — Identity Checks for Prepaid Mobile Carriage Services Determination 2017", url: "https://www.legislation.gov.au/F2017L00399/latest/text" } },
        { source: { label: "ACMA — Näin matkapuhelimet tavoittavat numeron 000 3G-verkon sulkemisen jälkeen", url: "https://www.acma.gov.au/ensuring-mobiles-can-reach-000-after-3g-shutdown" } },
      ],
      faq: [
        {
          q: "Voinko ostaa australialaisen SIM-kortin suomalaisella passilla?",
          a: "Kyllä. Omalla nimelläsi myönnetty passi on hyväksytty henkilöllisyysasiakirja prepaid-liittymää aktivoitaessa. Se ei saa olla vanhentunut.",
        },
        {
          q: "Toimiiko kotimaasta tuomani puhelin Australiassa?",
          a: `Useimmat uudemmat puhelimet toimivat, mutta 3G-verkko on suljettu. Vanhemmat 4G-puhelimet ja jotkin ulkomailta ostetut puhelimet eivät välttämättä pysty soittamaan tai tavoittamaan numeroa ${F.emergency} – pyydä operaattoria tarkistamaan puhelinmallisi.`,
        },
      ],
    },
    {
      slug: "pistorasiat-ja-sahko",
      enSlug: "power-plugs",
      added: ADDED,
      title: `Pistorasiat Australiassa: pistotyyppi I ja ${F.voltage} ${F.frequency}`,
      description: `Australiassa käytetään pistoketta, jossa on kaksi litteää piikkiä ylösalaisen V:n muodossa (tyyppi I), ja jännitettä ${F.voltage}, ${F.frequency}. Tarkista laturisi merkinnät.`,
      checked: CHECKED,
      practical: true,
      related: ["puhelin-ja-sim-kortti", "raha-ja-tipit", "saapuminen-australiaan"],
      blocks: [
        {
          p: `Australialaisiin pistorasioihin sopii pistoke, jossa on kaksi litteää metallipiikkiä ylösalaisen V:n muodossa, joskus kolmannen piikin kanssa keskellä. Tourism Australia kutsuu sitä nimellä «Type 1»; kansainvälisesti se tunnetaan yleensä tyyppinä I. Eurooppalaiset pyöreäpiikkiset pistokkeet eivät sovi ilman adapteria.`,
        },
        { h2: "Jännite" },
        {
          p: `Verkkojännite on ${F.voltage}, ${F.frequency} (Tourism Australia mainitsee myös vaihteluvälin 220–240 V). Useimmat puhelinten ja kannettavien tietokoneiden laturit on tehty 100–240 V:n jännitteelle ja toimivat pelkän pistokeadapterin kanssa. Tarkista merkinnät: jos ne eivät kata 230 V:a, tarvitset jännitemuuntajan, ei pelkkää adapteria.`,
        },
        { h2: "Mitä pakata" },
        {
          ul: [
            "Matka-adapteri tyypille I tai yleisadapteri",
            "Jännitemuuntaja vain laitteille, joita ei ole tehty 230 V:n jännitteelle",
          ],
        },
        { source: { label: "Tourism Australia — Hyödyllisiä vinkkejä Australian-matkalle", url: "https://www.australia.com/en-us/facts-and-planning/about-australia/useful-tips.html" } },
        { source: { label: "Tourism Australia — Australian-matkan pakkauslista", url: "https://www.australia.com/en/facts-and-planning/planning-tools/ultimate-australia-packing-list.html" } },
      ],
      faq: [
        {
          q: "Tarvitsenko adapterin Australiassa?",
          a: "Kyllä, jos pistokkeesi eivät ole australialaista tyyppiä, jossa on kaksi litteää piikkiä ylösalaisen V:n muodossa. Eurooppalaiset pyöreäpiikkiset pistokkeet vaativat adapterin.",
        },
        {
          q: "Tarvitsenko jännitemuuntajan?",
          a: `Vain laitteille, joita ei ole tehty ${F.voltage}:n jännitteelle. Laturit, joissa on merkintä 100–240 V, toimivat pelkän adapterin kanssa.`,
        },
      ],
    },
    {
      slug: "pyhapaivat-australia",
      enSlug: "public-holidays",
      added: ADDED,
      title: "Australian yleiset vapaapäivät 2026–2027: päivämäärät osavaltioittain",
      description:
        "Jokainen osavaltio päättää omista vapaapäivistään. Mitkä päivät ovat voimassa kaikkialla, mitkä vaihtelevat ja mitä se merkitsee matkallesi.",
      checked: CHECKED,
      practical: true,
      related: ["raha-ja-tipit", "autolla-ajo-australiassa", "saapuminen-australiaan"],
      blocks: [
        {
          p: `Yhteistä valtakunnallista luetteloa ei ole. Jokainen osavaltio ja territorio päättää itse yleisistä vapaapäivistään ja siitä, annetaanko korvaava vapaapäivä, kun pyhä osuu viikonlopulle. Alla olevat päivämäärät ovat liittovaltion työviranomaisen Fair Work Ombudsmanin julkaisemia.`,
        },
        { h2: "Vuoden 2026 jäljellä olevat vapaapäivät" },
        {
          ul: [
            "Pe 25. joulukuuta — Christmas Day (joulupäivä, kaikkialla)",
            "La 26. joulukuuta — Boxing Day (tapaninpäivä; South Australiassa: Proclamation Day holiday)",
            "Ma 28. joulukuuta — Boxing Dayn lisävapaapäivä useimmissa osavaltioissa ja territorioissa; Tasmaniassa varsinainen Boxing Day osuu tälle maanantaille",
          ],
        },
        { h2: "2027: kaikkialla voimassa olevat päivät" },
        {
          ul: [
            "Pe 1. tammikuuta — New Year's Day (uudenvuodenpäivä)",
            "Ti 26. tammikuuta — Australia Day",
            "Pe 26. maaliskuuta — Good Friday (pitkäperjantai)",
            "Ma 29. maaliskuuta — Easter Monday (2. pääsiäispäivä)",
            "La 25. joulukuuta — Christmas Day, lisävapaapäivänä ma 27. joulukuuta",
          ],
        },
        { h2: "2027: osavaltioiden väliset erot" },
        {
          ul: [
            "Pääsiäislauantaita (27. maaliskuuta) ja pääsiäispäivää (28. maaliskuuta) ei ole lueteltu Tasmanian osalta; Western Australia ei luettele pääsiäislauantaita",
            "Anzac Day osuu sunnuntaille 25. huhtikuuta. NSW ja WA lisäävät maanantain 26. huhtikuuta; ACT, NT ja Queensland viettävät sitä maanantaina 26. huhtikuuta; SA, Tasmania ja Victoria pitäytyvät sunnuntaissa",
            "King's Birthday on useimmissa osavaltioissa maanantaina 14. kesäkuuta – mutta Western Australiassa maanantaina 27. syyskuuta ja Queenslandissa maanantaina 4. lokakuuta",
            "Labour Day on osavaltiosta riippuen maaliskuussa (WA, Victoria, Tasmania), toukokuussa (Queensland, NT) tai lokakuussa (NSW, ACT, SA)",
            "Boxing Day on sunnuntaina 26. joulukuuta, ja useimmissa paikoissa lisävapaapäivä on tiistaina 28. joulukuuta; Tasmaniassa Boxing Day osuu tiistaille 28. joulukuuta",
          ],
        },
        {
          note: "Vuoden 2027 päivämäärät perustuvat Fair Work Ombudsmanin alustavaan julkaisuun. Victorian AFL Grand Finalia edeltävää perjantaita ei ole vielä vahvistettu. Joitakin alueellisia tai vain yhdessä kaupungissa voimassa olevia vapaapäiviä (esimerkiksi Show Days) ei ole tässä mukana.",
        },
        { h2: "Mitä se merkitsee matkailijalle" },
        {
          p: "Pankit ja virastot ovat kiinni. Kaupungeissa monet kaupat, kahvilat ja ravintolat ovat auki, osa pyhäpäivälisällä laskussa. Julkinen liikenne kulkee yleensä supistetulla aikataululla. Pitkät viikonloput ja joulusta tammikuuhun kestävä kesäloma ovat australialaisten omien matkojen sesonkia – varaa majoitus ja vuokra-auto hyvissä ajoin.",
        },
        { source: { label: "Fair Work Ombudsman — Yleiset vapaapäivät 2026", url: "https://www.fairwork.gov.au/employment-conditions/public-holidays/2026-public-holidays" } },
        { source: { label: "Fair Work Ombudsman — Yleiset vapaapäivät 2027", url: "https://www.fairwork.gov.au/employment-conditions/public-holidays/2027-public-holidays" } },
      ],
      faq: [
        {
          q: "Onko King's Birthday samana päivänä koko Australiassa?",
          a: "Ei. Useimmat osavaltiot viettävät sitä kesäkuun toisena maanantaina, mutta Western Australia syyskuun lopussa ja Queensland lokakuun alussa.",
        },
        {
          q: "Onko Boxing Day vapaapäivä kaikkialla?",
          a: "Kyllä, mutta South Australiassa sen nimi on Proclamation Day holiday, ja kun se osuu viikonlopulle, korvaava vapaapäivä vaihtelee osavaltioittain.",
        },
      ],
    },
    {
      slug: "autolla-ajo-australiassa",
      enSlug: "driving-in-australia",
      added: ADDED,
      title: "Autolla ajo Australiassa ulkomaisella ajokortilla: säännöt osavaltioittain",
      description: `Jokaisella osavaltiolla on omat sääntönsä: NSW sallii ulkomaisen ajokortin enintään ${F.driveNswMonths} kuukautta, NT ${F.driveNtMonths}. Jos ajokortti ei ole englanniksi: käännös tai IDP.`,
      checked: CHECKED,
      practical: true,
      related: ["pyhapaivat-australia", "hatanumerot-australia", "tupakka-vape-alkoholi"],
      blocks: [
        {
          p: `Australiassa on vasemmanpuoleinen liikenne. Liikenneympyröissä ajetaan myötäpäivään ja väistetään oikealta tulevaa liikennettä. Nopeusrajoitukset ilmoitetaan km/h: taajamissa 50 km/h, ellei toisin ole merkitty, muilla teillä yleensä 100 km/h ja joillakin pääteillä (highways) enintään 110 km/h.`,
        },
        { h2: "Ajokortit kuuluvat osavaltioille" },
        {
          p: "Matkailijoille ei ole yhteistä valtakunnallista sääntöä. Jokainen osavaltio ja territorio päättää, kuinka kauan matkailijat saavat ajaa ulkomaisella ajokortilla ja mitä heillä on oltava mukanaan. Tarkista jokaisen osavaltion säännöt, jonka alueella ajat – automatka voi kulkea usean osavaltion läpi.",
        },
        {
          ul: [
            `New South Wales: turistit ja tilapäiset vierailijat voivat ajaa voimassa olevalla ulkomaisella ajokortilla enintään ${F.driveNswMonths} kuukautta`,
            `Victoria: sallittu, jos olet asunut ja ajanut Victoriassa alle ${F.driveNswMonths} kuukautta ensimmäisestä saapumisesta laskien`,
            `Northern Territory: enintään ${F.driveNtMonths} kuukautta matkailijoille ja uusille asukkaille`,
            "Queensland, Western Australia, South Australia, Tasmania ja ACT: matkailijat voivat ajaa voimassa olevalla ulkomaisella ajokortilla; virallisilla sivuilla ei mainita matkailijoille kiinteää määräaikaa",
          ],
        },
        {
          note: "Kolmen kuukauden määräajat, joista voi lukea Queenslandin, NSW:n, WA:n ja ACT:n osalta, koskevat Australian kansalaisia sekä pysyvän viisumin tai oleskeluviisumin haltijoita, eivät turisteja.",
        },
        { h2: "Jos ajokorttisi ei ole englanniksi" },
        {
          p: "Pidä mukana ajokortin englanninkielinen käännös tai kansainvälinen ajokortti (IDP, International Driving Permit) varsinaisen ajokortin lisäksi. Yksityiskohdat vaihtelevat: Northern Territory suosittelee hankkimaan IDP:n ennen matkaa tai virallisen käännöksen valtuutetulta NT-kääntäjältä; Queensland edellyttää hyväksyttyä englanninkielistä käännöstä. IDP ei koskaan korvaa kansallista ajokorttia – pidä mukana molemmat.",
        },
        { h2: "Ennen kuin lähdet ajamaan" },
        {
          ul: [
            "Pidä ajokortti aina mukana ajaessasi",
            "Ajokortin on oltava voimassa ja kelvollinen ajamasi ajoneuvoluokan kuljettamiseen",
            `Promilleraja on veren alkoholipitoisuus ${BAC} (vastaa 0,5 promillea)`,
            "Etäisyydet paikkojen välillä ovat suuria – suunnittele tankkaus- ja taukopysähdykset",
          ],
        },
        { source: { label: "Transport for NSW — Vierailu ulkomailta", url: "https://www.nsw.gov.au/driving-boating-and-transport/driving-nsw/driver-and-rider-licences/visiting-or-moving-to-nsw/visiting-from-overseas-or-interstate" } },
        { source: { label: "VicRoads — Ajaminen ulkomaisella ajokortilla", url: "https://www.vicroads.vic.gov.au/licences/convert-your-licence/driving-with-your-overseas-licence" } },
        { source: { label: "Queensland Government — Ajaminen Queenslandissa ulkomaisella ajokortilla", url: "https://www.qld.gov.au/transport/licensing/driver-licensing/overseas/driving" } },
        { source: { label: "NT Government — Ajokorttisäännöt matkailijoille", url: "https://nt.gov.au/driving/licence/new-nt-residents-and-visitors/driver-licence-rules-for-new-nt-residents-and-visiting-drivers" } },
        { source: { label: "Tourism Australia — Autolla ajo Australiassa", url: "https://www.australia.com/en/facts-and-planning/getting-around/driving-in-australia.html" } },
      ],
      faq: [
        {
          q: "Tarvitsenko kansainvälisen ajokortin Australiassa?",
          a: "Jos ajokorttisi on englanniksi, yleensä et. Muussa tapauksessa mukana on oltava englanninkielinen käännös tai IDP ajokortin lisäksi. Tarkka sääntö riippuu osavaltiosta.",
        },
        {
          q: "Kuinka kauan voin ajaa suomalaisella ajokortillani?",
          a: `Se riippuu osavaltiosta: enintään ${F.driveNswMonths} kuukautta NSW:ssä, alle ${F.driveNswMonths} kuukauden oleskelun ajan Victoriassa, enintään ${F.driveNtMonths} kuukautta NT:ssä. Muut osavaltiot eivät ilmoita matkailijoille kiinteää määräaikaa.`,
        },
      ],
    },
    /* ── Alkuperäiseen lisätty 2026-11-15 (englanniksi: major-airports / public-transport). Tarkistettu 15. marraskuuta 2026. ── */
    {
      slug: "lentoasemat-australia",
      enSlug: "major-airports",
      added: ADDED,
      title: "Saapuminen Sydneyn, Melbournen ja Brisbanen lentoasemille: mitä lentoasemat kertovat",
      description:
        "Kansainvälisestä terminaalista kaupunkiin: Sydney, Melbourne, Brisbane ja Western Sydney International – lentoasemien ja liikenneviranomaisten tietojen mukaan.",
      checked: CHECKED_NOV,
      practical: true,
      related: ["julkinen-liikenne", "smartgate-australia", "kysymykset-rajalla", "saapuminen-australiaan"],
      blocks: [
        {
          p: `Laskeuduitpa mille lentoasemalle tahansa, rajan vaiheet ovat samat: passintarkastus (SmartGate tai virkailija), sitten matkatavarat ja sen jälkeen bioturvallisuus- ja tullitarkastus. ABF kuvaa SmartGate-portteja porteiksi, jotka «use facial recognition technology and your passport to check your identity and process you through Passport Control» – eli käyttävät kasvojentunnistusta ja passiasi henkilöllisyytesi tarkistamiseen ja ohjaavat sinut passintarkastuksen läpi. Ero on matkassa kaupunkiin. Tällä sivulla kerrotaan vain se, mitä lentoasemien ylläpitäjät ja osavaltioiden liikenneviranomaiset itse julkaisevat.`,
        },
        { h2: "Sydney (SYD)" },
        {
          ul: [
            "Sydney Airportin mukaan lentoasema sijaitsee 8 km:n päässä keskustasta (CBD), ja sinne pääsee junalla, bussilla, taksilla ja kyytipalveluilla. Kansainväliset lennot käyttävät terminaalia T1 International.",
            "Rautatieasemat ovat terminaalien alla. Linjan T8 Airport & South junat kulkevat päivittäin kello 5:n ja keskiyön välillä.",
            "Lentoaseman asemilla asemat yksityisesti omistava yhtiö perii lipun hinnan lisäksi asemamaksun (station access fee). Sitä ei lasketa Opalin päivä-, viikko- tai perjantai/viikonloppukattoon.",
            `Kotimaan ja kansainvälisen lentoaseman aseman välillä asemamaksu on ${F.sydneyStationFeeDomIntl} lipun hinnan lisäksi. Kotimaan ja kansainvälisen terminaalin väliseen siirtymiseen Transport for NSW neuvoo käyttämään T8-junaa tai bussia 420.`,
            `Kun ostat tai lataat Opal-kortin lentoaseman asemalla, vähimmäissumma on ${F.opalAirportMinTopUp}. Opalin 60 minuutin vaihtoetu ei ole voimassa Sydney Airportin asemilla.`,
            "Aikuisten lipun voi maksaa lähimaksua tukevalla luotto- tai debit-kortilla ilman ennakkorekisteröintiä.",
          ],
        },
        { source: { label: "Sydney Airport", url: "https://www.sydneyairport.com.au/" } },
        { source: { label: "Transport for NSW — Getting to and from Sydney Airport", url: "https://transportnsw.info/travel-info/airport-travel/getting-to-from-sydney-airport" } },
        { h2: "Western Sydney International (WSI)" },
        {
          p: `Transport for NSW ilmoittaa lentoaseman avauspäiväksi sunnuntain 25. lokakuuta 2026. Viranomaisen mukaan WSI:lle ei toistaiseksi ole suoraa junayhteyttä. Maksuton WSI Link -bussi kulkee ${F.wsiLinkEveryMinutes} minuutin välein St Marysin aseman ja lentoaseman välillä, sunnuntaista torstaihin kello 4.30:stä keskiyöhön sekä perjantaisin ja lauantaisin kello 4.30:stä kello 1:een. Lentoasemalle vievä Sydney Metro -linja on vielä rakenteilla, eikä WSI:llä ole kiinteitä taksihintoja.`,
        },
        {
          p: "Australian Border Force tarjoaa Australia Travel Declaration -verkkolomakkeen, joka ABF:n mukaan on «only available for flights arriving at Western Sydney International Airport» – eli käytettävissä vain Western Sydney International Airportille laskeutuvilla lennoilla. Jos laskeudut muulle australialaiselle lentoasemalle, lomaketta ei täytetä.",
        },
        {
          note: "Emme ole voineet vahvistaa WSI:n nykyistä toimintaa lentoaseman omalta verkkosivulta. Kysy lentoyhtiöltä ja lentoasemalta ennen matkaa.",
        },
        { source: { label: "Transport for NSW — Getting to and from Western Sydney International Airport", url: "https://transportnsw.info/travel-info/airport-travel/getting-to-from-western-sydney-international-airport-wsi" } },
        { source: { label: "Australian Border Force — Australia Travel Declaration", url: "https://www.abf.gov.au/entering-and-leaving-australia/australia-travel-declaration" } },
        { h2: "Melbourne (MEL)" },
        {
          ul: [
            "Melbourne Airportin mukaan lentoasemalta on yhteys keskustaan ja ympäristöön säännöllisillä julkisilla bussilinjoilla, SkyBusilla sekä alueellisilla busseilla ja tilausajobusseilla.",
            "Lentoaseman mukaan keskusta on noin 30 minuutin taksimatkan päässä. Älä hyväksy taksitarjouksia terminaalien 1, 2 ja 4 osoitettujen taksitolppien ulkopuolella.",
          ],
        },
        { source: { label: "Melbourne Airport — Getting to and from the airport", url: "https://www.melbourneairport.com.au/getting-to-from-the-airport" } },
        { h2: "Brisbane (BNE)" },
        {
          ul: [
            "Laskeutumisen jälkeen mennään maahantulo- ja passintarkastukseen, joko SmartGatelle tai virkailijalle.",
            "Jokainen matkustaja saa Passport Control -lipukkeen, joka näytetään bioturvallisuus- ja tullivirkailijoille ennen terminaalista poistumista.",
            "Brisbane Airport muistuttaa, että tietyt tavarat on ilmoitettava Incoming Passenger Cardissa ja että ilmoittamatta jättäminen voi johtaa sakkoihin.",
            "Airtrainille mennään hissillä tasolle 3, terminaalista ulos ja sillan yli asemalle. Junat kulkevat ruuhka-aikoina 15 minuutin ja muulloin 30 minuutin välein.",
            "Taksit kulkevat ympäri vuorokauden saapuvien tieltä tasolla 2 olevalta taksitolpalta.",
          ],
        },
        { source: { label: "Brisbane Airport — International arrivals", url: "https://www.bne.com.au/passenger/passenger-information/international-arrivals" } },
        { source: { label: "Australian Border Force — SmartGates on arrival", url: "https://www.abf.gov.au/entering-and-leaving-australia/smartgates/arrivals" } },
        {
          note: "Perth, Adelaide, Cairns, Gold Coast, Darwin, Hobart ja Canberra eivät ole mukana, koska emme ole voineet tarkistaa niiden virallisia sivuja. Käytä kyseisen lentoaseman ylläpitäjän verkkosivua.",
        },
      ],
    },
    {
      slug: "julkinen-liikenne",
      enSlug: "public-transport",
      added: ADDED,
      title: "Julkinen liikenne Sydneyssä, Kaakkois-Queenslandissa ja Perthissä: Opal, go card, SmartRider",
      description:
        "Jokaisella australialaisella kaupungilla on oma lippujärjestelmänsä. Näin matkailijat maksavat Sydneyssä (Opal), Kaakkois-Queenslandissa (go card) ja Perthissä (SmartRider).",
      checked: CHECKED_NOV,
      practical: true,
      related: ["lentoasemat-australia", "autolla-ajo-australiassa", "raha-ja-tipit", "saapuminen-australiaan"],
      blocks: [
        {
          p: "Australiassa ei ole valtakunnallista matkakorttia. Jokainen osavaltio ylläpitää omaa järjestelmäänsä omine sääntöineen, eikä yhden kaupungin kortti toimi toisessa. Tämä sivu kattaa ne kolme järjestelmää, joiden viralliset sivut olemme voineet tarkistaa: Sydney ja New South Wales, Kaakkois-Queensland sekä Perth.",
        },
        { h2: "Sydney ja NSW – Opal" },
        {
          ul: [
            "Opal on Sydneyn, Blue Mountainsin, Central Coastin, Hunterin ja Illawarran alueen julkisen liikenteen lippujärjestelmä.",
            "Matka leimataan alussa ja lopussa (tap on, tap off) Opal-kortilla tai useimpien lipputyyppien osalta lähimaksua tukevalla luotto- tai debit-kortilla (American Express, Mastercard, Visa). Käytä samaa korttia tai laitetta koko matkan ajan.",
            "Lähimaksu maksaa saman Opal-hinnan ja antaa samat Opal-edut.",
            "Ilman Opal-korttia tai lähimaksua tarvitaan Opal Single Trip Ticket, jota on saatavilla vain metroon, junaan, lauttaan ja pikaraitiovaunuun.",
            "Aikuiset saavat $2 alennuksen jokaisesta kulkuneuvon vaihdosta saman matkan aikana, ja ruuhka-aikojen ulkopuolella hinnat ovat 30 % edullisemmat.",
            "Pidä kortit lompakossa erillään: Transport for NSW varoittaa «card clash» -ilmiöstä, jossa lukija rekisteröi väärän kortin.",
          ],
        },
        {
          note: "Sydney Airportin asemilla peritään lipun hinnan lisäksi erillinen asemamaksu – katso lentoasemia käsittelevä sivu.",
        },
        { source: { label: "Transport for NSW — Opal", url: "https://transportnsw.info/tickets-fares/opal" } },
        { source: { label: "Transport for NSW — Fares", url: "https://transportnsw.info/tickets-fares/fares" } },
        { source: { label: "Transport for NSW — Contactless payments", url: "https://transportnsw.info/tickets-fares/contactless-payments" } },
        { h2: "Kaakkois-Queensland – go card (Translink)" },
        {
          ul: [
            `Translinkin mukaan kaikilla linjoilla on käytössä yhtenäinen hinta, ${SEQ_FLAT_FARE}, matkan pituudesta ja maksutavasta riippumatta.`,
            "Go card käy kaikissa Translinkin busseissa, junissa (Airtrain mukaan lukien), lautoissa ja raitiovaunuissa Suur-Brisbanen, Ipswichin, Moreton Bayn, Redlandsin, Sunshine Coastin ja Gold Coastin alueella. Airtrainilla ovat voimassa Airtrainin omat hinnat.",
            "Lähimaksu hyväksytään kaikissa Kaakkois-Queenslandin junissa, raitiovaunuissa, lautoissa ja busseissa.",
            `Jos unohdat leimata matkan alussa tai lopussa, sinulta voidaan veloittaa vakiohinta ${F.seqDefaultFare}.`,
            "Apple Pay, Samsung Pay ja Google Pay katsotaan eri maksuvälineiksi kuin niiden taustalla oleva fyysinen kortti – leimaa siksi matkan alussa ja lopussa samalla maksuvälineellä.",
            "Translink ei omien tietojensa mukaan koskaan lähetä huomautuksia tai sakkoja tekstiviestillä.",
          ],
        },
        { source: { label: "Translink — go card", url: "https://translink.com.au/tickets-and-fares/go-card" } },
        { source: { label: "Translink — Contactless payments", url: "https://translink.com.au/tickets-and-fares/contactless-payments" } },
        { h2: "Perth – SmartRider (Transperth)" },
        {
          ul: [
            "SmartRider on Transperthin ladattava sirullinen matkakortti. Myös lähimaksua tukevat pankkikortit hyväksytään tavallisella käteishinnalla; alennukset eivät koske lähimaksua.",
            "Go-Anywhere-hinta kattaa matkat koko verkossa kolmen tunnin sisällä, ja SmartRider- ja lähimaksuhinnoilla on automaattisesti tämän summan suuruinen katto.",
            "Sunnuntaisin SmartRider-käyttäjät ja lähimaksulla maksavat matkustajat matkustavat maksutta.",
            "Transperthin busseissa kuljettajat eivät ota vastaan käteistä.",
            "Transperth liikennöi lentoasemalle Airport Line -linjaa.",
          ],
        },
        { source: { label: "Transperth — What is SmartRider", url: "https://www.transperth.wa.gov.au/SmartRider/What-is-SmartRider" } },
        { source: { label: "Transperth — Fares", url: "https://www.transperth.wa.gov.au/Tickets-Fares/Fares" } },
        {
          note: "Ei käsitelty: Melbourne (myki) ja Adelaide (metroCARD), koska emme ole voineet lukea niiden virallisia sivuja, eikä hintoja, joita emme ole voineet vahvistaa. Katso tiedot kyseisen liikenneviranomaisen verkkosivulta.",
        },
      ],
    },
  ],
};
