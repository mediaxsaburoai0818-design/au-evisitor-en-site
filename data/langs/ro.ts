import { FACTS as F, type LangContent } from "./_schema";
const DECISION = "de la câteva minute la câteva zile"; // = F.decisionTypical（表示用・ルーマニア語）

/**
 * ルーマニア語（/ro/）。読者＝ルーマニアのパスポート保持者。
 *
 * ⚠️ 数値は F（data/facts.ts）から入れる。文中に直接書かない。
 * ⚠️ ルーマニアはeVisitorの対象36か国に含まれる（2026-12-19 immi.homeaffairs.gov.au の evisitor-651 で確認）
 *    ＝「あなたは対象です・無料です」と言い切れる。ドイツ語版（de.ts）と同じく、
 *    「対象であることを前提に、無料であることと申請の流れ」を主役にしている。
 * ⚠️ ルーマニアはETA（subclass 601）の対象国ではない。
 *    「ルーマニア人はETAも選べる」とは書かない（比較表・比較記事とも）。
 * ⚠️ モルドバ共和国のパスポートのみの読者は eVisitor・ETA どちらの対象でもない
 *    → Visitor visa（subclass 600・有料・金額は書かない）。比較表の1行＋whatIs＋FAQページの二重国籍項目で短く触れる。
 *    ルーマニアのパスポートも持つモルドバ人は、ルーマニアのパスポートで eVisitor を申請し、そのパスポートで渡航する。
 * ⚠️ 敬称は「dumneavoastră」（丁寧形）で統一。役所の手続きの説明なので砕けた口調にしない。
 */
export const ro: LangContent = {
  code: "ro",
  htmlLang: "ro",
  label: "Română",
  audience: "România",
  meta: {
    title: `eVisitor (subclass 651) pentru români: gratuit în Australia`,
    description: `Cetățenii români au nevoie pentru Australia de viza eVisitor (subclass 651): gratuită, valabilă ${F.validMonths} luni, până la ${F.stayMonths} luni de ședere la fiecare intrare. Solicitați-o doar pe site-ul oficial.`,
  },
  header: {
    site: "Ghid eVisitor",
    tagline: "Australia · viza eVisitor (subclass 651)",
    official: "Site oficial",
  },
  hero: {
    eyebrow: "Australia · eVisitor · subclass 651",
    h1Before: "Pentru români, viza eVisitor este ",
    h1Highlight: "gratuită",
    h1After: "",
    lead: `România face parte din cele ${F.eligibleCountries} de țări ai căror cetățeni pot primi viza australiană eVisitor. Autoritățile nu percep nicio taxă pentru ea: ${F.fee}. Viza este valabilă ${F.validMonths} luni și permite șederi de până la ${F.stayMonths} luni la fiecare intrare.`,
    ctaPrimary: "Solicitați pe site-ul oficial",
    ctaSecondary: "Cât costă de fapt?",
    disclaimer: "Ghid independent · fără legătură cu guvernul australian · actualizat la",
    imageAlt: "Coastă australiană însorită, cu apă turcoaz și plajă cu nisip auriu",
  },
  stats: [
    { v: F.fee, l: "Taxă", s: "Nicio taxă de solicitare" },
    { v: `${F.validMonths} luni`, l: "Valabilitate", s: "Număr nelimitat de intrări" },
    { v: `${F.stayMonths} luni`, l: "Ședere la fiecare intrare", s: "Turism sau vizită de afaceri" },
    { v: F.eligibleCountries.toString(), l: "Țări eligibile", s: "Inclusiv România" },
  ],
  whatIs: {
    h2: "Ce este viza eVisitor?",
    p1: "eVisitor (subclass 651) este o viză de vizitator australiană completă, eliberată în format electronic. Este legată de pașaportul dumneavoastră – nu există autocolant și nici ștampilă. Permite călătorii turistice și vizite de afaceri.",
    p2: `Viza este valabilă ${F.validMonths} luni de la acordare, permite un număr nelimitat de intrări, iar fiecare ședere poate dura până la ${F.stayMonths} luni. La depunerea cererii și la acordarea vizei trebuie să vă aflați în afara Australiei. Republica Moldova nu se află printre țările eligibile: cu un pașaport moldovenesc este necesară viza de vizitator (subclass 600), care se plătește.`,
  },
  features: [
    {
      h: "O viză, nu o autorizație de călătorie",
      p: "Spre deosebire, de exemplu, de NZeTA din Noua Zeelandă, eVisitor este o viză propriu-zisă. Se eliberează electronic și este verificată automat la check-in.",
    },
    {
      h: "România este eligibilă",
      p: `Toate statele UE, precum și Regatul Unit (doar pașapoartele British Citizen), Islanda, Norvegia și Elveția se numără printre cele ${F.eligibleCountries} de țări eligibile. Cine nu deține un astfel de pașaport are nevoie de o altă viză.`,
    },
    {
      h: "Gratuit – doar pe site-ul oficial",
      p: `Autoritățile nu percep nicio taxă. Dacă pe internet vedeți un preț pentru eVisitor, acesta este plata pentru completarea formularului, nu pentru viză. Pentru comparație: ETA pentru alte pașapoarte costă ${F.etaFee}.`,
    },
  ],
  eligibility: {
    h2: "Ce viză corespunde fiecărui pașaport?",
    lead: "„Gratuit” este valabil doar pentru eVisitor, iar eVisitor este destinat doar pașapoartelor europene. Tocmai aici apar cele mai multe confuzii.",
    th: ["Pașaportul dumneavoastră", "Viza", "Cost", "Modul de solicitare"],
    rows: [
      [
        `UE, Regatul Unit (doar British Citizen), Islanda, Norvegia, Elveția și alte țări europene (${F.eligibleCountries} în total) – inclusiv România`,
        "eVisitor (subclass 651)",
        F.fee,
        "Site-ul Department of Home Affairs (ImmiAccount)",
      ],
      [
        "Japonia, SUA, Canada, Singapore, Malaysia, Coreea de Sud și altele",
        "ETA (subclass 601)",
        F.etaFee,
        "Doar prin aplicația oficială",
      ],
      [
        "Republica Moldova (doar pașaport moldovenesc)",
        "Viză de vizitator (subclass 600)",
        "contra cost",
        "Site-ul Department of Home Affairs",
      ],
      ["Neeligibil pentru niciuna dintre cele două", "Viză de vizitator (subclass 600)", "contra cost", "Site-ul Department of Home Affairs"],
    ],
    note: `ETA nu se poate solicita prin site, ci doar prin aplicația oficială, care citește cipul din pașaport. La eVisitor este invers: nu există aplicație, doar site-ul. Verificat la 17 august 2026.`,
  },
  steps: {
    h2: "Cum solicitați viza eVisitor",
    items: [
      {
        h: "Verificați pașaportul",
        p: "Pașaportul românesc trebuie să fie valabil la depunerea cererii și ar trebui să acopere călătoria planificată. Viza se leagă exact de acest pașaport.",
      },
      {
        h: "Depuneți cererea din afara Australiei",
        p: "Cererea se depune pe site-ul Department of Home Affairs, cu un cont ImmiAccount. La depunerea cererii și la acordarea vizei trebuie să vă aflați în afara Australiei.",
      },
      {
        h: "Declarați starea de sănătate și antecedentele penale",
        p: "Declarați starea de sănătate și eventualele antecedente penale. Cererile simple sunt soluționate automat; răspunsurile care trebuie verificate sunt cea mai frecventă cauză a întârzierilor.",
      },
      {
        h: "Așteptați e-mailul de confirmare",
        p: `Multe cereri sunt soluționate ${DECISION}, dar acest lucru nu este garantat. Solicitați viza înainte de a face rezervări nerambursabile și păstrați confirmarea împreună cu documentele de călătorie.`,
      },
    ],
    cta: "Începeți pe site-ul oficial eVisitor",
  },
  rules: {
    h2: "Ce este permis – și ce nu",
    allowedH: "Permis",
    allowed: [
      "Vacanță, vizite la familie și prieteni",
      "Vizite de afaceri: întâlniri, negocieri, conferințe",
      `Studii sau cursuri de formare de până la ${F.studyMonths} luni`,
      "Număr nelimitat de ieșiri și reintrări în perioada de valabilitate",
    ],
    deniedH: "Nepermis",
    denied: [
      "Muncă pentru un angajator australian",
      `Șederi de peste ${F.stayMonths} luni la o singură intrare`,
      "Depunerea cererii în timp ce vă aflați în Australia",
      "Vânzarea de bunuri sau servicii către public",
    ],
  },
  border: {
    h2: "La intrarea în țară",
    p: "Luați cu dumneavoastră același pașaport cu care ați depus cererea – viza este legată electronic de acesta, nu trebuie tipărit nimic. În aeroporturile mari, călătorii eligibili pot folosi porțile automate SmartGate. Decizia privind intrarea în țară o ia pe loc Australian Border Force. Australia aplică strict regulile de biosecuritate pentru alimente și produse vegetale sau animale: în caz de îndoială, declarați totul.",
  },
  faq: {
    h2: "Întrebări frecvente",
    items: [
      {
        q: "Este viza eVisitor cu adevărat gratuită?",
        a: `Da. Department of Home Affairs nu percepe pentru eVisitor (subclass 651) nici taxă de viză, nici taxă de serviciu. Site-urile comerciale care afișează un preț taxează completarea formularului – acest lucru nu este necesar.`,
      },
      {
        q: "Cât timp pot rămâne în Australia?",
        a: `Până la ${F.stayMonths} luni la fiecare intrare. Viza în sine este valabilă ${F.validMonths} luni de la acordare și permite în acest interval un număr nelimitat de intrări – puteți așadar intra de mai multe ori, cu condiția ca fiecare ședere să respecte limita de ${F.stayMonths} luni.`,
      },
      {
        q: "Pot lucra cu viza eVisitor?",
        a: `Nu. Angajarea la un angajator australian nu este permisă. Vizitele de afaceri, precum întâlnirile, negocierile și conferințele, sunt permise, iar studiile sau cursurile de formare sunt permise până la ${F.studyMonths} luni. Munca plătită este exclusă.`,
      },
      {
        q: "Pot depune cererea dacă mă aflu deja în Australia?",
        a: "Nu. Trebuie să vă aflați în afara Australiei atât la depunerea cererii, cât și la acordarea vizei. Dacă sunteți deja în țară și doriți să rămâneți mai mult, aveți nevoie de o altă viză.",
      },
      {
        q: "Garantează viza eVisitor intrarea în țară?",
        a: "Nu. Vă permite să călătoriți în Australia. Decizia privind intrarea propriu-zisă o ia Australian Border Force la sosire.",
      },
      {
        q: "Copiii au nevoie de o viză eVisitor proprie?",
        a: "Da. Fiecare persoană care călătorește, inclusiv sugarii, are nevoie de propria viză și de propriul pașaport eligibil.",
      },
      {
        q: "Ce se întâmplă dacă călătoresc cu un al doilea pașaport?",
        a: "Viza este legată de pașaportul cu care ați depus cererea. Dacă vă deplasați cu alt pașaport, trebuie să depuneți o nouă cerere. Prin urmare, aveți întotdeauna asupra dumneavoastră același pașaport pe care l-ați indicat în cerere.",
      },
    ],
  },
  cta: {
    h2: "Solicitați viza eVisitor",
    p: "Cererea este gratuită și se depune pe site-ul Department of Home Affairs. Suntem un ghid independent și nu putem depune cereri în numele dumneavoastră.",
    button: "Către site-ul oficial eVisitor",
  },
  footer: {
    disclaimer:
      "Acesta este un ghid independent. Nu are nicio legătură cu guvernul australian sau cu Department of Home Affairs, iar noi nu depunem cereri. Viza eVisitor este gratuită – solicitați-o întotdeauna pe site-ul oficial.",
  },
  ui: {
    updated: "Actualizat la",
    backToTop: "Sus",
    languages: "Limbă",
    articles: "Alte subiecte",
    readMore: "Citiți mai mult",
    updatedLabel: "17 august 2026",
  },
  pages: [
    {
      slug: "ce-este-evisitor",
      title: "Ce este viza eVisitor (subclass 651)?",
      description:
        "eVisitor este o viză propriu-zisă, nu o autorizație de călătorie. Cine o primește, ce permite și care sunt limitele ei.",
      added: "2026-12-19",
      blocks: [
        { h2: "O viză, nu un echivalent al ESTA" },
        {
          p: "eVisitor (subclass 651) este o viză de vizitator australiană completă, eliberată electronic și legată de pașaportul dumneavoastră. Nu există nici autocolant, nici ștampilă. Comparația cu ESTA din SUA sau cu NZeTA din Noua Zeelandă este înșelătoare: acelea sunt autorizații de călătorie, eVisitor este o viză.",
        },
        {
          p: `România face parte din cele ${F.eligibleCountries} de țări pentru care este prevăzută această viză. Titularul unui astfel de pașaport solicită eVisitor – și plătește pentru ea ${F.fee}.`,
        },
        { h2: "Ce este permis" },
        {
          ul: [
            "Turism, vizite la familie și prieteni",
            "Vizite de afaceri: negocieri, târguri, conferințe",
            `Studii sau formare de până la ${F.studyMonths} luni`,
            "Număr nelimitat de intrări în perioada de valabilitate",
          ],
        },
        { h2: "Ce nu este permis" },
        {
          ul: [
            "Muncă pentru un angajator australian",
            "Vânzarea de bunuri sau servicii către public",
            "Tratamentul medical ca scop al călătoriei",
            `Șederi de peste ${F.stayMonths} luni la fiecare intrare`,
          ],
        },
        {
          note: "Cine dorește să lucreze are nevoie de o altă viză. Viza eVisitor nu poate fi transformată ulterior în acest scop.",
        },
        { h2: "Condiție: vă aflați în afara Australiei" },
        {
          p: "Atât la depunerea cererii, cât și la acordarea vizei trebuie să vă aflați în afara Australiei. Din Australia, viza eVisitor nu poate fi nici solicitată, nici prelungită.",
        },
      ],
    },
    {
      slug: "evisitor-cost",
      title: "Cât costă de fapt viza eVisitor?",
      description:
        "Autoritățile nu percep nicio taxă. De ce apar totuși prețuri peste tot și cum recunoașteți site-ul oficial.",
      added: "2026-12-19",
      blocks: [
        { h2: "Răspunsul: nimic" },
        {
          p: `Pentru eVisitor, Department of Home Affairs nu percepe nicio taxă: ${F.fee}. Nu există nici taxă de serviciu, nici taxă de procesare. Pentru cerere nu aveți nevoie de card bancar.`,
        },
        { h2: "Atunci de ce apar prețuri peste tot?" },
        {
          p: "Suma pe care o vedeți pe internet pentru eVisitor este onorariul unui intermediar pentru completarea formularului. Viza nu este acordată mai repede și nici cu mai mare siguranță din acest motiv. Astfel de site-uri nu sunt interzise, dar plătiți pentru ceva ce puteți face singuri în câteva minute.",
        },
        { h2: "Risc de confuzie: ETA se plătește" },
        {
          p: `Cine nu deține niciunul dintre cele ${F.eligibleCountries} de pașapoarte eligibile are nevoie, în locul vizei eVisitor, de ETA (subclass 601) sau de o altă viză. ETA costă ${F.etaFee} și se solicită exclusiv printr-o aplicație. Prețurile de pe internet se referă adesea la ETA – nu la viza pentru pașaportul românesc.`,
        },
        {
          note: "Pe scurt: pașaport românesc → eVisitor → gratuit. Cine indică un preț se referă fie la un serviciu de intermediere, fie la o altă viză.",
        },
        { h2: "Cum recunoașteți site-ul oficial" },
        {
          ul: [
            "Adresa se termină în immi.homeaffairs.gov.au",
            "Nu se cere nicio plată",
            "Nu există reclame și nici procesare urgentă contra cost",
          ],
        },
      ],
    },
    {
      slug: "evisitor-documente",
      title: "Ce documente sunt necesare pentru cerere?",
      description:
        "Pentru eVisitor nu aveți nevoie nici de fotografie, nici de date de plată. Ce se cere efectiv și ce răspunsuri generează întrebări suplimentare.",
      added: "2026-12-19",
      blocks: [
        { h2: "Fără fotografie, fără date de plată" },
        {
          p: "Aceasta este cea mai vizibilă diferență față de alte autorizații de călătorie: pentru eVisitor nu trebuie să încărcați o fotografie de pașaport și nici să introduceți un card bancar. Ambele lipsesc deoarece viza este gratuită și se acordă exclusiv pe baza datelor.",
        },
        { h2: "Ce este bine să aveți la îndemână" },
        {
          ul: [
            "Pașaportul: numărul, data eliberării și data expirării, statul emitent",
            "Datele personale scrise exact ca în pașaport",
            "O adresă de e-mail pe care o puteți accesa și în călătorie",
            "Informații despre scopul șederii și perioada aproximativă a călătoriei",
          ],
        },
        { h2: "Întrebările la care apar dificultăți" },
        {
          p: "Formularul întreabă și despre starea de sănătate și antecedentele penale. Cine declară ceva aici – de exemplu, tuberculoză în antecedente sau o condamnare – nu primește automat un refuz, dar autoritățile pot cere documente doveditoare. În acest caz, procesarea durează mai mult decât obișnuitele câteva minute.",
        },
        {
          note: "Declarațiile false reprezintă un risc mai mare decât situația în sine. Un antecedent declarat duce mai rar la refuz decât unul ascuns.",
        },
        { h2: "Preluați numele exact" },
        {
          p: "Diacriticele (ș, ț, ă, â, î) și numele compuse sunt cea mai frecventă sursă de erori. Preluați grafia exact din zona de citire automată a pașaportului – acolo literele apar fără diacritice, de exemplu STEFANESCU în loc de ȘTEFĂNESCU. Dacă numele diferă, este posibil ca viza să nu fie găsită la check-in.",
        },
      ],
    },
    {
      slug: "evisitor-timp-de-procesare",
      title: "Cât durează procesarea cererii?",
      description:
        "De regulă minute, uneori zile. Ce întârzie procesarea și de ce nu există procesare urgentă contra cost.",
      added: "2026-12-19",
      blocks: [
        { h2: "De regulă, foarte repede" },
        {
          p: `Majoritatea cererilor sunt verificate automat și soluționate în câteva minute. Autoritățile indică drept interval obișnuit ${DECISION}. Nu este o garanție – este o valoare orientativă, bazată pe experiență.`,
        },
        { h2: "Ce prelungește procesarea" },
        {
          ul: [
            "Răspunsuri privind sănătatea sau antecedentele penale care declanșează o verificare manuală",
            "Diferențe între cerere și datele din pașaport",
            "Un pașaport care expiră în curând",
            "Refuzuri anterioare de viză australiană",
          ],
        },
        { h2: "Nu există procesare urgentă contra cost" },
        {
          p: "Niciun intermediar nu poate grăbi acordarea vizei. Cine vinde procesare urgentă contra cost vinde ceva ce autoritățile nu oferă. Ordinea verificării nu se poate cumpăra.",
        },
        {
          note: `Prevedeți totuși o rezervă de timp: solicitați viza imediat ce data călătoriei este stabilită, nu în ziua zborului. Viza este valabilă ${F.validMonths} luni – o cerere depusă din timp nu vă costă nimic.`,
        },
      ],
    },
    {
      slug: "evisitor-verificare-status",
      title: "Verificarea statusului: a fost acordată viza?",
      description:
        "Cum verificați statusul vizei eVisitor dacă nu primiți niciun e-mail – și unde nu trebuie să introduceți niciodată numărul pașaportului.",
      added: "2026-12-19",
      blocks: [
        { h2: "Confirmarea vine prin e-mail" },
        {
          p: "După acordare, primiți o confirmare la adresa indicată. Nu există un document de tipărit și nici nu vi se cere unul: viza este legată electronic de pașaport și este verificată automat la check-in.",
        },
        { h2: "Dacă nu primiți niciun e-mail" },
        {
          ul: [
            "Verificați dosarele Spam și Promoții",
            "Verificați dacă adresa din cerere a fost scrisă fără greșeli",
            "Verificați statusul direct în VEVO (Visa Entitlement Verification Online)",
          ],
        },
        { h2: "VEVO este calea oficială" },
        {
          p: "VEVO este serviciul gratuit de informare al autorităților australiene. Prin el vedeți dacă și ce viză este înregistrată pentru pașaportul dumneavoastră. Și companiile aeriene folosesc această bază de date.",
        },
        {
          note: "Introduceți numărul pașaportului exclusiv pe site-uri care se termină în homeaffairs.gov.au. Nu aveți nevoie de firme terțe care oferă „verificarea statusului” contra cost.",
        },
      ],
    },
    {
      slug: "evisitor-intrebari-frecvente",
      title: "Întrebări frecvente despre eVisitor",
      description:
        "Răspunsuri scurte la întrebările puse cel mai des înainte de o călătorie în Australia.",
      added: "2026-12-19",
      blocks: [
        { h2: "Ca cetățean român, am nevoie de viză?" },
        {
          p: "Da. Australia nu prevede intrarea fără viză pentru turiști. Și pentru o escală în care părăsiți zona de tranzit aveți nevoie de viză. Pentru pașapoartele românești este prevăzută viza eVisitor.",
        },
        { h2: "Trebuie să tipăresc viza?" },
        {
          p: "Nu. Viza este legată electronic de pașaport. Mulți iau totuși cu ei e-mailul de confirmare – nu strică, dar nu este obligatoriu.",
        },
        { h2: "Am un pașaport nou. Mai este valabilă viza?" },
        {
          p: "Da, cu condiția să legați noul pașaport de viză. Pentru aceasta, actualizați datele pașaportului în ImmiAccount (Update details → Change of passport details). Potrivit Department of Home Affairs, noul pașaport este legat de viza eVisitor existentă în 3 zile lucrătoare. Nu este necesară o nouă cerere eVisitor. Doar titularii unei ETA (subclass 601) trebuie să depună o nouă cerere cu noul pașaport.",
        },
        { h2: "Am două cetățenii. Ce pașaport contează?" },
        {
          p: "Pașaportul cu care intrați în țară. Solicitați viza exact pentru acest pașaport și călătoriți apoi cu el. Dacă dețineți atât pașaport moldovenesc, cât și românesc, solicitați eVisitor cu pașaportul românesc și călătoriți cu acesta; cu pașaportul moldovenesc ar fi necesară viza de vizitator (subclass 600), care se plătește.",
        },
        { h2: "Pot prelungi viza la fața locului?" },
        {
          p: `Nu. Viza eVisitor nu poate fi prelungită și nici solicitată din nou pe teritoriul Australiei. Cine dorește să rămână mai mult de ${F.stayMonths} luni are nevoie de o altă viză – și trebuie să clarifice acest lucru din timp.`,
        },
        { h2: "Este obligatorie asigurarea de călătorie?" },
        {
          p: "Nu pentru viză. Australia nu cere dovada unei asigurări. Deoarece asistența medicală pentru vizitatori este scumpă, o asigurare este totuși puternic recomandată.",
        },
      ],
    },
    {
      slug: "despre-site",
      title: "Despre site și datele operatorului",
      description:
        "Informații despre operatorul acestui ghid independent privind viza australiană eVisitor, precum și precizări despre conținut și răspundere.",
      added: "2026-12-19",
      blocks: [
        { h2: "Cine administrează acest site" },
        {
          p: "Acest site este un ghid editorial independent despre viza australiană eVisitor (subclass 651). Nu este administrat de o autoritate și nu are nicio legătură cu guvernul australian sau cu Department of Home Affairs.",
        },
        {
          p: "Operator: MediaX Co., Ltd. (Japonia). Vă rugăm să trimiteți solicitările la webmaster@mediax.biz.",
        },
        { h2: "Ce nu facem" },
        {
          ul: [
            "Nu depunem cereri de viză și nu primim cereri.",
            "Nu percepem taxe pentru informațiile de pe acest site.",
            "Nu oferim consultanță juridică sau în domeniul imigrației.",
          ],
        },
        { h2: "Conținut și actualitate" },
        {
          p: "Toate informațiile se bazează pe publicațiile Department of Home Affairs la data verificării indicată. Regulile de imigrare se schimbă; decisive sunt întotdeauna informațiile de pe site-ul oficial. Dacă găsiți o greșeală, scrieți-ne – o vom corecta.",
        },
        {
          note: "Pentru deciziile privind călătoria dumneavoastră, verificați întotdeauna informațiile pe immi.homeaffairs.gov.au.",
        },
      ],
    },
    {
      slug: "confidentialitate",
      title: "Politica de confidențialitate",
      description:
        "Ce date colectează acest site, de ce le colectează și ce drepturi aveți în temeiul GDPR.",
      added: "2026-12-19",
      blocks: [
        { h2: "Pe scurt" },
        {
          p: "Acest site este un site informativ static. Nu cerem înregistrare, nu vindem produse și nu solicităm date din pașaport. Datele cu caracter personal sunt prelucrate doar în măsura necesară din punct de vedere tehnic pentru funcționarea site-ului.",
        },
        { h2: "Datele din jurnalele serverului" },
        {
          p: "Site-ul este livrat prin Cloudflare Pages. La accesare, furnizorul prelucrează date necesare din punct de vedere tehnic, precum adresa IP, data și ora, adresa accesată, precum și informații despre browser și sistemul de operare. Aceste date servesc funcționării în siguranță și protecției împotriva atacurilor.",
        },
        { h2: "Cookie-uri și analiză" },
        {
          p: "Nu folosim cookie-uri publicitare și nu încorporăm scripturi de urmărire ale unor terți. Dacă pe viitor va fi adăugată o măsurare a audienței, vom anunța acest lucru aici înainte ca ea să fie activată.",
        },
        { h2: "Linkuri externe" },
        {
          p: "Includem linkuri către site-urile oficiale ale autorităților australiene. Pentru conținutul site-urilor către care trimitem răspund operatorii acestora; acolo se aplică propriile lor reguli de protecție a datelor.",
        },
        { h2: "Drepturile dumneavoastră" },
        {
          ul: [
            "Acces la datele prelucrate care vă privesc",
            "Rectificarea datelor incorecte",
            "Ștergerea datelor, în măsura în care nu există o obligație de păstrare",
            "Restricționarea prelucrării și opoziția",
            "Plângere la o autoritate de supraveghere a protecției datelor",
          ],
        },
        {
          p: "Pentru solicitări privind protecția datelor ne puteți contacta la webmaster@mediax.biz.",
        },
      ],
    },
    {
      slug: "termeni-de-utilizare",
      title: "Termeni de utilizare",
      description:
        "Condițiile de utilizare a acestui ghid independent privind viza australiană eVisitor.",
      added: "2026-12-19",
      blocks: [
        { h2: "Scopul acestui site" },
        {
          p: "Conținutul acestui site are rol de informare generală despre viza australiană eVisitor. Nu reprezintă consultanță juridică sau în domeniul imigrației și nu creează o relație de mandat.",
        },
        { h2: "Nu procesăm cereri" },
        {
          p: "Nu suntem intermediari și nici autoritate. Cererile se depun exclusiv pe site-ul oficial al Department of Home Affairs. Nu primim cereri, taxe sau date din pașaport.",
        },
        { h2: "Răspundere" },
        {
          p: "Ne străduim să oferim informații verificate cu atenție și actualizate, dar nu putem garanta caracterul lor complet și corect. Pentru prejudiciile rezultate din utilizarea acestor informații răspundem numai în caz de intenție sau culpă gravă.",
        },
        { h2: "Drepturi de autor" },
        {
          p: "Textele și designul acestui site sunt protejate de drepturile de autor. Preluarea unor pagini întregi fără acord nu este permisă; citatele scurte, cu indicarea sursei și link, sunt binevenite.",
        },
        { h2: "Modificări" },
        {
          p: "Putem modifica acești termeni dacă se schimbă site-ul sau cerințele legale. Se aplică versiunea publicată pe această pagină la momentul respectiv.",
        },
      ],
    },
  ],
  articles: [
    {
      slug: "evisitor-cerere-pas-cu-pas",
      title: "Cererea eVisitor pas cu pas: formularul oficial",
      description:
        "De la ImmiAccount la e-mailul de confirmare: ce date cere formularul oficial eVisitor și unde se blochează de obicei cererile.",
      added: "2026-12-19",
      blocks: [
        {
          p: `Cererea pentru eVisitor (subclass 651) se depune integral online, pe site-ul Department of Home Affairs. Costă ${F.fee}. Aveți nevoie de un pașaport valabil, o adresă de e-mail și aproximativ cincisprezece minute.`,
        },
        { h2: "1. Creați un cont ImmiAccount" },
        {
          p: "Toate cererile se depun printr-un cont de utilizator numit ImmiAccount. Creați-l cu o adresă de e-mail pe care o folosiți în mod constant: decizia va fi trimisă exact la această adresă.",
        },
        { h2: "2. Datele personale și datele pașaportului" },
        {
          p: "Introduceți numele, numărul pașaportului, data eliberării și data expirării exact așa cum apar în pașaport – inclusiv cratimele. Diferențele sunt cea mai frecventă cauză a întrebărilor suplimentare.",
        },
        {
          ul: [
            "Pașaportul trebuie să fie valabil la depunerea cererii.",
            "Viza se leagă de acest unic pașaport.",
            "Dacă aveți un pașaport nou, actualizați datele în ImmiAccount; nu este necesară o nouă cerere.",
          ],
        },
        { h2: "3. Sănătate și antecedente penale" },
        {
          p: "Răspundeți la întrebări despre tuberculoză, despre tratamente planificate în Australia și despre condamnări. Răspundeți sincer: declarațiile false duc la refuz și pot afecta cererile viitoare.",
        },
        {
          note: "Cererile simple sunt adesea soluționate automat. Dacă un răspuns trebuie verificat, poate dura considerabil mai mult – de aceea nu solicitați viza cu puțin timp înainte de zbor.",
        },
        { h2: "4. Trimiteți cererea și așteptați decizia" },
        {
          p: `După trimitere primiți o confirmare în ImmiAccount. Multe decizii se iau ${DECISION}. Păstrați notificarea de acordare, chiar dacă nu vi se cere la check-in – este cea mai simplă dovadă în cazul unor întrebări.`,
        },
        { h2: "Unde se blochează cererile" },
        {
          ul: [
            "Depunerea cererii din Australia – nu este posibilă.",
            "Greșeli de tastare în numărul pașaportului.",
            "Adresă de e-mail greșită, astfel încât decizia nu ajunge niciodată.",
            "Intermediari plătiți care completează formularul și cer o taxă, deși viza este gratuită.",
          ],
        },
      ],
    },
    {
      slug: "evisitor-sau-eta",
      title: "eVisitor sau ETA? Ce viză corespunde fiecărui pașaport",
      description: `Australia are două vize electronice pentru vizitatori. eVisitor este gratuită și destinată pașapoartelor europene, ETA costă ${F.etaFee} și se solicită doar printr-o aplicație.`,
      added: "2026-12-19",
      blocks: [
        {
          p: "Pentru călătorii scurte, Australia acordă două vize electronice care se confundă ușor. Diferența nu ține de scopul călătoriei, ci de cetățenie.",
        },
        { h2: "eVisitor (subclass 651)" },
        {
          ul: [
            `Pentru pașapoartele din ${F.eligibleCountries} de țări europene, inclusiv România`,
            `Taxă: ${F.fee}`,
            `Valabilă ${F.validMonths} luni, ședere de până la ${F.stayMonths} luni la fiecare intrare`,
            "Cererea se depune pe site (ImmiAccount) – nu există aplicație pentru aceasta",
          ],
        },
        { h2: "ETA (subclass 601)" },
        {
          ul: [
            "Pentru pașapoartele unor țări precum Japonia, SUA, Canada, Singapore, Malaysia, Coreea de Sud",
            `Taxă: ${F.etaFee}`,
            "Cererea se depune exclusiv prin aplicația oficială, care citește cipul din pașaport",
            "Valabilitatea și durata șederii corespund, în esență, celor de la eVisitor",
          ],
        },
        { h2: "Ce înseamnă acest lucru în practică" },
        {
          p: "Cu un pașaport românesc solicitați eVisitor și nu plătiți nimic. Dacă vă însoțește o persoană cu un pașaport din afara Europei care figurează pe lista ETA, aceasta are nevoie de ETA și, prin urmare, de un smartphone cu NFC – țineți cont de acest lucru dacă rezervați împreună.",
        },
        {
          note: `Cine nu este eligibil pentru niciuna dintre cele două – de exemplu, cu un pașaport al Republicii Moldova – are nevoie de viza de vizitator (subclass 600), care se plătește. Actualizat la 17 august 2026.`,
        },
      ],
    },
    {
      slug: "evisitor-valabilitate-si-sedere",
      title: "Valabilitate, durata șederii și intrări multiple",
      description: `Cum se raportează cele ${F.validMonths} luni de valabilitate la cele ${F.stayMonths} luni de ședere la fiecare intrare – cu exemple pentru călătorii mai lungi.`,
      added: "2026-12-19",
      blocks: [
        {
          p: `La eVisitor se confundă adesea două perioade: valabilitatea vizei (${F.validMonths} luni) și durata permisă a unei singure șederi (${F.stayMonths} luni).`,
        },
        { h2: "Valabilitatea" },
        {
          p: `Viza este valabilă ${F.validMonths} luni de la data acordării – nu de la intrarea în țară. Dacă pașaportul expiră mai devreme, viza poate fi folosită doar până la expirarea pașaportului.`,
        },
        { h2: "Șederea" },
        {
          p: `Fiecare intrare poate dura până la ${F.stayMonths} luni. În perioada de valabilitate puteți intra de oricâte ori, cu condiția ca fiecare ședere să respecte această limită.`,
        },
        { h2: "Exemplu pentru o călătorie mai lungă" },
        {
          ul: [
            "Acordare în martie: viza este valabilă până în martie anul următor.",
            `Intrare în aprilie, ședere până în iulie – adică ${F.stayMonths} luni, limita maximă.`,
            "Plecare în Noua Zeelandă, apoi o nouă intrare în Australia: începe o nouă numărătoare.",
          ],
        },
        {
          note: "Ieșirile și reintrările scurte, făcute doar pentru a reporni termenul, atrag atenția la controlul la frontieră. Decizia privind intrarea și durata permisă o ia Australian Border Force, de la caz la caz.",
        },
        { h2: "Dacă doriți să rămâneți mai mult" },
        {
          p: "Prelungirea vizei eVisitor în Australia nu este prevăzută. Cine dorește să rămână mai mult trebuie să solicite o altă viză – de regulă, din afara Australiei.",
        },
      ],
    },
  ],
};
