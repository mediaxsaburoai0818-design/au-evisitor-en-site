import { FACTS as F } from "./_schema";
import type { Article } from "./_schema";
const DECISION_PL = "od kilku minut do kilku dni"; // = F.decisionTypical（表示用・ポーランド語）

/**
 * 英語ページの横展開（ポーランド語版・2026-12-19）。モデル＝de-guides.ts（14本・同順・同 enSlug）。
 * ⚠️ 数値は F（data/facts.ts）から入れる。本文に直接書かない。
 * ⚠️ 読者＝ポーランド旅券保持者。eVisitor 対象（36か国リストにポーランドあり・無料）。
 *    ポーランドは ETA 601 のリストに無い（2026-12-19 公式ページで確認）＝ETA を使えるかのように書かない。
 *    de 版の「ドイツは両方のリストにある」系の記述は「ポーランドは eVisitor のリストだけ」に置き換え済み。
 * ⚠️ 文体は非人称（należy / można）中心のビジネス文体。Markdown 禁止・アフィリエイトリンク禁止。
 * ⚠️ スラッグは evisitor-kit/slugs/pl.txt の対応表どおり。
 * ⚠️ new-passport-after-approval（nowy-paszport-po-przyznaniu）は公式（passport-details）どおり
 *    「ImmiAccount で旅券情報を更新→3営業日で既存ビザに紐付け」。再申請が必要なのは ETA 601 だけ。
 */
const ADDED = "2026-12-19";
const CHECKED = "15 listopada 2026";
/** 表示用（ポーランド語の小数点）= F.customsAlcoholLitres */
const ALCOHOL_L = String(F.customsAlcoholLitres).replace(".", ",");
const EVISITOR_SRC = { label: "Department of Home Affairs — eVisitor (subclass 651)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/evisitor-651" };
const ETA_SRC = { label: "Department of Home Affairs — Electronic Travel Authority (subclass 601)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/electronic-travel-authority-601" };
const DUTY_SRC = { label: "Australian Border Force / Home Affairs — Duty free concessions", url: "https://www.abf.gov.au/entering-and-leaving-australia/duty-free" };

export const plGuides: Article[] = [
  {
    slug: "wyjazd-i-ponowny-wjazd",
    enSlug: "leaving-and-returning",
    added: ADDED,
    title: "Wyjazd i ponowny wjazd: czy zaczynają się nowe trzy miesiące?",
    description:
      "Każdy wjazd rozpoczyna trzymiesięczny okres na nowo. Pobyty następujące bezpośrednio po sobie budzą jednak pytania, a funkcjonariusze graniczni mogą odmówić wjazdu.",
    related: ["przylot-do-australii", "zwrot-podatku-trs", "plyny-w-bagazu-podrecznym"],
    blocks: [
      {
        p: `Z każdym przylotem zaczyna się nowy okres pobytu trwający do ${F.stayMonths} miesięcy. Wypad do Nowej Zelandii czy na Bali rzeczywiście więc liczy okres od nowa dla każdego pobytu – o ile wiza jest nadal ważna.`,
      },
      { h2: "Ale to wciąż wiza dla odwiedzających" },
      {
        p: "eVisitor jest przyznawany pod warunkiem, że przyjeżdża się w odwiedziny. Kto spędza w Australii dziewięć miesięcy z dwunastu i wyjeżdża tylko na krótko, nie jest odwiedzającym – mieszka tam na wizie turystycznej. Funkcjonariusze graniczni oceniają wzorzec wszystkich wjazdów w paszporcie, a nie tylko bieżący wjazd.",
      },
      { h2: "Co może być potrzebne przy ponownym wjeździe" },
      {
        ul: [
          "Bilet na dalszą podróż lub bilet powrotny",
          "Wystarczające środki na pobyt",
          "Dowody na to, że wraca się do domu: praca, studia, umowa najmu, rodzina",
          "Powód, dla którego wraca się tak szybko",
        ],
      },
      { h2: "Gdy odmówiono wjazdu" },
      {
        p: "Ważna wiza to zezwolenie na podróż, a nie gwarancja wjazdu. Jeśli funkcjonariusz nie jest przekonany, że podróżny jest rzeczywistym odwiedzającym, wiza może zostać anulowana na granicy, a podróżny odesłany najbliższym dostępnym lotem. Taka sprawa pozostaje w historii przy wszystkich przyszłych wnioskach.",
      },
      { source: EVISITOR_SRC },
      {
        note: `eVisitor wygasa w chwili upływu ważności – ${F.validMonths} miesięcy od przyznania. Przed zarezerwowaniem kolejnej podróży pod koniec tego okresu warto sprawdzić datę przyznania wizy.`,
      },
    ],
  },
  {
    slug: "pytania-na-granicy",
    enSlug: "border-questions",
    added: ADDED,
    title: "O co pytają po przylocie do Australii",
    description:
      "Imigracja, cło i bioasekuracja to trzy odrębne kontrole z różnymi pytaniami. Kto je rozróżnia, przechodzi przez nie znacznie szybciej.",
    related: ["przylot-do-australii", "smartgate-australia", "zabieranie-lekow"],
    blocks: [
      {
        p: "Przylatujący pasażerowie przechodzą nie jedną, lecz trzy kontrole. Prowadzą je różne instytucje i każda zwraca uwagę na co innego. Kto na pytanie jednej służby odpowiada tak, jakby rozmawiał z inną, sam się opóźnia.",
      },
      { h2: "1. Imigracja – czy jest się rzeczywistym odwiedzającym?" },
      {
        ul: [
          "Jak długo trwa pobyt i gdzie się nocuje",
          "Czy jest bilet na dalszą podróż lub bilet powrotny",
          "Z czego finansowana jest podróż",
          "Czy planuje się pracę – na tej wizie nie jest ona dozwolona",
        ],
      },
      { h2: "2. Cło – czy należą się opłaty?" },
      {
        p: `Towary powyżej limitu bezcłowego oraz gotówkę od progu zgłoszenia trzeba zgłosić. Limit dla towarów ogólnych wynosi ${F.customsGoodsAllowance} dla osób w wieku ${F.customsAgeMin} lat i starszych (${F.customsGoodsAllowanceMinor} dla osób młodszych).`,
      },
      { h2: "3. Bioasekuracja – co jest w bagażu?" },
      {
        p: "Na tej kontroli potykają się nieprzygotowani podróżni. Australia pyta o żywność, produkty roślinne i zwierzęce oraz wszystko, co miało kontakt z ziemią lub wodą słodką. Zgłoszenie nic nie kosztuje; brak zgłoszenia może kosztować wizę.",
      },
      { h2: "Incoming Passenger Card" },
      {
        p: "Deklaracje celne i dotyczące bioasekuracji składa się na karcie Incoming Passenger Card, wypełnianej przed lądowaniem. Należy traktować ją poważnie: karta jest oświadczeniem wiążącym prawnie. Jeśli funkcjonariusz znajdzie w bagażu niezgłoszony przedmiot, karta stanowi dowód, że podróżny zadeklarował, iż nic takiego nie przewozi.",
      },
      { source: DUTY_SRC },
      {
        note: "W razie wątpliwości, czy coś trzeba zgłosić, należy zaznaczyć „Tak” i pozostawić decyzję funkcjonariuszowi. Kto zgłosi przedmiot, który okaże się dozwolony, nie musi obawiać się kary.",
      },
    ],
  },
  {
    slug: "bioasekuracja-australia",
    enSlug: "biosecurity",
    added: ADDED,
    title: "Bioasekuracja w Australii: co trzeba zgłosić – i dlaczego stawką jest wiza",
    description: `Za niezgłoszone towary objęte bioasekuracją grozi grzywna do ${F.biosecurityPenaltyUnits} jednostek karnych – a posiadaczom wiz anulowanie wizy i okres zakazu.`,
    related: ["przylot-do-australii", "zabieranie-lekow", "smartgate-australia"],
    blocks: [
      {
        p: "Australia to wyspa z rolnictwem, które chce chronić. Przepisy dotyczące bioasekuracji są więc surowe i egzekwowane na lotnisku, a nie dopiero później w urzędzie. Kto traktuje deklarację jak formalność, zostanie przyłapany.",
      },
      { h2: "Kara" },
      {
        p: `Mandat za niezgłoszone towary może wynieść do ${F.biosecurityPenaltyUnits} jednostek karnych (penalty units). Wartość jednej jednostki karnej w dolarach jest ustalona ustawowo i regularnie podwyższana: strona ministerstwa podaje ${F.biosecurityFineDaff} za ${F.biosecurityPenaltyUnits} jednostek, natomiast komunikat ministra o waloryzacji z 2023 roku – ${F.biosecurityFineIndexed} za te same ${F.biosecurityPenaltyUnits} jednostek. Przed oparciem się na tej kwocie warto sprawdzić aktualną wartość na oficjalnej stronie.`,
      },
      { h2: "Dla posiadaczy wiz grzywna nie jest najgorsza" },
      {
        p: `Podróżni, którzy otrzymają mandat, mogą zostać zgłoszeni do anulowania wizy. Anulowana wiza oznacza wydalenie z Australii najbliższym dostępnym lotem oraz ${F.visaCancelExclusionYears}-letni okres, w którym nie można ponownie złożyć wniosku.`,
      },
      { h2: "Co faktycznie jest kwestionowane" },
      {
        ul: [
          "Wszelka żywność – także przekąski rozdawane w samolocie",
          "Mięso, nabiał, jajka, miód i wszystko, co je zawiera",
          "Świeże owoce i warzywa, nasiona, orzechy",
          "Materiał roślinny – przedmioty z drewna, wyroby plecione, kwiaty",
          "Buty trekkingowe, namioty i sprzęt sportowy z resztkami ziemi lub roślin",
          "Wszystko, co było używane przy zwierzętach lub w wodzie słodkiej",
        ],
      },
      { h2: "Przed pakowaniem" },
      {
        ul: [
          "Usunąć ziemię z butów i sprzętu w domu, a nie dopiero w kolejce",
          "Zjeść lub wyrzucić żywność przed lądowaniem",
          "Zgłaszać pamiątki z drewna i wikliny – są traktowane jako towary ryzyka, a nie ciekawostki",
        ],
      },
      { source: { label: "Department of Agriculture, Fisheries and Forestry — Infringement notices at the airport", url: "https://www.agriculture.gov.au/biosecurity-trade/policy/legislation/compliance/infringement-notice-scheme/infringement-notices-at-the-airport" } },
      {
        note: "Przed kontrolą bioasekuracji stoją pojemniki na odpady. Skorzystanie z nich nic nie kosztuje. Przyłapanie z przedmiotem w bagażu po zaznaczeniu „Nie” – już tak.",
      },
    ],
  },
  {
    slug: "limity-celne-australia",
    enSlug: "customs-allowances",
    added: ADDED,
    title: "Limity bezcłowe w Australii: towary, alkohol, tytoń",
    description: `Dorośli mogą wwieźć bez cła towary o wartości ${F.customsGoodsAllowance}, ${ALCOHOL_L} litra alkoholu i ${F.customsTobaccoGrams} g tytoniu. Wszystko powyżej trzeba zgłosić.`,
    related: ["przylot-do-australii", "pieniadze-i-napiwki", "zwrot-podatku-trs", "palenie-e-papierosy-alkohol"],
    blocks: [
      {
        p: "Cło to osobna kontrola, niezależna od bioasekuracji. Bioasekuracja pyta, czy przedmiot stanowi zagrożenie dla Australii; cło pyta, czy należą się za niego cło i podatki. Można przejść jedną kontrolę i zostać zatrzymanym przez drugą.",
      },
      { h2: "Limity" },
      {
        ul: [
          `Towary ogólne: ${F.customsGoodsAllowance} dla osób w wieku ${F.customsAgeMin} lat i starszych, ${F.customsGoodsAllowanceMinor} dla osób poniżej ${F.customsAgeMin} lat`,
          `Alkohol: ${ALCOHOL_L} litra, od ${F.customsAgeMin} lat`,
          `Tytoń: ${F.customsTobaccoGrams} gramów w dowolnej postaci oraz jedna otwarta paczka, od ${F.customsAgeMin} lat`,
        ],
      },
      { h2: "Częste nieporozumienia" },
      {
        ul: [
          "Towary duty free kupione w drodze do Australii wliczają się do limitu",
          "Prezenty też się liczą – decyduje wartość tego, co się przewozi, a nie to, ile zapłaciło się za rzeczy dla siebie",
          "Rodziny nie zawsze mogą łączyć swoje limity tak, jak zakładają; warto to sprawdzić przed podróżą",
        ],
      },
      { h2: "Gdy limit zostanie przekroczony" },
      {
        p: "Należy zgłosić towary i przedstawić dowody zakupu, aby można było naliczyć cło i podatki. Kto nie zgłosi towarów powyżej limitu, ryzykuje kary, postępowanie karne lub anulowanie wizy. Zgłoszenie oznacza jedynie zapłatę tego, co się należy.",
      },
      { source: DUTY_SRC },
      {
        note: `Obowiązek zgłoszenia na granicy dotyczy także gotówki: gotówkę i środki płatnicze, takie jak czeki podróżne, o łącznej wartości ${F.cashReportThreshold} lub więcej trzeba zgłosić – jak to zrobić, opisano na stronie o pieniądzach i napiwkach.`,
      },
    ],
  },
  {
    slug: "praca-i-nauka",
    enSlug: "working-and-studying",
    added: ADDED,
    title: "Czego nie wolno na eVisitor: praca i nauka dłuższa niż trzy miesiące",
    description: `eVisitor to wiza dla odwiedzających. Praca dla australijskiego pracodawcy jest niedozwolona, a nauka jest ograniczona do ${F.studyMonths} miesięcy.`,
    related: ["przylot-do-australii", "opieka-zdrowotna-australia"],
    blocks: [
      {
        p: `Ponieważ eVisitor jest bezpłatny i szybko przyznawany, niektórzy uważają go za niezobowiązujące pozwolenie, by przez ${F.stayMonths} miesięcy robić wszystko, na co ma się ochotę. Tak nie jest. To wiza dla odwiedzających z warunkami, a te warunki są egzekwowane.`,
      },
      { h2: "Praca" },
      {
        p: "Nie wolno pracować dla australijskiego pracodawcy. Działania w ramach wizyty służbowej to coś innego niż praca: udział w spotkaniach, negocjacjach czy konferencji jest z reguły dopuszczalny; wynagrodzenie od australijskiej firmy za wykonaną pracę – nie.",
      },
      { h2: "Praca zdalna dla pracodawcy spoza Australii" },
      {
        p: "Praca zdalna dla dotychczasowego pracodawcy za granicą to szara strefa zależna od konkretnego przypadku – i nie jest to kwestia, którą powinien rozstrzygać serwis porównawczy. Jeśli podróż zależy od odpowiedzi, należy wyjaśnić to z Department of Home Affairs przed rezerwacją.",
      },
      { h2: "Nauka" },
      {
        p: `Nauka jest ograniczona do ${F.studyMonths} miesięcy. Krótki kurs jest w porządku, cały semestr – nie. Na dłuższe studia potrzebna jest wiza studencka, o którą wnioskuje się przed podróżą.`,
      },
      { h2: "Dlaczego to ważniejsze, niż się wydaje" },
      {
        p: `Naruszenie warunku wizy może prowadzić do anulowania wizy, wydalenia i okresu zakazu wynoszącego do ${F.visaCancelExclusionYears} lat. Prawdziwą ceną błędu nie jest grzywna – lecz to, że nie można wrócić.`,
      },
      { source: EVISITOR_SRC },
    ],
  },
  {
    slug: "evisitor-odmowa",
    enSlug: "if-your-application-is-refused",
    added: ADDED,
    title: "Co się dzieje, gdy wniosek o eVisitor zostanie odrzucony?",
    description:
      "Odmowa zmienia to, co należy zrobić dalej. Co sprawdzić, czego unikać i dlaczego natychmiastowe ponowne złożenie wniosku to zwykle błąd.",
    related: ["evisitor-czeste-bledy", "evisitor-czy-eta", "uprawnione-paszporty"],
    blocks: [
      {
        p: `Większość wniosków o eVisitor jest rozpatrywana w czasie ${DECISION_PL}. Jeśli wniosek zostanie odrzucony, przede wszystkim należy zrozumieć dlaczego.`,
      },
      { h2: "Nie składać od razu wniosku ponownie" },
      {
        p: "Ten sam wniosek złożony jeszcze raz zwykle kończy się tym samym wynikiem, a seria powtarzanych wniosków nie pomaga. Należy przeczytać decyzję – podaje ona powód.",
      },
      { h2: "Częste przyczyny" },
      {
        ul: [
          "Paszport nie znajduje się na liście eVisitor – wtedy właściwą drogą może być ETA lub wiza turystyczna. Polskiego paszportu to nie dotyczy; dotyczy to na przykład współpodróżnych z innym paszportem.",
          "Dane nie zgadzały się dokładnie z paszportem. Imiona, nazwiska, numery i daty należy wpisać tak, jak widnieją w paszporcie.",
          "Odpowiedź dotycząca zdrowia lub karalności wymagała sprawdzenia zamiast automatycznej decyzji.",
        ],
      },
      { h2: "Gdy loty są już zarezerwowane" },
      {
        p: "Nie należy wyruszać w podróż w przekonaniu, że sprawę da się wyjaśnić na lotnisku. Bez ważnej wizy nie zostanie się wpuszczonym na pokład. Warto porozmawiać z linią lotniczą o zmianie rezerwacji, wyjaśniając jednocześnie, jaki wniosek jest właściwy.",
      },
      {
        note: `Odmowa to nie to samo co anulowanie. Jeśli anulowana zostanie wiza, którą już się posiada, przy przyszłych wnioskach może obowiązywać okres zakazu do ${F.visaCancelExclusionYears} lat.`,
      },
      { source: { label: "Department of Home Affairs — eVisitor (subclass 651)", url: F.officialUrl } },
    ],
  },
  {
    slug: "evisitor-dla-dzieci",
    enSlug: "travelling-with-children",
    added: ADDED,
    title: "Czy dzieci potrzebują własnego eVisitor?",
    description:
      "Każda podróżująca osoba potrzebuje własnej wizy, także niemowlęta. Dzieci nie są objęte eVisitor rodziców; wniosek składa się tak samo.",
    related: ["przylot-do-australii", "smartgate-australia", "opieka-zdrowotna-australia"],
    blocks: [
      {
        p: "Tak. eVisitor jest powiązany z paszportem, dlatego każdy członek rodziny potrzebuje własnego – także niemowlę lecące na kolanach rodzica.",
      },
      { h2: "Jak złożyć wniosek dla dziecka" },
      {
        p: "Wniosek składa się na imię i nazwisko dziecka, z użyciem jego własnego paszportu. Może go wypełnić rodzic lub opiekun. Dla dzieci wiza również jest bezpłatna; nie ma osobnej opłaty.",
      },
      { h2: "Najpierw sprawdzić paszport" },
      {
        p: `Paszporty dzieci często wydaje się na krótszy okres niż paszporty dorosłych. Paszport, który traci ważność w ciągu ${F.validMonths} miesięcy ważności wizy, to częsta przyczyna późniejszych problemów, ponieważ wiza jest powiązana z paszportem, dla którego została przyznana.`,
      },
      { h2: "Gdy dziecko podróżuje z jednym rodzicem lub z innymi osobami" },
      {
        p: "Na granicy Australia może zapytać o zgodę osób uprawnionych do opieki. Zgoda rodzica, który nie podróżuje, oraz kopia ewentualnych dokumentów dotyczących opieki nie są warunkiem wizy, ale pozwalają uniknąć przewidywalnego opóźnienia.",
      },
      { source: { label: "Department of Home Affairs — eVisitor (subclass 651)", url: F.officialUrl } },
    ],
  },
  {
    slug: "nowy-paszport-po-przyznaniu",
    enSlug: "new-passport-after-approval",
    added: ADDED,
    title: "Nowy paszport po przyznaniu eVisitor – co teraz?",
    description:
      "Wiza jest powiązana z paszportem, dla którego została przyznana. Nowy paszport jej nie unieważnia, ale trzeba poinformować urząd.",
    related: ["evisitor-czeste-bledy", "evisitor-sprawdzenie-statusu", "evisitor-dokumenty"],
    blocks: [
      {
        p: "To zdarza się bardzo często: paszport zostaje wymieniony po upływie ważności, po zgubieniu lub po zmianie nazwiska – i zakłada się, że wiza przepadła. Tak nie jest. Nie przechodzi ona jednak sama na nowy paszport.",
      },
      { h2: "Co faktycznie się dzieje" },
      {
        p: "eVisitor pozostaje powiązany z numerem paszportu, dla którego został przyznany. Linie lotnicze i systemy graniczne sprawdzają paszport, który się okazuje. Jeśli jest to nowy paszport, powiązanie trzeba najpierw zaktualizować.",
      },
      { h2: "Co należy zrobić" },
      {
        ul: [
          "Zalogować się do ImmiAccount i otworzyć wniosek o eVisitor.",
          "Wybrać „Update details”, a następnie „Change of passport details”.",
          "Wpisać dane nowego paszportu i powód zmiany, a następnie przesłać informacje.",
          "Według Department of Home Affairs nowy paszport zostaje powiązany z istniejącą wizą w ciągu 3 dni roboczych.",
        ],
      },
      {
        p: "Jeśli zmiany nie da się wprowadzić w ImmiAccount – na przykład dlatego, że nie można zaimportować wniosku do ImmiAccount albo zmieniła się data urodzenia w paszporcie – Home Affairs odsyła do formularza internetowego „New Passport Details”. Jego rozpatrzenie trwa do 14 dni.",
      },
      {
        note: "Należy to zrobić od razu po otrzymaniu nowego paszportu, a nie dopiero na lotnisku. Dotyczy to eVisitor. ETA (subclass 601) nie można przenieść na nowy paszport – posiadacze ETA składają z nowym paszportem wniosek o nową ETA.",
      },
      { source: { label: "Department of Home Affairs — You have a new passport", url: "https://immi.homeaffairs.gov.au/change-in-situation/passport-details" } },
    ],
  },
  {
    slug: "uprawnione-paszporty",
    enSlug: "eligible-passports",
    added: ADDED,
    checked: CHECKED,
    title: `Które paszporty uprawniają do eVisitor? ${F.eligibleCountries} krajów – i kto korzysta z ETA`,
    description: `eVisitor jest dostępny dla obywateli ${F.eligibleCountries} krajów europejskich, w tym Polski. Pełna lista, brytyjskie paszporty bez uprawnień i porównanie z ETA.`,
    related: ["evisitor-czy-eta", "czym-jest-evisitor", "tranzyt-przez-australie", "evisitor-aplikacja"],
    blocks: [
      {
        p: `To, czy można otrzymać eVisitor (subclass 651), zależy od obywatelstwa i posiadanego paszportu – a nie od miejsca zamieszkania. Według Department of Home Affairs trzeba być obywatelem jednego z ${F.eligibleCountries} krajów i mieć ważny paszport tego kraju. Polska jest na tej liście.`,
      },
      { h2: `${F.eligibleCountries} krajów eVisitor` },
      {
        p: "Andora, Austria, Belgia, Bułgaria, Chorwacja, Cypr, Czechy, Dania, Estonia, Finlandia, Francja, Grecja, Hiszpania, Holandia, Irlandia, Islandia, Liechtenstein, Litwa, Luksemburg, Łotwa, Malta, Monako, Niemcy, Norwegia, Polska, Portugalia, Rumunia, Republika San Marino, Słowacja, Słowenia, Szwajcaria, Szwecja, Watykan, Węgry, Wielka Brytania (tylko British Citizen) i Włochy.",
      },
      { h2: "Paszporty, które nie uprawniają" },
      {
        ul: [
          "W przypadku Wielkiej Brytanii na liście są tylko paszporty British Citizen",
          "Paszportów British National (Overseas), British Dependent Territories Citizen, British Overseas Citizen, British Protected Person ani British Subject nie można użyć",
          "Nie można użyć paszportu dla cudzoziemca, dokumentu tożsamości (certificate of identity) ani innego dokumentu podróży, takiego jak titre de voyage",
          "W przypadku Watykanu paszport musi wskazywać obywatelstwo Watykanu (Stolicy Apostolskiej)",
        ],
      },
      { h2: "Gdy paszportu nie ma na liście" },
      {
        p: `ETA (subclass 601) ma własną listę obejmującą ${F.etaEligibleCountries} paszportów. Należą do niej m.in. Brunei, Hongkong (Specjalny Region Administracyjny Chin), Japonia, Kanada, Malezja, Singapur, Korea Południowa, Tajwan (z wyjątkiem paszportów służbowych i dyplomatycznych), USA oraz Wielka Brytania – British National (Overseas). ETA kosztuje ${F.etaFee} jako opłata serwisowa aplikacji. Posiadacze innych paszportów mogą kwalifikować się do wizy turystycznej (subclass 600).`,
      },
      { h2: "Paszporty na obu listach – Polski wśród nich nie ma" },
      {
        p: `Według naszego porównania obu oficjalnych list ${F.bothListsCountries} paszportów znajduje się na obu. Pozostałe ${F.eligibleCountries - F.bothListsCountries} krajów eVisitor nie figuruje na liście ETA: Bułgaria, Chorwacja, Cypr, Czechy, Estonia, Litwa, Łotwa, Polska, Rumunia, Słowacja, Słowenia i Węgry. Polski paszport jest więc tylko na liście eVisitor – z polskim paszportem nie można złożyć wniosku o ETA. W przypadku paszportów z obu list strona ETA podaje, że posiadacze paszportów europejskich „mogą” kwalifikować się do eVisitor („may be eligible”) i że złożenie wniosku o niego nic nie kosztuje.`,
      },
      { h2: "Sytuacje, w których Home Affairs odsyła do innej wizy" },
      {
        ul: [
          "Skazanie w jakimkolwiek kraju: Home Affairs zaleca złożenie wniosku o wizę turystyczną (subclass 600) i zaznacza, że wjazd na eVisitor mimo skazania może skutkować odmową wjazdu",
          "Szkolenie w placówce opieki nad dziećmi, studia lub szkolenie na lekarza, dentystę, pielęgniarkę lub ratownika medycznego albo pobyt w placówkach opieki zdrowotnej lub szpitalach: należy złożyć wniosek o wizę turystyczną (subclass 600) i przejść badania lekarskie",
          "Obywatele Australii nie mogą złożyć wniosku ani o eVisitor, ani o ETA, nawet jeśli mają dodatkowo uprawniony paszport – do wjazdu do Australii nie potrzebują wizy",
          "Rodziny: dla każdego członka rodziny potrzebny jest osobny wniosek, także dla dzieci wpisanych do paszportu rodzica",
        ],
      },
      { source: EVISITOR_SRC },
      { source: ETA_SRC },
      {
        note: "Listy mogą się zmieniać. Przed złożeniem wniosku należy sprawdzić oficjalną stronę dla paszportu, z którym faktycznie się podróżuje.",
      },
    ],
    faq: [
      {
        q: "Mam paszport British National (Overseas). Czy otrzymam eVisitor?",
        a: "Nie. Paszporty BN(O) są wyłączone z eVisitor. Paszport BN(O) znajduje się natomiast na liście ETA (subclass 601).",
      },
      {
        q: "Mieszkam w Polsce, ale mam paszport spoza Europy. Czy jestem uprawniony?",
        a: "Nie. eVisitor wymaga obywatelstwa jednego z wymienionych krajów i ważnego paszportu tego kraju. Miejsce zamieszkania niczego tu nie zmienia.",
      },
    ],
  },
  {
    slug: "evisitor-czeste-bledy",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    title: "Jak uniknąć błędów przy eVisitor – ze wskazówkami Department of Home Affairs",
    description:
      "Błędnie zapisane nazwisko, zły format daty, wniosek złożony z Australii, rezerwacja przed przyznaniem wizy: błędy, przed którymi ostrzega Home Affairs.",
    related: ["evisitor-dokumenty", "evisitor-odmowa", "evisitor-wniosek-krok-po-kroku", "oficjalna-strona-evisitor"],
    blocks: [
      {
        p: "eVisitor jest bezpłatny i zwykle szybko przyznawany – to skłania do wypełniania wniosku w pośpiechu. Department of Home Affairs wskazuje punkty, które należy sprawdzić. Każdy z poniższych punktów pochodzi z jego strony o eVisitor.",
      },
      { h2: "Przed wysłaniem" },
      {
        ul: [
          "Imię i nazwisko zapisano tak jak w paszporcie, łącznie z drugim imieniem, i nie zostały zmienione przez autokorektę urządzenia",
          "Paszport pochodzi z jednego z krajów uprawnionych do eVisitor",
          "Data urodzenia jest wpisana w formacie dd/mm/yy (dzień/miesiąc/rok)",
          "Adres e-mail jest wpisany poprawnie",
        ],
      },
      {
        p: "Home Affairs ostrzega: jeśli wiza zostanie przyznana na podstawie błędnych danych, mogą wystąpić opóźnienia lub odmowa wjazdu do Australii.",
      },
      { h2: "Wniosek z niewłaściwego miejsca" },
      {
        p: "W chwili składania wniosku trzeba przebywać poza Australią – i tak samo w chwili, gdy zapada decyzja.",
      },
      { h2: "Rezerwacja przed przyznaniem wizy" },
      {
        p: "Home Affairs zaleca, aby nie organizować podróży do Australii, zanim urząd nie poinformuje na piśmie o przyznaniu wizy.",
      },
      { h2: "Czekanie na e-mail, który nie przychodzi" },
      {
        p: "Jeśli w ciągu 12 godzin od złożenia wniosku nie nadejdzie e-mail, należy sprawdzić status wniosku w ImmiAccount.",
      },
      { h2: "Zatajenie skazania" },
      {
        p: "Osobom skazanym w jakimkolwiek kraju Home Affairs zaleca złożenie wniosku o wizę turystyczną (subclass 600). Jeśli mimo to składa się wniosek o eVisitor, trzeba podać wszystkie przestępstwa i odpowiedzieć zgodnie z prawdą na każde pytanie.",
      },
      { h2: "Błędy w trakcie pobytu" },
      {
        ul: [
          "Praca: eVisitor nie jest wizą pracowniczą. Płatna praca dla australijskiego pracodawcy jest niedozwolona, a kto pracuje lub zamierza pracować, ryzykuje anulowanie wizy",
          "Założenie, że rejs wycieczkowy w obie strony liczy okres pobytu od nowa: według Home Affairs tak nie jest",
          "Długie lub częste pobyty: przy kolejnym przylocie można zostać zapytanym o cel podróży, a wiza może zostać anulowana, jeśli podróżny nie zostanie uznany za rzeczywistego odwiedzającego",
          "Pozostanie po wygaśnięciu wizy bez innej wizy: wtedy przebywa się w Australii nielegalnie (unlawful non-citizen) i można zostać deportowanym",
        ],
      },
      { h2: "Gdy współpodróżni składają wniosek o ETA" },
      {
        p: "Posiadacza polskiego paszportu dotyczy eVisitor – Polska nie figuruje na liście ETA. Jeśli współpodróżny ma paszport uprawniający do ETA, ważne są trzy punkty ze strony ETA: dane w ETA muszą dokładnie zgadzać się z paszportem, a Home Affairs nie może ich zmienić po przyznaniu; nowy paszport kończy ważność ETA i wymaga nowego wniosku; a po przekazaniu do dalszego rozpatrzenia (referral) kolejne wnioski o ETA w aplikacji prowadzą do tego samego wyniku.",
      },
      { source: EVISITOR_SRC },
      { source: ETA_SRC },
      {
        note: "Jeśli po złożeniu wniosku zmieni się numer telefonu, adres e-mail, adres zamieszkania lub paszport, strona eVisitor prosi o poinformowanie urzędu. Należy postępować zgodnie z krokami opisanymi na tej stronie.",
      },
    ],
  },
  {
    slug: "tranzyt-przez-australie",
    enSlug: "transit",
    added: ADDED,
    checked: CHECKED,
    title: `Tranzyt przez Australię: zasada ${F.twovHours} godzin i wiza tranzytowa`,
    description: `Także w tranzycie potrzebna jest wiza lub zezwolenie. Kiedy wystarczy eVisitor, zasada ${F.twovHours} godzin bez wizy i ${F.transitVisaHours}-godzinna wiza tranzytowa.`,
    related: ["uprawnione-paszporty", "plyny-w-bagazu-podrecznym", "lotniska-w-australii", "evisitor-czy-eta"],
    blocks: [
      {
        p: "Department of Home Affairs wyjaśnia, że wszyscy cudzoziemcy potrzebują wizy lub zezwolenia na wjazd do Australii – także przy krótkich pobytach i w tranzycie bez opuszczania lotniska. Zezwolenie to można uzyskać na trzy sposoby.",
      },
      { h2: "1. Posiadany eVisitor (lub uprawnienie do niego)" },
      {
        p: "Home Affairs wymienia eVisitor, ETA, wizę turystyczną i APEC Business Travel Card wśród wiz pozwalających na tranzyt przez Australię; umożliwiają one także dłuższy pobyt. Jeśli podróż obejmuje przesiadkę w Australii, eVisitor ją obejmuje.",
      },
      { h2: "2. Tranzyt bez wizy (TWOV)" },
      {
        p: "Bez wizy można przesiąść się tylko wtedy, gdy spełnione są wszystkie poniższe warunki:",
      },
      {
        ul: [
          "Przylot do Australii następuje samolotem",
          `Jest potwierdzony bilet na opuszczenie Australii samolotem do kraju trzeciego w ciągu ${F.twovHours} godzin od przylotu`,
          "Posiada się ważny dokument podróży uprawniający do wjazdu do kraju docelowego",
          "Przed lotem przesiadkowym nie trzeba z żadnego powodu przechodzić kontroli paszportowej ani opuszczać strefy tranzytowej",
          "Posiada się paszport kraju znajdującego się na liście TWOV",
        ],
      },
      {
        p: "Według naszego porównania obu oficjalnych list każdy kraj z listy eVisitor znajduje się także na liście TWOV, która obejmuje ponadto inne kraje. Home Affairs zaznacza, że informacje te nie dotyczą bezpaństwowców i uchodźców.",
      },
      { h2: "Gdy trzeba przejść kontrolę paszportową" },
      {
        p: "Jako częste powody konieczności przejścia kontroli paszportowej Home Affairs podaje odbiór i ponowne nadanie bagażu oraz lot przesiadkowy z innego terminalu – a do tego potrzebna jest wiza. W razie wątpliwości co do uprawnienia do TWOV Home Affairs zaleca złożenie wniosku o wizę na wszelki wypadek.",
      },
      { h2: "3. Wiza tranzytowa (subclass 771)" },
      {
        ul: [
          `Na tranzyt przez Australię trwający najwyżej ${F.transitVisaHours} godzin`,
          "Bezpłatna",
          "Dla każdej podróżującej osoby potrzebny jest osobny wniosek, także dla niemowląt wpisanych do paszportu rodzica",
          "W chwili składania wniosku i podejmowania decyzji trzeba przebywać poza Australią",
        ],
      },
      {
        note: "Home Affairs ostrzega: jeśli posiada się już wizę do Australii, przyznanie wizy tranzytowej prawdopodobnie zakończy ważność tej drugiej wizy. eVisitor już pozwala na tranzyt.",
      },
      { source: { label: "Department of Home Affairs — Transit visa (subclass 771)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/transit-771" } },
      { source: { label: "Department of Home Affairs — Travellers eligible to transit without a visa", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/transit-771/travellers-eligible-to-transit-without-visa" } },
      { source: { label: "Department of Home Affairs — Transit facilities at Australian airports", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/transit-771/transit-facilities-at-australian-airports" } },
    ],
    faq: [
      {
        q: "Przesiadka w Sydney między dwoma lotami trwa 10 godzin. Czy mogę przesiąść się bez wizy?",
        a: `Nie w ramach TWOV, ponieważ wymaga ono potwierdzonego lotu przesiadkowego w ciągu ${F.twovHours} godzin od przylotu. Potrzebna jest wiza – z polskim paszportem eVisitor – albo wiza tranzytowa (subclass 771).`,
      },
      {
        q: "Czy każde lotnisko ma strefę tranzytową?",
        a: "Home Affairs publikuje stronę o infrastrukturze tranzytowej na australijskich lotniskach. Warto ją sprawdzić i zapytać linię lotniczą o lotnisko, przez które się podróżuje.",
      },
    ],
  },
  {
    slug: "evisitor-aplikacja",
    enSlug: "australian-eta-app",
    added: ADDED,
    checked: CHECKED,
    title: "Czy istnieje aplikacja eVisitor? Nie – Australian ETA App służy tylko do ETA",
    description: `Wniosek o eVisitor składa się online w ImmiAccount. Australian ETA App służy wyłącznie do ETA (subclass 601) i wiąże się z opłatą serwisową ${F.etaFee}. Polski paszport nie jest na liście ETA.`,
    related: ["evisitor-czy-eta", "evisitor-wniosek-krok-po-kroku", "oficjalna-strona-evisitor", "uprawnione-paszporty"],
    blocks: [
      {
        p: "Do eVisitor nie ma aplikacji. Przewodnik Home Affairs po eVisitor wskazuje, że wniosek składa się online przez ImmiAccount i tam też sprawdza się jego status. Rządowa aplikacja dostępna w sklepach z aplikacjami – Australian ETA App – jest przeznaczona do innej wizy: Electronic Travel Authority (subclass 601).",
      },
      { h2: "Kto musi korzystać z Australian ETA App" },
      {
        p: `Według Home Affairs posiadacze paszportów uprawniających do ETA muszą składać wniosek o ETA przez Australian ETA App. Za ETA nie pobiera się opłaty wizowej, ale za korzystanie z aplikacji pobierana jest bezzwrotna opłata serwisowa w wysokości ${F.etaFee}. Osoby, które nie mogą skorzystać z aplikacji, mogą według Home Affairs złożyć wniosek o inną odpowiednią wizę przez ImmiAccount; posiadacze paszportów europejskich mogą kwalifikować się do eVisitor, za który nie pobiera się opłaty za wniosek.`,
      },
      { h2: "O aplikacji" },
      {
        ul: [
          "Wydawca: Department of Home Affairs (podany w App Store jako dostawca)",
          "Pobranie z Apple App Store i Google Play jest bezpłatne; App Store wymaga iOS 17.6 lub nowszego",
          "Potrzebny jest smartfon z aparatem, włączonym NFC i włączonymi usługami lokalizacji, ważny adres e-mail oraz środek płatności na opłatę serwisową",
        ],
      },
      { h2: "Co robi się w aplikacji" },
      {
        ul: [
          "Zeskanować paszport, aby automatycznie uzupełnić imię i nazwisko, datę urodzenia, numer paszportu i inne dane",
          "Zrobić sobie zdjęcie na żywo tym samym smartfonem; wykonuje się ono automatycznie, gdy owal na ekranie zmieni kolor na zielony",
          "Odpowiedzieć na pytania, zapłacić opłatę serwisową i wysłać wniosek",
          "Rodziny składające wnioski na tym samym urządzeniu mogą wysłać je i zapłacić razem",
          "Ktoś może pomóc przy wniosku, ale musi być wtedy osobiście obecny",
          "Funkcja „Visa check” w aplikacji pokazuje status wniosku",
        ],
      },
      { source: ETA_SRC },
      { source: EVISITOR_SRC },
      { source: { label: "Department of Home Affairs — ETA and AIA video guides", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/eta-and-aia-video-guides" } },
      { source: { label: "App Store — AustralianETA", url: "https://apps.apple.com/au/app/australianeta/id1527982364" } },
      { source: { label: "Google Play — AustralianETA", url: "https://play.google.com/store/apps/details?id=au.gov.homeaffairs.eta" } },
      {
        note: `Polski paszport jest na liście eVisitor, a nie na liście ETA – aplikacja nie jest więc potrzebna i nie służy do wniosku z polskim paszportem. Wniosek należy złożyć w ImmiAccount – tam eVisitor kosztuje ${F.fee}.`,
      },
    ],
  },
  {
    slug: "oficjalna-strona-evisitor",
    enSlug: "official-site",
    added: ADDED,
    checked: CHECKED,
    title: "Oficjalna strona eVisitor to ImmiAccount: jak ją rozpoznać i uniknąć oszustw",
    description:
      "Home Affairs nazywa ImmiAccount jedyną oficjalną stroną do składania wniosków o australijskie wizy. Oficjalne adresy i ostrzeżenia urzędu przed oszustwami.",
    related: ["evisitor-wniosek-krok-po-kroku", "evisitor-koszt", "evisitor-sprawdzenie-statusu", "evisitor-czeste-bledy"],
    blocks: [
      {
        p: "Department of Home Affairs określa ImmiAccount jako swój portal imigracyjny i „the only official website to use when applying for an Australian visa” – jedyną oficjalną stronę do składania wniosku o australijską wizę. Formularz wniosku o eVisitor znajduje się w ImmiAccount.",
      },
      { h2: "Oficjalne adresy" },
      {
        ul: [
          "Informacje o eVisitor: immi.homeaffairs.gov.au",
          "Logowanie do ImmiAccount i wnioski: online.immi.gov.au",
          "Australian ETA App (tylko do ETA): wydawana przez Department of Home Affairs",
        ],
      },
      { h2: "Ile kosztuje oficjalna droga" },
      {
        p: "Home Affairs pisze: „The eVisitor is free.” Na oficjalnej stronie nie pobiera się opłaty za wniosek.",
      },
      { h2: "Ostrzeżenia Home Affairs przed oszustwami" },
      {
        ul: [
          "E-mail rzekomo od Department of Home Affairs, którego adres nie kończy się na .gov.au, to oszustwo",
          "Jeśli ktoś żąda dodatkowej opłaty za wydanie wizy (czasem nazywanej „CIS charge”), należy zerwać kontakt – rząd Australii nie pobiera dodatkowych opłat za wydanie wiz",
          "Kto nie pozwala wglądać we własny wniosek w ImmiAccount, coś ukrywa",
          "Pismo o przyznaniu wizy, której nie można znaleźć w VEVO (Visa Entitlement Verification Online), jest prawdopodobnie fałszywe",
          "Pracownicy Home Affairs przez telefon zawsze podają swoje nazwisko i nigdy nie pytają o dane karty kredytowej ani hasła",
          "Należy kontaktować się wyłącznie z oficjalnymi instytucjami rządu Australii: stroną Home Affairs, Australian Biometric Collection Centres lub australijską ambasadą, wysoką komisją albo konsulatem w swoim kraju",
        ],
      },
      { h2: "Gdy wniosek składa ktoś inny" },
      {
        p: "ImmiAccount może założyć sam wnioskodawca, członek rodziny w jego imieniu albo znajomy, który pomaga przy wniosku. Home Affairs zaznacza, że w Australii zabronione jest odpłatne pomaganie w sprawach imigracyjnych przez osoby niebędące zarejestrowanym agentem migracyjnym (Migration Agent) ani prawnikiem z uprawnieniami w Australii – oraz że to wnioskodawca pozostaje odpowiedzialny za sprawdzenie warunków wizy, nawet jeśli wniosek składa ktoś inny.",
      },
      { source: { label: "Department of Home Affairs — How to avoid being scammed", url: "https://immi.homeaffairs.gov.au/help-support/visa-scams/what-you-need-to-know" } },
      { source: { label: "Department of Home Affairs — Visa scams", url: "https://immi.homeaffairs.gov.au/help-support/visa-scams" } },
      { source: { label: "Department of Home Affairs — Applying online in ImmiAccount", url: "https://immi.homeaffairs.gov.au/help-support/applying-online-or-on-paper/online" } },
      { source: { label: "Department of Home Affairs — Who can help with your application", url: "https://immi.homeaffairs.gov.au/help-support/who-can-help-with-your-application/overview" } },
      { source: EVISITOR_SRC },
      {
        note: "Ten serwis jest niezależnym przewodnikiem, a nie stroną rządową. Nie przyjmujemy wniosków ani płatności.",
      },
    ],
  },
  {
    slug: "zezwolenia-na-podroz-porownanie",
    enSlug: "travel-authorisations-compared",
    added: ADDED,
    title: "Jakie zezwolenie na podróż jest potrzebne? NZeTA, eVisitor, K-ETA, ESTA i inne w porównaniu",
    description:
      "Podobne nazwy, zupełnie różne zasady. Który system dotyczy którego kierunku, ile kosztuje i jakie błędy wynikają z pomyłek.",
    related: ["evisitor-czy-eta", "uprawnione-paszporty", "evisitor-koszt"],
    blocks: [
      {
        p: "Elektroniczne zezwolenia na podróż z zewnątrz wydają się wymienne. Nie są. Każdy kraj prowadzi własny system z własną listą uprawnionych, własną ceną i własnym rozumieniem tego, czym ten dokument w ogóle jest – niektóre są wizami, inne wyraźnie nie.",
      },
      {
        p: "Ta strona pokazuje, co jest czym. W przypadku Australii i polskiego paszportu jest to eVisitor – i jest bezpłatny.",
      },
      {
        note: "Jedna zasada obowiązuje wszędzie: wniosek składa się na stronie rządu danego kraju, a żadna agencja nie przyspieszy decyzji. Serwisy pobierające wielokrotność oficjalnej opłaty wypełniają za podróżnego ten sam formularz.",
      },
      { h2: "Australia – eVisitor lub ETA" },
      {
        p: `eVisitor (subclass 651) jest wizą i jest bezpłatny. Podróżni, których paszportu nie ma na liście eVisitor, korzystają z ETA (subclass 601), która kosztuje ${F.etaFee} i której wniosek składa się w oficjalnej aplikacji. Obie pozwalają na pobyty do ${F.stayMonths} miesięcy i są ważne ${F.validMonths} miesięcy. Polska jest tylko na liście eVisitor – z polskim paszportem ETA nie wchodzi w grę.`,
      },
      { h2: "Nowa Zelandia – NZeTA" },
      {
        p: "Zezwolenie na podróż wydawane przed wyjazdem dla paszportów z krajów zwolnionych z obowiązku wizowego, a nie wiza. Koszt składa się z dwóch części: opłaty za wniosek i osobnej opłaty na ochronę przyrody i turystykę – dlatego podawane łączne kwoty różnią się w zależności od źródła.",
      },
      { h2: "Korea Południowa – K-ETA" },
      {
        p: "Wiele obywatelstw jest obecnie tymczasowo zwolnionych z K-ETA. Pierwsze pytanie brzmi więc, czy jest ona w ogóle potrzebna – a dopiero potem, jak złożyć wniosek.",
      },
      { h2: "Wielka Brytania – ETA" },
      {
        p: "Dotyczy wizyt do 6 miesięcy w Wielkiej Brytanii, na Jersey, Guernsey i wyspie Man. GOV.UK podaje koszt £20. Wniosek składa się przez oficjalny serwis.",
      },
      { source: { label: "GOV.UK — Apply for an electronic travel authorisation (ETA)", url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta" } },
      { h2: "USA – ESTA, Kanada – eTA" },
      {
        p: "Oba kraje prowadzą podobne systemy dla podróżnych zwolnionych z obowiązku wizowego. Nie podajemy tu ich opłat, ponieważ w chwili pisania tej strony nie mogliśmy potwierdzić aktualnych kwot w oficjalnych źródłach – a nieaktualna cena jest gorsza niż żadna. Należy sprawdzać bezpośrednio oficjalne strony i tylko je.",
      },
      {
        ul: [
          "USA: esta.cbp.dhs.gov",
          "Kanada: canada.ca (Immigration, Refugees and Citizenship Canada)",
        ],
      },
      { h2: "Błędy, które naprawdę kosztują" },
      {
        ul: [
          "Założenie, że jedno zezwolenie obejmuje podróż przez kilka krajów. Każdy kierunek trzeba rozpatrzyć osobno, także przesiadkę, podczas której opuszcza się lotnisko.",
          "Założenie, że chodzi o wizę. Niektóre zezwolenia są wizami, inne nie – a ta różnica decyduje o tym, co wolno robić na miejscu.",
          "Założenie, że podana cena jest ceną końcową. Kilka systemów pobiera dodatkową opłatę lub inną kwotę w zależności od drogi złożenia wniosku.",
          "Wniosek przez płatnego pośrednika w przekonaniu, że będzie szybciej. To ten sam formularz i ta sama decyzja.",
        ],
      },
      { h2: "Sprawdzić własny paszport, a nie podsumowanie" },
      {
        p: "Listy uprawnionych się zmieniają, a osoby z dwoma paszportami często otrzymują dwie różne odpowiedzi. Każdy z wymienionych systemów oferuje oficjalne sprawdzenie. Należy z niego skorzystać dla paszportu, z którym faktycznie się podróżuje.",
      },
    ],
  },
];
