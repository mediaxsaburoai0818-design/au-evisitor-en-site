import { FACTS as F, type LangContent } from "./_schema";
const DECISION = "få minutter til nogle dage"; // = F.decisionTypical（表示用・デンマーク語）

/**
 * デンマーク語（/da/）。読者＝デンマークのパスポート保持者。
 *
 * ⚠️ 数値は F（data/facts.ts）から入れる。文中に直接書かない。
 * ⚠️ デンマークはeVisitorの対象36か国に含まれる（2026-12-19 immi.homeaffairs.gov.au の evisitor-651 で確認）
 *    ＝「あなたは対象です・無料です」と言い切れる。ドイツ語版（de.ts）と同じく、
 *    「対象であることを前提に、無料であることと申請の流れ」を主役にしている。
 * ⚠️ デンマークはETA（subclass 601）の対象国にも含まれる（electronic-travel-authority-601 で確認）＝ドイツと同じ状況。
 *    ただし有料（F.etaFee）なので、ドイツ語版と同じく無料のeVisitorを案内する。
 * ⚠️ 呼びかけは du（現代デンマーク語の標準）。De は使わない。役所の手続きの説明なので砕けすぎない。
 */
export const da: LangContent = {
  code: "da",
  htmlLang: "da",
  label: "Dansk",
  audience: "Danmark",
  meta: {
    title: `eVisitor (subclass 651) for danskere: gratis til Australien`,
    description: `Danskere skal bruge eVisitor-visummet (subclass 651) til Australien: gratis, gyldigt i ${F.validMonths} måneder, op til ${F.stayMonths} måneder pr. indrejse. Søg kun via den officielle side.`,
  },
  header: {
    site: "eVisitor-guiden",
    tagline: "Australien · eVisitor-visum (subclass 651)",
    official: "Officiel side",
  },
  hero: {
    eyebrow: "Australien · eVisitor · subclass 651",
    h1Before: "For danskere er eVisitor-visummet ",
    h1Highlight: "gratis",
    h1After: "",
    lead: `Danmark er et af de ${F.eligibleCountries} lande, som Australien har eVisitor-visummet til. Myndighederne opkræver intet gebyr: ${F.fee}. Visummet er gyldigt i ${F.validMonths} måneder og giver ophold på op til ${F.stayMonths} måneder pr. indrejse.`,
    ctaPrimary: "Søg på den officielle side",
    ctaSecondary: "Hvad koster det egentlig?",
    disclaimer: "Uafhængig guide · ingen tilknytning til den australske regering · Opdateret",
    imageAlt: "Solrig australsk kyst med turkisblåt vand og gyldent sandstrand",
  },
  stats: [
    { v: F.fee, l: "Gebyr", s: "Intet ansøgningsgebyr" },
    { v: `${F.validMonths} måneder`, l: "Gyldighed", s: "Ubegrænset antal indrejser" },
    { v: `${F.stayMonths} måneder`, l: "Ophold pr. indrejse", s: "Ferie eller forretningsbesøg" },
    { v: F.eligibleCountries.toString(), l: "Omfattede lande", s: "Danmark er med" },
  ],
  whatIs: {
    h2: "Hvad er eVisitor-visummet?",
    p1: "eVisitor (subclass 651) er et fuldgyldigt besøgsvisum til Australien, der udstedes elektronisk. Det knyttes til dit pas – der er hverken mærkat eller stempel. Visummet dækker turistrejser og forretningsbesøg.",
    p2: `Det gælder i ${F.validMonths} måneder fra udstedelsen, giver ubegrænset antal indrejser, og hvert ophold må vare op til ${F.stayMonths} måneder. Du skal opholde dig uden for Australien, både når du søger, og når visummet udstedes.`,
  },
  features: [
    {
      h: "Et visum, ikke en rejsetilladelse",
      p: "I modsætning til fx New Zealands NZeTA er eVisitor et rigtigt visum. Det udstedes elektronisk og kontrolleres automatisk ved check-in.",
    },
    {
      h: "Danmark er omfattet",
      p: `Alle EU-lande samt Storbritannien (kun pas som British Citizen), Island, Norge og Schweiz er blandt de ${F.eligibleCountries} omfattede lande. Har du ikke et af disse pas, skal du i stedet bruge ETA.`,
    },
    {
      h: "Gratis – kun på den officielle side",
      p: `Myndighederne tager intet gebyr. Ser du en pris for eVisitor på nettet, betaler du for hjælp til at udfylde formularen, ikke for visummet. Til sammenligning koster ETA for andre pas ${F.etaFee}.`,
    },
  ],
  eligibility: {
    h2: "Hvilket visum gælder for hvilket pas?",
    lead: "»Gratis« gælder kun eVisitor, og eVisitor gælder kun europæiske pas. Det er her, de fleste misforståelser opstår.",
    th: ["Dit pas", "Visum", "Pris", "Ansøgning"],
    rows: [
      [
        `EU, Storbritannien (kun British Citizen), Island, Norge, Schweiz og andre europæiske lande (${F.eligibleCountries} i alt) – herunder Danmark`,
        "eVisitor (subclass 651)",
        F.fee,
        "Department of Home Affairs' hjemmeside (ImmiAccount)",
      ],
      [
        "Japan, USA, Canada, Singapore, Malaysia, Sydkorea og flere",
        "ETA (subclass 601)",
        F.etaFee,
        "Kun via den officielle app",
      ],
      ["Ikke omfattet af nogen af dem", "Besøgsvisum (subclass 600)", "gebyrbelagt", "Department of Home Affairs' hjemmeside"],
    ],
    note: `ETA kan ikke søges via hjemmesiden, kun via den officielle app, som aflæser chippen i passet. For eVisitor er det omvendt: ingen app, kun hjemmesiden. Kontrolleret den 17. august 2026.`,
  },
  steps: {
    h2: "Sådan søger du eVisitor",
    items: [
      {
        h: "Tjek dit pas",
        p: "Dit danske pas skal være gyldigt, når du søger, og bør dække hele den planlagte rejse. Visummet knyttes til netop dette pas.",
      },
      {
        h: "Søg fra et sted uden for Australien",
        p: "Ansøgningen foregår på Department of Home Affairs' hjemmeside med en ImmiAccount. Du skal befinde dig uden for Australien, når du søger, og når visummet udstedes.",
      },
      {
        h: "Oplys om helbred og straffeforhold",
        p: "Du skal oplyse om dit helbred og eventuelle domme. Ukomplicerede ansøgninger afgøres automatisk; oplysninger, der kræver nærmere kontrol, er den hyppigste årsag til forsinkelser.",
      },
      {
        h: "Vent på bekræftelsesmailen",
        p: `Mange ansøgninger afgøres på ${DECISION}, men det er ikke garanteret. Søg visummet, før du foretager bookinger, der ikke kan refunderes, og gem bekræftelsen sammen med dine rejsedokumenter.`,
      },
    ],
    cta: "Start på den officielle eVisitor-side",
  },
  rules: {
    h2: "Hvad er tilladt – og hvad er ikke",
    allowedH: "Tilladt",
    allowed: [
      "Ferie, besøg hos familie og venner",
      "Forretningsbesøg: møder, forhandlinger, konferencer",
      `Studier eller kurser i op til ${F.studyMonths} måneder`,
      "Ubegrænset antal ud- og genindrejser i gyldighedsperioden",
    ],
    deniedH: "Ikke tilladt",
    denied: [
      "Arbejde for en australsk arbejdsgiver",
      `Ophold på mere end ${F.stayMonths} måneder ved en enkelt indrejse`,
      "Ansøgning, mens du opholder dig i Australien",
      "Salg af varer eller tjenesteydelser til offentligheden",
    ],
  },
  border: {
    h2: "Ved indrejsen",
    p: "Medbring det samme pas, som du søgte med – visummet er elektronisk knyttet til det, og der er intet at printe. I de store lufthavne kan rejsende, der opfylder betingelserne, bruge de automatiske SmartGates. Det er Australian Border Force, der på stedet afgør, om du får lov at rejse ind. Australien håndhæver biosikkerhedsreglerne for fødevarer samt plante- og dyreprodukter strengt: Deklarér alt, hvis du er i tvivl.",
  },
  faq: {
    h2: "Ofte stillede spørgsmål",
    items: [
      {
        q: "Er eVisitor virkelig gratis?",
        a: `Ja. Department of Home Affairs opkræver hverken visumgebyr eller servicegebyr for eVisitor (subclass 651). Kommercielle hjemmesider, der angiver en pris, tager betaling for at udfylde formularen – det er ikke nødvendigt.`,
      },
      {
        q: "Hvor længe må jeg blive i Australien?",
        a: `Op til ${F.stayMonths} måneder pr. indrejse. Selve visummet gælder i ${F.validMonths} måneder fra udstedelsen og giver i den periode ubegrænset antal indrejser – du må altså rejse ind flere gange, så længe hvert ophold holder sig inden for grænsen på ${F.stayMonths} måneder.`,
      },
      {
        q: "Må jeg arbejde med eVisitor?",
        a: `Nej. Ansættelse hos en australsk arbejdsgiver er ikke tilladt. Forretningsbesøg som møder, forhandlinger og konferencer er i orden, og du må studere eller tage kurser i op til ${F.studyMonths} måneder. Lønnet arbejde er udelukket.`,
      },
      {
        q: "Kan jeg søge, hvis jeg allerede er i Australien?",
        a: "Nej. Du skal opholde dig uden for Australien, både når du søger, og når visummet udstedes. Er du allerede i landet og vil blive længere, skal du bruge et andet visum.",
      },
      {
        q: "Garanterer eVisitor indrejse?",
        a: "Nej. Det giver dig lov til at rejse til Australien. Selve indrejsen afgøres af Australian Border Force ved ankomsten.",
      },
      {
        q: "Skal børn have deres eget eVisitor?",
        a: "Ja. Alle rejsende skal have deres eget visum, også spædbørn, og hver deres eget pas, der er omfattet af ordningen.",
      },
      {
        q: "Hvad gælder, hvis jeg rejser med et andet pas?",
        a: "Visummet er knyttet til det pas, du søgte med. Rejser du på et andet pas, skal du søge igen. Medbring derfor altid det samme pas, som du angav i ansøgningen.",
      },
    ],
  },
  cta: {
    h2: "Søg dit eVisitor",
    p: "Ansøgningen er gratis og foregår på Department of Home Affairs' hjemmeside. Vi er en uafhængig guide og kan ikke indsende en ansøgning for dig.",
    button: "Til den officielle eVisitor-side",
  },
  footer: {
    disclaimer:
      "Dette er en uafhængig guide. Den har ingen tilknytning til den australske regering eller Department of Home Affairs, og vi indsender ikke ansøgninger. eVisitor er gratis – søg altid via den officielle hjemmeside.",
  },
  ui: {
    updated: "Opdateret",
    backToTop: "Til toppen",
    languages: "Sprog",
    articles: "Flere emner",
    readMore: "Læs mere",
    updatedLabel: "17. august 2026",
  },
  pages: [
    {
      slug: "hvad-er-evisitor",
      title: "Hvad er eVisitor-visummet (subclass 651)?",
      description:
        "eVisitor er et rigtigt visum, ikke en rejsetilladelse. Hvem der kan få det, hvad det giver lov til, og hvor grænserne går.",
      added: "2026-12-19",
      blocks: [
        { h2: "Et visum, ikke et ESTA-modstykke" },
        {
          p: "eVisitor (subclass 651) er et fuldgyldigt australsk besøgsvisum, der udstedes elektronisk og knyttes til dit pas. Der er hverken mærkat eller stempel. Sammenligningen med amerikanske ESTA eller New Zealands NZeTA er misvisende: de er rejsetilladelser, eVisitor er et visum.",
        },
        {
          p: `Danmark er et af de ${F.eligibleCountries} lande, som visummet er beregnet til. Har du et af disse pas, søger du eVisitor – og betaler ${F.fee} for det.`,
        },
        { h2: "Hvad er tilladt" },
        {
          ul: [
            "Turisme, besøg hos familie og venner",
            "Forretningsbesøg: forhandlinger, messer, konferencer",
            `Studier eller uddannelse i op til ${F.studyMonths} måneder`,
            "Ubegrænset antal indrejser i gyldighedsperioden",
          ],
        },
        { h2: "Hvad er ikke tilladt" },
        {
          ul: [
            "Arbejde for en australsk arbejdsgiver",
            "Salg af varer eller tjenesteydelser til offentligheden",
            "Lægebehandling som formål med rejsen",
            `Ophold på mere end ${F.stayMonths} måneder pr. indrejse`,
          ],
        },
        {
          note: "Vil du arbejde, skal du have et andet visum. eVisitor kan ikke ændres til det bagefter.",
        },
        { h2: "Betingelse: Du er uden for Australien" },
        {
          p: "Du skal opholde dig uden for Australien, både når du søger, og når visummet udstedes. eVisitor kan hverken søges eller forlænges fra Australien.",
        },
      ],
    },
    {
      slug: "evisitor-pris",
      title: "Hvad koster eVisitor egentlig?",
      description:
        "Myndighederne tager intet gebyr. Hvorfor der alligevel står priser overalt, og hvordan du genkender den officielle side.",
      added: "2026-12-19",
      blocks: [
        { h2: "Svaret: ingenting" },
        {
          p: `Department of Home Affairs tager intet gebyr for eVisitor: ${F.fee}. Der er heller ikke noget servicegebyr eller ekspeditionsgebyr. Du skal ikke bruge et betalingskort for at søge.`,
        },
        { h2: "Hvorfor står der så priser overalt?" },
        {
          p: "Ser du et beløb for eVisitor på nettet, er det et mellemleds honorar for at udfylde formularen. Selve visummet bliver hverken udstedt hurtigere eller mere sikkert af den grund. Den slags sider er ikke ulovlige, men du betaler for noget, du selv kan klare på få minutter.",
        },
        { h2: "Pas på forvekslingen: ETA koster penge" },
        {
          p: `Har du ikke et af de ${F.eligibleCountries} omfattede pas, skal du i stedet for eVisitor bruge ETA (subclass 601). Den koster ${F.etaFee} og søges udelukkende via en app. Prisangivelser på nettet handler ofte om ETA – ikke om dit visum.`,
        },
        {
          note: "Husk: Dansk pas → eVisitor → gratis. Nævner nogen en pris, menes der enten en tjenesteydelse eller et andet visum.",
        },
        { h2: "Sådan genkender du den officielle side" },
        {
          ul: [
            "Adressen ender på immi.homeaffairs.gov.au",
            "Der kræves ingen betaling",
            "Der er ingen reklamer og ingen hastebehandling mod merbetaling",
          ],
        },
      ],
    },
    {
      slug: "evisitor-dokumenter",
      title: "Hvilke dokumenter skal du bruge til ansøgningen?",
      description:
        "Til eVisitor skal du hverken bruge foto eller betalingsoplysninger. Hvad der faktisk bliver spurgt om, og hvilke oplysninger der udløser opfølgende spørgsmål.",
      added: "2026-12-19",
      blocks: [
        { h2: "Intet foto, ingen betalingsoplysninger" },
        {
          p: "Det er den tydeligste forskel fra andre rejsetilladelser: Til eVisitor skal du hverken uploade pasfoto eller oplyse et betalingskort. Begge dele falder bort, fordi visummet er gratis og udstedes alene på baggrund af dine oplysninger.",
        },
        { h2: "Det skal du have klar" },
        {
          ul: [
            "Pas: nummer, udstedelses- og udløbsdato, udstedende land",
            "Personoplysninger præcis som de står i passet",
            "En e-mailadresse, du kan tjekke, mens du rejser",
            "Oplysninger om formålet med opholdet og den omtrentlige rejseperiode",
          ],
        },
        { h2: "Oplysningerne, hvor det kan gå i stå" },
        {
          p: "Der spørges også om helbred og straffeforhold. Oplyser du noget her – fx tuberkulose tidligere eller en dom – får du ikke automatisk afslag, men myndighederne kan bede om dokumentation. Så tager behandlingen længere tid end de sædvanlige minutter.",
        },
        {
          note: "Forkerte oplysninger er en større risiko end selve forholdet. En oplyst forhistorie fører sjældnere til afslag end en fortiet.",
        },
        { h2: "Skriv navnet præcist" },
        {
          p: "Æ, ø, å og dobbeltnavne er den hyppigste fejlkilde. Skriv stavemåden præcis af fra passets maskinlæsbare felt – der står fx SOERENSEN i stedet for SØRENSEN. Afviger navnet, bliver visummet muligvis ikke fundet ved check-in.",
        },
      ],
    },
    {
      slug: "evisitor-behandlingstid",
      title: "Hvor lang er behandlingstiden?",
      description:
        "Som regel minutter, nogle gange dage. Hvad der forsinker behandlingen, og hvorfor der ikke findes betalt ekspresbehandling.",
      added: "2026-12-19",
      blocks: [
        { h2: "Som regel meget hurtigt" },
        {
          p: `De fleste ansøgninger kontrolleres automatisk og afgøres inden for få minutter. Myndighederne angiver ${DECISION} som det typiske spænd. Det er ikke en garanti – det er en erfaringsværdi.`,
        },
        { h2: "Hvad der forlænger behandlingen" },
        {
          ul: [
            "Oplysninger om helbred eller straffeforhold, der udløser en manuel kontrol",
            "Uoverensstemmelser mellem ansøgningen og passets data",
            "Et pas, der snart udløber",
            "Tidligere visumafslag i Australien",
          ],
        },
        { h2: "Der findes ingen betalt ekspresbehandling" },
        {
          p: "Ingen udbyder kan fremskynde udstedelsen. Den, der sælger hastebehandling mod merbetaling, sælger noget, myndighederne ikke tilbyder. Rækkefølgen i behandlingen kan ikke købes.",
        },
        {
          note: `Læg alligevel en buffer ind: Søg visummet, så snart rejsedatoen ligger fast, og ikke først på afrejsedagen. Det er gyldigt i ${F.validMonths} måneder – en tidlig ansøgning koster dig ingenting.`,
        },
      ],
    },
    {
      slug: "evisitor-tjek-status",
      title: "Tjek status: Er mit visum udstedt?",
      description:
        "Sådan tjekker du status på dit eVisitor, hvis der ikke kommer nogen e-mail – og hvor du aldrig bør indtaste dit pasnummer.",
      added: "2026-12-19",
      blocks: [
        { h2: "Bekræftelsen kommer på e-mail" },
        {
          p: "Når visummet er udstedt, får du en bekræftelse på den adresse, du har oplyst. Der er intet dokument at printe, og der bliver heller ikke spurgt efter det: Visummet er elektronisk knyttet til dit pas og kontrolleres automatisk ved check-in.",
        },
        { h2: "Hvis der ikke kommer nogen e-mail" },
        {
          ul: [
            "Tjek spam- og reklamemappen",
            "Kontrollér, at adressen i ansøgningen var uden tastefejl",
            "Slå status op direkte via VEVO (Visa Entitlement Verification Online)",
          ],
        },
        { h2: "VEVO er den officielle vej" },
        {
          p: "VEVO er de australske myndigheders gratis opslagstjeneste. Her kan du se, om – og hvilket – visum der er registreret på dit pas. Flyselskaberne bruger også denne database.",
        },
        {
          note: "Indtast kun dit pasnummer på sider, der ender på homeaffairs.gov.au. Tredjepartsudbydere, der tilbyder et »statustjek« mod betaling, har du ikke brug for.",
        },
      ],
    },
    {
      slug: "evisitor-ofte-stillede-spoergsmaal",
      title: "Ofte stillede spørgsmål om eVisitor",
      description:
        "Korte svar på de spørgsmål, der oftest bliver stillet før en rejse til Australien.",
      added: "2026-12-19",
      blocks: [
        { h2: "Skal jeg overhovedet have visum som dansker?" },
        {
          p: "Ja. Australien har ingen visumfri indrejse for turister. Også ved en mellemlanding, hvor du forlader transitområdet, skal du have visum. For danske pas er eVisitor det relevante visum.",
        },
        { h2: "Skal jeg printe visummet?" },
        {
          p: "Nej. Det er elektronisk knyttet til passet. Mange tager alligevel bekræftelsesmailen med – det skader ikke, men det er ikke nødvendigt.",
        },
        { h2: "Jeg har fået nyt pas. Gælder visummet stadig?" },
        {
          p: "Ja, hvis du får det nye pas tilknyttet. Det gør du ved at opdatere dine pasoplysninger i ImmiAccount (Update details → Change of passport details). Ifølge Department of Home Affairs bliver det nye pas tilknyttet dit eksisterende eVisitor inden for 3 arbejdsdage. Det er ikke nødvendigt at søge eVisitor igen. Kun indehavere af en ETA (subclass 601) skal søge på ny med det nye pas.",
        },
        { h2: "Jeg har dobbelt statsborgerskab. Hvilket pas gælder?" },
        {
          p: "Det pas, du rejser ind på. Søg visummet til netop det pas, og rejs så også med det.",
        },
        { h2: "Kan jeg forlænge på stedet?" },
        {
          p: `Nej. Et eVisitor kan hverken forlænges eller søges på ny inde i Australien. Vil du blive længere end ${F.stayMonths} måneder, skal du have et andet visum – og det skal afklares i god tid.`,
        },
        { h2: "Er rejseforsikring et krav?" },
        {
          p: "Ikke for visummet. Australien kræver ingen dokumentation. Da lægebehandling er dyr for besøgende, anbefales en forsikring dog kraftigt.",
        },
      ],
    },
    {
      slug: "om-siden",
      title: "Om siden og oplysninger om udgiveren",
      description:
        "Oplysninger om udgiveren af denne uafhængige guide til det australske eVisitor-visum samt bemærkninger om indhold og ansvar.",
      added: "2026-12-19",
      blocks: [
        { h2: "Hvem der driver siden" },
        {
          p: "Denne hjemmeside er en uafhængig, redaktionel guide til det australske eVisitor-visum (subclass 651). Den drives ikke af en myndighed og har ingen tilknytning til den australske regering eller Department of Home Affairs.",
        },
        {
          p: "Udgiver: MediaX Co., Ltd. (Japan). Henvendelser bedes sendt til webmaster@mediax.biz.",
        },
        { h2: "Hvad vi ikke gør" },
        {
          ul: [
            "Vi indsender ikke visumansøgninger og modtager ikke ansøgninger.",
            "Vi tager ikke betaling for oplysningerne på denne side.",
            "Vi yder ikke juridisk rådgivning eller immigrationsrådgivning.",
          ],
        },
        { h2: "Indhold og aktualitet" },
        {
          p: "Alle oplysninger bygger på Department of Home Affairs' offentliggørelser på den angivne kontroldato. Immigrationsregler ændrer sig; den officielle side er altid afgørende. Finder du en fejl, så skriv til os – så retter vi den.",
        },
        {
          note: "Før du træffer beslutninger om din rejse, bør du altid kontrollere oplysningerne på immi.homeaffairs.gov.au.",
        },
      ],
    },
    {
      slug: "privatlivspolitik",
      title: "Privatlivspolitik",
      description:
        "Hvilke data denne hjemmeside indsamler, hvorfor de indsamles, og hvilke rettigheder du har efter GDPR.",
      added: "2026-12-19",
      blocks: [
        { h2: "Kort fortalt" },
        {
          p: "Denne hjemmeside er en statisk informationsside. Vi kræver ingen registrering, sælger ingen produkter og beder ikke om pasoplysninger. Personoplysninger behandles kun i det omfang, det er teknisk nødvendigt for at drive siden.",
        },
        { h2: "Serverlogdata" },
        {
          p: "Siden leveres via Cloudflare Pages. Når du besøger siden, behandler udbyderen teknisk nødvendige data som IP-adresse, dato og klokkeslæt, den besøgte adresse samt oplysninger om browser og styresystem. Disse data bruges til sikker drift og til at afværge angreb.",
        },
        { h2: "Cookies og analyse" },
        {
          p: "Vi bruger ingen reklamecookies og indlejrer ingen sporingsscripts fra tredjeparter. Skulle der senere blive tilføjet trafikmåling, oplyser vi om det her, før den bliver aktiveret.",
        },
        { h2: "Eksterne links" },
        {
          p: "Vi linker til de australske myndigheders officielle sider. Ansvaret for indholdet på de linkede sider ligger hos deres udgivere, og deres respektive privatlivsregler gælder dér.",
        },
        { h2: "Dine rettigheder" },
        {
          ul: [
            "Indsigt i de data, der behandles om dig",
            "Berigtigelse af forkerte data",
            "Sletning, medmindre der er pligt til at opbevare dem",
            "Begrænsning af behandlingen og indsigelse",
            "Klage til en databeskyttelsesmyndighed",
          ],
        },
        {
          p: "Henvendelser om databeskyttelse kan sendes til webmaster@mediax.biz.",
        },
      ],
    },
    {
      slug: "vilkaar-for-brug",
      title: "Vilkår for brug",
      description:
        "Vilkår for brug af denne uafhængige guide til det australske eVisitor-visum.",
      added: "2026-12-19",
      blocks: [
        { h2: "Formålet med siden" },
        {
          p: "Indholdet på denne hjemmeside er generel information om det australske eVisitor-visum. Det udgør ikke juridisk rådgivning eller immigrationsrådgivning og etablerer intet klientforhold.",
        },
        { h2: "Ingen sagsbehandling" },
        {
          p: "Vi er hverken mellemmand eller myndighed. Ansøgninger indsendes udelukkende på Department of Home Affairs' officielle hjemmeside. Vi modtager ingen ansøgninger, ingen gebyrer og ingen pasoplysninger.",
        },
        { h2: "Ansvar" },
        {
          p: "Vi bestræber os på at give omhyggeligt kontrollerede og aktuelle oplysninger, men kan ikke garantere, at de er fuldstændige og korrekte. For skader, der opstår ved brug af disse oplysninger, hæfter vi kun ved forsæt eller grov uagtsomhed.",
        },
        { h2: "Ophavsret" },
        {
          p: "Tekster og design på denne side er ophavsretligt beskyttet. Gengivelse af hele sider er ikke tilladt uden samtykke; korte citater med kildeangivelse og link er velkomne.",
        },
        { h2: "Ændringer" },
        {
          p: "Vi kan tilpasse disse vilkår, hvis siden eller de juridiske krav ændrer sig. Den version, der til enhver tid er offentliggjort på denne side, er gældende.",
        },
      ],
    },
  ],
  articles: [
    {
      slug: "evisitor-ansoegning-trin-for-trin",
      title: "Søg eVisitor: trin for trin gennem den officielle formular",
      description:
        "Fra ImmiAccount til bekræftelsesmailen: hvilke oplysninger den officielle eVisitor-formular kræver, og hvor ansøgninger typisk går i stå.",
      added: "2026-12-19",
      blocks: [
        {
          p: `Ansøgningen om eVisitor (subclass 651) foregår helt online på Department of Home Affairs' hjemmeside. Den koster ${F.fee}. Du skal bruge et gyldigt pas, en e-mailadresse og omkring et kvarter.`,
        },
        { h2: "1. Opret en ImmiAccount" },
        {
          p: "Alle ansøgninger går gennem en brugerkonto, der hedder ImmiAccount. Opret den med en e-mailadresse, du bruger fast: Afgørelsen bliver sendt til netop den adresse.",
        },
        { h2: "2. Personoplysninger og pas" },
        {
          p: "Skriv navn, pasnummer, udstedelses- og udløbsdato præcis som i passet – også æ, ø, å og bindestreger. Afvigelser er den hyppigste årsag til opfølgende spørgsmål.",
        },
        {
          ul: [
            "Passet skal være gyldigt, når du søger.",
            "Visummet knyttes til dette ene pas.",
            "Får du nyt pas, opdaterer du pasoplysningerne i ImmiAccount; det er ikke nødvendigt at søge igen.",
          ],
        },
        { h2: "3. Helbred og straffeforhold" },
        {
          p: "Du svarer på spørgsmål om tuberkulose, om planlagt behandling i Australien og om domme. Svar sandfærdigt: Forkerte oplysninger fører til afslag og kan belaste fremtidige ansøgninger.",
        },
        {
          note: "Ukomplicerede ansøgninger afgøres ofte automatisk. Så snart en oplysning skal kontrolleres, kan det tage betydeligt længere tid – søg derfor ikke først lige før afrejsen.",
        },
        { h2: "4. Indsend og vent på afgørelsen" },
        {
          p: `Når du har indsendt, får du en bekræftelse i ImmiAccount. Mange afgørelser falder på ${DECISION}. Gem meddelelsen om udstedelsen, selv om den ikke bliver forlangt ved check-in – den er det nemmeste bevis, hvis der opstår spørgsmål.`,
        },
        { h2: "Hvor ansøgninger går i stå" },
        {
          ul: [
            "Ansøgning fra Australien – det er ikke muligt.",
            "Tastefejl i pasnummeret.",
            "Tastefejl i e-mailadressen, så afgørelsen aldrig når frem.",
            "Betalte formularhjælpere, der tager et gebyr, selv om visummet er gratis.",
          ],
        },
      ],
    },
    {
      slug: "evisitor-eller-eta",
      title: "eVisitor eller ETA? Hvilket visum gælder for hvilket pas",
      description: `Australien har to elektroniske besøgsvisa. eVisitor er gratis og gælder for europæiske pas, ETA koster ${F.etaFee} og søges kun via en app.`,
      added: "2026-12-19",
      blocks: [
        {
          p: "Australien udsteder to elektroniske visa til korte rejser, og de er lette at forveksle. Forskellen ligger ikke i rejsens formål, men i statsborgerskabet.",
        },
        { h2: "eVisitor (subclass 651)" },
        {
          ul: [
            `For pas fra ${F.eligibleCountries} europæiske lande, herunder Danmark`,
            `Gebyr: ${F.fee}`,
            `Gyldigt i ${F.validMonths} måneder, ophold op til ${F.stayMonths} måneder pr. indrejse`,
            "Ansøgning via hjemmesiden (ImmiAccount) – der findes ingen app til det",
          ],
        },
        { h2: "ETA (subclass 601)" },
        {
          ul: [
            "For pas fra lande som Japan, USA, Canada, Singapore, Malaysia, Sydkorea",
            `Gebyr: ${F.etaFee}`,
            "Ansøgning udelukkende via den officielle app, som aflæser chippen i passet",
            "Gyldighed og opholdets længde svarer i alt væsentligt til eVisitor",
          ],
        },
        { h2: "Hvad det betyder i praksis" },
        {
          p: "Med dansk pas søger du eVisitor og betaler ingenting. Rejser du sammen med en person, der har et ikke-europæisk pas, skal vedkommende bruge ETA og dermed en smartphone med NFC – tag højde for det, når I booker sammen.",
        },
        {
          note: `Er man ikke omfattet af nogen af dem, skal man bruge det gebyrbelagte besøgsvisum (subclass 600). Opdateret: 17. august 2026.`,
        },
      ],
    },
    {
      slug: "evisitor-gyldighed-og-ophold",
      title: "Gyldighed, opholdets længde og flere indrejser",
      description: `Hvordan de ${F.validMonths} måneders gyldighed og de ${F.stayMonths} måneders ophold pr. indrejse hænger sammen – med eksempler på længere rejser.`,
      added: "2026-12-19",
      blocks: [
        {
          p: `Med eVisitor bliver to perioder ofte blandet sammen: visummets gyldighed (${F.validMonths} måneder) og den tilladte længde af et enkelt ophold (${F.stayMonths} måneder).`,
        },
        { h2: "Gyldigheden" },
        {
          p: `Visummet gælder i ${F.validMonths} måneder fra udstedelsesdagen – ikke fra indrejsen. Udløber dit pas før, ophører muligheden for at bruge visummet sammen med passet.`,
        },
        { h2: "Opholdet" },
        {
          p: `Hver enkelt indrejse må vare op til ${F.stayMonths} måneder. Inden for gyldighedsperioden kan du rejse ind så mange gange, du vil, så længe hvert ophold holder sig inden for den grænse.`,
        },
        { h2: "Eksempel på en længere rejse" },
        {
          ul: [
            "Udstedelse i marts: Visummet gælder til marts året efter.",
            `Indrejse i april, ophold til juli – det er ${F.stayMonths} måneder og dermed maksimum.`,
            "Udrejse til New Zealand og derefter ny indrejse i Australien: En ny optælling begynder.",
          ],
        },
        {
          note: "Korte ud- og genindrejser, der kun har til formål at nulstille fristen, bliver bemærket ved grænsekontrollen. Det er Australian Border Force, der i hvert enkelt tilfælde afgør indrejse og tilladt opholdslængde.",
        },
        { h2: "Hvis du vil blive længere" },
        {
          p: "Det er ikke muligt at forlænge eVisitor i landet. Vil du blive længere, skal du søge et andet visum – og som regel fra et sted uden for Australien.",
        },
      ],
    },
  ],
};
