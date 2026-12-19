import { FACTS as F } from "./_schema";
import type { PracticalPack } from "./_schema";

/**
 * クロアチア語 – 入国後の実用ページ（data/pages-practical.ts / de-practical.ts の翻訳、2026-12-19）。
 * 読者: クロアチア旅券の保有者（eVisitor 対象国＝申請可）。文体: 丁寧（Vi）。
 * ⚠️ 数値は F 経由のみ。事実は変えず言語だけ変える。
 * ⚠️ クロアチアは豪州と Reciprocal Health Care Agreement を結んでいない（対象11か国に含まれない）→ 健康ページの結論は「協定なし＝旅行保険を推奨」。
 * ⚠️ ドイツ/オーストリア/スイス固有の記述は削除・中立化済み。SmartGate 画面・IPC 見本の言語一覧にクロアチア語は無い（英語原文どおり、追記しない）。
 */

const CHECKED = "12. listopada 2026.";
/** Datum provjere stranica dodanih 2026-11-15 (na engleskom: 15 November 2026) */
const CHECKED_NOV = "15. studenoga 2026.";
/** Hrvatski zapis = F.seqFlatFare („50 cent”) */
const SEQ_FLAT_FARE = "50 centi";
/** Hrvatski zapis granice alkohola u krvi s decimalnim zarezom (iz F.bacLimit) */
const BAC = String(F.bacLimit).replace(".", ",");
const ADDED = "2026-12-19";

export const hrPractical: PracticalPack = {
  ui: { faq: "Česta pitanja", source: "Izvor", related: "Povezane teme" },
  articles: [
    {
      slug: "dolazak-u-australiju",
      enSlug: "arriving-in-australia",
      added: ADDED,
      title: "Dolazak u Australiju: praktični vodič za putnike s eVisitorom",
      description:
        "Viza Vam omogućuje ukrcaj u zrakoplov. Što slijedi nakon toga – SmartGate, gotovina, povrat poreza, zdravlje, vožnja, hitni slučajevi – provjereno u službenim izvorima.",
      checked: CHECKED,
      practical: false,
      related: ["smartgate-australija", "novac-i-napojnice", "zdravstvena-skrb-posjetitelji"],
      blocks: [
        {
          p: `eVisitor (ili ETA, ako Vaša putovnica nije na popisu za eVisitor) odgovara samo na jedno pitanje: smijete li putovati u Australiju i pri svakom posjetu ostati do ${F.stayMonths} mjeseci. Ne govori ništa o tome što se događa u zračnoj luci, što smijete unijeti, kako plaćati ni što učiniti ako nešto pođe po zlu. Time se bave ove stranice. Svaka je provjerena u izvorima nadležnog australskog tijela i sadrži poveznicu na njega.`,
        },
        { h2: "Na granici" },
        { links: ["zracne-luke-australija", "smartgate-australija", "pitanja-na-granici", "biosigurnost-australija", "carinske-olaksice", "lijekovi-na-putovanju", "tranzit-kroz-australiju"] },
        { h2: "Novac" },
        { links: ["novac-i-napojnice", "povrat-poreza-trs"] },
        { h2: "Na putu i na vezi" },
        { links: ["javni-prijevoz", "voznja-u-australiji", "mobitel-i-sim-kartica", "uticnice-i-napon", "praznici-australija"] },
        { h2: "Zdravlje i sigurnost" },
        { links: ["zdravstvena-skrb-posjetitelji", "brojevi-za-hitne-slucajeve", "pusenje-vape-alkohol"] },
        { h2: "Povratni let" },
        { links: ["tekucine-u-rucnoj-prtljazi", "evisitor-valjanost-i-boravak", "izlazak-i-ponovni-ulazak"] },
        {
          note: "Australija nema jedinstveni nacionalni sustav javnog prijevoza – svaki grad ima vlastitu karticu i vlastita tarifna pravila. Naša stranica o javnom prijevozu obuhvaća Sydney, jugoistočni Queensland i Perth. Informacije o Melbourneu, Adelaideu i drugim gradovima potražite kod prijevoznika ili prometnog tijela tog grada.",
        },
      ],
    },
    {
      slug: "smartgate-australija",
      enSlug: "smartgate-australia",
      added: ADDED,
      title: `SmartGate u Australiji: tko ga smije koristiti (od ${F.smartgateMinAge} godina) i što je i dalje potrebno`,
      description: `Vrata SmartGate pri dolasku u sklopu probnog rada ABF-a dostupna su putnicima od ${F.smartgateMinAge} godina s bilo kojom važećom putovnicom. Papirnata dolazna kartica i dalje vrijedi.`,
      checked: CHECKED,
      practical: true,
      related: ["dolazak-u-australiju", "lijekovi-na-putovanju", "tekucine-u-rucnoj-prtljazi"],
      blocks: [
        {
          p: `SmartGate su automatizirana vrata za kontrolu putovnica Australian Border Force (ABF) u velikim međunarodnim zračnim lukama Australije. Pri dolasku vrata očitavaju putovnicu, snimaju fotografiju i uspoređuju je s Vašim licem. Ako se sve podudara, ispisuje se listić i možete nastaviti dalje.`,
        },
        { h2: "Tko smije koristiti SmartGate pri dolasku" },
        {
          ul: [
            "Imate važeću putovnicu",
            `Visoki ste najmanje ${F.smartgateMinHeight}`,
            `Imate navršenih ${F.smartgateMinAge} godina`,
            `Djeca mlađa od ${F.smartgateAccompanyUnder} godina moraju biti u pratnji roditelja ili skrbnika`,
          ],
        },
        {
          p: `Donedavno je bila potrebna elektronička putovnica (sa simbolom čipa na koricama). ABF trenutačno testira vrata SmartGate pri dolasku za sve putovnice, pa može funkcionirati i putovnica bez čipa. ABF ne objavljuje popis državljanstava: gore navedeni kriteriji odnose se na putovnicu i putnika, a ne na državu koja je izdala putovnicu.`,
        },
        {
          note: `eVisitor i SmartGate dvije su različite stvari. Viza Vam omogućuje ukrcaj i ulazak u zemlju; SmartGate je samo način na koji se provjerava putovnica. Korištenje vrata ne mijenja uvjete Vaše vize.`,
        },
        { h2: "Incoming Passenger Card i dalje vrijedi" },
        {
          p: `Većina putnika mora ispuniti papirnatu dolaznu karticu, Incoming Passenger Card (IPC). Dijeli se u zrakoplovu ili u terminalu i ispunjava na engleskom. ABF objavljuje prevedene ogledne kartice na nekoliko jezika kako bi pitanja bila razumljivija, ali karticu koju predajete na granici ispunjavate na engleskom.`,
        },
        {
          p: `Na izlazu listić iz SmartGatea i Incoming Passenger Card predajete službeniku Border Forcea ili biosigurnosne kontrole. Digitalna alternativa je Australia Travel Declaration: prema ABF-u (stanje na dan 15. studenoga 2026.) njezin je internetski obrazac dostupan samo za letove koji slijeću u Western Sydney International Airport; tko slijeće u drugu australsku zračnu luku, ne bi ga trebao ispunjavati. Provjerite stranicu ABF-a za svoju dolaznu zračnu luku.`,
        },
        { source: { label: "Australian Border Force — Australia Travel Declaration", url: "https://www.abf.gov.au/entering-and-leaving-australia/australia-travel-declaration" } },
        { h2: "Jezici na zaslonima" },
        {
          p: `Zasloni vrata SmartGate pri dolasku su na engleskom, uz ${F.smartgateArrivalLanguages} drugih jezika na izbor, među kojima su njemački, nizozemski, francuski, talijanski, španjolski, korejski te pojednostavnjeni i tradicionalni kineski. Vrata SmartGate pri odlasku prikazuju engleski, japanski, korejski i mandarinski.`,
        },
        { h2: "Pri odlasku" },
        {
          p: `Svi putnici s važećom strojno čitljivom putovnicom mogu koristiti vrata SmartGate pri odlasku. To ne vrijedi ako putujete s nekim kome je potrebna pomoć da bi slijedio upute – primjerice s dojenčetom ili malim djetetom.`,
        },
        { source: { label: "Australian Border Force (ABF) — Tko smije koristiti SmartGate pri dolasku", url: "https://www.abf.gov.au/entering-and-leaving-australia/smartgate/arrivals/who-can-use-smartgates" } },
        { source: { label: "Australian Border Force (ABF) — SmartGate pri odlasku", url: "https://www.abf.gov.au/entering-and-leaving-australia/smartgate/departures" } },
        { source: { label: "Australian Border Force (ABF) — Incoming Passenger Card", url: "https://www.abf.gov.au/entering-and-leaving-australia/crossing-the-border/at-the-border/incoming-passenger-card-(ipc)" } },
      ],
      faq: [
        {
          q: "Mogu li hrvatski državljani koristiti SmartGate?",
          a: `ABF ne objavljuje popis državljanstava. Vrata SmartGate pri dolasku dostupna su putnicima s važećom putovnicom koji imaju najmanje ${F.smartgateMinAge} godina i ${F.smartgateMinHeight} visine; ABF trenutačno testira vrata za sve putovnice.`,
        },
        {
          q: "Treba li mi Incoming Passenger Card ako koristim SmartGate?",
          a: "Da. Listić iz SmartGatea predajete na izlazu zajedno s ispunjenom karticom Incoming Passenger Card. Karticu morate ispuniti na engleskom.",
        },
        {
          q: "Može li petogodišnje dijete koristiti SmartGate?",
          a: `Ne. Za korištenje vrata SmartGate pri dolasku putnik mora imati najmanje ${F.smartgateMinAge} godina. Obitelji s mlađom djecom obrađuje službenik.`,
        },
      ],
    },
    {
      slug: "tekucine-u-rucnoj-prtljazi",
      enSlug: "airport-security-liquids",
      added: ADDED,
      title: `Tekućine na letovima iz Australije: pravilo od ${F.lagsContainer} i ograničenje za praškaste tvari`,
      description: `Međunarodni letovi iz Australije: tekućine, aerosoli i gelovi u spremnicima do ${F.lagsContainer} u prozirnoj vrećici. Ograničene su i praškaste tvari.`,
      checked: CHECKED,
      practical: true,
      related: ["povrat-poreza-trs", "lijekovi-na-putovanju", "dolazak-u-australiju"],
      blocks: [
        {
          p: `Australija ograničava tekućine, aerosole, gelove i neke praškaste tvari u ručnoj prtljazi na međunarodnim letovima. Ograničenja se ne odnose na predanu prtljagu ni na većinu domaćih letova.`,
        },
        { h2: "Kada vrijede ograničenja" },
        {
          ul: [
            "Pri odlasku iz Australije međunarodnim letom",
            "Pri presjedanju u Australiji na putu iz jedne zemlje u drugu",
            "Na domaćoj dionici leta koji polijeće s međunarodnog terminala u Australiji",
            "Prije ukrcaja na let za Australiju u posljednjoj luci prije Australije",
          ],
        },
        { h2: "Tekućine, aerosoli i gelovi" },
        {
          ul: [
            `Svaki spremnik smije imati najviše ${F.lagsContainer} (ili 100 g) – veći spremnik nije dopušten čak ni ako je samo djelomično napunjen`,
            `Svi spremnici moraju stati u prozirnu plastičnu vrećicu koja se može ponovno zatvoriti, čije četiri stranice zajedno mjere najviše ${F.lagsBagPerimeterCm} cm (primjerice 20 × 20 cm)`,
            "Jedna vrećica po osobi; smijete nositi vrećice osoba o kojima skrbite, uključujući djecu",
            "Aerosoli moraju imati poklopac ili zaštitu od slučajnog raspršivanja",
          ],
        },
        {
          p: `Namazi i mekana hrana smatraju se tekućinama ili gelovima. Službeni popis navodi Vegemite, maslac od kikirikija, med i jogurt – suvenire na kojima putnici često „zapnu” na kontroli.`,
        },
        { h2: "Praškaste tvari" },
        {
          p: `Anorganske praškaste tvari – poput soli, pilinga sa solju, pijeska i nekih talka – moraju biti u spremnicima do ${F.powderLimit}, a ukupna količina po osobi ne smije premašiti ${F.powderLimit}. Organske praškaste tvari, poput mliječne formule za dojenčad, kave, proteinskih napitaka, brašna, začina i šećera, nisu ograničene. Možda ćete morati praškaste tvari pokazati odvojeno na kontroli.`,
        },
        { h2: "Iznimke" },
        {
          ul: [
            "Proizvodi za dojenčad u razumnoj količini",
            "Lijekovi na recept i bez recepta potrebni tijekom leta – može se tražiti dokaz, npr. liječnička potvrda",
            "Medicinski uređaji i medicinska oprema",
          ],
        },
        { h2: "Duty-free kupnja" },
        {
          p: `Tekućine kupljene u duty-free trgovinama u zračnoj luci moraju ostati u zapečaćenoj sigurnosnoj vrećici u koju su zapakirane, zajedno s dokazom o kupnji.`,
        },
        { source: { label: "Department of Home Affairs (TravelSECURE) — Što smijete, a što ne smijete ponijeti", url: "https://www.homeaffairs.gov.au/about-us/what-we-do/travelsecure/security-screening-at-airports/what-you-can-and-cant-bring" } },
      ],
      faq: [
        {
          q: "Vrijede li ograničenja za tekućine i na domaćim letovima u Australiji?",
          a: "Na većini domaćih letova ne. Ipak vrijede na domaćoj dionici leta koji polijeće s međunarodnog terminala.",
        },
        {
          q: "Smijem li ponijeti staklenku Vegemitea u ručnoj prtljazi?",
          a: `Samo u spremniku do ${F.lagsContainer} u vrećici za tekućine. Veće staklenke stavite u predanu prtljagu.`,
        },
        {
          q: "Je li mliječna formula za dojenčad ograničena?",
          a: "Mliječna formula u prahu organska je praškasta tvar i nije ograničena. Proizvodi za dojenčad u razumnoj količini izuzeti su od ograničenja za tekućine.",
        },
      ],
    },
    {
      slug: "novac-i-napojnice",
      enSlug: "money-and-tipping",
      added: ADDED,
      title: "Novac u Australiji: gotovina, naknade za plaćanje karticom, GST i napojnice",
      description: `Cijene uključuju ${F.gstPercent} % GST-a, naknade za plaćanje karticom zabranjene su od 1. listopada 2026., napojnice su dobrovoljne. Gotovinu od ${F.cashReportThreshold} morate prijaviti.`,
      checked: CHECKED,
      practical: true,
      related: ["povrat-poreza-trs", "mobitel-i-sim-kartica", "praznici-australija"],
      blocks: [
        {
          p: `U Australiji se plaća australskim dolarom (AUD). Nekoliko pravila vrijedi znati prije prve kupnje – jedno od njih nedavno se promijenilo.`,
        },
        { h2: "Cijena na etiketi uključuje porez" },
        {
          p: `Goods and Services Tax (GST, ekvivalent PDV-a) iznosi ${F.gstPercent} %, a trgovine moraju iskazivati ukupnu cijenu s GST-om. Iznos na etiketi je iznos koji plaćate na blagajni.`,
        },
        { h2: "Kraj naknada za plaćanje karticom" },
        {
          p: `Od 1. listopada 2026. trgovci više ne smiju naplaćivati naknadu za plaćanje karticama Visa, Mastercard, American Express ili eftpos – bez obzira na to radi li se o kreditnoj, debitnoj ili prepaid kartici. Prije su mnogi kafići i taksiji dodavali postotak pri plaćanju karticom. Ako Vam se sada naplati naknada za karticu, pitajte zašto.`,
        },
        {
          note: "Naknade za vikende i blagdane nešto su drugo i i dalje su dopuštene – neki kafići i restorani naplaćuju ih nedjeljom i blagdanima. Osim toga, Vaša banka može naplaćivati naknadu za transakcije u inozemstvu; to je stvar između Vas i Vaše banke.",
        },
        { h2: "Napojnice" },
        {
          p: `Prema Tourism Australia napojnice su dobrovoljne i na većini mjesta se ne očekuju. U otmjenim restoranima uobičajeno je ostaviti oko 10 % za dobru uslugu. Ako u kafiću ili taksiju ne ostavite napojnicu, nitko se neće uvrijediti.`,
        },
        { h2: `Gotovinu od ${F.cashReportThreshold} morate prijaviti` },
        {
          p: `Ne postoji gornja granica iznosa koji smijete unijeti u Australiju ili iznijeti iz nje. Ako ipak nosite gotovinu i platne instrumente poput putničkih čekova, čekova ili novčanih uputnica – u bilo kojoj valuti – ukupne vrijednosti ${F.cashReportThreshold} ili više, morate to prijaviti pri ulasku i pri izlasku.`,
        },
        {
          ul: [
            "Prijava se podnosi prije carinske kontrole putem internetskog obrasca AUSTRAC-a; potvrdu sačuvajte",
            "Ako ne možete koristiti internetski obrazac, papirnati obrazac izdaje Border Force ili policija",
            "Pitanje 5 na kartici Incoming Passenger Card odnosi se na istu stvar",
            "Prijava je besplatna. Dijeljenje gotovine među više putnika kako bi se ostalo ispod praga nezakonito je",
          ],
        },
        { source: { label: "AUSTRAC — Prijenos novca preko međunarodnih granica", url: "https://www.austrac.gov.au/individuals/moving-money-across-international-borders" } },
        { source: { label: "ACCC — Naknade za plaćanje karticom (card surcharges)", url: "https://www.accc.gov.au/consumers/pricing/card-surcharges" } },
        { source: { label: "Tourism Australia — Ključne činjenice o Australiji", url: "https://www.australia.com/en/facts-and-planning/about-australia/key-facts-about-australia.html" } },
      ],
      faq: [
        {
          q: `Je li zabranjeno unijeti u Australiju ${F.cashReportThreshold} ili više?`,
          a: `Ne. Gornja granica ne postoji. Iznose od ${F.cashReportThreshold} u gotovini i sličnim platnim instrumentima samo morate prijaviti.`,
        },
        {
          q: "Smiju li trgovine još naplaćivati naknadu za plaćanje karticom?",
          a: `Za kartice Visa, Mastercard, American Express i eftpos – ne, od 1. listopada 2026. Naknade za vikende i blagdane nešto su drugo i i dalje su dopuštene.`,
        },
        {
          q: "Treba li u Australiji davati napojnice?",
          a: "To je dobrovoljno. U otmjenim restoranima uobičajeno je oko 10 %; drugdje to nitko ne očekuje.",
        },
      ],
    },
    {
      slug: "povrat-poreza-trs",
      enSlug: "tourist-refund-scheme",
      added: ADDED,
      title: `Tourist Refund Scheme (TRS): povrat GST-a pri odlasku (od ${F.trsMinSpend})`,
      description: `Od ${F.trsMinSpend} kod jednog prodavatelja unutar ${F.trsDays} dana prije odlaska, roba kod Vas, zahtjev u zračnoj luci najkasnije ${F.trsCutoffMinutes} minuta prije polijetanja.`,
      checked: CHECKED,
      practical: true,
      related: ["novac-i-napojnice", "tekucine-u-rucnoj-prtljazi", "dolazak-u-australiju"],
      blocks: [
        {
          p: `Posjetitelji mogu dobiti povrat GST-a – a za vino i Wine Equalisation Tax (WET) – za robu kupljenu u Australiji koju iznose pri odlasku. Tourist Refund Scheme (TRS) provodi Australian Border Force u zračnoj luci, na dan odlaska.`,
        },
        { h2: "Uvjeti" },
        {
          ul: [
            `Potrošili ste ${F.trsMinSpend} ili više (s GST-om) kod jednog poduzeća – pod jednim brojem ABN (australski broj poduzeća). To mogu biti različiti računi istog poduzeća`,
            `Roba je kupljena unutar ${F.trsDays} dana prije odlaska iz Australije`,
            "Imate izvornike poreznih računa (tax invoices). Računi na iznos od AUD 1,000 moraju sadržavati ime kupca",
            "Robu nosite sa sobom pri odlasku – ne smije biti poslana poštom ni teretnim prijevozom",
          ],
        },
        { h2: "Zahtjev u zračnoj luci" },
        {
          p: `Na dan odlaska na šalteru TRS pokažite putovnicu, ukrcajnu kartu, robu i izvornike računa, najkasnije ${F.trsCutoffMinutes} minuta prije predviđenog polijetanja. ABF preporučuje da budete ondje ${F.trsArriveMinutes} minuta prije polijetanja jer su u vršnim satima redovi dugi.`,
        },
        {
          ul: [
            "Zahtjev ne možete podnijeti online, prije dana odlaska ni u domaćoj zračnoj luci",
            "Povrata u gotovini nema – novac se uplaćuje na kreditnu karticu (Amex, Diners, JCB, Mastercard, UnionPay ili Visa) ili na australski bankovni račun, obično u roku od 60 dana",
            "Službena aplikacija TRS sprema podatke i račune kao QR kod, što ubrzava obradu u redu; ne zamjenjuje, međutim, osobno podnošenje zahtjeva",
          ],
        },
        { h2: "Što se ne vraća" },
        {
          ul: [
            "Usluge – smještaj, izleti, taksiji, najam automobila",
            "Roba potrošena u cijelosti ili djelomično u Australiji, uključujući hranu, pića, parfeme i dodatke prehrani",
            "Alkohol osim vina s manje od 22 % alkohola, kao i duhan",
            "Poklon-kartice i vaučeri te roba poslana kući",
          ],
        },
        { source: { label: "Australian Border Force (ABF) — Tourist Refund Scheme", url: "https://www.abf.gov.au/entering-and-leaving-australia/tourist-refund-scheme" } },
        { source: { label: "Australian Border Force (ABF) — Podnošenje zahtjeva", url: "https://www.abf.gov.au/entering-and-leaving-australia/tourist-refund-scheme/making-the-claim" } },
      ],
      faq: [
        {
          q: `Mogu li zbrojiti račune iz različitih trgovina da dosegnem ${F.trsMinSpend}?`,
          a: `Ne. ${F.trsMinSpend} mora biti potrošeno kod jednog poduzeća (pod istim ABN-om), ali iznos može biti raspoređen na više računa tog poduzeća.`,
        },
        {
          q: "Mogu li povrat dobiti u gotovini?",
          a: "Ne. Povrati se uplaćuju na kreditnu karticu ili australski bankovni račun.",
        },
        {
          q: "Do kada mogu podnijeti zahtjev?",
          a: `Najkasnije ${F.trsCutoffMinutes} minuta prije predviđenog polijetanja. ABF preporučuje da budete na šalteru TRS ${F.trsArriveMinutes} minuta prije polijetanja.`,
        },
      ],
    },
    {
      slug: "zdravstvena-skrb-posjetitelji",
      enSlug: "healthcare-for-visitors",
      added: ADDED,
      title: "Troškovi liječenja u Australiji: Hrvatska nema zdravstveni sporazum s Australijom",
      description: `Hrvatska nema sporazum o uzajamnoj zdravstvenoj zaštiti s Australijom – liječenje plaćate sami. Takvi sporazumi obuhvaćaju samo ${F.rhcaCountries} država.`,
      checked: CHECKED,
      practical: true,
      related: ["lijekovi-na-putovanju", "brojevi-za-hitne-slucajeve", "dolazak-u-australiju"],
      blocks: [
        {
          p: "Najvažnije na početku: Hrvatska nema s Australijom Reciprocal Health Care Agreement (RHCA, sporazum o uzajamnoj zdravstvenoj zaštiti). Posjetitelji iz Hrvatske troškove bolnice, hitne pomoći i liječnika snose u cijelosti sami – osim ako su osigurani. Zato je preporučljivo ugovoriti putno osiguranje koje pokriva troškove liječenja u inozemstvu.",
        },
        {
          note: "Department of Home Affairs to izričito navodi na stranici o eVisitoru: putnik je osobno odgovoran za sve troškove zdravstvene skrbi u Australiji, a tijelo preporučuje zdravstveno osiguranje.",
        },
        {
          p: "Australski javni zdravstveni sustav, Medicare, namijenjen je stanovnicima. Posjetitelji liječenje plaćaju sami – osim ako njihova zemlja ima RHCA s Australijom.",
        },
        { h2: `${F.rhcaCountries} država obuhvaćenih sporazumima` },
        {
          p: "Belgija, Finska, Irska, Italija, Malta, Nizozemska, Novi Zeland, Norveška, Slovenija, Švedska i Ujedinjeno Kraljevstvo.",
        },
        {
          note: "Hrvatske nema na tom popisu. Sporazum nemaju ni, među ostalima, Njemačka, Francuska, Španjolska, Austrija, Švicarska, Južna Koreja, Kina i Tajvan. Posjetitelji iz tih zemalja snose sve troškove bolnice, hitne pomoći i liječnika ako nisu osigurani.",
        },
        { h2: "Što sporazum pokriva (samo za države obuhvaćene sporazumima)" },
        {
          ul: [
            "Medicinski nužno liječenje izvan bolnice (npr. kod liječnika opće prakse, GP)",
            "Medicinski nužno liječenje kao javni pacijent u javnoj bolnici, bolničko i ambulantno",
            "Neki lijekovi na recept u okviru PBS-a (Pharmaceutical Benefits Scheme) po općoj stopi",
          ],
        },
        {
          p: "Posjetitelji iz Irske (i Novog Zelanda) pokriveni su samo za liječenje u javnoj bolnici i lijekove iz PBS-a – bez posjeta liječniku. Ne registriraju se u Medicare i moraju zatražiti od osoblja bolnice ili ljekarne liječenje na temelju sporazuma.",
        },
        { h2: "Što sporazum ne pokriva" },
        {
          ul: [
            "Liječenje kao privatni pacijent, u javnoj ili privatnoj bolnici",
            "Dolazak u Australiju radi liječenja",
            "Ništa što nije medicinski nužno",
          ],
        },
        { h2: "Koliko dugo vrijedi zaštita" },
        {
          ul: [
            "Italija i Malta: do 6 mjeseci od dolaska ili do isteka vize, ako nastupi ranije",
            "Ujedinjeno Kraljevstvo i Irska: do isteka vize",
            "Nizozemska, Belgija, Norveška i Slovenija: do isteka nacionalnog osiguranja, kartice EKZO (EHIC) ili vize – ovisno o tome što nastupi prvo",
          ],
        },
        { h2: "Registracija u Medicare" },
        {
          p: "Posjetitelji iz država obuhvaćenih sporazumima (osim Irske i Novog Zelanda) registriraju se u Medicare i dobivaju žutu karticu Medicare. Za to im trebaju putovnica, viza i dokaz o osiguranju u matičnoj zemlji – najčešće kartica EKZO (EHIC; za stanovnike Ujedinjenog Kraljevstva GHIC) ili nacionalna kartica zdravstvenog osiguranja. Tko je u Australiji kratko i ne treba liječenje, ne mora se registrirati. Liječenje prije registracije može biti pokriveno nakon registracije.",
        },
        { source: { label: "Services Australia — Reciprocal Health Care Agreements", url: "https://www.servicesaustralia.gov.au/reciprocal-health-care-agreements" } },
        { source: { label: "Services Australia — Boravak u Australiji", url: "https://www.servicesaustralia.gov.au/visiting-australia" } },
        { source: { label: "Department of Home Affairs — eVisitor (subclass 651): zdravstveno osiguranje", url: F.officialUrl } },
      ],
      faq: [
        {
          q: "Ima li Hrvatska zdravstveni sporazum s Australijom?",
          a: "Ne. Hrvatska nema s Australijom Reciprocal Health Care Agreement. Posjetitelji iz Hrvatske trebali bi ugovoriti putno osiguranje koje pokriva troškove liječenja.",
        },
        {
          q: "Je li zdravstveno osiguranje obvezno uz eVisitor?",
          a: "Department of Home Affairs ga preporučuje i ističe da je putnik osobno odgovoran za sve troškove zdravstvene skrbi u Australiji. Uvjete svoje vize možete provjeriti u VEVO-u ili u dopisu o odobrenju vize.",
        },
        {
          q: "Koje europske države imaju sporazum s Australijom?",
          a: `Ukupno ${F.rhcaCountries} država: Belgija, Finska, Irska, Italija, Malta, Nizozemska, Norveška, Slovenija, Švedska i Ujedinjeno Kraljevstvo – te Novi Zeland.`,
        },
      ],
    },
    {
      slug: "lijekovi-na-putovanju",
      enSlug: "bringing-medicines",
      added: ADDED,
      title: `Lijekovi na putovanju u Australiju: pravilo od ${F.medicineSupplyMonths} mjeseca`,
      description: `Zaliha do ${F.medicineSupplyMonths} mjeseca za osobnu upotrebu, u originalnom pakiranju, s receptom ili liječničkom potvrdom – i prijavljena. Neki su lijekovi zabranjeni.`,
      checked: CHECKED,
      practical: true,
      related: ["zdravstvena-skrb-posjetitelji", "tekucine-u-rucnoj-prtljazi", "smartgate-australija"],
      blocks: [
        {
          p: `Australija putnicima dopušta unos lijekova za osobnu upotrebu bez dozvole – na temelju takozvanog „traveller's exemption” (iznimke za putnike), ako su ispunjeni njezini uvjeti. Iznimka obuhvaća i člana uže obitelji koji putuje s Vama.`,
        },
        { h2: "Uvjeti" },
        {
          ul: [
            `Zaliha lijekova ne smije premašiti ${F.medicineSupplyMonths} mjeseca`,
            "Lijekove je najbolje ostaviti u originalnom pakiranju s ljekarničkom etiketom",
            "Nosite sa sobom recept ili liječničku potvrdu s nazivom lijeka i doziranjem",
            "Pri dolasku sve lijekove morate prijaviti službi Australian Border Force",
            "Lijekove ne smijete nikome davati ni prodavati, a neiskorištene morate ponijeti pri odlasku",
          ],
        },
        { h2: "Jaki lijekovi protiv bolova, lijekovi za ADHD i lijekovi za spavanje" },
        {
          p: "Office of Drug Control pojašnjava da su lijekovi na recept poput morfija, oksikodona, metadona, metilfenidata, Adderalla i benzodiazepina obuhvaćeni iznimkom traveller's exemption – uz recept ili liječničku potvrdu. Svaki lijek koji sadrži kodein, bez obzira na dozu, također zahtijeva recept ili liječničku potvrdu.",
        },
        { h2: "Lijekovi koje ne smijete unijeti" },
        {
          ul: [
            "Sredstva za prekid trudnoće, poput mifepristona (RU486)",
            "Yohimbe (johimbin)",
            "Aminofenazon, aminopirin, dipiron (metamizol)",
            "Amigdalin (laetril)",
          ],
        },
        {
          note: "Metamizol (dipiron) nalazi se na tom popisu. Prije pakiranja provjerite putnu ljekarnu i u tom pogledu.",
        },
        { h2: "Kad Vam ponestane lijekova" },
        {
          p: "Obratite se australskom liječniku (GP) kako biste dobili australski recept. Slanje lijekova od kuće ograničeno je: lijekovi na recept zahtijevaju važeći australski recept, pošiljka ne smije premašiti zalihu za 3 mjeseca, a kontrolirani lijekovi i e-cigarete uopće se ne smiju slati.",
        },
        { source: { label: "Therapeutic Goods Administration (TGA) — Ulazak u Australiju s lijekovima", url: "https://www.tga.gov.au/resources/consumer-information-and-resources/travelling-medicines-and-medical-devices/entering-australia" } },
        { source: { label: "Office of Drug Control — Putovanje u Australiju s lijekovima", url: "https://www.odc.gov.au/travellers/travelling-or-australia-medicines-and-medical-devices" } },
        { source: { label: "TGA — Personal Importation Scheme", url: "https://www.tga.gov.au/products/unapproved-therapeutic-goods/access-pathways/personal-importation-scheme" } },
      ],
      faq: [
        {
          q: "Koliko lijekova smijem ponijeti u Australiju?",
          a: `Zalihu do ${F.medicineSupplyMonths} mjeseca za osobnu upotrebu ili za člana uže obitelji koji putuje s Vama.`,
        },
        {
          q: "Smijem li ponijeti lijekove za ADHD?",
          a: "Lijekovi poput metilfenidata i Adderalla obuhvaćeni su iznimkom traveller's exemption, pod uvjetom da imate recept ili liječničku potvrdu i da ih prijavite na granici.",
        },
        {
          q: "Može li mi obitelj poslati lijekove u Australiju?",
          a: "Samo pod strogim uvjetima. Lijekovi na recept zahtijevaju važeći australski recept, a kontrolirani lijekovi ne smiju se slati.",
        },
      ],
    },
    {
      slug: "pusenje-vape-alkohol",
      enSlug: "smoking-vaping-and-alcohol",
      added: ADDED,
      title: "Pušenje, e-cigarete i alkohol u Australiji: pravila koja turisti često previde",
      description: `E-cigarete dostupne su samo u ljekarnama; putnici smiju unijeti ${F.vapeDevices} uređaja za vlastito liječenje. Alkohol od ${F.legalAge} godina, zabrana pušenja u zatvorenim javnim prostorima.`,
      checked: CHECKED,
      practical: true,
      related: ["voznja-u-australiji", "lijekovi-na-putovanju", "smartgate-australija"],
      blocks: [
        {
          p: `Australija e-cigarete (vapes) smatra terapijskim proizvodima, a ne običnom robom široke potrošnje. To iznenađuje mnoge posjetitelje – osobito one koji e-cigarete u svojoj zemlji kupuju u supermarketu ili na kiosku.`,
        },
        { h2: "E-cigarete" },
        {
          ul: [
            "E-cigarete prodaju isključivo ljekarne koje sudjeluju u programu. Trgovine duhanom, trgovine e-cigaretama i kiosci ne smiju prodavati e-cigarete, ni s nikotinom ni bez njega",
            `Odrasli od ${F.legalAge} godina u nekim slučajevima mogu u ljekarni bez recepta kupiti e-cigarete s najviše 20 mg/mL nikotina, ako to dopušta zakon savezne države – uz predočenje identifikacijske isprave, u količini za jedan mjesec i samo s okusom mente, mentola ili duhana`,
            "E-cigarete za osobnu upotrebu ne smijete naručivati putem stranih internetskih stranica, čak ni s receptom",
            "Neke savezne države zabranjuju posjedovanje e-cigareta s nikotinom bez recepta",
          ],
        },
        { h2: "Unos e-cigareta" },
        {
          p: `Putnici koji dolaze zrakoplovom ili brodom smiju unijeti do ${F.vapeDevices} e-cigarete, ${F.vapeAccessories} dodataka (uložaka, kapsula ili podova) i ${F.vapeLiquid} tekućine. Prema TGA-u one moraju služiti liječenju samog putnika ili osobe o kojoj skrbi na istom letu ili brodu. Službenici Border Forcea mogu zadržati robu za koju smatraju da je nezakonito unesena.`,
        },
        { h2: "Pušenje" },
        {
          p: `Prodaja duhana osobama mlađima od ${F.legalAge} godina zabranjena je. Pušenje u zatvorenim javnim prostorima zabranjeno je u svim saveznim državama i teritorijima – među ostalim u javnom prijevozu, uredima, trgovačkim centrima, kinima i zračnim lukama. Pravila za otvorene prostore, poput terasa restorana, plaža i igrališta, razlikuju se od države do države. Ograničena je i količina duhana koju smijete unijeti bez carine.`,
        },
        { h2: "Alkohol" },
        {
          ul: [
            `Alkohol smijete kupovati ili ga piti u licenciranom objektu od ${F.legalAge} godina`,
            "O tome gdje se smije piti na otvorenom odlučuju savezne države i lokalne vlasti – mnoga su javna mjesta zone bez alkohola",
            `Dopuštena koncentracija alkohola u krvi vozača iznosi ${BAC} (odnosno 0,5 promila) – a nula za vozače učenike i početnike s probnom dozvolom`,
          ],
        },
        { source: { label: "TGA — E-cigarete: informacije za pojedince", url: "https://www.tga.gov.au/products/unapproved-therapeutic-goods/therapeutic-vaping-goods/vaping-hub/vapes-information-individuals-and-patients" } },
        { source: { label: "Department of Health — Propisi o pušenju i duhanu u Australiji", url: "https://www.health.gov.au/topics/smoking-vaping-and-tobacco/about-smoking/laws-in-australia" } },
        { source: { label: "Department of Health — Propisi o alkoholu u Australiji", url: "https://www.health.gov.au/topics/alcohol/about-alcohol/alcohol-laws-in-australia" } },
      ],
      faq: [
        {
          q: "Mogu li u Australiji kupiti e-cigaretu na kiosku?",
          a: "Ne. E-cigarete smiju prodavati isključivo ljekarne koje sudjeluju u programu. Ostalim prodavateljima prodaja bilo kakvih e-cigareta zabranjena je.",
        },
        {
          q: "Koliko e-cigareta smijem unijeti u Australiju?",
          a: `Do ${F.vapeDevices} e-cigarete, ${F.vapeAccessories} dodataka i ${F.vapeLiquid} tekućine – za vlastito liječenje ili za osobu o kojoj skrbite i koja putuje s Vama.`,
        },
        {
          q: "S koliko godina se u Australiji smije piti alkohol?",
          a: `Od ${F.legalAge} godina. Da biste kupili alkohol ili ga pili u licenciranom objektu, morate imati navršenih ${F.legalAge} godina.`,
        },
      ],
    },
    {
      slug: "brojevi-za-hitne-slucajeve",
      enSlug: "emergency-and-safety",
      added: ADDED,
      title: `Brojevi za hitne slučajeve u Australiji: ${F.emergency}, ${F.emergencyMobile} – i zašto 911 ne radi`,
      description: `${F.emergency} – policija, vatrogasci, hitna pomoć; ${F.emergencyMobile} samo s mobitela. 911 se ne preusmjerava. Policija za nehitne slučajeve: ${F.policeAssistance}. Tumač na zahtjev.`,
      checked: CHECKED,
      practical: true,
      related: ["zdravstvena-skrb-posjetitelji", "mobitel-i-sim-kartica", "voznja-u-australiji"],
      blocks: [
        {
          p: `Triple Zero (${F.emergency}) australski je broj za hitne slučajeve za policiju, vatrogasce i hitnu pomoć u situacijama opasnima po život ili kad je potrebna hitna reakcija. Pozivi su besplatni – s fiksnog, mobilnog, javnog ili satelitskog telefona.`,
        },
        { h2: "Brojevi" },
        {
          ul: [
            `${F.emergency} — policija, vatrogasci, hitna pomoć`,
            `${F.emergencyMobile} — radi samo s mobitela i spaja na istu službu ${F.emergency}. Nema prednost pred brojem ${F.emergency}`,
            `${F.policeAssistance} — Police Assistance Line, za policijska pitanja koja nisu hitna`,
            `${F.ses} — State Emergency Service, pomoć kod poplava, oluja i tsunamija kad nije ugrožen život`,
            `Ne birajte 911 – pozivi na 911 ne preusmjeravaju se na ${F.emergency}`,
          ],
        },
        { h2: "Ako ne govorite engleski" },
        {
          p: `Nazovite ${F.emergency}, recite „police”, „fire” ili „ambulance” i ne prekidajte vezu. Bit će Vam osiguran tumač.`,
        },
        { h2: "Mobitel i pokrivenost signalom" },
        {
          ul: [
            `Ako Vaša mreža nema signala, telefon će automatski koristiti drugu dostupnu mrežu kako bi se spojio na ${F.emergency} – čak i bez SIM kartice`,
            `Ako nijedna mreža nema signala, broj ${F.emergency} ne možete nazvati s mobitela. Velik dio australske unutrašnjosti (outbacka) nema signala`,
            `Broju ${F.emergency} ne možete se obratiti SMS-om`,
            "Ako se veza ne uspostavi u roku od otprilike 5 sekundi, prekinite i pokušajte ponovno",
          ],
        },
        {
          note: `Australske 3G mreže su ugašene. Telefoni 3G i neki stariji telefoni 4G – osobito oni kupljeni u inozemstvu – možda se neće moći spojiti na ${F.emergency}. Regulator ne preporučuje provjeru pozivom na ${F.emergency}; umjesto toga pitajte svog mobilnog operatera.`,
        },
        { source: { label: "Department of Infrastructure — Triple Zero (000)", url: "https://www.infrastructure.gov.au/media-communications/phone/triple-zero" } },
        { source: { label: "ACMA — Gašenje 3G mreže", url: "https://www.acma.gov.au/3g-network-switch" } },
      ],
      faq: [
        {
          q: "Radi li u Australiji broj 911?",
          a: `Ne. Pozivi na 911 ne preusmjeravaju se. Birajte ${F.emergency} ili s mobitela ${F.emergencyMobile}.`,
        },
        {
          q: `Mogu li nazvati ${F.emergency} bez australske SIM kartice?`,
          a: `Da, ako bilo koja mobilna mreža ima signal. Telefon će se spojiti na ${F.emergency} preko bilo koje dostupne mreže, čak i bez aktivne SIM kartice.`,
        },
        {
          q: `Mogu li poslati SMS na ${F.emergency}?`,
          a: `Ne. Broju ${F.emergency} ne možete se obratiti SMS-om.`,
        },
      ],
    },
    {
      slug: "mobitel-i-sim-kartica",
      enSlug: "phones-and-sim-cards",
      added: ADDED,
      title: "Mobitel i SIM kartica u Australiji: provjera identiteta i gašenje 3G mreže",
      description:
        "Australska prepaid SIM kartica samo uz provjeru identiteta – putovnica na Vaše ime prihvaća se. Unaprijed provjerite podržava li Vaš telefon 4G/5G.",
      checked: CHECKED,
      practical: true,
      related: ["brojevi-za-hitne-slucajeve", "uticnice-i-napon", "novac-i-napojnice"],
      blocks: [
        {
          p: "Možete koristiti roaming u okviru svoje domaće tarife ili kupiti australsku prepaid SIM karticu. Kod lokalne SIM kartice dvije su razlike u odnosu na mnoge druge zemlje: provjera identiteta i kraj 3G mreže.",
        },
        { h2: "Provjera identiteta" },
        {
          p: "Prema zakonu, operateri pri aktivaciji prepaid usluge moraju zabilježiti ime, datum rođenja i adresu te provjeriti identitet. Putovnica izdana na Vaše ime spada među prihvaćene isprave – ne mora biti australska. Isprava ne smije biti istekla.",
        },
        {
          p: "Operateri identitet mogu provjeriti i na druge načine, npr. usporedbom sa službenim ispravama, postojećim korisničkim računom, plaćanjem karticom ili akreditiranom uslugom digitalnog identiteta. Način provjere – u trgovini ili online – ovisi o pojedinom operateru.",
        },
        { h2: "Najprije provjerite telefon" },
        {
          p: `Australske 3G mreže su ugašene. Telefoni koji podržavaju samo 3G više uopće ne rade, a neki telefoni 4G koji za pozive koriste 3G ne mogu telefonirati ni nazvati broj za hitne slučajeve. To se najviše odnosi na starije telefone 4G i uređaje kupljene u inozemstvu. Operateri ne smiju aktivirati telefon ako utvrde da se ne može spojiti na Triple Zero (${F.emergency}).`,
        },
        {
          ul: [
            "Prije plaćanja zamolite operatera da potvrdi da Vaš model radi u njegovoj mreži 4G/5G i podržava pozive VoLTE",
            `Ne testirajte hitni poziv biranjem broja ${F.emergency}`,
          ],
        },
        {
          note: "Pravila o provjeri identiteta za prepaid usluge u 2026. preispituje regulator (ACMA). Njihova osnovna načela – provjera identiteta pri kojoj se prihvaća putovnica – vrijede već godinama.",
        },
        { source: { label: "ACMA — Provjera identiteta za prepaid mobitele", url: "https://www.acma.gov.au/id-checks-prepaid-mobiles" } },
        { source: { label: "Federal Register of Legislation — Identity Checks for Prepaid Mobile Carriage Services Determination 2017", url: "https://www.legislation.gov.au/F2017L00399/latest/text" } },
        { source: { label: "ACMA — Kako bi se mobiteli mogli spojiti na 000 nakon gašenja 3G mreže", url: "https://www.acma.gov.au/ensuring-mobiles-can-reach-000-after-3g-shutdown" } },
      ],
      faq: [
        {
          q: "Mogu li s hrvatskom putovnicom kupiti australsku SIM karticu?",
          a: "Da. Putovnica izdana na Vaše ime prihvaćena je identifikacijska isprava pri aktivaciji prepaid usluge. Ne smije biti istekla.",
        },
        {
          q: "Hoće li moj telefon iz Hrvatske raditi u Australiji?",
          a: `Većina novijih telefona hoće, ali 3G mreže su ugašene. Stariji telefoni 4G i neki uređaji kupljeni u inozemstvu možda neće moći telefonirati ili se spojiti na ${F.emergency} – zamolite operatera da provjeri Vaš model.`,
        },
      ],
    },
    {
      slug: "uticnice-i-napon",
      enSlug: "power-plugs",
      added: ADDED,
      title: `Utičnice u Australiji: utikač tipa I i ${F.voltage} ${F.frequency}`,
      description: `U Australiji se koristi utikač s dva plosnata kontakta postavljena u obliku obrnutog slova V (tip I) te ${F.voltage}, ${F.frequency}. Provjerite oznaku na punjaču.`,
      checked: CHECKED,
      practical: true,
      related: ["mobitel-i-sim-kartica", "novac-i-napojnice", "dolazak-u-australiju"],
      blocks: [
        {
          p: `U australske utičnice pristaje utikač s dva plosnata metalna kontakta postavljena u obliku obrnutog slova V, ponekad s trećim kontaktom u sredini. Tourism Australia naziva ga „Type 1”; u svijetu se obično označava kao tip I. Europski utikači s okruglim kontaktima ne pristaju bez adaptera.`,
        },
        { h2: "Napon" },
        {
          p: `Napon u mreži iznosi ${F.voltage}, ${F.frequency} (Tourism Australia navodi i raspon 220–240 V). Većina punjača za mobitele i prijenosna računala predviđena je za 100–240 V i radi samo s adapterom. Provjerite oznaku: ako ne obuhvaća 230 V, potreban Vam je transformator (pretvarač napona), a ne samo adapter.`,
        },
        { h2: "Što spakirati" },
        {
          ul: [
            "Putni adapter za tip I ili univerzalni adapter za više zemalja",
            "Transformator samo za uređaje koji nisu predviđeni za 230 V",
          ],
        },
        { source: { label: "Tourism Australia — Korisni savjeti za putovanje u Australiju", url: "https://www.australia.com/en-us/facts-and-planning/about-australia/useful-tips.html" } },
        { source: { label: "Tourism Australia — Popis stvari za pakiranje za Australiju", url: "https://www.australia.com/en/facts-and-planning/planning-tools/ultimate-australia-packing-list.html" } },
      ],
      faq: [
        {
          q: "Treba li mi u Australiji adapter?",
          a: "Da, ako Vaši utikači ne odgovaraju australskom tipu s dva plosnata kontakta u obliku obrnutog slova V. Europski utikači s okruglim kontaktima zahtijevaju adapter.",
        },
        {
          q: "Treba li mi transformator?",
          a: `Samo za uređaje koji nisu predviđeni za ${F.voltage}. Punjači s oznakom 100–240 V rade samo s adapterom.`,
        },
      ],
    },
    {
      slug: "praznici-australija",
      enSlug: "public-holidays",
      added: ADDED,
      title: "Praznici u Australiji 2026.–2027.: datumi po saveznim državama",
      description:
        "Svaka savezna država određuje vlastite neradne dane. Koji datumi vrijede u cijeloj zemlji, koji se razlikuju i što to znači za Vaše putovanje.",
      checked: CHECKED,
      practical: true,
      related: ["novac-i-napojnice", "voznja-u-australiji", "dolazak-u-australiju"],
      blocks: [
        {
          p: `Ne postoji jedinstveni nacionalni popis. Svaka savezna država i teritorij samostalno određuje svoje neradne dane i odlučuje dobiva li se zamjenski dan kad praznik padne na vikend. Datumi u nastavku potječu od Fair Work Ombudsmana, saveznog tijela za radne uvjete.`,
        },
        { h2: "Preostali neradni dani u 2026." },
        {
          ul: [
            "pet 25. prosinca — Christmas Day (Božić, u cijeloj zemlji)",
            "sub 26. prosinca — Boxing Day (drugi dan Božića; u Južnoj Australiji: Proclamation Day holiday)",
            "pon 28. prosinca — dodatni neradni dan za Boxing Day u većini saveznih država i teritorija; na Tasmaniji sam Boxing Day pada na taj ponedjeljak",
          ],
        },
        { h2: "2027.: datumi koji vrijede u cijeloj zemlji" },
        {
          ul: [
            "pet 1. siječnja — New Year's Day (Nova godina)",
            "uto 26. siječnja — Australia Day",
            "pet 26. ožujka — Good Friday (Veliki petak)",
            "pon 29. ožujka — Easter Monday (Uskrsni ponedjeljak)",
            "sub 25. prosinca — Christmas Day, uz pon 27. prosinca kao dodatni neradni dan",
          ],
        },
        { h2: "2027.: gdje se savezne države razlikuju" },
        {
          ul: [
            "Velika subota (27. ožujka) i Uskrs (28. ožujka) nisu navedeni za Tasmaniju; Zapadna Australija ne navodi Veliku subotu",
            "Anzac Day pada u nedjelju 25. travnja. NSW i WA dodaju ponedjeljak 26. travnja; ACT, NT i Queensland obilježavaju ga u ponedjeljak 26. travnja; SA, Tasmanija i Victoria ostaju pri nedjelji",
            "King's Birthday u većini saveznih država pada u ponedjeljak 14. lipnja – ali u Zapadnoj Australiji u ponedjeljak 27. rujna, a u Queenslandu u ponedjeljak 4. listopada",
            "Labour Day pada, ovisno o saveznoj državi, u ožujku (WA, Victoria, Tasmanija), u svibnju (Queensland, NT) ili u listopadu (NSW, ACT, SA)",
            "Boxing Day pada u nedjelju 26. prosinca, uz utorak 28. prosinca kao dodatni neradni dan na većini mjesta; na Tasmaniji Boxing Day pada u utorak 28. prosinca",
          ],
        },
        {
          note: "Datumi za 2027. odgovaraju preliminarnoj objavi Fair Work Ombudsmana. Petak prije AFL Grand Finala u Victoriji još nije utvrđen. Neki regionalni ili samo gradski neradni dani (npr. Show Days) ovdje nisu uključeni.",
        },
        { h2: "Što to znači za posjetitelje" },
        {
          p: "Banke i uredi su zatvoreni. U gradovima su mnoge trgovine, kafići i restorani otvoreni, ponekad uz blagdansku naknadu na računu. Javni prijevoz obično vozi po smanjenom voznom redu. Produženi vikendi i ljetni praznici od Božića do siječnja vrhunac su putovanja za lokalno stanovništvo – smještaj i automobil rezervirajte unaprijed.",
        },
        { source: { label: "Fair Work Ombudsman — Neradni dani 2026.", url: "https://www.fairwork.gov.au/employment-conditions/public-holidays/2026-public-holidays" } },
        { source: { label: "Fair Work Ombudsman — Neradni dani 2027.", url: "https://www.fairwork.gov.au/employment-conditions/public-holidays/2027-public-holidays" } },
      ],
      faq: [
        {
          q: "Pada li King's Birthday u cijeloj Australiji istog dana?",
          a: "Ne. Većina saveznih država obilježava ga drugog ponedjeljka u lipnju, ali Zapadna Australija krajem rujna, a Queensland početkom listopada.",
        },
        {
          q: "Je li Boxing Day svugdje neradni dan?",
          a: "Da, iako se u Južnoj Australiji zove Proclamation Day holiday, a kad padne na vikend, zamjenski dan razlikuje se ovisno o saveznoj državi.",
        },
      ],
    },
    {
      slug: "voznja-u-australiji",
      enSlug: "driving-in-australia",
      added: ADDED,
      title: "Vožnja u Australiji sa stranom vozačkom dozvolom: pravila po saveznim državama",
      description: `Svaka savezna država to uređuje sama: NSW dopušta vožnju sa stranom vozačkom dozvolom do ${F.driveNswMonths} mjeseci, NT do ${F.driveNtMonths}. Dozvola koja nije na engleskom: prijevod ili IDP.`,
      checked: CHECKED,
      practical: true,
      related: ["praznici-australija", "brojevi-za-hitne-slucajeve", "pusenje-vape-alkohol"],
      blocks: [
        {
          p: `U Australiji se vozi lijevom stranom. Na kružnom toku vozi se u smjeru kazaljke na satu i propušta vozila s desne strane. Ograničenja brzine navode se u km/h: 50 km/h u naseljenom mjestu ako nije drukčije označeno, na ostalim cestama obično 100 km/h, a na nekim autocestama do 110 km/h.`,
        },
        { h2: "Vozačka dozvola stvar je saveznih država" },
        {
          p: "Ne postoji jedinstveno nacionalno pravilo za posjetitelje. Svaka savezna država i teritorij odlučuje koliko dugo posjetitelji smiju voziti sa stranom vozačkom dozvolom i što moraju imati kod sebe. Provjerite pravila u svakoj saveznoj državi kroz koju vozite – putovanje automobilom može voditi kroz nekoliko njih.",
        },
        {
          ul: [
            `Novi Južni Wales (NSW): turisti i osobe na privremenom boravku smiju voziti s važećom stranom vozačkom dozvolom do ${F.driveNswMonths} mjeseci`,
            `Victoria: dopušteno ako živite i vozite u Victoriji kraće od ${F.driveNswMonths} mjeseci, računajući od prvog dolaska`,
            `Sjeverni teritorij (NT): do ${F.driveNtMonths} mjeseca za posjetitelje i nove stanovnike`,
            "Queensland, Zapadna Australija, Južna Australija, Tasmanija i ACT: posjetitelji smiju voziti s važećom stranom vozačkom dozvolom; službene stranice ne navode fiksno vremensko ograničenje za posjetitelje",
          ],
        },
        {
          note: "Rokovi od tri mjeseca o kojima možete pročitati za Queensland, NSW, WA i ACT odnose se na australske državljane i nositelje stalnih ili boravišnih viza, a ne na turiste.",
        },
        { h2: "Ako vozačka dozvola nije na engleskom" },
        {
          p: "Uz samu vozačku dozvolu nosite engleski prijevod ili međunarodnu vozačku dozvolu (IDP, International Driving Permit). Pojedinosti se razlikuju: Sjeverni teritorij preporučuje pribavljanje IDP-a prije putovanja ili službeni prijevod ovlaštenog prevoditelja iz NT-a; Queensland zahtijeva priznati prijevod na engleski. IDP nikada ne zamjenjuje nacionalnu vozačku dozvolu – morate imati kod sebe obje isprave.",
        },
        { h2: "Prije polaska na put" },
        {
          ul: [
            "Tijekom vožnje uvijek morate imati vozačku dozvolu kod sebe",
            "Vozačka dozvola mora biti važeća i obuhvaćati kategoriju vozila kojim upravljate",
            `Dopuštena koncentracija alkohola u krvi iznosi ${BAC} (odnosno 0,5 promila)`,
            "Udaljenosti između mjesta su velike – unaprijed planirajte stanke za točenje goriva i odmor",
          ],
        },
        { source: { label: "Transport for NSW — Dolazak iz inozemstva", url: "https://www.nsw.gov.au/driving-boating-and-transport/driving-nsw/driver-and-rider-licences/visiting-or-moving-to-nsw/visiting-from-overseas-or-interstate" } },
        { source: { label: "VicRoads — Vožnja sa stranom vozačkom dozvolom", url: "https://www.vicroads.vic.gov.au/licences/convert-your-licence/driving-with-your-overseas-licence" } },
        { source: { label: "Queensland Government — Vožnja u Queenslandu sa stranom vozačkom dozvolom", url: "https://www.qld.gov.au/transport/licensing/driver-licensing/overseas/driving" } },
        { source: { label: "NT Government — Pravila o vozačkoj dozvoli za posjetitelje", url: "https://nt.gov.au/driving/licence/new-nt-residents-and-visitors/driver-licence-rules-for-new-nt-residents-and-visiting-drivers" } },
        { source: { label: "Tourism Australia — Vožnja po Australiji", url: "https://www.australia.com/en/facts-and-planning/getting-around/driving-in-australia.html" } },
      ],
      faq: [
        {
          q: "Treba li mi u Australiji međunarodna vozačka dozvola?",
          a: "Ako je Vaša vozačka dozvola na engleskom, obično ne. U suprotnom uz vozačku dozvolu morate imati engleski prijevod ili IDP. Točno pravilo ovisi o saveznoj državi.",
        },
        {
          q: "Koliko dugo smijem voziti u Australiji s hrvatskom vozačkom dozvolom?",
          a: `Ovisi o saveznoj državi: do ${F.driveNswMonths} mjeseci u NSW-u, uz boravak kraći od ${F.driveNswMonths} mjeseci u Victoriji, do ${F.driveNtMonths} mjeseca u NT-u. Ostale savezne države ne navode fiksno ograničenje za posjetitelje.`,
        },
      ],
    },
    /* ── Stranice dodane 2026-11-15 (na engleskom: major-airports / public-transport). Provjereno 15. studenoga 2026. ── */
    {
      slug: "zracne-luke-australija",
      enSlug: "major-airports",
      added: ADDED,
      title: "Dolazak u zračne luke Sydney, Melbourne i Brisbane: što kažu operateri",
      description:
        "Od međunarodnog terminala do grada: Sydney, Melbourne, Brisbane i Western Sydney International – prema informacijama zračnih luka i prometnih tijela.",
      checked: CHECKED_NOV,
      practical: true,
      related: ["javni-prijevoz", "smartgate-australija", "pitanja-na-granici", "dolazak-u-australiju"],
      blocks: [
        {
          p: `Bez obzira na zračnu luku, koraci na granici su isti: kontrola putovnica (SmartGate ili službenik), zatim prtljaga, zatim biosigurnost i carina. ABF opisuje vrata SmartGate kao uređaje koji „use facial recognition technology and your passport to check your identity and process you through Passport Control” – odnosno koriste prepoznavanje lica i putovnicu kako bi provjerili Vaš identitet i proveli Vas kroz kontrolu putovnica. Razlikuje se put do grada. Ova stranica navodi isključivo ono što objavljuju operateri zračnih luka i prometna tijela saveznih država.`,
        },
        { h2: "Sydney (SYD)" },
        {
          ul: [
            "Prema Sydney Airportu zračna luka udaljena je 8 km od središta grada (CBD) i do nje se može doći vlakom, autobusom, taksijem ili prijevozom putem aplikacije. Međunarodne letove obslužuje terminal T1 International.",
            "Željezničke stanice nalaze se ispod terminala. Vlakovi linije T8 Airport & South voze svakodnevno između 5:00 i ponoći.",
            "Na stanicama zračne luke uz cijenu karte naplaćuje se i naknada za pristup stanici (station access fee) – naplaćuje je tvrtka u čijem su vlasništvu stanice. Ne uračunava se u dnevna, tjedna ni petkom i vikendom važeća ograničenja Opala.",
            `Između domaće i međunarodne stanice naknada za pristup stanici iznosi ${F.sydneyStationFeeDomIntl} plus cijena karte. Za prijevoz između domaćeg i međunarodnog terminala Transport for NSW upućuje na vlak T8 ili autobus linije 420.`,
            `Pri kupnji ili nadoplati kartice Opal na stanici zračne luke najmanji iznos je ${F.opalAirportMinTopUp}. Presjedanje Opal u roku od 60 minuta ne vrijedi na stanicama Sydney Airporta.`,
            "Karte za odrasle možete platiti beskontaktno kreditnom ili debitnom karticom bez prethodne registracije.",
          ],
        },
        { source: { label: "Sydney Airport", url: "https://www.sydneyairport.com.au/" } },
        { source: { label: "Transport for NSW — Getting to and from Sydney Airport", url: "https://transportnsw.info/travel-info/airport-travel/getting-to-from-sydney-airport" } },
        { h2: "Western Sydney International (WSI)" },
        {
          p: `Transport for NSW kao datum otvaranja zračne luke navodi nedjelju 25. listopada 2026. Prema tom tijelu trenutačno nema izravnih željezničkih veza s WSI-jem. Besplatni autobus WSI Link vozi svakih ${F.wsiLinkEveryMinutes} minuta između stanice St Marys i zračne luke, od nedjelje do četvrtka od 4:30 do 24:00, petkom i subotom od 4:30 do 1:00. Linija Sydney Metro do zračne luke još je u izgradnji, a na WSI-ju nema fiksnih cijena taksija.`,
        },
        {
          p: "Australian Border Force nudi internetski obrazac Australia Travel Declaration koji je prema ABF-u „only available for flights arriving at Western Sydney International Airport” – odnosno samo za letove koji slijeću u Western Sydney International Airport. Tko slijeće u drugu australsku zračnu luku, ne bi ga trebao ispunjavati.",
        },
        {
          note: "Tekuće poslovanje WSI-ja nismo mogli potvrditi na stranici same zračne luke. Prije putovanja provjerite kod prijevoznika i zračne luke.",
        },
        { source: { label: "Transport for NSW — Getting to and from Western Sydney International Airport", url: "https://transportnsw.info/travel-info/airport-travel/getting-to-from-western-sydney-international-airport-wsi" } },
        { source: { label: "Australian Border Force — Australia Travel Declaration", url: "https://www.abf.gov.au/entering-and-leaving-australia/australia-travel-declaration" } },
        { h2: "Melbourne (MEL)" },
        {
          ul: [
            "Prema Melbourne Airportu zračna luka povezana je sa središtem grada i okolicom redovitim autobusnim linijama, autobusom SkyBus te regionalnim i čarter autobusima.",
            "Središte grada je prema zračnoj luci udaljeno oko 30 minuta vožnje taksijem. Ne prihvaćajte ponude za prijevoz taksijem izvan označenih stajališta kod terminala 1, 2 i 4.",
          ],
        },
        { source: { label: "Melbourne Airport — Getting to and from the airport", url: "https://www.melbourneairport.com.au/getting-to-from-the-airport" } },
        { h2: "Brisbane (BNE)" },
        {
          ul: [
            "Nakon slijetanja idete na imigracijsku kontrolu i kontrolu putovnica – kroz vrata SmartGate ili kod službenika.",
            "Svaki putnik dobiva listić Passport Control koji prije napuštanja terminala pokazuje službenicima biosigurnosti i carine.",
            "Brisbane Airport podsjeća da neke predmete morate prijaviti na kartici Incoming Passenger Card i da za propust slijede kazne.",
            "Do vlaka Airtrain dizalom se popnite na razinu 3, izađite iz terminala i prijeđite pješačkim mostom do stanice. Vlakovi voze u vršnim satima svakih 15 minuta, izvan njih svakih 30 minuta.",
            "Taksiji polaze cijeli dan i noć sa stajališta uz dolaznu cestu na razini 2.",
          ],
        },
        { source: { label: "Brisbane Airport — International arrivals", url: "https://www.bne.com.au/passenger/passenger-information/international-arrivals" } },
        { source: { label: "Australian Border Force — SmartGates on arrival", url: "https://www.abf.gov.au/entering-and-leaving-australia/smartgates/arrivals" } },
        {
          note: "Ovdje ne obrađujemo Perth, Adelaide, Cairns, Gold Coast, Darwin, Hobart i Canberru jer nismo mogli provjeriti njihove službene stranice. Informacije potražite na stranici operatera pojedine zračne luke.",
        },
      ],
    },
    {
      slug: "javni-prijevoz",
      enSlug: "public-transport",
      added: ADDED,
      title: "Javni prijevoz u Sydneyju, jugoistočnom Queenslandu i Perthu: Opal, go card, SmartRider",
      description:
        "Svaki australski grad ima vlastiti tarifni sustav. Kako posjetitelji plaćaju u Sydneyju (Opal), jugoistočnom Queenslandu (go card) i Perthu (SmartRider).",
      checked: CHECKED_NOV,
      practical: true,
      related: ["zracne-luke-australija", "voznja-u-australiji", "novac-i-napojnice", "dolazak-u-australiju"],
      blocks: [
        {
          p: "Australija nema nacionalnu karticu za javni prijevoz. Svaka savezna država vodi vlastiti sustav s vlastitim pravilima, a kartica iz jednog grada ne radi u drugom. Ova stranica obrađuje tri sustava čije smo službene stranice mogli provjeriti: Sydney i Novi Južni Wales, jugoistočni Queensland te Perth.",
        },
        { h2: "Sydney i NSW – Opal" },
        {
          ul: [
            "Opal je sustav karata javnog prijevoza u Sydneyju, Plavim planinama (Blue Mountains), na Central Coastu, u regijama Hunter i Illawarra.",
            "Pri ulasku i izlasku prislonite (tap on, tap off) karticu Opal ili – za većinu vrsta karata – beskontaktnu kreditnu ili debitnu karticu (American Express, Mastercard, Visa). Tijekom cijelog putovanja koristite istu karticu ili isti uređaj.",
            "Beskontaktno plaćanje stoji jednako kao vožnja s Opalom i donosi iste pogodnosti Opala.",
            "Bez kartice Opal i beskontaktnog plaćanja potrebna Vam je karta Opal Single Trip Ticket, dostupna samo za metro, vlak, trajekt i tramvaj (light rail).",
            "Odrasli dobivaju popust od 2 $ za svako presjedanje između prijevoznih sredstava u okviru jednog putovanja, a izvan vršnih sati vožnje su 30 % jeftinije.",
            "Kartice u novčaniku držite odvojeno: Transport for NSW upozorava na „card clash”, kada čitač naplati vožnju s pogrešne kartice.",
          ],
        },
        {
          note: "Na stanicama Sydney Airporta uz cijenu karte naplaćuje se posebna naknada za pristup stanici – pojedinosti na stranici o zračnim lukama.",
        },
        { source: { label: "Transport for NSW — Opal", url: "https://transportnsw.info/tickets-fares/opal" } },
        { source: { label: "Transport for NSW — Fares", url: "https://transportnsw.info/tickets-fares/fares" } },
        { source: { label: "Transport for NSW — Contactless payments", url: "https://transportnsw.info/tickets-fares/contactless-payments" } },
        { h2: "Jugoistočni Queensland – go card (Translink)" },
        {
          ul: [
            `Prema Translinku na svim linijama vrijedi jedinstvena cijena od ${SEQ_FLAT_FARE} – bez obzira na udaljenost i način plaćanja.`,
            "Kartica go card radi u svim autobusima, vlakovima (uključujući Airtrain), trajektima i tramvajima Translinka na području Brisbanea, u Ipswichu, Moreton Bayu, Redlandsu, na Sunshine Coastu i Gold Coastu. U Airtrainu vrijede tarife Airtraina.",
            "Beskontaktno plaćanje prihvaća se u svim vlakovima, tramvajima, trajektima i autobusima u jugoistočnom Queenslandu.",
            `Ako zaboravite prisloniti karticu pri ulasku ili izlasku, može Vam se naplatiti standardna cijena od ${F.seqDefaultFare}.`,
            "Apple Pay, Samsung Pay i Google Pay smatraju se drugim sredstvima plaćanja od fizičke kartice s kojom su povezani – pri ulasku i izlasku stoga koristite isto sredstvo.",
            "Translink prema vlastitim informacijama nikada ne šalje opomene za plaćanje ni kazne SMS-om.",
          ],
        },
        { source: { label: "Translink — go card", url: "https://translink.com.au/tickets-and-fares/go-card" } },
        { source: { label: "Translink — Contactless payments", url: "https://translink.com.au/tickets-and-fares/contactless-payments" } },
        { h2: "Perth – SmartRider (Transperth)" },
        {
          ul: [
            "SmartRider je Transperthova elektronička kartica koja se može nadoplaćivati. Prihvaćaju se i beskontaktne bankovne kartice, po redovnoj cijeni za gotovinu; pri beskontaktnom plaćanju popusti ne vrijede.",
            "Karta Go Anywhere obuhvaća vožnje u cijeloj mreži unutar tri sata, a naplate SmartRiderom i beskontaktno automatski se ograničavaju na taj iznos.",
            "Nedjeljom korisnici SmartRidera i putnici koji plaćaju beskontaktno voze se besplatno.",
            "U autobusima Transpertha vozači ne primaju gotovinu.",
            "Transperth prometuje linijom Airport Line do zračne luke.",
          ],
        },
        { source: { label: "Transperth — What is SmartRider", url: "https://www.transperth.wa.gov.au/SmartRider/What-is-SmartRider" } },
        { source: { label: "Transperth — Fares", url: "https://www.transperth.wa.gov.au/Tickets-Fares/Fares" } },
        {
          note: "Ne obrađujemo: Melbourne (myki) i Adelaide (metroCARD), jer nismo mogli pročitati njihove službene stranice, ni cijene koje nismo uspjeli potvrditi. Informacije o tome potražite na stranici nadležnog prometnog tijela.",
        },
      ],
    },
  ],
};
