import { FACTS as F, type LangContent } from "./_schema";
const DECISION = "od kilku minut do kilku dni"; // = F.decisionTypical（表示用・ポーランド語）

/**
 * ポーランド語（/pl/）。読者＝ポーランドのパスポート保持者。
 *
 * ⚠️ 数値は F（data/facts.ts）から入れる。文中に直接書かない。
 * ⚠️ ポーランドはeVisitorの対象36か国に含まれる（2026-12-19 immi.homeaffairs.gov.au の evisitor-651 で確認）
 *    ＝「あなたは対象です・無料です」と言い切れる。ドイツ語版（de.ts）と同じく、
 *    「対象であることを前提に、無料であることと申請の流れ」を主役にしている。
 * ⚠️ ポーランドはETA（subclass 601）の対象国ではない。
 *    「ポーランド人はETAも選べる」とは書かない（比較表・比較記事とも）。
 * ⚠️ 敬語は非人称形（należy / trzeba など）を基本にする。役所の手続きの説明なので砕けた口調にしない。
 */
export const pl: LangContent = {
  code: "pl",
  htmlLang: "pl",
  label: "Polski",
  audience: "Polska",
  meta: {
    title: `eVisitor (subclass 651) dla Polaków: bezpłatnie do Australii`,
    description: `Obywatele Polski potrzebują do Australii wizy eVisitor (subclass 651): bezpłatna, ważna ${F.validMonths} miesięcy, do ${F.stayMonths} miesięcy pobytu przy każdym wjeździe. Wniosek składa się wyłącznie na stronie oficjalnej.`,
  },
  header: {
    site: "Przewodnik eVisitor",
    tagline: "Australia · wiza eVisitor (subclass 651)",
    official: "Strona oficjalna",
  },
  hero: {
    eyebrow: "Australia · eVisitor · subclass 651",
    h1Before: "Dla Polaków wiza eVisitor jest ",
    h1Highlight: "bezpłatna",
    h1After: "",
    lead: `Polska należy do ${F.eligibleCountries} krajów, których obywatelom Australia przyznaje wizę eVisitor. Urząd nie pobiera za nią żadnej opłaty: ${F.fee}. Wiza jest ważna ${F.validMonths} miesięcy i pozwala na pobyty do ${F.stayMonths} miesięcy przy każdym wjeździe.`,
    ctaPrimary: "Złóż wniosek na stronie oficjalnej",
    ctaSecondary: "Ile to naprawdę kosztuje?",
    disclaimer: "Niezależny przewodnik · bez powiązań z rządem Australii · stan na",
    imageAlt: "Słoneczne australijskie wybrzeże z turkusową wodą i złotą piaszczystą plażą",
  },
  stats: [
    { v: F.fee, l: "Opłata", s: "Brak opłaty za wniosek" },
    { v: `${F.validMonths} miesięcy`, l: "Ważność", s: "Dowolna liczba wjazdów" },
    { v: `${F.stayMonths} miesiące`, l: "Pobyt przy każdym wjeździe", s: "Turystyka lub wizyta służbowa" },
    { v: F.eligibleCountries.toString(), l: "Uprawnione kraje", s: "W tym Polska" },
  ],
  whatIs: {
    h2: "Czym jest wiza eVisitor?",
    p1: "eVisitor (subclass 651) to pełnoprawna australijska wiza turystyczno-biznesowa wydawana w formie elektronicznej. Jest powiązana z paszportem – nie ma naklejki ani stempla. Uprawnia do podróży turystycznych oraz do wizyt służbowych.",
    p2: `Wiza jest ważna ${F.validMonths} miesięcy od dnia przyznania, pozwala na dowolną liczbę wjazdów, a każdy pobyt może trwać do ${F.stayMonths} miesięcy. W chwili składania wniosku i przyznania wizy trzeba przebywać poza Australią.`,
  },
  features: [
    {
      h: "Wiza, a nie zezwolenie na podróż",
      p: "W odróżnieniu na przykład od nowozelandzkiego NZeTA eVisitor jest prawdziwą wizą. Jest wydawana elektronicznie i sprawdzana automatycznie podczas odprawy.",
    },
    {
      h: "Polska jest uprawniona",
      p: `Wszystkie państwa UE, a także Wielka Brytania (wyłącznie paszporty British Citizen), Islandia, Norwegia i Szwajcaria należą do ${F.eligibleCountries} uprawnionych krajów. Osoby bez takiego paszportu potrzebują zamiast tego ETA.`,
    },
    {
      h: "Bezpłatnie – tylko na stronie oficjalnej",
      p: `Urząd nie pobiera żadnej opłaty. Jeśli w internecie widać cenę za eVisitor, jest to opłata za wypełnienie formularza, a nie za wizę. Dla porównania: ETA dla innych paszportów kosztuje ${F.etaFee}.`,
    },
  ],
  eligibility: {
    h2: "Jaka wiza dla jakiego paszportu?",
    lead: "„Bezpłatnie” dotyczy tylko eVisitor, a eVisitor dotyczy tylko paszportów europejskich. Właśnie tu powstaje najwięcej nieporozumień.",
    th: ["Paszport", "Wiza", "Koszt", "Sposób złożenia wniosku"],
    rows: [
      [
        `UE, Wielka Brytania (tylko British Citizen), Islandia, Norwegia, Szwajcaria i inne kraje europejskie (łącznie ${F.eligibleCountries}) – w tym Polska`,
        "eVisitor (subclass 651)",
        F.fee,
        "Strona Department of Home Affairs (ImmiAccount)",
      ],
      [
        "Japonia, USA, Kanada, Singapur, Malezja, Korea Południowa i inne",
        "ETA (subclass 601)",
        F.etaFee,
        "Wyłącznie przez oficjalną aplikację",
      ],
      ["Brak uprawnień do obu", "Wiza turystyczna (subclass 600)", "płatna", "Strona Department of Home Affairs"],
    ],
    note: `ETA nie można złożyć przez stronę internetową, lecz wyłącznie przez oficjalną aplikację, która odczytuje chip w paszporcie. W przypadku eVisitor jest odwrotnie: nie ma aplikacji, jest tylko strona internetowa. Sprawdzono 17 sierpnia 2026.`,
  },
  steps: {
    h2: "Jak złożyć wniosek o eVisitor",
    items: [
      {
        h: "Sprawdzenie paszportu",
        p: "Polski paszport musi być ważny w chwili składania wniosku i powinien obejmować planowaną podróż. Wiza jest przypisana właśnie do tego paszportu.",
      },
      {
        h: "Wniosek składany spoza Australii",
        p: "Wniosek składa się na stronie Department of Home Affairs za pomocą konta ImmiAccount. W chwili złożenia wniosku i przyznania wizy trzeba przebywać poza Australią.",
      },
      {
        h: "Informacje o zdrowiu i karalności",
        p: "We wniosku podaje się informacje o stanie zdrowia i ewentualnej karalności. Proste wnioski są rozpatrywane automatycznie; odpowiedzi wymagające weryfikacji to najczęstsza przyczyna opóźnień.",
      },
      {
        h: "Oczekiwanie na e-mail z potwierdzeniem",
        p: `Wiele wniosków jest rozpatrywanych w czasie ${DECISION}, ale nie jest to gwarantowane. Wniosek warto złożyć przed dokonaniem bezzwrotnych rezerwacji, a potwierdzenie przechowywać razem z dokumentami podróży.`,
      },
    ],
    cta: "Rozpocznij na oficjalnej stronie eVisitor",
  },
  rules: {
    h2: "Co jest dozwolone, a co nie",
    allowedH: "Dozwolone",
    allowed: [
      "Wypoczynek, odwiedziny rodziny i znajomych",
      "Wizyty służbowe: spotkania, negocjacje, konferencje",
      `Nauka lub szkolenie do ${F.studyMonths} miesięcy`,
      "Dowolna liczba wyjazdów i ponownych wjazdów w okresie ważności",
    ],
    deniedH: "Niedozwolone",
    denied: [
      "Praca dla australijskiego pracodawcy",
      `Pobyt dłuższy niż ${F.stayMonths} miesiące przy jednym wjeździe`,
      "Składanie wniosku podczas pobytu w Australii",
      "Sprzedaż towarów lub usług klientom w Australii",
    ],
  },
  border: {
    h2: "Na granicy",
    p: "Należy zabrać ten sam paszport, na który złożono wniosek – wiza jest z nim powiązana elektronicznie, nie trzeba niczego drukować. Na dużych lotniskach uprawnieni podróżni mogą korzystać z automatycznych bramek SmartGate. O wpuszczeniu do kraju decyduje na miejscu Australian Border Force. Australia rygorystycznie egzekwuje przepisy o bioasekuracji dotyczące żywności oraz produktów roślinnych i zwierzęcych: w razie wątpliwości wszystko należy zgłosić.",
  },
  faq: {
    h2: "Najczęstsze pytania",
    items: [
      {
        q: "Czy eVisitor jest naprawdę bezpłatny?",
        a: `Tak. Department of Home Affairs nie pobiera za eVisitor (subclass 651) ani opłaty wizowej, ani opłaty serwisowej. Komercyjne strony podające cenę liczą sobie za wypełnienie formularza – nie jest to konieczne.`,
      },
      {
        q: "Jak długo można przebywać w Australii?",
        a: `Do ${F.stayMonths} miesięcy przy każdym wjeździe. Sama wiza jest ważna ${F.validMonths} miesięcy od przyznania i w tym czasie pozwala na dowolną liczbę wjazdów – można więc wjeżdżać wielokrotnie, o ile każdy pobyt mieści się w limicie ${F.stayMonths} miesięcy.`,
      },
      {
        q: "Czy z eVisitor można pracować?",
        a: `Nie. Zatrudnienie u australijskiego pracodawcy jest niedozwolone. Dozwolone są wizyty służbowe, takie jak spotkania, negocjacje i konferencje, a także nauka lub udział w szkoleniach do ${F.studyMonths} miesięcy. Praca zarobkowa jest wykluczona.`,
      },
      {
        q: "Czy można złożyć wniosek, będąc już w Australii?",
        a: "Nie. Zarówno w chwili składania wniosku, jak i przyznania wizy trzeba przebywać poza Australią. Osoby, które są już w kraju i chcą zostać dłużej, potrzebują innej wizy.",
      },
      {
        q: "Czy eVisitor gwarantuje wjazd?",
        a: "Nie. Uprawnia do podróży do Australii. O samym wjeździe decyduje Australian Border Force po przylocie.",
      },
      {
        q: "Czy dzieci potrzebują własnego eVisitor?",
        a: "Tak. Każda podróżująca osoba, także niemowlę, potrzebuje własnej wizy i własnego uprawnionego paszportu.",
      },
      {
        q: "Co w przypadku podróży z drugim paszportem?",
        a: "Wiza jest przypisana do paszportu, na który złożono wniosek. Podróż z innym paszportem wymaga ponownego wniosku. Dlatego zawsze należy mieć przy sobie ten sam paszport, który podano we wniosku.",
      },
    ],
  },
  cta: {
    h2: "Złóż wniosek o eVisitor",
    p: "Wniosek jest bezpłatny i składa się go na stronie Department of Home Affairs. Jesteśmy niezależnym przewodnikiem i nie możemy złożyć wniosku w czyimkolwiek imieniu.",
    button: "Przejdź na oficjalną stronę eVisitor",
  },
  footer: {
    disclaimer:
      "To niezależny przewodnik. Nie jest powiązany z rządem Australii ani z Department of Home Affairs i nie składamy wniosków. eVisitor jest bezpłatny – wniosek należy zawsze składać na stronie oficjalnej.",
  },
  ui: {
    updated: "Stan na",
    backToTop: "Do góry",
    languages: "Język",
    articles: "Inne tematy",
    readMore: "Czytaj dalej",
    updatedLabel: "17 sierpnia 2026",
  },
  pages: [
    {
      slug: "czym-jest-evisitor",
      title: "Czym jest wiza eVisitor (subclass 651)?",
      description:
        "eVisitor to prawdziwa wiza, a nie zezwolenie na podróż. Kto ją otrzymuje, co pozwala robić i gdzie są jej granice.",
      added: "2026-12-19",
      blocks: [
        { h2: "Wiza, a nie odpowiednik ESTA" },
        {
          p: "eVisitor (subclass 651) to pełnoprawna australijska wiza turystyczno-biznesowa, wydawana elektronicznie i powiązana z paszportem. Nie ma ani naklejki, ani stempla. Porównanie z amerykańskim ESTA czy nowozelandzkim NZeTA wprowadza w błąd: tamte są zezwoleniami na podróż, a eVisitor jest wizą.",
        },
        {
          p: `Polska należy do ${F.eligibleCountries} krajów, dla których przewidziano tę wizę. Posiadacz jednego z tych paszportów składa wniosek o eVisitor – i płaci za niego ${F.fee}.`,
        },
        { h2: "Co jest dozwolone" },
        {
          ul: [
            "Turystyka, odwiedziny rodziny i znajomych",
            "Wizyty służbowe: negocjacje, targi, konferencje",
            `Nauka lub kształcenie do ${F.studyMonths} miesięcy`,
            "Dowolna liczba wjazdów w okresie ważności",
          ],
        },
        { h2: "Co jest niedozwolone" },
        {
          ul: [
            "Praca dla australijskiego pracodawcy",
            "Sprzedaż towarów lub usług klientom w Australii",
            "Leczenie jako cel podróży",
            `Pobyt dłuższy niż ${F.stayMonths} miesiące przy jednym wjeździe`,
          ],
        },
        {
          note: "Kto chce pracować, potrzebuje innej wizy. eVisitor nie można później przekształcić w wizę pracowniczą.",
        },
        { h2: "Warunek: pobyt poza Australią" },
        {
          p: "Zarówno w chwili składania wniosku, jak i przyznania wizy trzeba przebywać poza Australią. Na terenie Australii nie można ani złożyć wniosku o eVisitor, ani go przedłużyć.",
        },
      ],
    },
    {
      slug: "evisitor-koszt",
      title: "Ile naprawdę kosztuje eVisitor?",
      description:
        "Urząd nie pobiera żadnej opłaty. Dlaczego mimo to wszędzie widać ceny i jak rozpoznać stronę oficjalną.",
      added: "2026-12-19",
      blocks: [
        { h2: "Odpowiedź: nic" },
        {
          p: `Department of Home Affairs nie pobiera za eVisitor żadnej opłaty: ${F.fee}. Nie ma też opłaty serwisowej ani manipulacyjnej. Do złożenia wniosku karta kredytowa nie jest potrzebna.`,
        },
        { h2: "Dlaczego więc wszędzie widać ceny?" },
        {
          p: "Kwota podawana w internecie za eVisitor to wynagrodzenie pośrednika za wypełnienie formularza. Wiza nie zostanie przez to przyznana szybciej ani pewniej. Takie strony nie są zakazane, ale płaci się za coś, co można samodzielnie załatwić w kilka minut.",
        },
        { h2: "Łatwo pomylić: ETA jest płatna" },
        {
          p: `Osoby bez żadnego z ${F.eligibleCountries} uprawnionych paszportów potrzebują zamiast eVisitor wizy ETA (subclass 601). Kosztuje ona ${F.etaFee} i składa się ją wyłącznie przez aplikację. Ceny podawane w sieci często dotyczą ETA – a nie wizy dla polskiego paszportu.`,
        },
        {
          note: "W skrócie: polski paszport → eVisitor → bezpłatnie. Kto podaje cenę, ma na myśli albo usługę pośrednika, albo inną wizę.",
        },
        { h2: "Jak rozpoznać stronę oficjalną" },
        {
          ul: [
            "Adres kończy się na immi.homeaffairs.gov.au",
            "Nie jest wymagana żadna płatność",
            "Nie ma reklam ani przyspieszonego rozpatrzenia za dopłatą",
          ],
        },
      ],
    },
    {
      slug: "evisitor-dokumenty",
      title: "Jakie dokumenty są potrzebne do wniosku?",
      description:
        "Do eVisitor nie jest potrzebne ani zdjęcie, ani dane płatnicze. O co faktycznie pyta formularz i które odpowiedzi wywołują dodatkowe pytania.",
      added: "2026-12-19",
      blocks: [
        { h2: "Bez zdjęcia, bez danych płatniczych" },
        {
          p: "To najbardziej widoczna różnica w porównaniu z innymi zezwoleniami na podróż: do eVisitor nie trzeba przesyłać zdjęcia paszportowego ani podawać karty kredytowej. Oba elementy odpadają, ponieważ wiza jest bezpłatna i przyznawana wyłącznie na podstawie danych.",
        },
        { h2: "Co warto mieć pod ręką" },
        {
          ul: [
            "Paszport: numer, data wydania i data ważności, państwo wydające",
            "Dane osobowe zapisane dokładnie tak jak w paszporcie",
            "Adres e-mail, do którego jest dostęp również w podróży",
            "Informacje o celu pobytu i przybliżonym terminie podróży",
          ],
        },
        { h2: "Pytania, przy których pojawiają się trudności" },
        {
          p: "Formularz pyta także o zdrowie i karalność. Wskazanie czegoś w tych punktach – na przykład przebytej gruźlicy lub wyroku skazującego – nie oznacza automatycznie odmowy, ale urząd może zażądać dokumentów. Wtedy rozpatrzenie trwa dłużej niż zwykłe kilka minut.",
        },
        {
          note: "Nieprawdziwe odpowiedzi są większym ryzykiem niż sama okoliczność. Ujawniona przeszłość rzadziej prowadzi do odmowy niż zatajona.",
        },
        { h2: "Dokładne przepisanie nazwiska" },
        {
          p: "Polskie znaki diakrytyczne i nazwiska dwuczłonowe to najczęstsze źródło błędów. Pisownię należy przepisać dokładnie ze strefy odczytu maszynowego paszportu – tam litery takie jak Ł czy Ą są zapisane bez znaków diakrytycznych. Jeśli nazwisko się różni, wiza może nie zostać odnaleziona podczas odprawy.",
        },
      ],
    },
    {
      slug: "evisitor-czas-rozpatrzenia",
      title: "Jak długo trwa rozpatrzenie wniosku?",
      description:
        "Zwykle minuty, czasem dni. Co opóźnia rozpatrzenie i dlaczego nie istnieje płatny tryb ekspresowy.",
      added: "2026-12-19",
      blocks: [
        { h2: "Zazwyczaj bardzo szybko" },
        {
          p: `Większość wniosków jest weryfikowana automatycznie, a decyzja zapada w ciągu kilku minut. Urząd podaje jako typowy czas ${DECISION}. Nie jest to gwarancja – to wartość wynikająca z doświadczenia.`,
        },
        { h2: "Co wydłuża rozpatrzenie" },
        {
          ul: [
            "Odpowiedzi dotyczące zdrowia lub karalności, które wymagają ręcznej weryfikacji",
            "Rozbieżności między wnioskiem a danymi w paszporcie",
            "Paszport, którego ważność wkrótce się kończy",
            "Wcześniejsze odmowy wizy australijskiej",
          ],
        },
        { h2: "Płatny tryb ekspresowy nie istnieje" },
        {
          p: "Żaden pośrednik nie może przyspieszyć przyznania wizy. Kto sprzedaje przyspieszone rozpatrzenie za dopłatą, sprzedaje coś, czego urząd nie oferuje. Kolejności weryfikacji nie da się kupić.",
        },
        {
          note: `Mimo to warto zostawić zapas czasu: wniosek najlepiej złożyć, gdy tylko termin podróży jest znany, a nie w dniu wylotu. Wiza jest ważna ${F.validMonths} miesięcy – wczesny wniosek nic nie kosztuje.`,
        },
      ],
    },
    {
      slug: "evisitor-sprawdzenie-statusu",
      title: "Sprawdzenie statusu: czy wiza została przyznana?",
      description:
        "Jak sprawdzić status eVisitor, gdy nie przychodzi e-mail – i gdzie nigdy nie należy wpisywać numeru paszportu.",
      added: "2026-12-19",
      blocks: [
        { h2: "Potwierdzenie przychodzi e-mailem" },
        {
          p: "Po przyznaniu wizy potwierdzenie trafia na podany adres. Nie ma dokumentu do wydrukowania i nikt go nie wymaga: wiza jest elektronicznie powiązana z paszportem i jest automatycznie sprawdzana podczas odprawy.",
        },
        { h2: "Gdy e-mail nie przychodzi" },
        {
          ul: [
            "Sprawdzić folder spam i oferty",
            "Upewnić się, że adres we wniosku nie zawierał literówki",
            "Sprawdzić status bezpośrednio w VEVO (Visa Entitlement Verification Online)",
          ],
        },
        { h2: "VEVO to oficjalna droga" },
        {
          p: "VEVO to bezpłatna usługa informacyjna australijskiego urzędu. Pozwala sprawdzić, czy i jaka wiza jest zapisana dla danego paszportu. Z tej samej bazy danych korzystają linie lotnicze.",
        },
        {
          note: "Numer paszportu należy wpisywać wyłącznie na stronach kończących się na homeaffairs.gov.au. Płatne „sprawdzanie statusu” u zewnętrznych firm nie jest potrzebne.",
        },
      ],
    },
    {
      slug: "evisitor-najczestsze-pytania",
      title: "Najczęstsze pytania o eVisitor",
      description:
        "Krótkie odpowiedzi na pytania zadawane najczęściej przed podróżą do Australii.",
      added: "2026-12-19",
      blocks: [
        { h2: "Czy obywatel Polski w ogóle potrzebuje wizy?" },
        {
          p: "Tak. Australia nie przewiduje bezwizowego wjazdu dla turystów. Także przy przesiadce z opuszczeniem strefy tranzytowej potrzebna jest wiza. Dla polskich paszportów przewidziano eVisitor.",
        },
        { h2: "Czy trzeba drukować wizę?" },
        {
          p: "Nie. Wiza jest elektronicznie powiązana z paszportem. Wiele osób i tak zabiera e-mail z potwierdzeniem – nie zaszkodzi, ale nie jest to wymagane.",
        },
        { h2: "Mam nowy paszport. Czy wiza nadal obowiązuje?" },
        {
          p: "Tak, pod warunkiem powiązania z nią nowego paszportu. W tym celu należy zaktualizować dane paszportu w ImmiAccount (Update details → Change of passport details). Według Department of Home Affairs nowy paszport zostaje powiązany z istniejącym eVisitor w ciągu 3 dni roboczych. Nowy wniosek o eVisitor nie jest potrzebny. Tylko posiadacze ETA (subclass 601) muszą złożyć nowy wniosek na nowy paszport.",
        },
        { h2: "Mam dwa obywatelstwa. Który paszport się liczy?" },
        {
          p: "Ten, z którym następuje wjazd. Wniosek należy złożyć właśnie na ten paszport i z nim podróżować.",
        },
        { h2: "Czy można przedłużyć wizę na miejscu?" },
        {
          p: `Nie. eVisitor nie można ani przedłużyć, ani ponownie o niego wnioskować na terenie Australii. Kto chce zostać dłużej niż ${F.stayMonths} miesiące, potrzebuje innej wizy – i musi to wyjaśnić odpowiednio wcześnie.`,
        },
        { h2: "Czy ubezpieczenie podróżne jest obowiązkowe?" },
        {
          p: "Nie dla wizy. Australia nie wymaga dowodu ubezpieczenia. Ponieważ opieka medyczna dla odwiedzających jest droga, ubezpieczenie jest jednak zdecydowanie zalecane.",
        },
      ],
    },
    {
      slug: "o-serwisie",
      title: "O serwisie i dane wydawcy",
      description:
        "Informacje o wydawcy tego niezależnego przewodnika po australijskiej wizie eVisitor oraz uwagi dotyczące treści i odpowiedzialności.",
      added: "2026-12-19",
      blocks: [
        { h2: "Kto prowadzi tę stronę" },
        {
          p: "Ta strona to niezależny, redakcyjny przewodnik po australijskiej wizie eVisitor (subclass 651). Nie jest prowadzona przez żaden urząd i nie ma powiązań z rządem Australii ani z Department of Home Affairs.",
        },
        {
          p: "Wydawca: MediaX Co., Ltd. (Japonia). Zapytania prosimy kierować na adres webmaster@mediax.biz.",
        },
        { h2: "Czego nie robimy" },
        {
          ul: [
            "Nie składamy wniosków wizowych i nie przyjmujemy wniosków.",
            "Nie pobieramy opłat za informacje zamieszczone na tej stronie.",
            "Nie udzielamy porad prawnych ani imigracyjnych.",
          ],
        },
        { h2: "Treść i aktualność" },
        {
          p: "Wszystkie informacje opierają się na publikacjach Department of Home Affairs według podanej daty sprawdzenia. Przepisy imigracyjne się zmieniają; rozstrzygające są zawsze informacje na stronie oficjalnej. W razie znalezienia błędu prosimy o wiadomość – poprawimy go.",
        },
        {
          note: "Przy podejmowaniu decyzji dotyczących podróży informacje należy zawsze sprawdzić na immi.homeaffairs.gov.au.",
        },
      ],
    },
    {
      slug: "polityka-prywatnosci",
      title: "Polityka prywatności",
      description:
        "Jakie dane zbiera ta strona, w jakim celu i jakie prawa przysługują na podstawie RODO.",
      added: "2026-12-19",
      blocks: [
        { h2: "W skrócie" },
        {
          p: "Ta strona jest statycznym serwisem informacyjnym. Nie wymagamy rejestracji, nie sprzedajemy produktów i nie pytamy o dane paszportowe. Dane osobowe są przetwarzane wyłącznie w zakresie technicznie niezbędnym do działania strony.",
        },
        { h2: "Logi serwera" },
        {
          p: "Strona jest udostępniana za pośrednictwem Cloudflare Pages. Przy jej wyświetleniu dostawca przetwarza technicznie niezbędne dane, takie jak adres IP, data i godzina, otwierany adres oraz informacje o przeglądarce i systemie operacyjnym. Dane te służą bezpiecznemu działaniu strony i ochronie przed atakami.",
        },
        { h2: "Pliki cookie i analityka" },
        {
          p: "Nie używamy reklamowych plików cookie i nie osadzamy skryptów śledzących podmiotów zewnętrznych. Jeśli w przyszłości zostanie dodany pomiar ruchu, poinformujemy o tym w tym miejscu, zanim zostanie uruchomiony.",
        },
        { h2: "Linki zewnętrzne" },
        {
          p: "Zamieszczamy linki do oficjalnych stron australijskich urzędów. Za treść stron, do których prowadzą linki, odpowiadają ich operatorzy; obowiązują tam ich własne zasady ochrony danych.",
        },
        { h2: "Przysługujące prawa" },
        {
          ul: [
            "Dostęp do informacji o przetwarzanych danych osobowych",
            "Sprostowanie nieprawidłowych danych",
            "Usunięcie danych, o ile nie istnieje obowiązek ich przechowywania",
            "Ograniczenie przetwarzania i sprzeciw",
            "Skarga do organu nadzorczego ds. ochrony danych",
          ],
        },
        {
          p: "W sprawach dotyczących ochrony danych można się z nami skontaktować pod adresem webmaster@mediax.biz.",
        },
      ],
    },
    {
      slug: "regulamin",
      title: "Regulamin",
      description:
        "Warunki korzystania z tego niezależnego przewodnika po australijskiej wizie eVisitor.",
      added: "2026-12-19",
      blocks: [
        { h2: "Cel strony" },
        {
          p: "Treści tej strony służą ogólnej informacji o australijskiej wizie eVisitor. Nie stanowią porady prawnej ani imigracyjnej i nie tworzą stosunku zlecenia.",
        },
        { h2: "Brak obsługi wniosków" },
        {
          p: "Nie jesteśmy pośrednikiem ani urzędem. Wnioski składa się wyłącznie na oficjalnej stronie Department of Home Affairs. Nie otrzymujemy wniosków, opłat ani danych paszportowych.",
        },
        { h2: "Odpowiedzialność" },
        {
          p: "Dokładamy starań, aby informacje były starannie sprawdzone i aktualne, nie możemy jednak zagwarantować ich kompletności i poprawności. Za szkody wynikające z korzystania z tych informacji odpowiadamy wyłącznie w przypadku winy umyślnej lub rażącego niedbalstwa.",
        },
        { h2: "Prawa autorskie" },
        {
          p: "Teksty i szata graficzna tej strony są chronione prawem autorskim. Kopiowanie całych stron bez zgody jest niedozwolone; krótkie cytaty z podaniem źródła i linkiem są mile widziane.",
        },
        { h2: "Zmiany" },
        {
          p: "Możemy zmieniać niniejszy regulamin, jeśli zmieni się strona lub wymogi prawne. Obowiązuje wersja opublikowana na tej stronie.",
        },
      ],
    },
  ],
  articles: [
    {
      slug: "evisitor-wniosek-krok-po-kroku",
      title: "Wniosek o eVisitor krok po kroku: oficjalny formularz",
      description:
        "Od konta ImmiAccount do e-maila z potwierdzeniem: jakich danych wymaga oficjalny formularz eVisitor i na czym wnioski najczęściej się zatrzymują.",
      added: "2026-12-19",
      blocks: [
        {
          p: `Wniosek o eVisitor (subclass 651) składa się w całości online na stronie Department of Home Affairs. Kosztuje ${F.fee}. Potrzebne są ważny paszport, adres e-mail i około piętnastu minut.`,
        },
        { h2: "1. Założenie konta ImmiAccount" },
        {
          p: "Wszystkie wnioski składa się przez konto użytkownika o nazwie ImmiAccount. Należy je założyć na adres e-mail używany na stałe: decyzja zostanie wysłana właśnie na ten adres.",
        },
        { h2: "2. Dane osobowe i dane paszportu" },
        {
          p: "Imię i nazwisko, numer paszportu, datę wydania i datę ważności należy przepisać dokładnie tak, jak widnieją w paszporcie – łącznie z łącznikami. Rozbieżności to najczęstsza przyczyna dodatkowych pytań.",
        },
        {
          ul: [
            "Paszport musi być ważny w chwili składania wniosku.",
            "Wiza zostaje przypisana do tego jednego paszportu.",
            "W przypadku nowego paszportu wystarczy zaktualizować jego dane w ImmiAccount; nowy wniosek nie jest potrzebny.",
          ],
        },
        { h2: "3. Zdrowie i karalność" },
        {
          p: "Formularz zawiera pytania o gruźlicę, planowane leczenie w Australii i wyroki skazujące. Należy odpowiadać zgodnie z prawdą: nieprawdziwe odpowiedzi prowadzą do odmowy i mogą obciążyć przyszłe wnioski.",
        },
        {
          note: "Proste wnioski są często rozpatrywane automatycznie. Gdy któraś odpowiedź wymaga weryfikacji, może to potrwać znacznie dłużej – dlatego nie warto składać wniosku tuż przed wylotem.",
        },
        { h2: "4. Wysłanie i oczekiwanie na decyzję" },
        {
          p: `Po wysłaniu wniosku w ImmiAccount pojawia się potwierdzenie. Wiele decyzji zapada w czasie ${DECISION}. Zawiadomienie o przyznaniu wizy warto zachować, nawet jeśli nie jest wymagane przy odprawie – to najprostszy dowód w razie pytań.`,
        },
        { h2: "Na czym wnioski się zatrzymują" },
        {
          ul: [
            "Składanie wniosku z terenu Australii – to niemożliwe.",
            "Literówki w numerze paszportu.",
            "Literówka w adresie e-mail, przez którą decyzja nigdy nie dociera.",
            "Płatni pośrednicy wypełniający formularz, którzy pobierają opłatę, choć wiza jest bezpłatna.",
          ],
        },
      ],
    },
    {
      slug: "evisitor-czy-eta",
      title: "eVisitor czy ETA? Jaka wiza dla jakiego paszportu",
      description: `Australia ma dwie elektroniczne wizy dla odwiedzających. eVisitor jest bezpłatny i przeznaczony dla paszportów europejskich, ETA kosztuje ${F.etaFee} i jest dostępna tylko przez aplikację.`,
      added: "2026-12-19",
      blocks: [
        {
          p: "Na krótkie podróże Australia wydaje dwie elektroniczne wizy, które łatwo pomylić. Różnica nie wynika z celu podróży, lecz z obywatelstwa.",
        },
        { h2: "eVisitor (subclass 651)" },
        {
          ul: [
            `Dla paszportów ${F.eligibleCountries} krajów europejskich, w tym Polski`,
            `Opłata: ${F.fee}`,
            `Ważność ${F.validMonths} miesięcy, pobyt do ${F.stayMonths} miesięcy przy każdym wjeździe`,
            "Wniosek przez stronę internetową (ImmiAccount) – nie ma do tego aplikacji",
          ],
        },
        { h2: "ETA (subclass 601)" },
        {
          ul: [
            "Dla paszportów takich krajów jak Japonia, USA, Kanada, Singapur, Malezja, Korea Południowa",
            `Opłata: ${F.etaFee}`,
            "Wniosek wyłącznie przez oficjalną aplikację, która odczytuje chip w paszporcie",
            "Ważność i długość pobytu w zasadzie odpowiadają eVisitor",
          ],
        },
        { h2: "Co to oznacza w praktyce" },
        {
          p: "Z polskim paszportem składa się wniosek o eVisitor i nic się nie płaci. Jeśli wspólnie podróżuje osoba z paszportem spoza Europy, potrzebuje ona ETA, a więc smartfona z NFC – warto to uwzględnić przy wspólnej rezerwacji.",
        },
        {
          note: `Osoby nieuprawnione do żadnej z tych wiz potrzebują płatnej wizy turystycznej (subclass 600). Stan na 17 sierpnia 2026.`,
        },
      ],
    },
    {
      slug: "evisitor-waznosc-i-pobyt",
      title: "Ważność, długość pobytu i wielokrotne wjazdy",
      description: `Jak ${F.validMonths} miesięcy ważności ma się do ${F.stayMonths} miesięcy pobytu przy każdym wjeździe – z przykładami dla dłuższych podróży.`,
      added: "2026-12-19",
      blocks: [
        {
          p: `W przypadku eVisitor często myli się dwa okresy: ważność wizy (${F.validMonths} miesięcy) i dozwoloną długość jednego pobytu (${F.stayMonths} miesiące).`,
        },
        { h2: "Ważność" },
        {
          p: `Wiza jest ważna ${F.validMonths} miesięcy od dnia przyznania – a nie od wjazdu. Jeśli paszport straci ważność wcześniej, z wizy można korzystać tylko do końca ważności paszportu.`,
        },
        { h2: "Pobyt" },
        {
          p: `Każdy pojedynczy pobyt może trwać do ${F.stayMonths} miesięcy. W okresie ważności można wjeżdżać dowolnie często, o ile każdy pobyt mieści się w tym limicie.`,
        },
        { h2: "Przykład dłuższej podróży" },
        {
          ul: [
            "Przyznanie w marcu: wiza jest ważna do marca następnego roku.",
            `Wjazd w kwietniu, pobyt do lipca – to ${F.stayMonths} miesiące, czyli górna granica.`,
            "Wyjazd do Nowej Zelandii, a następnie ponowny wjazd do Australii: liczenie zaczyna się od nowa.",
          ],
        },
        {
          note: "Krótkie wyjazdy i ponowne wjazdy wyłącznie w celu „wyzerowania” limitu zwracają uwagę podczas kontroli granicznej. O wjeździe i dozwolonej długości pobytu decyduje w każdym przypadku indywidualnie Australian Border Force.",
        },
        { h2: "Jeśli planowany jest dłuższy pobyt" },
        {
          p: "Przedłużenie eVisitor na terenie Australii nie jest przewidziane. Kto chce zostać dłużej, musi złożyć wniosek o inną wizę – z reguły spoza Australii.",
        },
      ],
    },
  ],
};
