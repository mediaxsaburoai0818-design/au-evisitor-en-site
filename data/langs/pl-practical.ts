import { FACTS as F } from "./_schema";
import type { PracticalPack } from "./_schema";

/**
 * ポーランド語 – 入国後の実用ページ（data/pages-practical.ts / de-practical.ts の翻訳、2026-12-19）。
 * 読者: ポーランド旅券の保有者（eVisitor 対象国＝申請可）。文体: 丁寧・非人称（Pan/Pani を避けた中立形）。
 * ⚠️ 数値は F 経由のみ。事実は変えず言語だけ変える。
 * ⚠️ ポーランドは豪州と Reciprocal Health Care Agreement を結んでいない（対象11か国に含まれない）→ 健康ページの結論は「協定なし＝旅行保険を推奨」。
 * ⚠️ ドイツ/オーストリア/スイス固有の記述は削除・中立化済み。IPC 見本・SmartGate 画面の言語一覧にポーランド語は無い（英語原文どおり、追記しない）。
 */

const CHECKED = "12 października 2026";
/** Data weryfikacji stron dodanych 2026-11-15 (po angielsku: 15 November 2026) */
const CHECKED_NOV = "15 listopada 2026";
/** Zapis po polsku = F.seqFlatFare („50 cent”) */
const SEQ_FLAT_FARE = "50 centów";
/** Polski zapis dziesiętny limitu alkoholu we krwi (z F.bacLimit) */
const BAC = String(F.bacLimit).replace(".", ",");
const ADDED = "2026-12-19";

export const plPractical: PracticalPack = {
  ui: { faq: "Najczęstsze pytania", source: "Źródło", related: "Powiązane tematy" },
  articles: [
    {
      slug: "przylot-do-australii",
      enSlug: "arriving-in-australia",
      added: ADDED,
      title: "Przylot do Australii: praktyczny poradnik dla podróżnych z eVisitor",
      description:
        "Wiza pozwala wejść na pokład samolotu. Co dalej – SmartGate, gotówka, zwrot podatku, zdrowie, prowadzenie auta, nagłe wypadki – sprawdzone w źródłach urzędowych.",
      checked: CHECKED,
      practical: false,
      related: ["smartgate-australia", "pieniadze-i-napiwki", "opieka-zdrowotna-australia"],
      blocks: [
        {
          p: `eVisitor (albo ETA, jeśli danego paszportu nie ma na liście eVisitor) odpowiada tylko na jedno pytanie: czy można pojechać do Australii i za każdym razem zostać tam do ${F.stayMonths} miesięcy. Nie mówi nic o tym, co dzieje się na lotnisku, co wolno przywieźć, jak płacić ani co robić, gdy coś pójdzie nie tak. Tym zajmują się te strony. Każda z nich została sprawdzona w źródłach właściwego urzędu australijskiego i zawiera do niego odnośnik.`,
        },
        { h2: "Na granicy" },
        { links: ["lotniska-w-australii", "smartgate-australia", "pytania-na-granicy", "bioasekuracja-australia", "limity-celne-australia", "zabieranie-lekow", "tranzyt-przez-australie"] },
        { h2: "Pieniądze" },
        { links: ["pieniadze-i-napiwki", "zwrot-podatku-trs"] },
        { h2: "W drodze i pod telefonem" },
        { links: ["transport-publiczny", "jazda-samochodem-w-australii", "telefon-i-karta-sim", "gniazdka-i-napiecie", "swieta-w-australii"] },
        { h2: "Zdrowie i bezpieczeństwo" },
        { links: ["opieka-zdrowotna-australia", "numery-alarmowe-australia", "palenie-e-papierosy-alkohol"] },
        { h2: "Lot powrotny" },
        { links: ["plyny-w-bagazu-podrecznym", "evisitor-waznosc-i-pobyt", "wyjazd-i-ponowny-wjazd"] },
        {
          note: "W Australii nie ma ogólnokrajowego systemu komunikacji miejskiej – każde miasto ma własną kartę i własne zasady taryfowe. Nasza strona o transporcie publicznym obejmuje Sydney, południowo-wschodni Queensland i Perth. Informacji o Melbourne, Adelaide i innych miastach należy szukać u przewoźnika lub urzędu transportu danego miasta.",
        },
      ],
    },
    {
      slug: "smartgate-australia",
      enSlug: "smartgate-australia",
      added: ADDED,
      title: `SmartGate w Australii: kto może z niego korzystać (od ${F.smartgateMinAge} lat) i czego nadal potrzeba`,
      description: `Bramki SmartGate przy przylocie są w ramach testu ABF dostępne dla podróżnych od ${F.smartgateMinAge} lat z każdym ważnym paszportem. Papierowa karta przylotu nadal obowiązuje.`,
      checked: CHECKED,
      practical: true,
      related: ["przylot-do-australii", "zabieranie-lekow", "plyny-w-bagazu-podrecznym"],
      blocks: [
        {
          p: `SmartGate to automatyczne bramki kontroli paszportowej Australian Border Force (ABF) na dużych międzynarodowych lotniskach Australii. Przy przylocie bramka odczytuje paszport, robi zdjęcie i porównuje z nim twarz podróżnego. Jeśli wszystko się zgadza, drukuje bilet i można iść dalej.`,
        },
        { h2: "Kto może korzystać z bramek SmartGate przy przylocie" },
        {
          ul: [
            "Podróżny ma ważny paszport",
            `Podróżny ma co najmniej ${F.smartgateMinHeight} wzrostu`,
            `Podróżny ma ukończone ${F.smartgateMinAge} lat`,
            `Dzieci poniżej ${F.smartgateAccompanyUnder} lat muszą być pod opieką rodzica lub opiekuna prawnego`,
          ],
        },
        {
          p: `Do niedawna potrzebny był paszport elektroniczny (z symbolem chipu na okładce). ABF testuje obecnie bramki SmartGate przy przylocie dla wszystkich paszportów, więc może zadziałać także paszport bez chipu. ABF nie publikuje listy obywatelstw: powyższe kryteria dotyczą paszportu i podróżnego, a nie państwa, które wydało paszport.`,
        },
        {
          note: `eVisitor i SmartGate to dwie różne rzeczy. Wiza pozwala wejść na pokład i wjechać do kraju; SmartGate to jedynie sposób, w jaki sprawdzany jest paszport. Skorzystanie z bramki nie zmienia warunków wizy.`,
        },
        { h2: "Incoming Passenger Card nadal obowiązuje" },
        {
          p: `Większość pasażerów musi wypełnić papierową kartę przylotu, Incoming Passenger Card (IPC). Rozdaje się ją w samolocie lub w terminalu i wypełnia po angielsku. ABF publikuje przetłumaczone karty wzorcowe w kilku językach, aby ułatwić zrozumienie pytań, ale kartę oddawaną na granicy wypełnia się po angielsku.`,
        },
        {
          p: `Przy wyjściu bilet ze SmartGate i Incoming Passenger Card oddaje się funkcjonariuszowi Border Force lub kontroli bioasekuracji. Cyfrową alternatywą jest Australia Travel Declaration: według ABF (stan na 15 listopada 2026) jej formularz internetowy jest dostępny tylko dla lotów przylatujących na Western Sydney International Airport; osoby przylatujące na inne lotnisko w Australii nie powinny go wypełniać. Warto sprawdzić stronę ABF dla swojego lotniska przylotu.`,
        },
        { source: { label: "Australian Border Force — Australia Travel Declaration", url: "https://www.abf.gov.au/entering-and-leaving-australia/australia-travel-declaration" } },
        { h2: "Języki na ekranach" },
        {
          p: `Ekrany bramek SmartGate przy przylocie są po angielsku, z ${F.smartgateArrivalLanguages} innymi językami do wyboru, w tym niemieckim, niderlandzkim, francuskim, włoskim, hiszpańskim, koreańskim oraz chińskim uproszczonym i tradycyjnym. Bramki SmartGate przy wylocie wyświetlają angielski, japoński, koreański i mandaryński.`,
        },
        { h2: "Przy wylocie" },
        {
          p: `Wszyscy podróżni z ważnym paszportem odczytywanym maszynowo mogą korzystać z bramek SmartGate przy wylocie. Nie dotyczy to sytuacji, gdy podróżuje się z kimś, kto potrzebuje pomocy, aby wykonać polecenia – na przykład z niemowlęciem lub małym dzieckiem.`,
        },
        { source: { label: "Australian Border Force (ABF) — Kto może korzystać z bramek SmartGate przy przylocie", url: "https://www.abf.gov.au/entering-and-leaving-australia/smartgate/arrivals/who-can-use-smartgates" } },
        { source: { label: "Australian Border Force (ABF) — SmartGate przy wylocie", url: "https://www.abf.gov.au/entering-and-leaving-australia/smartgate/departures" } },
        { source: { label: "Australian Border Force (ABF) — Incoming Passenger Card", url: "https://www.abf.gov.au/entering-and-leaving-australia/crossing-the-border/at-the-border/incoming-passenger-card-(ipc)" } },
      ],
      faq: [
        {
          q: "Czy obywatele Polski mogą korzystać z SmartGate?",
          a: `ABF nie publikuje listy obywatelstw. Bramki SmartGate przy przylocie są dostępne dla podróżnych z ważnym paszportem, którzy mają co najmniej ${F.smartgateMinAge} lat i ${F.smartgateMinHeight} wzrostu; ABF testuje obecnie bramki dla wszystkich paszportów.`,
        },
        {
          q: "Czy Incoming Passenger Card jest potrzebna, jeśli korzystam z SmartGate?",
          a: "Tak. Bilet ze SmartGate oddaje się przy wyjściu razem z wypełnioną Incoming Passenger Card. Kartę trzeba wypełnić po angielsku.",
        },
        {
          q: "Czy pięcioletnie dziecko może skorzystać z SmartGate?",
          a: `Nie. Aby korzystać z bramek SmartGate przy przylocie, podróżny musi mieć co najmniej ${F.smartgateMinAge} lat. Rodziny z młodszymi dziećmi są odprawiane przez funkcjonariusza.`,
        },
      ],
    },
    {
      slug: "plyny-w-bagazu-podrecznym",
      enSlug: "airport-security-liquids",
      added: ADDED,
      title: `Płyny na lotach z Australii: zasada ${F.lagsContainer} i limit proszków`,
      description: `Loty międzynarodowe z Australii: płyny, aerozole i żele w pojemnikach do ${F.lagsContainer} w przezroczystej torebce. Ograniczone są również proszki.`,
      checked: CHECKED,
      practical: true,
      related: ["zwrot-podatku-trs", "zabieranie-lekow", "przylot-do-australii"],
      blocks: [
        {
          p: `Australia ogranicza płyny, aerozole, żele i niektóre proszki w bagażu podręcznym na lotach międzynarodowych. Limity nie dotyczą bagażu rejestrowanego ani większości lotów krajowych.`,
        },
        { h2: "Kiedy obowiązują limity" },
        {
          ul: [
            "Przy wylocie z Australii lotem międzynarodowym",
            "Przy przesiadce w Australii w podróży z jednego kraju do innego",
            "Na krajowym odcinku lotu, który startuje z terminalu międzynarodowego w Australii",
            "Przed wejściem na pokład lotu do Australii w ostatnim porcie przed Australią",
          ],
        },
        { h2: "Płyny, aerozole i żele" },
        {
          ul: [
            `Każdy pojemnik może mieć najwyżej ${F.lagsContainer} (lub 100 g) – większy pojemnik jest niedozwolony, nawet jeśli jest napełniony tylko częściowo`,
            `Wszystkie pojemniki muszą zmieścić się w przezroczystej, wielokrotnie zamykanej plastikowej torebce, której cztery boki mierzą łącznie najwyżej ${F.lagsBagPerimeterCm} cm (na przykład 20 × 20 cm)`,
            "Jedna torebka na osobę; można nieść torebki osób pozostających pod opieką, także dzieci",
            "Aerozole muszą mieć nasadkę lub blokadę",
          ],
        },
        {
          p: `Produkty do smarowania i miękka żywność liczą się jako płyny lub żele. Oficjalna lista wymienia Vegemite, masło orzechowe, miód i jogurt – pamiątki, na których podróżni często „wpadają” podczas kontroli.`,
        },
        { h2: "Proszki" },
        {
          p: `Proszki nieorganiczne – takie jak sól, peelingi solne, piasek i niektóre talki – muszą być w pojemnikach do ${F.powderLimit}, a łączna ilość na osobę nie może przekroczyć ${F.powderLimit}. Proszki organiczne, takie jak mleko modyfikowane, kawa, odżywki białkowe, mąka, przyprawy i cukier, nie są ograniczone. Może być konieczne pokazanie proszków osobno podczas kontroli.`,
        },
        { h2: "Wyjątki" },
        {
          ul: [
            "Produkty dla niemowląt w rozsądnej ilości",
            "Leki na receptę i bez recepty potrzebne w czasie lotu – może być wymagany dowód, np. zaświadczenie lekarskie",
            "Urządzenia medyczne i sprzęt medyczny",
          ],
        },
        { h2: "Strefa wolnocłowa" },
        {
          p: `Płyny kupione w sklepach wolnocłowych na lotnisku muszą pozostać w zaplombowanej torbie zabezpieczającej, w którą zostały zapakowane, razem z dowodem zakupu.`,
        },
        { source: { label: "Department of Home Affairs (TravelSECURE) — Co wolno, a czego nie wolno zabrać", url: "https://www.homeaffairs.gov.au/about-us/what-we-do/travelsecure/security-screening-at-airports/what-you-can-and-cant-bring" } },
      ],
      faq: [
        {
          q: "Czy limity płynów obowiązują także na lotach krajowych w Australii?",
          a: "Na większości lotów krajowych nie. Obowiązują jednak na krajowym odcinku lotu, który startuje z terminalu międzynarodowego.",
        },
        {
          q: "Czy mogę zabrać słoik Vegemite w bagażu podręcznym?",
          a: `Tylko w pojemniku do ${F.lagsContainer} w torebce na płyny. Większe słoiki należy włożyć do bagażu rejestrowanego.`,
        },
        {
          q: "Czy mleko modyfikowane jest ograniczone?",
          a: "Mleko modyfikowane w proszku to proszek organiczny i nie jest ograniczone. Produkty dla niemowląt w rozsądnej ilości są zwolnione z limitów płynów.",
        },
      ],
    },
    {
      slug: "pieniadze-i-napiwki",
      enSlug: "money-and-tipping",
      added: ADDED,
      title: "Pieniądze w Australii: gotówka, opłaty za płatność kartą, GST i napiwki",
      description: `Ceny zawierają ${F.gstPercent}% GST, dopłaty za płatność kartą są zakazane od 1 października 2026, napiwki są dobrowolne. Gotówkę od ${F.cashReportThreshold} trzeba zgłosić.`,
      checked: CHECKED,
      practical: true,
      related: ["zwrot-podatku-trs", "telefon-i-karta-sim", "swieta-w-australii"],
      blocks: [
        {
          p: `W Australii płaci się dolarem australijskim (AUD). Kilka zasad warto znać przed pierwszym zakupem – jedna z nich zmieniła się niedawno.`,
        },
        { h2: "Cena na metce zawiera podatek" },
        {
          p: `Goods and Services Tax (GST, odpowiednik VAT) wynosi ${F.gstPercent}%, a sklepy muszą podawać cenę całkowitą z GST. Kwota widoczna na metce to kwota do zapłaty przy kasie.`,
        },
        { h2: "Koniec dopłat za płatność kartą" },
        {
          p: `Od 1 października 2026 sprzedawcy nie mogą już doliczać opłaty za płatność kartami Visa, Mastercard, American Express ani eftpos – niezależnie od tego, czy to karta kredytowa, debetowa czy przedpłacona. Wcześniej wiele kawiarni i taksówek doliczało procent przy płatności kartą. Jeśli teraz zostanie doliczona opłata za kartę, warto o to zapytać.`,
        },
        {
          note: "Dopłaty weekendowe i świąteczne to co innego i nadal są dozwolone – niektóre kawiarnie i restauracje doliczają je w niedziele i święta. Ponadto własny bank może pobierać opłatę za transakcje zagraniczne; to sprawa między klientem a jego bankiem.",
        },
        { h2: "Napiwki" },
        {
          p: `Według Tourism Australia napiwki są dobrowolne i w większości miejsc nie są oczekiwane. W eleganckich restauracjach przyjęło się zostawiać około 10% za dobrą obsługę. Brak napiwku w kawiarni czy taksówce nikogo nie urazi.`,
        },
        { h2: `Gotówkę od ${F.cashReportThreshold} trzeba zgłosić` },
        {
          p: `Nie ma górnego limitu kwoty, jaką można wwieźć do Australii lub z niej wywieźć. Jeśli jednak ma się przy sobie gotówkę i instrumenty płatnicze, takie jak czeki podróżne, czeki lub przekazy pieniężne – w dowolnej walucie – o łącznej wartości ${F.cashReportThreshold} lub więcej, trzeba to zgłosić przy wjeździe i przy wyjeździe.`,
        },
        {
          ul: [
            "Zgłoszenia dokonuje się przed kontrolą celną przez formularz internetowy AUSTRAC; potwierdzenie należy zachować",
            "Jeśli nie można skorzystać z formularza internetowego, formularz papierowy wydaje Border Force lub policja",
            "Pytanie 5 na Incoming Passenger Card dotyczy tego samego",
            "Zgłoszenie jest bezpłatne. Dzielenie gotówki między kilku podróżnych, aby zmieścić się poniżej progu, jest nielegalne",
          ],
        },
        { source: { label: "AUSTRAC — Przewóz pieniędzy przez granice międzynarodowe", url: "https://www.austrac.gov.au/individuals/moving-money-across-international-borders" } },
        { source: { label: "ACCC — Dopłaty za płatność kartą (card surcharges)", url: "https://www.accc.gov.au/consumers/pricing/card-surcharges" } },
        { source: { label: "Tourism Australia — Najważniejsze fakty o Australii", url: "https://www.australia.com/en/facts-and-planning/about-australia/key-facts-about-australia.html" } },
      ],
      faq: [
        {
          q: `Czy wwiezienie do Australii ${F.cashReportThreshold} lub więcej jest zakazane?`,
          a: `Nie. Nie ma górnego limitu. Kwoty od ${F.cashReportThreshold} w gotówce i podobnych instrumentach płatniczych trzeba jedynie zgłosić.`,
        },
        {
          q: "Czy sklepy mogą jeszcze doliczać opłatę za płatność kartą?",
          a: `W przypadku kart Visa, Mastercard, American Express i eftpos – nie, od 1 października 2026. Dopłaty weekendowe i świąteczne to co innego i nadal są dozwolone.`,
        },
        {
          q: "Czy w Australii należy dawać napiwki?",
          a: "To kwestia dobrowolna. W eleganckich restauracjach przyjęło się około 10%; w innych miejscach nikt tego nie oczekuje.",
        },
      ],
    },
    {
      slug: "zwrot-podatku-trs",
      enSlug: "tourist-refund-scheme",
      added: ADDED,
      title: `Tourist Refund Scheme (TRS): zwrot GST przy wylocie (od ${F.trsMinSpend})`,
      description: `Od ${F.trsMinSpend} u jednego sprzedawcy w ciągu ${F.trsDays} dni przed wylotem, towar przy sobie, wniosek na lotnisku najpóźniej ${F.trsCutoffMinutes} minut przed odlotem.`,
      checked: CHECKED,
      practical: true,
      related: ["pieniadze-i-napiwki", "plyny-w-bagazu-podrecznym", "przylot-do-australii"],
      blocks: [
        {
          p: `Odwiedzający mogą odzyskać GST – a w przypadku wina także Wine Equalisation Tax (WET) – od towarów kupionych w Australii i wywożonych przy wyjeździe. Tourist Refund Scheme (TRS) obsługuje Australian Border Force na lotnisku, w dniu wylotu.`,
        },
        { h2: "Warunki" },
        {
          ul: [
            `Wydano ${F.trsMinSpend} lub więcej (z GST) w jednej firmie – pod jednym numerem ABN (australijski numer firmy). Mogą to być różne faktury tej samej firmy`,
            `Towar kupiono w ciągu ${F.trsDays} dni przed wyjazdem z Australii`,
            "Posiada się oryginały faktur podatkowych (tax invoices). Faktury na kwotę od AUD 1,000 muszą zawierać imię i nazwisko kupującego",
            "Towar jest przy sobie przy wyjeździe – nie może być wysłany pocztą ani frachtem",
          ],
        },
        { h2: "Wniosek na lotnisku" },
        {
          p: `W dniu wylotu należy okazać przy stanowisku TRS paszport, kartę pokładową, towar i oryginały faktur, najpóźniej ${F.trsCutoffMinutes} minut przed planowanym odlotem. ABF zaleca, by być tam ${F.trsArriveMinutes} minut przed odlotem, ponieważ w godzinach szczytu kolejki bywają długie.`,
        },
        {
          ul: [
            "Wniosku nie można złożyć online, przed dniem wylotu ani na lotnisku krajowym",
            "Nie ma zwrotu w gotówce – pieniądze trafiają na kartę kredytową (Amex, Diners, JCB, Mastercard, UnionPay lub Visa) albo na australijskie konto bankowe, zwykle w ciągu 60 dni",
            "Oficjalna aplikacja TRS zapisuje dane i faktury jako kod QR, co przyspiesza obsługę w kolejce; nie zastępuje jednak osobistego złożenia wniosku",
          ],
        },
        { h2: "Czego się nie zwraca" },
        {
          ul: [
            "Usług – noclegów, wycieczek, taksówek, wynajmu samochodów",
            "Towarów zużytych w całości lub w części w Australii, w tym jedzenia, napojów, perfum i suplementów diety",
            "Alkoholu innego niż wino o zawartości alkoholu poniżej 22%, a także tytoniu",
            "Kart podarunkowych i bonów oraz towarów wysyłanych do domu",
          ],
        },
        { source: { label: "Australian Border Force (ABF) — Tourist Refund Scheme", url: "https://www.abf.gov.au/entering-and-leaving-australia/tourist-refund-scheme" } },
        { source: { label: "Australian Border Force (ABF) — Składanie wniosku", url: "https://www.abf.gov.au/entering-and-leaving-australia/tourist-refund-scheme/making-the-claim" } },
      ],
      faq: [
        {
          q: `Czy można sumować paragony z różnych sklepów, aby osiągnąć ${F.trsMinSpend}?`,
          a: `Nie. ${F.trsMinSpend} musi zostać wydane w jednej firmie (pod tym samym ABN), ale kwota może być rozłożona na kilka faktur tej firmy.`,
        },
        {
          q: "Czy zwrot można otrzymać w gotówce?",
          a: "Nie. Zwroty trafiają na kartę kredytową lub australijskie konto bankowe.",
        },
        {
          q: "Do kiedy można złożyć wniosek?",
          a: `Najpóźniej ${F.trsCutoffMinutes} minut przed planowanym odlotem. ABF zaleca, by być przy stanowisku TRS ${F.trsArriveMinutes} minut przed odlotem.`,
        },
      ],
    },
    {
      slug: "opieka-zdrowotna-australia",
      enSlug: "healthcare-for-visitors",
      added: ADDED,
      title: "Koszty leczenia w Australii: Polska nie ma umowy zdrowotnej z Australią",
      description: `Polska nie ma umowy o wzajemnej opiece zdrowotnej z Australią – za leczenie płaci się samodzielnie. Takie umowy obejmują tylko ${F.rhcaCountries} państw.`,
      checked: CHECKED,
      practical: true,
      related: ["zabieranie-lekow", "numery-alarmowe-australia", "przylot-do-australii"],
      blocks: [
        {
          p: "Najważniejsze na początek: Polska nie ma z Australią Reciprocal Health Care Agreement (RHCA, umowy o wzajemnej opiece zdrowotnej). Osoby przyjeżdżające z Polski pokrywają koszty szpitala, karetki i lekarza w całości z własnej kieszeni – chyba że mają ubezpieczenie. Dlatego warto wykupić ubezpieczenie podróżne obejmujące koszty leczenia za granicą.",
        },
        {
          note: "Department of Home Affairs mówi to wprost na stronie eVisitor: podróżny osobiście odpowiada za wszystkie koszty opieki zdrowotnej w Australii, a urząd zaleca posiadanie ubezpieczenia zdrowotnego.",
        },
        {
          p: "Australijski publiczny system opieki zdrowotnej, Medicare, jest przeznaczony dla mieszkańców. Odwiedzający płacą za leczenie sami – chyba że ich kraj ma RHCA z Australią.",
        },
        { h2: `${F.rhcaCountries} państw objętych umowami` },
        {
          p: "Belgia, Finlandia, Irlandia, Włochy, Malta, Holandia, Nowa Zelandia, Norwegia, Słowenia, Szwecja i Wielka Brytania.",
        },
        {
          note: "Polski nie ma na tej liście. Umowy nie mają też m.in. Niemcy, Francja, Hiszpania, Austria, Szwajcaria, Korea Południowa, Chiny i Tajwan. Odwiedzający z tych krajów pokrywają wszystkie koszty szpitala, karetki i lekarza, jeśli nie są ubezpieczeni.",
        },
        { h2: "Co obejmuje umowa (tylko dla państw objętych umowami)" },
        {
          ul: [
            "Niezbędne z medycznego punktu widzenia leczenie poza szpitalem (np. u lekarza rodzinnego, GP)",
            "Niezbędne z medycznego punktu widzenia leczenie jako pacjent publiczny w szpitalu publicznym, stacjonarne i ambulatoryjne",
            "Niektóre leki na receptę w ramach PBS (Pharmaceutical Benefits Scheme) według stawki ogólnej",
          ],
        },
        {
          p: "Odwiedzający z Irlandii (i Nowej Zelandii) są objęci tylko leczeniem w szpitalu publicznym i lekami z PBS – bez wizyt u lekarza. Nie rejestrują się w Medicare i muszą poprosić personel szpitala lub apteki o leczenie na podstawie umowy.",
        },
        { h2: "Czego umowa nie obejmuje" },
        {
          ul: [
            "Leczenia jako pacjent prywatny, w szpitalu publicznym lub prywatnym",
            "Przyjazdu do Australii w celu leczenia",
            "Niczego, co nie jest niezbędne z medycznego punktu widzenia",
          ],
        },
        { h2: "Jak długo obowiązuje ochrona" },
        {
          ul: [
            "Włochy i Malta: do 6 miesięcy od przyjazdu lub do wygaśnięcia wizy, jeśli nastąpi wcześniej",
            "Wielka Brytania i Irlandia: do wygaśnięcia wizy",
            "Holandia, Belgia, Norwegia i Słowenia: do wygaśnięcia krajowego ubezpieczenia, karty EKUZ (EHIC) lub wizy – w zależności od tego, co nastąpi najpierw",
          ],
        },
        { h2: "Rejestracja w Medicare" },
        {
          p: "Odwiedzający z państw objętych umowami (z wyjątkiem Irlandii i Nowej Zelandii) rejestrują się w Medicare i otrzymują żółtą kartę Medicare. Potrzebują do tego paszportu, wizy i dowodu ubezpieczenia w kraju ojczystym – najczęściej karty EKUZ (EHIC; dla mieszkańców Wielkiej Brytanii GHIC) lub krajowej karty ubezpieczenia zdrowotnego. Kto jest w Australii krótko i nie potrzebuje leczenia, nie musi się rejestrować. Leczenie sprzed rejestracji może zostać objęte ochroną po rejestracji.",
        },
        { source: { label: "Services Australia — Reciprocal Health Care Agreements", url: "https://www.servicesaustralia.gov.au/reciprocal-health-care-agreements" } },
        { source: { label: "Services Australia — Pobyt w Australii", url: "https://www.servicesaustralia.gov.au/visiting-australia" } },
        { source: { label: "Department of Home Affairs — eVisitor (subclass 651): ubezpieczenie zdrowotne", url: F.officialUrl } },
      ],
      faq: [
        {
          q: "Czy Polska ma umowę zdrowotną z Australią?",
          a: "Nie. Polska nie ma z Australią Reciprocal Health Care Agreement. Odwiedzający z Polski powinni wykupić ubezpieczenie podróżne obejmujące koszty leczenia.",
        },
        {
          q: "Czy ubezpieczenie zdrowotne jest obowiązkowe przy eVisitor?",
          a: "Department of Home Affairs je zaleca i zaznacza, że podróżny osobiście odpowiada za wszystkie koszty opieki zdrowotnej w Australii. Warunki własnej wizy można sprawdzić w VEVO lub w piśmie o przyznaniu wizy.",
        },
        {
          q: "Które państwa europejskie mają umowę z Australią?",
          a: `Łącznie ${F.rhcaCountries} państw: Belgia, Finlandia, Irlandia, Włochy, Malta, Holandia, Norwegia, Słowenia, Szwecja i Wielka Brytania – oraz Nowa Zelandia.`,
        },
      ],
    },
    {
      slug: "zabieranie-lekow",
      enSlug: "bringing-medicines",
      added: ADDED,
      title: `Leki w podróży do Australii: zasada ${F.medicineSupplyMonths} miesięcy`,
      description: `Do ${F.medicineSupplyMonths} miesięcy zapasu na własny użytek, w oryginalnym opakowaniu, z receptą lub zaświadczeniem lekarza – i zgłoszone. Niektóre leki są zakazane.`,
      checked: CHECKED,
      practical: true,
      related: ["opieka-zdrowotna-australia", "plyny-w-bagazu-podrecznym", "smartgate-australia"],
      blocks: [
        {
          p: `Australia pozwala podróżnym przywieźć leki na własny użytek bez zezwolenia – na podstawie tzw. „traveller's exemption” (wyjątku dla podróżnych), o ile spełnione są jej warunki. Wyjątek obejmuje także towarzyszącego w podróży bliskiego członka rodziny.`,
        },
        { h2: "Warunki" },
        {
          ul: [
            `Zapas leków nie może przekraczać ${F.medicineSupplyMonths} miesięcy`,
            "Leki najlepiej pozostawić w oryginalnym opakowaniu z etykietą apteczną",
            "Należy mieć przy sobie receptę lub zaświadczenie lekarza z nazwą leku i dawkowaniem",
            "Przy przylocie wszystkie leki trzeba zgłosić Australian Border Force",
            "Leków nie wolno nikomu dawać ani sprzedawać, a niewykorzystane trzeba zabrać przy wyjeździe",
          ],
        },
        { h2: "Silne leki przeciwbólowe, leki na ADHD i leki nasenne" },
        {
          p: "Office of Drug Control wyjaśnia, że leki na receptę, takie jak morfina, oksykodon, metadon, metylofenidat, Adderall i benzodiazepiny, są objęte traveller's exemption – z receptą lub zaświadczeniem lekarza. Każdy lek zawierający kodeinę, niezależnie od dawki, również wymaga recepty lub zaświadczenia lekarza.",
        },
        { h2: "Leki, których nie wolno przywozić" },
        {
          ul: [
            "Środki poronne, takie jak mifepriston (RU486)",
            "Yohimbe (johimbina)",
            "Aminofenazon, aminopiryna, dipyron (metamizol)",
            "Amigdalina (laetril)",
          ],
        },
        {
          note: "Metamizol (dipyron) jest na tej liście. Przed spakowaniem warto sprawdzić pod tym kątem apteczkę podróżną.",
        },
        { h2: "Gdy skończą się leki" },
        {
          p: "Należy udać się do australijskiego lekarza (GP), aby otrzymać australijską receptę. Przysyłanie leków z domu jest ograniczone: leki na receptę wymagają ważnej australijskiej recepty, przesyłka nie może przekraczać 3-miesięcznego zapasu, a leków kontrolowanych i e-papierosów w ogóle nie wolno wysyłać.",
        },
        { source: { label: "Therapeutic Goods Administration (TGA) — Wjazd do Australii z lekami", url: "https://www.tga.gov.au/resources/consumer-information-and-resources/travelling-medicines-and-medical-devices/entering-australia" } },
        { source: { label: "Office of Drug Control — Podróż do Australii z lekami", url: "https://www.odc.gov.au/travellers/travelling-or-australia-medicines-and-medical-devices" } },
        { source: { label: "TGA — Personal Importation Scheme", url: "https://www.tga.gov.au/products/unapproved-therapeutic-goods/access-pathways/personal-importation-scheme" } },
      ],
      faq: [
        {
          q: "Ile leków mogę zabrać do Australii?",
          a: `Do ${F.medicineSupplyMonths} miesięcy zapasu na własny użytek lub dla towarzyszącego w podróży bliskiego członka rodziny.`,
        },
        {
          q: "Czy mogę zabrać leki na ADHD?",
          a: "Leki takie jak metylofenidat i Adderall są objęte traveller's exemption, pod warunkiem że ma się przy sobie receptę lub zaświadczenie lekarza i zgłosi się je na granicy.",
        },
        {
          q: "Czy rodzina może przysłać mi leki do Australii?",
          a: "Tylko na ścisłych warunkach. Leki na receptę wymagają ważnej australijskiej recepty, a leków kontrolowanych nie wolno wysyłać.",
        },
      ],
    },
    {
      slug: "palenie-e-papierosy-alkohol",
      enSlug: "smoking-vaping-and-alcohol",
      added: ADDED,
      title: "Palenie, e-papierosy i alkohol w Australii: zasady, które umykają turystom",
      description: `E-papierosy są dostępne tylko w aptekach; podróżni mogą przywieźć ${F.vapeDevices} na własne leczenie. Alkohol od ${F.legalAge} lat, zakaz palenia w zamkniętych miejscach publicznych.`,
      checked: CHECKED,
      practical: true,
      related: ["jazda-samochodem-w-australii", "zabieranie-lekow", "smartgate-australia"],
      blocks: [
        {
          p: `Australia traktuje e-papierosy (vapes) jako produkty lecznicze, a nie zwykłe towary konsumpcyjne. Zaskakuje to wielu odwiedzających – zwłaszcza tych, którzy w swoim kraju kupują e-papierosy w supermarkecie czy kiosku.`,
        },
        { h2: "E-papierosy" },
        {
          ul: [
            "E-papierosy sprzedają wyłącznie apteki uczestniczące w programie. Sklepy tytoniowe, sklepy z e-papierosami i kioski nie mogą sprzedawać e-papierosów, ani z nikotyną, ani bez",
            `Dorośli od ${F.legalAge} lat mogą w niektórych przypadkach kupić w aptece bez recepty e-papierosy zawierające najwyżej 20 mg/mL nikotyny, jeśli pozwala na to prawo danego stanu – po okazaniu dokumentu tożsamości, w ilości na jeden miesiąc i tylko w smakach miętowym, mentolowym lub tytoniowym`,
            "Nie wolno zamawiać e-papierosów na własny użytek przez zagraniczne strony internetowe, nawet z receptą",
            "Niektóre stany zakazują posiadania e-papierosów z nikotyną bez recepty",
          ],
        },
        { h2: "Przywóz e-papierosów" },
        {
          p: `Podróżni przybywający samolotem lub statkiem mogą przywieźć do ${F.vapeDevices} e-papierosów, ${F.vapeAccessories} akcesoriów (kartridży, kapsułek lub podów) i ${F.vapeLiquid} płynu. Według TGA muszą one służyć leczeniu samego podróżnego lub osoby, którą opiekuje się on na tym samym locie lub statku. Funkcjonariusze Border Force mogą zatrzymać towary, które uznają za nielegalny przywóz.`,
        },
        { h2: "Palenie" },
        {
          p: `Sprzedaż tytoniu osobom poniżej ${F.legalAge} lat jest zakazana. Palenie w zamkniętych miejscach publicznych jest zakazane we wszystkich stanach i terytoriach – m.in. w transporcie publicznym, biurach, centrach handlowych, kinach i na lotniskach. Zasady dotyczące przestrzeni otwartych, takich jak ogródki restauracyjne, plaże i place zabaw, różnią się w zależności od stanu. Ograniczona jest też bezcłowa ilość tytoniu.`,
        },
        { h2: "Alkohol" },
        {
          ul: [
            `Kupować alkohol lub pić go w lokalu z licencją można od ${F.legalAge} lat`,
            "O tym, gdzie wolno pić na świeżym powietrzu, decydują stany i samorządy – wiele miejsc publicznych to strefy wolne od alkoholu",
            `Dopuszczalne stężenie alkoholu we krwi kierowcy wynosi ${BAC} (czyli 0,5 promila) – a zero dla kierowców uczących się i początkujących z prawem jazdy na okres próbny`,
          ],
        },
        { source: { label: "TGA — E-papierosy: informacje dla osób prywatnych", url: "https://www.tga.gov.au/products/unapproved-therapeutic-goods/therapeutic-vaping-goods/vaping-hub/vapes-information-individuals-and-patients" } },
        { source: { label: "Department of Health — Przepisy dotyczące palenia i tytoniu w Australii", url: "https://www.health.gov.au/topics/smoking-vaping-and-tobacco/about-smoking/laws-in-australia" } },
        { source: { label: "Department of Health — Przepisy dotyczące alkoholu w Australii", url: "https://www.health.gov.au/topics/alcohol/about-alcohol/alcohol-laws-in-australia" } },
      ],
      faq: [
        {
          q: "Czy w Australii można kupić e-papierosa w kiosku?",
          a: "Nie. E-papierosy mogą sprzedawać wyłącznie apteki uczestniczące w programie. Innym sprzedawcom sprzedaż jakichkolwiek e-papierosów jest zakazana.",
        },
        {
          q: "Ile e-papierosów można przywieźć do Australii?",
          a: `Do ${F.vapeDevices} e-papierosów, ${F.vapeAccessories} akcesoriów i ${F.vapeLiquid} płynu – na własne leczenie lub dla towarzyszącej w podróży osoby pozostającej pod opieką.`,
        },
        {
          q: "Od ilu lat można pić alkohol w Australii?",
          a: `Od ${F.legalAge} lat. Aby kupić alkohol lub pić go w lokalu z licencją, trzeba mieć ukończone ${F.legalAge} lat.`,
        },
      ],
    },
    {
      slug: "numery-alarmowe-australia",
      enSlug: "emergency-and-safety",
      added: ADDED,
      title: `Numery alarmowe w Australii: ${F.emergency}, ${F.emergencyMobile} – i dlaczego 911 nie działa`,
      description: `${F.emergency} – policja, straż pożarna, pogotowie; ${F.emergencyMobile} tylko z komórki. 911 nie jest przekierowywany. Policja w sprawach niepilnych: ${F.policeAssistance}. Tłumacz na życzenie.`,
      checked: CHECKED,
      practical: true,
      related: ["opieka-zdrowotna-australia", "telefon-i-karta-sim", "jazda-samochodem-w-australii"],
      blocks: [
        {
          p: `Triple Zero (${F.emergency}) to australijski numer alarmowy policji, straży pożarnej i pogotowia ratunkowego w sytuacjach zagrożenia życia lub wymagających natychmiastowej reakcji. Połączenia są bezpłatne – z telefonu stacjonarnego, komórkowego, publicznego lub satelitarnego.`,
        },
        { h2: "Numery" },
        {
          ul: [
            `${F.emergency} — policja, straż pożarna, pogotowie ratunkowe`,
            `${F.emergencyMobile} — działa tylko z telefonu komórkowego i łączy z tą samą usługą ${F.emergency}. Nie ma pierwszeństwa przed ${F.emergency}`,
            `${F.policeAssistance} — Police Assistance Line, w sprawach policyjnych niebędących nagłymi wypadkami`,
            `${F.ses} — State Emergency Service, pomoc przy powodziach, burzach i tsunami, gdy nie ma zagrożenia życia`,
            `Nie należy wybierać 911 – połączenia na 911 nie są przekierowywane na ${F.emergency}`,
          ],
        },
        { h2: "Gdy nie mówi się po angielsku" },
        {
          p: `Należy zadzwonić pod ${F.emergency}, powiedzieć „police”, „fire” lub „ambulance” i nie rozłączać się. Zostanie zapewniony tłumacz.`,
        },
        { h2: "Telefon komórkowy i zasięg" },
        {
          ul: [
            `Jeśli własna sieć nie ma zasięgu, telefon automatycznie użyje innej dostępnej sieci, aby połączyć się z ${F.emergency} – nawet bez karty SIM`,
            `Jeśli żadna sieć nie ma zasięgu, z ${F.emergency} nie da się połączyć z komórki. Duża część australijskiego interioru (outbacku) nie ma zasięgu`,
            `Z ${F.emergency} nie można skontaktować się SMS-em`,
            "Jeśli połączenie nie zostanie nawiązane w ciągu około 5 sekund, należy się rozłączyć i spróbować ponownie",
          ],
        },
        {
          note: `Australijskie sieci 3G zostały wyłączone. Telefony 3G i niektóre starsze telefony 4G – zwłaszcza kupione za granicą – mogą nie łączyć się z ${F.emergency}. Regulator odradza sprawdzanie tego przez dzwonienie pod ${F.emergency}; zamiast tego należy zapytać operatora komórkowego.`,
        },
        { source: { label: "Department of Infrastructure — Triple Zero (000)", url: "https://www.infrastructure.gov.au/media-communications/phone/triple-zero" } },
        { source: { label: "ACMA — Wyłączenie sieci 3G", url: "https://www.acma.gov.au/3g-network-switch" } },
      ],
      faq: [
        {
          q: "Czy w Australii działa numer 911?",
          a: `Nie. Połączenia na 911 nie są przekierowywane. Należy wybrać ${F.emergency} lub z komórki ${F.emergencyMobile}.`,
        },
        {
          q: `Czy mogę zadzwonić pod ${F.emergency} bez australijskiej karty SIM?`,
          a: `Tak, o ile jakakolwiek sieć komórkowa ma zasięg. Telefon połączy się z ${F.emergency} przez każdą dostępną sieć, nawet bez aktywnej karty SIM.`,
        },
        {
          q: `Czy mogę wysłać SMS na ${F.emergency}?`,
          a: `Nie. Z ${F.emergency} nie można skontaktować się SMS-em.`,
        },
      ],
    },
    {
      slug: "telefon-i-karta-sim",
      enSlug: "phones-and-sim-cards",
      added: ADDED,
      title: "Telefon i karta SIM w Australii: weryfikacja tożsamości i wyłączenie 3G",
      description:
        "Australijska karta SIM na kartę tylko po weryfikacji tożsamości – paszport wystawiony na własne nazwisko jest akceptowany. Warto wcześniej sprawdzić, czy telefon obsługuje 4G/5G.",
      checked: CHECKED,
      practical: true,
      related: ["numery-alarmowe-australia", "gniazdka-i-napiecie", "pieniadze-i-napiwki"],
      blocks: [
        {
          p: "Można korzystać z roamingu w ramach taryfy krajowej albo kupić australijską kartę SIM na kartę (prepaid). Przy lokalnej karcie SIM są dwie różnice w porównaniu z wieloma innymi krajami: weryfikacja tożsamości i koniec 3G.",
        },
        { h2: "Weryfikacja tożsamości" },
        {
          p: "Zgodnie z prawem operatorzy przy aktywacji usługi prepaid muszą zapisać imię i nazwisko, datę urodzenia i adres oraz zweryfikować tożsamość. Paszport wystawiony na własne nazwisko należy do akceptowanych dokumentów – nie musi to być paszport australijski. Dokument nie może być przeterminowany.",
        },
        {
          p: "Operatorzy mogą też weryfikować tożsamość w inny sposób, np. przez porównanie z dokumentami urzędowymi, istniejące konto klienta, płatność kartą lub akredytowaną usługę tożsamości cyfrowej. Sposób weryfikacji – w sklepie czy online – zależy od danego operatora.",
        },
        { h2: "Najpierw sprawdzić telefon" },
        {
          p: `Australijskie sieci 3G zostały wyłączone. Telefony obsługujące wyłącznie 3G w ogóle już nie działają, a niektóre telefony 4G, które do rozmów korzystają z 3G, nie mogą dzwonić ani połączyć się z numerem alarmowym. Najbardziej dotyczy to starszych telefonów 4G i urządzeń kupionych za granicą. Operatorzy nie mogą aktywować telefonu, jeśli ustalą, że nie może on połączyć się z Triple Zero (${F.emergency}).`,
        },
        {
          ul: [
            "Przed zapłatą warto poprosić operatora o potwierdzenie, że dany model działa w jego sieci 4G/5G i obsługuje rozmowy VoLTE",
            `Nie należy testować połączenia alarmowego, wybierając ${F.emergency}`,
          ],
        },
        {
          note: "Zasady weryfikacji tożsamości przy usługach prepaid są w 2026 roku poddawane przeglądowi przez regulatora (ACMA). Ich główne założenia – weryfikacja tożsamości, przy której akceptowany jest paszport – obowiązują od lat.",
        },
        { source: { label: "ACMA — Weryfikacja tożsamości przy telefonach na kartę", url: "https://www.acma.gov.au/id-checks-prepaid-mobiles" } },
        { source: { label: "Federal Register of Legislation — Identity Checks for Prepaid Mobile Carriage Services Determination 2017", url: "https://www.legislation.gov.au/F2017L00399/latest/text" } },
        { source: { label: "ACMA — Aby telefony łączyły się z 000 po wyłączeniu 3G", url: "https://www.acma.gov.au/ensuring-mobiles-can-reach-000-after-3g-shutdown" } },
      ],
      faq: [
        {
          q: "Czy z polskim paszportem można kupić australijską kartę SIM?",
          a: "Tak. Paszport wystawiony na własne nazwisko jest akceptowanym dokumentem tożsamości przy aktywacji usługi prepaid. Nie może być przeterminowany.",
        },
        {
          q: "Czy mój telefon z Polski będzie działał w Australii?",
          a: `Większość nowszych telefonów tak, ale sieci 3G zostały wyłączone. Starsze telefony 4G i niektóre urządzenia kupione za granicą mogą nie dzwonić lub nie łączyć się z ${F.emergency} – warto poprosić operatora o sprawdzenie modelu.`,
        },
      ],
    },
    {
      slug: "gniazdka-i-napiecie",
      enSlug: "power-plugs",
      added: ADDED,
      title: `Gniazdka w Australii: wtyczka typu I i ${F.voltage} ${F.frequency}`,
      description: `W Australii używa się wtyczki z dwoma płaskimi bolcami ustawionymi w odwrócone V (typ I) oraz ${F.voltage}, ${F.frequency}. Warto sprawdzić etykietę ładowarki.`,
      checked: CHECKED,
      practical: true,
      related: ["telefon-i-karta-sim", "pieniadze-i-napiwki", "przylot-do-australii"],
      blocks: [
        {
          p: `Do australijskich gniazdek pasuje wtyczka z dwoma płaskimi metalowymi bolcami ustawionymi w kształt odwróconego V, czasem z trzecim bolcem pośrodku. Tourism Australia nazywa ją „Type 1”; na świecie zwykle określa się ją jako typ I. Europejskie wtyczki z okrągłymi bolcami nie pasują bez przejściówki.`,
        },
        { h2: "Napięcie" },
        {
          p: `Napięcie w sieci wynosi ${F.voltage}, ${F.frequency} (Tourism Australia podaje też zakres 220–240 V). Większość ładowarek do telefonów i laptopów jest przystosowana do 100–240 V i działa z samą przejściówką. Warto sprawdzić etykietę: jeśli nie obejmuje 230 V, potrzebny jest transformator (konwerter napięcia), a nie tylko przejściówka.`,
        },
        { h2: "Co spakować" },
        {
          ul: [
            "Przejściówkę podróżną na typ I lub uniwersalny adapter wielokrajowy",
            "Transformator tylko do urządzeń, które nie są przystosowane do 230 V",
          ],
        },
        { source: { label: "Tourism Australia — Przydatne wskazówki na podróż do Australii", url: "https://www.australia.com/en-us/facts-and-planning/about-australia/useful-tips.html" } },
        { source: { label: "Tourism Australia — Lista rzeczy do spakowania na wyjazd do Australii", url: "https://www.australia.com/en/facts-and-planning/planning-tools/ultimate-australia-packing-list.html" } },
      ],
      faq: [
        {
          q: "Czy w Australii potrzebna jest przejściówka?",
          a: "Tak, jeśli wtyczki nie odpowiadają australijskiemu typowi z dwoma płaskimi bolcami w kształcie odwróconego V. Europejskie wtyczki z okrągłymi bolcami wymagają przejściówki.",
        },
        {
          q: "Czy potrzebny jest transformator?",
          a: `Tylko do urządzeń, które nie są przystosowane do ${F.voltage}. Ładowarki z oznaczeniem 100–240 V działają z samą przejściówką.`,
        },
      ],
    },
    {
      slug: "swieta-w-australii",
      enSlug: "public-holidays",
      added: ADDED,
      title: "Święta w Australii 2026–2027: daty według stanów",
      description:
        "Każdy stan ustala własne dni wolne. Które daty obowiązują w całym kraju, które się różnią i co to oznacza dla podróży.",
      checked: CHECKED,
      practical: true,
      related: ["pieniadze-i-napiwki", "jazda-samochodem-w-australii", "przylot-do-australii"],
      blocks: [
        {
          p: `Nie ma jednej ogólnokrajowej listy. Każdy stan i terytorium samodzielnie ustala swoje dni wolne i decyduje, czy przysługuje dzień zastępczy, gdy święto wypada w weekend. Poniższe daty pochodzą od Fair Work Ombudsman, federalnego urzędu ds. warunków pracy.`,
        },
        { h2: "Pozostałe dni wolne w 2026 roku" },
        {
          ul: [
            "pt 25 grudnia — Christmas Day (Boże Narodzenie, w całym kraju)",
            "sob 26 grudnia — Boxing Day (drugi dzień świąt; w Australii Południowej: Proclamation Day holiday)",
            "pon 28 grudnia — dodatkowy dzień wolny za Boxing Day w większości stanów i terytoriów; na Tasmanii sam Boxing Day przypada w ten poniedziałek",
          ],
        },
        { h2: "2027: daty obowiązujące w całym kraju" },
        {
          ul: [
            "pt 1 stycznia — New Year's Day (Nowy Rok)",
            "wt 26 stycznia — Australia Day",
            "pt 26 marca — Good Friday (Wielki Piątek)",
            "pon 29 marca — Easter Monday (Poniedziałek Wielkanocny)",
            "sob 25 grudnia — Christmas Day, z pon 27 grudnia jako dodatkowym dniem wolnym",
          ],
        },
        { h2: "2027: gdzie stany się różnią" },
        {
          ul: [
            "Wielka Sobota (27 marca) i Niedziela Wielkanocna (28 marca) nie są wymienione dla Tasmanii; Australia Zachodnia nie wymienia Wielkiej Soboty",
            "Anzac Day przypada w niedzielę 25 kwietnia. NSW i WA dodają poniedziałek 26 kwietnia; ACT, NT i Queensland obchodzą go w poniedziałek 26 kwietnia; SA, Tasmania i Wiktoria pozostają przy niedzieli",
            "King's Birthday w większości stanów przypada w poniedziałek 14 czerwca – ale w Australii Zachodniej w poniedziałek 27 września, a w Queenslandzie w poniedziałek 4 października",
            "Labour Day przypada w zależności od stanu w marcu (WA, Wiktoria, Tasmania), w maju (Queensland, NT) lub w październiku (NSW, ACT, SA)",
            "Boxing Day przypada w niedzielę 26 grudnia, z wtorkiem 28 grudnia jako dodatkowym dniem wolnym w większości miejsc; na Tasmanii Boxing Day przypada we wtorek 28 grudnia",
          ],
        },
        {
          note: "Daty na 2027 rok odpowiadają wstępnej publikacji Fair Work Ombudsman. Piątek przed AFL Grand Final w Wiktorii nie jest jeszcze ustalony. Niektóre regionalne lub obowiązujące tylko w jednym mieście dni wolne (np. Show Days) nie zostały tu ujęte.",
        },
        { h2: "Co to oznacza dla odwiedzających" },
        {
          p: "Banki i urzędy są zamknięte. W miastach wiele sklepów, kawiarni i restauracji jest otwartych, czasem z dopłatą świąteczną na rachunku. Transport publiczny kursuje zwykle według ograniczonego rozkładu. Długie weekendy i wakacje letnie od Bożego Narodzenia do stycznia to szczyt podróży dla mieszkańców – nocleg i samochód warto zarezerwować z wyprzedzeniem.",
        },
        { source: { label: "Fair Work Ombudsman — Dni wolne 2026", url: "https://www.fairwork.gov.au/employment-conditions/public-holidays/2026-public-holidays" } },
        { source: { label: "Fair Work Ombudsman — Dni wolne 2027", url: "https://www.fairwork.gov.au/employment-conditions/public-holidays/2027-public-holidays" } },
      ],
      faq: [
        {
          q: "Czy King's Birthday wypada w całej Australii tego samego dnia?",
          a: "Nie. Większość stanów obchodzi go w drugi poniedziałek czerwca, ale Australia Zachodnia pod koniec września, a Queensland na początku października.",
        },
        {
          q: "Czy Boxing Day jest wszędzie dniem wolnym?",
          a: "Tak, choć w Australii Południowej nazywa się Proclamation Day holiday, a gdy wypada w weekend, dzień zastępczy różni się w zależności od stanu.",
        },
      ],
    },
    {
      slug: "jazda-samochodem-w-australii",
      enSlug: "driving-in-australia",
      added: ADDED,
      title: "Jazda samochodem w Australii z zagranicznym prawem jazdy: zasady według stanów",
      description: `Każdy stan reguluje to sam: NSW pozwala jeździć z zagranicznym prawem jazdy do ${F.driveNswMonths} miesięcy, NT do ${F.driveNtMonths}. Prawo jazdy nie po angielsku: tłumaczenie lub IDP.`,
      checked: CHECKED,
      practical: true,
      related: ["swieta-w-australii", "numery-alarmowe-australia", "palenie-e-papierosy-alkohol"],
      blocks: [
        {
          p: `W Australii obowiązuje ruch lewostronny. Na rondzie jedzie się zgodnie z ruchem wskazówek zegara i ustępuje pierwszeństwa pojazdom z prawej strony. Ograniczenia prędkości podaje się w km/h: 50 km/h w terenie zabudowanym, jeśli nie oznakowano inaczej, na innych drogach zwykle 100 km/h, a na niektórych autostradach do 110 km/h.`,
        },
        { h2: "Prawo jazdy to sprawa stanów" },
        {
          p: "Nie ma jednej ogólnokrajowej zasady dla odwiedzających. Każdy stan i terytorium decyduje, jak długo odwiedzający mogą jeździć z zagranicznym prawem jazdy i co muszą mieć przy sobie. Warto sprawdzić zasady w każdym stanie, przez który się jedzie – podróż samochodem może prowadzić przez kilka z nich.",
        },
        {
          ul: [
            `Nowa Południowa Walia (NSW): turyści i osoby przebywające czasowo mogą jeździć z ważnym zagranicznym prawem jazdy do ${F.driveNswMonths} miesięcy`,
            `Wiktoria: dozwolone, jeśli mieszka się i jeździ w Wiktorii krócej niż ${F.driveNswMonths} miesięcy, licząc od pierwszego przyjazdu`,
            `Terytorium Północne (NT): do ${F.driveNtMonths} miesięcy dla odwiedzających i nowych mieszkańców`,
            "Queensland, Australia Zachodnia, Australia Południowa, Tasmania i ACT: odwiedzający mogą jeździć z ważnym zagranicznym prawem jazdy; oficjalne strony nie podają stałego limitu czasu dla odwiedzających",
          ],
        },
        {
          note: "Trzymiesięczne terminy, o których można przeczytać w odniesieniu do Queenslandu, NSW, WA i ACT, dotyczą obywateli Australii oraz posiadaczy wiz stałych lub pobytowych, a nie turystów.",
        },
        { h2: "Gdy prawo jazdy nie jest po angielsku" },
        {
          p: "Należy mieć przy sobie angielskie tłumaczenie prawa jazdy lub międzynarodowe prawo jazdy (IDP, International Driving Permit) razem z samym prawem jazdy. Szczegóły się różnią: Terytorium Północne zaleca uzyskanie IDP przed podróżą lub urzędowe tłumaczenie wykonane przez upoważnionego tłumacza z NT; Queensland wymaga posiadania uznanego tłumaczenia na angielski. IDP nigdy nie zastępuje krajowego prawa jazdy – trzeba mieć przy sobie oba dokumenty.",
        },
        { h2: "Przed wyjazdem w trasę" },
        {
          ul: [
            "Podczas jazdy zawsze trzeba mieć przy sobie prawo jazdy",
            "Prawo jazdy musi być ważne i obejmować kategorię prowadzonego pojazdu",
            `Dopuszczalne stężenie alkoholu we krwi wynosi ${BAC} (czyli 0,5 promila)`,
            "Odległości między miejscowościami są duże – warto zaplanować postoje na tankowanie i odpoczynek",
          ],
        },
        { source: { label: "Transport for NSW — Przyjazd z zagranicy", url: "https://www.nsw.gov.au/driving-boating-and-transport/driving-nsw/driver-and-rider-licences/visiting-or-moving-to-nsw/visiting-from-overseas-or-interstate" } },
        { source: { label: "VicRoads — Jazda z zagranicznym prawem jazdy", url: "https://www.vicroads.vic.gov.au/licences/convert-your-licence/driving-with-your-overseas-licence" } },
        { source: { label: "Queensland Government — Jazda w Queenslandzie z zagranicznym prawem jazdy", url: "https://www.qld.gov.au/transport/licensing/driver-licensing/overseas/driving" } },
        { source: { label: "NT Government — Zasady dotyczące prawa jazdy dla odwiedzających", url: "https://nt.gov.au/driving/licence/new-nt-residents-and-visitors/driver-licence-rules-for-new-nt-residents-and-visiting-drivers" } },
        { source: { label: "Tourism Australia — Jazda samochodem po Australii", url: "https://www.australia.com/en/facts-and-planning/getting-around/driving-in-australia.html" } },
      ],
      faq: [
        {
          q: "Czy w Australii potrzebne jest międzynarodowe prawo jazdy?",
          a: "Jeśli prawo jazdy jest po angielsku, zwykle nie. W przeciwnym razie trzeba mieć przy sobie angielskie tłumaczenie lub IDP razem z prawem jazdy. Dokładna zasada zależy od stanu.",
        },
        {
          q: "Jak długo mogę jeździć w Australii z polskim prawem jazdy?",
          a: `To zależy od stanu: do ${F.driveNswMonths} miesięcy w NSW, przy pobycie krótszym niż ${F.driveNswMonths} miesięcy w Wiktorii, do ${F.driveNtMonths} miesięcy w NT. Inne stany nie podają stałego limitu dla odwiedzających.`,
        },
      ],
    },
    /* ── Strony dodane 2026-11-15 (po angielsku: major-airports / public-transport). Zweryfikowano 15 listopada 2026. ── */
    {
      slug: "lotniska-w-australii",
      enSlug: "major-airports",
      added: ADDED,
      title: "Przylot na lotniska w Sydney, Melbourne i Brisbane: co mówią operatorzy",
      description:
        "Z terminalu międzynarodowego do miasta: Sydney, Melbourne, Brisbane i Western Sydney International – według informacji lotnisk i urzędów transportu.",
      checked: CHECKED_NOV,
      practical: true,
      related: ["transport-publiczny", "smartgate-australia", "pytania-na-granicy", "przylot-do-australii"],
      blocks: [
        {
          p: `Niezależnie od lotniska, etapy na granicy są takie same: kontrola paszportowa (SmartGate lub funkcjonariusz), potem bagaż, potem bioasekuracja i cło. ABF opisuje bramki SmartGate jako urządzenia, które „use facial recognition technology and your passport to check your identity and process you through Passport Control” – czyli wykorzystują rozpoznawanie twarzy i paszport, aby sprawdzić tożsamość i przeprowadzić podróżnego przez kontrolę paszportową. Różni się droga do miasta. Ta strona podaje wyłącznie to, co publikują operatorzy lotnisk i stanowe urzędy transportu.`,
        },
        { h2: "Sydney (SYD)" },
        {
          ul: [
            "Według Sydney Airport lotnisko znajduje się 8 km od centrum miasta (CBD) i można do niego dojechać pociągiem, autobusem, taksówką lub przewozem na aplikację. Loty międzynarodowe obsługuje terminal T1 International.",
            "Stacje kolejowe znajdują się pod terminalami. Pociągi linii T8 Airport & South kursują codziennie między 5:00 a północą.",
            "Na stacjach lotniskowych oprócz ceny biletu pobierana jest opłata za dostęp do stacji (station access fee) – przez firmę, do której stacje należą. Nie wlicza się ona do dziennych, tygodniowych ani piątkowo-weekendowych limitów Opal.",
            `Między stacją krajową a międzynarodową opłata za dostęp do stacji wynosi ${F.sydneyStationFeeDomIntl} plus cena biletu. Do przejazdu między terminalem krajowym a międzynarodowym Transport for NSW wskazuje pociąg T8 lub autobus linii 420.`,
            `Przy zakupie lub doładowaniu karty Opal na stacji lotniskowej minimalna kwota wynosi ${F.opalAirportMinTopUp}. 60-minutowa przesiadka Opal nie obowiązuje na stacjach Sydney Airport.`,
            "Bilety dla dorosłych można opłacić zbliżeniowo kartą kredytową lub debetową bez wcześniejszej rejestracji.",
          ],
        },
        { source: { label: "Sydney Airport", url: "https://www.sydneyairport.com.au/" } },
        { source: { label: "Transport for NSW — Getting to and from Sydney Airport", url: "https://transportnsw.info/travel-info/airport-travel/getting-to-from-sydney-airport" } },
        { h2: "Western Sydney International (WSI)" },
        {
          p: `Transport for NSW podaje jako datę otwarcia lotniska niedzielę 25 października 2026. Według urzędu obecnie nie ma bezpośrednich połączeń kolejowych z WSI. Bezpłatny autobus WSI Link kursuje co ${F.wsiLinkEveryMinutes} minut między stacją St Marys a lotniskiem, od niedzieli do czwartku w godzinach 4:30–24:00, w piątki i soboty 4:30–1:00. Linia Sydney Metro do lotniska jest jeszcze w budowie, a na WSI nie ma stałych stawek taksówek.`,
        },
        {
          p: "Australian Border Force udostępnia formularz internetowy Australia Travel Declaration, który według ABF jest „only available for flights arriving at Western Sydney International Airport” – czyli tylko dla lotów przylatujących na Western Sydney International Airport. Osoby przylatujące na inne lotnisko w Australii nie powinny go wypełniać.",
        },
        {
          note: "Bieżącego funkcjonowania WSI nie udało nam się potwierdzić na stronie samego lotniska. Przed podróżą warto upewnić się u przewoźnika i na lotnisku.",
        },
        { source: { label: "Transport for NSW — Getting to and from Western Sydney International Airport", url: "https://transportnsw.info/travel-info/airport-travel/getting-to-from-western-sydney-international-airport-wsi" } },
        { source: { label: "Australian Border Force — Australia Travel Declaration", url: "https://www.abf.gov.au/entering-and-leaving-australia/australia-travel-declaration" } },
        { h2: "Melbourne (MEL)" },
        {
          ul: [
            "Według Melbourne Airport lotnisko jest połączone z centrum miasta i okolicami regularnymi liniami autobusowymi, autobusem SkyBus oraz autobusami regionalnymi i czarterowymi.",
            "Centrum miasta znajduje się według lotniska około 30 minut jazdy taksówką. Nie należy przyjmować ofert przejazdu taksówką poza wyznaczonymi postojami przy terminalach 1, 2 i 4.",
          ],
        },
        { source: { label: "Melbourne Airport — Getting to and from the airport", url: "https://www.melbourneairport.com.au/getting-to-from-the-airport" } },
        { h2: "Brisbane (BNE)" },
        {
          ul: [
            "Po wylądowaniu przechodzi się do kontroli imigracyjnej i paszportowej – przez bramkę SmartGate lub u funkcjonariusza.",
            "Każdy pasażer otrzymuje bilet Passport Control, który przed opuszczeniem terminalu okazuje funkcjonariuszom bioasekuracji i cła.",
            "Brisbane Airport przypomina, że niektóre przedmioty trzeba zgłosić na Incoming Passenger Card, a za zaniedbanie grożą kary.",
            "Do pociągu Airtrain należy wjechać windą na poziom 3, wyjść z terminalu i przejść kładką na stację. Pociągi kursują w godzinach szczytu co 15 minut, poza nimi co 30 minut.",
            "Taksówki odjeżdżają całą dobę z postoju przy drodze przylotów na poziomie 2.",
          ],
        },
        { source: { label: "Brisbane Airport — International arrivals", url: "https://www.bne.com.au/passenger/passenger-information/international-arrivals" } },
        { source: { label: "Australian Border Force — SmartGates on arrival", url: "https://www.abf.gov.au/entering-and-leaving-australia/smartgates/arrivals" } },
        {
          note: "Nie omawiamy tu Perth, Adelaide, Cairns, Gold Coast, Darwin, Hobart i Canberry, ponieważ nie mogliśmy sprawdzić ich oficjalnych stron. Informacji należy szukać na stronie operatora danego lotniska.",
        },
      ],
    },
    {
      slug: "transport-publiczny",
      enSlug: "public-transport",
      added: ADDED,
      title: "Transport publiczny w Sydney, południowo-wschodnim Queenslandzie i Perth: Opal, go card, SmartRider",
      description:
        "Każde australijskie miasto ma własny system taryfowy. Jak płacą odwiedzający w Sydney (Opal), południowo-wschodnim Queenslandzie (go card) i Perth (SmartRider).",
      checked: CHECKED_NOV,
      practical: true,
      related: ["lotniska-w-australii", "jazda-samochodem-w-australii", "pieniadze-i-napiwki", "przylot-do-australii"],
      blocks: [
        {
          p: "W Australii nie ma ogólnokrajowej karty komunikacji publicznej. Każdy stan prowadzi własny system z własnymi zasadami, a karta z jednego miasta nie działa w innym. Ta strona omawia trzy systemy, których oficjalne strony mogliśmy sprawdzić: Sydney i Nową Południową Walię, południowo-wschodni Queensland oraz Perth.",
        },
        { h2: "Sydney i NSW – Opal" },
        {
          ul: [
            "Opal to system biletowy transportu publicznego w Sydney, Górach Błękitnych (Blue Mountains), na Central Coast, w regionie Hunter i Illawarra.",
            "Przy wejściu i wyjściu przykłada się (tap on, tap off) kartę Opal lub – w przypadku większości rodzajów biletów – zbliżeniową kartę kredytową lub debetową (American Express, Mastercard, Visa). Przez całą podróż należy używać tej samej karty lub tego samego urządzenia.",
            "Płatność zbliżeniowa kosztuje tyle samo co przejazd z Opal i daje te same korzyści Opal.",
            "Bez karty Opal i płatności zbliżeniowej potrzebny jest bilet Opal Single Trip Ticket, dostępny tylko na metro, pociąg, prom i tramwaj (light rail).",
            "Dorośli otrzymują 2 $ zniżki za każdą przesiadkę między środkami transportu w ramach jednej podróży, a poza godzinami szczytu przejazdy są o 30% tańsze.",
            "Karty w portfelu warto trzymać osobno: Transport for NSW ostrzega przed „card clash”, gdy czytnik pobiera opłatę z niewłaściwej karty.",
          ],
        },
        {
          note: "Na stacjach Sydney Airport oprócz ceny biletu pobierana jest osobna opłata za dostęp do stacji – szczegóły na stronie o lotniskach.",
        },
        { source: { label: "Transport for NSW — Opal", url: "https://transportnsw.info/tickets-fares/opal" } },
        { source: { label: "Transport for NSW — Fares", url: "https://transportnsw.info/tickets-fares/fares" } },
        { source: { label: "Transport for NSW — Contactless payments", url: "https://transportnsw.info/tickets-fares/contactless-payments" } },
        { h2: "Południowo-wschodni Queensland – go card (Translink)" },
        {
          ul: [
            `Według Translink na wszystkich liniach obowiązuje jednolita opłata ${SEQ_FLAT_FARE} – niezależnie od odległości i sposobu płatności.`,
            "Karta go card działa we wszystkich autobusach, pociągach (w tym Airtrain), promach i tramwajach Translink w aglomeracji Brisbane, w Ipswich, Moreton Bay, Redlands, na Sunshine Coast i Gold Coast. W Airtrain obowiązują taryfy Airtrain.",
            "Płatność zbliżeniowa jest akceptowana we wszystkich pociągach, tramwajach, promach i autobusach w południowo-wschodnim Queenslandzie.",
            `Jeśli zapomni się przyłożyć kartę przy wejściu lub wyjściu, może zostać naliczona opłata standardowa w wysokości ${F.seqDefaultFare}.`,
            "Apple Pay, Samsung Pay i Google Pay są traktowane jako inne środki płatności niż fizyczna karta, z którą są powiązane – przy wejściu i wyjściu należy więc używać tego samego środka.",
            "Translink według własnych informacji nigdy nie wysyła wezwań do zapłaty ani mandatów SMS-em.",
          ],
        },
        { source: { label: "Translink — go card", url: "https://translink.com.au/tickets-and-fares/go-card" } },
        { source: { label: "Translink — Contactless payments", url: "https://translink.com.au/tickets-and-fares/contactless-payments" } },
        { h2: "Perth – SmartRider (Transperth)" },
        {
          ul: [
            "SmartRider to doładowywana karta elektroniczna Transperth. Akceptowane są też zbliżeniowe karty bankowe, według zwykłej taryfy gotówkowej; przy płatności zbliżeniowej nie obowiązują zniżki.",
            "Bilet Go Anywhere obejmuje przejazdy w całej sieci w ciągu trzech godzin, a opłaty SmartRider i zbliżeniowe są automatycznie ograniczane do tej kwoty.",
            "W niedziele posiadacze SmartRider i pasażerowie płacący zbliżeniowo jeżdżą bezpłatnie.",
            "W autobusach Transperth kierowcy nie przyjmują gotówki.",
            "Transperth obsługuje linię Airport Line na lotnisko.",
          ],
        },
        { source: { label: "Transperth — What is SmartRider", url: "https://www.transperth.wa.gov.au/SmartRider/What-is-SmartRider" } },
        { source: { label: "Transperth — Fares", url: "https://www.transperth.wa.gov.au/Tickets-Fares/Fares" } },
        {
          note: "Nie omawiamy: Melbourne (myki) i Adelaide (metroCARD), ponieważ nie mogliśmy odczytać ich oficjalnych stron, ani opłat, których nie udało się potwierdzić. Informacji na ten temat należy szukać na stronie właściwego urzędu transportu.",
        },
      ],
    },
  ],
};
