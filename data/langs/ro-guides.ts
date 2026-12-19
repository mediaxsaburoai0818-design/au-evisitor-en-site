import { FACTS as F } from "./_schema";
import type { Article } from "./_schema";
const DECISION_RO = "câteva minute până la câteva zile"; // = F.decisionTypical（表示用・ルーマニア語）

/**
 * 英語ページの横展開（ルーマニア語版・2026-12-19）。モデル＝de-guides.ts（14本・同順・同 enSlug）。
 * ⚠️ 数値は F（data/facts.ts）から入れる。本文に直接書かない。
 * ⚠️ 読者＝ルーマニア旅券保持者。eVisitor 対象（36か国リストにルーマニアあり・無料）。
 *    ルーマニアは ETA 601 のリストに無い＝ETA を使えるかのように書かない。
 *    de 版の「ドイツは両方のリストにある」系の記述は「ルーマニアは eVisitor のリストだけ」に置き換え済み（pl/cs/hu と同じ扱い）。
 * ⚠️ モルドバ共和国旅券はどちらのリストにも無い→Visitor visa subclass 600（有料・金額は書かない）。
 *    ルーマニア旅券も持つ人はルーマニア旅券で eVisitor（eligible-passports・比較ページに1文ずつ）。
 * ⚠️ 文体は「dumneavoastră」の敬語・ビジネス文体。ș ț の正しいダイアクリティカル（カンマ付き）。Markdown 禁止・アフィリエイトリンク禁止。
 * ⚠️ スラッグは evisitor-kit/slugs/ro.txt の対応表どおり。
 * ⚠️ new-passport-after-approval（pasaport-nou-dupa-aprobare）は公式（passport-details）どおり
 *    「ImmiAccount で旅券情報を更新→3営業日で既存ビザに紐付け」。再申請が必要なのは ETA 601 だけ。
 */
const ADDED = "2026-12-19";
const CHECKED = "15 noiembrie 2026";
/** 表示用（ルーマニア語の小数点）= F.customsAlcoholLitres */
const ALCOHOL_L = String(F.customsAlcoholLitres).replace(".", ",");
const EVISITOR_SRC = { label: "Department of Home Affairs — eVisitor (subclass 651)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/evisitor-651" };
const ETA_SRC = { label: "Department of Home Affairs — Electronic Travel Authority (subclass 601)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/electronic-travel-authority-601" };
const DUTY_SRC = { label: "Australian Border Force / Home Affairs — Duty free concessions", url: "https://www.abf.gov.au/entering-and-leaving-australia/duty-free" };

export const roGuides: Article[] = [
  {
    slug: "iesire-si-reintrare",
    enSlug: "leaving-and-returning",
    added: ADDED,
    title: "Ieșire și reintrare: încep din nou cele trei luni?",
    description:
      "Fiecare intrare reîncepe perioada de trei luni. Șederile succesive ridică însă întrebări, iar ofițerii de frontieră pot refuza intrarea.",
    related: ["sosirea-in-australia", "rambursare-taxe-trs", "lichide-bagaj-de-mana"],
    blocks: [
      {
        p: `La fiecare sosire începe o nouă perioadă de până la ${F.stayMonths} luni. O escapadă în Noua Zeelandă sau în Bali resetează deci, efectiv, termenul pentru fiecare ședere – atât timp cât viza dumneavoastră este încă valabilă.`,
      },
      { h2: "Rămâne totuși o viză de vizitator" },
      {
        p: "eVisitor se acordă cu condiția ca dumneavoastră să veniți în vizită. Cine petrece nouă luni din douăsprezece în Australia și părăsește țara doar pentru scurt timp nu se află în vizită – locuiește acolo cu o viză de vizitator. Ofițerii de frontieră analizează tiparul tuturor intrărilor din pașaport, nu doar intrarea actuală.",
      },
      { h2: "Ce vi se poate cere la reintrare" },
      {
        ul: [
          "Un bilet de continuare a călătoriei sau de întoarcere",
          "Mijloace suficiente pentru șederea dumneavoastră",
          "Dovezi că vă întoarceți acasă: loc de muncă, studii, contract de închiriere, familie",
          "Un motiv pentru care reveniți atât de curând",
        ],
      },
      { h2: "Dacă intrarea este refuzată" },
      {
        p: "O viză valabilă este o permisiune de călătorie, nu o garanție de intrare. Dacă un ofițer nu este convins că sunteți un vizitator autentic, viza poate fi anulată la frontieră, iar dumneavoastră veți fi trimis înapoi cu primul zbor disponibil. Acest episod vă va însoți apoi la toate cererile viitoare.",
      },
      { source: EVISITOR_SRC },
      {
        note: `eVisitor încetează în momentul în care expiră – la ${F.validMonths} luni de la acordare. Verificați data acordării înainte de a rezerva o nouă călătorie spre sfârșitul acestei perioade.`,
      },
    ],
  },
  {
    slug: "intrebari-la-frontiera",
    enSlug: "border-questions",
    added: ADDED,
    title: "Ce vi se cere la sosirea în Australia",
    description:
      "Imigrarea, vama și biosecuritatea sunt trei controale separate, cu întrebări diferite. Dacă le distingeți, treceți mult mai repede.",
    related: ["sosirea-in-australia", "smartgate-australia", "medicamente-in-bagaj"],
    blocks: [
      {
        p: "Pasagerii care sosesc nu trec printr-un singur control, ci prin trei. Acestea sunt efectuate de autorități diferite și fiecare urmărește altceva. Cine răspunde la întrebarea unui control cu răspunsul destinat altuia se întârzie singur.",
      },
      { h2: "1. Imigrarea – sunteți un vizitator autentic?" },
      {
        ul: [
          "Cât timp rămâneți și unde vă cazați",
          "Dacă aveți un bilet de continuare a călătoriei sau de întoarcere",
          "Cum vă finanțați călătoria",
          "Dacă intenționați să lucrați – cu această viză nu este permis",
        ],
      },
      { h2: "2. Vama – se datorează taxe?" },
      {
        p: `Bunurile peste limita scutită de taxe și numerarul de la pragul de declarare în sus trebuie declarate. Limita pentru bunuri generale este de ${F.customsGoodsAllowance} dacă aveți ${F.customsAgeMin} ani sau mai mult (${F.customsGoodsAllowanceMinor} dacă sunteți mai tânăr).`,
      },
      { h2: "3. Biosecuritatea – ce aveți în bagaj?" },
      {
        p: "La acest control se împotmolesc călătorii nepregătiți. Australia întreabă de alimente, produse vegetale și animale și de orice a intrat în contact cu pământul sau cu apa dulce. Declararea nu vă costă nimic; nedeclararea vă poate costa viza.",
      },
      { h2: "Incoming Passenger Card" },
      {
        p: "Informațiile pentru vamă și biosecuritate le completați pe Incoming Passenger Card, pe care o completați înainte de aterizare. Tratați-o cu seriozitate: cardul este o declarație cu valoare juridică. Dacă un ofițer găsește în bagaj un obiect nedeclarat, cardul servește drept dovadă că ați declarat că nu aveți nimic de acest fel.",
      },
      { source: DUTY_SRC },
      {
        note: "Dacă nu sunteți sigur că un obiect trebuie declarat, bifați „Da” și lăsați decizia în seama ofițerului. Cine declară un obiect care se dovedește permis nu riscă nicio sancțiune.",
      },
    ],
  },
  {
    slug: "biosecuritate-australia",
    enSlug: "biosecurity",
    added: ADDED,
    title: "Biosecuritatea în Australia: ce trebuie să declarați – și de ce viza este în joc",
    description: `Pentru bunurile de biosecuritate nedeclarate se poate aplica o amendă de până la ${F.biosecurityPenaltyUnits} unități de penalitate – iar titularii de viză riscă anularea vizei și o perioadă de interdicție.`,
    related: ["sosirea-in-australia", "medicamente-in-bagaj", "smartgate-australia"],
    blocks: [
      {
        p: "Australia este o insulă cu o agricultură pe care vrea să o protejeze. Regulile de biosecuritate sunt de aceea stricte și se aplică direct în aeroport, nu ulterior, într-un birou. Cine consideră declarația o simplă formalitate va fi prins.",
      },
      { h2: "Sancțiunea" },
      {
        p: `O notificare de amendă pentru bunuri nedeclarate poate ajunge până la ${F.biosecurityPenaltyUnits} unități de penalitate (penalty units). Valoarea în dolari a unei unități de penalitate este stabilită prin lege și crește periodic: pagina ministerului indică ${F.biosecurityFineDaff} pentru ${F.biosecurityPenaltyUnits} unități, în timp ce comunicatul ministrului privind ajustarea din 2023 indică ${F.biosecurityFineIndexed} pentru aceleași ${F.biosecurityPenaltyUnits} unități. Verificați suma actuală pe pagina oficială înainte de a vă baza pe ea.`,
      },
      { h2: "Pentru titularii de viză, amenda nu este partea cea mai gravă" },
      {
        p: `Călătorii care primesc o notificare de amendă pot fi semnalați în vederea anulării vizei. O viză anulată înseamnă îndepărtarea din Australia cu primul zbor disponibil și o perioadă de interdicție de ${F.visaCancelExclusionYears} ani înainte de a putea depune o nouă cerere.`,
      },
      { h2: "Ce este de fapt reținut" },
      {
        ul: [
          "Alimente de orice fel – inclusiv gustările primite în avion",
          "Carne, lactate, ouă, miere și orice le conține",
          "Fructe și legume proaspete, semințe, nuci",
          "Material vegetal – obiecte din lemn, împletituri, flori",
          "Încălțăminte de drumeție, corturi și echipament sportiv cu pământ sau resturi vegetale",
          "Orice a fost folosit în contact cu animale sau în apă dulce",
        ],
      },
      { h2: "Înainte de a face bagajul" },
      {
        ul: [
          "Curățați pământul de pe încălțăminte și echipament acasă, nu abia la coadă",
          "Consumați sau aruncați alimentele înainte de aterizare",
          "Declarați suvenirurile din lemn și împletituri – sunt considerate bunuri cu risc, nu curiozități",
        ],
      },
      { source: { label: "Department of Agriculture, Fisheries and Forestry — Infringement notices at the airport", url: "https://www.agriculture.gov.au/biosecurity-trade/policy/legislation/compliance/infringement-notice-scheme/infringement-notices-at-the-airport" } },
      {
        note: "Înainte de controlul de biosecuritate există recipiente pentru deșeuri. Folosirea lor nu costă nimic. Să fiți prins cu obiectul în bagaj după ce ați bifat „Nu”, în schimb, costă.",
      },
    ],
  },
  {
    slug: "limite-vamale",
    enSlug: "customs-allowances",
    added: ADDED,
    title: "Limitele scutite de taxe vamale în Australia: bunuri, alcool, tutun",
    description: `Adulții pot introduce fără taxe bunuri în valoare de ${F.customsGoodsAllowance}, ${ALCOHOL_L} litri de alcool și ${F.customsTobaccoGrams} g de tutun. Ce depășește aceste limite trebuie declarat.`,
    related: ["sosirea-in-australia", "bani-si-bacsis-australia", "rambursare-taxe-trs", "fumat-vape-alcool"],
    blocks: [
      {
        p: "Vama este un control separat, distinct de biosecuritate. Biosecuritatea întreabă dacă un obiect reprezintă un risc pentru Australia; vama întreabă dacă pentru el se datorează taxe vamale și impozite. Puteți trece de un control și să fiți opriți la celălalt.",
      },
      { h2: "Limitele scutite de taxe" },
      {
        ul: [
          `Bunuri generale: ${F.customsGoodsAllowance} dacă aveți ${F.customsAgeMin} ani sau mai mult, ${F.customsGoodsAllowanceMinor} dacă aveți sub ${F.customsAgeMin} ani`,
          `Alcool: ${ALCOHOL_L} litri, de la ${F.customsAgeMin} ani`,
          `Tutun: ${F.customsTobaccoGrams} de grame sub orice formă, plus un pachet început, de la ${F.customsAgeMin} ani`,
        ],
      },
      { h2: "Confuzii frecvente" },
      {
        ul: [
          "Produsele duty-free cumpărate pe drum se socotesc în limita scutită",
          "Cadourile se pun la socoteală – contează valoarea a ceea ce purtați cu dumneavoastră, nu cât ați plătit pentru dumneavoastră înșivă",
          "Familiile nu își pot cumula întotdeauna limitele așa cum presupun; verificați acest lucru înainte de a vă baza pe el",
        ],
      },
      { h2: "Dacă depășiți limita" },
      {
        p: "Declarați bunurile și prezentați dovezile de cumpărare, pentru ca taxele vamale și impozitele să poată fi calculate. Cine nu declară bunurile peste limita scutită riscă amenzi, urmărire penală sau anularea vizei. Declararea înseamnă doar să plătiți ceea ce datorați.",
      },
      { source: DUTY_SRC },
      {
        note: `Și pentru numerar există obligația de declarare la frontieră: numerarul și instrumentele de plată precum cecurile de călătorie în valoare totală de ${F.cashReportThreshold} sau mai mult trebuie declarate – modul în care se face acest lucru este explicat pe pagina despre bani și bacșiș.`,
      },
    ],
  },
  {
    slug: "munca-si-studii",
    enSlug: "working-and-studying",
    added: ADDED,
    title: "Ce nu este permis cu eVisitor: munca și studiile de peste trei luni",
    description: `eVisitor este o viză de vizitator. Munca pentru un angajator australian nu este permisă, iar studiile sunt limitate la ${F.studyMonths} luni.`,
    related: ["sosirea-in-australia", "asistenta-medicala-vizitatori"],
    blocks: [
      {
        p: `Pentru că eVisitor este gratuit și se acordă rapid, unii îl consideră o permisiune fără obligații de a face timp de ${F.stayMonths} luni tot ce își doresc. Nu este așa. Este o viză de vizitator cu condiții, iar aceste condiții se aplică.`,
      },
      { h2: "Munca" },
      {
        p: "Nu aveți voie să lucrați pentru un angajator australian. Activitățile din cadrul unei vizite de afaceri sunt altceva decât munca: participarea la întâlniri, negocieri sau la o conferință este de regulă în regulă; să fiți plătit de o companie australiană pentru o activitate nu este.",
      },
      { h2: "Munca la distanță pentru un angajator din afara Australiei" },
      {
        p: "Munca la distanță pentru angajatorul dumneavoastră actual din străinătate este o zonă gri, care depinde de situația concretă – și nu o întrebare pe care un site de comparații ar trebui să o decidă în locul dumneavoastră. Dacă de răspuns depinde călătoria, clarificați acest aspect cu Department of Home Affairs înainte de rezervare.",
      },
      { h2: "Studiile" },
      {
        p: `Studiile sunt limitate la ${F.studyMonths} luni. Un curs scurt este în regulă, un semestru întreg nu. Pentru studii mai lungi aveți nevoie de o viză de student, pe care o solicitați înainte de călătorie.`,
      },
      { h2: "De ce contează mai mult decât pare" },
      {
        p: `Încălcarea unei condiții a vizei poate duce la anularea vizei, la îndepărtarea din țară și la o perioadă de interdicție de până la ${F.visaCancelExclusionYears} ani. Adevăratul preț al unei greșeli nu este amenda – ci faptul că nu mai puteți reveni.`,
      },
      { source: EVISITOR_SRC },
    ],
  },
  {
    slug: "evisitor-respins",
    enSlug: "if-your-application-is-refused",
    added: ADDED,
    title: "Ce se întâmplă dacă cererea de eVisitor este respinsă?",
    description:
      "O respingere schimbă pașii următori. Ce trebuie să verificați, ce să evitați și de ce o nouă cerere depusă imediat este de obicei o greșeală.",
    related: ["evisitor-greseli-frecvente", "evisitor-sau-eta", "pasapoarte-eligibile"],
    blocks: [
      {
        p: `Majoritatea cererilor de eVisitor primesc o decizie în ${DECISION_RO}. Dacă cererea dumneavoastră este respinsă, înainte de orice altceva trebuie să înțelegeți de ce.`,
      },
      { h2: "Nu depuneți pur și simplu o nouă cerere" },
      {
        p: "Aceeași cerere depusă din nou primește de regulă același rezultat, iar o serie de cereri repetate nu vă ajută. Citiți decizia – ea indică motivul.",
      },
      { h2: "Motive frecvente" },
      {
        ul: [
          "Pașaportul nu figurează pe lista eVisitor – caz în care calea potrivită poate fi ETA sau o viză de vizitator. Pentru un pașaport românesc acest lucru nu se aplică; privește, de exemplu, însoțitorii de călătorie cu alt pașaport.",
          "Datele nu corespundeau exact cu pașaportul. Numele, numerele și datele trebuie introduse exact cum apar în pașaport.",
          "Un răspuns privind sănătatea sau antecedentele penale a necesitat o verificare în locul unei decizii automate.",
        ],
      },
      { h2: "Dacă ați rezervat deja zborurile" },
      {
        p: "Nu plecați presupunând că situația se poate lămuri în aeroport. Fără o viză valabilă nu veți fi lăsat la îmbarcare. Discutați cu compania aeriană despre o modificare a rezervării, în timp ce clarificați care este cererea potrivită.",
      },
      {
        note: `O respingere nu este același lucru cu o anulare. Dacă este anulată o viză pe care o dețineți deja, pentru cererile viitoare se poate aplica o perioadă de interdicție de până la ${F.visaCancelExclusionYears} ani.`,
      },
      { source: { label: "Department of Home Affairs — eVisitor (subclass 651)", url: F.officialUrl } },
    ],
  },
  {
    slug: "evisitor-pentru-copii",
    enSlug: "travelling-with-children",
    added: ADDED,
    title: "Au nevoie copiii de un eVisitor propriu?",
    description:
      "Fiecare persoană care călătorește are nevoie de o viză proprie, inclusiv bebelușii. Copiii nu sunt acoperiți de eVisitor-ul părinților; cererea se depune la fel.",
    related: ["sosirea-in-australia", "smartgate-australia", "asistenta-medicala-vizitatori"],
    blocks: [
      {
        p: "Da. Un eVisitor este legat de un pașaport, de aceea fiecare membru al familiei are nevoie de unul propriu – inclusiv un bebeluș care zboară în brațele unui părinte.",
      },
      { h2: "Cum depuneți cererea pentru un copil" },
      {
        p: "Cererea se depune pe numele copilului și cu pașaportul propriu al copilului. Un părinte sau tutore o poate completa în numele copilului. Și pentru copii viza este gratuită; nu există o taxă separată.",
      },
      { h2: "Verificați mai întâi pașaportul" },
      {
        p: `Pașapoartele pentru copii sunt eliberate adesea pe perioade mai scurte decât cele pentru adulți. Un pașaport care expiră în cele ${F.validMonths} luni de valabilitate ale vizei este o cauză frecventă a problemelor ulterioare, deoarece viza este legată de pașaportul pentru care a fost acordată.`,
      },
      { h2: "Dacă un copil călătorește cu un singur părinte sau cu alte persoane" },
      {
        p: "Australia poate întreba la frontieră de acordul persoanelor care exercită autoritatea părintească. O declarație de acord a părintelui care nu călătorește și o copie a eventualelor documente privind custodia nu sunt o condiție pentru viză, dar vă scutesc de o întârziere previzibilă.",
      },
      { source: { label: "Department of Home Affairs — eVisitor (subclass 651)", url: F.officialUrl } },
    ],
  },
  {
    slug: "pasaport-nou-dupa-aprobare",
    enSlug: "new-passport-after-approval",
    added: ADDED,
    title: "Pașaport nou după acordarea eVisitor – ce faceți acum?",
    description:
      "Viza este legată de pașaportul pentru care a fost acordată. Un pașaport nou nu o anulează, dar trebuie să informați autoritatea.",
    related: ["evisitor-greseli-frecvente", "evisitor-verificare-status", "evisitor-documente"],
    blocks: [
      {
        p: "Se întâmplă des: pașaportul este reînnoit, înlocuit după o pierdere sau eliberat din nou după o schimbare de nume – și se presupune că viza s-a pierdut. Nu s-a pierdut. Dar nici nu trece de la sine pe noul pașaport.",
      },
      { h2: "Ce se întâmplă de fapt" },
      {
        p: "eVisitor rămâne legat de numărul pașaportului pentru care a fost acordat. Companiile aeriene și sistemele de frontieră verifică pașaportul pe care îl prezentați. Dacă acesta este nou, legătura trebuie mai întâi actualizată.",
      },
      { h2: "Ce trebuie să faceți" },
      {
        ul: [
          "Conectați-vă la ImmiAccount și deschideți cererea dumneavoastră de eVisitor.",
          "Selectați „Update details”, apoi „Change of passport details”.",
          "Introduceți datele noului pașaport și motivul modificării, apoi trimiteți informațiile.",
          "Potrivit Department of Home Affairs, noul pașaport este asociat vizei existente în termen de 3 zile lucrătoare.",
        ],
      },
      {
        p: "Dacă modificarea nu se poate face în ImmiAccount – de exemplu pentru că nu puteți importa cererea în ImmiAccount sau pentru că data nașterii din pașaport s-a schimbat –, Home Affairs trimite la formularul web „New Passport Details”. Procesarea durează acolo până la 14 zile.",
      },
      {
        note: "Faceți acest lucru imediat ce aveți noul pașaport, nu abia în aeroport. Regula este valabilă pentru eVisitor. O ETA (subclass 601) nu poate fi transferată pe un pașaport nou – titularii unei ETA solicită o nouă ETA cu noul pașaport.",
      },
      { source: { label: "Department of Home Affairs — You have a new passport", url: "https://immi.homeaffairs.gov.au/change-in-situation/passport-details" } },
    ],
  },
  {
    slug: "pasapoarte-eligibile",
    enSlug: "eligible-passports",
    added: ADDED,
    checked: CHECKED,
    title: `Ce pașapoarte primesc eVisitor? Cele ${F.eligibleCountries} de țări – și cine folosește ETA`,
    description: `eVisitor este disponibil pentru cetățenii a ${F.eligibleCountries} de țări europene, printre care și România. Lista completă, pașapoartele britanice fără drept și comparația cu ETA.`,
    related: ["evisitor-sau-eta", "ce-este-evisitor", "tranzit-prin-australia", "evisitor-aplicatie"],
    blocks: [
      {
        p: `Dacă primiți un eVisitor (subclass 651) depinde de cetățenia dumneavoastră și de pașaportul pe care îl dețineți – nu de locul în care locuiți. Potrivit Department of Home Affairs, trebuie să fiți cetățean al uneia dintre cele ${F.eligibleCountries} de țări și să dețineți un pașaport valabil al acelei țări. România se află pe această listă.`,
      },
      { h2: `Cele ${F.eligibleCountries} de țări eVisitor` },
      {
        p: "Andorra, Austria, Belgia, Bulgaria, Cehia, Cipru, Croația, Danemarca, Elveția, Estonia, Finlanda, Franța, Germania, Grecia, Irlanda, Islanda, Italia, Letonia, Liechtenstein, Lituania, Luxemburg, Malta, Monaco, Norvegia, Polonia, Portugalia, Regatul Unit (doar British Citizen), Republica San Marino, România, Slovacia, Slovenia, Spania, Suedia, Țările de Jos, Ungaria și Vatican.",
      },
      { h2: "Pașapoarte care nu dau dreptul" },
      {
        ul: [
          "Pentru Regatul Unit, pe listă figurează doar pașapoartele British Citizen",
          "Pașapoartele British National (Overseas), British Dependent Territories Citizen, British Overseas Citizen, British Protected Person sau British Subject nu pot fi folosite",
          "Nu pot fi folosite un pașaport pentru persoane care nu sunt cetățeni, un document de identitate (certificate of identity) sau un alt document de călătorie, precum un titre de voyage",
          "Pentru Vatican, pașaportul trebuie să ateste că sunteți cetățean al Vaticanului (Sfântul Scaun)",
        ],
      },
      { h2: "Dacă pașaportul dumneavoastră nu este pe listă" },
      {
        p: `ETA (subclass 601) are o listă proprie, cu ${F.etaEligibleCountries} de pașapoarte. Printre acestea se numără Brunei, Hong Kong (Regiunea Administrativă Specială a Chinei), Japonia, Canada, Malaysia, Singapore, Coreea de Sud, Taiwan (cu excepția pașapoartelor de serviciu și diplomatice), SUA și Regatul Unit – British National (Overseas). ETA costă ${F.etaFee}, ca taxă de serviciu a aplicației. Titularii altor pașapoarte pot fi eligibili pentru o viză de vizitator (subclass 600). Pașapoartele Republicii Moldova nu figurează pe niciuna dintre cele două liste; titularii lor solicită viza de vizitator (subclass 600), care este cu plată – iar cine deține și un pașaport românesc îl folosește pe acesta pentru eVisitor.`,
      },
      { h2: "Pașapoarte aflate pe ambele liste – România nu este printre ele" },
      {
        p: `Potrivit comparației noastre între cele două liste oficiale, ${F.bothListsCountries} de pașapoarte se află pe ambele. Celelalte ${F.eligibleCountries - F.bothListsCountries} țări eVisitor nu figurează pe lista ETA: Bulgaria, Cehia, Cipru, Croația, Estonia, Letonia, Lituania, Polonia, România, Slovacia, Slovenia și Ungaria. Pașaportul românesc se află deci doar pe lista eVisitor – cu un pașaport românesc nu puteți solicita o ETA. Pentru pașapoartele de pe ambele liste, pagina ETA precizează că titularii de pașapoarte europene „pot” fi eligibili pentru eVisitor („may be eligible”) și că solicitarea acestuia nu costă nimic.`,
      },
      { h2: "Situații în care Home Affairs trimite la o altă viză" },
      {
        ul: [
          "O condamnare în orice țară: Home Affairs recomandă să solicitați în schimb o viză de vizitator (subclass 600) și atrage atenția că o intrare cu eVisitor în pofida unei condamnări poate duce la refuzul intrării",
          "O formare într-o unitate de îngrijire a copiilor, studii sau formare ca medic, medic dentist, asistent medical sau paramedic, ori o ședere în unități sanitare sau spitale: solicitați viza de vizitator (subclass 600) și efectuați examinările medicale",
          "Cetățenii australieni nu pot solicita nici eVisitor, nici ETA, chiar dacă dețin în plus un pașaport eligibil – nu au nevoie de viză pentru a intra în Australia",
          "Familiile: pentru fiecare membru al familiei este necesară o cerere separată, inclusiv pentru copiii înscriși în pașaportul unui părinte",
        ],
      },
      { source: EVISITOR_SRC },
      { source: ETA_SRC },
      {
        note: "Listele se pot schimba. Înainte de a depune cererea, verificați pagina oficială pentru pașaportul cu care călătoriți efectiv.",
      },
    ],
    faq: [
      {
        q: "Am un pașaport British National (Overseas). Primesc eVisitor?",
        a: "Nu. Pașapoartele BN(O) sunt excluse de la eVisitor. Pașaportul BN(O) figurează în schimb pe lista ETA (subclass 601).",
      },
      {
        q: "Locuiesc în România, dar am pașaportul unei țări care nu este pe listă. Sunt eligibil?",
        a: "Nu. eVisitor presupune cetățenia uneia dintre țările enumerate și un pașaport valabil al acelei țări. Locul de reședință nu schimbă acest lucru.",
      },
    ],
  },
  {
    slug: "evisitor-greseli-frecvente",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    title: "Cum evitați greșelile la eVisitor – cu indicațiile Department of Home Affairs",
    description:
      "Nume scrise greșit, formatul greșit al datei, cerere depusă din Australia, rezervare înainte de acordare: greșelile față de care avertizează Home Affairs.",
    related: ["evisitor-documente", "evisitor-respins", "evisitor-cerere-pas-cu-pas", "site-oficial-evisitor"],
    blocks: [
      {
        p: "eVisitor este gratuit și se acordă de obicei rapid – ceea ce vă poate tenta să completați cererea în grabă. Department of Home Affairs enumeră punctele pe care trebuie să le verificați. Fiecare dintre punctele de mai jos provine de pe pagina sa despre eVisitor.",
      },
      { h2: "Înainte de trimitere" },
      {
        ul: [
          "Numele este scris ca în pașaport, inclusiv celelalte prenume, și nu a fost modificat de corectorul automat al dispozitivului",
          "Pașaportul provine din una dintre țările eligibile pentru eVisitor",
          "Data nașterii este introdusă în formatul dd/mm/yy (zi/lună/an)",
          "Adresa de e-mail este introdusă corect",
        ],
      },
      {
        p: "Home Affairs avertizează: dacă o viză este acordată pe baza unor date greșite, pot apărea întârzieri sau vi se poate refuza intrarea în Australia.",
      },
      { h2: "Cerere depusă din locul greșit" },
      {
        p: "Trebuie să vă aflați în afara Australiei atunci când depuneți cererea și, de asemenea, atunci când se ia decizia.",
      },
      { h2: "Rezervare înainte de acordare" },
      {
        p: "Home Affairs recomandă să nu organizați o călătorie în Australia înainte ca autoritatea să vă comunice în scris că viza a fost acordată.",
      },
      { h2: "Așteptarea unui e-mail care nu sosește" },
      {
        p: "Dacă în 12 ore de la depunerea cererii nu primiți niciun e-mail, verificați stadiul cererii în ImmiAccount.",
      },
      { h2: "Omiterea unei condamnări" },
      {
        p: "Dacă ați fost condamnat în orice țară, Home Affairs recomandă să solicitați în schimb o viză de vizitator (subclass 600). Dacă solicitați totuși eVisitor, trebuie să declarați toate infracțiunile și să răspundeți sincer la fiecare întrebare.",
      },
      { h2: "Greșeli în timpul șederii" },
      {
        ul: [
          "Munca: eVisitor nu este o viză de muncă. Munca plătită pentru un angajator australian nu este permisă, iar cine lucrează sau intenționează să lucreze riscă anularea vizei",
          "Presupunerea că o croazieră dus-întors resetează durata șederii: potrivit Home Affairs, nu este cazul",
          "Șederi lungi sau frecvente: la următoarea sosire puteți fi întrebat despre scopul călătoriei, iar viza poate fi anulată dacă nu sunteți considerat un vizitator autentic",
          "Rămânerea după expirarea vizei fără o altă viză: în acest caz vă aflați ilegal în Australia (unlawful non-citizen) și puteți fi expulzat",
        ],
      },
      { h2: "Dacă însoțitorii de călătorie solicită ETA" },
      {
        p: "Pentru dumneavoastră, ca titular al unui pașaport românesc, se aplică eVisitor – România nu figurează pe lista ETA. Dacă un însoțitor de călătorie are un pașaport eligibil pentru ETA, trei puncte de pe pagina ETA sunt importante: datele din ETA trebuie să corespundă exact cu pașaportul, iar Home Affairs nu le mai poate modifica după acordare; un pașaport nou încheie valabilitatea ETA și necesită o nouă cerere; iar după o redirecționare (referral), noile cereri de ETA din aplicație duc la același rezultat.",
      },
      { source: EVISITOR_SRC },
      { source: ETA_SRC },
      {
        note: "Dacă după depunerea cererii se schimbă numărul de telefon, adresa de e-mail, adresa de domiciliu sau pașaportul, pagina eVisitor vă roagă să informați autoritatea. Urmați pașii indicați pe acea pagină.",
      },
    ],
  },
  {
    slug: "tranzit-prin-australia",
    enSlug: "transit",
    added: ADDED,
    checked: CHECKED,
    title: `Tranzitul prin Australia: regula de ${F.twovHours} ore și viza de tranzit`,
    description: `Și în tranzit aveți nevoie de o viză sau de o autorizație. Când este suficient eVisitor, regula de ${F.twovHours} ore fără viză și viza de tranzit de ${F.transitVisaHours} de ore.`,
    related: ["pasapoarte-eligibile", "lichide-bagaj-de-mana", "aeroporturi-australia", "evisitor-sau-eta"],
    blocks: [
      {
        p: "Department of Home Affairs precizează că toți cei care nu sunt cetățeni australieni au nevoie de o viză sau de o autorizație pentru a intra în Australia – inclusiv pentru șederi scurte și în tranzit, fără a părăsi aeroportul. Această autorizație poate fi obținută pe trei căi.",
      },
      { h2: "1. Aveți deja un eVisitor (sau sunteți eligibil pentru el)" },
      {
        p: "Home Affairs enumeră eVisitor, ETA, viza de vizitator și APEC Business Travel Card printre vizele care permit tranzitul prin Australia; ele permit și o ședere mai lungă. Dacă itinerarul dumneavoastră include o escală în Australia, un eVisitor o acoperă.",
      },
      { h2: "2. Tranzit fără viză (TWOV)" },
      {
        p: "Puteți face escala fără viză doar dacă sunt îndeplinite toate condițiile următoare:",
      },
      {
        ul: [
          "Sosiți în Australia cu avionul",
          `Aveți un bilet confirmat pentru a părăsi Australia cu avionul spre o țară terță în termen de ${F.twovHours} ore de la sosire`,
          "Dețineți un document de călătorie valabil pentru intrarea în țara de destinație",
          "Nu trebuie, din niciun motiv, să treceți prin controlul pașapoartelor sau să părăsiți zona de tranzit înainte de zborul de legătură",
          "Dețineți pașaportul unei țări care figurează pe lista TWOV",
        ],
      },
      {
        p: "Potrivit comparației noastre între cele două liste oficiale, fiecare țară de pe lista eVisitor figurează și pe lista TWOV, care cuprinde în plus și alte țări. Home Affairs precizează că aceste informații nu se aplică apatrizilor și refugiaților.",
      },
      { h2: "Dacă trebuie să treceți prin controlul pașapoartelor" },
      {
        p: "Ca motive frecvente pentru care trebuie să treceți prin controlul pașapoartelor, Home Affairs menționează ridicarea și reînregistrarea bagajelor, precum și un zbor de legătură de la alt terminal – iar pentru aceasta aveți nevoie de o viză. Dacă nu sunteți sigur că îndepliniți condițiile pentru TWOV, Home Affairs recomandă să solicitați preventiv o viză.",
      },
      { h2: "3. Viza de tranzit (subclass 771)" },
      {
        ul: [
          `Pentru un tranzit prin Australia de cel mult ${F.transitVisaHours} de ore`,
          "Gratuită",
          "Pentru fiecare persoană care călătorește este necesară o cerere separată, inclusiv pentru bebelușii înscriși în pașaportul unui părinte",
          "Trebuie să vă aflați în afara Australiei la depunerea cererii și la luarea deciziei",
        ],
      },
      {
        note: "Home Affairs avertizează: dacă dețineți deja o viză pentru Australia, acordarea unei vize de tranzit va încheia probabil cealaltă viză. Un eVisitor permite deja tranzitul.",
      },
      { source: { label: "Department of Home Affairs — Transit visa (subclass 771)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/transit-771" } },
      { source: { label: "Department of Home Affairs — Travellers eligible to transit without a visa", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/transit-771/travellers-eligible-to-transit-without-visa" } },
      { source: { label: "Department of Home Affairs — Transit facilities at Australian airports", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/transit-771/transit-facilities-at-australian-airports" } },
    ],
    faq: [
      {
        q: "Escala mea la Sydney între două zboruri durează 10 ore. Pot face tranzitul fără viză?",
        a: `Nu prin TWOV, deoarece pentru aceasta aveți nevoie de un zbor de legătură confirmat în termen de ${F.twovHours} ore de la sosire. Aveți nevoie de o viză – cu un pașaport românesc, eVisitor – sau de o viză de tranzit (subclass 771).`,
      },
      {
        q: "Are fiecare aeroport o zonă de tranzit?",
        a: "Home Affairs publică o pagină despre facilitățile de tranzit din aeroporturile australiene. Consultați-o și întrebați compania aeriană despre aeroportul pe care îl folosiți.",
      },
    ],
  },
  {
    slug: "evisitor-aplicatie",
    enSlug: "australian-eta-app",
    added: ADDED,
    checked: CHECKED,
    title: "Există o aplicație eVisitor? Nu – Australian ETA App este doar pentru ETA",
    description: `eVisitor se solicită online, în ImmiAccount. Australian ETA App servește doar pentru ETA (subclass 601) și implică o taxă de serviciu de ${F.etaFee}. Pașaportul românesc nu este pe lista ETA.`,
    related: ["evisitor-sau-eta", "evisitor-cerere-pas-cu-pas", "site-oficial-evisitor", "pasapoarte-eligibile"],
    blocks: [
      {
        p: "Pentru eVisitor nu există o aplicație. Ghidul eVisitor al Home Affairs arată că cererea se depune online prin ImmiAccount și tot acolo se verifică stadiul ei. Aplicația guvernamentală pe care o găsiți în magazinele de aplicații – Australian ETA App – este destinată altei vize: Electronic Travel Authority (subclass 601).",
      },
      { h2: "Cine trebuie să folosească Australian ETA App" },
      {
        p: `Potrivit Home Affairs, titularii unui pașaport eligibil pentru ETA trebuie să solicite ETA prin Australian ETA App. Pentru ETA nu se percepe o taxă de solicitare a vizei, dar pentru utilizarea aplicației se percepe o taxă de serviciu nerambursabilă de ${F.etaFee}. Cei care nu pot folosi aplicația pot solicita, potrivit Home Affairs, o altă viză potrivită prin ImmiAccount; titularii de pașapoarte europene pot fi eligibili pentru eVisitor, pentru care nu se percepe taxă de solicitare.`,
      },
      { h2: "Despre aplicație" },
      {
        ul: [
          "Editor: Department of Home Affairs (indicat ca furnizor în App Store)",
          "Descărcarea din Apple App Store și din Google Play este gratuită; App Store indică iOS 17.6 sau o versiune mai nouă",
          "Aveți nevoie de un smartphone cu cameră, cu NFC și serviciile de localizare activate, de o adresă de e-mail valabilă și de un mijloc de plată pentru taxa de serviciu",
        ],
      },
      { h2: "Ce faceți în aplicație" },
      {
        ul: [
          "Scanați pașaportul pentru a completa automat numele, data nașterii, numărul pașaportului și alte date",
          "Faceți o fotografie live cu același smartphone; aceasta se declanșează automat când ovalul de pe ecran devine verde",
          "Răspundeți la întrebări, plătiți taxa de serviciu și trimiteți cererea",
          "Familiile care solicită de pe același dispozitiv pot trimite și plăti împreună",
          "Cineva vă poate ajuta la completarea cererii, dar trebuie să fie prezent personal lângă dumneavoastră",
          "Funcția „Visa check” din aplicație arată stadiul cererii",
        ],
      },
      { source: ETA_SRC },
      { source: EVISITOR_SRC },
      { source: { label: "Department of Home Affairs — ETA and AIA video guides", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/eta-and-aia-video-guides" } },
      { source: { label: "App Store — AustralianETA", url: "https://apps.apple.com/au/app/australianeta/id1527982364" } },
      { source: { label: "Google Play — AustralianETA", url: "https://play.google.com/store/apps/details?id=au.gov.homeaffairs.eta" } },
      {
        note: `Pașaportul românesc se află pe lista eVisitor, nu pe lista ETA – prin urmare nu aveți nevoie de aplicație, iar aceasta nu poate fi folosită pentru o cerere cu pașaport românesc. Depuneți cererea în ImmiAccount – acolo eVisitor costă ${F.fee}.`,
      },
    ],
  },
  {
    slug: "site-oficial-evisitor",
    enSlug: "official-site",
    added: ADDED,
    checked: CHECKED,
    title: "Site-ul oficial pentru eVisitor este ImmiAccount: cum îl recunoașteți și cum evitați fraudele",
    description:
      "Home Affairs numește ImmiAccount singurul site oficial pentru cererile de viză australiană. Adresele oficiale și avertismentele autorității privind fraudele.",
    related: ["evisitor-cerere-pas-cu-pas", "evisitor-cost", "evisitor-verificare-status", "evisitor-greseli-frecvente"],
    blocks: [
      {
        p: "Department of Home Affairs descrie ImmiAccount drept portalul său de imigrare și „the only official website to use when applying for an Australian visa” – singurul site oficial de folosit pentru solicitarea unei vize australiene. Formularul de cerere pentru eVisitor se află în ImmiAccount.",
      },
      { h2: "Adresele oficiale" },
      {
        ul: [
          "Informații despre eVisitor: immi.homeaffairs.gov.au",
          "Conectarea la ImmiAccount și cererile: online.immi.gov.au",
          "Australian ETA App (doar pentru ETA): publicată de Department of Home Affairs",
        ],
      },
      { h2: "Cât costă calea oficială" },
      {
        p: "Home Affairs scrie: „The eVisitor is free.” Pe site-ul oficial nu se percepe nicio taxă de solicitare.",
      },
      { h2: "Avertismentele Home Affairs privind fraudele" },
      {
        ul: [
          "Un e-mail care pretinde că vine de la Department of Home Affairs, dar a cărui adresă nu se termină în .gov.au, este o fraudă",
          "Dacă cineva vă cere o taxă suplimentară pentru eliberarea vizei (numită uneori „CIS charge”), întrerupeți contactul – guvernul australian nu percepe taxe suplimentare pentru eliberarea vizelor",
          "Cine nu vă lasă să vedeți cererea în ImmiAccount vă ascunde ceva",
          "O scrisoare de acordare a unei vize pe care nu o găsiți în VEVO (Visa Entitlement Verification Online) este probabil falsă",
          "Angajații Home Affairs își spun întotdeauna numele la telefon și nu cer niciodată date de card sau parole",
          "Adresați-vă doar instituțiilor oficiale ale guvernului australian: site-ul Home Affairs, Australian Biometric Collection Centres sau ambasada, înalta comisie ori consulatul Australiei din țara dumneavoastră",
        ],
      },
      { h2: "Dacă altcineva depune cererea pentru dumneavoastră" },
      {
        p: "Un ImmiAccount poate fi creat de solicitantul însuși, de un membru al familiei în numele său sau de un prieten care ajută la cerere. Home Affairs subliniază că în Australia este interzis să acorzi asistență în chestiuni de imigrare contra cost dacă nu ești migration agent înregistrat sau avocat autorizat în Australia – și că rămâneți personal responsabil pentru verificarea condițiilor vizei, chiar dacă altcineva depune cererea.",
      },
      { source: { label: "Department of Home Affairs — How to avoid being scammed", url: "https://immi.homeaffairs.gov.au/help-support/visa-scams/what-you-need-to-know" } },
      { source: { label: "Department of Home Affairs — Visa scams", url: "https://immi.homeaffairs.gov.au/help-support/visa-scams" } },
      { source: { label: "Department of Home Affairs — Applying online in ImmiAccount", url: "https://immi.homeaffairs.gov.au/help-support/applying-online-or-on-paper/online" } },
      { source: { label: "Department of Home Affairs — Who can help with your application", url: "https://immi.homeaffairs.gov.au/help-support/who-can-help-with-your-application/overview" } },
      { source: EVISITOR_SRC },
      {
        note: "Acest site este un ghid independent și nu un site guvernamental. Nu primim nici cereri, nici plăți.",
      },
    ],
  },
  {
    slug: "autorizatii-de-calatorie-comparate",
    enSlug: "travel-authorisations-compared",
    added: ADDED,
    title: "De ce autorizație de călătorie aveți nevoie? NZeTA, eVisitor, K-ETA, ESTA și altele comparate",
    description:
      "Nume asemănătoare, reguli complet diferite. Ce sistem se aplică pentru ce destinație, cât costă și ce greșeli apar din confuzii.",
    related: ["evisitor-sau-eta", "pasapoarte-eligibile", "evisitor-cost"],
    blocks: [
      {
        p: "Privite din afară, autorizațiile electronice de călătorie par interschimbabile. Nu sunt. Fiecare țară are propriul sistem, cu propria listă de eligibilitate, propriul preț și propria înțelegere a ceea ce este de fapt documentul – unele sunt vize, altele în mod explicit nu.",
      },
      {
        p: "Această pagină arată ce este fiecare. Pentru Australia și un pașaport românesc, este eVisitor – și este gratuit.",
      },
      {
        note: "O regulă este valabilă peste tot: cererea se depune pe site-ul guvernului respectiv, iar nicio agenție nu poate grăbi o decizie. Site-urile care cer de câteva ori taxa oficială completează pentru dumneavoastră același formular.",
      },
      { h2: "Australia – eVisitor sau ETA" },
      {
        p: `eVisitor (subclass 651) este o viză și este gratuit. Călătorii al căror pașaport nu figurează pe lista eVisitor folosesc în schimb ETA (subclass 601), care costă ${F.etaFee} și se solicită în aplicația oficială. Ambele permit șederi de până la ${F.stayMonths} luni și sunt valabile ${F.validMonths} luni. România figurează doar pe lista eVisitor – cu un pașaport românesc, ETA nu este o opțiune. Pașapoartele Republicii Moldova nu figurează pe niciuna dintre liste; pentru ele, calea este viza de vizitator (subclass 600), care este cu plată.`,
      },
      { h2: "Noua Zeelandă – NZeTA" },
      {
        p: "O autorizație de călătorie obținută înainte de plecare pentru pașapoartele din țările scutite de viză, nu o viză. Costul are două componente: o taxă de solicitare și o contribuție separată pentru protecția mediului și turism – de aceea totalurile indicate diferă de la o sursă la alta.",
      },
      { h2: "Coreea de Sud – K-ETA" },
      {
        p: "Multe cetățenii sunt în prezent scutite temporar de K-ETA. Prima întrebare este așadar dacă aveți nevoie de ea – și abia apoi cum o solicitați.",
      },
      { h2: "Regatul Unit – ETA" },
      {
        p: "Se aplică vizitelor de până la 6 luni în Regatul Unit, în Jersey, Guernsey și pe Insula Man. GOV.UK indică un cost de £20. Cererea se depune prin serviciul oficial.",
      },
      { source: { label: "GOV.UK — Apply for an electronic travel authorisation (ETA)", url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta" } },
      { h2: "SUA – ESTA, și Canada – eTA" },
      {
        p: "Ambele țări au sisteme comparabile pentru călătorii scutiți de viză. Nu indicăm aici taxele lor, deoarece la redactarea acestei pagini nu am putut confirma sumele actuale în sursele oficiale – iar un preț depășit este mai rău decât niciunul. Verificați direct site-urile oficiale, și doar pe acestea.",
      },
      {
        ul: [
          "SUA: esta.cbp.dhs.gov",
          "Canada: canada.ca (Immigration, Refugees and Citizenship Canada)",
        ],
      },
      { h2: "Greșelile care costă cu adevărat bani" },
      {
        ul: [
          "Presupunerea că o autorizație acoperă o călătorie prin mai multe țări. Fiecare destinație trebuie analizată separat, inclusiv o escală la care părăsiți aeroportul.",
          "Presupunerea că este vorba de o viză. Unele sunt, altele nu – iar diferența determină ce aveți voie să faceți la destinație.",
          "Presupunerea că prețul afișat este prețul final. Mai multe sisteme percep o contribuție suplimentară sau cer o sumă diferită în funcție de modul de solicitare.",
          "O cerere depusă printr-un intermediar plătit, în ideea că merge mai repede. Este același formular și aceeași decizie.",
        ],
      },
      { h2: "Verificați propriul pașaport, nu un rezumat" },
      {
        p: "Listele de eligibilitate se schimbă, iar cine deține două pașapoarte primește adesea două răspunsuri diferite. Fiecare dintre sistemele menționate oferă o verificare oficială. Folosiți-o pentru pașaportul cu care călătoriți efectiv.",
      },
    ],
  },
];
