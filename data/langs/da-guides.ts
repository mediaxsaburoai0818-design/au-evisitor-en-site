import { FACTS as F } from "./_schema";
import type { Article } from "./_schema";
const DECISION_DA = "få minutter til nogle dage"; // = F.decisionTypical（表示用・デンマーク語）

/**
 * デンマーク語版ガイド（2026-12-19）。de-guides.ts（14本）の翻訳。英語の data/pages.ts が事実の出典。
 * ⚠️ 数値は F（data/facts.ts）から入れる。本文に直接書かない。
 * ⚠️ 読者＝デンマーク旅券保持者。デンマークは eVisitor 651 リスト（無料）と ETA 601 リストの両方に載る
 *    （ドイツと同じ状況）→ 結論は「無料の eVisitor を選ぶ」。du で統一（De は使わない）。
 * ⚠️ ドイツ語版でドイツを名指ししていた箇所はデンマークに置き換え（eVisitor リスト掲載は公式で確認済み）。
 * ⚠️ new-passport-after-approval（nyt-pas-efter-bevilling）は公式（passport-details・2026/9/10更新）どおり
 *    「ImmiAccount で旅券情報を更新→3営業日で既存ビザに紐付け」。再申請が必要なのは ETA 601 だけ。
 * ⚠️ スラッグは evisitor-kit/slugs/da.txt の対応表どおり（da.ts・da-practical.ts と並行作成）。
 */
const ADDED = "2026-12-19";
const CHECKED = "15. november 2026";
/** 表示用（デンマーク語の小数点）= F.customsAlcoholLitres */
const ALCOHOL_L = String(F.customsAlcoholLitres).replace(".", ",");
const EVISITOR_SRC = { label: "Department of Home Affairs — eVisitor (subclass 651)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/evisitor-651" };
const ETA_SRC = { label: "Department of Home Affairs — Electronic Travel Authority (subclass 601)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/electronic-travel-authority-601" };
const DUTY_SRC = { label: "Australian Border Force / Home Affairs — Duty free concessions", url: "https://www.abf.gov.au/entering-and-leaving-australia/duty-free" };

export const daGuides: Article[] = [
  {
    slug: "udrejse-og-genindrejse",
    enSlug: "leaving-and-returning",
    added: ADDED,
    title: "Udrejse og genindrejse: Starter der så tre nye måneder?",
    description:
      "Hver indrejse starter perioden på tre måneder forfra. Ophold lige efter hinanden giver dog anledning til spørgsmål, og grænsemyndighederne kan nægte dig indrejse.",
    related: ["ankomst-til-australien", "momsrefusion-trs", "vaesker-i-haandbagage"],
    blocks: [
      {
        p: `Ved hver ankomst begynder en ny periode på op til ${F.stayMonths} måneder. En tur til New Zealand eller Bali nulstiller altså faktisk fristen for hvert ophold – så længe dit visum stadig er gyldigt.`,
      },
      { h2: "Men det er stadig et besøgsvisum" },
      {
        p: "eVisitor udstedes på den forudsætning, at du kommer på besøg. Den, der tilbringer ni ud af tolv måneder i Australien og kun forlader landet kortvarigt, er ikke på besøg – vedkommende bor der på et besøgsvisum. Grænsemyndighederne ser på mønsteret i alle indrejser i dit pas, ikke kun på den aktuelle.",
      },
      { h2: "Hvad du kan blive bedt om at vise ved genindrejse" },
      {
        ul: [
          "En videre- eller returbillet",
          "Tilstrækkelige midler til dit ophold",
          "Dokumentation for, at du rejser hjem igen: arbejde, studier, lejekontrakt, familie",
          "En grund til, at du kommer tilbage så hurtigt",
        ],
      },
      { h2: "Hvis du nægtes indrejse" },
      {
        p: "Et gyldigt visum er en rejsetilladelse, ikke en garanti for indrejse. Er en grænsebetjent ikke overbevist om, at du er en ægte besøgende, kan visummet annulleres ved grænsen, og du sendes retur med det næste ledige fly. Den sag følger dig derefter ved alle fremtidige ansøgninger.",
      },
      { source: EVISITOR_SRC },
      {
        note: `Dit eVisitor ophører i det øjeblik, det udløber – ${F.validMonths} måneder efter bevillingen. Tjek bevillingsdatoen, før du booker endnu en rejse mod slutningen af den periode.`,
      },
    ],
  },
  {
    slug: "spoergsmaal-ved-graensen",
    enSlug: "border-questions",
    added: ADDED,
    title: "Det bliver du spurgt om ved ankomsten til Australien",
    description:
      "Immigration, told og biosikkerhed er tre separate kontroller med forskellige spørgsmål. Holder du dem adskilt, kommer du meget hurtigere igennem.",
    related: ["ankomst-til-australien", "smartgate-australien", "medicin-paa-rejsen"],
    blocks: [
      {
        p: "Ankommende passagerer skal ikke igennem én, men tre kontroller. De udføres af forskellige myndigheder, og hver af dem har fokus på noget forskelligt. Svarer du på den ene kontrols spørgsmål med svaret til den anden, forsinker du kun dig selv.",
      },
      { h2: "1. Immigration – er du en ægte besøgende?" },
      {
        ul: [
          "Hvor længe du bliver, og hvor du bor",
          "Om du har en videre- eller returbillet",
          "Hvordan du finansierer rejsen",
          "Om du har tænkt dig at arbejde – det er ikke tilladt med dette visum",
        ],
      },
      { h2: "2. Told – skal der betales afgifter?" },
      {
        p: `Varer over den toldfrie grænse og kontanter fra indberetningsgrænsen og opefter skal du angive. Den toldfrie grænse for almindelige varer er ${F.customsGoodsAllowance}, hvis du er ${F.customsAgeMin} år eller ældre (${F.customsGoodsAllowanceMinor}, hvis du er yngre).`,
      },
      { h2: "3. Biosikkerhed – hvad har du i bagagen?" },
      {
        p: "Det er her, uforberedte rejsende går i stå. Australien spørger til fødevarer, plante- og dyreprodukter og alt, der har været i kontakt med jord eller ferskvand. Det koster dig intet at angive noget; at lade være kan koste dig visummet.",
      },
      { h2: "Incoming Passenger Card" },
      {
        p: "Dine oplysninger til told og biosikkerhed giver du på Incoming Passenger Card, som du udfylder før landing. Tag det alvorligt: Kortet er en juridisk bindende erklæring. Finder en betjent en ikke-angivet genstand i din bagage, gælder kortet som bevis på, at du har oplyst ikke at have den med.",
      },
      { source: DUTY_SRC },
      {
        note: "Er du i tvivl om, hvorvidt noget skal angives, så sæt kryds ved „Ja“ og lad betjenten afgøre det. Angiver du en genstand, som viser sig at være tilladt, risikerer du ingen straf.",
      },
    ],
  },
  {
    slug: "biosikkerhed-australien",
    enSlug: "biosecurity",
    added: ADDED,
    title: "Biosikkerhed i Australien: hvad du skal angive – og hvorfor visummet står på spil",
    description: `For ikke-angivne biosikkerhedsvarer kan du få en bøde på op til ${F.biosecurityPenaltyUnits} strafenheder – og som visumindehaver risikere annullering af visummet og en karantæneperiode.`,
    related: ["ankomst-til-australien", "medicin-paa-rejsen", "smartgate-australien"],
    blocks: [
      {
        p: "Australien er en ø med et landbrug, landet vil beskytte. Reglerne for biosikkerhed er derfor strenge, og de håndhæves i lufthavnen, ikke først senere på et kontor. Den, der betragter erklæringen som en formalitet, bliver taget.",
      },
      { h2: "Straffen" },
      {
        p: `En bødeforelæggelse for ikke-angivne varer kan være på op til ${F.biosecurityPenaltyUnits} strafenheder (penalty units). Dollarværdien af en strafenhed er fastsat ved lov og hæves jævnligt: Ministeriets side angiver ${F.biosecurityFineDaff} for ${F.biosecurityPenaltyUnits} enheder, mens ministerens meddelelse om reguleringen fra 2023 angiver ${F.biosecurityFineIndexed} for de samme ${F.biosecurityPenaltyUnits} enheder. Tjek det aktuelle beløb på den officielle side, før du regner med det.`,
      },
      { h2: "For visumindehavere er bøden ikke det værste" },
      {
        p: `Rejsende, der får en bødeforelæggelse, kan blive indberettet med henblik på annullering af visummet. Et annulleret visum betyder udvisning fra Australien med det næste ledige fly og en karantæneperiode på ${F.visaCancelExclusionYears} år, før du kan søge igen.`,
      },
      { h2: "Hvad der rent faktisk bliver påtalt" },
      {
        ul: [
          "Fødevarer af enhver art – også snacks, der blev delt ud i flyet",
          "Kød, mejeriprodukter, æg, honning og alt, der indeholder dem",
          "Frisk frugt og grønt, frø, nødder",
          "Plantemateriale – genstande af træ, flettede varer, blomster",
          "Vandrestøvler, telte og sportsudstyr med jord eller planterester",
          "Alt, der er brugt i omgang med dyr eller i ferskvand",
        ],
      },
      { h2: "Før du pakker" },
      {
        ul: [
          "Fjern jord fra sko og udstyr derhjemme, ikke først i køen",
          "Spis eller smid fødevarer ud før landing",
          "Angiv souvenirs af træ og fletværk – de regnes som risikovarer, ikke som kuriositeter",
        ],
      },
      { source: { label: "Department of Agriculture, Fisheries and Forestry — Infringement notices at the airport", url: "https://www.agriculture.gov.au/biosecurity-trade/policy/legislation/compliance/infringement-notice-scheme/infringement-notices-at-the-airport" } },
      {
        note: "Før biosikkerhedskontrollen står der affaldsbeholdere. Det koster intet at bruge dem. At blive taget med genstanden i bagagen, efter at du har sat kryds ved „Nej“, gør derimod.",
      },
    ],
  },
  {
    slug: "toldfrie-kvoter",
    enSlug: "customs-allowances",
    added: ADDED,
    title: "Toldfrie kvoter i Australien: varer, alkohol, tobak",
    description: `Voksne må toldfrit indføre varer til en værdi af ${F.customsGoodsAllowance}, ${ALCOHOL_L} liter alkohol og ${F.customsTobaccoGrams} g tobak. Det, der ligger over, skal du angive.`,
    related: ["ankomst-til-australien", "penge-og-drikkepenge", "momsrefusion-trs", "rygning-vape-alkohol"],
    blocks: [
      {
        p: "Tolden er en selvstændig kontrol, adskilt fra biosikkerheden. Biosikkerheden spørger, om en genstand udgør en risiko for Australien; tolden spørger, om der skal betales told og afgifter af den. Du kan komme igennem den ene kontrol og blive standset af den anden.",
      },
      { h2: "Kvoterne" },
      {
        ul: [
          `Almindelige varer: ${F.customsGoodsAllowance}, hvis du er ${F.customsAgeMin} år eller ældre, ${F.customsGoodsAllowanceMinor}, hvis du er under ${F.customsAgeMin}`,
          `Alkohol: ${ALCOHOL_L} liter, fra ${F.customsAgeMin} år`,
          `Tobak: ${F.customsTobaccoGrams} gram i enhver form plus én åbnet pakke, fra ${F.customsAgeMin} år`,
        ],
      },
      { h2: "Almindelige misforståelser" },
      {
        ul: [
          "Duty free-varer købt på udrejsen tæller med i kvoten",
          "Gaver tæller med – det afgørende er værdien af det, du har med, ikke hvad du selv har betalt",
          "Familier kan ikke altid lægge deres kvoter sammen, sådan som de tror; tjek det, før du regner med det",
        ],
      },
      { h2: "Hvis du ligger over grænsen" },
      {
        p: "Angiv varerne og fremvis kvitteringer, så told og afgifter kan beregnes. Den, der undlader at angive varer over kvoten, risikerer straf, retsforfølgelse eller annullering af visummet. At angive betyder blot, at du betaler det, der skal betales.",
      },
      { source: DUTY_SRC },
      {
        note: `Der gælder også indberetningspligt for kontanter ved grænsen: Kontanter og betalingsmidler som rejsechecks til en samlet værdi af ${F.cashReportThreshold} eller mere skal angives – hvordan, står på siden om penge og drikkepenge.`,
      },
    ],
  },
  {
    slug: "arbejde-og-studier",
    enSlug: "working-and-studying",
    added: ADDED,
    title: "Det må du ikke med eVisitor: arbejde og studier over tre måneder",
    description: `eVisitor er et besøgsvisum. Arbejde for en australsk arbejdsgiver er ikke tilladt, og studier er begrænset til ${F.studyMonths} måneder.`,
    related: ["ankomst-til-australien", "sundhed-for-besoegende"],
    blocks: [
      {
        p: `Fordi eVisitor er gratis og bevilges hurtigt, opfatter nogle det som en uforpligtende tilladelse til at gøre, hvad de vil, i ${F.stayMonths} måneder. Det er det ikke. Det er et besøgsvisum med betingelser, og de betingelser håndhæves.`,
      },
      { h2: "Arbejde" },
      {
        p: "Du må ikke arbejde for en australsk arbejdsgiver. Forretningsbesøg er noget andet end arbejde: At deltage i møder, forhandlinger eller en konference er som regel i orden; at blive betalt af en australsk virksomhed for en opgave er det ikke.",
      },
      { h2: "Fjernarbejde for en arbejdsgiver uden for Australien" },
      {
        p: "At arbejde remote for din nuværende arbejdsgiver i udlandet er en gråzone, der afhænger af den konkrete situation – og ikke et spørgsmål, en sammenligningsside bør afgøre for dig. Afhænger din rejse af svaret, så afklar det med Department of Home Affairs, før du booker.",
      },
      { h2: "Studier" },
      {
        p: `Studier er begrænset til ${F.studyMonths} måneder. Et kortere kursus er i orden, et helt semester er ikke. Til længere studier skal du have et studievisum, som du søger før rejsen.`,
      },
      { h2: "Hvorfor det betyder mere, end det ser ud til" },
      {
        p: `Et brud på en visumbetingelse kan føre til annullering af visummet, udvisning og en karantæneperiode på op til ${F.visaCancelExclusionYears} år. Den egentlige pris for en fejl er ikke bøden – men at du ikke kan komme tilbage.`,
      },
      { source: EVISITOR_SRC },
    ],
  },
  {
    slug: "evisitor-afslag",
    enSlug: "if-your-application-is-refused",
    added: ADDED,
    title: "Hvad sker der, hvis din eVisitor-ansøgning får afslag?",
    description:
      "Et afslag ændrer, hvad du skal gøre som det næste. Hvad du bør tjekke, hvad du bør lade være med, og hvorfor en ny ansøgning med det samme som regel er forkert.",
    related: ["evisitor-almindelige-fejl", "evisitor-eller-eta", "godkendte-pas"],
    blocks: [
      {
        p: `De fleste eVisitor-ansøgninger afgøres inden for ${DECISION_DA}. Får din afslag, bør du frem for alt forstå hvorfor.`,
      },
      { h2: "Søg ikke bare igen" },
      {
        p: "Indsender du den samme ansøgning igen, får du som regel det samme resultat, og en række gentagne ansøgninger hjælper dig ikke. Læs afgørelsen – den angiver begrundelsen.",
      },
      { h2: "Almindelige årsager" },
      {
        ul: [
          "Passet står ikke på eVisitor-listen – så er ETA eller et besøgsvisum måske den rigtige vej. For et dansk pas gælder det ikke; det vedrører fx medrejsende med et andet pas.",
          "Oplysningerne stemte ikke nøjagtigt overens med passet. Navne, numre og datoer skal indtastes præcis, som de står i passet.",
          "En oplysning om helbred eller straffeforhold krævede en sagsbehandling i stedet for en automatisk afgørelse.",
        ],
      },
      { h2: "Hvis du allerede har booket fly" },
      {
        p: "Rejs ikke i den tro, at det kan løses i lufthavnen. Uden et gyldigt visum kommer du ikke om bord. Tal med flyselskabet om en ombooking, mens du får styr på den rigtige ansøgning.",
      },
      {
        note: `Et afslag er ikke det samme som en annullering. Annulleres et visum, du allerede har, kan der gælde en karantæneperiode på op til ${F.visaCancelExclusionYears} år for fremtidige ansøgninger.`,
      },
      { source: { label: "Department of Home Affairs — eVisitor (subclass 651)", url: F.officialUrl } },
    ],
  },
  {
    slug: "evisitor-for-boern",
    enSlug: "travelling-with-children",
    added: ADDED,
    title: "Skal børn have deres eget eVisitor?",
    description:
      "Alle rejsende skal have deres eget visum, også spædbørn. Børn er ikke dækket af forældrenes eVisitor; ansøgningen foregår på samme måde.",
    related: ["ankomst-til-australien", "smartgate-australien", "sundhed-for-besoegende"],
    blocks: [
      {
        p: "Ja. Et eVisitor er knyttet til et pas, og derfor skal hvert familiemedlem have sit eget – også en baby, der flyver på skødet af en forælder.",
      },
      { h2: "Sådan søger du for et barn" },
      {
        p: "Ansøgningen indgives i barnets navn og med barnets eget pas. En forælder eller værge kan udfylde den for barnet. Visummet er også gratis for børn; der er ikke noget særskilt gebyr.",
      },
      { h2: "Tjek passet først" },
      {
        p: `Børnepas udstedes ofte for kortere perioder end pas til voksne. Et pas, der udløber inden for visummets gyldighed på ${F.validMonths} måneder, er en hyppig årsag til problemer senere, fordi visummet er knyttet til det pas, det blev bevilget til.`,
      },
      { h2: "Hvis et barn rejser med kun én forælder eller med andre" },
      {
        p: "Australien kan ved grænsen spørge efter samtykke fra forældremyndighedsindehaverne. En samtykkeerklæring fra den forælder, der ikke rejser med, og en kopi af eventuelle dokumenter om forældremyndighed er ikke et krav for visummet, men sparer dig for en forudsigelig forsinkelse.",
      },
      { source: { label: "Department of Home Affairs — eVisitor (subclass 651)", url: F.officialUrl } },
    ],
  },
  {
    slug: "nyt-pas-efter-bevilling",
    enSlug: "new-passport-after-approval",
    added: ADDED,
    title: "Nyt pas efter bevillingen af dit eVisitor – hvad nu?",
    description:
      "Visummet er knyttet til det pas, det blev bevilget til. Et nyt pas annullerer det ikke, men du skal give myndighederne besked.",
    related: ["evisitor-almindelige-fejl", "evisitor-tjek-status", "evisitor-dokumenter"],
    blocks: [
      {
        p: "Det sker hele tiden: Passet bliver fornyet, erstattet efter et tab eller udstedt på ny efter et navneskift – og man går ud fra, at visummet er tabt. Det er det ikke. Men det flytter heller ikke af sig selv over på det nye pas.",
      },
      { h2: "Hvad der rent faktisk sker" },
      {
        p: "Dit eVisitor forbliver knyttet til det pasnummer, det blev bevilget til. Flyselskaber og grænsesystemer kontrollerer det pas, du fremviser. Er det pas nyt, skal koblingen først opdateres.",
      },
      { h2: "Hvad du skal gøre" },
      {
        ul: [
          "Log ind på ImmiAccount og åbn din eVisitor-ansøgning.",
          "Vælg „Update details“ og derefter „Change of passport details“.",
          "Indtast de nye pasoplysninger og årsagen til ændringen, og send oplysningerne.",
          "Ifølge Department of Home Affairs bliver det nye pas knyttet til dit eksisterende visum inden for 3 arbejdsdage.",
        ],
      },
      {
        p: "Kan ændringen ikke foretages i ImmiAccount – fx fordi du ikke kan importere din ansøgning til ImmiAccount, eller fordi fødselsdatoen i passet er ændret – henviser Home Affairs til webformularen „New Passport Details“. Behandlingen tager her op til 14 dage.",
      },
      {
        note: "Gør det, så snart det nye pas er kommet, ikke først i lufthavnen. Det gælder for eVisitor. En ETA (subclass 601) kan ikke overføres til et nyt pas – ETA-indehavere søger en ny ETA med det nye pas.",
      },
      { source: { label: "Department of Home Affairs — You have a new passport", url: "https://immi.homeaffairs.gov.au/change-in-situation/passport-details" } },
    ],
  },
  {
    slug: "godkendte-pas",
    enSlug: "eligible-passports",
    added: ADDED,
    checked: CHECKED,
    title: `Hvilke pas kan få eVisitor? De ${F.eligibleCountries} lande – og hvem der bruger ETA`,
    description: `eVisitor er åbent for statsborgere i ${F.eligibleCountries} europæiske lande. Den fulde liste, britiske pas uden ret og sammenligningen med ETA.`,
    related: ["evisitor-eller-eta", "hvad-er-evisitor", "transit-gennem-australien", "evisitor-app"],
    blocks: [
      {
        p: `Om du kan få et eVisitor (subclass 651), afhænger af dit statsborgerskab og det pas, du har – ikke af, hvor du bor. Ifølge Department of Home Affairs skal du være statsborger i et af ${F.eligibleCountries} lande og have et gyldigt pas fra det land. Danmark er et af dem.`,
      },
      { h2: `De ${F.eligibleCountries} eVisitor-lande` },
      {
        p: "Andorra, Belgien, Bulgarien, Cypern, Danmark, Estland, Finland, Frankrig, Grækenland, Irland, Island, Italien, Kroatien, Letland, Liechtenstein, Litauen, Luxembourg, Malta, Monaco, Nederlandene, Norge, Polen, Portugal, Rumænien, Republikken San Marino, Schweiz, Slovakiet, Slovenien, Spanien, Storbritannien (kun British Citizen), Sverige, Tjekkiet, Tyskland, Ungarn, Vatikanstaten og Østrig.",
      },
      { h2: "Pas, der ikke giver ret" },
      {
        ul: [
          "For Storbritannien står kun pas som British Citizen på listen",
          "Pas som British National (Overseas), British Dependent Territories Citizen, British Overseas Citizen, British Protected Person eller British Subject kan ikke bruges",
          "Et pas for ikke-statsborgere, et identitetsbevis (certificate of identity) eller et andet rejsedokument som et Titre de Voyage kan ikke bruges",
          "For Vatikanstaten skal passet vise, at du er statsborger i Vatikanstaten (Den Hellige Stol)",
        ],
      },
      { h2: "Hvis dit pas ikke står på listen" },
      {
        p: `ETA (subclass 601) har sin egen liste med ${F.etaEligibleCountries} pas. Den omfatter bl.a. Brunei, Hongkong (særlig administrativ region i Kina), Japan, Canada, Malaysia, Singapore, Sydkorea, Taiwan (undtagen tjeneste- og diplomatpas), USA og Storbritannien – British National (Overseas). ETA koster ${F.etaFee} i servicegebyr i appen. Indehavere af andre pas kan muligvis få et besøgsvisum (subclass 600).`,
      },
      { h2: "Pas på begge lister" },
      {
        p: `Efter vores sammenligning af de to officielle lister står ${F.bothListsCountries} pas på begge – herunder det danske. De øvrige ${F.eligibleCountries - F.bothListsCountries} eVisitor-lande står ikke på ETA-listen: Bulgarien, Cypern, Estland, Kroatien, Letland, Litauen, Polen, Rumænien, Slovakiet, Slovenien, Tjekkiet og Ungarn. For pas på begge lister står der på ETA-siden, at indehavere af europæiske pas „muligvis“ kan få eVisitor („may be eligible“), og at det ikke koster noget at søge det.`,
      },
      { h2: "Tilfælde, hvor Home Affairs henviser til et andet visum" },
      {
        ul: [
          "En dom i et hvilket som helst land: Home Affairs råder dig til i stedet at søge et besøgsvisum (subclass 600) og gør opmærksom på, at indrejse på eVisitor trods en dom kan føre til, at du nægtes indrejse",
          "Uddannelse i en børneinstitution, studier eller uddannelse som læge, tandlæge, sygeplejerske eller paramediciner eller ophold på sundhedsinstitutioner eller hospitaler: Søg besøgsvisum (subclass 600) og gennemfør helbredsundersøgelserne",
          "Australske statsborgere kan hverken søge eVisitor eller ETA, selv om de også har et pas, der giver ret – de skal ikke have visum for at rejse ind i Australien",
          "Familier: Der skal indgives en særskilt ansøgning for hvert familiemedlem, også for børn, der er indført i en forælders pas",
        ],
      },
      { source: EVISITOR_SRC },
      { source: ETA_SRC },
      {
        note: "Listerne kan ændre sig. Tjek den officielle side for det pas, du faktisk rejser med, før du søger.",
      },
    ],
    faq: [
      {
        q: "Jeg har et pas som British National (Overseas). Kan jeg få eVisitor?",
        a: "Nej. BN(O)-pas er udelukket fra eVisitor. BN(O)-passet står i stedet på listen for ETA (subclass 601).",
      },
      {
        q: "Jeg bor i Danmark, men har et ikke-europæisk pas. Kan jeg søge?",
        a: "Nej. eVisitor kræver statsborgerskab i et af de nævnte lande og et gyldigt pas fra det land. Din bopæl ændrer ikke på det.",
      },
    ],
  },
  {
    slug: "evisitor-almindelige-fejl",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    title: "Undgå fejl med eVisitor – med råd fra Department of Home Affairs",
    description:
      "Forkert stavede navne, forkert datoformat, ansøgning fra Australien, booking før bevillingen: de fejl, Home Affairs advarer mod.",
    related: ["evisitor-dokumenter", "evisitor-afslag", "evisitor-ansoegning-trin-for-trin", "officiel-evisitor-side"],
    blocks: [
      {
        p: "eVisitor er gratis og bevilges som regel hurtigt – det frister til at udfylde ansøgningen i en fart. Department of Home Affairs nævner de punkter, du bør tjekke. Hvert af de følgende punkter stammer fra dets eVisitor-side.",
      },
      { h2: "Før du sender" },
      {
        ul: [
          "Dit navn er stavet som i passet, inklusive eventuelle mellemnavne, og er ikke blevet ændret af autokorrekturen på din enhed",
          "Dit pas er fra et af de lande, der giver ret til eVisitor",
          "Din fødselsdato er indtastet i formatet dd/mm/yy (dag/måned/år)",
          "Din e-mailadresse er indtastet korrekt",
        ],
      },
      {
        p: "Home Affairs advarer: Bevilges et visum med forkerte oplysninger, kan det føre til forsinkelser, eller du kan blive nægtet indrejse i Australien.",
      },
      { h2: "Ansøgning fra det forkerte sted" },
      {
        p: "Du skal befinde dig uden for Australien, når du indgiver ansøgningen, og ligeledes når den afgøres.",
      },
      { h2: "Booking før bevillingen" },
      {
        p: "Home Affairs råder dig til ikke at planlægge en rejse til Australien, før myndigheden skriftligt har meddelt dig, at visummet er bevilget.",
      },
      { h2: "At vente på en e-mail, der ikke kommer" },
      {
        p: "Kommer der ingen e-mail inden for 12 timer efter ansøgningen, så tjek status for din ansøgning i ImmiAccount.",
      },
      { h2: "At fortie en dom" },
      {
        p: "Er du blevet dømt i et hvilket som helst land, råder Home Affairs dig til i stedet at søge et besøgsvisum (subclass 600). Søger du alligevel eVisitor, skal du oplyse alle lovovertrædelser og besvare hvert spørgsmål sandfærdigt.",
      },
      { h2: "Fejl under opholdet" },
      {
        ul: [
          "At arbejde: eVisitor er ikke et arbejdsvisum. Lønnet arbejde for en australsk arbejdsgiver er ikke tilladt, og den, der arbejder eller vil arbejde, risikerer annullering af visummet",
          "At tro, at et rundrejsekrydstogt nulstiller opholdets længde: Ifølge Home Affairs er det ikke tilfældet",
          "Lange eller hyppige ophold: Ved næste ankomst kan du blive spurgt om formålet med din rejse, og visummet kan annulleres, hvis du ikke anses for at være en ægte besøgende",
          "At blive, efter at visummet er udløbet, uden et andet visum: Så opholder du dig ulovligt i Australien (unlawful non-citizen) og kan blive udvist",
        ],
      },
      { h2: "Hvis medrejsende søger ETA" },
      {
        p: "For dig som indehaver af et dansk pas gælder eVisitor. Rejser nogen med et ETA-pas med, er tre punkter fra ETA-siden vigtige: Oplysningerne i ETA skal stemme nøjagtigt overens med passet, og Home Affairs kan ikke ændre dem efter bevillingen; et nyt pas afslutter ETA og kræver en ny ansøgning; og efter en henvisning (referral) fører yderligere ETA-ansøgninger i appen til samme resultat.",
      },
      { source: EVISITOR_SRC },
      { source: ETA_SRC },
      {
        note: "Ændres dit telefonnummer, din e-mailadresse, din adresse eller dit pas efter ansøgningen, beder eVisitor-siden dig om at give myndigheden besked. Følg trinene på den side.",
      },
    ],
  },
  {
    slug: "transit-gennem-australien",
    enSlug: "transit",
    added: ADDED,
    checked: CHECKED,
    title: `Transit gennem Australien: ${F.twovHours}-timersreglen og transitvisummet`,
    description: `Også i transit skal du have et visum eller en tilladelse. Hvornår eVisitor er nok, ${F.twovHours}-timersreglen uden visum og transitvisummet på ${F.transitVisaHours} timer.`,
    related: ["godkendte-pas", "vaesker-i-haandbagage", "lufthavne-australien", "evisitor-eller-eta"],
    blocks: [
      {
        p: "Department of Home Affairs gør det klart, at alle ikke-statsborgere skal have et visum eller en tilladelse til at rejse ind i Australien – også ved korte ophold og i transit uden at forlade lufthavnen. Den tilladelse kan opnås på tre måder.",
      },
      { h2: "1. Du har allerede et eVisitor (eller kan få et)" },
      {
        p: "Home Affairs nævner eVisitor, ETA, besøgsvisum og APEC Business Travel Card blandt de visa, der tillader transit gennem Australien; de giver også mulighed for et længere ophold. Indeholder din rejse et mellemlandingsophold i Australien, dækker et eVisitor det.",
      },
      { h2: "2. Transit uden visum (TWOV)" },
      {
        p: "Du må kun skifte fly uden visum, hvis alle følgende betingelser er opfyldt:",
      },
      {
        ul: [
          "Du ankommer til Australien med fly",
          `Du har en bekræftet billet til at forlade Australien med fly til et tredjeland inden for ${F.twovHours} timer efter ankomsten`,
          "Du har et gyldigt rejsedokument til indrejse i dit bestemmelsesland",
          "Du skal ikke af nogen grund igennem paskontrollen eller forlade transitområdet før dit videre fly",
          "Du har et pas fra et land, der står på TWOV-listen",
        ],
      },
      {
        p: "Efter vores sammenligning af de to officielle lister står alle lande på eVisitor-listen også på TWOV-listen, som derudover omfatter flere lande. Home Affairs gør opmærksom på, at disse oplysninger ikke gælder for statsløse og flygtninge.",
      },
      { h2: "Hvis du skal igennem paskontrollen" },
      {
        p: "Som hyppige grunde til at skulle igennem paskontrollen nævner Home Affairs afhentning og omlastning af bagage samt et videre fly fra en anden terminal – og til det skal du have et visum. Er du i tvivl om, hvorvidt du kan bruge TWOV, råder Home Affairs dig til at søge et visum for en sikkerheds skyld.",
      },
      { h2: "3. Transitvisum (subclass 771)" },
      {
        ul: [
          `Til transit gennem Australien på højst ${F.transitVisaHours} timer`,
          "Gratis",
          "Der skal indgives en særskilt ansøgning for hver rejsende, også for babyer i en forælders pas",
          "Du skal befinde dig uden for Australien, når du søger, og når der træffes afgørelse",
        ],
      },
      {
        note: "Home Affairs advarer: Har du allerede et visum til Australien, vil bevillingen af et transitvisum sandsynligvis afslutte dit andet visum. Et eVisitor tillader allerede transit.",
      },
      { source: { label: "Department of Home Affairs — Transit visa (subclass 771)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/transit-771" } },
      { source: { label: "Department of Home Affairs — Travellers eligible to transit without a visa", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/transit-771/travellers-eligible-to-transit-without-visa" } },
      { source: { label: "Department of Home Affairs — Transit facilities at Australian airports", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/transit-771/transit-facilities-at-australian-airports" } },
    ],
    faq: [
      {
        q: "Mit ophold i Sydney mellem to fly varer 10 timer. Kan jeg skifte fly uden visum?",
        a: `Ikke via TWOV, for det kræver et bekræftet videre fly inden for ${F.twovHours} timer efter ankomsten. Du skal have et visum – med et dansk pas eVisitor, eller et transitvisum (subclass 771).`,
      },
      {
        q: "Har alle lufthavne et transitområde?",
        a: "Home Affairs offentliggør en side om transitfaciliteterne i australske lufthavne. Tjek den, og spørg dit flyselskab om den lufthavn, du skal bruge.",
      },
    ],
  },
  {
    slug: "evisitor-app",
    enSlug: "australian-eta-app",
    added: ADDED,
    checked: CHECKED,
    title: "Findes der en eVisitor-app? Nej – Australian ETA App er kun til ETA",
    description: `eVisitor søger du online i ImmiAccount. Australian ETA App bruges kun til ETA (subclass 601) og koster ${F.etaFee} i servicegebyr.`,
    related: ["evisitor-eller-eta", "evisitor-ansoegning-trin-for-trin", "officiel-evisitor-side", "godkendte-pas"],
    blocks: [
      {
        p: "Der findes ingen app til eVisitor. Home Affairs' vejledning om eVisitor siger, at du søger online via ImmiAccount og også tjekker status for din ansøgning der. Den statslige app, du finder i app-butikkerne – Australian ETA App – er beregnet til et andet visum: Electronic Travel Authority (subclass 601).",
      },
      { h2: "Hvem der skal bruge Australian ETA App" },
      {
        p: `Ifølge Home Affairs skal indehavere af et pas, der giver ret til ETA, søge ETA via Australian ETA App. Der er intet visumansøgningsgebyr for ETA, men for brugen af appen et ikke-refunderbart servicegebyr på ${F.etaFee}. Kan du ikke bruge appen, kan du ifølge Home Affairs søge et andet passende visum via ImmiAccount; indehavere af europæiske pas kan muligvis få eVisitor, som der ikke er ansøgningsgebyr for.`,
      },
      { h2: "Om appen" },
      {
        ul: [
          "Udgiver: Department of Home Affairs (angivet som udbyder i App Store)",
          "Download fra Apple App Store og Google Play er gratis; App Store angiver iOS 17.6 eller nyere",
          "Du skal bruge en smartphone med kamera, NFC slået til og placeringstjenester slået til, en gyldig e-mailadresse og et betalingsmiddel til servicegebyret",
        ],
      },
      { h2: "Hvad du gør i appen" },
      {
        ul: [
          "Scanner passet, så navn, fødselsdato, pasnummer og andre oplysninger udfyldes automatisk",
          "Tager et livefoto af dig selv med samme smartphone; det tages automatisk, når ovalen på skærmen bliver grøn",
          "Besvarer spørgsmål, betaler servicegebyret og sender",
          "Familier, der søger på samme enhed, kan sende og betale samlet",
          "Nogen kan hjælpe dig med ansøgningen, men skal være personligt til stede hos dig",
          "Appens funktion „Visa check“ viser status for din ansøgning",
        ],
      },
      { source: ETA_SRC },
      { source: EVISITOR_SRC },
      { source: { label: "Department of Home Affairs — ETA and AIA video guides", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/eta-and-aia-video-guides" } },
      { source: { label: "App Store — AustralianETA", url: "https://apps.apple.com/au/app/australianeta/id1527982364" } },
      { source: { label: "Google Play — AustralianETA", url: "https://play.google.com/store/apps/details?id=au.gov.homeaffairs.eta" } },
      {
        note: `Med et dansk pas står du på eVisitor-listen og har ikke brug for appen. Søg i ImmiAccount – der koster eVisitor ${F.fee}.`,
      },
    ],
  },
  {
    slug: "officiel-evisitor-side",
    enSlug: "official-site",
    added: ADDED,
    checked: CHECKED,
    title: "Den officielle eVisitor-side er ImmiAccount: sådan genkender du den og undgår svindel",
    description:
      "Home Affairs kalder ImmiAccount det eneste officielle websted til australske visumansøgninger. De officielle adresser og myndighedens advarsler mod svindel.",
    related: ["evisitor-ansoegning-trin-for-trin", "evisitor-pris", "evisitor-tjek-status", "evisitor-almindelige-fejl"],
    blocks: [
      {
        p: "Department of Home Affairs betegner ImmiAccount som sin immigrationsportal og som „the only official website to use when applying for an Australian visa“ – det eneste officielle websted til ansøgning om et australsk visum. Ansøgningsformularen til eVisitor findes i ImmiAccount.",
      },
      { h2: "De officielle adresser" },
      {
        ul: [
          "Information om eVisitor: immi.homeaffairs.gov.au",
          "Log ind på ImmiAccount og ansøgninger: online.immi.gov.au",
          "Australian ETA App (kun til ETA): udgivet af Department of Home Affairs",
        ],
      },
      { h2: "Hvad den officielle vej koster" },
      {
        p: "Home Affairs skriver: „The eVisitor is free.“ På den officielle side er der intet ansøgningsgebyr.",
      },
      { h2: "Advarsler mod svindel fra Home Affairs" },
      {
        ul: [
          "En e-mail, der angiveligt kommer fra Department of Home Affairs, men hvis adresse ikke ender på .gov.au, er svindel",
          "Kræver nogen et ekstra gebyr for udstedelsen af dit visum (nogle gange kaldt „CIS charge“), så afbryd kontakten – den australske regering opkræver ingen ekstra gebyrer for udstedelse af visa",
          "Den, der ikke lader dig se din ansøgning i ImmiAccount, skjuler noget for dig",
          "Et bevillingsbrev for et visum, som du ikke kan finde i VEVO (Visa Entitlement Verification Online), er sandsynligvis falsk",
          "Medarbejdere fra Home Affairs oplyser altid deres navn i telefonen og spørger aldrig efter kreditkortoplysninger eller adgangskoder",
          "Henvend dig kun til officielle instanser under den australske regering: Home Affairs' websted, Australian Biometric Collection Centres eller den australske ambassade, højkommission eller det australske konsulat i dit land",
        ],
      },
      { h2: "Hvis en anden søger for dig" },
      {
        p: "En ImmiAccount kan oprettes af ansøgeren selv, af et familiemedlem på dennes vegne eller af en ven, der hjælper med ansøgningen. Home Affairs gør opmærksom på, at det i Australien er forbudt at hjælpe med immigrationssager mod betaling, medmindre man er registreret Migration Agent eller advokat med tilladelse i Australien – og at du selv stadig er ansvarlig for at kontrollere visummets betingelser, også når en anden indsender ansøgningen.",
      },
      { source: { label: "Department of Home Affairs — How to avoid being scammed", url: "https://immi.homeaffairs.gov.au/help-support/visa-scams/what-you-need-to-know" } },
      { source: { label: "Department of Home Affairs — Visa scams", url: "https://immi.homeaffairs.gov.au/help-support/visa-scams" } },
      { source: { label: "Department of Home Affairs — Applying online in ImmiAccount", url: "https://immi.homeaffairs.gov.au/help-support/applying-online-or-on-paper/online" } },
      { source: { label: "Department of Home Affairs — Who can help with your application", url: "https://immi.homeaffairs.gov.au/help-support/who-can-help-with-your-application/overview" } },
      { source: EVISITOR_SRC },
      {
        note: "Dette websted er en uafhængig guide og ikke et statsligt websted. Vi modtager hverken ansøgninger eller betalinger.",
      },
    ],
  },
  {
    slug: "rejsetilladelser-sammenlignet",
    enSlug: "travel-authorisations-compared",
    added: ADDED,
    title: "Hvilken rejsetilladelse skal du bruge? NZeTA, eVisitor, K-ETA, ESTA og flere sammenlignet",
    description:
      "Lignende navne, helt forskellige regler. Hvilket system der gælder for hvilket rejsemål, hvad det koster, og hvilke fejl forvekslinger fører til.",
    related: ["evisitor-eller-eta", "godkendte-pas", "evisitor-pris"],
    blocks: [
      {
        p: "Elektroniske rejsetilladelser ser udefra ud til at kunne bytte plads. Det kan de ikke. Hvert land har sit eget system med sin egen liste over, hvem der har ret, sin egen pris og sin egen opfattelse af, hvad dokumentet overhovedet er – nogle er visa, andre udtrykkeligt ikke.",
      },
      {
        p: "Denne side viser, hvad der er hvad. For Australien er det eVisitor, og det er gratis.",
      },
      {
        note: "Én regel gælder overalt: Du søger på regeringens eget websted, og intet bureau kan fremskynde en afgørelse. Sider, der tager et mangedobbelt af det officielle gebyr, udfylder den samme formular for dig.",
      },
      { h2: "Australien – eVisitor eller ETA" },
      {
        p: `eVisitor (subclass 651) er et visum og er gratis. Rejsende, hvis pas ikke står på eVisitor-listen, bruger i stedet ETA (subclass 601), som koster ${F.etaFee} og søges i den officielle app. Begge tillader ophold på op til ${F.stayMonths} måneder og gælder i ${F.validMonths} måneder.`,
      },
      { h2: "New Zealand – NZeTA" },
      {
        p: "En rejsetilladelse før afrejse for pas fra lande uden visumpligt, ikke et visum. Prisen består af to dele: et ansøgningsgebyr og en separat afgift til naturbeskyttelse og turisme – derfor varierer de oplyste samlede beløb fra kilde til kilde.",
      },
      { h2: "Sydkorea – K-ETA" },
      {
        p: "Mange nationaliteter er i øjeblikket midlertidigt fritaget for K-ETA. Det første spørgsmål er derfor, om du overhovedet skal have en – og først derefter, hvordan du søger.",
      },
      { h2: "Storbritannien – ETA" },
      {
        p: "Gælder for besøg på op til 6 måneder i Storbritannien, på Jersey, Guernsey og Isle of Man. GOV.UK angiver prisen til £20. Der søges via den officielle tjeneste.",
      },
      { source: { label: "GOV.UK — Apply for an electronic travel authorisation (ETA)", url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta" } },
      { h2: "USA – ESTA, og Canada – eTA" },
      {
        p: "Begge lande har tilsvarende systemer for rejsende uden visumpligt. Deres gebyrer nævner vi ikke her, fordi vi ikke kunne bekræfte de aktuelle beløb ud fra de officielle kilder, da siden blev skrevet – og en forældet pris er værre end ingen pris. Tjek de officielle sider direkte, og kun dem.",
      },
      {
        ul: [
          "USA: esta.cbp.dhs.gov",
          "Canada: canada.ca (Immigration, Refugees and Citizenship Canada)",
        ],
      },
      { h2: "De fejl, der faktisk koster penge" },
      {
        ul: [
          "At tro, at én tilladelse dækker en rejse gennem flere lande. Hvert rejsemål skal vurderes for sig, også en mellemlanding, hvor du forlader lufthavnen.",
          "At tro, at der er tale om et visum. Nogle er, andre ikke – og forskellen afgør, hvad du må foretage dig på stedet.",
          "At tro, at den oplyste pris er den endelige pris. Flere systemer opkræver en ekstra afgift eller et andet beløb afhængigt af ansøgningsvejen.",
          "At søge via en betalt mellemmand i den tro, at det går hurtigere. Det er den samme formular og den samme afgørelse.",
        ],
      },
      { h2: "Tjek dit eget pas, ikke et resumé" },
      {
        p: "Listerne over, hvem der har ret, ændrer sig, og den, der har to pas, får ofte to forskellige svar. Hvert af de nævnte systemer tilbyder en officiel kontrol. Brug den for det pas, du faktisk rejser med.",
      },
    ],
  },
];
