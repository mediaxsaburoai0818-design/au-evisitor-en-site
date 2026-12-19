import { FACTS as F, type LangContent } from "./_schema";
const DECISION = "od nekoliko minuta do nekoliko dana"; // = F.decisionTypical（表示用・クロアチア語）

/**
 * クロアチア語（/hr/）。読者＝クロアチアのパスポート保持者。
 *
 * ⚠️ 数値は F（data/facts.ts）から入れる。文中に直接書かない。
 * ⚠️ クロアチアはeVisitorの対象36か国に含まれる（2026-12-19 immi.homeaffairs.gov.au の evisitor-651 で確認）
 *    ＝「あなたは対象です・無料です」と言い切れる。ドイツ語版（de.ts）・チェコ語版（cs.ts）・ポーランド語版（pl.ts）と同じく、
 *    「対象であることを前提に、無料であることと申請の流れ」を主役にしている。
 * ⚠️ クロアチアはETA（subclass 601）の対象国ではない。
 *    「クロアチア人はETAも選べる」とは書かない（比較表・比較記事とも）。
 * ⚠️ 敬語は Vi（丁寧形・大文字始まり）で統一。役所の手続きの説明なので砕けた口調にしない。
 * ⚠️ 本文は č ć đ š ž を正しく使う（スラッグのみASCII）。
 */
export const hr: LangContent = {
  code: "hr",
  htmlLang: "hr",
  label: "Hrvatski",
  audience: "Hrvatska",
  meta: {
    title: `eVisitor (subclass 651) za hrvatske državljane: u Australiju besplatno`,
    description: `Hrvatskim državljanima za Australiju treba viza eVisitor (subclass 651): besplatna, vrijedi ${F.validMonths} mjeseci, boravak do ${F.stayMonths} mjeseca po ulasku. Zahtjev podnesite samo na službenoj stranici.`,
  },
  header: {
    site: "Vodič za eVisitor",
    tagline: "Australija · viza eVisitor (subclass 651)",
    official: "Službena stranica",
  },
  hero: {
    eyebrow: "Australija · eVisitor · subclass 651",
    h1Before: "Za hrvatske državljane viza eVisitor je ",
    h1Highlight: "besplatna",
    h1After: "",
    lead: `Hrvatska je jedna od ${F.eligibleCountries} zemalja čijim državljanima Australija izdaje vizu eVisitor. Nadležno tijelo za nju ne naplaćuje pristojbu: ${F.fee}. Viza vrijedi ${F.validMonths} mjeseci i omogućuje boravke do ${F.stayMonths} mjeseca pri svakom ulasku.`,
    ctaPrimary: "Podnesite zahtjev na službenoj stranici",
    ctaSecondary: "Koliko zapravo košta?",
    disclaimer: "Neovisni vodič · nije povezan s australskom vladom · Ažurirano",
    imageAlt: "Sunčana australska obala s tirkiznim morem i zlatnom pješčanom plažom",
  },
  stats: [
    { v: F.fee, l: "Pristojba", s: "Bez pristojbe za zahtjev" },
    { v: `${F.validMonths} mjeseci`, l: "Valjanost", s: "Neograničen broj ulazaka" },
    { v: `${F.stayMonths} mjeseca`, l: "Boravak po ulasku", s: "Odmor ili poslovni put" },
    { v: F.eligibleCountries.toString(), l: "Prihvaćene zemlje", s: "Uključujući Hrvatsku" },
  ],
  whatIs: {
    h2: "Što je viza eVisitor?",
    p1: "eVisitor (subclass 651) punopravna je posjetiteljska viza za Australiju koja se izdaje elektronički. Povezana je s Vašom putovnicom – ne dobivate naljepnicu ni žig. Omogućuje turistička putovanja i poslovne posjete.",
    p2: `Vrijedi ${F.validMonths} mjeseci od odobrenja, omogućuje neograničen broj ulazaka, a svaki boravak može trajati do ${F.stayMonths} mjeseca. Pri podnošenju zahtjeva i pri odobrenju vize morate se nalaziti izvan Australije.`,
  },
  features: [
    {
      h: "Viza, a ne putna dozvola",
      p: "Za razliku od, primjerice, novozelandske NZeTA, eVisitor je prava viza. Izdaje se elektronički i automatski se provjerava pri prijavi za let.",
    },
    {
      h: "Hrvatska je na popisu prihvaćenih zemalja",
      p: `Sve države članice EU-a te Ujedinjena Kraljevina (samo putovnice British Citizen), Island, Norveška i Švicarska ubrajaju se u ${F.eligibleCountries} prihvaćenih zemalja. Tko nema nijednu od tih putovnica, umjesto toga treba ETA.`,
    },
    {
      h: "Besplatno – samo na službenoj stranici",
      p: `Nadležno tijelo ne naplaćuje pristojbu. Ako na internetu vidite cijenu za eVisitor, plaćate ispunjavanje obrasca, a ne vizu. Usporedbe radi: ETA za druge putovnice stoji ${F.etaFee}.`,
    },
  ],
  eligibility: {
    h2: "Koja viza vrijedi za koju putovnicu?",
    lead: "„Besplatno“ vrijedi samo za eVisitor, a eVisitor vrijedi samo za europske putovnice. Upravo tu nastaje najviše nesporazuma.",
    th: ["Vaša putovnica", "Viza", "Cijena", "Način podnošenja"],
    rows: [
      [
        `EU, Ujedinjena Kraljevina (samo British Citizen), Island, Norveška, Švicarska i druge europske zemlje (ukupno ${F.eligibleCountries}) – uključujući Hrvatsku`,
        "eVisitor (subclass 651)",
        F.fee,
        "Mrežna stranica Department of Home Affairs (ImmiAccount)",
      ],
      [
        "Japan, SAD, Kanada, Singapur, Malezija, Južna Koreja i druge",
        "ETA (subclass 601)",
        F.etaFee,
        "Samo putem službene aplikacije",
      ],
      ["Bez prava na obje vize", "Posjetiteljska viza (subclass 600)", "uz naknadu", "Mrežna stranica Department of Home Affairs"],
    ],
    note: `Zahtjev za ETA ne može se podnijeti putem mrežne stranice, nego samo putem službene aplikacije koja očitava čip u putovnici. Kod vize eVisitor je obrnuto: nema aplikacije, samo mrežna stranica. Provjereno 17. kolovoza 2026.`,
  },
  steps: {
    h2: "Kako podnijeti zahtjev za eVisitor",
    items: [
      {
        h: "Provjerite putovnicu",
        p: "Vaša hrvatska putovnica mora biti valjana pri podnošenju zahtjeva i trebala bi pokrivati cijelo planirano putovanje. Viza se veže upravo uz tu putovnicu.",
      },
      {
        h: "Zahtjev podnesite izvan Australije",
        p: "Zahtjev se podnosi na mrežnoj stranici Department of Home Affairs putem korisničkog računa ImmiAccount. Pri podnošenju i pri odobrenju morate se nalaziti izvan Australije.",
      },
      {
        h: "Navedite podatke o zdravlju i kaznenoj evidenciji",
        p: "Izjašnjavate se o svom zdravstvenom stanju i eventualnim kaznenim osudama. Jednostavni zahtjevi obrađuju se automatski; podaci koje treba provjeriti najčešći su uzrok kašnjenja.",
      },
      {
        h: "Pričekajte e-poruku s potvrdom",
        p: `Mnogi zahtjevi riješe se u rasponu ${DECISION}, no to nije zajamčeno. Zatražite vizu prije nego što napravite nepovratne rezervacije, a potvrdu čuvajte uz svoje putne isprave.`,
      },
    ],
    cta: "Započnite na službenoj stranici eVisitor",
  },
  rules: {
    h2: "Što je dopušteno – a što nije",
    allowedH: "Dopušteno",
    allowed: [
      "Odmor, posjet obitelji i prijateljima",
      "Poslovni posjeti: sastanci, pregovori, konferencije",
      `Studij ili obuka do ${F.studyMonths} mjeseca`,
      "Neograničen broj izlazaka i ponovnih ulazaka tijekom valjanosti",
    ],
    deniedH: "Nije dopušteno",
    denied: [
      "Rad za australskog poslodavca",
      `Boravci dulji od ${F.stayMonths} mjeseca po jednom ulasku`,
      "Podnošenje zahtjeva tijekom boravka u Australiji",
      "Prodaja robe ili usluga javnosti",
    ],
  },
  border: {
    h2: "Pri ulasku u zemlju",
    p: "Ponesite istu putovnicu s kojom ste podnijeli zahtjev – viza je s njom elektronički povezana, ništa se ne ispisuje. Na velikim zračnim lukama putnici koji ispunjavaju uvjete mogu koristiti automatska vrata SmartGate. O ulasku na licu mjesta odlučuje Australian Border Force. Australija strogo primjenjuje pravila biosigurnosti za hranu te biljne i životinjske proizvode: u slučaju dvojbe radije sve prijavite.",
  },
  faq: {
    h2: "Česta pitanja",
    items: [
      {
        q: "Je li eVisitor zaista besplatan?",
        a: `Da. Department of Home Affairs za eVisitor (subclass 651) ne naplaćuje ni vizu ni naknadu za obradu. Komercijalne stranice koje navode cijenu naplaćuju ispunjavanje obrasca – to, međutim, nije potrebno.`,
      },
      {
        q: "Koliko dugo smijem ostati u Australiji?",
        a: `Do ${F.stayMonths} mjeseca pri svakom ulasku. Sama viza vrijedi ${F.validMonths} mjeseci od odobrenja i u tom razdoblju omogućuje neograničen broj ulazaka – možete, dakle, dolaziti više puta, pod uvjetom da svaki boravak poštuje ograničenje od ${F.stayMonths} mjeseca.`,
      },
      {
        q: "Smijem li s vizom eVisitor raditi?",
        a: `Ne. Zaposlenje kod australskog poslodavca nije dopušteno. Poslovni posjeti poput sastanaka, pregovora i konferencija dopušteni su, a do ${F.studyMonths} mjeseca možete studirati ili pohađati obuku. Plaćeni rad je isključen.`,
      },
      {
        q: "Mogu li podnijeti zahtjev ako sam već u Australiji?",
        a: "Ne. Pri podnošenju zahtjeva i pri odobrenju vize morate se nalaziti izvan Australije. Ako ste već u zemlji i želite ostati dulje, potrebna Vam je druga viza.",
      },
      {
        q: "Jamči li eVisitor ulazak u zemlju?",
        a: "Ne. Viza Vam daje pravo putovati u Australiju. O samom ulasku pri dolasku odlučuje Australian Border Force.",
      },
      {
        q: "Trebaju li djeca vlastiti eVisitor?",
        a: "Da. Svaki putnik treba vlastitu vizu, uključujući dojenčad, i svaki treba vlastitu prihvaćenu putovnicu.",
      },
      {
        q: "Što ako putujem s drugom putovnicom?",
        a: "Viza je vezana uz putovnicu s kojom ste podnijeli zahtjev. Ako putujete s drugom putovnicom, morate podnijeti novi zahtjev. Zato uvijek nosite istu putovnicu koju ste naveli u zahtjevu.",
      },
    ],
  },
  cta: {
    h2: "Podnesite zahtjev za svoj eVisitor",
    p: "Zahtjev je besplatan i podnosi se na mrežnoj stranici Department of Home Affairs. Mi smo neovisni vodič i ne možemo podnijeti zahtjev umjesto Vas.",
    button: "Na službenu stranicu eVisitor",
  },
  footer: {
    disclaimer:
      "Ovo je neovisni vodič. Nije povezan s australskom vladom ni s Department of Home Affairs i ne podnosimo zahtjeve. eVisitor je besplatan – zahtjev uvijek podnesite putem službene mrežne stranice.",
  },
  ui: {
    updated: "Ažurirano",
    backToTop: "Na vrh",
    languages: "Jezik",
    articles: "Ostale teme",
    readMore: "Pročitajte više",
    updatedLabel: "17. kolovoza 2026.",
  },
  pages: [
    {
      slug: "sto-je-evisitor",
      title: "Što je viza eVisitor (subclass 651)?",
      description:
        "eVisitor je prava viza, a ne putna dozvola. Tko je može dobiti, što smijete s njom raditi i gdje su joj granice.",
      added: "2026-12-19",
      blocks: [
        { h2: "Viza, a ne inačica ESTA-e" },
        {
          p: "eVisitor (subclass 651) punopravna je australska posjetiteljska viza koja se izdaje elektronički i povezana je s Vašom putovnicom. Ne dobivate naljepnicu ni žig. Usporedba s američkom ESTA-om ili novozelandskom NZeTA-om zavaravajuća je: to su dozvole za putovanje, a eVisitor je viza.",
        },
        {
          p: `Hrvatska je jedna od ${F.eligibleCountries} zemalja kojima je ta viza namijenjena. Tko ima jednu od tih putovnica, podnosi zahtjev za eVisitor – i za njega plaća ${F.fee}.`,
        },
        { h2: "Što je dopušteno" },
        {
          ul: [
            "Turizam, posjet obitelji i prijateljima",
            "Poslovni posjeti: pregovori, sajmovi, konferencije",
            `Studij ili usavršavanje do ${F.studyMonths} mjeseca`,
            "Neograničen broj ulazaka tijekom valjanosti",
          ],
        },
        { h2: "Što nije dopušteno" },
        {
          ul: [
            "Rad za australskog poslodavca",
            "Prodaja robe ili usluga javnosti",
            "Liječenje kao svrha putovanja",
            `Boravci dulji od ${F.stayMonths} mjeseca po jednom ulasku`,
          ],
        },
        {
          note: "Tko želi raditi, treba drugu vizu. eVisitor se naknadno ne može pretvoriti u drugu vizu.",
        },
        { h2: "Uvjet: nalazite se izvan Australije" },
        {
          p: "Pri podnošenju zahtjeva i pri odobrenju vize morate se nalaziti izvan Australije. Iz Australije se zahtjev za eVisitor ne može podnijeti niti se viza ondje može produljiti.",
        },
      ],
    },
    {
      slug: "evisitor-cijena",
      title: "Koliko eVisitor zapravo košta?",
      description:
        "Nadležno tijelo ne naplaćuje pristojbu. Zašto se cijene ipak posvuda pojavljuju i kako prepoznati službenu stranicu.",
      added: "2026-12-19",
      blocks: [
        { h2: "Odgovor: ništa" },
        {
          p: `Za eVisitor Department of Home Affairs ne naplaćuje pristojbu: ${F.fee}. Ne postoji ni naknada za obradu ni paušal. Za podnošenje zahtjeva ne treba Vam platna kartica.`,
        },
        { h2: "Zašto se onda posvuda pojavljuju cijene?" },
        {
          p: "Ako na internetu vidite iznos za eVisitor, riječ je o naknadi posrednika za ispunjavanje obrasca. Viza zbog toga neće biti odobrena brže ni sigurnije. Takve stranice nisu zabranjene, ali plaćate nešto što sami možete obaviti za nekoliko minuta.",
        },
        { h2: "Oprez, česta zabuna: ETA se plaća" },
        {
          p: `Tko nema nijednu od ${F.eligibleCountries} prihvaćenih putovnica, umjesto vize eVisitor treba ETA (subclass 601). Ona stoji ${F.etaFee}, a zahtjev se podnosi isključivo putem aplikacije. Cijene navedene na internetu često se odnose na ETA – a ne na vizu za hrvatsku putovnicu.`,
        },
        {
          note: "Ukratko: hrvatska putovnica → eVisitor → besplatno. Tko navodi cijenu, misli ili na uslugu posrednika ili na drugu vizu.",
        },
        { h2: "Kako prepoznati službenu stranicu" },
        {
          ul: [
            "Adresa završava na immi.homeaffairs.gov.au",
            "Ne traži se nikakvo plaćanje",
            "Nema oglasa ni ubrzane obrade uz doplatu",
          ],
        },
      ],
    },
    {
      slug: "evisitor-dokumenti",
      title: "Koji su Vam dokumenti potrebni za zahtjev?",
      description:
        "Za eVisitor ne trebate fotografiju ni podatke o plaćanju. Što se zapravo ispunjava i koji podaci dovode do dodatnih upita.",
      added: "2026-12-19",
      blocks: [
        { h2: "Bez fotografije, bez podataka o plaćanju" },
        {
          p: "To je najuočljivija razlika u odnosu na druge putne dozvole: za eVisitor ne morate učitati fotografiju za putovnicu ni unijeti platnu karticu. Oboje otpada jer je viza besplatna i odobrava se isključivo na temelju podataka.",
        },
        { h2: "Što biste trebali imati pri ruci" },
        {
          ul: [
            "Putovnicu: broj, datum izdavanja i isteka, državu izdavanja",
            "Osobne podatke točno onako kako su upisani u putovnici",
            "Kontaktnu adresu e-pošte kojoj imate pristup i na putovanju",
            "Podatke o svrsi boravka i približnom terminu putovanja",
          ],
        },
        { h2: "Podaci na kojima zapinje" },
        {
          p: "Pitanja se odnose i na zdravlje i kaznenu evidenciju. Tko ovdje nešto navede – primjerice preboljelu tuberkulozu ili osudu – ne dobiva automatski odbijenicu, ali nadležno tijelo može zatražiti dokaze. Obrada tada traje dulje od uobičajenih nekoliko minuta.",
        },
        {
          note: "Netočni podaci veći su rizik od same činjenice. Priznata prošlost rjeđe dovodi do odbijanja nego prešućena.",
        },
        { h2: "Imena prepišite točno" },
        {
          p: "Hrvatski dijakritički znakovi i dvostruka prezimena najčešći su izvor pogrešaka. Pravopis prepišite točno iz strojno čitljive zone putovnice – ondje su slova poput Č, Ć ili Ž zapisana bez dijakritičkih znakova. Ako se ime razlikuje, viza se pri prijavi za let možda neće pronaći.",
        },
      ],
    },
    {
      slug: "evisitor-vrijeme-obrade",
      title: "Koliko traje obrada?",
      description:
        "Uglavnom nekoliko minuta, katkad nekoliko dana. Što usporava obradu i zašto ne postoji plaćena ubrzana obrada.",
      added: "2026-12-19",
      blocks: [
        { h2: "U pravilu vrlo brzo" },
        {
          p: `Većina zahtjeva provjerava se automatski i odluka stiže za nekoliko minuta. Nadležno tijelo kao uobičajeni raspon navodi ${DECISION}. To nije jamstvo – riječ je o okvirnom podatku.`,
        },
        { h2: "Što produljuje obradu" },
        {
          ul: [
            "Podaci o zdravlju ili kaznenoj evidenciji koji pokreću ručnu provjeru",
            "Razlike između zahtjeva i podataka u putovnici",
            "Putovnica kojoj uskoro istječe valjanost",
            "Ranije odbijen zahtjev za australsku vizu",
          ],
        },
        { h2: "Plaćena ubrzana obrada ne postoji" },
        {
          p: "Nijedan pružatelj usluga ne može ubrzati odobrenje vize. Tko prodaje ubrzanu obradu uz doplatu, prodaje nešto što nadležno tijelo ne nudi. Redoslijed provjere ne može se kupiti.",
        },
        {
          note: `Ipak planirajte rezervu: zatražite vizu čim znate termin putovanja, a ne na dan polaska. Viza vrijedi ${F.validMonths} mjeseci – raniji zahtjev Vas ništa ne košta.`,
        },
      ],
    },
    {
      slug: "evisitor-provjera-statusa",
      title: "Provjera statusa: je li moja viza odobrena?",
      description:
        "Kako provjeriti status svoje vize eVisitor ako e-poruka nije stigla – i gdje nikada ne unositi broj putovnice.",
      added: "2026-12-19",
      blocks: [
        { h2: "Potvrda stiže e-poštom" },
        {
          p: "Nakon odobrenja dobit ćete potvrdu na navedenu adresu. Dokument za ispis ne postoji niti se traži: viza je elektronički povezana s Vašom putovnicom i automatski se provjerava pri prijavi za let.",
        },
        { h2: "Ako e-poruka ne stigne" },
        {
          ul: [
            "Provjerite mapu neželjene pošte",
            "Provjerite je li adresa u zahtjevu sadržavala tipfeler",
            "Status provjerite izravno putem sustava VEVO (Visa Entitlement Verification Online)",
          ],
        },
        { h2: "VEVO je službeni put" },
        {
          p: "VEVO je besplatna informacijska usluga australskog nadležnog tijela. U njemu možete provjeriti je li uz Vašu putovnicu pohranjena viza i koja. U tu bazu podataka uvid imaju i zrakoplovne kompanije.",
        },
        {
          note: "Broj putovnice unosite isključivo na stranicama koje završavaju na homeaffairs.gov.au. Plaćena „provjera statusa“ kod vanjskih tvrtki nije Vam potrebna.",
        },
      ],
    },
    {
      slug: "evisitor-cesta-pitanja",
      title: "Česta pitanja o vizi eVisitor",
      description:
        "Kratki odgovori na pitanja koja se prije putovanja u Australiju najčešće postavljaju.",
      added: "2026-12-19",
      blocks: [
        { h2: "Treba li mi kao hrvatskom državljaninu uopće viza?" },
        {
          p: "Da. Australija ne poznaje bezvizni ulazak za turiste. Vizu trebate i pri presjedanju ako napuštate tranzitno područje. Za hrvatske putovnice predviđen je eVisitor.",
        },
        { h2: "Moram li vizu ispisati?" },
        {
          p: "Ne. Elektronički je povezana s putovnicom. Mnogi putnici ipak nose e-poruku s potvrdom – to ne škodi, ali nije potrebno.",
        },
        { h2: "Imam novu putovnicu. Vrijedi li viza i dalje?" },
        {
          p: "Da, ako novu putovnicu povežete s vizom. Za to ažurirate podatke o putovnici u ImmiAccountu (Update details → Change of passport details). Prema Department of Home Affairs nova se putovnica povezuje s Vašom postojećom vizom eVisitor u roku od 3 radna dana. Novi zahtjev za eVisitor nije potreban. Novi zahtjev s novom putovnicom moraju podnijeti samo nositelji ETA (subclass 601).",
        },
        { h2: "Imam dvojno državljanstvo. Koja putovnica vrijedi?" },
        {
          p: "Ona putovnica s kojom ulazite u zemlju. Zatražite vizu upravo za tu putovnicu i zatim s njom i putujte.",
        },
        { h2: "Mogu li vizu produljiti na licu mjesta?" },
        {
          p: `Ne. eVisitor se u Australiji ne može produljiti niti se za njega može ponovno podnijeti zahtjev. Tko želi ostati dulje od ${F.stayMonths} mjeseca, treba drugu vizu – i to mora riješiti na vrijeme.`,
        },
        { h2: "Je li putno osiguranje obvezno?" },
        {
          p: "Za vizu nije. Australija ne traži nikakav dokaz. Budući da je liječnička skrb za posjetitelje skupa, osiguranje se ipak snažno preporučuje.",
        },
      ],
    },
    {
      slug: "o-stranici",
      title: "O stranici i podaci o izdavaču",
      description:
        "Podaci o izdavaču ovog neovisnog vodiča za australsku vizu eVisitor te informacije o sadržaju i odgovornosti.",
      added: "2026-12-19",
      blocks: [
        { h2: "Tko vodi ovu stranicu" },
        {
          p: "Ova je stranica neovisni urednički vodič za australsku vizu eVisitor (subclass 651). Ne vodi je nijedno tijelo vlasti i nije povezana s australskom vladom ni s Department of Home Affairs.",
        },
        {
          p: "Izdavač: MediaX Co., Ltd. (Japan). Upite molimo šaljite na webmaster@mediax.biz.",
        },
        { h2: "Što ne radimo" },
        {
          ul: [
            "Ne podnosimo zahtjeve za vize i ne zaprimamo zahtjeve.",
            "Za informacije na ovoj stranici ne naplaćujemo nikakve naknade.",
            "Ne pružamo pravno ni imigracijsko savjetovanje.",
          ],
        },
        { h2: "Sadržaj i ažurnost" },
        {
          p: "Svi podaci temelje se na informacijama koje je Department of Home Affairs objavio na navedeni datum provjere. Imigracijska pravila se mijenjaju; mjerodavna je uvijek službena stranica. Ako pronađete pogrešku, javite nam se – ispravit ćemo je.",
        },
        {
          note: "Prije odluke o putovanju podatke uvijek provjerite na immi.homeaffairs.gov.au.",
        },
      ],
    },
    {
      slug: "privatnost",
      title: "Zaštita osobnih podataka",
      description:
        "Koje podatke ova stranica obrađuje, zašto ih obrađuje i koja prava imate prema GDPR-u (Općoj uredbi o zaštiti podataka).",
      added: "2026-12-19",
      blocks: [
        { h2: "Ukratko" },
        {
          p: "Ova je stranica statična informativna stranica. Ne tražimo registraciju, ne prodajemo proizvode i ne tražimo podatke iz putovnice. Osobni podaci obrađuju se samo u opsegu koji je tehnički nužan za rad stranice.",
        },
        { h2: "Zapisnici poslužitelja" },
        {
          p: "Stranica se isporučuje putem usluge Cloudflare Pages. Pri posjetu pružatelj usluge obrađuje tehnički nužne podatke kao što su IP adresa, datum i vrijeme, posjećena adresa te podaci o pregledniku i operacijskom sustavu. Ti podaci služe sigurnom radu i obrani od napada.",
        },
        { h2: "Kolačići i analitika" },
        {
          p: "Ne koristimo reklamne kolačiće i ne ugrađujemo skripte za praćenje trećih strana. Ako u budućnosti uvedemo mjerenje posjećenosti, o tome ćemo obavijestiti na ovom mjestu prije nego što ono postane aktivno.",
        },
        { h2: "Vanjske poveznice" },
        {
          p: "Upućujemo na službene stranice australskih tijela. Za sadržaj povezanih stranica odgovorni su njihovi izdavači; ondje vrijede njihova vlastita pravila o zaštiti osobnih podataka.",
        },
        { h2: "Vaša prava" },
        {
          ul: [
            "Pristup podacima koje o Vama obrađujemo",
            "Ispravak netočnih podataka",
            "Brisanje, ako tome ne prijeći obveza čuvanja",
            "Ograničenje obrade i prigovor",
            "Pritužba nadzornom tijelu za zaštitu osobnih podataka",
          ],
        },
        {
          p: "S pitanjima o zaštiti osobnih podataka možete nam se obratiti na webmaster@mediax.biz.",
        },
      ],
    },
    {
      slug: "uvjeti-koristenja",
      title: "Uvjeti korištenja",
      description:
        "Uvjeti korištenja ovog neovisnog vodiča za australsku vizu eVisitor.",
      added: "2026-12-19",
      blocks: [
        { h2: "Svrha ove stranice" },
        {
          p: "Sadržaj ove stranice služi općem informiranju o australskoj vizi eVisitor. Ne predstavlja pravno ni imigracijsko savjetovanje i ne zasniva nikakav ugovorni odnos.",
        },
        { h2: "Bez obrade zahtjeva" },
        {
          p: "Nismo posrednik ni tijelo vlasti. Zahtjevi se podnose isključivo na službenoj mrežnoj stranici Department of Home Affairs. Ne zaprimamo zahtjeve, naknade ni podatke iz putovnice.",
        },
        { h2: "Odgovornost" },
        {
          p: "Trudimo se da podaci budu pažljivo provjereni i ažurni, ali ne možemo jamčiti njihovu potpunost i točnost. Za štetu nastalu korištenjem ovih informacija odgovaramo samo u slučaju namjere ili krajnje nepažnje.",
        },
        { h2: "Autorska prava" },
        {
          p: "Tekstovi i grafičko oblikovanje ove stranice zaštićeni su autorskim pravom. Preuzimanje cijelih stranica bez dopuštenja nije dopušteno; kratki citati uz navođenje izvora i poveznicu su dobrodošli.",
        },
        { h2: "Izmjene" },
        {
          p: "Ove uvjete možemo izmijeniti ako se promijene stranica ili zakonski zahtjevi. Uvijek vrijedi verzija objavljena na ovoj stranici.",
        },
      ],
    },
  ],
  articles: [
    {
      slug: "evisitor-zahtjev-korak-po-korak",
      title: "Zahtjev za eVisitor: korak po korak kroz službeni obrazac",
      description:
        "Od ImmiAccounta do e-poruke s potvrdom: koje podatke traži službeni obrazac eVisitor i gdje zahtjevi najčešće zapnu.",
      added: "2026-12-19",
      blocks: [
        {
          p: `Zahtjev za eVisitor (subclass 651) podnosi se u cijelosti online na mrežnoj stranici Department of Home Affairs. Stoji ${F.fee}. Trebate valjanu putovnicu, adresu e-pošte i otprilike petnaest minuta vremena.`,
        },
        { h2: "1. Otvorite ImmiAccount" },
        {
          p: "Svi se zahtjevi podnose putem korisničkog računa ImmiAccount. Otvorite ga s adresom e-pošte koju dugoročno koristite: odluka stiže upravo na nju.",
        },
        { h2: "2. Osobni podaci i podaci o putovnici" },
        {
          p: "Ime, broj putovnice, datum izdavanja i isteka prepišite točno onako kako su navedeni u putovnici – uključujući dijakritičke znakove i spojnice. Razlike su najčešći uzrok dodatnih upita.",
        },
        {
          ul: [
            "Putovnica mora biti valjana pri podnošenju zahtjeva.",
            "Viza se veže uz tu jednu putovnicu.",
            "Kod nove putovnice ažurirate podatke o putovnici u ImmiAccountu; novi zahtjev nije potreban.",
          ],
        },
        { h2: "3. Zdravlje i kaznena evidencija" },
        {
          p: "Odgovarate na pitanja o tuberkulozi, planiranom liječenju u Australiji i kaznenim osudama. Odgovarajte istinito: netočni podaci dovode do odbijanja i mogu opteretiti buduće zahtjeve.",
        },
        {
          note: "Jednostavni zahtjevi često se obrađuju automatski. Čim neki podatak treba provjeriti, obrada može trajati znatno dulje – zato ne podnosite zahtjev tek neposredno prije polaska.",
        },
        { h2: "4. Slanje i čekanje odluke" },
        {
          p: `Nakon slanja dobit ćete potvrdu u ImmiAccountu. Mnoge odluke donose se u rasponu ${DECISION}. Obavijest o odobrenju spremite, iako se pri prijavi za let ne traži – to je najjednostavniji dokaz u slučaju upita.`,
        },
        { h2: "Gdje zahtjevi zapnu" },
        {
          ul: [
            "Podnošenje zahtjeva iz Australije – to nije moguće.",
            "Tipfeleri u broju putovnice.",
            "Tipfeler u adresi e-pošte, pa odluka nikad ne stigne.",
            "Plaćeni posrednici za ispunjavanje obrazaca koji naplaćuju naknadu iako je viza besplatna.",
          ],
        },
      ],
    },
    {
      slug: "evisitor-ili-eta",
      title: "eVisitor ili ETA? Koja viza vrijedi za koju putovnicu",
      description: `Australija ima dvije elektroničke posjetiteljske vize. eVisitor je besplatan i vrijedi za europske putovnice, ETA stoji ${F.etaFee} i za nju se zahtjev podnosi samo putem aplikacije.`,
      added: "2026-12-19",
      blocks: [
        {
          p: "Za kratka putovanja Australija izdaje dvije elektroničke vize koje se lako zamijene. Razlika nije u svrsi putovanja, nego u državljanstvu.",
        },
        { h2: "eVisitor (subclass 651)" },
        {
          ul: [
            `Za putovnice ${F.eligibleCountries} europskih zemalja, uključujući Hrvatsku`,
            `Pristojba: ${F.fee}`,
            `Valjanost ${F.validMonths} mjeseci, boravak do ${F.stayMonths} mjeseca pri svakom ulasku`,
            "Zahtjev putem mrežne stranice (ImmiAccount) – aplikacija za njega ne postoji",
          ],
        },
        { h2: "ETA (subclass 601)" },
        {
          ul: [
            "Za putovnice zemalja kao što su Japan, SAD, Kanada, Singapur, Malezija, Južna Koreja",
            `Pristojba: ${F.etaFee}`,
            "Zahtjev isključivo putem službene aplikacije koja očitava čip u putovnici",
            "Valjanost i trajanje boravka u načelu odgovaraju vizi eVisitor",
          ],
        },
        { h2: "Što to znači u praksi" },
        {
          p: "S hrvatskom putovnicom podnosite zahtjev za eVisitor i ništa ne plaćate. Ako s Vama putuje osoba s izvaneuropskom putovnicom, ona treba ETA, a time i pametni telefon s NFC-om – računajte s tim pri zajedničkoj rezervaciji.",
        },
        {
          note: `Tko nema pravo ni na jednu od njih, treba posjetiteljsku vizu uz naknadu (subclass 600). Stanje na dan 17. kolovoza 2026.`,
        },
      ],
    },
    {
      slug: "evisitor-valjanost-i-boravak",
      title: "Valjanost, trajanje boravka i ponovni ulasci",
      description: `Kako su povezani ${F.validMonths} mjeseci valjanosti i ${F.stayMonths} mjeseca boravka pri svakom ulasku – s primjerima za dulja putovanja.`,
      added: "2026-12-19",
      blocks: [
        {
          p: `Kod vize eVisitor često se zamjenjuju dva razdoblja: valjanost vize (${F.validMonths} mjeseci) i dopušteno trajanje jednog boravka (${F.stayMonths} mjeseca).`,
        },
        { h2: "Valjanost" },
        {
          p: `Viza vrijedi ${F.validMonths} mjeseci od dana odobrenja – a ne od ulaska. Ako Vašoj putovnici valjanost istekne ranije, s njom prestaje i mogućnost korištenja vize.`,
        },
        { h2: "Boravak" },
        {
          p: `Svaki pojedini boravak može trajati do ${F.stayMonths} mjeseca. Tijekom valjanosti možete ulaziti koliko god često želite, pod uvjetom da svaki boravak poštuje to ograničenje.`,
        },
        { h2: "Primjer duljeg putovanja" },
        {
          ul: [
            "Odobrenje u ožujku: viza vrijedi do ožujka sljedeće godine.",
            `Ulazak u travnju, boravak do srpnja – to su ${F.stayMonths} mjeseca, dakle gornja granica.`,
            "Odlazak na Novi Zeland i zatim ponovni ulazak u Australiju: počinje novo računanje.",
          ],
        },
        {
          note: "Kratki izlasci i ponovni ulasci samo radi „poništavanja“ roka privlače pozornost pri graničnoj kontroli. O ulasku i dopuštenom trajanju boravka u svakom pojedinom slučaju odlučuje Australian Border Force.",
        },
        { h2: "Ako želite ostati dulje" },
        {
          p: "Produljenje vize eVisitor u Australiji nije moguće. Tko želi ostati dulje, mora podnijeti zahtjev za drugu vizu – u pravilu izvan Australije.",
        },
      ],
    },
  ],
};
