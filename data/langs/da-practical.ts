import { FACTS as F } from "./_schema";
import type { PracticalPack } from "./_schema";

/**
 * デンマーク語 – 入国後の実用ページ（data/pages-practical.ts / de-practical.ts の翻訳、2026-12-19）。
 * 読者: デンマーク旅券の保有者（eVisitor 対象国＝申請可）。文体: du（現代デンマーク語の標準。De は使わない）。
 * ⚠️ 数値は F 経由のみ。事実は変えず言語だけ変える。
 * ⚠️ デンマークは豪州と Reciprocal Health Care Agreement を結んでいない（対象11か国に含まれない）→ 健康ページの結論は「協定なし＝旅行保険を推奨」。
 *    デンマークの健康保険証（sundhedskort / EHIC）で豪州の医療がカバーされるとは書かない。
 * ⚠️ ドイツ/オーストリア/スイス固有の記述は削除・中立化済み。IPC 見本・SmartGate 画面の言語一覧にデンマーク語は無い（英語原文どおり、追記しない）。
 */

const CHECKED = "12. oktober 2026";
/** Kontroldato for siderne tilføjet 2026-11-15 (på engelsk: 15 November 2026) */
const CHECKED_NOV = "15. november 2026";
/** Dansk visning af F.seqFlatFare („50 cent”) */
const SEQ_FLAT_FARE = "50 cent";
/** Dansk decimalkomma for promillegrænsen (fra F.bacLimit) */
const BAC = String(F.bacLimit).replace(".", ",");
const ADDED = "2026-12-19";

export const daPractical: PracticalPack = {
  ui: { faq: "Ofte stillede spørgsmål", source: "Kilde", related: "Flere emner" },
  articles: [
    {
      slug: "ankomst-til-australien",
      enSlug: "arriving-in-australia",
      added: ADDED,
      title: "Ankomst til Australien: praktisk guide for rejsende med eVisitor",
      description:
        "Visummet får dig om bord på flyet. Det, der kommer bagefter – SmartGate, kontanter, momsrefusion, sundhed, bilkørsel og nødsituationer – kontrolleret mod officielle kilder.",
      checked: CHECKED,
      practical: false,
      related: ["smartgate-australien", "penge-og-drikkepenge", "sundhed-for-besoegende"],
      blocks: [
        {
          p: `Dit eVisitor (eller en ETA, hvis dit pas ikke er på eVisitor-listen) svarer kun på ét spørgsmål: om du må rejse til Australien og blive i op til ${F.stayMonths} måneder ad gangen. Hvad der sker i lufthavnen, hvad du må have med, hvordan du betaler, og hvad du gør, hvis noget går galt, står der ikke noget om. Det handler disse sider om. Hver side er kontrolleret mod den ansvarlige australske myndighed og linker til den.`,
        },
        { h2: "Ved grænsen" },
        { links: ["lufthavne-australien", "smartgate-australien", "spoergsmaal-ved-graensen", "biosikkerhed-australien", "toldfrie-kvoter", "medicin-paa-rejsen", "transit-gennem-australien"] },
        { h2: "Penge" },
        { links: ["penge-og-drikkepenge", "momsrefusion-trs"] },
        { h2: "Transport og forbindelse" },
        { links: ["offentlig-transport", "bilkoersel-i-australien", "mobil-og-sim-kort", "stikkontakter-og-stroem", "helligdage-australien"] },
        { h2: "Sundhed og sikkerhed" },
        { links: ["sundhed-for-besoegende", "alarmnumre-australien", "rygning-vape-alkohol"] },
        { h2: "Hjemrejse" },
        { links: ["vaesker-i-haandbagage", "evisitor-gyldighed-og-ophold", "udrejse-og-genindrejse"] },
        {
          note: "Der findes ikke ét landsdækkende system for offentlig transport – hver by har sit eget kort og sine egne takstregler. Vores side om offentlig transport dækker Sydney, det sydøstlige Queensland og Perth. Skal du til Melbourne, Adelaide eller andre byer, så tjek hos transportmyndigheden i den by, du besøger.",
        },
      ],
    },
    {
      slug: "smartgate-australien",
      enSlug: "smartgate-australia",
      added: ADDED,
      title: `SmartGate i Australien: hvem kan bruge det (fra ${F.smartgateMinAge} år), og hvad du stadig skal have`,
      description: `Ankomst-SmartGates er i en ABF-forsøgsordning åbne for rejsende fra ${F.smartgateMinAge} år med et hvilket som helst gyldigt pas. Indrejsekortet på papir skal stadig udfyldes.`,
      checked: CHECKED,
      practical: true,
      related: ["ankomst-til-australien", "medicin-paa-rejsen", "vaesker-i-haandbagage"],
      blocks: [
        {
          p: `SmartGates er Australian Border Forces (ABF) automatiske paskontrol-sluser i de store internationale lufthavne i Australien. Ved ankomst læser slusen dit pas, tager et foto og sammenligner dit ansigt med passet. Går det igennem, udskriver den en billet, og du går videre.`,
        },
        { h2: "Hvem kan bruge ankomst-SmartGates" },
        {
          ul: [
            "Du rejser på et gyldigt pas",
            `Du er mindst ${F.smartgateMinHeight} høj`,
            `Du er mindst ${F.smartgateMinAge} år`,
            `Børn under ${F.smartgateAccompanyUnder} år skal ledsages af en forælder eller værge`,
          ],
        },
        {
          p: `Indtil for nylig skulle man have et elektronisk pas (med chip-symbolet på forsiden). ABF tester i øjeblikket ankomst-SmartGates med alle pas, så også et pas uden chip kan fungere. ABF offentliggør ikke en liste over nationaliteter: kriterierne ovenfor gælder passet og den rejsende, ikke det land, der har udstedt passet.`,
        },
        {
          note: `Dit eVisitor og SmartGate er to forskellige ting. Visummet giver dig lov til at gå om bord og rejse ind; SmartGate er blot den måde, dit pas bliver kontrolleret på. At bruge slusen ændrer ikke dine visumbetingelser.`,
        },
        { h2: "Incoming Passenger Card gælder stadig" },
        {
          p: `De fleste passagerer skal udfylde et indrejsekort på papir, Incoming Passenger Card (IPC). Det deles ud i flyet eller i terminalen og skal udfyldes på engelsk. ABF offentliggør oversatte eksempler på kortet – blandt andet på tysk, fransk, hollandsk, italiensk, spansk, koreansk og kinesisk – så du kan forstå spørgsmålene, men det kort, du afleverer, besvarer du på engelsk.`,
        },
        {
          p: `Ved udgangen giver du din SmartGate-billet og dit Incoming Passenger Card til en betjent fra Border Force eller biosikkerhedskontrollen. Australia Travel Declaration er et digitalt alternativ: Ifølge ABF (pr. 15. november 2026) er webformularen kun tilgængelig for fly, der lander i Western Sydney International Airport; lander du i en anden australsk lufthavn, skal du ikke udfylde den. Tjek ABF's side for din ankomstlufthavn.`,
        },
        { source: { label: "Australian Border Force — Australia Travel Declaration", url: "https://www.abf.gov.au/entering-and-leaving-australia/australia-travel-declaration" } },
        { h2: "Sprog på skærmene" },
        {
          p: `Skærmene på ankomst-SmartGates er på engelsk med ${F.smartgateArrivalLanguages} andre sprog at vælge imellem, herunder tysk, hollandsk, fransk, italiensk, spansk, koreansk samt forenklet og traditionelt kinesisk. Afrejse-SmartGates viser engelsk, japansk, koreansk og mandarin.`,
        },
        { h2: "Ved udrejse" },
        {
          p: `Alle rejsende med et gyldigt maskinlæsbart pas kan bruge afrejse-SmartGates. Det gælder dog ikke, hvis du rejser med en person, der har brug for hjælp til at følge instruktionerne – for eksempel en baby eller et lille barn.`,
        },
        { source: { label: "Australian Border Force (ABF) — Hvem kan bruge ankomst-SmartGates", url: "https://www.abf.gov.au/entering-and-leaving-australia/smartgate/arrivals/who-can-use-smartgates" } },
        { source: { label: "Australian Border Force (ABF) — SmartGates ved udrejse", url: "https://www.abf.gov.au/entering-and-leaving-australia/smartgate/departures" } },
        { source: { label: "Australian Border Force (ABF) — Incoming Passenger Card", url: "https://www.abf.gov.au/entering-and-leaving-australia/crossing-the-border/at-the-border/incoming-passenger-card-(ipc)" } },
      ],
      faq: [
        {
          q: "Kan danskere bruge SmartGate?",
          a: `ABF offentliggør ikke en liste over nationaliteter. Ankomst-SmartGates er åbne for rejsende med gyldigt pas, som er mindst ${F.smartgateMinAge} år og ${F.smartgateMinHeight} høje; ABF tester i øjeblikket slusen med alle pas.`,
        },
        {
          q: "Skal jeg også udfylde Incoming Passenger Card, hvis jeg bruger SmartGate?",
          a: "Ja. Du afleverer din SmartGate-billet sammen med det udfyldte Incoming Passenger Card ved udgangen. Kortet skal udfyldes på engelsk.",
        },
        {
          q: "Kan mit barn på fem år bruge SmartGate?",
          a: `Nej. Rejsende skal være mindst ${F.smartgateMinAge} år for at bruge ankomst-SmartGates. Familier med yngre børn bliver ekspederet af en betjent.`,
        },
      ],
    },
    {
      slug: "vaesker-i-haandbagage",
      enSlug: "airport-security-liquids",
      added: ADDED,
      title: `Væsker på fly fra Australien: ${F.lagsContainer}-reglen og grænsen for pulver`,
      description: `Internationale fly fra Australien: væsker, spraydåser og geler i beholdere på højst ${F.lagsContainer} i én gennemsigtig pose. Også pulver er begrænset.`,
      checked: CHECKED,
      practical: true,
      related: ["momsrefusion-trs", "medicin-paa-rejsen", "ankomst-til-australien"],
      blocks: [
        {
          p: `Australien begrænser væsker, spraydåser, geler og visse pulvere i håndbagagen på internationale fly. Grænserne gælder ikke for indchecket bagage og de fleste indenrigsfly.`,
        },
        { h2: "Hvornår grænserne gælder" },
        {
          ul: [
            "Når du forlader Australien med et internationalt fly",
            "Når du skifter fly i Australien på vej fra ét land til et andet",
            "På indenrigsdelen af en flyvning, der afgår fra en international terminal i Australien",
            "Før du går om bord på et fly til Australien ved dets sidste stop inden Australien",
          ],
        },
        { h2: "Væsker, spraydåser og geler" },
        {
          ul: [
            `Hver beholder må højst rumme ${F.lagsContainer} (eller 100 g) – en større beholder er ikke tilladt, heller ikke selv om den kun er delvist fyldt`,
            `Alle beholdere skal kunne være i én gennemsigtig plastpose, der kan lukkes igen, og hvis fire sider tilsammen højst måler ${F.lagsBagPerimeterCm} cm (for eksempel 20 × 20 cm)`,
            "Én pose pr. person; du må medbringe poser for personer i din varetægt, også børn",
            "Spraydåser skal have hætte eller lås",
          ],
        },
        {
          p: `Smørepålæg og bløde fødevarer tæller som væsker eller geler. Den officielle liste nævner Vegemite, jordnøddesmør, honning og yoghurt – souvenirs, som rejsende ofte bliver stoppet med i sikkerhedskontrollen.`,
        },
        { h2: "Pulver" },
        {
          p: `Uorganiske pulvere – for eksempel salt, saltskrub, sand og visse former for talkum – skal være i beholdere på højst ${F.powderLimit}, og den samlede mængde pr. person må ikke overstige ${F.powderLimit}. Organiske pulvere som modermælkserstatning, kaffe, proteinpulver, mel, krydderier og sukker er ikke begrænset. Du kan blive bedt om at vise pulver separat i kontrollen.`,
        },
        { h2: "Undtagelser" },
        {
          ul: [
            "Babyprodukter i rimelige mængder",
            "Receptpligtig og håndkøbsmedicin, som du skal bruge under flyvningen – du kan blive bedt om dokumentation, for eksempel en lægeerklæring",
            "Medicinsk udstyr og medicinske hjælpemidler",
          ],
        },
        { h2: "Duty-free" },
        {
          p: `Duty-free-væsker købt i lufthavnen skal blive i den forseglede, manipulationssikre pose, de blev pakket i, sammen med kvitteringen.`,
        },
        { source: { label: "Department of Home Affairs (TravelSECURE) — Hvad du må og ikke må medbringe", url: "https://www.homeaffairs.gov.au/about-us/what-we-do/travelsecure/security-screening-at-airports/what-you-can-and-cant-bring" } },
      ],
      faq: [
        {
          q: "Gælder væskegrænserne også på indenrigsfly i Australien?",
          a: "Ikke på de fleste indenrigsfly. De gælder dog på indenrigsdelen af en flyvning, der afgår fra en international terminal.",
        },
        {
          q: "Må jeg have et glas Vegemite i håndbagagen?",
          a: `Kun i en beholder på højst ${F.lagsContainer} i din væskepose. Større glas skal i den indcheckede bagage.`,
        },
        {
          q: "Er modermælkserstatning begrænset?",
          a: "Modermælkserstatning i pulverform er et organisk pulver og er ikke begrænset. Babyprodukter i rimelige mængder er undtaget fra væskegrænserne.",
        },
      ],
    },
    {
      slug: "penge-og-drikkepenge",
      enSlug: "money-and-tipping",
      added: ADDED,
      title: "Penge i Australien: kontanter, kortgebyrer, GST og drikkepenge",
      description: `Priserne er inklusive ${F.gstPercent} % GST, kortgebyrer er forbudt fra 1. oktober 2026, og drikkepenge er frivillige. Kontanter fra ${F.cashReportThreshold} skal anmeldes.`,
      checked: CHECKED,
      practical: true,
      related: ["momsrefusion-trs", "mobil-og-sim-kort", "helligdage-australien"],
      blocks: [
        {
          p: `I Australien betaler man med australske dollar (AUD). Der er nogle regler, du bør kende, før du betaler for noget – og en af dem er ændret for nylig.`,
        },
        { h2: "Prisen på skiltet er inklusive skat" },
        {
          p: `Goods and Services Tax (GST, svarende til moms) er ${F.gstPercent} %, og butikker skal vise en samlet pris inklusive GST. Det, du ser, er det, du betaler ved kassen.`,
        },
        { h2: "Ikke flere kortgebyrer" },
        {
          p: `Fra 1. oktober 2026 må butikker ikke længere opkræve gebyr for betaling med Visa, Mastercard, American Express eller eftpos – uanset om det er kredit-, debet- eller forudbetalt kort. Før denne dato lagde mange caféer og taxaer en procentsats oven i ved kortbetaling. Bliver du stadig opkrævet et kortgebyr, er det værd at spørge ind til det.`,
        },
        {
          note: "Weekend- og helligdagstillæg er noget andet og er stadig tilladt – nogle caféer og restauranter lægger lidt oven i prisen om søndagen og på helligdage. Din egen bank kan desuden opkræve et gebyr for brug i udlandet; det er en sag mellem dig og din bank.",
        },
        { h2: "Drikkepenge" },
        {
          p: `Ifølge Tourism Australia er drikkepenge frivillige og forventes de fleste steder ikke. På finere restauranter er omkring 10 % for god service almindeligt. Giver du ikke drikkepenge på en café eller i en taxa, fornærmer du ingen.`,
        },
        { h2: `Kontanter fra ${F.cashReportThreshold} skal anmeldes` },
        {
          p: `Der er ingen øvre grænse for, hvor mange penge du må tage med ind i eller ud af Australien. Har du derimod kontanter og betalingsmidler som rejsechecks, checks eller postanvisninger – i en hvilken som helst valuta – til en samlet værdi af ${F.cashReportThreshold} eller mere, skal du anmelde det både ved ind- og udrejse.`,
        },
        {
          ul: [
            "Anmeld det online via AUSTRAC-formularen før toldkontrollen, og gem bekræftelsen",
            "Kan du ikke bruge onlineformularen, kan du få en papirformular hos Border Force eller politiet",
            "Spørgsmål 5 på Incoming Passenger Card spørger om det samme",
            "Anmeldelsen er gratis. Det er ulovligt at dele kontanter op mellem flere rejsende for at holde sig under grænsen",
          ],
        },
        { source: { label: "AUSTRAC — Penge over internationale grænser", url: "https://www.austrac.gov.au/individuals/moving-money-across-international-borders" } },
        { source: { label: "ACCC — Kortgebyrer (card surcharges)", url: "https://www.accc.gov.au/consumers/pricing/card-surcharges" } },
        { source: { label: "Tourism Australia — Vigtige fakta om Australien", url: "https://www.australia.com/en/facts-and-planning/about-australia/key-facts-about-australia.html" } },
      ],
      faq: [
        {
          q: `Er det forbudt at tage ${F.cashReportThreshold} eller mere med til Australien?`,
          a: `Nej. Der er ingen øvre grænse. Beløb fra ${F.cashReportThreshold} i kontanter og tilsvarende betalingsmidler skal blot anmeldes.`,
        },
        {
          q: "Må butikker stadig opkræve gebyr for kortbetaling?",
          a: `Ikke for Visa, Mastercard, American Express og eftpos fra 1. oktober 2026. Weekend- og helligdagstillæg er noget andet og er stadig tilladt.`,
        },
        {
          q: "Skal jeg give drikkepenge i Australien?",
          a: "Det er frivilligt. På finere restauranter er omkring 10 % almindeligt; andre steder forventes det ikke.",
        },
      ],
    },
    {
      slug: "momsrefusion-trs",
      enSlug: "tourist-refund-scheme",
      added: ADDED,
      title: `Tourist Refund Scheme (TRS): få GST tilbage ved udrejse (fra ${F.trsMinSpend})`,
      description: `Fra ${F.trsMinSpend} hos én forhandler inden for ${F.trsDays} dage før afrejse, varerne med dig, ansøgning i lufthavnen senest ${F.trsCutoffMinutes} minutter før afgang.`,
      checked: CHECKED,
      practical: true,
      related: ["penge-og-drikkepenge", "vaesker-i-haandbagage", "ankomst-til-australien"],
      blocks: [
        {
          p: `Besøgende kan få GST – og for vin Wine Equalisation Tax (WET) – tilbage på varer, de køber i Australien og tager med ud af landet. Tourist Refund Scheme (TRS) administreres af Australian Border Force i lufthavnen på din afrejsedag.`,
        },
        { h2: "Betingelserne" },
        {
          ul: [
            `Du har brugt ${F.trsMinSpend} eller mere (inklusive GST) hos én virksomhed – ét ABN (australsk virksomhedsnummer). Det kan være flere fakturaer fra samme virksomhed`,
            `Du har købt varerne inden for ${F.trsDays} dage før din udrejse`,
            "Du har de originale skattefakturaer (tax invoices). Fakturaer på AUD 1,000 eller mere skal være udstedt i dit navn",
            "Du har varerne med dig ved udrejsen – de må ikke sendes med post eller fragt",
          ],
        },
        { h2: "Ansøgning i lufthavnen" },
        {
          p: `På afrejsedagen viser du pas, boardingkort, varerne og de originale fakturaer ved TRS-skranken senest ${F.trsCutoffMinutes} minutter før planlagt afgang. ABF anbefaler at være der ${F.trsArriveMinutes} minutter før afgang, fordi køerne kan være lange i travle perioder.`,
        },
        {
          ul: [
            "Du kan ikke ansøge online, før afrejsedagen eller i en indenrigslufthavn",
            "Der udbetales ikke kontanter – pengene går til et kreditkort (Amex, Diners, JCB, Mastercard, UnionPay eller Visa) eller en australsk bankkonto, normalt inden for 60 dage",
            "Den officielle TRS-app gemmer dine oplysninger og fakturaer som en QR-kode, så det går hurtigere i køen; den erstatter ikke den personlige ansøgning",
          ],
        },
        { h2: "Hvad der ikke refunderes" },
        {
          ul: [
            "Tjenesteydelser – overnatning, ture, taxa, lejebil",
            "Varer, der helt eller delvist er forbrugt i Australien, herunder mad, drikkevarer, parfume og kosttilskud",
            "Alkohol bortset fra vin under 22 % alkohol samt tobak",
            "Gavekort og vouchers samt varer, du får sendt hjem",
          ],
        },
        { source: { label: "Australian Border Force (ABF) — Tourist Refund Scheme", url: "https://www.abf.gov.au/entering-and-leaving-australia/tourist-refund-scheme" } },
        { source: { label: "Australian Border Force (ABF) — Sådan ansøger du", url: "https://www.abf.gov.au/entering-and-leaving-australia/tourist-refund-scheme/making-the-claim" } },
      ],
      faq: [
        {
          q: `Kan jeg lægge kvitteringer fra forskellige butikker sammen for at nå ${F.trsMinSpend}?`,
          a: `Nej. De ${F.trsMinSpend} skal være brugt hos én virksomhed (samme ABN), men må gerne være fordelt på flere fakturaer fra den virksomhed.`,
        },
        {
          q: "Kan jeg få refusionen udbetalt kontant?",
          a: "Nej. Refusioner går til et kreditkort eller en australsk bankkonto.",
        },
        {
          q: "Hvornår er sidste frist for at ansøge?",
          a: `Senest ${F.trsCutoffMinutes} minutter før planlagt afgang. ABF anbefaler at være ved TRS-skranken ${F.trsArriveMinutes} minutter før afgang.`,
        },
      ],
    },
    {
      slug: "sundhed-for-besoegende",
      enSlug: "healthcare-for-visitors",
      added: ADDED,
      title: "Lægeudgifter i Australien: Danmark har ingen sundhedsaftale med Australien",
      description: `Danmark har ingen gensidig sundhedsaftale med Australien – du betaler selv. Aftaler findes kun med ${F.rhcaCountries} lande. Rejseforsikring anbefales.`,
      checked: CHECKED,
      practical: true,
      related: ["medicin-paa-rejsen", "alarmnumre-australien", "ankomst-til-australien"],
      blocks: [
        {
          p: "Det vigtigste først: Danmark har ingen Reciprocal Health Care Agreement (RHCA, aftale om gensidig sundhedsbehandling) med Australien. Rejser du fra Danmark, betaler du selv hospitals-, ambulance- og lægeudgifter fuldt ud – medmindre du er forsikret. Sørg derfor for en rejseforsikring, der dækker sygdom.",
        },
        {
          note: "Department of Home Affairs siger det tydeligt på eVisitor-siden: du hæfter personligt for alle dine sundhedsudgifter i Australien, og ministeriet anbefaler en sygeforsikring.",
        },
        {
          p: "Australiens offentlige sundhedssystem, Medicare, er beregnet til fastboende. Besøgende betaler selv for behandling – medmindre deres land har en RHCA med Australien.",
        },
        { h2: `De ${F.rhcaCountries} aftalelande` },
        {
          p: "Belgien, Finland, Irland, Italien, Malta, Nederlandene, New Zealand, Norge, Slovenien, Sverige og Storbritannien.",
        },
        {
          note: "Danmark er ikke på listen. Heller ikke blandt andet Tyskland, Frankrig, Spanien, Sydkorea, Kina og Taiwan har en aftale. Besøgende fra disse lande betaler selv alle hospitals-, ambulance- og lægeudgifter, medmindre de er forsikret.",
        },
        { h2: "Hvad aftalen dækker (kun for aftalelande)" },
        {
          ul: [
            "Medicinsk nødvendig behandling uden for hospitalet (for eksempel hos en praktiserende læge, GP)",
            "Medicinsk nødvendig behandling som offentlig patient på et offentligt hospital, både indlagt og ambulant",
            "Visse receptpligtige lægemidler via PBS (Pharmaceutical Benefits Scheme) til den almindelige takst",
          ],
        },
        {
          p: "Besøgende fra Irland (og New Zealand) er kun dækket for behandling på offentlige hospitaler og PBS-lægemidler – ikke for lægebesøg. De tilmelder sig ikke Medicare og skal bede personalet på hospitalet eller apoteket om at behandle dem efter aftalen.",
        },
        { h2: "Hvad aftalen ikke dækker" },
        {
          ul: [
            "Behandling som privatpatient, på et offentligt eller privat hospital",
            "Rejser til Australien med det formål at blive behandlet",
            "Alt, der ikke er medicinsk nødvendigt",
          ],
        },
        { h2: "Hvor længe dækningen gælder" },
        {
          ul: [
            "Italien og Malta: op til 6 måneder fra ankomst eller til visummet udløber, hvis det sker før",
            "Storbritannien og Irland: til visummet udløber",
            "Nederlandene, Belgien, Norge og Slovenien: til den nationale forsikring, EHIC eller visummet udløber – alt efter hvad der sker først",
          ],
        },
        { h2: "Tilmelding til Medicare" },
        {
          p: "Besøgende fra aftalelande (undtagen Irland og New Zealand) tilmelder sig Medicare og får et gult Medicare-kort. Det kræver pas, visum og dokumentation for sygesikring i hjemlandet – typisk EHIC (eller GHIC for indbyggere i Storbritannien) eller det nationale sygesikringskort. Er man kun kort tid i Australien og har ikke brug for behandling, behøver man ikke tilmelde sig. Behandling før tilmeldingen kan stadig blive dækket efter tilmeldingen.",
        },
        { source: { label: "Services Australia — Reciprocal Health Care Agreements", url: "https://www.servicesaustralia.gov.au/reciprocal-health-care-agreements" } },
        { source: { label: "Services Australia — Besøg i Australien", url: "https://www.servicesaustralia.gov.au/visiting-australia" } },
        { source: { label: "Department of Home Affairs — eVisitor (subclass 651): sygeforsikring", url: F.officialUrl } },
      ],
      faq: [
        {
          q: "Har Danmark en sundhedsaftale med Australien?",
          a: "Nej. Danmark har ingen Reciprocal Health Care Agreement med Australien. Besøgende fra Danmark bør tegne en rejseforsikring, der dækker sygdom.",
        },
        {
          q: "Er en sygeforsikring et krav for eVisitor?",
          a: "Department of Home Affairs anbefaler det og gør opmærksom på, at du personligt hæfter for alle sundhedsudgifter i Australien. Tjek dine egne visumbetingelser i VEVO eller i dit bevillingsbrev.",
        },
        {
          q: "Hvilke europæiske lande har en aftale med Australien?",
          a: `I alt ${F.rhcaCountries} lande: Belgien, Finland, Irland, Italien, Malta, Nederlandene, Norge, Slovenien, Sverige og Storbritannien – plus New Zealand.`,
        },
      ],
    },
    {
      slug: "medicin-paa-rejsen",
      enSlug: "bringing-medicines",
      added: ADDED,
      title: `Medicin med til Australien: ${F.medicineSupplyMonths}-månedersreglen`,
      description: `Op til ${F.medicineSupplyMonths} måneders forbrug til eget brug, i original emballage, med recept eller lægeerklæring – og anmeldt. Visse lægemidler er forbudt.`,
      checked: CHECKED,
      practical: true,
      related: ["sundhed-for-besoegende", "vaesker-i-haandbagage", "smartgate-australien"],
      blocks: [
        {
          p: `Australien tillader rejsende at medbringe medicin til eget brug uden tilladelse – efter den såkaldte „traveller's exemption” (undtagelsesregel for rejsende), forudsat at betingelserne overholdes. Undtagelsen gælder også for et nært familiemedlem, der rejser med dig.`,
        },
        { h2: "Betingelserne" },
        {
          ul: [
            `Medbring højst et forbrug til ${F.medicineSupplyMonths} måneder`,
            "Behold så vidt muligt medicinen i den originale emballage med apotekets etiket",
            "Hav recepten eller en erklæring fra din læge med, der angiver lægemidlets navn og dosering",
            "Anmeld al medicin til Australian Border Force ved ankomst",
            "Giv eller sælg ikke din medicin til andre, og tag resten med dig, når du rejser",
          ],
        },
        { h2: "Stærk smertestillende medicin, ADHD-medicin og sovemedicin" },
        {
          p: "Office of Drug Control præciserer, at receptpligtige lægemidler som morfin, oxycodon, metadon, methylphenidat, Adderall og benzodiazepiner er omfattet af traveller's exemption – med recept eller lægeerklæring. Ethvert lægemiddel med kodein, uanset styrke, kræver også recept eller lægeerklæring.",
        },
        { h2: "Lægemidler, du ikke må medbringe" },
        {
          ul: [
            "Abortfremkaldende midler som mifepriston (RU486)",
            "Yohimbe (yohimbin)",
            "Aminophenazon, aminopyrin, dipyron (metamizol)",
            "Amygdalin (laetril)",
          ],
        },
        {
          note: "Gennemgå dit rejseapotek for stofferne på denne liste, før du pakker.",
        },
        { h2: "Hvis du løber tør for medicin" },
        {
          p: "Gå til en australsk læge (GP) for at få en australsk recept. Det er begrænset at få medicin sendt hjemmefra: Receptpligtig medicin kræver en gyldig australsk recept, forsendelsen må ikke overstige et forbrug til 3 måneder, og kontrolleret medicin samt vapes må slet ikke sendes.",
        },
        { source: { label: "Therapeutic Goods Administration (TGA) — Indrejse i Australien med medicin", url: "https://www.tga.gov.au/resources/consumer-information-and-resources/travelling-medicines-and-medical-devices/entering-australia" } },
        { source: { label: "Office of Drug Control — Rejse til Australien med medicin", url: "https://www.odc.gov.au/travellers/travelling-or-australia-medicines-and-medical-devices" } },
        { source: { label: "TGA — Personal Importation Scheme", url: "https://www.tga.gov.au/products/unapproved-therapeutic-goods/access-pathways/personal-importation-scheme" } },
      ],
      faq: [
        {
          q: "Hvor meget medicin må jeg tage med til Australien?",
          a: `Op til et forbrug til ${F.medicineSupplyMonths} måneder til eget brug eller til et nært familiemedlem, der rejser med dig.`,
        },
        {
          q: "Må jeg tage min ADHD-medicin med?",
          a: "Lægemidler som methylphenidat og Adderall er omfattet af traveller's exemption, når du har recept eller lægeerklæring med og anmelder dem.",
        },
        {
          q: "Kan min familie sende mig medicin til Australien?",
          a: "Kun på strenge betingelser. Receptpligtig medicin kræver en gyldig australsk recept, og kontrolleret medicin må ikke sendes.",
        },
      ],
    },
    {
      slug: "rygning-vape-alkohol",
      enSlug: "smoking-vaping-and-alcohol",
      added: ADDED,
      title: "Rygning, vapes og alkohol i Australien: regler, besøgende overser",
      description: `Vapes sælges kun på apoteker; rejsende må medbringe ${F.vapeDevices} til egen behandling. Alkohol fra ${F.legalAge} år, rygeforbud i lukkede offentlige rum.`,
      checked: CHECKED,
      practical: true,
      related: ["bilkoersel-i-australien", "medicin-paa-rejsen", "smartgate-australien"],
      blocks: [
        {
          p: `Australien regulerer vapes (e-cigaretter) som terapeutiske produkter, ikke som forbrugsvarer. Det overrasker mange besøgende – især dem, der derhjemme køber vapes i supermarkedet eller kiosken.`,
        },
        { h2: "Vapes" },
        {
          ul: [
            "Vapes sælges kun af deltagende apoteker. Tobaksforretninger, vapebutikker og kiosker må ikke sælge vapes, hverken med eller uden nikotin",
            `Voksne fra ${F.legalAge} år kan muligvis købe vapes med højst 20 mg/mL nikotin uden recept på apoteket, hvor delstatens lovgivning tillader det – med ID, begrænset til et forbrug til én måned og kun i smagene mint, menthol eller tobak`,
            "Du må ikke bestille vapes til eget brug fra udenlandske hjemmesider, heller ikke med recept",
            "Nogle delstater forbyder besiddelse af nikotin-vapes uden recept",
          ],
        },
        { h2: "Medbringe vapes" },
        {
          p: `Rejsende, der ankommer med fly eller skib, må medbringe op til ${F.vapeDevices} vapes, ${F.vapeAccessories} tilbehørsdele (patroner, kapsler eller pods) og ${F.vapeLiquid} væske. Ifølge TGA skal de være beregnet til behandling af den rejsende selv eller af en person, som den rejsende har ansvar for på samme fly eller skib. Border Force kan beslaglægge varer, som de vurderer som ulovlig import.`,
        },
        { h2: "Rygning" },
        {
          p: `Det er forbudt at sælge tobak til personer under ${F.legalAge} år. Rygning er forbudt i lukkede offentlige rum i alle delstater og territorier – blandt andet i offentlig transport, kontorer, indkøbscentre, biografer og lufthavne. Reglerne for udendørsområder som serveringsterrasser, strande og legepladser varierer fra delstat til delstat. Også den toldfrie mængde tobak er begrænset.`,
        },
        { h2: "Alkohol" },
        {
          ul: [
            `Du må købe alkohol og drikke på et sted med bevilling fra ${F.legalAge} år`,
            "Hvor man må drikke udendørs, bestemmes af delstater og kommuner – mange offentlige steder er alkoholfrie zoner",
            `Promillegrænsen for bilister er en alkoholkoncentration i blodet på ${BAC} (svarende til 0,5 promille) – og nul for øvelseskørende og nyuddannede bilister med prøvekørekort`,
          ],
        },
        { source: { label: "TGA — Vapes: information til privatpersoner", url: "https://www.tga.gov.au/products/unapproved-therapeutic-goods/therapeutic-vaping-goods/vaping-hub/vapes-information-individuals-and-patients" } },
        { source: { label: "Department of Health — Ryge- og tobakslove i Australien", url: "https://www.health.gov.au/topics/smoking-vaping-and-tobacco/about-smoking/laws-in-australia" } },
        { source: { label: "Department of Health — Alkohollove i Australien", url: "https://www.health.gov.au/topics/alcohol/about-alcohol/alcohol-laws-in-australia" } },
      ],
      faq: [
        {
          q: "Kan jeg købe en vape i en kiosk i Australien?",
          a: "Nej. Vapes må kun sælges af deltagende apoteker. Andre forhandlere må ikke sælge nogen form for vapes.",
        },
        {
          q: "Hvor mange vapes må jeg tage med til Australien?",
          a: `Op til ${F.vapeDevices} vapes, ${F.vapeAccessories} tilbehørsdele og ${F.vapeLiquid} væske – til egen behandling eller til en medrejsende, du har ansvar for.`,
        },
        {
          q: "Hvor gammel skal man være for at drikke alkohol i Australien?",
          a: `${F.legalAge} år. For at købe alkohol eller drikke på et sted med bevilling skal du være mindst ${F.legalAge} år.`,
        },
      ],
    },
    {
      slug: "alarmnumre-australien",
      enSlug: "emergency-and-safety",
      added: ADDED,
      title: `Alarmnumre i Australien: ${F.emergency}, ${F.emergencyMobile} – og hvorfor 911 ikke virker`,
      description: `${F.emergency} til politi, brandvæsen og ambulance; ${F.emergencyMobile} kun fra mobil. 911 viderestilles ikke. Politi uden for nødsituationer: ${F.policeAssistance}. Tolk på forespørgsel.`,
      checked: CHECKED,
      practical: true,
      related: ["sundhed-for-besoegende", "mobil-og-sim-kort", "bilkoersel-i-australien"],
      blocks: [
        {
          p: `Triple Zero (${F.emergency}) er Australiens alarmnummer til politi, brandvæsen og ambulance i livstruende eller tidskritiske situationer. Opkald er gratis – fra fastnet, mobil, mønttelefon eller satellittelefon.`,
        },
        { h2: "Numrene" },
        {
          ul: [
            `${F.emergency} — politi, brandvæsen, ambulance`,
            `${F.emergencyMobile} — virker kun fra mobiltelefon og forbinder til den samme ${F.emergency}-tjeneste. Det har ingen forrang frem for ${F.emergency}`,
            `${F.policeAssistance} — Police Assistance Line, til politisager, der ikke er nødsituationer`,
            `${F.ses} — State Emergency Service, til hjælp ved oversvømmelse, storm og tsunami, når der ikke er livsfare`,
            `Ring ikke 911 – opkald til 911 viderestilles ikke til ${F.emergency}`,
          ],
        },
        { h2: "Hvis du ikke taler engelsk" },
        {
          p: `Ring ${F.emergency}, sig „police”, „fire” eller „ambulance”, og bliv i røret. Der bliver skaffet en tolk.`,
        },
        { h2: "Mobil og dækning" },
        {
          ul: [
            `Har dit eget net ingen dækning, bruger din mobil automatisk et andet tilgængeligt net til at nå ${F.emergency} – også uden SIM-kort`,
            `Er der ingen dækning på noget net, kan du ikke nå ${F.emergency} via mobil. Store dele af det australske outback har ingen dækning`,
            `${F.emergency} kan ikke kontaktes via sms`,
            "Bliver et opkald ikke forbundet inden for cirka 5 sekunder, så læg på og prøv igen",
          ],
        },
        {
          note: `Australiens 3G-net er lukket ned. 3G-telefoner og nogle ældre 4G-telefoner – især dem, der er købt i udlandet – kan muligvis ikke ringe til ${F.emergency}. Tilsynsmyndigheden fraråder at teste det ved at ringe til ${F.emergency}; spørg i stedet dit teleselskab.`,
        },
        { source: { label: "Department of Infrastructure — Triple Zero (000)", url: "https://www.infrastructure.gov.au/media-communications/phone/triple-zero" } },
        { source: { label: "ACMA — Nedlukning af 3G-nettet", url: "https://www.acma.gov.au/3g-network-switch" } },
      ],
      faq: [
        {
          q: "Virker 911 i Australien?",
          a: `Nej. Opkald til 911 viderestilles ikke. Ring ${F.emergency} eller ${F.emergencyMobile} fra mobil.`,
        },
        {
          q: `Kan jeg ringe ${F.emergency} uden et australsk SIM-kort?`,
          a: `Ja, så længe der er dækning på et mobilnet. Din telefon forbinder til ethvert tilgængeligt net for at ringe ${F.emergency}, også uden aktivt SIM-kort.`,
        },
        {
          q: `Kan jeg sende en sms til ${F.emergency}?`,
          a: `Nej. ${F.emergency} kan ikke kontaktes via sms.`,
        },
      ],
    },
    {
      slug: "mobil-og-sim-kort",
      enSlug: "phones-and-sim-cards",
      added: ADDED,
      title: "Mobil og SIM-kort i Australien: ID-kontrol og nedlukning af 3G",
      description:
        "Australsk taletidskort kun med ID-kontrol – et pas i dit navn accepteres. Tjek på forhånd, at din telefon understøtter 4G/5G.",
      checked: CHECKED,
      practical: true,
      related: ["alarmnumre-australien", "stikkontakter-og-stroem", "penge-og-drikkepenge"],
      blocks: [
        {
          p: "Du kan bruge dit abonnement hjemmefra via roaming eller købe et australsk taletidskort (prepaid SIM). Ved et lokalt SIM-kort er der to forskelle fra mange andre lande: ID-kontrollen og afslutningen af 3G.",
        },
        { h2: "ID-kontrollen" },
        {
          p: "Ifølge loven skal teleselskaber ved aktivering af et taletidskort registrere dit navn, din fødselsdato og din adresse og kontrollere din identitet. Et pas udstedt i dit navn er blandt de accepterede dokumenter – det behøver ikke at være et australsk pas. Dokumentet må ikke være udløbet.",
        },
        {
          p: "Teleselskaber kan også kontrollere identiteten på andre måder, for eksempel ved opslag i offentlige dokumenter, en eksisterende kundekonto, en kortbetaling eller en akkrediteret digital ID-tjeneste. Hvordan et bestemt selskab gør det – i butikken eller online – afgør selskabet selv.",
        },
        { h2: "Tjek din telefon først" },
        {
          p: `Australiens 3G-net er lukket ned. Telefoner, der kun understøtter 3G, virker slet ikke længere, og nogle 4G-telefoner, der er afhængige af 3G til opkald, kan hverken ringe eller nå alarmnummeret. Det rammer især ældre 4G-telefoner og telefoner købt i udlandet. Teleselskaber må ikke aktivere en telefon, som de konstaterer ikke kan ringe til Triple Zero (${F.emergency}).`,
        },
        {
          ul: [
            "Få teleselskabet til at bekræfte, før du betaler, at din model virker på deres 4G/5G-net og understøtter VoLTE-opkald",
            `Test ikke alarmopkald ved at ringe ${F.emergency}`,
          ],
        },
        {
          note: "Reglerne for ID-kontrol ved taletidskort bliver i 2026 gennemgået af tilsynsmyndigheden (ACMA). Hovedprincipperne – en ID-kontrol, hvor et pas accepteres – har gældt i mange år.",
        },
        { source: { label: "ACMA — ID-kontrol ved taletidskort", url: "https://www.acma.gov.au/id-checks-prepaid-mobiles" } },
        { source: { label: "Federal Register of Legislation — Identity Checks for Prepaid Mobile Carriage Services Determination 2017", url: "https://www.legislation.gov.au/F2017L00399/latest/text" } },
        { source: { label: "ACMA — Sådan når mobiler 000 efter nedlukningen af 3G", url: "https://www.acma.gov.au/ensuring-mobiles-can-reach-000-after-3g-shutdown" } },
      ],
      faq: [
        {
          q: "Kan jeg købe et australsk SIM-kort med et dansk pas?",
          a: "Ja. Et pas udstedt i dit navn er et accepteret identitetsdokument ved aktivering af et taletidskort. Det må ikke være udløbet.",
        },
        {
          q: "Virker min telefon hjemmefra i Australien?",
          a: `De fleste nyere telefoner gør, men 3G-nettet er lukket ned. Ældre 4G-telefoner og nogle telefoner købt i udlandet kan muligvis ikke ringe eller nå ${F.emergency} – få teleselskabet til at tjekke din model.`,
        },
      ],
    },
    {
      slug: "stikkontakter-og-stroem",
      enSlug: "power-plugs",
      added: ADDED,
      title: `Stikkontakter i Australien: stik type I og ${F.voltage} ${F.frequency}`,
      description: `Australien bruger et stik med to flade ben i omvendt V-form (type I) og ${F.voltage}, ${F.frequency}. Tjek mærkatet på din oplader.`,
      checked: CHECKED,
      practical: true,
      related: ["mobil-og-sim-kort", "penge-og-drikkepenge", "ankomst-til-australien"],
      blocks: [
        {
          p: `Australske stikkontakter passer til et stik med to flade metalben i form af et omvendt V, nogle gange med et tredje ben i midten. Tourism Australia kalder det „Type 1”; internationalt hedder det oftest type I. Europæiske stik med runde ben passer ikke uden adapter.`,
        },
        { h2: "Spænding" },
        {
          p: `Netspændingen er ${F.voltage}, ${F.frequency} (Tourism Australia nævner også intervallet 220–240 V). De fleste opladere til mobil og bærbar computer er beregnet til 100–240 V og virker med blot en stikadapter. Tjek mærkatet: Dækker det ikke 230 V, skal du bruge en spændingsomformer, ikke kun en adapter.`,
        },
        { h2: "Hvad du skal pakke" },
        {
          ul: [
            "En rejseadapter til type I eller en universaladapter",
            "En spændingsomformer kun til apparater, der ikke er beregnet til 230 V",
          ],
        },
        { source: { label: "Tourism Australia — Nyttige tips til din rejse til Australien", url: "https://www.australia.com/en-us/facts-and-planning/about-australia/useful-tips.html" } },
        { source: { label: "Tourism Australia — Den ultimative pakkeliste til Australien", url: "https://www.australia.com/en/facts-and-planning/planning-tools/ultimate-australia-packing-list.html" } },
      ],
      faq: [
        {
          q: "Skal jeg bruge en adapter i Australien?",
          a: "Ja, hvis dine stik ikke svarer til den australske type med to flade ben i omvendt V-form. Europæiske stik med runde ben kræver en adapter.",
        },
        {
          q: "Skal jeg bruge en spændingsomformer?",
          a: `Kun til apparater, der ikke er beregnet til ${F.voltage}. Opladere mærket 100–240 V virker med blot en adapter.`,
        },
      ],
    },
    {
      slug: "helligdage-australien",
      enSlug: "public-holidays",
      added: ADDED,
      title: "Helligdage i Australien 2026–2027: datoer efter delstat",
      description:
        "Hver delstat fastsætter sine egne helligdage. Hvilke datoer der gælder overalt, hvilke der varierer, og hvad det betyder for din rejse.",
      checked: CHECKED,
      practical: true,
      related: ["penge-og-drikkepenge", "bilkoersel-i-australien", "ankomst-til-australien"],
      blocks: [
        {
          p: `Der findes ikke én fælles national liste. Hver delstat og hvert territorium fastsætter selv sine helligdage og bestemmer, om der gives en erstatningsdag, når en helligdag falder i en weekend. Datoerne nedenfor kommer fra Fair Work Ombudsman, den føderale arbejdsmyndighed.`,
        },
        { h2: "Resterende helligdage i 2026" },
        {
          ul: [
            "Fre 25. december — Christmas Day (juledag, overalt)",
            "Lør 26. december — Boxing Day (2. juledag; i South Australia: Proclamation Day holiday)",
            "Man 28. december — ekstra fridag for Boxing Day i de fleste delstater og territorier; i Tasmanien falder selve Boxing Day på denne mandag",
          ],
        },
        { h2: "2027: datoer, der gælder overalt" },
        {
          ul: [
            "Fre 1. januar — New Year's Day (nytårsdag)",
            "Tir 26. januar — Australia Day",
            "Fre 26. marts — Good Friday (langfredag)",
            "Man 29. marts — Easter Monday (2. påskedag)",
            "Lør 25. december — Christmas Day, med man 27. december som ekstra fridag",
          ],
        },
        { h2: "2027: hvor delstaterne afviger" },
        {
          ul: [
            "Påskelørdag (27. marts) og påskedag (28. marts) er ikke opført for Tasmanien; Western Australia opfører ikke påskelørdag",
            "Anzac Day falder søndag 25. april. NSW og WA tilføjer mandag 26. april; ACT, NT og Queensland holder den mandag 26. april; SA, Tasmanien og Victoria nøjes med søndagen",
            "King's Birthday er i de fleste delstater mandag 14. juni – men i Western Australia mandag 27. september og i Queensland mandag 4. oktober",
            "Labour Day ligger alt efter delstat i marts (WA, Victoria, Tasmanien), maj (Queensland, NT) eller oktober (NSW, ACT, SA)",
            "Boxing Day er søndag 26. december med tirsdag 28. december som ekstra fridag de fleste steder; i Tasmanien falder Boxing Day på tirsdag 28. december",
          ],
        },
        {
          note: "Datoerne for 2027 følger Fair Work Ombudsmans foreløbige offentliggørelse. Fredagen før AFL Grand Final i Victoria er endnu ikke fastlagt. Visse regionale helligdage eller helligdage, der kun gælder i én by (for eksempel Show Days), er ikke medtaget her.",
        },
        { h2: "Hvad det betyder for besøgende" },
        {
          p: "Banker og offentlige kontorer holder lukket. I byerne har mange butikker, caféer og restauranter åbent, nogle med helligdagstillæg på regningen. Offentlig transport kører som regel efter en reduceret køreplan. Lange weekender og sommerferien fra jul til januar er højsæson for australiernes egne rejser – book overnatning og lejebil i god tid.",
        },
        { source: { label: "Fair Work Ombudsman — Helligdage 2026", url: "https://www.fairwork.gov.au/employment-conditions/public-holidays/2026-public-holidays" } },
        { source: { label: "Fair Work Ombudsman — Helligdage 2027", url: "https://www.fairwork.gov.au/employment-conditions/public-holidays/2027-public-holidays" } },
      ],
      faq: [
        {
          q: "Er King's Birthday på samme dag i hele Australien?",
          a: "Nej. De fleste delstater holder den anden mandag i juni, men Western Australia i slutningen af september og Queensland i begyndelsen af oktober.",
        },
        {
          q: "Er Boxing Day en helligdag overalt?",
          a: "Ja, men i South Australia hedder den Proclamation Day holiday, og når den falder i en weekend, varierer erstatningsdagen fra delstat til delstat.",
        },
      ],
    },
    {
      slug: "bilkoersel-i-australien",
      enSlug: "driving-in-australia",
      added: ADDED,
      title: "Bilkørsel i Australien med udenlandsk kørekort: regler efter delstat",
      description: `Hver delstat har sine egne regler: NSW tillader op til ${F.driveNswMonths} måneder med udenlandsk kørekort, NT ${F.driveNtMonths}. Ikke på engelsk: oversættelse eller IDP.`,
      checked: CHECKED,
      practical: true,
      related: ["helligdage-australien", "alarmnumre-australien", "rygning-vape-alkohol"],
      blocks: [
        {
          p: `I Australien er der venstrekørsel. I rundkørsler kører man med uret og holder tilbage for trafik fra højre. Hastighedsgrænser angives i km/t: 50 km/t i byområder, medmindre andet er skiltet, på andre veje som regel 100 km/t og på nogle highways op til 110 km/t.`,
        },
        { h2: "Kørekort hører under delstaterne" },
        {
          p: "Der findes ingen fælles national regel for besøgende. Hver delstat og hvert territorium bestemmer, hvor længe besøgende må køre på et udenlandsk kørekort, og hvad de skal have med. Tjek reglerne for hver delstat, du kører i – en roadtrip kan gå gennem flere.",
        },
        {
          ul: [
            `New South Wales: turister og midlertidige besøgende må køre på et gyldigt udenlandsk kørekort i op til ${F.driveNswMonths} måneder`,
            `Victoria: tilladt, hvis du har boet og kørt i Victoria i mindre end ${F.driveNswMonths} måneder, regnet fra din første ankomst`,
            `Northern Territory: op til ${F.driveNtMonths} måneder for besøgende og nye indbyggere`,
            "Queensland, Western Australia, South Australia, Tasmanien og ACT: besøgende må køre på et gyldigt udenlandsk kørekort; de officielle sider angiver ingen fast frist for besøgende",
          ],
        },
        {
          note: "Tremånedersfrister, som du kan læse om for Queensland, NSW, WA og ACT, gælder for australske statsborgere og indehavere af et permanent visum eller opholdsvisum, ikke for turister.",
        },
        { h2: "Hvis dit kørekort ikke er på engelsk" },
        {
          p: "Hav en engelsk oversættelse af dit kørekort eller et internationalt kørekort (IDP, International Driving Permit) med sammen med selve kørekortet. Detaljerne varierer: Northern Territory anbefaler at skaffe et IDP før rejsen eller en officiel oversættelse fra en autoriseret NT-oversætter; Queensland kræver, at du har en godkendt engelsk oversættelse med. Et IDP erstatter aldrig dit nationale kørekort – hav begge med.",
        },
        { h2: "Før du kører" },
        {
          ul: [
            "Hav altid dit kørekort med, når du kører",
            "Dit kørekort skal være gyldigt og gælde til den køretøjsklasse, du kører",
            `Promillegrænsen er en alkoholkoncentration i blodet på ${BAC} (svarende til 0,5 promille)`,
            "Afstandene mellem byerne er store – planlæg tankstop og pauser",
          ],
        },
        { source: { label: "Transport for NSW — Besøg fra udlandet", url: "https://www.nsw.gov.au/driving-boating-and-transport/driving-nsw/driver-and-rider-licences/visiting-or-moving-to-nsw/visiting-from-overseas-or-interstate" } },
        { source: { label: "VicRoads — Kørsel med udenlandsk kørekort", url: "https://www.vicroads.vic.gov.au/licences/convert-your-licence/driving-with-your-overseas-licence" } },
        { source: { label: "Queensland Government — Kørsel i Queensland med udenlandsk kørekort", url: "https://www.qld.gov.au/transport/licensing/driver-licensing/overseas/driving" } },
        { source: { label: "NT Government — Kørekortregler for besøgende", url: "https://nt.gov.au/driving/licence/new-nt-residents-and-visitors/driver-licence-rules-for-new-nt-residents-and-visiting-drivers" } },
        { source: { label: "Tourism Australia — Bilkørsel i Australien", url: "https://www.australia.com/en/facts-and-planning/getting-around/driving-in-australia.html" } },
      ],
      faq: [
        {
          q: "Skal jeg have et internationalt kørekort i Australien?",
          a: "Er dit kørekort på engelsk, som regel ikke. Ellers skal du have en engelsk oversættelse eller et IDP med sammen med kørekortet. Den præcise regel afhænger af delstaten.",
        },
        {
          q: "Hvor længe må jeg køre på mit danske kørekort?",
          a: `Det afhænger af delstaten: op til ${F.driveNswMonths} måneder i NSW, under ${F.driveNswMonths} måneders ophold i Victoria, op til ${F.driveNtMonths} måneder i NT. Andre delstater angiver ingen fast frist for besøgende.`,
        },
      ],
    },
    /* ── Tilføjet 2026-11-15 i originalen (engelsk: major-airports / public-transport). Kontrolleret 15. november 2026. ── */
    {
      slug: "lufthavne-australien",
      enSlug: "major-airports",
      added: ADDED,
      title: "Ankomst til lufthavnene i Sydney, Melbourne og Brisbane: hvad operatørerne siger",
      description:
        "Fra den internationale terminal ind til byen: Sydney, Melbourne, Brisbane og Western Sydney International – ifølge lufthavnene og transportmyndighederne.",
      checked: CHECKED_NOV,
      practical: true,
      related: ["offentlig-transport", "smartgate-australien", "spoergsmaal-ved-graensen", "ankomst-til-australien"],
      blocks: [
        {
          p: `Uanset hvilken lufthavn du lander i, er trinene ved grænsen de samme: paskontrol (SmartGate eller betjent), så bagage, så biosikkerhed og told. ABF beskriver SmartGates som sluser, der „use facial recognition technology and your passport to check your identity and process you through Passport Control” – altså bruger ansigtsgenkendelse og dit pas til at kontrollere din identitet og føre dig gennem paskontrollen. Det, der er forskelligt, er vejen ind til byen. Denne side gengiver kun det, lufthavnsoperatørerne og delstaternes transportmyndigheder selv offentliggør.`,
        },
        { h2: "Sydney (SYD)" },
        {
          ul: [
            "Ifølge Sydney Airport ligger lufthavnen 8 km fra centrum (CBD) og kan nås med tog, bus, taxa og kørselstjenester. Internationale fly bruger terminal T1 International.",
            "Togstationerne ligger under terminalerne. Togene på linje T8 Airport & South kører dagligt mellem kl. 5 og midnat.",
            "På lufthavnsstationerne opkræves et stationsgebyr (station access fee) oven i billetprisen – af det selskab, der ejer stationerne privat. Det tæller ikke med i Opals maksimumbeløb pr. dag, uge eller fredag/weekend.",
            `Mellem indenrigs- og den internationale lufthavnsstation er stationsgebyret ${F.sydneyStationFeeDomIntl} plus billetpris. For skift mellem indenrigs- og international terminal henviser Transport for NSW til toget T8 eller bus 420.`,
            `Køber eller optanker du et Opal-kort på en lufthavnsstation, er minimumsbeløbet ${F.opalAirportMinTopUp}. Opals 60-minutters omstigning gælder ikke på Sydney Airports stationer.`,
            "Billetter for voksne kan betales med et kontaktløst kredit- eller debetkort uden forudgående opsætning.",
          ],
        },
        { source: { label: "Sydney Airport", url: "https://www.sydneyairport.com.au/" } },
        { source: { label: "Transport for NSW — Getting to and from Sydney Airport", url: "https://transportnsw.info/travel-info/airport-travel/getting-to-from-sydney-airport" } },
        { h2: "Western Sydney International (WSI)" },
        {
          p: `Transport for NSW angiver søndag 25. oktober 2026 som lufthavnens åbningsdato. Der er ifølge myndigheden i øjeblikket ingen direkte togforbindelse til WSI. Den gratis bus WSI Link kører hvert ${F.wsiLinkEveryMinutes}. minut mellem St Marys station og lufthavnen, søndag til torsdag fra kl. 4.30 til midnat og fredag og lørdag fra kl. 4.30 til kl. 1. Sydney Metro-linjen til lufthavnen er stadig under opførelse, og der er ingen faste taxatakster ved WSI.`,
        },
        {
          p: "Australian Border Force tilbyder en webformular til Australia Travel Declaration, som ifølge ABF er „only available for flights arriving at Western Sydney International Airport” – altså kun til fly, der lander i Western Sydney International Airport. Lander du i en anden australsk lufthavn, skal du ikke udfylde den.",
        },
        {
          note: "Vi har ikke kunnet bekræfte den aktuelle drift i WSI på lufthavnens egen hjemmeside. Spørg dit flyselskab og lufthavnen før rejsen.",
        },
        { source: { label: "Transport for NSW — Getting to and from Western Sydney International Airport", url: "https://transportnsw.info/travel-info/airport-travel/getting-to-from-western-sydney-international-airport-wsi" } },
        { source: { label: "Australian Border Force — Australia Travel Declaration", url: "https://www.abf.gov.au/entering-and-leaving-australia/australia-travel-declaration" } },
        { h2: "Melbourne (MEL)" },
        {
          ul: [
            "Ifølge Melbourne Airport er lufthavnen forbundet med centrum og omegn via faste offentlige buslinjer, SkyBus samt regional- og charterbusser.",
            "Centrum ligger ifølge lufthavnen omkring 30 minutter væk i taxa. Tag ikke imod taxatilbud uden for de anviste taxaholdepladser ved terminal 1, 2 og 4.",
          ],
        },
        { source: { label: "Melbourne Airport — Getting to and from the airport", url: "https://www.melbourneairport.com.au/getting-to-from-the-airport" } },
        { h2: "Brisbane (BNE)" },
        {
          ul: [
            "Efter landing går du til immigrations- og paskontrollen, enten til en SmartGate eller til en betjent.",
            "Hver passager får en Passport Control-billet, som du viser til betjentene fra biosikkerhed og told, før du forlader terminalen.",
            "Brisbane Airport minder om, at visse genstande skal anmeldes på Incoming Passenger Card, og at undladelse kan medføre bøder.",
            "Til Airtrain tager du elevatoren til niveau 3, forlader terminalen og går over broen til stationen. Togene kører hvert 15. minut i myldretiden og ellers hvert 30. minut.",
            "Taxaer kører døgnet rundt fra taxaholdepladsen ved ankomstvejen på niveau 2.",
          ],
        },
        { source: { label: "Brisbane Airport — International arrivals", url: "https://www.bne.com.au/passenger/passenger-information/international-arrivals" } },
        { source: { label: "Australian Border Force — SmartGates on arrival", url: "https://www.abf.gov.au/entering-and-leaving-australia/smartgates/arrivals" } },
        {
          note: "Perth, Adelaide, Cairns, Gold Coast, Darwin, Hobart og Canberra er ikke med her, fordi vi ikke har kunnet kontrollere deres officielle sider. Brug den pågældende lufthavnsoperatørs hjemmeside.",
        },
      ],
    },
    {
      slug: "offentlig-transport",
      enSlug: "public-transport",
      added: ADDED,
      title: "Offentlig transport i Sydney, det sydøstlige Queensland og Perth: Opal, go card, SmartRider",
      description:
        "Hver australsk by har sit eget takstsystem. Sådan betaler besøgende i Sydney (Opal), det sydøstlige Queensland (go card) og Perth (SmartRider).",
      checked: CHECKED_NOV,
      practical: true,
      related: ["lufthavne-australien", "bilkoersel-i-australien", "penge-og-drikkepenge", "ankomst-til-australien"],
      blocks: [
        {
          p: "Der findes ikke et landsdækkende rejsekort i Australien. Hver delstat driver sit eget system med egne regler, og et kort fra én by virker ikke i en anden. Denne side dækker de tre systemer, hvis officielle sider vi har kunnet kontrollere: Sydney og New South Wales, det sydøstlige Queensland og Perth.",
        },
        { h2: "Sydney og NSW – Opal" },
        {
          ul: [
            "Opal er billetsystemet for offentlig transport i Sydney, Blue Mountains, Central Coast, Hunter og Illawarra-regionen.",
            "Du checker ind og ud (tap on, tap off) med et Opal-kort eller, for de fleste billettyper, med et kontaktløst kredit- eller debetkort (American Express, Mastercard, Visa). Brug det samme kort eller den samme enhed på hele turen.",
            "Kontaktløs betaling koster den samme Opal-pris og giver de samme Opal-fordele.",
            "Uden Opal-kort eller kontaktløs betaling skal du bruge en Opal Single Trip Ticket, som kun findes til metro, tog, færge og letbane.",
            "Voksne får $2 rabat for hvert skift mellem transportmidler på samme tur, og uden for myldretiden er priserne 30 % lavere.",
            "Hold kortene adskilt i pungen: Transport for NSW advarer mod „card clash”, hvor læseren registrerer det forkerte kort.",
          ],
        },
        {
          note: "På Sydney Airports stationer betales et særskilt stationsgebyr oven i billetprisen – se siden om lufthavnene.",
        },
        { source: { label: "Transport for NSW — Opal", url: "https://transportnsw.info/tickets-fares/opal" } },
        { source: { label: "Transport for NSW — Fares", url: "https://transportnsw.info/tickets-fares/fares" } },
        { source: { label: "Transport for NSW — Contactless payments", url: "https://transportnsw.info/tickets-fares/contactless-payments" } },
        { h2: "Sydøstlige Queensland – go card (Translink)" },
        {
          ul: [
            `Ifølge Translink gælder en enhedstakst på ${SEQ_FLAT_FARE} på alle linjer – uanset afstand og betalingsmåde.`,
            "Go card gælder i alle Translinks busser, tog (inklusive Airtrain), færger og sporvogne i Stor-Brisbane, Ipswich, Moreton Bay, Redlands, Sunshine Coast og Gold Coast. I Airtrain opkræves Airtrains egne takster.",
            "Kontaktløs betaling accepteres i alle tog, sporvogne, færger og busser i det sydøstlige Queensland.",
            `Glemmer du at checke ind eller ud, kan der blive opkrævet en standardpris på ${F.seqDefaultFare}.`,
            "Apple Pay, Samsung Pay og Google Pay regnes som andre betalingsmidler end det fysiske kort bag dem – check derfor ind og ud med det samme middel.",
            "Translink sender ifølge egne oplysninger aldrig bødeforlæg eller bøder via sms.",
          ],
        },
        { source: { label: "Translink — go card", url: "https://translink.com.au/tickets-and-fares/go-card" } },
        { source: { label: "Translink — Contactless payments", url: "https://translink.com.au/tickets-and-fares/contactless-payments" } },
        { h2: "Perth – SmartRider (Transperth)" },
        {
          ul: [
            "SmartRider er Transperths genopladelige chipkort. Kontaktløse bankkort accepteres også til den almindelige kontantpris; rabatter gælder ikke ved kontaktløs betaling.",
            "Go-Anywhere-taksten dækker rejser i hele nettet inden for tre timer, og SmartRider- og kontaktløse priser lægges automatisk loft over ved dette beløb.",
            "Om søndagen rejser SmartRider-brugere og passagerer, der betaler kontaktløst, gratis.",
            "I Transperths busser tager chaufførerne ikke imod kontanter.",
            "Transperth driver en Airport Line til lufthavnen.",
          ],
        },
        { source: { label: "Transperth — What is SmartRider", url: "https://www.transperth.wa.gov.au/SmartRider/What-is-SmartRider" } },
        { source: { label: "Transperth — Fares", url: "https://www.transperth.wa.gov.au/Tickets-Fares/Fares" } },
        {
          note: "Ikke dækket: Melbourne (myki) og Adelaide (metroCARD), fordi vi ikke har kunnet læse de officielle sider, samt priser, vi ikke har kunnet bekræfte. Find oplysningerne på den pågældende transportmyndigheds hjemmeside.",
        },
      ],
    },
  ],
};
