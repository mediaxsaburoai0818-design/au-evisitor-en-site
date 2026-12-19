import { FACTS as F, type LangContent } from "./_schema";
const DECISION = "noen minutter til noen dager"; // = F.decisionTypical（表示用・ノルウェー語）

/**
 * ノルウェー語ブークモール（/no/）。読者＝ノルウェーのパスポート保持者。
 *
 * ⚠️ 数値は F（data/facts.ts）から入れる。文中に直接書かない。
 * ⚠️ ノルウェーはeVisitorの対象36か国に含まれる（2026-12-19 immi.homeaffairs.gov.au の evisitor-651 で確認）
 *    ＝「あなたは対象です・無料です」と言い切れる。ドイツ語版（de.ts）と同じく、
 *    「対象であることを前提に、無料であることと申請の流れ」を主役にしている。
 * ⚠️ ノルウェーはETA（subclass 601）の対象国にも含まれる（electronic-travel-authority-601 で確認）＝ドイツと同じ状況。
 *    ただし有料（F.etaFee）なので、ドイツ語版と同じく無料のeVisitorを案内する。
 * ⚠️ ノルウェーはEU加盟国ではない（EEA加盟）。「EU諸国」に含めて書かない。対象36か国のうちEU外の欧州国として名指しする。
 * ⚠️ 呼びかけは du（現代ノルウェー語の標準）。De は使わない。役所の手続きの説明なので砕けすぎない。
 */
export const no: LangContent = {
  code: "no",
  htmlLang: "no",
  label: "Norsk",
  audience: "Norge",
  meta: {
    title: `eVisitor (subclass 651) for nordmenn: gratis til Australia`,
    description: `Nordmenn trenger eVisitor-visumet (subclass 651) til Australia: gratis, gyldig i ${F.validMonths} måneder, opptil ${F.stayMonths} måneder per innreise. Søk kun via den offisielle siden.`,
  },
  header: {
    site: "eVisitor-guiden",
    tagline: "Australia · eVisitor-visum (subclass 651)",
    official: "Offisiell side",
  },
  hero: {
    eyebrow: "Australia · eVisitor · subclass 651",
    h1Before: "For nordmenn er eVisitor-visumet ",
    h1Highlight: "gratis",
    h1After: "",
    lead: `Norge er ett av de ${F.eligibleCountries} landene som Australia har eVisitor-visumet for. Myndighetene tar ikke noe gebyr: ${F.fee}. Visumet er gyldig i ${F.validMonths} måneder og gir opphold på opptil ${F.stayMonths} måneder per innreise.`,
    ctaPrimary: "Søk på den offisielle siden",
    ctaSecondary: "Hva koster det egentlig?",
    disclaimer: "Uavhengig guide · ingen tilknytning til den australske regjeringen · Oppdatert",
    imageAlt: "Solfylt australsk kyst med turkist vann og gyllen sandstrand",
  },
  stats: [
    { v: F.fee, l: "Gebyr", s: "Ingen søknadsgebyr" },
    { v: `${F.validMonths} måneder`, l: "Gyldighet", s: "Ubegrenset antall innreiser" },
    { v: `${F.stayMonths} måneder`, l: "Opphold per innreise", s: "Ferie eller forretningsbesøk" },
    { v: F.eligibleCountries.toString(), l: "Omfattede land", s: "Norge er med" },
  ],
  whatIs: {
    h2: "Hva er eVisitor-visumet?",
    p1: "eVisitor (subclass 651) er et fullverdig besøksvisum til Australia som utstedes elektronisk. Det knyttes til passet ditt – det er verken klistremerke eller stempel. Visumet dekker turistreiser og forretningsbesøk.",
    p2: `Det gjelder i ${F.validMonths} måneder fra utstedelsen, gir ubegrenset antall innreiser, og hvert opphold kan vare i opptil ${F.stayMonths} måneder. Du må oppholde deg utenfor Australia både når du søker, og når visumet utstedes.`,
  },
  features: [
    {
      h: "Et visum, ikke en reisetillatelse",
      p: "I motsetning til for eksempel New Zealands NZeTA er eVisitor et ordentlig visum. Det utstedes elektronisk og kontrolleres automatisk ved innsjekking.",
    },
    {
      h: "Norge er omfattet",
      p: `Norge er ikke medlem av EU, men står på listen over de ${F.eligibleCountries} omfattede landene – sammen med alle EU-landene, Storbritannia (kun pass som British Citizen), Island og Sveits. Har du ikke et av disse passene, må du i stedet bruke ETA.`,
    },
    {
      h: "Gratis – kun på den offisielle siden",
      p: `Myndighetene tar ikke noe gebyr. Ser du en pris for eVisitor på nettet, betaler du for hjelp til å fylle ut skjemaet, ikke for visumet. Til sammenligning koster ETA for andre pass ${F.etaFee}.`,
    },
  ],
  eligibility: {
    h2: "Hvilket visum gjelder for hvilket pass?",
    lead: "«Gratis» gjelder bare eVisitor, og eVisitor gjelder bare europeiske pass. Det er her de fleste misforståelsene oppstår.",
    th: ["Ditt pass", "Visum", "Pris", "Søknad"],
    rows: [
      [
        `EU, Norge, Island, Sveits, Storbritannia (kun British Citizen) og andre europeiske land (${F.eligibleCountries} i alt)`,
        "eVisitor (subclass 651)",
        F.fee,
        "Nettsiden til Department of Home Affairs (ImmiAccount)",
      ],
      [
        "Japan, USA, Canada, Singapore, Malaysia, Sør-Korea med flere",
        "ETA (subclass 601)",
        F.etaFee,
        "Kun via den offisielle appen",
      ],
      ["Ikke omfattet av noen av dem", "Besøksvisum (subclass 600)", "gebyrbelagt", "Nettsiden til Department of Home Affairs"],
    ],
    note: `ETA kan ikke søkes via nettsiden, bare via den offisielle appen, som leser av brikken i passet. For eVisitor er det omvendt: ingen app, bare nettsiden. Kontrollert 17. august 2026.`,
  },
  steps: {
    h2: "Slik søker du eVisitor",
    items: [
      {
        h: "Sjekk passet ditt",
        p: "Det norske passet ditt må være gyldig når du søker, og bør dekke hele den planlagte reisen. Visumet knyttes til akkurat dette passet.",
      },
      {
        h: "Søk fra et sted utenfor Australia",
        p: "Søknaden gjøres på nettsiden til Department of Home Affairs med en ImmiAccount. Du må befinne deg utenfor Australia når du søker, og når visumet utstedes.",
      },
      {
        h: "Oppgi helse og eventuelle straffeforhold",
        p: "Du må gi opplysninger om helsen din og eventuelle dommer. Enkle søknader avgjøres automatisk; opplysninger som krever nærmere kontroll, er den vanligste årsaken til forsinkelser.",
      },
      {
        h: "Vent på bekreftelsen på e-post",
        p: `Mange søknader avgjøres i løpet av ${DECISION}, men det er ikke garantert. Søk visumet før du gjør bestillinger som ikke kan refunderes, og ta vare på bekreftelsen sammen med reisedokumentene dine.`,
      },
    ],
    cta: "Start på den offisielle eVisitor-siden",
  },
  rules: {
    h2: "Hva er tillatt – og hva er ikke",
    allowedH: "Tillatt",
    allowed: [
      "Ferie, besøk hos familie og venner",
      "Forretningsbesøk: møter, forhandlinger, konferanser",
      `Studier eller kurs i opptil ${F.studyMonths} måneder`,
      "Ubegrenset antall utreiser og gjeninnreiser i gyldighetsperioden",
    ],
    deniedH: "Ikke tillatt",
    denied: [
      "Arbeid for en australsk arbeidsgiver",
      `Opphold på mer enn ${F.stayMonths} måneder ved én innreise`,
      "Søknad mens du oppholder deg i Australia",
      "Salg av varer eller tjenester til allmennheten",
    ],
  },
  border: {
    h2: "Ved innreisen",
    p: "Ta med det samme passet som du søkte med – visumet er elektronisk knyttet til det, og det er ingenting å skrive ut. På de store flyplassene kan reisende som oppfyller vilkårene, bruke de automatiske SmartGates. Det er Australian Border Force som på stedet avgjør om du får reise inn. Australia håndhever biosikkerhetsreglene for matvarer og plante- og dyreprodukter strengt: Deklarer alt hvis du er i tvil.",
  },
  faq: {
    h2: "Vanlige spørsmål",
    items: [
      {
        q: "Er eVisitor virkelig gratis?",
        a: `Ja. Department of Home Affairs tar verken visumgebyr eller servicegebyr for eVisitor (subclass 651). Kommersielle nettsider som oppgir en pris, tar betalt for å fylle ut skjemaet – det er ikke nødvendig.`,
      },
      {
        q: "Hvor lenge kan jeg bli i Australia?",
        a: `Opptil ${F.stayMonths} måneder per innreise. Selve visumet gjelder i ${F.validMonths} måneder fra utstedelsen og gir i den perioden ubegrenset antall innreiser – du kan altså reise inn flere ganger, så lenge hvert opphold holder seg innenfor grensen på ${F.stayMonths} måneder.`,
      },
      {
        q: "Kan jeg arbeide med eVisitor?",
        a: `Nei. Ansettelse hos en australsk arbeidsgiver er ikke tillatt. Forretningsbesøk som møter, forhandlinger og konferanser er i orden, og du kan studere eller ta kurs i opptil ${F.studyMonths} måneder. Lønnet arbeid er utelukket.`,
      },
      {
        q: "Kan jeg søke hvis jeg allerede er i Australia?",
        a: "Nei. Du må oppholde deg utenfor Australia både når du søker, og når visumet utstedes. Er du allerede i landet og vil bli lenger, trenger du et annet visum.",
      },
      {
        q: "Garanterer eVisitor innreise?",
        a: "Nei. Det gir deg lov til å reise til Australia. Selve innreisen avgjøres av Australian Border Force ved ankomst.",
      },
      {
        q: "Må barn ha sitt eget eVisitor?",
        a: "Ja. Alle som reiser, må ha sitt eget visum, også spedbarn, og hver sitt eget pass som er omfattet av ordningen.",
      },
      {
        q: "Hva gjelder hvis jeg reiser med et annet pass?",
        a: "Visumet er knyttet til passet du søkte med. Reiser du med et annet pass, må du søke på nytt. Ta derfor alltid med det samme passet som du oppga i søknaden.",
      },
    ],
  },
  cta: {
    h2: "Søk ditt eVisitor",
    p: "Søknaden er gratis og gjøres på nettsiden til Department of Home Affairs. Vi er en uavhengig guide og kan ikke sende inn en søknad for deg.",
    button: "Til den offisielle eVisitor-siden",
  },
  footer: {
    disclaimer:
      "Dette er en uavhengig guide. Den har ingen tilknytning til den australske regjeringen eller Department of Home Affairs, og vi sender ikke inn søknader. eVisitor er gratis – søk alltid via den offisielle nettsiden.",
  },
  ui: {
    updated: "Oppdatert",
    backToTop: "Til toppen",
    languages: "Språk",
    articles: "Flere emner",
    readMore: "Les mer",
    updatedLabel: "17. august 2026",
  },
  pages: [
    {
      slug: "hva-er-evisitor",
      title: "Hva er eVisitor-visumet (subclass 651)?",
      description:
        "eVisitor er et ordentlig visum, ikke en reisetillatelse. Hvem som kan få det, hva det gir lov til, og hvor grensene går.",
      added: "2026-12-19",
      blocks: [
        { h2: "Et visum, ikke et ESTA-motstykke" },
        {
          p: "eVisitor (subclass 651) er et fullverdig australsk besøksvisum som utstedes elektronisk og knyttes til passet ditt. Det er verken klistremerke eller stempel. Sammenligningen med amerikanske ESTA eller New Zealands NZeTA er misvisende: De er reisetillatelser, eVisitor er et visum.",
        },
        {
          p: `Norge er ett av de ${F.eligibleCountries} landene som visumet er beregnet på. Har du et av disse passene, søker du eVisitor – og betaler ${F.fee} for det.`,
        },
        { h2: "Hva er tillatt" },
        {
          ul: [
            "Turisme, besøk hos familie og venner",
            "Forretningsbesøk: forhandlinger, messer, konferanser",
            `Studier eller utdanning i opptil ${F.studyMonths} måneder`,
            "Ubegrenset antall innreiser i gyldighetsperioden",
          ],
        },
        { h2: "Hva er ikke tillatt" },
        {
          ul: [
            "Arbeid for en australsk arbeidsgiver",
            "Salg av varer eller tjenester til allmennheten",
            "Medisinsk behandling som formål med reisen",
            `Opphold på mer enn ${F.stayMonths} måneder per innreise`,
          ],
        },
        {
          note: "Vil du arbeide, trenger du et annet visum. eVisitor kan ikke gjøres om til det i ettertid.",
        },
        { h2: "Vilkår: Du er utenfor Australia" },
        {
          p: "Du må oppholde deg utenfor Australia både når du søker, og når visumet utstedes. eVisitor kan verken søkes eller forlenges fra Australia.",
        },
      ],
    },
    {
      slug: "evisitor-pris",
      title: "Hva koster eVisitor egentlig?",
      description:
        "Myndighetene tar ikke noe gebyr. Hvorfor det likevel står priser overalt, og hvordan du kjenner igjen den offisielle siden.",
      added: "2026-12-19",
      blocks: [
        { h2: "Svaret: ingenting" },
        {
          p: `Department of Home Affairs tar ikke noe gebyr for eVisitor: ${F.fee}. Det er heller ikke noe servicegebyr eller ekspedisjonsgebyr. Du trenger ikke betalingskort for å søke.`,
        },
        { h2: "Hvorfor står det da priser overalt?" },
        {
          p: "Ser du et beløp for eVisitor på nettet, er det honoraret til et mellomledd for å fylle ut skjemaet. Selve visumet blir verken utstedt raskere eller innvilget sikrere av den grunn. Slike sider er ikke ulovlige, men du betaler for noe du kan ordne selv på noen få minutter.",
        },
        { h2: "Fare for forveksling: ETA koster penger" },
        {
          p: `Har du ikke et av de ${F.eligibleCountries} omfattede passene, må du bruke ETA (subclass 601) i stedet for eVisitor. Den koster ${F.etaFee} og søkes utelukkende via en app. Prisopplysninger på nettet gjelder ofte ETA – ikke ditt visum.`,
        },
        {
          note: "Husk: Norsk pass → eVisitor → gratis. Nevner noen en pris, menes det enten en tjeneste eller et annet visum.",
        },
        { h2: "Slik kjenner du igjen den offisielle siden" },
        {
          ul: [
            "Adressen slutter på immi.homeaffairs.gov.au",
            "Det kreves ingen betaling",
            "Det er ingen reklame og ingen hastebehandling mot tillegg i prisen",
          ],
        },
      ],
    },
    {
      slug: "evisitor-dokumenter",
      title: "Hvilke dokumenter trenger du til søknaden?",
      description:
        "Til eVisitor trenger du verken bilde eller betalingsopplysninger. Hva det faktisk spørres om, og hvilke opplysninger som fører til oppfølgingsspørsmål.",
      added: "2026-12-19",
      blocks: [
        { h2: "Ingen bilde, ingen betalingsopplysninger" },
        {
          p: "Det er den tydeligste forskjellen fra andre reisetillatelser: Til eVisitor trenger du verken å laste opp passbilde eller oppgi betalingskort. Begge deler faller bort fordi visumet er gratis og utstedes kun på grunnlag av opplysningene dine.",
        },
        { h2: "Dette bør du ha klart" },
        {
          ul: [
            "Pass: nummer, utstedelses- og utløpsdato, utstedende land",
            "Personopplysninger nøyaktig slik de står i passet",
            "En e-postadresse du kan sjekke mens du er på reise",
            "Opplysninger om formålet med oppholdet og omtrentlig reiseperiode",
          ],
        },
        { h2: "Opplysningene der det kan stoppe opp" },
        {
          p: "Det spørres også om helse og straffeforhold. Oppgir du noe her – for eksempel tidligere tuberkulose eller en dom – får du ikke automatisk avslag, men myndighetene kan be om dokumentasjon. Da tar behandlingen lenger tid enn de vanlige minuttene.",
        },
        {
          note: "Uriktige opplysninger er en større risiko enn selve forholdet. En forhistorie som oppgis, fører sjeldnere til avslag enn en som holdes skjult.",
        },
        { h2: "Skriv navnet nøyaktig" },
        {
          p: "Æ, ø, å og doble navn er den vanligste feilkilden. Skriv av stavemåten nøyaktig fra passets maskinlesbare felt – der står det for eksempel SOERENSEN i stedet for SØRENSEN. Avviker navnet, blir visumet kanskje ikke funnet ved innsjekking.",
        },
      ],
    },
    {
      slug: "evisitor-behandlingstid",
      title: "Hvor lang er behandlingstiden?",
      description:
        "Som regel minutter, noen ganger dager. Hva som forsinker behandlingen, og hvorfor det ikke finnes betalt ekspressbehandling.",
      added: "2026-12-19",
      blocks: [
        { h2: "Som regel svært raskt" },
        {
          p: `De fleste søknader kontrolleres automatisk og avgjøres i løpet av få minutter. Myndighetene oppgir ${DECISION} som det typiske spennet. Det er ingen garanti – det er en erfaringsverdi.`,
        },
        { h2: "Hva som forlenger behandlingen" },
        {
          ul: [
            "Opplysninger om helse eller straffeforhold som utløser en manuell kontroll",
            "Avvik mellom søknaden og passopplysningene",
            "Et pass som snart utløper",
            "Tidligere visumavslag i Australia",
          ],
        },
        { h2: "Det finnes ingen betalt ekspressbehandling" },
        {
          p: "Ingen tilbydere kan fremskynde utstedelsen. Den som selger hastebehandling mot tillegg i prisen, selger noe myndighetene ikke tilbyr. Rekkefølgen i behandlingen kan ikke kjøpes.",
        },
        {
          note: `Legg likevel inn en buffer: Søk visumet så snart reisedatoen er bestemt, og ikke først på avreisedagen. Det er gyldig i ${F.validMonths} måneder – en tidlig søknad koster deg ingenting.`,
        },
      ],
    },
    {
      slug: "evisitor-sjekk-status",
      title: "Sjekk status: Er visumet mitt utstedt?",
      description:
        "Slik sjekker du status på eVisitor hvis det ikke kommer noen e-post – og hvor du aldri bør skrive inn passnummeret ditt.",
      added: "2026-12-19",
      blocks: [
        { h2: "Bekreftelsen kommer på e-post" },
        {
          p: "Når visumet er utstedt, får du en bekreftelse til adressen du har oppgitt. Det er ikke noe dokument å skrive ut, og det blir heller ikke etterspurt: Visumet er elektronisk knyttet til passet ditt og kontrolleres automatisk ved innsjekking.",
        },
        { h2: "Hvis det ikke kommer noen e-post" },
        {
          ul: [
            "Sjekk søppelpost- og reklamemappen",
            "Kontroller at adressen i søknaden var uten skrivefeil",
            "Slå opp status direkte via VEVO (Visa Entitlement Verification Online)",
          ],
        },
        { h2: "VEVO er den offisielle veien" },
        {
          p: "VEVO er de australske myndighetenes gratis oppslagstjeneste. Her kan du se om – og hvilket – visum som er registrert på passet ditt. Flyselskapene bruker også denne databasen.",
        },
        {
          note: "Skriv bare inn passnummeret ditt på sider som slutter på homeaffairs.gov.au. Tredjepartstilbydere som tilbyr en «statussjekk» mot betaling, har du ikke bruk for.",
        },
      ],
    },
    {
      slug: "evisitor-vanlige-sporsmal",
      title: "Vanlige spørsmål om eVisitor",
      description:
        "Korte svar på spørsmålene som oftest stilles før en reise til Australia.",
      added: "2026-12-19",
      blocks: [
        { h2: "Trenger jeg i det hele tatt visum som nordmann?" },
        {
          p: "Ja. Australia har ingen visumfri innreise for turister. Også ved en mellomlanding der du forlater transittområdet, trenger du visum. For norske pass er eVisitor det aktuelle visumet.",
        },
        { h2: "Må jeg skrive ut visumet?" },
        {
          p: "Nei. Det er elektronisk knyttet til passet. Mange tar likevel med bekreftelsen på e-post – det skader ikke, men det er ikke nødvendig.",
        },
        { h2: "Jeg har fått nytt pass. Gjelder visumet fortsatt?" },
        {
          p: "Ja, hvis du får det nye passet knyttet til visumet. Det gjør du ved å oppdatere passopplysningene dine i ImmiAccount (Update details → Change of passport details). Ifølge Department of Home Affairs blir det nye passet knyttet til ditt eksisterende eVisitor innen 3 virkedager. Det er ikke nødvendig å søke eVisitor på nytt. Bare innehavere av en ETA (subclass 601) må søke på nytt med det nye passet.",
        },
        { h2: "Jeg har dobbelt statsborgerskap. Hvilket pass gjelder?" },
        {
          p: "Passet du reiser inn med. Søk visumet for akkurat det passet, og reis så også med det.",
        },
        { h2: "Kan jeg forlenge på stedet?" },
        {
          p: `Nei. Et eVisitor kan verken forlenges eller søkes på nytt mens du er i Australia. Vil du bli lenger enn ${F.stayMonths} måneder, trenger du et annet visum – og det må avklares i god tid.`,
        },
        { h2: "Er reiseforsikring et krav?" },
        {
          p: "Ikke for visumet. Australia krever ingen dokumentasjon. Siden medisinsk behandling er dyrt for besøkende, anbefales en forsikring likevel sterkt.",
        },
      ],
    },
    {
      slug: "om-nettstedet",
      title: "Om nettstedet og opplysninger om utgiveren",
      description:
        "Opplysninger om utgiveren av denne uavhengige guiden til det australske eVisitor-visumet, samt merknader om innhold og ansvar.",
      added: "2026-12-19",
      blocks: [
        { h2: "Hvem som driver nettstedet" },
        {
          p: "Dette nettstedet er en uavhengig, redaksjonell guide til det australske eVisitor-visumet (subclass 651). Det drives ikke av en myndighet og har ingen tilknytning til den australske regjeringen eller Department of Home Affairs.",
        },
        {
          p: "Utgiver: MediaX Co., Ltd. (Japan). Henvendelser kan sendes til webmaster@mediax.biz.",
        },
        { h2: "Hva vi ikke gjør" },
        {
          ul: [
            "Vi sender ikke inn visumsøknader og tar ikke imot søknader.",
            "Vi tar ikke betalt for opplysningene på dette nettstedet.",
            "Vi gir ikke juridisk rådgivning eller rådgivning om innvandring.",
          ],
        },
        { h2: "Innhold og aktualitet" },
        {
          p: "Alle opplysninger bygger på det Department of Home Affairs har publisert per den oppgitte kontrolldatoen. Innvandringsregler endres; den offisielle siden er alltid avgjørende. Finner du en feil, skriv til oss – så retter vi den.",
        },
        {
          note: "Før du tar beslutninger om reisen din, bør du alltid kontrollere opplysningene på immi.homeaffairs.gov.au.",
        },
      ],
    },
    {
      slug: "personvern",
      title: "Personvernerklæring",
      description:
        "Hvilke data dette nettstedet samler inn, hvorfor de samles inn, og hvilke rettigheter du har etter GDPR.",
      added: "2026-12-19",
      blocks: [
        { h2: "Kort fortalt" },
        {
          p: "Dette nettstedet er en statisk informasjonsside. Vi krever ingen registrering, selger ingen produkter og ber ikke om passopplysninger. Personopplysninger behandles bare i den grad det er teknisk nødvendig for å drive nettstedet.",
        },
        { h2: "Serverlogger" },
        {
          p: "Nettstedet leveres via Cloudflare Pages. Når du besøker siden, behandler leverandøren teknisk nødvendige data som IP-adresse, dato og klokkeslett, den besøkte adressen samt opplysninger om nettleser og operativsystem. Disse dataene brukes til sikker drift og til å avverge angrep.",
        },
        { h2: "Informasjonskapsler og analyse" },
        {
          p: "Vi bruker ingen informasjonskapsler for reklame og bygger ikke inn sporingsskript fra tredjeparter. Skulle det senere bli lagt til trafikkmåling, opplyser vi om det her før den blir aktivert.",
        },
        { h2: "Eksterne lenker" },
        {
          p: "Vi lenker til de offisielle sidene til australske myndigheter. Ansvaret for innholdet på sidene det lenkes til, ligger hos utgiverne deres, og deres respektive personvernregler gjelder der.",
        },
        { h2: "Dine rettigheter" },
        {
          ul: [
            "Innsyn i dataene som behandles om deg",
            "Retting av uriktige data",
            "Sletting, med mindre det finnes en plikt til å oppbevare dem",
            "Begrensning av behandlingen og protest",
            "Klage til en tilsynsmyndighet for personvern",
          ],
        },
        {
          p: "Henvendelser om personvern kan sendes til webmaster@mediax.biz.",
        },
      ],
    },
    {
      slug: "vilkar-for-bruk",
      title: "Vilkår for bruk",
      description:
        "Vilkår for bruk av denne uavhengige guiden til det australske eVisitor-visumet.",
      added: "2026-12-19",
      blocks: [
        { h2: "Formålet med nettstedet" },
        {
          p: "Innholdet på dette nettstedet er generell informasjon om det australske eVisitor-visumet. Det utgjør ikke juridisk rådgivning eller rådgivning om innvandring og etablerer ikke noe klientforhold.",
        },
        { h2: "Ingen saksbehandling" },
        {
          p: "Vi er verken mellomledd eller myndighet. Søknader sendes utelukkende inn på den offisielle nettsiden til Department of Home Affairs. Vi mottar ingen søknader, ingen gebyrer og ingen passopplysninger.",
        },
        { h2: "Ansvar" },
        {
          p: "Vi legger vekt på nøye kontrollerte og oppdaterte opplysninger, men kan ikke garantere at de er fullstendige og korrekte. For skader som oppstår ved bruk av disse opplysningene, er vi bare ansvarlige ved forsett eller grov uaktsomhet.",
        },
        { h2: "Opphavsrett" },
        {
          p: "Tekster og design på dette nettstedet er beskyttet av opphavsrett. Gjengivelse av hele sider er ikke tillatt uten samtykke; korte sitater med kildehenvisning og lenke er velkomne.",
        },
        { h2: "Endringer" },
        {
          p: "Vi kan endre disse vilkårene hvis nettstedet eller de juridiske kravene endrer seg. Den versjonen som til enhver tid er publisert på denne siden, er gjeldende.",
        },
      ],
    },
  ],
  articles: [
    {
      slug: "evisitor-soknad-steg-for-steg",
      title: "Søk eVisitor: steg for steg gjennom det offisielle skjemaet",
      description:
        "Fra ImmiAccount til bekreftelsen på e-post: hvilke opplysninger det offisielle eVisitor-skjemaet krever, og hvor søknader typisk stopper opp.",
      added: "2026-12-19",
      blocks: [
        {
          p: `Søknaden om eVisitor (subclass 651) gjøres helt på nett på nettsiden til Department of Home Affairs. Den koster ${F.fee}. Du trenger et gyldig pass, en e-postadresse og omtrent et kvarter.`,
        },
        { h2: "1. Opprett en ImmiAccount" },
        {
          p: "Alle søknader går gjennom en brukerkonto som heter ImmiAccount. Opprett den med en e-postadresse du bruker fast: Vedtaket blir sendt til akkurat den adressen.",
        },
        { h2: "2. Personopplysninger og pass" },
        {
          p: "Skriv navn, passnummer, utstedelses- og utløpsdato nøyaktig som i passet – også æ, ø, å og bindestreker. Avvik er den vanligste årsaken til oppfølgingsspørsmål.",
        },
        {
          ul: [
            "Passet må være gyldig når du søker.",
            "Visumet knyttes til dette ene passet.",
            "Får du nytt pass, oppdaterer du passopplysningene i ImmiAccount; det er ikke nødvendig å søke på nytt.",
          ],
        },
        { h2: "3. Helse og straffeforhold" },
        {
          p: "Du svarer på spørsmål om tuberkulose, om planlagt behandling i Australia og om dommer. Svar sannferdig: Uriktige opplysninger fører til avslag og kan få følger for fremtidige søknader.",
        },
        {
          note: "Enkle søknader avgjøres ofte automatisk. Så snart en opplysning må kontrolleres, kan det ta betydelig lenger tid – vent derfor ikke med å søke til like før avreise.",
        },
        { h2: "4. Send inn og vent på vedtaket" },
        {
          p: `Når du har sendt inn, får du en bekreftelse i ImmiAccount. Mange vedtak fattes i løpet av ${DECISION}. Ta vare på meldingen om at visumet er innvilget, selv om den ikke kreves ved innsjekking – den er det enkleste beviset hvis det skulle oppstå spørsmål.`,
        },
        { h2: "Hvor søknader stopper opp" },
        {
          ul: [
            "Søknad fra Australia – det er ikke mulig.",
            "Skrivefeil i passnummeret.",
            "Skrivefeil i e-postadressen, slik at vedtaket aldri kommer frem.",
            "Betalte skjemahjelpere som tar et gebyr, selv om visumet er gratis.",
          ],
        },
      ],
    },
    {
      slug: "evisitor-eller-eta",
      title: "eVisitor eller ETA? Hvilket visum gjelder for hvilket pass",
      description: `Australia har to elektroniske besøksvisum. eVisitor er gratis og gjelder for europeiske pass, ETA koster ${F.etaFee} og søkes bare via en app.`,
      added: "2026-12-19",
      blocks: [
        {
          p: "Australia utsteder to elektroniske visum for korte reiser, og de er lette å forveksle. Forskjellen ligger ikke i formålet med reisen, men i statsborgerskapet.",
        },
        { h2: "eVisitor (subclass 651)" },
        {
          ul: [
            `For pass fra ${F.eligibleCountries} europeiske land, blant dem Norge`,
            `Gebyr: ${F.fee}`,
            `Gyldig i ${F.validMonths} måneder, opphold opptil ${F.stayMonths} måneder per innreise`,
            "Søknad via nettsiden (ImmiAccount) – det finnes ingen app for det",
          ],
        },
        { h2: "ETA (subclass 601)" },
        {
          ul: [
            "For pass fra land som Japan, USA, Canada, Singapore, Malaysia, Sør-Korea",
            `Gebyr: ${F.etaFee}`,
            "Søknad utelukkende via den offisielle appen, som leser av brikken i passet",
            "Gyldighet og oppholdets lengde tilsvarer i hovedsak eVisitor",
          ],
        },
        { h2: "Hva det betyr i praksis" },
        {
          p: "Med norsk pass søker du eVisitor og betaler ingenting. Reiser du sammen med noen som har et ikke-europeisk pass, trenger vedkommende ETA og dermed en smarttelefon med NFC – ta høyde for det når dere bestiller sammen.",
        },
        {
          note: `Den som ikke er omfattet av noen av dem, trenger det gebyrbelagte besøksvisumet (subclass 600). Oppdatert: 17. august 2026.`,
        },
      ],
    },
    {
      slug: "evisitor-gyldighet-og-opphold",
      title: "Gyldighet, oppholdets lengde og flere innreiser",
      description: `Hvordan de ${F.validMonths} månedene med gyldighet og de ${F.stayMonths} månedene med opphold per innreise henger sammen – med eksempler på lengre reiser.`,
      added: "2026-12-19",
      blocks: [
        {
          p: `Med eVisitor blir to perioder ofte blandet sammen: visumets gyldighet (${F.validMonths} måneder) og den tillatte lengden på ett enkelt opphold (${F.stayMonths} måneder).`,
        },
        { h2: "Gyldigheten" },
        {
          p: `Visumet gjelder i ${F.validMonths} måneder fra utstedelsesdagen – ikke fra innreisen. Utløper passet ditt før, kan visumet ikke lenger brukes når passet utløper.`,
        },
        { h2: "Oppholdet" },
        {
          p: `Hver enkelt innreise kan vare i opptil ${F.stayMonths} måneder. Innenfor gyldighetsperioden kan du reise inn så mange ganger du vil, så lenge hvert opphold holder seg innenfor den grensen.`,
        },
        { h2: "Eksempel på en lengre reise" },
        {
          ul: [
            "Utstedelse i mars: Visumet gjelder til mars året etter.",
            `Innreise i april, opphold til juli – det er ${F.stayMonths} måneder og dermed maksimum.`,
            "Utreise til New Zealand og deretter ny innreise i Australia: En ny opptelling begynner.",
          ],
        },
        {
          note: "Korte utreiser og gjeninnreiser som bare har som formål å nullstille fristen, blir lagt merke til i grensekontrollen. Det er Australian Border Force som i hvert enkelt tilfelle avgjør innreise og tillatt oppholdslengde.",
        },
        { h2: "Hvis du vil bli lenger" },
        {
          p: "Det er ikke mulig å forlenge eVisitor i landet. Vil du bli lenger, må du søke et annet visum – og som regel fra et sted utenfor Australia.",
        },
      ],
    },
  ],
};
