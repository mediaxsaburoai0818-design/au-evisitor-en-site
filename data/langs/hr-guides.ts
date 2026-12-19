import { FACTS as F } from "./_schema";
import type { Article } from "./_schema";
const DECISION_HR = "od nekoliko minuta do nekoliko dana"; // = F.decisionTypical（表示用・クロアチア語）

/**
 * 英語ページの横展開（クロアチア語版・2026-12-19）。モデル＝de-guides.ts（14本・同順・同 enSlug）。
 * ⚠️ 数値は F（data/facts.ts）から入れる。本文に直接書かない。
 * ⚠️ 読者＝クロアチア旅券保持者。eVisitor 対象（36か国リストにクロアチアあり・無料）。
 *    クロアチアは ETA 601 のリストに無い（2026-12-19 公式ページで確認）＝ETA を使えるかのように書かない。
 *    de 版の「ドイツは両方のリストにある」系の記述は「クロアチアは eVisitor のリストだけ」に置き換え済み。
 * ⚠️ 文体は敬称「Vi」（Vaš / Vam を大文字）で統一したビジネス文体。Markdown 禁止・アフィリエイトリンク禁止。
 * ⚠️ スラッグは evisitor-kit/slugs/hr.txt の対応表どおり。
 * ⚠️ new-passport-after-approval（nova-putovnica-nakon-odobrenja）は公式（passport-details）どおり
 *    「ImmiAccount で旅券情報を更新→3営業日で既存ビザに紐付け」。再申請が必要なのは ETA 601 だけ。
 */
const ADDED = "2026-12-19";
const CHECKED = "15. studenoga 2026.";
/** 表示用（クロアチア語の小数点）= F.customsAlcoholLitres */
const ALCOHOL_L = String(F.customsAlcoholLitres).replace(".", ",");
const EVISITOR_SRC = { label: "Department of Home Affairs — eVisitor (subclass 651)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/evisitor-651" };
const ETA_SRC = { label: "Department of Home Affairs — Electronic Travel Authority (subclass 601)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/electronic-travel-authority-601" };
const DUTY_SRC = { label: "Australian Border Force / Home Affairs — Duty free concessions", url: "https://www.abf.gov.au/entering-and-leaving-australia/duty-free" };

export const hrGuides: Article[] = [
  {
    slug: "izlazak-i-ponovni-ulazak",
    enSlug: "leaving-and-returning",
    added: ADDED,
    title: "Izlazak i ponovni ulazak: počinju li nova tri mjeseca?",
    description:
      "Svaki ulazak ponovno pokreće tromjesečno razdoblje. Boravci koji slijede neposredno jedan za drugim ipak izazivaju pitanja, a granični službenici mogu odbiti ulazak.",
    related: ["dolazak-u-australiju", "povrat-poreza-trs", "tekucine-u-rucnoj-prtljazi"],
    blocks: [
      {
        p: `Svakim dolaskom počinje novo razdoblje boravka do ${F.stayMonths} mjeseca. Kratki izlet na Novi Zeland ili Bali stoga doista ponovno pokreće razdoblje za svaki boravak – pod uvjetom da je viza i dalje valjana.`,
      },
      { h2: "No to je i dalje viza za posjetitelje" },
      {
        p: "eVisitor se odobrava pod uvjetom da u Australiju dolazite u posjet. Tko devet od dvanaest mjeseci provede u Australiji i odlazi samo nakratko, nije posjetitelj – on ondje živi na turističkoj vizi. Granični službenici procjenjuju obrazac svih ulazaka u putovnici, a ne samo trenutačni ulazak.",
      },
      { h2: "Što Vam može zatrebati pri ponovnom ulasku" },
      {
        ul: [
          "Kartu za nastavak putovanja ili povratnu kartu",
          "Dovoljno sredstava za boravak",
          "Dokaze da se vraćate kući: posao, studij, ugovor o najmu, obitelj",
          "Razlog zbog kojeg se vraćate tako brzo",
        ],
      },
      { h2: "Ako Vam je ulazak odbijen" },
      {
        p: "Valjana viza dopuštenje je za putovanje, a ne jamstvo ulaska. Ako službenik nije uvjeren da ste stvarni posjetitelj, viza se može poništiti na granici, a Vi biti vraćeni prvim raspoloživim letom. Takav slučaj ostaje zabilježen pri svim budućim zahtjevima.",
      },
      { source: EVISITOR_SRC },
      {
        note: `eVisitor prestaje vrijediti istekom valjanosti – ${F.validMonths} mjeseci od odobrenja. Prije rezervacije sljedećeg putovanja pred kraj tog razdoblja preporučujemo da provjerite datum odobrenja vize.`,
      },
    ],
  },
  {
    slug: "pitanja-na-granici",
    enSlug: "border-questions",
    added: ADDED,
    title: "Što Vas pitaju po dolasku u Australiju",
    description:
      "Imigracija, carina i biosigurnost tri su odvojene kontrole s različitim pitanjima. Tko ih razlikuje, prolazi kroz njih znatno brže.",
    related: ["dolazak-u-australiju", "smartgate-australija", "lijekovi-na-putovanju"],
    blocks: [
      {
        p: "Putnici u dolasku ne prolaze jednu, nego tri kontrole. Provode ih različite službe i svaka obraća pozornost na nešto drugo. Tko na pitanje jedne službe odgovara kao da razgovara s drugom, sam se usporava.",
      },
      { h2: "1. Imigracija – jeste li stvarni posjetitelj?" },
      {
        ul: [
          "Koliko dugo traje boravak i gdje odsjedate",
          "Imate li kartu za nastavak putovanja ili povratnu kartu",
          "Kako se financira putovanje",
          "Planirate li raditi – na ovoj vizi rad nije dopušten",
        ],
      },
      { h2: "2. Carina – plaćaju li se davanja?" },
      {
        p: `Robu iznad bescarinskog ograničenja i gotovinu od praga prijave potrebno je prijaviti. Ograničenje za opću robu iznosi ${F.customsGoodsAllowance} za osobe od ${F.customsAgeMin} godina i starije (${F.customsGoodsAllowanceMinor} za mlađe osobe).`,
      },
      { h2: "3. Biosigurnost – što je u prtljazi?" },
      {
        p: "Na ovoj kontroli posrću nepripremljeni putnici. Australija pita za hranu, biljne i životinjske proizvode te sve što je bilo u dodiru sa zemljom ili slatkom vodom. Prijava ništa ne košta; neprijavljivanje može stajati vize.",
      },
      { h2: "Incoming Passenger Card" },
      {
        p: "Carinske i biosigurnosne izjave daju se na kartici Incoming Passenger Card koja se ispunjava prije slijetanja. Shvatite je ozbiljno: kartica je pravno obvezujuća izjava. Ako službenik u prtljazi pronađe neprijavljeni predmet, kartica služi kao dokaz da ste izjavili kako ništa takvo ne nosite.",
      },
      { source: DUTY_SRC },
      {
        note: "Ako niste sigurni morate li nešto prijaviti, označite „Da” i odluku prepustite službeniku. Tko prijavi predmet za koji se pokaže da je dopušten, ne mora se bojati kazne.",
      },
    ],
  },
  {
    slug: "biosigurnost-australija",
    enSlug: "biosecurity",
    added: ADDED,
    title: "Biosigurnost u Australiji: što morate prijaviti – i zašto je ulog viza",
    description: `Za neprijavljenu biosigurnosno rizičnu robu prijeti novčana kazna do ${F.biosecurityPenaltyUnits} kaznenih jedinica – a nositeljima viza poništenje vize i razdoblje zabrane.`,
    related: ["dolazak-u-australiju", "lijekovi-na-putovanju", "smartgate-australija"],
    blocks: [
      {
        p: "Australija je otok s poljoprivredom koju želi zaštititi. Biosigurnosni propisi stoga su strogi i provode se u zračnoj luci, a ne tek kasnije u uredu. Tko izjavu shvaća kao formalnost, bit će otkriven.",
      },
      { h2: "Kazna" },
      {
        p: `Kazna za neprijavljenu robu može iznositi do ${F.biosecurityPenaltyUnits} kaznenih jedinica (penalty units). Vrijednost jedne kaznene jedinice u dolarima utvrđena je zakonom i redovito se povećava: stranica ministarstva navodi ${F.biosecurityFineDaff} za ${F.biosecurityPenaltyUnits} jedinica, dok ministrova obavijest o usklađivanju iz 2023. navodi ${F.biosecurityFineIndexed} za istih ${F.biosecurityPenaltyUnits} jedinica. Prije nego što se oslonite na taj iznos, provjerite aktualnu vrijednost na službenoj stranici.`,
      },
      { h2: "Za nositelje viza novčana kazna nije najgore" },
      {
        p: `Putnici koji dobiju kaznu mogu biti upućeni na poništenje vize. Poništena viza znači udaljavanje iz Australije prvim raspoloživim letom te razdoblje od ${F.visaCancelExclusionYears} godine u kojem ne možete ponovno podnijeti zahtjev.`,
      },
      { h2: "Što se doista provjerava" },
      {
        ul: [
          "Sva hrana – uključujući grickalice podijeljene u zrakoplovu",
          "Meso, mliječni proizvodi, jaja, med i sve što ih sadrži",
          "Svježe voće i povrće, sjemenke, orašasti plodovi",
          "Biljni materijal – drveni predmeti, pleteni proizvodi, cvijeće",
          "Planinarske cipele, šatori i sportska oprema s ostacima zemlje ili biljaka",
          "Sve što se koristilo uz životinje ili u slatkoj vodi",
        ],
      },
      { h2: "Prije pakiranja" },
      {
        ul: [
          "Očistite zemlju s obuće i opreme kod kuće, a ne tek u redu",
          "Pojedite ili bacite hranu prije slijetanja",
          "Prijavite suvenire od drva i pruća – smatraju se rizičnom robom, a ne zanimljivostima",
        ],
      },
      { source: { label: "Department of Agriculture, Fisheries and Forestry — Infringement notices at the airport", url: "https://www.agriculture.gov.au/biosecurity-trade/policy/legislation/compliance/infringement-notice-scheme/infringement-notices-at-the-airport" } },
      {
        note: "Ispred biosigurnosne kontrole nalaze se spremnici za otpad. Njihovo korištenje ništa ne košta. Ako Vas zateknu s predmetom u prtljazi nakon što ste označili „Ne” – košta.",
      },
    ],
  },
  {
    slug: "carinske-olaksice",
    enSlug: "customs-allowances",
    added: ADDED,
    title: "Bescarinska ograničenja u Australiji: roba, alkohol, duhan",
    description: `Odrasli mogu bez carine unijeti robu u vrijednosti od ${F.customsGoodsAllowance}, ${ALCOHOL_L} litre alkohola i ${F.customsTobaccoGrams} g duhana. Sve iznad toga potrebno je prijaviti.`,
    related: ["dolazak-u-australiju", "novac-i-napojnice", "povrat-poreza-trs", "pusenje-vape-alkohol"],
    blocks: [
      {
        p: "Carina je zasebna kontrola, neovisna o biosigurnosti. Biosigurnost pita predstavlja li predmet opasnost za Australiju; carina pita plaćaju li se za njega carina i porezi. Moguće je proći jednu kontrolu, a biti zaustavljen na drugoj.",
      },
      { h2: "Ograničenja" },
      {
        ul: [
          `Opća roba: ${F.customsGoodsAllowance} za osobe od ${F.customsAgeMin} godina i starije, ${F.customsGoodsAllowanceMinor} za osobe mlađe od ${F.customsAgeMin} godina`,
          `Alkohol: ${ALCOHOL_L} litre, od ${F.customsAgeMin} godina`,
          `Duhan: ${F.customsTobaccoGrams} grama u bilo kojem obliku te jedna otvorena kutija, od ${F.customsAgeMin} godina`,
        ],
      },
      { h2: "Česti nesporazumi" },
      {
        ul: [
          "Duty free roba kupljena na putu u Australiju ulazi u ograničenje",
          "Darovi se također računaju – odlučuje vrijednost onoga što nosite, a ne koliko ste platili za stvari za sebe",
          "Obitelji ne mogu uvijek spajati svoja ograničenja onako kako pretpostavljaju; provjerite to prije putovanja",
        ],
      },
      { h2: "Ako prekoračite ograničenje" },
      {
        p: "Prijavite robu i predočite dokaze o kupnji kako bi se mogli obračunati carina i porezi. Tko ne prijavi robu iznad ograničenja, riskira kazne, kazneni postupak ili poništenje vize. Prijava znači samo plaćanje onoga što se duguje.",
      },
      { source: DUTY_SRC },
      {
        note: `Obveza prijave na granici odnosi se i na gotovinu: gotovinu i platežna sredstva poput putničkih čekova ukupne vrijednosti ${F.cashReportThreshold} ili više potrebno je prijaviti – kako se to radi, opisano je na stranici o novcu i napojnicama.`,
      },
    ],
  },
  {
    slug: "rad-i-studiranje",
    enSlug: "working-and-studying",
    added: ADDED,
    title: "Što nije dopušteno na eVisitoru: rad i studij dulji od tri mjeseca",
    description: `eVisitor je viza za posjetitelje. Rad za australskog poslodavca nije dopušten, a studij je ograničen na ${F.studyMonths} mjeseca.`,
    related: ["dolazak-u-australiju", "zdravstvena-skrb-posjetitelji"],
    blocks: [
      {
        p: `Budući da je eVisitor besplatan i brzo se odobrava, neki ga smatraju neobvezujućim dopuštenjem da ${F.stayMonths} mjeseca rade što god žele. To nije tako. Riječ je o vizi za posjetitelje s uvjetima, a ti se uvjeti provode.`,
      },
      { h2: "Rad" },
      {
        p: "Ne smijete raditi za australskog poslodavca. Aktivnosti u okviru poslovnog posjeta nešto su drugo od rada: sudjelovanje na sastancima, pregovorima ili konferenciji u pravilu je dopušteno; plaća australske tvrtke za obavljeni rad – nije.",
      },
      { h2: "Rad na daljinu za poslodavca izvan Australije" },
      {
        p: "Rad na daljinu za dosadašnjeg poslodavca u inozemstvu siva je zona koja ovisi o konkretnom slučaju – i to nije pitanje koje bi trebala rješavati usporedna stranica. Ako putovanje ovisi o odgovoru, razjasnite to s Department of Home Affairs prije rezervacije.",
      },
      { h2: "Studij" },
      {
        p: `Studij je ograničen na ${F.studyMonths} mjeseca. Kratki tečaj je u redu, cijeli semestar nije. Za dulji studij potrebna je studentska viza za koju se zahtjev podnosi prije putovanja.`,
      },
      { h2: "Zašto je to važnije nego što se čini" },
      {
        p: `Kršenje uvjeta vize može dovesti do poništenja vize, udaljavanja i razdoblja zabrane do ${F.visaCancelExclusionYears} godine. Prava cijena pogreške nije novčana kazna – nego to što se ne možete vratiti.`,
      },
      { source: EVISITOR_SRC },
    ],
  },
  {
    slug: "evisitor-odbijen",
    enSlug: "if-your-application-is-refused",
    added: ADDED,
    title: "Što se događa ako zahtjev za eVisitor bude odbijen?",
    description:
      "Odbijanje mijenja ono što trebate učiniti dalje. Što provjeriti, što izbjegavati i zašto je trenutačno ponovno podnošenje zahtjeva obično pogreška.",
    related: ["evisitor-ceste-pogreske", "evisitor-ili-eta", "prihvacene-putovnice"],
    blocks: [
      {
        p: `Većina zahtjeva za eVisitor rješava se u roku ${DECISION_HR}. Ako je zahtjev odbijen, najprije trebate razumjeti zašto.`,
      },
      { h2: "Ne podnosite odmah novi zahtjev" },
      {
        p: "Isti zahtjev podnesen još jednom obično završava istim ishodom, a niz ponovljenih zahtjeva ne pomaže. Pročitajte odluku – u njoj je naveden razlog.",
      },
      { h2: "Česti razlozi" },
      {
        ul: [
          "Putovnica nije na popisu za eVisitor – tada pravi put može biti ETA ili turistička viza. To se ne odnosi na hrvatsku putovnicu; odnosi se primjerice na suputnike s drugom putovnicom.",
          "Podaci se nisu točno podudarali s putovnicom. Imena, prezimena, brojeve i datume unesite onako kako su navedeni u putovnici.",
          "Odgovor o zdravlju ili kaznenoj evidenciji zahtijevao je provjeru umjesto automatske odluke.",
        ],
      },
      { h2: "Ako su letovi već rezervirani" },
      {
        p: "Nemojte krenuti na put u uvjerenju da se stvar može riješiti u zračnoj luci. Bez valjane vize nećete biti pušteni u zrakoplov. Razgovarajte sa zračnim prijevoznikom o promjeni rezervacije, a istodobno razjasnite koji je zahtjev pravi.",
      },
      {
        note: `Odbijanje nije isto što i poništenje. Ako se poništi viza koju već imate, pri budućim zahtjevima može vrijediti razdoblje zabrane do ${F.visaCancelExclusionYears} godine.`,
      },
      { source: { label: "Department of Home Affairs — eVisitor (subclass 651)", url: F.officialUrl } },
    ],
  },
  {
    slug: "evisitor-za-djecu",
    enSlug: "travelling-with-children",
    added: ADDED,
    title: "Trebaju li djeca vlastiti eVisitor?",
    description:
      "Svaka osoba koja putuje treba vlastitu vizu, pa i dojenčad. Djeca nisu obuhvaćena eVisitorom roditelja; zahtjev se podnosi na isti način.",
    related: ["dolazak-u-australiju", "smartgate-australija", "zdravstvena-skrb-posjetitelji"],
    blocks: [
      {
        p: "Da. eVisitor je vezan uz putovnicu, pa svaki član obitelji treba vlastiti – uključujući dojenče koje putuje u krilu roditelja.",
      },
      { h2: "Kako podnijeti zahtjev za dijete" },
      {
        p: "Zahtjev se podnosi na ime djeteta, s njegovom vlastitom putovnicom. Može ga ispuniti roditelj ili skrbnik. I za djecu je viza besplatna; nema posebne naknade.",
      },
      { h2: "Najprije provjerite putovnicu" },
      {
        p: `Putovnice za djecu često se izdaju na kraće razdoblje od putovnica za odrasle. Putovnica koja istječe tijekom ${F.validMonths} mjeseci valjanosti vize čest je uzrok kasnijih problema, jer je viza vezana uz putovnicu za koju je odobrena.`,
      },
      { h2: "Ako dijete putuje s jednim roditeljem ili s drugim osobama" },
      {
        p: "Na granici Australija može pitati za suglasnost osoba ovlaštenih za skrb. Suglasnost roditelja koji ne putuje i preslika eventualnih dokumenata o skrbništvu nisu uvjet za vizu, ali pomažu izbjeći predvidivo kašnjenje.",
      },
      { source: { label: "Department of Home Affairs — eVisitor (subclass 651)", url: F.officialUrl } },
    ],
  },
  {
    slug: "nova-putovnica-nakon-odobrenja",
    enSlug: "new-passport-after-approval",
    added: ADDED,
    title: "Nova putovnica nakon odobrenja eVisitora – što sada?",
    description:
      "Viza je vezana uz putovnicu za koju je odobrena. Nova putovnica je ne poništava, ali o njoj morate obavijestiti nadležno tijelo.",
    related: ["evisitor-ceste-pogreske", "evisitor-provjera-statusa", "evisitor-dokumenti"],
    blocks: [
      {
        p: "To se događa vrlo često: putovnica se zamijeni nakon isteka, nakon gubitka ili nakon promjene prezimena – i pretpostavlja se da je viza propala. Nije. Ali ona ne prelazi sama na novu putovnicu.",
      },
      { h2: "Što se zapravo događa" },
      {
        p: "eVisitor ostaje vezan uz broj putovnice za koju je odobren. Zračni prijevoznici i granični sustavi provjeravaju putovnicu koju pokažete. Ako je to nova putovnica, vezu je najprije potrebno ažurirati.",
      },
      { h2: "Što trebate učiniti" },
      {
        ul: [
          "Prijavite se u ImmiAccount i otvorite zahtjev za eVisitor.",
          "Odaberite „Update details”, a zatim „Change of passport details”.",
          "Unesite podatke nove putovnice i razlog promjene te pošaljite podatke.",
          "Prema Department of Home Affairs nova putovnica povezuje se s postojećom vizom u roku od 3 radna dana.",
        ],
      },
      {
        p: "Ako promjenu nije moguće unijeti u ImmiAccount – primjerice zato što se zahtjev ne može uvesti u ImmiAccount ili se u putovnici promijenio datum rođenja – Home Affairs upućuje na internetski obrazac „New Passport Details”. Njegova obrada traje do 14 dana.",
      },
      {
        note: "Učinite to odmah nakon primitka nove putovnice, a ne tek u zračnoj luci. To se odnosi na eVisitor. ETA (subclass 601) ne može se prenijeti na novu putovnicu – nositelji ETA-e s novom putovnicom podnose zahtjev za novu ETA-u.",
      },
      { source: { label: "Department of Home Affairs — You have a new passport", url: "https://immi.homeaffairs.gov.au/change-in-situation/passport-details" } },
    ],
  },
  {
    slug: "prihvacene-putovnice",
    enSlug: "eligible-passports",
    added: ADDED,
    checked: CHECKED,
    title: `S kojim putovnicama možete dobiti eVisitor? ${F.eligibleCountries} zemalja – i tko koristi ETA-u`,
    description: `eVisitor je dostupan državljanima ${F.eligibleCountries} europskih zemalja, uključujući Hrvatsku. Potpuni popis, britanske putovnice koje ne ispunjavaju uvjete i usporedba s ETA-om.`,
    related: ["evisitor-ili-eta", "sto-je-evisitor", "tranzit-kroz-australiju", "evisitor-aplikacija"],
    blocks: [
      {
        p: `Možete li dobiti eVisitor (subclass 651) ovisi o državljanstvu i putovnici koju imate – a ne o mjestu prebivališta. Prema Department of Home Affairs morate biti državljanin jedne od ${F.eligibleCountries} zemalja i imati valjanu putovnicu te zemlje. Hrvatska je na tom popisu.`,
      },
      { h2: `${F.eligibleCountries} zemalja za eVisitor` },
      {
        p: "Andora, Austrija, Belgija, Bugarska, Cipar, Češka, Danska, Estonija, Finska, Francuska, Grčka, Hrvatska, Irska, Island, Italija, Latvija, Lihtenštajn, Litva, Luksemburg, Mađarska, Malta, Monako, Nizozemska, Njemačka, Norveška, Poljska, Portugal, Rumunjska, Republika San Marino, Slovačka, Slovenija, Španjolska, Švedska, Švicarska, Ujedinjeno Kraljevstvo (samo British Citizen) i Vatikan.",
      },
      { h2: "Putovnice koje ne ispunjavaju uvjete" },
      {
        ul: [
          "Za Ujedinjeno Kraljevstvo na popisu su samo putovnice British Citizen",
          "Putovnice British National (Overseas), British Dependent Territories Citizen, British Overseas Citizen, British Protected Person ni British Subject ne mogu se koristiti",
          "Ne može se koristiti putovnica za strance, isprava o identitetu (certificate of identity) ni druga putna isprava poput titre de voyage",
          "Za Vatikan putovnica mora navoditi vatikansko državljanstvo (Sveta Stolica)",
        ],
      },
      { h2: "Ako Vaša putovnica nije na popisu" },
      {
        p: `ETA (subclass 601) ima vlastiti popis od ${F.etaEligibleCountries} putovnica. Na njemu su među ostalima Brunej, Hong Kong (Posebna upravna regija Kine), Japan, Kanada, Malezija, Singapur, Južna Koreja, Tajvan (osim službenih i diplomatskih putovnica), SAD te Ujedinjeno Kraljevstvo – British National (Overseas). ETA stoji ${F.etaFee} kao naknada za uslugu aplikacije. Nositelji drugih putovnica mogu ispunjavati uvjete za turističku vizu (subclass 600).`,
      },
      { h2: "Putovnice na oba popisa – Hrvatske među njima nema" },
      {
        p: `Prema našoj usporedbi obaju službenih popisa ${F.bothListsCountries} putovnica nalazi se na oba. Preostalih ${F.eligibleCountries - F.bothListsCountries} zemalja za eVisitor nije na popisu za ETA: Bugarska, Cipar, Češka, Estonija, Hrvatska, Latvija, Litva, Mađarska, Poljska, Rumunjska, Slovačka i Slovenija. Hrvatska putovnica stoga je samo na popisu za eVisitor – s hrvatskom putovnicom ne možete podnijeti zahtjev za ETA-u. Za putovnice s obaju popisa stranica o ETA-i navodi da nositelji europskih putovnica „mogu” ispunjavati uvjete za eVisitor („may be eligible”) i da podnošenje zahtjeva za njega ništa ne košta.`,
      },
      { h2: "Situacije u kojima Home Affairs upućuje na drugu vizu" },
      {
        ul: [
          "Osuđujuća presuda u bilo kojoj zemlji: Home Affairs preporučuje zahtjev za turističku vizu (subclass 600) i napominje da ulazak na eVisitoru unatoč osudi može dovesti do odbijanja ulaska",
          "Osposobljavanje u ustanovi za skrb o djeci, studij ili osposobljavanje za liječnika, stomatologa, medicinsku sestru ili bolničara, odnosno boravak u zdravstvenim ustanovama ili bolnicama: podnesite zahtjev za turističku vizu (subclass 600) i obavite liječnički pregled",
          "Australski državljani ne mogu podnijeti zahtjev ni za eVisitor ni za ETA-u, čak i ako dodatno imaju putovnicu koja ispunjava uvjete – za ulazak u Australiju vizu ne trebaju",
          "Obitelji: za svakog člana obitelji potreban je zaseban zahtjev, uključujući djecu upisanu u putovnicu roditelja",
        ],
      },
      { source: EVISITOR_SRC },
      { source: ETA_SRC },
      {
        note: "Popisi se mogu mijenjati. Prije podnošenja zahtjeva provjerite službenu stranicu za putovnicu s kojom doista putujete.",
      },
    ],
    faq: [
      {
        q: "Imam putovnicu British National (Overseas). Mogu li dobiti eVisitor?",
        a: "Ne. Putovnice BN(O) isključene su iz eVisitora. Putovnica BN(O) nalazi se, međutim, na popisu za ETA-u (subclass 601).",
      },
      {
        q: "Živim u Hrvatskoj, ali imam putovnicu izvan Europe. Ispunjavam li uvjete?",
        a: "Ne. eVisitor zahtijeva državljanstvo jedne od navedenih zemalja i valjanu putovnicu te zemlje. Mjesto prebivališta tu ništa ne mijenja.",
      },
    ],
  },
  {
    slug: "evisitor-ceste-pogreske",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    title: "Kako izbjeći pogreške kod eVisitora – uz upute Department of Home Affairs",
    description:
      "Pogrešno napisano ime, pogrešan format datuma, zahtjev podnesen iz Australije, rezervacija prije odobrenja vize: pogreške na koje upozorava Home Affairs.",
    related: ["evisitor-dokumenti", "evisitor-odbijen", "evisitor-zahtjev-korak-po-korak", "sluzbena-stranica-evisitor"],
    blocks: [
      {
        p: "eVisitor je besplatan i obično se brzo odobrava – to navodi na žurno ispunjavanje zahtjeva. Department of Home Affairs navodi točke koje treba provjeriti. Svaka od sljedećih točaka potječe s njegove stranice o eVisitoru.",
      },
      { h2: "Prije slanja" },
      {
        ul: [
          "Ime i prezime napisani su kao u putovnici, uključujući drugo ime, i nije ih izmijenio automatski ispravak na uređaju",
          "Putovnica je iz jedne od zemalja koje ispunjavaju uvjete za eVisitor",
          "Datum rođenja unesen je u formatu dd/mm/yy (dan/mjesec/godina)",
          "Adresa e-pošte unesena je ispravno",
        ],
      },
      {
        p: "Home Affairs upozorava: ako se viza odobri na temelju pogrešnih podataka, moguća su kašnjenja ili odbijanje ulaska u Australiju.",
      },
      { h2: "Zahtjev s pogrešnog mjesta" },
      {
        p: "U trenutku podnošenja zahtjeva morate biti izvan Australije – kao i u trenutku donošenja odluke.",
      },
      { h2: "Rezervacija prije odobrenja vize" },
      {
        p: "Home Affairs preporučuje da ne organizirate putovanje u Australiju prije nego što Vas tijelo pisanim putem obavijesti o odobrenju vize.",
      },
      { h2: "Čekanje e-pošte koja ne stiže" },
      {
        p: "Ako u roku od 12 sati od podnošenja zahtjeva ne primite e-poštu, provjerite status zahtjeva u ImmiAccountu.",
      },
      { h2: "Prešućivanje osude" },
      {
        p: "Osobama osuđenima u bilo kojoj zemlji Home Affairs preporučuje zahtjev za turističku vizu (subclass 600). Ako ipak podnosite zahtjev za eVisitor, morate navesti sva kaznena djela i istinito odgovoriti na svako pitanje.",
      },
      { h2: "Pogreške tijekom boravka" },
      {
        ul: [
          "Rad: eVisitor nije radna viza. Plaćeni rad za australskog poslodavca nije dopušten, a tko radi ili namjerava raditi, riskira poništenje vize",
          "Pretpostavka da krstarenje u oba smjera ponovno pokreće razdoblje boravka: prema Home Affairs to nije tako",
          "Dugi ili česti boravci: pri sljedećem dolasku mogu Vas pitati o svrsi putovanja, a viza se može poništiti ako ne budete prepoznati kao stvarni posjetitelj",
          "Ostanak nakon isteka vize bez druge vize: tada u Australiji boravite nezakonito (unlawful non-citizen) i možete biti deportirani",
        ],
      },
      { h2: "Ako suputnici podnose zahtjev za ETA-u" },
      {
        p: "Za nositelja hrvatske putovnice relevantan je eVisitor – Hrvatska nije na popisu za ETA-u. Ako suputnik ima putovnicu koja ispunjava uvjete za ETA-u, važne su tri točke sa stranice o ETA-i: podaci u ETA-i moraju se točno podudarati s putovnicom, a Home Affairs ih nakon odobrenja ne može promijeniti; nova putovnica okončava valjanost ETA-e i zahtijeva novi zahtjev; a nakon upućivanja na daljnju obradu (referral) novi zahtjevi za ETA-u u aplikaciji dovode do istog ishoda.",
      },
      { source: EVISITOR_SRC },
      { source: ETA_SRC },
      {
        note: "Ako se nakon podnošenja zahtjeva promijene broj telefona, adresa e-pošte, adresa stanovanja ili putovnica, stranica o eVisitoru traži da obavijestite nadležno tijelo. Slijedite korake opisane na toj stranici.",
      },
    ],
  },
  {
    slug: "tranzit-kroz-australiju",
    enSlug: "transit",
    added: ADDED,
    checked: CHECKED,
    title: `Tranzit kroz Australiju: pravilo od ${F.twovHours} sati i tranzitna viza`,
    description: `I u tranzitu je potrebna viza ili dopuštenje. Kada je dovoljan eVisitor, pravilo od ${F.twovHours} sati bez vize i tranzitna viza od ${F.transitVisaHours} sata.`,
    related: ["prihvacene-putovnice", "tekucine-u-rucnoj-prtljazi", "zracne-luke-australija", "evisitor-ili-eta"],
    blocks: [
      {
        p: "Department of Home Affairs pojašnjava da svi stranci trebaju vizu ili dopuštenje za ulazak u Australiju – i pri kratkim boravcima te u tranzitu bez napuštanja zračne luke. To se dopuštenje može dobiti na tri načina.",
      },
      { h2: "1. Postojeći eVisitor (ili pravo na njega)" },
      {
        p: "Home Affairs navodi eVisitor, ETA-u, turističku vizu i APEC Business Travel Card među vizama koje omogućuju tranzit kroz Australiju; one omogućuju i dulji boravak. Ako putovanje uključuje presjedanje u Australiji, eVisitor ga obuhvaća.",
      },
      { h2: "2. Tranzit bez vize (TWOV)" },
      {
        p: "Bez vize možete presjedati samo ako su ispunjeni svi sljedeći uvjeti:",
      },
      {
        ul: [
          "U Australiju dolazite zrakoplovom",
          `Imate potvrđenu kartu za napuštanje Australije zrakoplovom prema trećoj zemlji u roku od ${F.twovHours} sati od dolaska`,
          "Imate valjanu putnu ispravu koja Vam omogućuje ulazak u odredišnu zemlju",
          "Prije leta za presjedanje ni iz kojeg razloga ne morate proći putovničku kontrolu ni napustiti tranzitnu zonu",
          "Imate putovnicu zemlje koja je na popisu TWOV",
        ],
      },
      {
        p: "Prema našoj usporedbi obaju službenih popisa svaka zemlja s popisa za eVisitor nalazi se i na popisu TWOV, koji obuhvaća i druge zemlje. Home Affairs napominje da se ove informacije ne odnose na osobe bez državljanstva i izbjeglice.",
      },
      { h2: "Ako morate proći putovničku kontrolu" },
      {
        p: "Kao česte razloge zbog kojih je potrebno proći putovničku kontrolu Home Affairs navodi preuzimanje i ponovnu predaju prtljage te let za presjedanje s drugog terminala – a za to je potrebna viza. Ako niste sigurni ispunjavate li uvjete za TWOV, Home Affairs preporučuje da za svaki slučaj podnesete zahtjev za vizu.",
      },
      { h2: "3. Tranzitna viza (subclass 771)" },
      {
        ul: [
          `Za tranzit kroz Australiju koji traje najviše ${F.transitVisaHours} sata`,
          "Besplatna",
          "Za svaku osobu koja putuje potreban je zaseban zahtjev, uključujući dojenčad upisanu u putovnicu roditelja",
          "U trenutku podnošenja zahtjeva i donošenja odluke morate biti izvan Australije",
        ],
      },
      {
        note: "Home Affairs upozorava: ako već imate vizu za Australiju, odobrenje tranzitne vize vjerojatno će okončati valjanost te druge vize. eVisitor već omogućuje tranzit.",
      },
      { source: { label: "Department of Home Affairs — Transit visa (subclass 771)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/transit-771" } },
      { source: { label: "Department of Home Affairs — Travellers eligible to transit without a visa", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/transit-771/travellers-eligible-to-transit-without-visa" } },
      { source: { label: "Department of Home Affairs — Transit facilities at Australian airports", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/transit-771/transit-facilities-at-australian-airports" } },
    ],
    faq: [
      {
        q: "Presjedanje u Sydneyju između dva leta traje 10 sati. Mogu li presjesti bez vize?",
        a: `Ne u okviru TWOV-a, jer on zahtijeva potvrđeni let za presjedanje u roku od ${F.twovHours} sati od dolaska. Potrebna Vam je viza – s hrvatskom putovnicom eVisitor – ili tranzitna viza (subclass 771).`,
      },
      {
        q: "Ima li svaka zračna luka tranzitnu zonu?",
        a: "Home Affairs objavljuje stranicu o tranzitnoj infrastrukturi u australskim zračnim lukama. Provjerite je i pitajte zračnog prijevoznika o zračnoj luci kroz koju putujete.",
      },
    ],
  },
  {
    slug: "evisitor-aplikacija",
    enSlug: "australian-eta-app",
    added: ADDED,
    checked: CHECKED,
    title: "Postoji li aplikacija za eVisitor? Ne – Australian ETA App služi samo za ETA-u",
    description: `Zahtjev za eVisitor podnosi se online u ImmiAccountu. Australian ETA App služi isključivo za ETA-u (subclass 601) i uključuje naknadu za uslugu od ${F.etaFee}. Hrvatska putovnica nije na popisu za ETA-u.`,
    related: ["evisitor-ili-eta", "evisitor-zahtjev-korak-po-korak", "sluzbena-stranica-evisitor", "prihvacene-putovnice"],
    blocks: [
      {
        p: "Za eVisitor ne postoji aplikacija. Vodič Home Affairs za eVisitor navodi da se zahtjev podnosi online putem ImmiAccounta, gdje se provjerava i njegov status. Vladina aplikacija dostupna u trgovinama aplikacija – Australian ETA App – namijenjena je drugoj vizi: Electronic Travel Authority (subclass 601).",
      },
      { h2: "Tko mora koristiti Australian ETA App" },
      {
        p: `Prema Home Affairs nositelji putovnica koje ispunjavaju uvjete za ETA-u moraju zahtjev za ETA-u podnijeti putem aplikacije Australian ETA App. Za ETA-u se ne naplaćuje naknada za vizu, ali se za korištenje aplikacije naplaćuje nepovratna naknada za uslugu u iznosu od ${F.etaFee}. Osobe koje ne mogu koristiti aplikaciju mogu prema Home Affairs podnijeti zahtjev za drugu odgovarajuću vizu putem ImmiAccounta; nositelji europskih putovnica mogu ispunjavati uvjete za eVisitor, za koji se ne naplaćuje naknada za zahtjev.`,
      },
      { h2: "O aplikaciji" },
      {
        ul: [
          "Izdavač: Department of Home Affairs (u App Storeu naveden kao pružatelj)",
          "Preuzimanje s Apple App Storea i Google Playa je besplatno; App Store zahtijeva iOS 17.6 ili noviji",
          "Potreban je pametni telefon s kamerom, uključenim NFC-om i uključenim uslugama lokacije, valjana adresa e-pošte te sredstvo plaćanja za naknadu za uslugu",
        ],
      },
      { h2: "Što se radi u aplikaciji" },
      {
        ul: [
          "Skenirate putovnicu kako bi se automatski popunili ime i prezime, datum rođenja, broj putovnice i drugi podaci",
          "Snimite fotografiju sebe uživo istim pametnim telefonom; ona se snima automatski kada oval na zaslonu postane zelen",
          "Odgovorite na pitanja, platite naknadu za uslugu i pošaljete zahtjev",
          "Obitelji koje podnose zahtjeve na istom uređaju mogu ih poslati i platiti zajedno",
          "Netko Vam može pomoći sa zahtjevom, ali tada mora biti osobno prisutan",
          "Funkcija „Visa check” u aplikaciji prikazuje status zahtjeva",
        ],
      },
      { source: ETA_SRC },
      { source: EVISITOR_SRC },
      { source: { label: "Department of Home Affairs — ETA and AIA video guides", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/eta-and-aia-video-guides" } },
      { source: { label: "App Store — AustralianETA", url: "https://apps.apple.com/au/app/australianeta/id1527982364" } },
      { source: { label: "Google Play — AustralianETA", url: "https://play.google.com/store/apps/details?id=au.gov.homeaffairs.eta" } },
      {
        note: `Hrvatska putovnica nalazi se na popisu za eVisitor, a ne na popisu za ETA-u – aplikacija Vam stoga nije potrebna i ne služi za zahtjev s hrvatskom putovnicom. Zahtjev podnesite u ImmiAccountu – ondje eVisitor stoji ${F.fee}.`,
      },
    ],
  },
  {
    slug: "sluzbena-stranica-evisitor",
    enSlug: "official-site",
    added: ADDED,
    checked: CHECKED,
    title: "Službena stranica za eVisitor je ImmiAccount: kako je prepoznati i izbjeći prijevare",
    description:
      "Home Affairs ImmiAccount naziva jedinom službenom stranicom za podnošenje zahtjeva za australske vize. Službene adrese i upozorenja tijela na prijevare.",
    related: ["evisitor-zahtjev-korak-po-korak", "evisitor-cijena", "evisitor-provjera-statusa", "evisitor-ceste-pogreske"],
    blocks: [
      {
        p: "Department of Home Affairs ImmiAccount opisuje kao svoj imigracijski portal i „the only official website to use when applying for an Australian visa” – jedinu službenu stranicu za podnošenje zahtjeva za australsku vizu. Obrazac zahtjeva za eVisitor nalazi se u ImmiAccountu.",
      },
      { h2: "Službene adrese" },
      {
        ul: [
          "Informacije o eVisitoru: immi.homeaffairs.gov.au",
          "Prijava u ImmiAccount i zahtjevi: online.immi.gov.au",
          "Australian ETA App (samo za ETA-u): izdaje je Department of Home Affairs",
        ],
      },
      { h2: "Koliko stoji službeni put" },
      {
        p: "Home Affairs navodi: „The eVisitor is free.” Na službenoj stranici ne naplaćuje se naknada za zahtjev.",
      },
      { h2: "Upozorenja Home Affairs na prijevare" },
      {
        ul: [
          "E-pošta navodno od Department of Home Affairs čija adresa ne završava na .gov.au prijevara je",
          "Ako netko traži dodatnu naknadu za izdavanje vize (ponekad nazvanu „CIS charge”), prekinite kontakt – australska vlada ne naplaćuje dodatne naknade za izdavanje viza",
          "Tko Vam ne dopušta uvid u vlastiti zahtjev u ImmiAccountu, nešto skriva",
          "Dopis o odobrenju vize koju nije moguće pronaći u VEVO-u (Visa Entitlement Verification Online) vjerojatno je lažan",
          "Djelatnici Home Affairs telefonom uvijek navode svoje ime i nikada ne traže podatke o kreditnoj kartici ni lozinke",
          "Obraćajte se isključivo službenim institucijama australske vlade: stranici Home Affairs, Australian Biometric Collection Centres ili australskom veleposlanstvu, visokom povjereništvu odnosno konzulatu u svojoj zemlji",
        ],
      },
      { h2: "Ako zahtjev podnosi netko drugi" },
      {
        p: "ImmiAccount može otvoriti sam podnositelj zahtjeva, član obitelji u njegovo ime ili poznanik koji pomaže sa zahtjevom. Home Affairs napominje da je u Australiji zabranjeno uz naknadu pomagati u imigracijskim pitanjima osobama koje nisu registrirani migracijski agent (Migration Agent) ni odvjetnik ovlašten u Australiji – te da podnositelj zahtjeva ostaje odgovoran za provjeru uvjeta vize, čak i ako zahtjev podnosi netko drugi.",
      },
      { source: { label: "Department of Home Affairs — How to avoid being scammed", url: "https://immi.homeaffairs.gov.au/help-support/visa-scams/what-you-need-to-know" } },
      { source: { label: "Department of Home Affairs — Visa scams", url: "https://immi.homeaffairs.gov.au/help-support/visa-scams" } },
      { source: { label: "Department of Home Affairs — Applying online in ImmiAccount", url: "https://immi.homeaffairs.gov.au/help-support/applying-online-or-on-paper/online" } },
      { source: { label: "Department of Home Affairs — Who can help with your application", url: "https://immi.homeaffairs.gov.au/help-support/who-can-help-with-your-application/overview" } },
      { source: EVISITOR_SRC },
      {
        note: "Ova je stranica neovisan vodič, a ne vladina stranica. Ne primamo zahtjeve ni uplate.",
      },
    ],
  },
  {
    slug: "putne-dozvole-usporedba",
    enSlug: "travel-authorisations-compared",
    added: ADDED,
    title: "Koja Vam putna dozvola treba? Usporedba NZeTA, eVisitor, K-ETA, ESTA i drugih",
    description:
      "Slični nazivi, posve različita pravila. Koji sustav vrijedi za koje odredište, koliko stoji i koje pogreške nastaju zbog zamjene.",
    related: ["evisitor-ili-eta", "prihvacene-putovnice", "evisitor-cijena"],
    blocks: [
      {
        p: "Elektroničke putne dozvole izvana se čine međusobno zamjenjivima. Nisu. Svaka zemlja vodi vlastiti sustav s vlastitim popisom zemalja koje ispunjavaju uvjete, vlastitom cijenom i vlastitim shvaćanjem toga što taj dokument uopće jest – neke su vize, a neke izričito nisu.",
      },
      {
        p: "Ova stranica pokazuje što je što. Za Australiju i hrvatsku putovnicu to je eVisitor – i besplatan je.",
      },
      {
        note: "Jedno pravilo vrijedi svugdje: zahtjev se podnosi na stranici vlade dotične zemlje, a nijedna agencija ne može ubrzati odluku. Servisi koji naplaćuju višestruki iznos službene naknade za Vas ispunjavaju isti obrazac.",
      },
      { h2: "Australija – eVisitor ili ETA" },
      {
        p: `eVisitor (subclass 651) je viza i besplatan je. Putnici čija putovnica nije na popisu za eVisitor koriste ETA-u (subclass 601), koja stoji ${F.etaFee} i za koju se zahtjev podnosi u službenoj aplikaciji. Obje omogućuju boravke do ${F.stayMonths} mjeseca i vrijede ${F.validMonths} mjeseci. Hrvatska je samo na popisu za eVisitor – s hrvatskom putovnicom ETA ne dolazi u obzir.`,
      },
      { h2: "Novi Zeland – NZeTA" },
      {
        p: "Putna dozvola koja se izdaje prije putovanja za putovnice zemalja oslobođenih obveze vize, a ne viza. Trošak se sastoji od dva dijela: naknade za zahtjev i zasebne pristojbe za zaštitu prirode i turizam – zato se navedeni ukupni iznosi razlikuju ovisno o izvoru.",
      },
      { h2: "Južna Koreja – K-ETA" },
      {
        p: "Mnoga su državljanstva trenutačno privremeno izuzeta od K-ETA-e. Prvo je pitanje stoga je li ona uopće potrebna – a tek zatim kako podnijeti zahtjev.",
      },
      { h2: "Ujedinjeno Kraljevstvo – ETA" },
      {
        p: "Odnosi se na posjete do 6 mjeseci Ujedinjenom Kraljevstvu, Jerseyju, Guernseyju i Otoku Man. GOV.UK navodi trošak od £20. Zahtjev se podnosi putem službenog servisa.",
      },
      { source: { label: "GOV.UK — Apply for an electronic travel authorisation (ETA)", url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta" } },
      { h2: "SAD – ESTA, Kanada – eTA" },
      {
        p: "Obje zemlje vode slične sustave za putnike oslobođene obveze vize. Njihove naknade ovdje ne navodimo jer u trenutku pisanja ove stranice nismo mogli potvrditi aktualne iznose u službenim izvorima – a zastarjela cijena gora je od nikakve. Provjeravajte izravno službene stranice i samo njih.",
      },
      {
        ul: [
          "SAD: esta.cbp.dhs.gov",
          "Kanada: canada.ca (Immigration, Refugees and Citizenship Canada)",
        ],
      },
      { h2: "Pogreške koje doista stoje novca" },
      {
        ul: [
          "Pretpostavka da jedna dozvola obuhvaća putovanje kroz više zemalja. Svako odredište treba razmotriti zasebno, pa i presjedanje tijekom kojeg napuštate zračnu luku.",
          "Pretpostavka da je riječ o vizi. Neke su dozvole vize, a neke nisu – i ta razlika određuje što smijete raditi na odredištu.",
          "Pretpostavka da je navedena cijena konačna. Nekoliko sustava naplaćuje dodatnu pristojbu ili drugačiji iznos ovisno o načinu podnošenja zahtjeva.",
          "Zahtjev preko plaćenog posrednika u uvjerenju da će biti brže. To je isti obrazac i ista odluka.",
        ],
      },
      { h2: "Provjerite vlastitu putovnicu, a ne sažetak" },
      {
        p: "Popisi zemalja koje ispunjavaju uvjete mijenjaju se, a osobe s dvije putovnice često dobivaju dva različita odgovora. Svaki od navedenih sustava nudi službenu provjeru. Iskoristite je za putovnicu s kojom doista putujete.",
      },
    ],
  },
];
