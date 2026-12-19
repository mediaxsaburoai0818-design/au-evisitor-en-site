import { FACTS as F } from "./_schema";
import type { PracticalPack } from "./_schema";

/**
 * ルーマニア語 – 入国後の実用ページ（data/pages-practical.ts / de-practical.ts の翻訳、2026-12-19）。
 * 読者: ルーマニア旅券の保有者（eVisitor 対象国＝申請可）。文体: 丁寧（dumneavoastră）。
 * ⚠️ 数値は F 経由のみ。事実は変えず言語だけ変える。
 * ⚠️ ルーマニアは豪州と Reciprocal Health Care Agreement を結んでいない（対象11か国に含まれない）→ 健康ページの結論は「協定なし＝旅行保険を推奨」。
 * ⚠️ ドイツ/オーストリア/スイス固有の記述は削除・中立化済み。SmartGate 画面・IPC 見本の言語一覧にルーマニア語は無い（英語原文どおり、追記しない）。
 */

const CHECKED = "12 octombrie 2026";
/** Data verificării paginilor completate la 2026-11-15 (în engleză: 15 November 2026) */
const CHECKED_NOV = "15 noiembrie 2026";
/** Afișare în română = F.seqFlatFare („50 cent”) */
const SEQ_FLAT_FARE = "50 de cenți";
/** Limita de alcoolemie cu virgulă zecimală (derivată din F.bacLimit) */
const BAC = String(F.bacLimit).replace(".", ",");
const ADDED = "2026-12-19";

export const roPractical: PracticalPack = {
  ui: { faq: "Întrebări frecvente", source: "Sursă", related: "Subiecte conexe" },
  articles: [
    {
      slug: "sosirea-in-australia",
      enSlug: "arriving-in-australia",
      added: ADDED,
      title: "Sosirea în Australia: ghid practic pentru călătorii cu eVisitor",
      description:
        "Viza vă duce în avion. Ce urmează – SmartGate, numerar, rambursarea taxelor, sănătate, condus, urgențe – verificat pe baza surselor oficiale.",
      checked: CHECKED,
      practical: false,
      related: ["smartgate-australia", "bani-si-bacsis-australia", "asistenta-medicala-vizitatori"],
      blocks: [
        {
          p: `eVisitor (sau ETA, dacă pașaportul dumneavoastră nu figurează pe lista eVisitor) răspunde unei singure întrebări: dacă puteți călători în Australia și rămâne acolo cel mult ${F.stayMonths} luni la fiecare vizită. Nu vă spune ce se întâmplă la aeroport, ce puteți aduce, cum plătiți sau ce faceți dacă ceva nu merge bine. Despre acestea sunt paginile de mai jos. Fiecare pagină a fost verificată pe baza autorității australiene competente, pe care o și citează.`,
        },
        { h2: "La frontieră" },
        { links: ["aeroporturi-australia", "smartgate-australia", "intrebari-la-frontiera", "biosecuritate-australia", "limite-vamale", "medicamente-in-bagaj", "tranzit-prin-australia"] },
        { h2: "Bani" },
        { links: ["bani-si-bacsis-australia", "rambursare-taxe-trs"] },
        { h2: "Deplasare și comunicații" },
        { links: ["transport-public", "condus-in-australia", "telefon-si-cartela-sim", "prize-si-tensiune", "sarbatori-legale-australia"] },
        { h2: "Sănătate și siguranță" },
        { links: ["asistenta-medicala-vizitatori", "numere-de-urgenta", "fumat-vape-alcool"] },
        { h2: "Întoarcerea acasă" },
        { links: ["lichide-bagaj-de-mana", "evisitor-valabilitate-si-sedere", "iesire-si-reintrare"] },
        {
          note: "Nu există un sistem național de transport public – fiecare oraș are propriul card și propriile tarife. Pagina noastră despre transportul public tratează Sydney, South East Queensland și Perth. Pentru Melbourne, Adelaide și alte orașe, consultați autoritatea de transport a orașului respectiv.",
        },
      ],
    },
    {
      slug: "smartgate-australia",
      enSlug: "smartgate-australia",
      added: ADDED,
      title: `SmartGate în Australia: cine îl poate folosi (de la ${F.smartgateMinAge} ani) și ce vă mai trebuie oricum`,
      description: `Porțile SmartGate de la sosire pot fi folosite, în regim de testare al ABF, cu orice pașaport valabil, de la vârsta de ${F.smartgateMinAge} ani. Cardul de sosire pe hârtie rămâne obligatoriu.`,
      checked: CHECKED,
      practical: true,
      related: ["sosirea-in-australia", "medicamente-in-bagaj", "lichide-bagaj-de-mana"],
      blocks: [
        {
          p: `SmartGate sunt porțile automate de control al pașapoartelor ale Australian Border Force (ABF) din marile aeroporturi internaționale ale Australiei. La sosire, poarta vă scanează pașaportul, vă fotografiază și compară fotografia cu fața dumneavoastră. Dacă verificarea reușește, poarta tipărește un bilet și puteți merge mai departe.`,
        },
        { h2: "Cine poate folosi SmartGate la sosire" },
        {
          ul: [
            "Călătoriți cu un pașaport valabil",
            `Aveți cel puțin ${F.smartgateMinHeight} înălțime`,
            `Aveți cel puțin ${F.smartgateMinAge} ani`,
            `Copiii sub ${F.smartgateAccompanyUnder} ani trebuie să fie însoțiți de un părinte sau de un tutore`,
          ],
        },
        {
          p: `Până de curând era nevoie de un pașaport electronic (cu simbolul cipului pe copertă). În prezent, ABF testează porțile SmartGate de la sosire cu toate pașapoartele, așa că poate funcționa și un pașaport fără cip. ABF nu publică o listă pe cetățenii: condițiile de mai sus privesc pașaportul și călătorul, nu țara care a emis pașaportul.`,
        },
        {
          note: `eVisitor și SmartGate sunt două lucruri diferite. Viza vă permite îmbarcarea și intrarea; SmartGate este doar modul în care se face controlul pașaportului. Folosirea porții nu schimbă nimic din condițiile vizei dumneavoastră.`,
        },
        { h2: "Incoming Passenger Card rămâne obligatoriu" },
        {
          p: `Majoritatea pasagerilor trebuie să completeze un card de sosire pe hârtie, Incoming Passenger Card (IPC). Acesta se distribuie în avion sau în terminal și trebuie completat în limba engleză. ABF publică modele traduse în mai multe limbi, pentru ca întrebările să fie mai ușor de înțeles, dar cardul pe care îl predați trebuie completat în engleză.`,
        },
        {
          p: `La ieșire, predați biletul SmartGate și Incoming Passenger Card unui agent Border Force sau de la controlul de biosecuritate. Alternativa digitală este Australia Travel Declaration: potrivit ABF (situația la 15 noiembrie 2026), formularul web este disponibil doar pentru zborurile care sosesc pe Western Sydney International Airport; cei care sosesc pe alt aeroport australian nu trebuie să îl completeze. Verificați informațiile ABF pentru aeroportul dumneavoastră de sosire.`,
        },
        { source: { label: "Australian Border Force — Australia Travel Declaration", url: "https://www.abf.gov.au/entering-and-leaving-australia/australia-travel-declaration" } },
        { h2: "Limbile ecranelor" },
        {
          p: `Ecranele porților SmartGate de la sosire sunt în engleză, cu încă ${F.smartgateArrivalLanguages} limbi la alegere, printre care germana, neerlandeza, franceza, italiana, spaniola, coreeana, precum și chineza simplificată și tradițională. Porțile SmartGate de la plecare afișează texte în engleză, japoneză, coreeană și mandarină.`,
        },
        { h2: "La plecare" },
        {
          p: `Porțile SmartGate de la plecare pot fi folosite de toți pasagerii cu un pașaport valabil, care poate fi citit automat. Excepție: dacă călătoriți cu o persoană care are nevoie de ajutor pentru a urma instrucțiunile – de exemplu cu un bebeluș sau cu un copil mic.`,
        },
        { source: { label: "Australian Border Force (ABF) — Cine poate folosi SmartGate la sosire", url: "https://www.abf.gov.au/entering-and-leaving-australia/smartgate/arrivals/who-can-use-smartgates" } },
        { source: { label: "Australian Border Force (ABF) — SmartGate la plecare", url: "https://www.abf.gov.au/entering-and-leaving-australia/smartgate/departures" } },
        { source: { label: "Australian Border Force (ABF) — Incoming Passenger Card", url: "https://www.abf.gov.au/entering-and-leaving-australia/crossing-the-border/at-the-border/incoming-passenger-card-(ipc)" } },
      ],
      faq: [
        {
          q: "Pot cetățenii români să folosească SmartGate?",
          a: `ABF nu publică o listă pe cetățenii. Porțile SmartGate de la sosire sunt disponibile pentru pasagerii cu pașaport valabil care au cel puțin ${F.smartgateMinAge} ani și cel puțin ${F.smartgateMinHeight} înălțime; în prezent, ABF testează porțile cu toate pașapoartele.`,
        },
        {
          q: "Am nevoie de Incoming Passenger Card dacă folosesc SmartGate?",
          a: "Da. La ieșire predați biletul SmartGate împreună cu Incoming Passenger Card completat. Cardul trebuie completat în engleză.",
        },
        {
          q: "Poate copilul meu de cinci ani să folosească SmartGate?",
          a: `Nu. Pentru porțile SmartGate de la sosire trebuie să aveți cel puțin ${F.smartgateMinAge} ani. Familiile cu copii mai mici sunt verificate de un agent.`,
        },
      ],
    },
    {
      slug: "lichide-bagaj-de-mana",
      enSlug: "airport-security-liquids",
      added: ADDED,
      title: `Lichide pe zborurile din Australia: regula de ${F.lagsContainer} și limita pentru pulberi`,
      description: `Zboruri internaționale din Australia: lichide, aerosoli și geluri în recipiente de cel mult ${F.lagsContainer}, într-o pungă transparentă. Și pulberile sunt limitate.`,
      checked: CHECKED,
      practical: true,
      related: ["rambursare-taxe-trs", "medicamente-in-bagaj", "sosirea-in-australia"],
      blocks: [
        {
          p: `Australia limitează lichidele, aerosolii, gelurile și anumite pulberi din bagajul de mână pe zborurile internaționale. Aceste limite nu se aplică bagajului de cală și majorității zborurilor interne.`,
        },
        { h2: "Când se aplică limitele" },
        {
          ul: [
            "Când părăsiți Australia cu un zbor internațional",
            "Când tranzitați Australia dintr-o țară în alta",
            "Pe segmentul intern al unui zbor care pleacă de la un terminal internațional din Australia",
            "La îmbarcarea pe un zbor spre Australia, în ultima escală înainte de Australia",
          ],
        },
        { h2: "Lichide, aerosoli și geluri" },
        {
          ul: [
            `Fiecare recipient poate avea cel mult ${F.lagsContainer} (sau 100 g) – un recipient mai mare nu este permis nici dacă este doar parțial plin`,
            `Toate recipientele trebuie să încapă într-o pungă de plastic transparentă, resigilabilă, cu cele patru laturi însumând cel mult ${F.lagsBagPerimeterCm} cm (de exemplu 20 × 20 cm)`,
            "O pungă de persoană; puteți duce și punga persoanelor aflate în grija dumneavoastră, inclusiv a copiilor",
            "Aerosolii trebuie să aibă capac sau sistem de închidere",
          ],
        },
        {
          p: `Cremele tartinabile și alimentele moi sunt considerate lichide sau geluri. Lista oficială menționează Vegemite, untul de arahide, mierea și iaurtul – cadouri cu care călătorii se blochează adesea la control.`,
        },
        { h2: "Pulberi" },
        {
          p: `Pulberile anorganice – de exemplu sarea, exfoliantele cu sare, nisipul și unele pudre de talc – sunt permise doar în recipiente de cel mult ${F.powderLimit}, iar cantitatea totală de persoană nu poate depăși ${F.powderLimit}. Pulberile organice, cum ar fi laptele praf pentru sugari, cafeaua, pudra proteică, făina, condimentele și zahărul, nu sunt limitate. Este posibil să vi se ceară să prezentați pulberile separat la control.`,
        },
        { h2: "Excepții" },
        {
          ul: [
            "Produse pentru bebeluși în cantități rezonabile",
            "Medicamente cu și fără prescripție necesare în timpul zborului – este posibil să trebuiască să prezentați o dovadă, de exemplu o scrisoare medicală",
            "Dispozitive medicale și echipamente medicale",
          ],
        },
        { h2: "Duty-free" },
        {
          p: `Lichidele duty-free cumpărate în aeroport trebuie să rămână în punga sigilată, cu sigiliu de siguranță, în care au fost ambalate, împreună cu bonul de cumpărare.`,
        },
        { source: { label: "Department of Home Affairs (TravelSECURE) — Ce puteți și ce nu puteți lua cu dumneavoastră", url: "https://www.homeaffairs.gov.au/about-us/what-we-do/travelsecure/security-screening-at-airports/what-you-can-and-cant-bring" } },
      ],
      faq: [
        {
          q: "Se aplică limitele pentru lichide și pe zborurile interne din Australia?",
          a: "Pe majoritatea zborurilor interne, nu. Se aplică însă pe segmentul intern al unui zbor care pleacă de la un terminal internațional.",
        },
        {
          q: "Pot lua un borcan de Vegemite în bagajul de mână?",
          a: `Doar într-un recipient de cel mult ${F.lagsContainer}, în punga pentru lichide. Borcanele mai mari se pun în bagajul de cală.`,
        },
        {
          q: "Este limitat laptele praf pentru sugari?",
          a: "Laptele praf este o pulbere organică, deci nu este limitat. Produsele pentru bebeluși în cantități rezonabile nu intră sub limitele pentru lichide.",
        },
      ],
    },
    {
      slug: "bani-si-bacsis-australia",
      enSlug: "money-and-tipping",
      added: ADDED,
      title: "Bani în Australia: numerar, comisioane la plata cu cardul, GST și bacșiș",
      description: `Prețurile includ GST de ${F.gstPercent}%, comisioanele la plata cu cardul sunt interzise din 1 octombrie 2026, bacșișul este opțional. Numerarul peste ${F.cashReportThreshold} trebuie declarat.`,
      checked: CHECKED,
      practical: true,
      related: ["rambursare-taxe-trs", "telefon-si-cartela-sim", "sarbatori-legale-australia"],
      blocks: [
        {
          p: `În Australia se plătește în dolari australieni (AUD). Câteva reguli merită cunoscute înainte de a plăti ceva – una dintre ele s-a schimbat recent.`,
        },
        { h2: "Prețul de pe etichetă include taxa" },
        {
          p: `Goods and Services Tax (GST, o taxă pe consum similară TVA-ului) este de ${F.gstPercent}%, iar comercianții trebuie să afișeze prețul total, cu GST inclus. Ce vedeți este ceea ce plătiți la casă.`,
        },
        { h2: "Fără comisioane la plata cu cardul" },
        {
          p: `Din 1 octombrie 2026, comercianții nu mai pot percepe un comision pentru plata cu Visa, Mastercard, American Express sau eftpos – fie că este vorba de card de credit, de debit sau preplătit. Înainte, multe cafenele și taxiuri adăugau un procent la plata cu cardul. Dacă vi se mai percepe acum un comision pentru card, merită să întrebați.`,
        },
        {
          note: "Suprataxele de weekend și de sărbătoare legală sunt o altă categorie și rămân permise – unele cafenele și restaurante percep un supliment duminica și în zilele de sărbătoare. În plus, banca dumneavoastră poate percepe un comision pentru tranzacții în străinătate; aceasta este o chestiune între dumneavoastră și bancă.",
        },
        { h2: "Bacșișul" },
        {
          p: `Potrivit Tourism Australia, bacșișul este opțional și în majoritatea locurilor nu este așteptat. În restaurantele mai elegante, circa 10% pentru un serviciu bun este obișnuit. Dacă nu lăsați bacșiș la cafenea sau în taxi, nu jigniți pe nimeni.`,
        },
        { h2: `Numerarul peste ${F.cashReportThreshold} trebuie declarat` },
        {
          p: `Nu există o limită maximă pentru suma de bani pe care o puteți aduce în Australia sau scoate din țară. Dacă însă aveți asupra dumneavoastră, în orice monedă, numerar și instrumente de plată – de exemplu cecuri de călătorie, cecuri sau ordine de plată – în valoare totală de ${F.cashReportThreshold} sau mai mult, trebuie să le declarați atât la intrare, cât și la ieșire.`,
        },
        {
          ul: [
            "Declarați online, pe formularul AUSTRAC, înainte de controlul vamal, și păstrați confirmarea",
            "Dacă nu puteți folosi formularul online, puteți obține un formular pe hârtie de la Border Force sau de la poliție",
            "Întrebarea 5 din Incoming Passenger Card se referă la același lucru",
            "Declarația este gratuită. Este ilegal să împărțiți numerarul între mai mulți călători pentru ca suma să rămână sub prag",
          ],
        },
        { source: { label: "AUSTRAC — Transportul banilor peste granițele internaționale", url: "https://www.austrac.gov.au/individuals/moving-money-across-international-borders" } },
        { source: { label: "ACCC — Comisioane la plata cu cardul (card surcharges)", url: "https://www.accc.gov.au/consumers/pricing/card-surcharges" } },
        { source: { label: "Tourism Australia — Informații esențiale despre Australia", url: "https://www.australia.com/en/facts-and-planning/about-australia/key-facts-about-australia.html" } },
      ],
      faq: [
        {
          q: `Este interzis să aduc în Australia ${F.cashReportThreshold} sau mai mult în numerar?`,
          a: `Nu. Nu există o limită maximă. Numerarul și instrumentele de plată similare în valoare de ${F.cashReportThreshold} sau mai mult trebuie doar declarate.`,
        },
        {
          q: "Mai pot comercianții percepe un comision pentru plata cu cardul?",
          a: `Pentru Visa, Mastercard, American Express și eftpos, nu mai pot din 1 octombrie 2026. Suprataxele de weekend și de sărbătoare legală sunt o altă categorie și rămân permise.`,
        },
        {
          q: "Trebuie să las bacșiș în Australia?",
          a: "Este opțional. În restaurantele mai elegante, circa 10% este obișnuit; în rest, nu este așteptat.",
        },
      ],
    },
    {
      slug: "rambursare-taxe-trs",
      enSlug: "tourist-refund-scheme",
      added: ADDED,
      title: `Tourist Refund Scheme (TRS): recuperarea GST la plecare (peste ${F.trsMinSpend})`,
      description: `Cel puțin ${F.trsMinSpend} la un singur comerciant, în cele ${F.trsDays} zile dinaintea plecării, bunurile la dumneavoastră, cererea depusă la aeroport cu cel puțin ${F.trsCutoffMinutes} de minute înainte de plecare.`,
      checked: CHECKED,
      practical: true,
      related: ["bani-si-bacsis-australia", "lichide-bagaj-de-mana", "sosirea-in-australia"],
      blocks: [
        {
          p: `Vizitatorii pot recupera GST – iar pentru vin și Wine Equalisation Tax (WET) – pentru bunurile cumpărate în Australia și luate cu ei la plecare. Tourist Refund Scheme (TRS) este administrat de Australian Border Force la aeroport, în ziua plecării.`,
        },
        { h2: "Condițiile" },
        {
          ul: [
            `Ați cheltuit cel puțin ${F.trsMinSpend} (cu GST inclus) la o singură afacere – un singur ABN (număr australian de identificare a firmei). Pot fi mai multe facturi de la aceeași afacere`,
            `Ați cumpărat bunurile în cele ${F.trsDays} zile dinaintea plecării`,
            "Aveți facturile fiscale originale (tax invoices). Facturile de peste AUD 1,000 trebuie să conțină numele dumneavoastră",
            "Aveți bunurile asupra dumneavoastră la plecare – nu pot fi trimise prin poștă sau prin transport de marfă",
          ],
        },
        { h2: "Cererea la aeroport" },
        {
          p: `În ziua plecării, prezentați la ghișeul TRS pașaportul, cartea de îmbarcare, bunurile și facturile originale, cu cel puțin ${F.trsCutoffMinutes} de minute înainte de ora programată a plecării. ABF recomandă să fiți acolo cu ${F.trsArriveMinutes} de minute înainte de plecare, deoarece la orele de vârf coada poate fi lungă.`,
        },
        {
          ul: [
            "Nu puteți depune cererea online, înainte de ziua plecării sau pe un aeroport intern",
            "Nu există rambursări în numerar – suma este virată pe un card de credit (Amex, Diners, JCB, Mastercard, UnionPay sau Visa) sau într-un cont bancar australian, de regulă în 60 de zile",
            "Aplicația oficială TRS stochează datele și facturile dumneavoastră sub forma unui cod QR, ca să treceți mai repede prin coadă; nu înlocuiește prezentarea personală a cererii",
          ],
        },
        { h2: "Pentru ce nu se acordă rambursare" },
        {
          ul: [
            "Servicii – cazare, excursii, taxi, mașină închiriată",
            "Bunuri consumate integral sau parțial în Australia, inclusiv alimente, băuturi, parfum și suplimente alimentare",
            "Alcool, altul decât vinul cu concentrație alcoolică sub 22%, precum și produse din tutun",
            "Carduri cadou și vouchere, precum și bunuri trimise acasă",
          ],
        },
        { source: { label: "Australian Border Force (ABF) — Tourist Refund Scheme", url: "https://www.abf.gov.au/entering-and-leaving-australia/tourist-refund-scheme" } },
        { source: { label: "Australian Border Force (ABF) — Depunerea cererii", url: "https://www.abf.gov.au/entering-and-leaving-australia/tourist-refund-scheme/making-the-claim" } },
      ],
      faq: [
        {
          q: `Pot aduna facturi de la magazine diferite ca să ajung la ${F.trsMinSpend}?`,
          a: `Nu. Suma de ${F.trsMinSpend} trebuie cheltuită la o singură afacere (același ABN), dar poate fi împărțită pe mai multe facturi ale acesteia.`,
        },
        {
          q: "Pot primi rambursarea în numerar?",
          a: "Nu. Rambursarea se virează pe un card de credit sau într-un cont bancar australian.",
        },
        {
          q: "Până când pot depune cererea?",
          a: `Cel târziu cu ${F.trsCutoffMinutes} de minute înainte de ora programată a plecării. ABF recomandă să fiți la ghișeul TRS cu ${F.trsArriveMinutes} de minute înainte de plecare.`,
        },
      ],
    },
    {
      slug: "asistenta-medicala-vizitatori",
      enSlug: "healthcare-for-visitors",
      added: ADDED,
      title: "Costuri medicale în Australia: România nu are acord de sănătate cu Australia",
      description: `România nu are un acord reciproc de asistență medicală cu Australia – tratamentul îl plătiți dumneavoastră. Doar ${F.rhcaCountries} țări au un astfel de acord.`,
      checked: CHECKED,
      practical: true,
      related: ["medicamente-in-bagaj", "numere-de-urgenta", "sosirea-in-australia"],
      blocks: [
        {
          p: "Cel mai important lucru, de la început: România nu are un Reciprocal Health Care Agreement (RHCA, acord reciproc de asistență medicală) cu Australia. Vizitatorii din România plătesc integral costurile de spital, ambulanță și medic – cu excepția cazului în care au o asigurare. De aceea vă recomandăm o asigurare de călătorie care acoperă cheltuielile medicale în străinătate.",
        },
        {
          note: "Department of Home Affairs este clar pe pagina eVisitor: sunteți personal responsabil pentru toate costurile medicale din Australia, iar autoritatea recomandă o asigurare de sănătate.",
        },
        {
          p: "Sistemul public de sănătate al Australiei, Medicare, este destinat rezidenților. Vizitatorii își plătesc singuri tratamentul – cu excepția cazului în care țara lor are un RHCA cu Australia.",
        },
        { h2: `Cele ${F.rhcaCountries} țări cu acord` },
        {
          p: "Belgia, Finlanda, Irlanda, Italia, Malta, Țările de Jos, Noua Zeelandă, Norvegia, Slovenia, Suedia și Regatul Unit.",
        },
        {
          note: "România nu figurează pe această listă. Nici Germania, Franța, Spania, Austria, Elveția, Coreea de Sud, China sau Taiwan, printre altele, nu au un acord. Vizitatorii din aceste țări suportă singuri toate costurile de spital, ambulanță și medic dacă nu au asigurare.",
        },
        { h2: "Ce acoperă acordul (doar pentru țările cu acord)" },
        {
          ul: [
            "Îngrijire necesară din punct de vedere medical în afara spitalului (de exemplu la un medic de familie, GP)",
            "Îngrijire necesară din punct de vedere medical ca pacient public într-un spital public, atât internat, cât și în ambulatoriu",
            "Anumite medicamente cu prescripție prin PBS (Pharmaceutical Benefits Scheme), la tariful general",
          ],
        },
        {
          p: "Pentru vizitatorii din Irlanda (și din Noua Zeelandă) sunt acoperite doar îngrijirea în spitalele publice și medicamentele PBS – nu și consultațiile la medic. Aceștia nu se înregistrează la Medicare și trebuie să ceară la spital sau la farmacie să fie tratați în baza acordului.",
        },
        { h2: "Ce nu acoperă" },
        {
          ul: [
            "Tratamentul ca pacient privat, într-un spital public sau privat",
            "Călătoria în Australia în scopul de a primi tratament medical",
            "Nimic din ce nu este necesar din punct de vedere medical",
          ],
        },
        { h2: "Cât durează acoperirea" },
        {
          ul: [
            "Italia și Malta: cel mult 6 luni de la sosire sau până la expirarea vizei, dacă aceasta este mai devreme",
            "Regatul Unit și Irlanda: până la expirarea vizei",
            "Țările de Jos, Belgia, Norvegia și Slovenia: până la expirarea asigurării din țara de origine, a EHIC (Cardul european de asigurări sociale de sănătate) sau a vizei – oricare intervine prima",
          ],
        },
        { h2: "Înregistrarea la Medicare" },
        {
          p: "Vizitatorii din țările cu acord (cu excepția Irlandei și a Noii Zeelande) se înregistrează la Medicare și primesc un card Medicare galben. Pentru aceasta au nevoie de pașaport, viză și dovada asigurării din țara de origine – de regulă EHIC (pentru rezidenții Regatului Unit, GHIC) sau cardul național de asigurare de sănătate. Cei care stau puțin în Australia și nu au nevoie de îngrijire nu sunt obligați să se înregistreze. Îngrijirea primită înainte de înregistrare poate fi acoperită și după înregistrare.",
        },
        { source: { label: "Services Australia — Reciprocal Health Care Agreements", url: "https://www.servicesaustralia.gov.au/reciprocal-health-care-agreements" } },
        { source: { label: "Services Australia — Vizită în Australia", url: "https://www.servicesaustralia.gov.au/visiting-australia" } },
        { source: { label: "Department of Home Affairs — eVisitor (subclass 651): asigurare de sănătate", url: F.officialUrl } },
      ],
      faq: [
        {
          q: "Are România un acord de sănătate cu Australia?",
          a: "Nu. România nu are un Reciprocal Health Care Agreement cu Australia. Vizitatorilor din România le recomandăm o asigurare de călătorie care acoperă cheltuielile medicale.",
        },
        {
          q: "Este obligatorie asigurarea de sănătate pentru eVisitor?",
          a: "Department of Home Affairs o recomandă și atrage atenția că sunteți personal responsabil pentru toate costurile medicale din Australia. Condițiile propriei vize le puteți verifica în VEVO sau în scrisoarea de acordare a vizei.",
        },
        {
          q: "Ce țări europene au un acord cu Australia?",
          a: `În total ${F.rhcaCountries} țări: Belgia, Finlanda, Irlanda, Italia, Malta, Țările de Jos, Norvegia, Slovenia, Suedia și Regatul Unit – plus Noua Zeelandă.`,
        },
      ],
    },
    {
      slug: "medicamente-in-bagaj",
      enSlug: "bringing-medicines",
      added: ADDED,
      title: `Medicamente aduse în Australia: regula de ${F.medicineSupplyMonths} luni`,
      description: `Cel mult o rezervă pentru ${F.medicineSupplyMonths} luni, pentru uz personal, în ambalajul original, cu rețetă sau scrisoare medicală – și declarată. Unele medicamente sunt interzise.`,
      checked: CHECKED,
      practical: true,
      related: ["asistenta-medicala-vizitatori", "lichide-bagaj-de-mana", "smartgate-australia"],
      blocks: [
        {
          p: `Australia permite călătorilor să aducă medicamente pentru uz personal fără autorizație – în baza așa-numitei „traveller's exemption” (scutire pentru călători), dacă sunt îndeplinite condițiile acesteia. Scutirea se aplică și unui membru apropiat al familiei care călătorește împreună cu dumneavoastră.`,
        },
        { h2: "Condițiile" },
        {
          ul: [
            `Aduceți cel mult o rezervă pentru ${F.medicineSupplyMonths} luni`,
            "Păstrați, pe cât posibil, medicamentele în ambalajul original, cu eticheta farmaciei",
            "Aveți la dumneavoastră rețeta sau o scrisoare de la medic care menționează denumirea medicamentului și doza",
            "La sosire, declarați toate medicamentele la Australian Border Force",
            "Nu dați și nu vindeți medicamentele altcuiva, iar cantitatea rămasă luați-o cu dumneavoastră la plecare",
          ],
        },
        { h2: "Analgezice puternice, medicamente pentru ADHD și somnifere" },
        {
          p: "Office of Drug Control precizează că medicamentele cu prescripție precum morfina, oxicodona, metadona, metilfenidatul, Adderall și benzodiazepinele intră sub traveller's exemption – cu rețetă sau scrisoare medicală. Pentru orice medicament care conține codeină, indiferent de concentrație, este de asemenea nevoie de rețetă sau scrisoare medicală.",
        },
        { h2: "Medicamente pe care nu le puteți aduce" },
        {
          ul: [
            "Abortive, de exemplu mifepristona (RU486)",
            "Yohimbe (yohimbină)",
            "Aminofenazonă, aminopirină, dipironă (metamizol)",
            "Amigdalină (laetril)",
          ],
        },
        {
          note: "Metamizolul (dipirona) se află pe această listă. Verificați trusa de medicamente pentru călătorie din acest punct de vedere înainte de a face bagajul.",
        },
        { h2: "Dacă rămâneți fără medicament" },
        {
          p: "Mergeți la un medic australian (GP) pentru a obține o rețetă australiană. Trimiterea medicamentelor de acasă este restricționată: medicamentele cu prescripție necesită o rețetă australiană valabilă, coletul nu poate depăși o rezervă pentru 3 luni, iar substanțele controlate și vape-urile nu pot fi trimise deloc prin poștă.",
        },
        { source: { label: "Therapeutic Goods Administration (TGA) — Intrarea în Australia cu medicamente", url: "https://www.tga.gov.au/resources/consumer-information-and-resources/travelling-medicines-and-medical-devices/entering-australia" } },
        { source: { label: "Office of Drug Control — Călătoria în Australia cu medicamente", url: "https://www.odc.gov.au/travellers/travelling-or-australia-medicines-and-medical-devices" } },
        { source: { label: "TGA — Personal Importation Scheme", url: "https://www.tga.gov.au/products/unapproved-therapeutic-goods/access-pathways/personal-importation-scheme" } },
      ],
      faq: [
        {
          q: "Câte medicamente pot aduce în Australia?",
          a: `Cel mult o rezervă pentru ${F.medicineSupplyMonths} luni, pentru uz personal sau pentru un membru apropiat al familiei care călătorește cu dumneavoastră.`,
        },
        {
          q: "Pot aduce medicamentele mele pentru ADHD?",
          a: "Medicamente precum metilfenidatul și Adderall intră sub traveller's exemption dacă aveți rețetă sau scrisoare medicală și le declarați.",
        },
        {
          q: "Îmi poate trimite familia medicamente în Australia?",
          a: "Doar în condiții stricte. Medicamentele cu prescripție necesită o rețetă australiană valabilă, iar substanțele controlate nu pot fi trimise prin poștă.",
        },
      ],
    },
    {
      slug: "fumat-vape-alcool",
      enSlug: "smoking-vaping-and-alcohol",
      added: ADDED,
      title: "Fumat, vape și alcool în Australia: reguli pe care vizitatorii le ignoră adesea",
      description: `Vape-urile se vând doar în farmacii; călătorii pot aduce ${F.vapeDevices} dispozitive pentru tratament propriu. Alcool de la ${F.legalAge} ani, fumatul interzis în spațiile publice închise.`,
      checked: CHECKED,
      practical: true,
      related: ["condus-in-australia", "medicamente-in-bagaj", "smartgate-australia"],
      blocks: [
        {
          p: `Australia reglementează vape-urile (țigările electronice) ca produse terapeutice, nu ca bunuri de consum. Acest lucru surprinde mulți vizitatori – mai ales pe cei care acasă cumpără vape-uri din supermarket sau de la chioșc.`,
        },
        { h2: "Vape" },
        {
          ul: [
            "Vape-urile se vând doar în farmaciile participante. Magazinele de tutun, magazinele de vape și chioșcurile nu pot vinde vape-uri, nici cu nicotină, nici fără",
            `Adulții de cel puțin ${F.legalAge} ani pot cumpăra, după caz, vape-uri cu cel mult 20 mg/mL nicotină și fără rețetă, în farmacie, acolo unde legislația statului permite – cu act de identitate, limitat la o rezervă pentru o lună și doar cu aromă de mentă, mentol sau tutun`,
            "Nu puteți comanda vape-uri pentru uz personal de pe site-uri din străinătate, nici cu rețetă",
            "Unele state interzic deținerea de vape-uri cu nicotină fără rețetă",
          ],
        },
        { h2: "Aducerea vape-urilor" },
        {
          p: `Călătorii care sosesc cu avionul sau cu vaporul pot aduce cel mult ${F.vapeDevices} vape-uri, ${F.vapeAccessories} accesorii (cartușe, capsule sau poduri) și ${F.vapeLiquid} de lichid. Potrivit TGA, acestea trebuie să servească tratamentului propriu al călătorului sau al unei persoane aflate în grija sa, care călătorește cu același zbor sau vapor. Agenții Border Force pot confisca bunurile pe care le consideră import neautorizat.`,
        },
        { h2: "Fumatul" },
        {
          p: `Vânzarea produselor din tutun către persoane sub ${F.legalAge} ani este interzisă. În spațiile publice închise, fumatul este interzis în toate statele și teritoriile – printre altele în mijloacele de transport public, birouri, centre comerciale, cinematografe și aeroporturi. Regulile pentru spațiile exterioare, cum ar fi terasele localurilor, plajele și locurile de joacă, diferă de la stat la stat. Cantitatea de produse din tutun care poate fi adusă fără taxe vamale este de asemenea limitată.`,
        },
        { h2: "Alcoolul" },
        {
          ul: [
            `Alcoolul poate fi cumpărat sau consumat în localuri autorizate de la ${F.legalAge} ani`,
            "Unde se poate consuma alcool în aer liber stabilesc statele și autoritățile locale – multe spații publice sunt zone fără alcool",
            `Limita de alcoolemie pentru șoferi este ${BAC} (adică 0,5 la mie) – iar pentru începătorii cu permis de învățare sau provizoriu este zero`,
          ],
        },
        { source: { label: "TGA — Vape: informații pentru persoane fizice", url: "https://www.tga.gov.au/products/unapproved-therapeutic-goods/therapeutic-vaping-goods/vaping-hub/vapes-information-individuals-and-patients" } },
        { source: { label: "Department of Health — Legislația privind fumatul și produsele din tutun în Australia", url: "https://www.health.gov.au/topics/smoking-vaping-and-tobacco/about-smoking/laws-in-australia" } },
        { source: { label: "Department of Health — Legislația privind alcoolul în Australia", url: "https://www.health.gov.au/topics/alcohol/about-alcohol/alcohol-laws-in-australia" } },
      ],
      faq: [
        {
          q: "Pot cumpăra un vape de la un chioșc în Australia?",
          a: "Nu. Vape-urile pot fi vândute doar de farmaciile participante. Celorlalți comercianți le este interzisă vânzarea oricărui tip de vape.",
        },
        {
          q: "Câte vape-uri pot aduce în Australia?",
          a: `Cel mult ${F.vapeDevices} vape-uri, ${F.vapeAccessories} accesorii și ${F.vapeLiquid} de lichid – pentru tratament propriu sau pentru o persoană aflată în grija dumneavoastră care călătorește cu dumneavoastră.`,
        },
        {
          q: "De la ce vârstă se poate consuma alcool în Australia?",
          a: `De la ${F.legalAge} ani. Pentru a cumpăra alcool sau a-l consuma într-un local autorizat trebuie să aveți cel puțin ${F.legalAge} ani.`,
        },
      ],
    },
    {
      slug: "numere-de-urgenta",
      enSlug: "emergency-and-safety",
      added: ADDED,
      title: `Numere de urgență în Australia: ${F.emergency}, ${F.emergencyMobile} – și de ce 911 nu funcționează`,
      description: `${F.emergency}: poliție, pompieri, ambulanță; ${F.emergencyMobile} doar de pe mobil. 911 nu este redirecționat. Probleme de poliție care nu sunt urgente: ${F.policeAssistance}. Interpret la cerere.`,
      checked: CHECKED,
      practical: true,
      related: ["asistenta-medicala-vizitatori", "telefon-si-cartela-sim", "condus-in-australia"],
      blocks: [
        {
          p: `Triple Zero (${F.emergency}) este numărul de urgență al Australiei pentru poliție, pompieri și ambulanță, în situații care pun viața în pericol sau sunt urgente. Apelul este gratuit – de pe telefon fix, mobil, telefon public sau telefon prin satelit.`,
        },
        { h2: "Numerele" },
        {
          ul: [
            `${F.emergency} — poliție, pompieri, ambulanță`,
            `${F.emergencyMobile} — funcționează doar de pe telefonul mobil și vă conectează la același serviciu ${F.emergency}. Nu are prioritate față de ${F.emergency}`,
            `${F.policeAssistance} — Police Assistance Line, pentru probleme de poliție care nu sunt urgente`,
            `${F.ses} — State Emergency Service, ajutor la inundații, furtuni și tsunami, când viața nu este în pericol`,
            `Nu sunați la 911 – apelurile către 911 nu sunt redirecționate către ${F.emergency}`,
          ],
        },
        { h2: "Dacă nu vorbiți engleza" },
        {
          p: `Sunați la ${F.emergency}, spuneți „police”, „fire” sau „ambulance” și rămâneți pe linie. Vi se va asigura un interpret.`,
        },
        { h2: "Telefon mobil și acoperire de rețea" },
        {
          ul: [
            `Dacă rețeaua dumneavoastră nu are semnal, telefonul folosește automat o altă rețea disponibilă pentru a apela ${F.emergency} – chiar și fără cartelă SIM`,
            `Dacă nicio rețea nu are semnal, nu puteți apela ${F.emergency} de pe mobil. În cea mai mare parte a Outback-ului australian nu există acoperire`,
            `${F.emergency} nu poate fi contactat prin SMS`,
            "Dacă apelul nu se conectează în aproximativ 5 secunde, închideți și încercați din nou",
          ],
        },
        {
          note: `Rețelele 3G ale Australiei au fost închise. Telefoanele 3G și unele telefoane 4G mai vechi – mai ales cele cumpărate în străinătate – s-ar putea să nu poată apela ${F.emergency}. Autoritatea de reglementare nu recomandă să testați acest lucru sunând la ${F.emergency}; întrebați mai degrabă operatorul de telefonie mobilă.`,
        },
        { source: { label: "Department of Infrastructure — Triple Zero (000)", url: "https://www.infrastructure.gov.au/media-communications/phone/triple-zero" } },
        { source: { label: "ACMA — Închiderea rețelei 3G", url: "https://www.acma.gov.au/3g-network-switch" } },
      ],
      faq: [
        {
          q: "Funcționează 911 în Australia?",
          a: `Nu. Apelurile către 911 nu sunt redirecționate. Sunați la ${F.emergency} sau, de pe mobil, la ${F.emergencyMobile}.`,
        },
        {
          q: `Pot suna la ${F.emergency} fără cartelă SIM australiană?`,
          a: `Da, atâta timp cât există semnal în oricare rețea mobilă. Pentru apelul la ${F.emergency}, telefonul se conectează la orice rețea disponibilă, chiar și fără SIM activ.`,
        },
        {
          q: `Pot trimite SMS la ${F.emergency}?`,
          a: `Nu. ${F.emergency} nu poate fi contactat prin SMS.`,
        },
      ],
    },
    {
      slug: "telefon-si-cartela-sim",
      enSlug: "phones-and-sim-cards",
      added: ADDED,
      title: "Telefon și cartelă SIM în Australia: verificarea identității și închiderea 3G",
      description:
        "Cartelă SIM preplătită australiană doar cu verificarea identității – pașaportul pe numele dumneavoastră este acceptat. Verificați dinainte dacă telefonul acceptă 4G/5G.",
      checked: CHECKED,
      practical: true,
      related: ["numere-de-urgenta", "prize-si-tensiune", "bani-si-bacsis-australia"],
      blocks: [
        {
          p: "Puteți folosi abonamentul de acasă în roaming sau puteți cumpăra o cartelă SIM preplătită australiană. În cazul cartelei locale, Australia diferă de multe alte țări în două privințe: verificarea identității și dispariția 3G.",
        },
        { h2: "Verificarea identității" },
        {
          p: "Potrivit legii, la activarea unui serviciu preplătit operatorii trebuie să înregistreze numele, data nașterii și adresa dumneavoastră și să vă verifice identitatea. Pașaportul emis pe numele dumneavoastră se numără printre documentele acceptate – nu trebuie să fie un pașaport australian. Documentul nu trebuie să fie expirat.",
        },
        {
          p: "Operatorii pot verifica identitatea și în alte moduri, de exemplu prin confruntare cu documente oficiale, printr-un cont de client existent, printr-o plată cu cardul sau printr-un serviciu acreditat de identitate digitală. Modul în care o face un anumit operator – în magazin sau online – îl stabilește operatorul.",
        },
        { h2: "Verificați mai întâi telefonul" },
        {
          p: `Rețelele 3G ale Australiei au fost închise. Telefoanele doar 3G nu funcționează deloc, iar unele telefoane 4G care se bazează pe 3G pentru apeluri nu pot nici să telefoneze, nici să apeleze numărul de urgență. Cele mai afectate sunt telefoanele 4G mai vechi și dispozitivele cumpărate în străinătate. Operatorii nu pot activa un telefon despre care constată că nu poate apela Triple Zero (${F.emergency}).`,
        },
        {
          ul: [
            "Înainte de a plăti, cereți operatorului confirmarea că dispozitivul dumneavoastră funcționează în rețeaua sa 4G/5G și acceptă apeluri VoLTE",
            `Nu testați apelul de urgență sunând la ${F.emergency}`,
          ],
        },
        {
          note: "Regulile de verificare a identității pentru serviciile preplătite sunt revizuite în 2026 de autoritatea de reglementare (ACMA). Principiile de bază – verificarea identității, cu acceptarea pașaportului – se aplică de ani de zile.",
        },
        { source: { label: "ACMA — Verificarea identității pentru telefoanele preplătite", url: "https://www.acma.gov.au/id-checks-prepaid-mobiles" } },
        { source: { label: "Federal Register of Legislation — Identity Checks for Prepaid Mobile Carriage Services Determination 2017", url: "https://www.legislation.gov.au/F2017L00399/latest/text" } },
        { source: { label: "ACMA — Pentru ca telefoanele mobile să poată apela 000 după închiderea 3G", url: "https://www.acma.gov.au/ensuring-mobiles-can-reach-000-after-3g-shutdown" } },
      ],
      faq: [
        {
          q: "Pot cumpăra o cartelă SIM australiană cu pașaport românesc?",
          a: "Da. Pașaportul emis pe numele dumneavoastră este un document de identitate acceptat pentru activarea unui serviciu preplătit. Nu trebuie să fie expirat.",
        },
        {
          q: "Va funcționa telefonul meu de acasă în Australia?",
          a: `Majoritatea telefoanelor mai noi, da, dar rețelele 3G au fost închise. Telefoanele 4G mai vechi și unele dispozitive cumpărate în străinătate s-ar putea să nu poată telefona sau apela ${F.emergency} – cereți operatorului să vă verifice dispozitivul.`,
        },
      ],
    },
    {
      slug: "prize-si-tensiune",
      enSlug: "power-plugs",
      added: ADDED,
      title: `Prize în Australia: ștecăr de tip I și ${F.voltage} ${F.frequency}`,
      description: `În Australia se folosesc ștecăre cu doi pini plați așezați în V întors (tip I) și rețea de ${F.voltage}, ${F.frequency}. Verificați eticheta încărcătorului.`,
      checked: CHECKED,
      practical: true,
      related: ["telefon-si-cartela-sim", "bani-si-bacsis-australia", "sosirea-in-australia"],
      blocks: [
        {
          p: `În prizele australiene intră ștecăre cu doi pini metalici plați, așezați în formă de V întors, uneori cu un al treilea pin la mijloc. Tourism Australia îl numește „Type 1”; internațional este cunoscut în general drept tipul I. Ștecărele europene cu pini rotunzi nu intră fără adaptor.`,
        },
        { h2: "Tensiunea" },
        {
          p: `Tensiunea rețelei este ${F.voltage}, ${F.frequency} (Tourism Australia menționează și intervalul 220–240 V). Majoritatea încărcătoarelor de telefon și laptop sunt făcute pentru 100–240 V și funcționează cu un simplu adaptor de priză. Verificați eticheta: dacă nu acoperă 230 V, aveți nevoie nu doar de adaptor, ci și de un convertor de tensiune.`,
        },
        { h2: "Ce să puneți în bagaj" },
        {
          ul: [
            "Un adaptor de călătorie de tip I sau un adaptor universal",
            "Un convertor de tensiune doar pentru aparatele care nu sunt făcute pentru 230 V",
          ],
        },
        { source: { label: "Tourism Australia — Sfaturi utile pentru călătoria în Australia", url: "https://www.australia.com/en-us/facts-and-planning/about-australia/useful-tips.html" } },
        { source: { label: "Tourism Australia — Lista completă de bagaj pentru Australia", url: "https://www.australia.com/en/facts-and-planning/planning-tools/ultimate-australia-packing-list.html" } },
      ],
      faq: [
        {
          q: "Am nevoie de adaptor în Australia?",
          a: "Da, dacă ștecărele dumneavoastră nu sunt de tipul australian, cu doi pini plați așezați în V întors. Ștecărele europene cu pini rotunzi au nevoie de adaptor.",
        },
        {
          q: "Am nevoie de convertor de tensiune?",
          a: `Doar pentru aparatele care nu sunt făcute pentru ${F.voltage}. Încărcătoarele marcate 100–240 V funcționează cu un simplu adaptor.`,
        },
      ],
    },
    {
      slug: "sarbatori-legale-australia",
      enSlug: "public-holidays",
      added: ADDED,
      title: "Sărbători legale în Australia 2026–2027: date pe state",
      description:
        "Fiecare stat își stabilește propriile sărbători legale. Ce date sunt valabile peste tot, care diferă și ce înseamnă asta pentru călătoria dumneavoastră.",
      checked: CHECKED,
      practical: true,
      related: ["bani-si-bacsis-australia", "condus-in-australia", "sosirea-in-australia"],
      blocks: [
        {
          p: `Nu există o listă națională unică. Fiecare stat și teritoriu își stabilește propriile sărbători legale și decide dacă se acordă o zi liberă în compensare atunci când o sărbătoare cade în weekend. Datele de mai jos provin de la Fair Work Ombudsman, autoritatea federală în domeniul muncii.`,
        },
        { h2: "Sărbătorile rămase în 2026" },
        {
          ul: [
            "Vineri, 25 decembrie — Christmas Day (Crăciunul, peste tot)",
            "Sâmbătă, 26 decembrie — Boxing Day (a doua zi de Crăciun; în South Australia: Proclamation Day holiday)",
            "Luni, 28 decembrie — zi liberă în compensare pentru Boxing Day în majoritatea statelor și teritoriilor; în Tasmania, Boxing Day în sine cade în această zi de luni",
          ],
        },
        { h2: "2027: date valabile peste tot" },
        {
          ul: [
            "Vineri, 1 ianuarie — New Year's Day (Anul Nou)",
            "Marți, 26 ianuarie — Australia Day",
            "Vineri, 26 martie — Good Friday (Vinerea Mare)",
            "Luni, 29 martie — Easter Monday (a doua zi de Paște)",
            "Sâmbătă, 25 decembrie — Christmas Day, cu zi liberă în compensare luni, 27 decembrie",
          ],
        },
        { h2: "2027: unde diferă statele" },
        {
          ul: [
            "Sâmbăta Mare (27 martie) și Duminica Paștelui (28 martie) nu figurează pe listă în Tasmania; Western Australia nu enumeră Sâmbăta Mare",
            "Anzac Day cade duminică, 25 aprilie. NSW și WA declară și luni, 26 aprilie, zi liberă; ACT, NT și Queensland îl țin luni, 26 aprilie; SA, Tasmania și Victoria rămân la duminică",
            "King's Birthday este în majoritatea statelor luni, 14 iunie – în Western Australia însă luni, 27 septembrie, iar în Queensland luni, 4 octombrie",
            "Labour Day este, în funcție de stat, în martie (WA, Victoria, Tasmania), în mai (Queensland, NT) sau în octombrie (NSW, ACT, SA)",
            "Boxing Day cade duminică, 26 decembrie, în majoritatea locurilor cu zi liberă în compensare marți, 28 decembrie; în Tasmania, Boxing Day cade marți, 28 decembrie",
          ],
        },
        {
          note: "Datele pentru 2027 se bazează pe publicarea preliminară a Fair Work Ombudsman. Data zilei de vineri dinaintea AFL Grand Final din Victoria nu este încă cunoscută. Unele sărbători regionale sau valabile doar într-un oraș (de exemplu Show Days) nu sunt incluse aici.",
        },
        { h2: "Ce înseamnă pentru vizitatori" },
        {
          p: "Băncile și instituțiile publice sunt închise. În orașe, multe magazine, cafenele și restaurante sunt deschise, uneori cu un supliment de sărbătoare pe notă. Transportul public circulă de regulă după un program redus. Weekendurile prelungite și vacanța de vară de la Crăciun până în ianuarie sunt principala perioadă de călătorie a localnicilor – rezervați din timp cazarea și mașina închiriată.",
        },
        { source: { label: "Fair Work Ombudsman — Sărbători legale 2026", url: "https://www.fairwork.gov.au/employment-conditions/public-holidays/2026-public-holidays" } },
        { source: { label: "Fair Work Ombudsman — Sărbători legale 2027", url: "https://www.fairwork.gov.au/employment-conditions/public-holidays/2027-public-holidays" } },
      ],
      faq: [
        {
          q: "Este King's Birthday în aceeași zi în toată Australia?",
          a: "Nu. Majoritatea statelor îl sărbătoresc în a doua zi de luni din iunie, Western Australia însă la sfârșitul lui septembrie, iar Queensland la începutul lui octombrie.",
        },
        {
          q: "Este Boxing Day sărbătoare legală peste tot?",
          a: "Da, dar în South Australia se numește Proclamation Day holiday, iar dacă cade în weekend, ziua liberă în compensare diferă de la stat la stat.",
        },
      ],
    },
    {
      slug: "condus-in-australia",
      enSlug: "driving-in-australia",
      added: ADDED,
      title: "Condusul în Australia cu permis străin: reguli pe state",
      description: `Fiecare stat are propriile reguli: în NSW puteți conduce cu permis străin cel mult ${F.driveNswMonths} luni, în NT ${F.driveNtMonths} luni. Dacă permisul nu este în engleză: traducere sau IDP.`,
      checked: CHECKED,
      practical: true,
      related: ["sarbatori-legale-australia", "numere-de-urgenta", "fumat-vape-alcool"],
      blocks: [
        {
          p: `În Australia se circulă pe partea stângă. În sensul giratoriu se circulă în sensul acelor de ceasornic și se acordă prioritate vehiculelor care vin din dreapta. Limitele de viteză sunt în km/h: 50 km/h în localități, dacă indicatoarele nu arată altceva, de regulă 100 km/h pe celelalte drumuri și până la 110 km/h pe unele autostrăzi.`,
        },
        { h2: "Permisele de conducere țin de state" },
        {
          p: "Nu există o regulă națională unică pentru vizitatori. Fiecare stat și teritoriu decide cât timp pot vizitatorii conduce cu permis străin și ce trebuie să aibă asupra lor. Verificați regulile din fiecare stat în care veți conduce – un circuit poate trece prin mai multe state.",
        },
        {
          ul: [
            `New South Wales: turiștii și vizitatorii temporari pot conduce cu permis străin valabil cel mult ${F.driveNswMonths} luni`,
            `Victoria: permis dacă locuiți și conduceți în Victoria de mai puțin de ${F.driveNswMonths} luni, socotit de la prima sosire`,
            `Northern Territory: cel mult ${F.driveNtMonths} luni pentru vizitatori și noii rezidenți`,
            "Queensland, Western Australia, South Australia, Tasmania și ACT: vizitatorii pot conduce cu permis străin valabil; paginile oficiale nu indică un termen fix pentru vizitatori",
          ],
        },
        {
          note: "Termenele de trei luni care apar pentru Queensland, NSW, WA și ACT se referă la cetățenii australieni și la titularii de vize permanente sau de stabilire, nu la turiști.",
        },
        { h2: "Dacă permisul dumneavoastră nu este în engleză" },
        {
          p: "Aveți asupra dumneavoastră o traducere în engleză a permisului sau un permis internațional de conducere (IDP, International Driving Permit), împreună cu permisul în sine. Detaliile diferă: Northern Territory recomandă să obțineți un IDP înainte de călătorie sau o traducere oficială de la un traducător autorizat de NT; Queensland cere să aveți la dumneavoastră o traducere recunoscută în engleză. IDP nu înlocuiește niciodată permisul național – aveți-le pe amândouă la dumneavoastră.",
        },
        { h2: "Înainte de a porni la drum" },
        {
          ul: [
            "Când conduceți, aveți întotdeauna permisul asupra dumneavoastră",
            "Permisul trebuie să fie valabil și să acopere categoria de vehicul pe care o conduceți",
            `Limita de alcoolemie este ${BAC} (adică 0,5 la mie)`,
            "Distanțele dintre localități sunt mari – planificați alimentările cu combustibil și pauzele",
          ],
        },
        { source: { label: "Transport for NSW — Vizită din străinătate", url: "https://www.nsw.gov.au/driving-boating-and-transport/driving-nsw/driver-and-rider-licences/visiting-or-moving-to-nsw/visiting-from-overseas-or-interstate" } },
        { source: { label: "VicRoads — Condusul cu permis străin", url: "https://www.vicroads.vic.gov.au/licences/convert-your-licence/driving-with-your-overseas-licence" } },
        { source: { label: "Queensland Government — Condusul în Queensland cu permis străin", url: "https://www.qld.gov.au/transport/licensing/driver-licensing/overseas/driving" } },
        { source: { label: "NT Government — Reguli privind permisul pentru vizitatori", url: "https://nt.gov.au/driving/licence/new-nt-residents-and-visitors/driver-licence-rules-for-new-nt-residents-and-visiting-drivers" } },
        { source: { label: "Tourism Australia — Condusul în Australia", url: "https://www.australia.com/en/facts-and-planning/getting-around/driving-in-australia.html" } },
      ],
      faq: [
        {
          q: "Am nevoie de permis internațional de conducere în Australia?",
          a: "Dacă permisul dumneavoastră este în engleză, de regulă nu. Altfel, aveți la dumneavoastră o traducere în engleză sau un IDP, împreună cu permisul. Regula exactă depinde de stat.",
        },
        {
          q: "Cât timp pot conduce cu permisul românesc?",
          a: `Depinde de stat: în NSW cel mult ${F.driveNswMonths} luni, în Victoria pe durata unei șederi mai scurte de ${F.driveNswMonths} luni, în NT cel mult ${F.driveNtMonths} luni. Celelalte state nu indică un termen fix pentru vizitatori.`,
        },
      ],
    },
    /* ── 2026-11-15 追加分（英語: major-airports / public-transport）。確認日 15 noiembrie 2026 ── */
    {
      slug: "aeroporturi-australia",
      enSlug: "major-airports",
      added: ADDED,
      title: "Sosirea pe aeroporturile din Sydney, Melbourne și Brisbane: ce spun operatorii",
      description:
        "De la terminalul internațional în oraș: Sydney, Melbourne, Brisbane și Western Sydney International – pe baza informațiilor aeroporturilor și ale autorităților de transport.",
      checked: CHECKED_NOV,
      practical: true,
      related: ["transport-public", "smartgate-australia", "intrebari-la-frontiera", "sosirea-in-australia"],
      blocks: [
        {
          p: `Pe orice aeroport ați ateriza, la frontieră urmează aceiași pași: controlul pașapoartelor (SmartGate sau un agent), apoi bagajele și, în final, controlul de biosecuritate și cel vamal. ABF descrie porțile SmartGate ca porți care „use facial recognition technology and your passport to check your identity and process you through Passport Control” – adică vă verifică identitatea prin recunoaștere facială și pe baza pașaportului și vă trec prin controlul pașapoartelor. Ce diferă este drumul spre oraș. Această pagină redă doar ce publică operatorii aeroporturilor și autoritățile de transport ale statelor.`,
        },
        { h2: "Sydney (SYD)" },
        {
          ul: [
            "Potrivit Sydney Airport, aeroportul se află la 8 km de centrul orașului (CBD) și este accesibil cu trenul, autobuzul, taxiul și serviciile de ride-sharing. Zborurile internaționale folosesc terminalul T1 International.",
            "Stațiile de tren se află sub terminale. Trenurile liniei T8 Airport & South circulă zilnic între ora 5 și miezul nopții.",
            "La stațiile aeroportului se percepe, pe lângă prețul călătoriei, o taxă de acces în stație (station access fee) – stațiile sunt deținute de o companie privată. Aceasta nu intră în plafoanele Opal zilnice, săptămânale sau de vineri/weekend.",
            `Între stația aeroportului intern și cea a aeroportului internațional, taxa de acces este de ${F.sydneyStationFeeDomIntl}, plus prețul călătoriei. Pentru transferul între terminalul intern și cel internațional, Transport for NSW recomandă trenul T8 sau autobuzul 420.`,
            `Dacă cumpărați sau reîncărcați un card Opal într-o stație de aeroport, suma minimă este ${F.opalAirportMinTopUp}. Reducerea Opal pentru transfer în 60 de minute nu se aplică la stațiile Sydney Airport.`,
            "Călătoriile pentru adulți pot fi plătite, fără înregistrare prealabilă, și cu un card de credit sau de debit contactless.",
          ],
        },
        { source: { label: "Sydney Airport", url: "https://www.sydneyairport.com.au/" } },
        { source: { label: "Transport for NSW — Getting to and from Sydney Airport", url: "https://transportnsw.info/travel-info/airport-travel/getting-to-from-sydney-airport" } },
        { h2: "Western Sydney International (WSI)" },
        {
          p: `Transport for NSW indică drept dată de deschidere a aeroportului duminică, 25 octombrie 2026. Potrivit autorității, în prezent nu există o legătură feroviară directă cu WSI. Autobuzul gratuit WSI Link circulă la fiecare ${F.wsiLinkEveryMinutes} minute între stația de tren St Marys și aeroport, de duminică până joi între 4:30 și miezul nopții, iar vineri și sâmbătă între 4:30 și ora 1. Linia Sydney Metro spre aeroport este încă în construcție, iar la WSI nu există tarife fixe de taxi.`,
        },
        {
          p: "Australian Border Force oferă un formular web pentru Australia Travel Declaration, care, potrivit ABF, este „only available for flights arriving at Western Sydney International Airport” – adică disponibil doar pentru zborurile care sosesc pe Western Sydney International Airport. Cei care sosesc pe alt aeroport australian nu trebuie să îl completeze.",
        },
        {
          note: "Funcționarea actuală a WSI nu a putut fi confirmată pe site-ul aeroportului însuși. Înainte de călătorie, interesați-vă la compania aeriană și la aeroport.",
        },
        { source: { label: "Transport for NSW — Getting to and from Western Sydney International Airport", url: "https://transportnsw.info/travel-info/airport-travel/getting-to-from-western-sydney-international-airport-wsi" } },
        { source: { label: "Australian Border Force — Australia Travel Declaration", url: "https://www.abf.gov.au/entering-and-leaving-australia/australia-travel-declaration" } },
        { h2: "Melbourne (MEL)" },
        {
          ul: [
            "Potrivit Melbourne Airport, aeroportul este legat de centrul orașului și de împrejurimi prin linii locale de autobuz regulate, SkyBus, precum și prin autocare regionale și charter.",
            "Potrivit aeroportului, centrul orașului este la aproximativ 30 de minute cu taxiul. Nu acceptați oferte de taxi în afara stațiilor de taxi desemnate de la terminalele 1, 2 și 4.",
          ],
        },
        { source: { label: "Melbourne Airport — Getting to and from the airport", url: "https://www.melbourneairport.com.au/getting-to-from-the-airport" } },
        { h2: "Brisbane (BNE)" },
        {
          ul: [
            "După aterizare mergeți la controlul de imigrare și pașapoarte, fie la SmartGate, fie la un agent.",
            "Fiecare pasager primește un bilet Passport Control, pe care trebuie să îl prezinte agenților de la controlul de biosecuritate și vamal înainte de a părăsi terminalul.",
            "Brisbane Airport amintește că anumite obiecte trebuie declarate pe Incoming Passenger Card, iar nedeclararea lor poate atrage o amendă.",
            "Pentru Airtrain urcați cu liftul la nivelul 3, ieșiți din terminal și traversați podul până la stație. Trenurile circulă la fiecare 15 minute la orele de vârf și la fiecare 30 de minute în rest.",
            "Taxiurile pleacă zi și noapte de la stația de taxi de la nivelul 2, de pe drumul sosirilor.",
          ],
        },
        { source: { label: "Brisbane Airport — International arrivals", url: "https://www.bne.com.au/passenger/passenger-information/international-arrivals" } },
        { source: { label: "Australian Border Force — SmartGates on arrival", url: "https://www.abf.gov.au/entering-and-leaving-australia/smartgates/arrivals" } },
        {
          note: "Aeroporturile din Perth, Adelaide, Cairns, Gold Coast, Darwin, Hobart și Canberra nu sunt tratate aici, deoarece paginile lor oficiale nu au putut fi verificate. Informați-vă pe site-ul operatorului aeroportului respectiv.",
        },
      ],
    },
    {
      slug: "transport-public",
      enSlug: "public-transport",
      added: ADDED,
      title: "Transportul public în Sydney, South East Queensland și Perth: Opal, go card, SmartRider",
      description:
        "Fiecare oraș australian are propriul sistem de tarife. Iată cum plătesc vizitatorii în Sydney (Opal), South East Queensland (go card) și Perth (SmartRider).",
      checked: CHECKED_NOV,
      practical: true,
      related: ["aeroporturi-australia", "condus-in-australia", "bani-si-bacsis-australia", "sosirea-in-australia"],
      blocks: [
        {
          p: "În Australia nu există un card național de transport public. Fiecare stat are propriul sistem, cu propriile reguli, iar cardul dintr-un oraș nu funcționează în altul. Această pagină tratează cele trei sisteme ale căror pagini oficiale le-am putut verifica: Sydney și New South Wales, South East Queensland și Perth.",
        },
        { h2: "Sydney și NSW – Opal" },
        {
          ul: [
            "Opal este sistemul de bilete pentru transportul public din Sydney, Blue Mountains, Central Coast, regiunile Hunter și Illawarra.",
            "Trebuie să validați la urcare și la coborâre (tap on, tap off) cu cardul Opal sau – pentru majoritatea tipurilor de tarif – cu un card de credit sau de debit contactless (American Express, Mastercard, Visa). Folosiți același card, respectiv același dispozitiv, pentru întreaga călătorie.",
            "Plata contactless costă la fel ca tariful Opal și oferă aceleași reduceri Opal.",
            "Fără card Opal sau plată contactless aveți nevoie de un Opal Single Trip Ticket, disponibil doar pentru metrou, tren, feribot și tramvai (light rail).",
            "Adulții primesc o reducere de $2 la fiecare schimbare de mijloc de transport în cadrul aceleiași călătorii, iar în afara orelor de vârf tarifele sunt cu 30% mai mici.",
            "Țineți cardurile separat în portofel: Transport for NSW avertizează asupra fenomenului „card clash”, când cititorul detectează cardul greșit.",
          ],
        },
        {
          note: "La stațiile Sydney Airport se plătește, pe lângă tarif, o taxă separată de acces în stație – vezi pagina despre aeroporturi.",
        },
        { source: { label: "Transport for NSW — Opal", url: "https://transportnsw.info/tickets-fares/opal" } },
        { source: { label: "Transport for NSW — Fares", url: "https://transportnsw.info/tickets-fares/fares" } },
        { source: { label: "Transport for NSW — Contactless payments", url: "https://transportnsw.info/tickets-fares/contactless-payments" } },
        { h2: "South East Queensland – go card (Translink)" },
        {
          ul: [
            `Potrivit Translink, tariful este unic, de ${SEQ_FLAT_FARE}, pe toate cursele – indiferent de distanță și de modul de plată.`,
            "go card este valabil în toate autobuzele, trenurile (inclusiv Airtrain), feriboturile și tramvaiele Translink din zona metropolitană Brisbane, Ipswich, Moreton Bay, Redlands, Sunshine Coast și Gold Coast. Pe Airtrain se aplică tarifele Airtrain.",
            "Plata contactless este acceptată în toate trenurile, tramvaiele, feriboturile și autobuzele din South East Queensland.",
            `Dacă uitați să validați la urcare sau la coborâre, vi se poate percepe un tarif implicit de ${F.seqDefaultFare}.`,
            "Apple Pay, Samsung Pay și Google Pay sunt considerate mijloace de plată diferite de cardul fizic din spatele lor – de aceea validați la urcare și la coborâre cu același dispozitiv.",
            "Potrivit propriilor informații, Translink nu trimite niciodată penalități sau amenzi prin SMS.",
          ],
        },
        { source: { label: "Translink — go card", url: "https://translink.com.au/tickets-and-fares/go-card" } },
        { source: { label: "Translink — Contactless payments", url: "https://translink.com.au/tickets-and-fares/contactless-payments" } },
        { h2: "Perth – SmartRider (Transperth)" },
        {
          ul: [
            "SmartRider este cardul cu cip reîncărcabil al Transperth. Se acceptă și cardurile bancare contactless, la tariful normal în numerar; plății contactless nu i se aplică reduceri.",
            "Tariful Go Anywhere acoperă călătoriile în întreaga rețea în decurs de trei ore, iar tarifele SmartRider și contactless sunt plafonate automat la această sumă.",
            "Duminica, posesorii de card SmartRider și cei care plătesc contactless călătoresc gratuit.",
            "În autobuzele Transperth, șoferii nu acceptă numerar.",
            "Transperth operează o linie spre aeroport numită Airport Line.",
          ],
        },
        { source: { label: "Transperth — What is SmartRider", url: "https://www.transperth.wa.gov.au/SmartRider/What-is-SmartRider" } },
        { source: { label: "Transperth — Fares", url: "https://www.transperth.wa.gov.au/Tickets-Fares/Fares" } },
        {
          note: "Nu sunt tratate aici sistemele din Melbourne (myki) și Adelaide (metroCARD), deoarece paginile lor oficiale nu au putut fi consultate, și nici tarifele pe care nu le-am confirmat. Pentru acestea, informați-vă pe site-ul autorității de transport respective.",
        },
      ],
    },
  ],
};
