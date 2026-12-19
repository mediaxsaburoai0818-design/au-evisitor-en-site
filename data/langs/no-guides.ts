import { FACTS as F } from "./_schema";
import type { Article } from "./_schema";
const DECISION_NO = "noen få minutter til noen dager"; // = F.decisionTypical（表示用・ノルウェー語）

/**
 * ノルウェー語（ブークモール）版ガイド（2026-12-19）。de-guides.ts（14本）の翻訳。英語の data/pages.ts が事実の出典。
 * ⚠️ 数値は F（data/facts.ts）から入れる。本文に直接書かない。
 * ⚠️ 読者＝ノルウェー旅券保持者。ノルウェーは eVisitor 651 リスト（無料）と ETA 601 リストの両方に載る
 *    （ドイツと同じ状況）→ 結論は「無料の eVisitor を選ぶ」。du で統一（De は使わない）。
 * ⚠️ ノルウェーは EU 加盟国ではない（EEA）。本文で「EU の国」と書かない（「ヨーロッパの旅券」は可）。
 * ⚠️ ドイツ語版でドイツを名指ししていた箇所はノルウェーに置き換え（eVisitor・ETA 両リスト掲載は公式で確認済み）。
 * ⚠️ new-passport-after-approval（nytt-pass-etter-innvilgelse）は公式（passport-details・2026/9/10更新）どおり
 *    「ImmiAccount で旅券情報を更新→3営業日で既存ビザに紐付け」。再申請が必要なのは ETA 601 だけ。
 * ⚠️ スラッグは evisitor-kit/slugs/no.txt の対応表どおり（no.ts・no-practical.ts と並行作成）。
 */
const ADDED = "2026-12-19";
const CHECKED = "15. november 2026";
/** 表示用（ノルウェー語の小数点）= F.customsAlcoholLitres */
const ALCOHOL_L = String(F.customsAlcoholLitres).replace(".", ",");
const EVISITOR_SRC = { label: "Department of Home Affairs — eVisitor (subclass 651)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/evisitor-651" };
const ETA_SRC = { label: "Department of Home Affairs — Electronic Travel Authority (subclass 601)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/electronic-travel-authority-601" };
const DUTY_SRC = { label: "Australian Border Force / Home Affairs — Duty free concessions", url: "https://www.abf.gov.au/entering-and-leaving-australia/duty-free" };

export const noGuides: Article[] = [
  {
    slug: "utreise-og-gjeninnreise",
    enSlug: "leaving-and-returning",
    added: ADDED,
    title: "Utreise og gjeninnreise: Starter det tre nye måneder?",
    description:
      "Hver innreise starter perioden på tre måneder på nytt. Opphold rett etter hverandre vekker likevel spørsmål, og grensemyndighetene kan nekte deg innreise.",
    related: ["ankomst-til-australia", "momsrefusjon-trs", "vaesker-i-handbagasjen"],
    blocks: [
      {
        p: `Ved hver ankomst begynner en ny periode på opptil ${F.stayMonths} måneder. En tur til New Zealand eller Bali nullstiller altså faktisk fristen for hvert opphold – så lenge visumet ditt fortsatt er gyldig.`,
      },
      { h2: "Men det er fortsatt et besøksvisum" },
      {
        p: "eVisitor innvilges på den forutsetningen at du kommer på besøk. Den som tilbringer ni av tolv måneder i Australia og bare forlater landet en kort stund, er ikke på besøk – vedkommende bor der på et besøksvisum. Grensemyndighetene ser på mønsteret i alle innreisene i passet ditt, ikke bare den aktuelle.",
      },
      { h2: "Hva du kan bli bedt om å vise ved gjeninnreise" },
      {
        ul: [
          "En videre- eller returbillett",
          "Tilstrekkelige midler til oppholdet",
          "Dokumentasjon på at du reiser hjem igjen: jobb, studier, leiekontrakt, familie",
          "En grunn til at du kommer tilbake så raskt",
        ],
      },
      { h2: "Hvis du nektes innreise" },
      {
        p: "Et gyldig visum er en reisetillatelse, ikke en garanti for innreise. Er en grensebetjent ikke overbevist om at du er en reell besøkende, kan visumet kanselleres på grensen, og du sendes tilbake med første ledige fly. Den saken følger deg deretter i alle fremtidige søknader.",
      },
      { source: EVISITOR_SRC },
      {
        note: `eVisitor-en din opphører i det øyeblikket den utløper – ${F.validMonths} måneder etter innvilgelsen. Sjekk innvilgelsesdatoen før du bestiller enda en reise mot slutten av den perioden.`,
      },
    ],
  },
  {
    slug: "sporsmal-ved-grensen",
    enSlug: "border-questions",
    added: ADDED,
    title: "Dette blir du spurt om ved ankomst til Australia",
    description:
      "Immigrasjon, toll og biosikkerhet er tre separate kontroller med ulike spørsmål. Holder du dem fra hverandre, kommer du mye raskere gjennom.",
    related: ["ankomst-til-australia", "smartgate-australia", "ta-med-medisiner"],
    blocks: [
      {
        p: "Ankommende passasjerer skal ikke gjennom én, men tre kontroller. De utføres av ulike myndigheter, og hver av dem har sitt eget fokus. Svarer du på spørsmålene i den ene kontrollen med svaret som hører til den andre, forsinker du bare deg selv.",
      },
      { h2: "1. Immigrasjon – er du en reell besøkende?" },
      {
        ul: [
          "Hvor lenge du blir, og hvor du bor",
          "Om du har en videre- eller returbillett",
          "Hvordan du finansierer reisen",
          "Om du har tenkt å jobbe – det er ikke tillatt med dette visumet",
        ],
      },
      { h2: "2. Toll – skal det betales avgifter?" },
      {
        p: `Varer over den tollfrie grensen og kontanter fra meldegrensen og oppover må du deklarere. Den tollfrie grensen for vanlige varer er ${F.customsGoodsAllowance} hvis du er ${F.customsAgeMin} år eller eldre (${F.customsGoodsAllowanceMinor} hvis du er yngre).`,
      },
      { h2: "3. Biosikkerhet – hva har du i bagasjen?" },
      {
        p: "Det er her uforberedte reisende blir stående. Australia spør om matvarer, plante- og dyreprodukter og alt som har vært i kontakt med jord eller ferskvann. Det koster deg ingenting å deklarere noe; å la være kan koste deg visumet.",
      },
      { h2: "Incoming Passenger Card" },
      {
        p: "Opplysningene til toll og biosikkerhet gir du på Incoming Passenger Card, som du fyller ut før landing. Ta det på alvor: Kortet er en juridisk bindende erklæring. Finner en betjent en udeklarert gjenstand i bagasjen din, gjelder kortet som bevis på at du har oppgitt at du ikke har den med.",
      },
      { source: DUTY_SRC },
      {
        note: "Er du i tvil om noe må deklareres, så kryss av for «Ja» og la betjenten avgjøre det. Deklarerer du en gjenstand som viser seg å være tillatt, risikerer du ingen straff.",
      },
    ],
  },
  {
    slug: "biosikkerhet-australia",
    enSlug: "biosecurity",
    added: ADDED,
    title: "Biosikkerhet i Australia: hva du må deklarere – og hvorfor visumet står på spill",
    description: `For udeklarerte biosikkerhetsvarer kan du få en bot på opptil ${F.biosecurityPenaltyUnits} strafferenheter – og som visuminnehaver risikere kansellering av visumet og en karanteneperiode.`,
    related: ["ankomst-til-australia", "ta-med-medisiner", "smartgate-australia"],
    blocks: [
      {
        p: "Australia er en øy med et landbruk landet vil beskytte. Reglene for biosikkerhet er derfor strenge, og de håndheves på flyplassen, ikke først senere på et kontor. Den som ser på erklæringen som en formalitet, blir tatt.",
      },
      { h2: "Straffen" },
      {
        p: `Et forelegg for udeklarerte varer kan være på opptil ${F.biosecurityPenaltyUnits} strafferenheter (penalty units). Dollarverdien av en strafferenhet er fastsatt ved lov og heves jevnlig: Departementets side oppgir ${F.biosecurityFineDaff} for ${F.biosecurityPenaltyUnits} enheter, mens ministerens kunngjøring om reguleringen fra 2023 oppgir ${F.biosecurityFineIndexed} for de samme ${F.biosecurityPenaltyUnits} enhetene. Sjekk det aktuelle beløpet på den offisielle siden før du regner med det.`,
      },
      { h2: "For visuminnehavere er boten ikke det verste" },
      {
        p: `Reisende som får et forelegg, kan bli meldt videre med tanke på kansellering av visumet. Et kansellert visum betyr utvisning fra Australia med første ledige fly og en karanteneperiode på ${F.visaCancelExclusionYears} år før du kan søke på nytt.`,
      },
      { h2: "Hva som faktisk blir slått ned på" },
      {
        ul: [
          "Matvarer av alle slag – også snacks som ble delt ut på flyet",
          "Kjøtt, meieriprodukter, egg, honning og alt som inneholder dem",
          "Fersk frukt og grønnsaker, frø, nøtter",
          "Plantemateriale – gjenstander av tre, flettede varer, blomster",
          "Fjellsko, telt og sportsutstyr med jord eller planterester",
          "Alt som er brukt i kontakt med dyr eller i ferskvann",
        ],
      },
      { h2: "Før du pakker" },
      {
        ul: [
          "Fjern jord fra sko og utstyr hjemme, ikke først i køen",
          "Spis opp eller kast matvarer før landing",
          "Deklarer suvenirer av tre og fletteverk – de regnes som risikovarer, ikke som kuriositeter",
        ],
      },
      { source: { label: "Department of Agriculture, Fisheries and Forestry — Infringement notices at the airport", url: "https://www.agriculture.gov.au/biosecurity-trade/policy/legislation/compliance/infringement-notice-scheme/infringement-notices-at-the-airport" } },
      {
        note: "Før biosikkerhetskontrollen står det avfallsbeholdere. Det koster ingenting å bruke dem. Å bli tatt med gjenstanden i bagasjen etter at du har krysset av for «Nei», gjør derimot det.",
      },
    ],
  },
  {
    slug: "tollfrie-kvoter",
    enSlug: "customs-allowances",
    added: ADDED,
    title: "Tollfrie kvoter i Australia: varer, alkohol, tobakk",
    description: `Voksne kan ta med varer til en verdi av ${F.customsGoodsAllowance}, ${ALCOHOL_L} liter alkohol og ${F.customsTobaccoGrams} g tobakk tollfritt. Det som ligger over, må du deklarere.`,
    related: ["ankomst-til-australia", "penger-og-tips", "momsrefusjon-trs", "royk-vape-alkohol"],
    blocks: [
      {
        p: "Tollen er en egen kontroll, atskilt fra biosikkerheten. Biosikkerheten spør om en gjenstand utgjør en risiko for Australia; tollen spør om det skal betales toll og avgifter på den. Du kan komme gjennom den ene kontrollen og bli stoppet i den andre.",
      },
      { h2: "Kvotene" },
      {
        ul: [
          `Vanlige varer: ${F.customsGoodsAllowance} hvis du er ${F.customsAgeMin} år eller eldre, ${F.customsGoodsAllowanceMinor} hvis du er under ${F.customsAgeMin}`,
          `Alkohol: ${ALCOHOL_L} liter, fra ${F.customsAgeMin} år`,
          `Tobakk: ${F.customsTobaccoGrams} gram i alle former pluss én åpnet pakke, fra ${F.customsAgeMin} år`,
        ],
      },
      { h2: "Vanlige misforståelser" },
      {
        ul: [
          "Taxfree-varer kjøpt på utreisen teller med i kvoten",
          "Gaver teller med – det avgjørende er verdien av det du har med, ikke hva du selv har betalt",
          "Familier kan ikke alltid slå sammen kvotene sine slik de tror; sjekk det før du regner med det",
        ],
      },
      { h2: "Hvis du ligger over grensen" },
      {
        p: "Deklarer varene og vis frem kvitteringer, slik at toll og avgifter kan beregnes. Den som unnlater å deklarere varer over kvoten, risikerer straff, rettsforfølgelse eller kansellering av visumet. Å deklarere betyr bare at du betaler det som skal betales.",
      },
      { source: DUTY_SRC },
      {
        note: `Det gjelder også meldeplikt for kontanter på grensen: Kontanter og betalingsmidler som reisesjekker til en samlet verdi av ${F.cashReportThreshold} eller mer må deklareres – hvordan, står på siden om penger og tips.`,
      },
    ],
  },
  {
    slug: "arbeid-og-studier",
    enSlug: "working-and-studying",
    added: ADDED,
    title: "Dette kan du ikke med eVisitor: arbeid og studier over tre måneder",
    description: `eVisitor er et besøksvisum. Arbeid for en australsk arbeidsgiver er ikke tillatt, og studier er begrenset til ${F.studyMonths} måneder.`,
    related: ["ankomst-til-australia", "helsehjelp-for-besokende"],
    blocks: [
      {
        p: `Fordi eVisitor er gratis og innvilges raskt, oppfatter noen det som en uforpliktende tillatelse til å gjøre hva de vil i ${F.stayMonths} måneder. Det er det ikke. Det er et besøksvisum med vilkår, og de vilkårene håndheves.`,
      },
      { h2: "Arbeid" },
      {
        p: "Du kan ikke jobbe for en australsk arbeidsgiver. Forretningsbesøk er noe annet enn arbeid: Å delta i møter, forhandlinger eller en konferanse er som regel i orden; å bli betalt av et australsk selskap for et oppdrag er det ikke.",
      },
      { h2: "Fjernarbeid for en arbeidsgiver utenfor Australia" },
      {
        p: "Å jobbe på fjernarbeid for din nåværende arbeidsgiver i utlandet er en gråsone som avhenger av den konkrete situasjonen – og ikke et spørsmål en sammenligningsside bør avgjøre for deg. Avhenger reisen din av svaret, så avklar det med Department of Home Affairs før du bestiller.",
      },
      { h2: "Studier" },
      {
        p: `Studier er begrenset til ${F.studyMonths} måneder. Et kortere kurs er i orden, et helt semester er det ikke. For lengre studier trenger du et studentvisum, som du søker om før reisen.`,
      },
      { h2: "Hvorfor det betyr mer enn det ser ut til" },
      {
        p: `Et brudd på et visumvilkår kan føre til kansellering av visumet, utvisning og en karanteneperiode på opptil ${F.visaCancelExclusionYears} år. Den egentlige prisen for en feil er ikke boten – men at du ikke kan komme tilbake.`,
      },
      { source: EVISITOR_SRC },
    ],
  },
  {
    slug: "evisitor-avslag",
    enSlug: "if-your-application-is-refused",
    added: ADDED,
    title: "Hva skjer hvis eVisitor-søknaden din får avslag?",
    description:
      "Et avslag endrer hva du bør gjøre videre. Hva du bør sjekke, hva du bør la være, og hvorfor en ny søknad med en gang som regel er feil.",
    related: ["evisitor-vanlige-feil", "evisitor-eller-eta", "godkjente-pass"],
    blocks: [
      {
        p: `De fleste eVisitor-søknader avgjøres i løpet av ${DECISION_NO}. Får din avslag, bør du fremfor alt forstå hvorfor.`,
      },
      { h2: "Ikke bare søk på nytt" },
      {
        p: "Sender du inn den samme søknaden igjen, får du som regel det samme resultatet, og en rekke gjentatte søknader hjelper deg ikke. Les vedtaket – det oppgir begrunnelsen.",
      },
      { h2: "Vanlige årsaker" },
      {
        ul: [
          "Passet står ikke på eVisitor-listen – da kan ETA eller et besøksvisum være den riktige veien. For et norsk pass gjelder ikke dette; det gjelder for eksempel medreisende med et annet pass.",
          "Opplysningene stemte ikke nøyaktig med passet. Navn, numre og datoer må skrives inn nøyaktig slik de står i passet.",
          "En opplysning om helse eller straffeforhold krevde saksbehandling i stedet for en automatisk avgjørelse.",
        ],
      },
      { h2: "Hvis du allerede har bestilt fly" },
      {
        p: "Ikke reis i den tro at det kan ordnes på flyplassen. Uten et gyldig visum kommer du ikke om bord. Snakk med flyselskapet om ombooking mens du får orden på den riktige søknaden.",
      },
      {
        note: `Et avslag er ikke det samme som en kansellering. Kanselleres et visum du allerede har, kan det gjelde en karanteneperiode på opptil ${F.visaCancelExclusionYears} år for fremtidige søknader.`,
      },
      { source: { label: "Department of Home Affairs — eVisitor (subclass 651)", url: F.officialUrl } },
    ],
  },
  {
    slug: "evisitor-for-barn",
    enSlug: "travelling-with-children",
    added: ADDED,
    title: "Trenger barn sin egen eVisitor?",
    description:
      "Alle reisende må ha sitt eget visum, også spedbarn. Barn er ikke dekket av foreldrenes eVisitor; søknaden foregår på samme måte.",
    related: ["ankomst-til-australia", "smartgate-australia", "helsehjelp-for-besokende"],
    blocks: [
      {
        p: "Ja. En eVisitor er knyttet til et pass, og derfor må hvert familiemedlem ha sin egen – også en baby som flyr på fanget til en forelder.",
      },
      { h2: "Slik søker du for et barn" },
      {
        p: "Søknaden sendes i barnets navn og med barnets eget pass. En forelder eller verge kan fylle den ut for barnet. Visumet er gratis også for barn; det er ikke noe eget gebyr.",
      },
      { h2: "Sjekk passet først" },
      {
        p: `Barnepass utstedes ofte for kortere perioder enn pass for voksne. Et pass som utløper innenfor visumets gyldighet på ${F.validMonths} måneder, er en vanlig årsak til problemer senere, fordi visumet er knyttet til passet det ble innvilget for.`,
      },
      { h2: "Hvis et barn reiser med bare én forelder eller med andre" },
      {
        p: "Australia kan på grensen be om samtykke fra dem som har foreldreansvar. En samtykkeerklæring fra forelderen som ikke reiser med, og en kopi av eventuelle dokumenter om foreldreansvar er ikke et krav for visumet, men sparer deg for en forutsigbar forsinkelse.",
      },
      { source: { label: "Department of Home Affairs — eVisitor (subclass 651)", url: F.officialUrl } },
    ],
  },
  {
    slug: "nytt-pass-etter-innvilgelse",
    enSlug: "new-passport-after-approval",
    added: ADDED,
    title: "Nytt pass etter at eVisitor er innvilget – hva nå?",
    description:
      "Visumet er knyttet til passet det ble innvilget for. Et nytt pass kansellerer det ikke, men du må gi myndighetene beskjed.",
    related: ["evisitor-vanlige-feil", "evisitor-sjekk-status", "evisitor-dokumenter"],
    blocks: [
      {
        p: "Det skjer hele tiden: Passet blir fornyet, erstattet etter tap eller utstedt på nytt etter navneendring – og man går ut fra at visumet er tapt. Det er det ikke. Men det flytter seg heller ikke av seg selv over til det nye passet.",
      },
      { h2: "Hva som faktisk skjer" },
      {
        p: "eVisitor-en din forblir knyttet til passnummeret den ble innvilget for. Flyselskaper og grensesystemer kontrollerer passet du viser frem. Er det passet nytt, må koblingen først oppdateres.",
      },
      { h2: "Hva du må gjøre" },
      {
        ul: [
          "Logg inn på ImmiAccount og åpne eVisitor-søknaden din.",
          "Velg «Update details» og deretter «Change of passport details».",
          "Skriv inn de nye passopplysningene og årsaken til endringen, og send opplysningene.",
          "Ifølge Department of Home Affairs blir det nye passet knyttet til ditt eksisterende visum innen 3 virkedager.",
        ],
      },
      {
        p: "Kan endringen ikke gjøres i ImmiAccount – for eksempel fordi du ikke kan importere søknaden din til ImmiAccount, eller fordi fødselsdatoen i passet er endret – viser Home Affairs til nettskjemaet «New Passport Details». Behandlingen tar her opptil 14 dager.",
      },
      {
        note: "Gjør det så snart det nye passet har kommet, ikke først på flyplassen. Dette gjelder eVisitor. En ETA (subclass 601) kan ikke overføres til et nytt pass – ETA-innehavere søker om en ny ETA med det nye passet.",
      },
      { source: { label: "Department of Home Affairs — You have a new passport", url: "https://immi.homeaffairs.gov.au/change-in-situation/passport-details" } },
    ],
  },
  {
    slug: "godkjente-pass",
    enSlug: "eligible-passports",
    added: ADDED,
    checked: CHECKED,
    title: `Hvilke pass kan få eVisitor? De ${F.eligibleCountries} landene – og hvem som bruker ETA`,
    description: `eVisitor er åpent for statsborgere i ${F.eligibleCountries} europeiske land. Hele listen, britiske pass uten rett og sammenligningen med ETA.`,
    related: ["evisitor-eller-eta", "hva-er-evisitor", "transitt-gjennom-australia", "evisitor-app"],
    blocks: [
      {
        p: `Om du kan få en eVisitor (subclass 651), avhenger av statsborgerskapet ditt og passet du har – ikke av hvor du bor. Ifølge Department of Home Affairs må du være statsborger i ett av ${F.eligibleCountries} land og ha et gyldig pass fra det landet. Norge er ett av dem.`,
      },
      { h2: `De ${F.eligibleCountries} eVisitor-landene` },
      {
        p: "Andorra, Belgia, Bulgaria, Danmark, Estland, Finland, Frankrike, Hellas, Irland, Island, Italia, Kroatia, Kypros, Latvia, Liechtenstein, Litauen, Luxembourg, Malta, Monaco, Nederland, Norge, Polen, Portugal, Romania, Republikken San Marino, Slovakia, Slovenia, Spania, Storbritannia (kun British Citizen), Sveits, Sverige, Tsjekkia, Tyskland, Ungarn, Vatikanstaten og Østerrike.",
      },
      { h2: "Pass som ikke gir rett" },
      {
        ul: [
          "For Storbritannia står bare pass som British Citizen på listen",
          "Pass som British National (Overseas), British Dependent Territories Citizen, British Overseas Citizen, British Protected Person eller British Subject kan ikke brukes",
          "Et pass for ikke-statsborgere, et identitetsbevis (certificate of identity) eller et annet reisedokument som et Titre de Voyage kan ikke brukes",
          "For Vatikanstaten må passet vise at du er statsborger i Vatikanstaten (Den hellige stol)",
        ],
      },
      { h2: "Hvis passet ditt ikke står på listen" },
      {
        p: `ETA (subclass 601) har sin egen liste med ${F.etaEligibleCountries} pass. Den omfatter blant annet Brunei, Hongkong (spesiell administrativ region i Kina), Japan, Canada, Malaysia, Singapore, Sør-Korea, Taiwan (unntatt tjeneste- og diplomatpass), USA og Storbritannia – British National (Overseas). ETA koster ${F.etaFee} i servicegebyr i appen. Innehavere av andre pass kan muligens få et besøksvisum (subclass 600).`,
      },
      { h2: "Pass på begge listene" },
      {
        p: `Etter vår sammenligning av de to offisielle listene står ${F.bothListsCountries} pass på begge – blant dem det norske. De øvrige ${F.eligibleCountries - F.bothListsCountries} eVisitor-landene står ikke på ETA-listen: Bulgaria, Estland, Kroatia, Kypros, Latvia, Litauen, Polen, Romania, Slovakia, Slovenia, Tsjekkia og Ungarn. For pass på begge listene står det på ETA-siden at innehavere av europeiske pass «muligens» kan få eVisitor («may be eligible»), og at det ikke koster noe å søke om det.`,
      },
      { h2: "Tilfeller der Home Affairs viser til et annet visum" },
      {
        ul: [
          "En dom i et hvilket som helst land: Home Affairs råder deg til i stedet å søke om besøksvisum (subclass 600) og påpeker at innreise på eVisitor til tross for en dom kan føre til at du nektes innreise",
          "Opplæring i en barneinstitusjon, studier eller utdanning som lege, tannlege, sykepleier eller paramedic, eller opphold på helseinstitusjoner eller sykehus: Søk om besøksvisum (subclass 600) og gjennomfør helseundersøkelsene",
          "Australske statsborgere kan verken søke om eVisitor eller ETA, selv om de også har et pass som gir rett – de trenger ikke visum for å reise inn i Australia",
          "Familier: Det må sendes en egen søknad for hvert familiemedlem, også for barn som er ført inn i en forelders pass",
        ],
      },
      { source: EVISITOR_SRC },
      { source: ETA_SRC },
      {
        note: "Listene kan endres. Sjekk den offisielle siden for passet du faktisk reiser med, før du søker.",
      },
    ],
    faq: [
      {
        q: "Jeg har et pass som British National (Overseas). Kan jeg få eVisitor?",
        a: "Nei. BN(O)-pass er utelukket fra eVisitor. BN(O)-passet står i stedet på listen for ETA (subclass 601).",
      },
      {
        q: "Jeg bor i Norge, men har et ikke-europeisk pass. Kan jeg søke?",
        a: "Nei. eVisitor krever statsborgerskap i ett av de nevnte landene og et gyldig pass fra det landet. Bostedet ditt endrer ikke på det.",
      },
    ],
  },
  {
    slug: "evisitor-vanlige-feil",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    title: "Unngå feil med eVisitor – med råd fra Department of Home Affairs",
    description:
      "Feilstavede navn, feil datoformat, søknad fra Australia, bestilling før innvilgelse: feilene Home Affairs advarer mot.",
    related: ["evisitor-dokumenter", "evisitor-avslag", "evisitor-soknad-steg-for-steg", "offisiell-evisitor-side"],
    blocks: [
      {
        p: "eVisitor er gratis og innvilges som regel raskt – det frister til å fylle ut søknaden i en fart. Department of Home Affairs nevner punktene du bør sjekke. Hvert av punktene nedenfor er hentet fra eVisitor-siden deres.",
      },
      { h2: "Før du sender" },
      {
        ul: [
          "Navnet ditt er stavet som i passet, inkludert eventuelle mellomnavn, og er ikke endret av autokorrekturen på enheten din",
          "Passet ditt er fra et av landene som gir rett til eVisitor",
          "Fødselsdatoen din er skrevet inn i formatet dd/mm/yy (dag/måned/år)",
          "E-postadressen din er skrevet inn riktig",
        ],
      },
      {
        p: "Home Affairs advarer: Innvilges et visum med feil opplysninger, kan det føre til forsinkelser, eller du kan bli nektet innreise i Australia.",
      },
      { h2: "Søknad fra feil sted" },
      {
        p: "Du må være utenfor Australia når du sender søknaden, og også når den avgjøres.",
      },
      { h2: "Bestilling før innvilgelse" },
      {
        p: "Home Affairs råder deg til ikke å planlegge en reise til Australia før myndigheten skriftlig har meddelt deg at visumet er innvilget.",
      },
      { h2: "Å vente på en e-post som ikke kommer" },
      {
        p: "Kommer det ingen e-post innen 12 timer etter søknaden, så sjekk statusen for søknaden din i ImmiAccount.",
      },
      { h2: "Å fortie en dom" },
      {
        p: "Er du blitt dømt i et hvilket som helst land, råder Home Affairs deg til i stedet å søke om besøksvisum (subclass 600). Søker du likevel om eVisitor, må du oppgi alle lovbrudd og svare sannferdig på hvert spørsmål.",
      },
      { h2: "Feil under oppholdet" },
      {
        ul: [
          "Å jobbe: eVisitor er ikke et arbeidsvisum. Lønnet arbeid for en australsk arbeidsgiver er ikke tillatt, og den som jobber eller vil jobbe, risikerer kansellering av visumet",
          "Å tro at et rundreisecruise nullstiller lengden på oppholdet: Ifølge Home Affairs er det ikke tilfellet",
          "Lange eller hyppige opphold: Ved neste ankomst kan du bli spurt om formålet med reisen, og visumet kan kanselleres hvis du ikke anses som en reell besøkende",
          "Å bli etter at visumet har utløpt, uten et annet visum: Da oppholder du deg ulovlig i Australia (unlawful non-citizen) og kan bli utvist",
        ],
      },
      { h2: "Hvis medreisende søker om ETA" },
      {
        p: "For deg som innehaver av et norsk pass gjelder eVisitor. Reiser noen med et ETA-pass sammen med deg, er tre punkter fra ETA-siden viktige: Opplysningene i ETA-en må stemme nøyaktig med passet, og Home Affairs kan ikke endre dem etter innvilgelsen; et nytt pass avslutter ETA-en og krever en ny søknad; og etter en henvisning (referral) fører nye ETA-søknader i appen til samme resultat.",
      },
      { source: EVISITOR_SRC },
      { source: ETA_SRC },
      {
        note: "Endres telefonnummeret, e-postadressen, adressen eller passet ditt etter søknaden, ber eVisitor-siden deg gi myndigheten beskjed. Følg trinnene på den siden.",
      },
    ],
  },
  {
    slug: "transitt-gjennom-australia",
    enSlug: "transit",
    added: ADDED,
    checked: CHECKED,
    title: `Transitt gjennom Australia: ${F.twovHours}-timersregelen og transittvisumet`,
    description: `Også i transitt trenger du et visum eller en tillatelse. Når eVisitor er nok, ${F.twovHours}-timersregelen uten visum og transittvisumet på ${F.transitVisaHours} timer.`,
    related: ["godkjente-pass", "vaesker-i-handbagasjen", "flyplasser-australia", "evisitor-eller-eta"],
    blocks: [
      {
        p: "Department of Home Affairs gjør det klart at alle som ikke er statsborgere, må ha et visum eller en tillatelse for å reise inn i Australia – også ved korte opphold og i transitt uten å forlate flyplassen. Den tillatelsen kan man få på tre måter.",
      },
      { h2: "1. Du har allerede en eVisitor (eller kan få en)" },
      {
        p: "Home Affairs nevner eVisitor, ETA, besøksvisum og APEC Business Travel Card blant visumene som tillater transitt gjennom Australia; de gir også mulighet for et lengre opphold. Inneholder reisen din et mellomlandingsopphold i Australia, dekker en eVisitor det.",
      },
      { h2: "2. Transitt uten visum (TWOV)" },
      {
        p: "Du kan bare bytte fly uten visum hvis alle disse vilkårene er oppfylt:",
      },
      {
        ul: [
          "Du ankommer Australia med fly",
          `Du har en bekreftet billett for å forlate Australia med fly til et tredjeland innen ${F.twovHours} timer etter ankomst`,
          "Du har et gyldig reisedokument for innreise i bestemmelseslandet ditt",
          "Du skal ikke av noen grunn gjennom passkontrollen eller forlate transittområdet før videreflyvningen",
          "Du har et pass fra et land som står på TWOV-listen",
        ],
      },
      {
        p: "Etter vår sammenligning av de to offisielle listene står alle landene på eVisitor-listen også på TWOV-listen, som i tillegg omfatter flere land. Home Affairs påpeker at disse opplysningene ikke gjelder for statsløse og flyktninger.",
      },
      { h2: "Hvis du må gjennom passkontrollen" },
      {
        p: "Som vanlige grunner til å måtte gjennom passkontrollen nevner Home Affairs henting og ny innsjekking av bagasje samt videreflyvning fra en annen terminal – og da trenger du et visum. Er du i tvil om du kan bruke TWOV, råder Home Affairs deg til å søke om visum for sikkerhets skyld.",
      },
      { h2: "3. Transittvisum (subclass 771)" },
      {
        ul: [
          `For transitt gjennom Australia på høyst ${F.transitVisaHours} timer`,
          "Gratis",
          "Det må sendes en egen søknad for hver reisende, også for babyer i en forelders pass",
          "Du må være utenfor Australia når du søker og når det fattes vedtak",
        ],
      },
      {
        note: "Home Affairs advarer: Har du allerede et visum til Australia, vil innvilgelse av et transittvisum sannsynligvis avslutte det andre visumet ditt. En eVisitor tillater allerede transitt.",
      },
      { source: { label: "Department of Home Affairs — Transit visa (subclass 771)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/transit-771" } },
      { source: { label: "Department of Home Affairs — Travellers eligible to transit without a visa", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/transit-771/travellers-eligible-to-transit-without-visa" } },
      { source: { label: "Department of Home Affairs — Transit facilities at Australian airports", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/transit-771/transit-facilities-at-australian-airports" } },
    ],
    faq: [
      {
        q: "Oppholdet mitt i Sydney mellom to fly varer 10 timer. Kan jeg bytte fly uten visum?",
        a: `Ikke via TWOV, for det krever en bekreftet videreflyvning innen ${F.twovHours} timer etter ankomst. Du trenger et visum – med norsk pass eVisitor, eller et transittvisum (subclass 771).`,
      },
      {
        q: "Har alle flyplasser et transittområde?",
        a: "Home Affairs publiserer en side om transittfasilitetene på australske flyplasser. Sjekk den, og spør flyselskapet om flyplassen du skal bruke.",
      },
    ],
  },
  {
    slug: "evisitor-app",
    enSlug: "australian-eta-app",
    added: ADDED,
    checked: CHECKED,
    title: "Finnes det en eVisitor-app? Nei – Australian ETA App er bare for ETA",
    description: `eVisitor søker du om på nett i ImmiAccount. Australian ETA App brukes bare til ETA (subclass 601) og koster ${F.etaFee} i servicegebyr.`,
    related: ["evisitor-eller-eta", "evisitor-soknad-steg-for-steg", "offisiell-evisitor-side", "godkjente-pass"],
    blocks: [
      {
        p: "Det finnes ingen app for eVisitor. Home Affairs' veiledning om eVisitor sier at du søker på nett via ImmiAccount og også sjekker søknadsstatusen der. Den statlige appen du finner i appbutikkene – Australian ETA App – er beregnet på et annet visum: Electronic Travel Authority (subclass 601).",
      },
      { h2: "Hvem som skal bruke Australian ETA App" },
      {
        p: `Ifølge Home Affairs skal innehavere av et pass som gir rett til ETA, søke om ETA via Australian ETA App. Det er ingen visumsøknadsavgift for ETA, men for bruken av appen et ikke-refunderbart servicegebyr på ${F.etaFee}. Kan du ikke bruke appen, kan du ifølge Home Affairs søke om et annet passende visum via ImmiAccount; innehavere av europeiske pass kan muligens få eVisitor, som det ikke er søknadsavgift for.`,
      },
      { h2: "Om appen" },
      {
        ul: [
          "Utgiver: Department of Home Affairs (oppgitt som leverandør i App Store)",
          "Nedlasting fra Apple App Store og Google Play er gratis; App Store oppgir iOS 17.6 eller nyere",
          "Du trenger en smarttelefon med kamera, NFC slått på og posisjonstjenester slått på, en gyldig e-postadresse og et betalingsmiddel for servicegebyret",
        ],
      },
      { h2: "Hva du gjør i appen" },
      {
        ul: [
          "Skanner passet, slik at navn, fødselsdato, passnummer og andre opplysninger fylles ut automatisk",
          "Tar et livebilde av deg selv med den samme smarttelefonen; det tas automatisk når ovalen på skjermen blir grønn",
          "Svarer på spørsmål, betaler servicegebyret og sender",
          "Familier som søker på samme enhet, kan sende og betale samlet",
          "Noen kan hjelpe deg med søknaden, men må være fysisk til stede hos deg",
          "Appens funksjon «Visa check» viser statusen for søknaden din",
        ],
      },
      { source: ETA_SRC },
      { source: EVISITOR_SRC },
      { source: { label: "Department of Home Affairs — ETA and AIA video guides", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/eta-and-aia-video-guides" } },
      { source: { label: "App Store — AustralianETA", url: "https://apps.apple.com/au/app/australianeta/id1527982364" } },
      { source: { label: "Google Play — AustralianETA", url: "https://play.google.com/store/apps/details?id=au.gov.homeaffairs.eta" } },
      {
        note: `Med norsk pass står du på eVisitor-listen og trenger ikke appen. Søk i ImmiAccount – der koster eVisitor ${F.fee}.`,
      },
    ],
  },
  {
    slug: "offisiell-evisitor-side",
    enSlug: "official-site",
    added: ADDED,
    checked: CHECKED,
    title: "Den offisielle eVisitor-siden er ImmiAccount: slik kjenner du den igjen og unngår svindel",
    description:
      "Home Affairs kaller ImmiAccount det eneste offisielle nettstedet for australske visumsøknader. De offisielle adressene og myndighetens advarsler mot svindel.",
    related: ["evisitor-soknad-steg-for-steg", "evisitor-pris", "evisitor-sjekk-status", "evisitor-vanlige-feil"],
    blocks: [
      {
        p: "Department of Home Affairs omtaler ImmiAccount som sin immigrasjonsportal og som «the only official website to use when applying for an Australian visa» – det eneste offisielle nettstedet for å søke om australsk visum. Søknadsskjemaet for eVisitor ligger i ImmiAccount.",
      },
      { h2: "De offisielle adressene" },
      {
        ul: [
          "Informasjon om eVisitor: immi.homeaffairs.gov.au",
          "Innlogging i ImmiAccount og søknader: online.immi.gov.au",
          "Australian ETA App (bare for ETA): utgitt av Department of Home Affairs",
        ],
      },
      { h2: "Hva den offisielle veien koster" },
      {
        p: "Home Affairs skriver: «The eVisitor is free.» På den offisielle siden er det ingen søknadsavgift.",
      },
      { h2: "Advarsler mot svindel fra Home Affairs" },
      {
        ul: [
          "En e-post som angivelig kommer fra Department of Home Affairs, men der adressen ikke slutter på .gov.au, er svindel",
          "Krever noen et ekstra gebyr for utstedelse av visumet ditt (noen ganger kalt «CIS charge»), så bryt kontakten – den australske regjeringen krever ingen ekstra gebyrer for utstedelse av visum",
          "Den som ikke lar deg se søknaden din i ImmiAccount, skjuler noe for deg",
          "Et innvilgelsesbrev for et visum som du ikke finner i VEVO (Visa Entitlement Verification Online), er sannsynligvis falskt",
          "Ansatte i Home Affairs oppgir alltid navnet sitt i telefonen og spør aldri etter kredittkortopplysninger eller passord",
          "Henvend deg bare til offisielle instanser under den australske regjeringen: Home Affairs' nettsted, Australian Biometric Collection Centres eller den australske ambassaden, høykommisjonen eller det australske konsulatet i landet ditt",
        ],
      },
      { h2: "Hvis noen andre søker for deg" },
      {
        p: "En ImmiAccount kan opprettes av søkeren selv, av et familiemedlem på vegne av søkeren eller av en venn som hjelper med søknaden. Home Affairs påpeker at det i Australia er forbudt å hjelpe med immigrasjonssaker mot betaling med mindre man er registrert Migration Agent eller advokat med tillatelse i Australia – og at du selv fortsatt er ansvarlig for å kontrollere visumvilkårene, også når noen andre sender søknaden.",
      },
      { source: { label: "Department of Home Affairs — How to avoid being scammed", url: "https://immi.homeaffairs.gov.au/help-support/visa-scams/what-you-need-to-know" } },
      { source: { label: "Department of Home Affairs — Visa scams", url: "https://immi.homeaffairs.gov.au/help-support/visa-scams" } },
      { source: { label: "Department of Home Affairs — Applying online in ImmiAccount", url: "https://immi.homeaffairs.gov.au/help-support/applying-online-or-on-paper/online" } },
      { source: { label: "Department of Home Affairs — Who can help with your application", url: "https://immi.homeaffairs.gov.au/help-support/who-can-help-with-your-application/overview" } },
      { source: EVISITOR_SRC },
      {
        note: "Dette nettstedet er en uavhengig guide og ikke et statlig nettsted. Vi tar verken imot søknader eller betalinger.",
      },
    ],
  },
  {
    slug: "reisetillatelser-sammenlignet",
    enSlug: "travel-authorisations-compared",
    added: ADDED,
    title: "Hvilken reisetillatelse trenger du? NZeTA, eVisitor, K-ETA, ESTA og flere sammenlignet",
    description:
      "Like navn, helt forskjellige regler. Hvilket system som gjelder for hvilket reisemål, hva det koster, og hvilke feil forvekslinger fører til.",
    related: ["evisitor-eller-eta", "godkjente-pass", "evisitor-pris"],
    blocks: [
      {
        p: "Elektroniske reisetillatelser ser utenfra ut som om de kan byttes om. Det kan de ikke. Hvert land har sitt eget system med sin egen liste over hvem som har rett, sin egen pris og sin egen oppfatning av hva dokumentet i det hele tatt er – noen er visum, andre uttrykkelig ikke.",
      },
      {
        p: "Denne siden viser hva som er hva. For Australia er det eVisitor, og det er gratis.",
      },
      {
        note: "Én regel gjelder overalt: Du søker på myndighetenes eget nettsted, og ingen byrå kan fremskynde en avgjørelse. Sider som tar et mangedobbelt av den offisielle avgiften, fyller ut det samme skjemaet for deg.",
      },
      { h2: "Australia – eVisitor eller ETA" },
      {
        p: `eVisitor (subclass 651) er et visum og er gratis. Reisende hvis pass ikke står på eVisitor-listen, bruker i stedet ETA (subclass 601), som koster ${F.etaFee} og søkes om i den offisielle appen. Begge tillater opphold på opptil ${F.stayMonths} måneder og gjelder i ${F.validMonths} måneder.`,
      },
      { h2: "New Zealand – NZeTA" },
      {
        p: "En reisetillatelse før avreise for pass fra land uten visumplikt, ikke et visum. Prisen består av to deler: en søknadsavgift og en egen avgift til naturvern og turisme – derfor varierer de oppgitte totalbeløpene fra kilde til kilde.",
      },
      { h2: "Sør-Korea – K-ETA" },
      {
        p: "Mange nasjonaliteter er for øyeblikket midlertidig fritatt fra K-ETA. Det første spørsmålet er derfor om du i det hele tatt trenger en – og først deretter hvordan du søker.",
      },
      { h2: "Storbritannia – ETA" },
      {
        p: "Gjelder for besøk på opptil 6 måneder i Storbritannia, på Jersey, Guernsey og Isle of Man. GOV.UK oppgir prisen til £20. Det søkes via den offisielle tjenesten.",
      },
      { source: { label: "GOV.UK — Apply for an electronic travel authorisation (ETA)", url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta" } },
      { h2: "USA – ESTA, og Canada – eTA" },
      {
        p: "Begge landene har tilsvarende systemer for reisende uten visumplikt. Avgiftene deres nevner vi ikke her, fordi vi ikke kunne bekrefte de aktuelle beløpene ut fra de offisielle kildene da siden ble skrevet – og en utdatert pris er verre enn ingen pris. Sjekk de offisielle sidene direkte, og bare dem.",
      },
      {
        ul: [
          "USA: esta.cbp.dhs.gov",
          "Canada: canada.ca (Immigration, Refugees and Citizenship Canada)",
        ],
      },
      { h2: "Feilene som faktisk koster penger" },
      {
        ul: [
          "Å tro at én tillatelse dekker en reise gjennom flere land. Hvert reisemål må vurderes for seg, også en mellomlanding der du forlater flyplassen.",
          "Å tro at det er snakk om et visum. Noen er det, andre ikke – og forskjellen avgjør hva du kan gjøre på stedet.",
          "Å tro at den oppgitte prisen er sluttprisen. Flere systemer krever en ekstra avgift eller et annet beløp avhengig av søknadsveien.",
          "Å søke via en betalt mellommann i den tro at det går raskere. Det er det samme skjemaet og den samme avgjørelsen.",
        ],
      },
      { h2: "Sjekk ditt eget pass, ikke et sammendrag" },
      {
        p: "Listene over hvem som har rett, endrer seg, og den som har to pass, får ofte to ulike svar. Hvert av de nevnte systemene har en offisiell kontroll. Bruk den for passet du faktisk reiser med.",
      },
    ],
  },
];
