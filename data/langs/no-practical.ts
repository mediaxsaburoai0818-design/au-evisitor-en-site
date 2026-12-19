import { FACTS as F } from "./_schema";
import type { PracticalPack } from "./_schema";

/**
 * ノルウェー語（ブークモール）– 入国後の実用ページ（data/pages-practical.ts / de-practical.ts の翻訳、2026-12-19）。
 * 読者: ノルウェー旅券の保有者（eVisitor 対象国＝申請可）。文体: du（現代ノルウェー語の標準。De は使わない）。
 * ⚠️ 数値は F 経由のみ。事実は変えず言語だけ変える。
 * ⚠️ ノルウェーは豪州と Reciprocal Health Care Agreement を結んでいる（対象11か国の1つ）→ 健康ページの結論は「協定あり＝Medicare 登録で公的医療」（nl-practical.ts / it-practical.ts と同じ型）。
 *    補償期間は英語原文どおり「国の保険・EHIC・ビザのいずれか早く切れるまで」。原文に無い期間・条件は書かない。協定があっても保険不要とは書かない。
 * ⚠️ ドイツ/オーストリア/スイス固有の記述は削除・中立化済み。IPC 見本・SmartGate 画面の言語一覧にノルウェー語は無い（英語原文どおり、追記しない）。
 */

const CHECKED = "12. oktober 2026";
/** Kontrolldato for sidene lagt til 2026-11-15 (på engelsk: 15 November 2026) */
const CHECKED_NOV = "15. november 2026";
/** Norsk visning av F.seqFlatFare («50 cent») */
const SEQ_FLAT_FARE = "50 cent";
/** Norsk desimalkomma for promillegrensen (fra F.bacLimit) */
const BAC = String(F.bacLimit).replace(".", ",");
const ADDED = "2026-12-19";

export const noPractical: PracticalPack = {
  ui: { faq: "Vanlige spørsmål", source: "Kilde", related: "Flere temaer" },
  articles: [
    {
      slug: "ankomst-til-australia",
      enSlug: "arriving-in-australia",
      added: ADDED,
      title: "Ankomst til Australia: praktisk guide for reisende med eVisitor",
      description:
        "Visumet får deg om bord på flyet. Det som kommer etterpå – SmartGate, kontanter, momsrefusjon, helse, bilkjøring og nødsituasjoner – kontrollert mot offisielle kilder.",
      checked: CHECKED,
      practical: false,
      related: ["smartgate-australia", "penger-og-tips", "helsehjelp-for-besokende"],
      blocks: [
        {
          p: `Ditt eVisitor (eller en ETA, hvis passet ditt ikke står på eVisitor-listen) svarer bare på ett spørsmål: om du kan reise til Australia og bli i opptil ${F.stayMonths} måneder om gangen. Hva som skjer på flyplassen, hva du kan ta med deg, hvordan du betaler, og hva du gjør hvis noe går galt, sier det ingenting om. Det er det disse sidene handler om. Hver side er kontrollert mot den ansvarlige australske myndigheten og lenker til den.`,
        },
        { h2: "Ved grensen" },
        { links: ["flyplasser-australia", "smartgate-australia", "sporsmal-ved-grensen", "biosikkerhet-australia", "tollfrie-kvoter", "ta-med-medisiner", "transitt-gjennom-australia"] },
        { h2: "Penger" },
        { links: ["penger-og-tips", "momsrefusjon-trs"] },
        { h2: "Transport og tilkobling" },
        { links: ["kollektivtransport", "bilkjoring-i-australia", "mobil-og-sim-kort", "stikkontakter-og-strom", "helligdager-australia"] },
        { h2: "Helse og sikkerhet" },
        { links: ["helsehjelp-for-besokende", "nodnumre-australia", "royk-vape-alkohol"] },
        { h2: "Hjemreise" },
        { links: ["vaesker-i-handbagasjen", "evisitor-gyldighet-og-opphold", "utreise-og-gjeninnreise"] },
        {
          note: "Det finnes ikke ett landsdekkende system for kollektivtransport – hver by har sitt eget kort og sine egne takstregler. Siden vår om kollektivtransport dekker Sydney, sørøstlige Queensland og Perth. Skal du til Melbourne, Adelaide eller andre byer, bør du sjekke hos transportmyndigheten i byen du besøker.",
        },
      ],
    },
    {
      slug: "smartgate-australia",
      enSlug: "smartgate-australia",
      added: ADDED,
      title: `SmartGate i Australia: hvem kan bruke det (fra ${F.smartgateMinAge} år), og hva du fortsatt trenger`,
      description: `Ankomst-SmartGates er i en prøveordning fra ABF åpne for reisende fra ${F.smartgateMinAge} år med et hvilket som helst gyldig pass. Innreisekortet på papir må fortsatt fylles ut.`,
      checked: CHECKED,
      practical: true,
      related: ["ankomst-til-australia", "ta-med-medisiner", "vaesker-i-handbagasjen"],
      blocks: [
        {
          p: `SmartGates er de automatiske passkontrollslusene til Australian Border Force (ABF) på de store internasjonale flyplassene i Australia. Ved ankomst leser slusen passet ditt, tar et bilde og sammenligner ansiktet ditt med passet. Går det gjennom, skriver den ut en billett, og du går videre.`,
        },
        { h2: "Hvem kan bruke ankomst-SmartGates" },
        {
          ul: [
            "Du reiser med et gyldig pass",
            `Du er minst ${F.smartgateMinHeight} høy`,
            `Du er minst ${F.smartgateMinAge} år`,
            `Barn under ${F.smartgateAccompanyUnder} år må være i følge med en forelder eller verge`,
          ],
        },
        {
          p: `Inntil nylig måtte man ha et elektronisk pass (med chip-symbolet på forsiden). ABF tester for tiden ankomst-SmartGates med alle pass, så også et pass uten chip kan fungere. ABF publiserer ingen liste over nasjonaliteter: kriteriene ovenfor gjelder passet og den reisende, ikke landet som har utstedt passet.`,
        },
        {
          note: `Ditt eVisitor og SmartGate er to forskjellige ting. Visumet gir deg lov til å gå om bord og reise inn; SmartGate er bare måten passet ditt blir kontrollert på. Å bruke slusen endrer ikke visumvilkårene dine.`,
        },
        { h2: "Incoming Passenger Card gjelder fortsatt" },
        {
          p: `De fleste passasjerer må fylle ut et innreisekort på papir, Incoming Passenger Card (IPC). Det deles ut på flyet eller i terminalen og må fylles ut på engelsk. ABF publiserer oversatte eksempler på kortet – blant annet på tysk, fransk, nederlandsk, italiensk, spansk, koreansk og kinesisk – slik at du forstår spørsmålene, men kortet du leverer, besvarer du på engelsk.`,
        },
        {
          p: `Ved utgangen gir du SmartGate-billetten og Incoming Passenger Card til en tjenesteperson fra Border Force eller biosikkerhetskontrollen. Australia Travel Declaration er et digitalt alternativ: Ifølge ABF (per 15. november 2026) er nettskjemaet bare tilgjengelig for fly som lander på Western Sydney International Airport; lander du på en annen australsk flyplass, skal du ikke fylle det ut. Sjekk ABFs side for flyplassen du ankommer.`,
        },
        { source: { label: "Australian Border Force — Australia Travel Declaration", url: "https://www.abf.gov.au/entering-and-leaving-australia/australia-travel-declaration" } },
        { h2: "Språk på skjermene" },
        {
          p: `Skjermene på ankomst-SmartGates er på engelsk, med ${F.smartgateArrivalLanguages} andre språk å velge mellom, blant annet tysk, nederlandsk, fransk, italiensk, spansk, koreansk og både forenklet og tradisjonell kinesisk. Avreise-SmartGates viser engelsk, japansk, koreansk og mandarin.`,
        },
        { h2: "Ved utreise" },
        {
          p: `Alle reisende med et gyldig maskinlesbart pass kan bruke avreise-SmartGates. Det gjelder likevel ikke hvis du reiser med noen som trenger hjelp til å følge instruksjonene – for eksempel en baby eller et lite barn.`,
        },
        { source: { label: "Australian Border Force (ABF) — Hvem kan bruke ankomst-SmartGates", url: "https://www.abf.gov.au/entering-and-leaving-australia/smartgate/arrivals/who-can-use-smartgates" } },
        { source: { label: "Australian Border Force (ABF) — SmartGates ved utreise", url: "https://www.abf.gov.au/entering-and-leaving-australia/smartgate/departures" } },
        { source: { label: "Australian Border Force (ABF) — Incoming Passenger Card", url: "https://www.abf.gov.au/entering-and-leaving-australia/crossing-the-border/at-the-border/incoming-passenger-card-(ipc)" } },
      ],
      faq: [
        {
          q: "Kan nordmenn bruke SmartGate?",
          a: `ABF publiserer ingen liste over nasjonaliteter. Ankomst-SmartGates er åpne for reisende med gyldig pass som er minst ${F.smartgateMinAge} år og ${F.smartgateMinHeight} høye; ABF tester for tiden slusene med alle pass.`,
        },
        {
          q: "Må jeg fylle ut Incoming Passenger Card også hvis jeg bruker SmartGate?",
          a: "Ja. Du leverer SmartGate-billetten sammen med det utfylte Incoming Passenger Card ved utgangen. Kortet må fylles ut på engelsk.",
        },
        {
          q: "Kan barnet mitt på fem år bruke SmartGate?",
          a: `Nei. Reisende må være minst ${F.smartgateMinAge} år for å bruke ankomst-SmartGates. Familier med yngre barn blir ekspedert av en tjenesteperson.`,
        },
      ],
    },
    {
      slug: "vaesker-i-handbagasjen",
      enSlug: "airport-security-liquids",
      added: ADDED,
      title: `Væsker på fly fra Australia: ${F.lagsContainer}-regelen og grensen for pulver`,
      description: `Internasjonale fly fra Australia: væsker, aerosoler og geléer i beholdere på høyst ${F.lagsContainer} i én gjennomsiktig pose. Også pulver er begrenset.`,
      checked: CHECKED,
      practical: true,
      related: ["momsrefusjon-trs", "ta-med-medisiner", "ankomst-til-australia"],
      blocks: [
        {
          p: `Australia begrenser væsker, aerosoler, geléer og visse pulvertyper i håndbagasjen på internasjonale fly. Grensene gjelder ikke for innsjekket bagasje og de fleste innenlandsfly.`,
        },
        { h2: "Når grensene gjelder" },
        {
          ul: [
            "Når du forlater Australia med et internasjonalt fly",
            "Når du bytter fly i Australia på vei fra ett land til et annet",
            "På innenlandsetappen av en flyvning som går fra en internasjonal terminal i Australia",
            "Før du går om bord på et fly til Australia, ved flyets siste stopp før Australia",
          ],
        },
        { h2: "Væsker, aerosoler og geléer" },
        {
          ul: [
            `Hver beholder kan romme høyst ${F.lagsContainer} (eller 100 g) – en større beholder er ikke tillatt, selv om den bare er delvis fylt`,
            `Alle beholdere må få plass i én gjennomsiktig plastpose som kan lukkes igjen, og der de fire sidene til sammen måler høyst ${F.lagsBagPerimeterCm} cm (for eksempel 20 × 20 cm)`,
            "Én pose per person; du kan ha med poser for personer du har ansvar for, også barn",
            "Aerosoler må ha hette eller sperre",
          ],
        },
        {
          p: `Pålegg og myke matvarer regnes som væsker eller geléer. Den offisielle listen nevner Vegemite, peanøttsmør, honning og yoghurt – suvenirer som reisende ofte blir stoppet med i sikkerhetskontrollen.`,
        },
        { h2: "Pulver" },
        {
          p: `Uorganiske pulvertyper – for eksempel salt, saltskrubb, sand og enkelte typer talkum – må være i beholdere på høyst ${F.powderLimit}, og den samlede mengden per person kan ikke overstige ${F.powderLimit}. Organiske pulvertyper som morsmelkerstatning, kaffe, proteinpulver, mel, krydder og sukker er ikke begrenset. Du kan bli bedt om å vise fram pulver separat i kontrollen.`,
        },
        { h2: "Unntak" },
        {
          ul: [
            "Babyprodukter i rimelige mengder",
            "Reseptbelagte og reseptfrie legemidler som du trenger under flyvningen – du kan bli bedt om dokumentasjon, for eksempel en legeerklæring",
            "Medisinsk utstyr og medisinske hjelpemidler",
          ],
        },
        { h2: "Taxfree" },
        {
          p: `Taxfree-væsker kjøpt på flyplassen må ligge i den forseglede, manipuleringssikre posen de ble pakket i, sammen med kvitteringen.`,
        },
        { source: { label: "Department of Home Affairs (TravelSECURE) — Hva du kan og ikke kan ta med", url: "https://www.homeaffairs.gov.au/about-us/what-we-do/travelsecure/security-screening-at-airports/what-you-can-and-cant-bring" } },
      ],
      faq: [
        {
          q: "Gjelder væskegrensene også på innenlandsfly i Australia?",
          a: "Ikke på de fleste innenlandsfly. De gjelder likevel på innenlandsetappen av en flyvning som går fra en internasjonal terminal.",
        },
        {
          q: "Kan jeg ha et glass Vegemite i håndbagasjen?",
          a: `Bare i en beholder på høyst ${F.lagsContainer} i væskeposen din. Større glass må i den innsjekkede bagasjen.`,
        },
        {
          q: "Er morsmelkerstatning begrenset?",
          a: "Morsmelkerstatning i pulverform er et organisk pulver og er ikke begrenset. Babyprodukter i rimelige mengder er unntatt fra væskegrensene.",
        },
      ],
    },
    {
      slug: "penger-og-tips",
      enSlug: "money-and-tipping",
      added: ADDED,
      title: "Penger i Australia: kontanter, kortgebyrer, GST og tips",
      description: `Prisene inkluderer ${F.gstPercent} % GST, kortgebyrer er forbudt fra 1. oktober 2026, og tips er frivillig. Kontanter fra ${F.cashReportThreshold} må meldes.`,
      checked: CHECKED,
      practical: true,
      related: ["momsrefusjon-trs", "mobil-og-sim-kort", "helligdager-australia"],
      blocks: [
        {
          p: `I Australia betaler man med australske dollar (AUD). Det er noen regler du bør kjenne til før du betaler for noe – og en av dem er endret nylig.`,
        },
        { h2: "Prisen på lappen inkluderer avgift" },
        {
          p: `Goods and Services Tax (GST, tilsvarende merverdiavgift) er ${F.gstPercent} %, og butikker må vise en totalpris inkludert GST. Det du ser, er det du betaler i kassen.`,
        },
        { h2: "Ingen flere kortgebyrer" },
        {
          p: `Fra 1. oktober 2026 kan butikker ikke lenger kreve gebyr for betaling med Visa, Mastercard, American Express eller eftpos – enten det er kredittkort, debetkort eller forhåndsbetalt kort. Før denne datoen la mange kafeer og drosjer et prosenttillegg på ved kortbetaling. Blir du fortsatt avkrevd et kortgebyr, er det verdt å spørre om det.`,
        },
        {
          note: "Helge- og helligdagstillegg er noe annet og er fortsatt tillatt – noen kafeer og restauranter legger litt på prisen på søndager og helligdager. Banken din kan dessuten ta et gebyr for bruk i utlandet; det er en sak mellom deg og banken.",
        },
        { h2: "Tips" },
        {
          p: `Ifølge Tourism Australia er tips frivillig og forventes ikke de fleste steder. På finere restauranter er rundt 10 % for god service vanlig. Gir du ikke tips på en kafé eller i en drosje, fornærmer du ingen.`,
        },
        { h2: `Kontanter fra ${F.cashReportThreshold} må meldes` },
        {
          p: `Det er ingen øvre grense for hvor mye penger du kan ta med inn i eller ut av Australia. Har du derimot kontanter og betalingsmidler som reisesjekker, sjekker eller postanvisninger – i hvilken som helst valuta – til en samlet verdi av ${F.cashReportThreshold} eller mer, må du melde det både ved innreise og utreise.`,
        },
        {
          ul: [
            "Meld det på nett via AUSTRAC-skjemaet før tollkontrollen, og ta vare på bekreftelsen",
            "Kan du ikke bruke nettskjemaet, kan du få et papirskjema hos Border Force eller politiet",
            "Spørsmål 5 på Incoming Passenger Card spør om det samme",
            "Meldingen er gratis. Det er ulovlig å dele kontanter mellom flere reisende for å holde seg under grensen",
          ],
        },
        { source: { label: "AUSTRAC — Penger over internasjonale grenser", url: "https://www.austrac.gov.au/individuals/moving-money-across-international-borders" } },
        { source: { label: "ACCC — Kortgebyrer (card surcharges)", url: "https://www.accc.gov.au/consumers/pricing/card-surcharges" } },
        { source: { label: "Tourism Australia — Viktige fakta om Australia", url: "https://www.australia.com/en/facts-and-planning/about-australia/key-facts-about-australia.html" } },
      ],
      faq: [
        {
          q: `Er det forbudt å ta med ${F.cashReportThreshold} eller mer til Australia?`,
          a: `Nei. Det er ingen øvre grense. Beløp fra ${F.cashReportThreshold} i kontanter og tilsvarende betalingsmidler må bare meldes.`,
        },
        {
          q: "Kan butikker fortsatt ta gebyr for kortbetaling?",
          a: `Ikke for Visa, Mastercard, American Express og eftpos fra 1. oktober 2026. Helge- og helligdagstillegg er noe annet og er fortsatt tillatt.`,
        },
        {
          q: "Bør jeg gi tips i Australia?",
          a: "Det er frivillig. På finere restauranter er rundt 10 % vanlig; andre steder forventes det ikke.",
        },
      ],
    },
    {
      slug: "momsrefusjon-trs",
      enSlug: "tourist-refund-scheme",
      added: ADDED,
      title: `Tourist Refund Scheme (TRS): få GST tilbake ved utreise (fra ${F.trsMinSpend})`,
      description: `Fra ${F.trsMinSpend} hos én forhandler innen ${F.trsDays} dager før avreise, varene med deg, søknad på flyplassen senest ${F.trsCutoffMinutes} minutter før avgang.`,
      checked: CHECKED,
      practical: true,
      related: ["penger-og-tips", "vaesker-i-handbagasjen", "ankomst-til-australia"],
      blocks: [
        {
          p: `Besøkende kan få tilbake GST – og for vin Wine Equalisation Tax (WET) – på varer de kjøper i Australia og tar med seg ut av landet. Tourist Refund Scheme (TRS) administreres av Australian Border Force på flyplassen, på avreisedagen din.`,
        },
        { h2: "Vilkårene" },
        {
          ul: [
            `Du har brukt ${F.trsMinSpend} eller mer (inkludert GST) hos én virksomhet – ett ABN (australsk organisasjonsnummer). Det kan være flere fakturaer fra samme virksomhet`,
            `Du har kjøpt varene innen ${F.trsDays} dager før utreisen`,
            "Du har de originale skattefakturaene (tax invoices). Fakturaer på AUD 1,000 eller mer må være utstedt i ditt navn",
            "Du har varene med deg ved utreise – de kan ikke sendes med post eller frakt",
          ],
        },
        { h2: "Søknad på flyplassen" },
        {
          p: `På avreisedagen viser du pass, boardingkort, varene og de originale fakturaene ved TRS-skranken senest ${F.trsCutoffMinutes} minutter før planlagt avgang. ABF anbefaler å være der ${F.trsArriveMinutes} minutter før avgang, fordi køene kan være lange i travle perioder.`,
        },
        {
          ul: [
            "Du kan ikke søke på nett, før avreisedagen eller på en innenlandsflyplass",
            "Det utbetales ikke kontanter – pengene går til et kredittkort (Amex, Diners, JCB, Mastercard, UnionPay eller Visa) eller en australsk bankkonto, normalt innen 60 dager",
            "Den offisielle TRS-appen lagrer opplysningene og fakturaene dine som en QR-kode, slik at det går raskere i køen; den erstatter ikke søknaden ved skranken",
          ],
        },
        { h2: "Hva som ikke refunderes" },
        {
          ul: [
            "Tjenester – overnatting, turer, drosje, leiebil",
            "Varer som helt eller delvis er forbrukt i Australia, blant annet mat, drikke, parfyme og kosttilskudd",
            "Alkohol bortsett fra vin under 22 % alkohol, samt tobakk",
            "Gavekort og verdikuponger, og varer du får sendt hjem",
          ],
        },
        { source: { label: "Australian Border Force (ABF) — Tourist Refund Scheme", url: "https://www.abf.gov.au/entering-and-leaving-australia/tourist-refund-scheme" } },
        { source: { label: "Australian Border Force (ABF) — Slik søker du", url: "https://www.abf.gov.au/entering-and-leaving-australia/tourist-refund-scheme/making-the-claim" } },
      ],
      faq: [
        {
          q: `Kan jeg legge sammen kvitteringer fra ulike butikker for å nå ${F.trsMinSpend}?`,
          a: `Nei. ${F.trsMinSpend} må være brukt hos én virksomhet (samme ABN), men kan gjerne være fordelt på flere fakturaer fra den virksomheten.`,
        },
        {
          q: "Kan jeg få refusjonen utbetalt i kontanter?",
          a: "Nei. Refusjoner går til et kredittkort eller en australsk bankkonto.",
        },
        {
          q: "Hva er siste frist for å søke?",
          a: `Senest ${F.trsCutoffMinutes} minutter før planlagt avgang. ABF anbefaler å være ved TRS-skranken ${F.trsArriveMinutes} minutter før avgang.`,
        },
      ],
    },
    {
      slug: "helsehjelp-for-besokende",
      enSlug: "healthcare-for-visitors",
      added: ADDED,
      title: "Helsehjelp i Australia for nordmenn: Medicare gjennom helseavtalen",
      description: `Norge er ett av ${F.rhcaCountries} land med helseavtale med Australia: med pass, visum og EHIC får du offentlig helsehjelp gjennom Medicare.`,
      checked: CHECKED,
      practical: true,
      related: ["ta-med-medisiner", "nodnumre-australia", "ankomst-til-australia"],
      blocks: [
        {
          p: `Gode nyheter for nordmenn: Norge har en gjensidig helseavtale med Australia, en Reciprocal Health Care Agreement (RHCA). Som besøkende kan du derfor melde deg inn i Medicare, Australias offentlige helsesystem, og få dekket medisinsk nødvendig behandling slik det er beskrevet nedenfor.`,
        },
        { h2: "Innmelding i Medicare" },
        {
          p: "Besøkende fra avtaleland melder seg inn i Medicare og får et gult Medicare-kort. Du trenger passet ditt, visumet ditt og dokumentasjon på at du er dekket hjemme – vanligvis europeisk helsetrygdkort (EHIC) eller dokumentasjon på din norske trygdedekning. Er du bare kort tid i Australia og ikke trenger behandling, trenger du ikke melde deg inn. Behandling du har fått før innmeldingen, kan likevel bli dekket når du har meldt deg inn.",
        },
        { h2: "Hvor lenge dekningen varer" },
        {
          p: "For Norge varer dekningen til det første av disse tre utløper: din nasjonale trygdedekning, ditt EHIC eller visumet ditt.",
        },
        { h2: "Hva avtalen dekker" },
        {
          ul: [
            "Medisinsk nødvendig behandling utenfor sykehus (for eksempel hos allmennlege, GP)",
            "Medisinsk nødvendig behandling som offentlig pasient (public patient) på et offentlig sykehus, både innlagt og poliklinisk",
            "Enkelte reseptbelagte legemidler gjennom PBS (Pharmaceutical Benefits Scheme) til ordinær sats",
          ],
        },
        { h2: "Hva avtalen ikke dekker" },
        {
          ul: [
            "Behandling som privatpasient (private patient), på et offentlig eller privat sykehus",
            "Å reise til Australia for å få medisinsk behandling",
            "Alt som ikke er medisinsk nødvendig",
          ],
        },
        {
          note: "Avtalen gjør ikke en forsikring overflødig. Department of Home Affairs skriver på eVisitor-siden at du personlig er ansvarlig for alle helseutgiftene dine i Australia, og anbefaler en helseforsikring.",
        },
        { h2: `De ${F.rhcaCountries} avtalelandene` },
        {
          p: "Belgia, Finland, Irland, Italia, Malta, Nederland, New Zealand, Norge, Slovenia, Sverige og Storbritannia. Tyskland, Frankrike, Spania, Østerrike og Sveits har ingen avtale: medreisende med pass fra disse landene betaler alle utgifter til sykehus, ambulanse og lege selv, med mindre de er forsikret.",
        },
        { source: { label: "Services Australia — Reciprocal Health Care Agreements", url: "https://www.servicesaustralia.gov.au/reciprocal-health-care-agreements" } },
        { source: { label: "Services Australia — Besøk i Australia", url: "https://www.servicesaustralia.gov.au/visiting-australia" } },
        { source: { label: "Department of Home Affairs — eVisitor (subclass 651): helseforsikring", url: F.officialUrl } },
      ],
      faq: [
        {
          q: "Har Norge en helseavtale med Australia?",
          a: "Ja. Norge har en Reciprocal Health Care Agreement med Australia. Med pass, visum og EHIC eller dokumentasjon på din norske trygdedekning kan du melde deg inn i Medicare.",
        },
        {
          q: "Er helseforsikring et krav for eVisitor?",
          a: "Department of Home Affairs anbefaler det og påpeker at du personlig er ansvarlig for alle helseutgifter i Australia. Sjekk dine egne visumvilkår i VEVO eller i innvilgelsesbrevet ditt. Behandling som privatpasient dekkes ikke av avtalen.",
        },
        {
          q: "Hvor lenge er jeg dekket som nordmann?",
          a: "Til det første av disse tre utløper: din nasjonale trygdedekning, ditt EHIC eller visumet ditt.",
        },
      ],
    },
    {
      slug: "ta-med-medisiner",
      enSlug: "bringing-medicines",
      added: ADDED,
      title: `Ta med medisiner til Australia: ${F.medicineSupplyMonths}-månedersregelen`,
      description: `Opptil ${F.medicineSupplyMonths} måneders forbruk til eget bruk, i originalemballasje, med resept eller legeerklæring – og deklarert. Enkelte legemidler er forbudt.`,
      checked: CHECKED,
      practical: true,
      related: ["helsehjelp-for-besokende", "vaesker-i-handbagasjen", "smartgate-australia"],
      blocks: [
        {
          p: `Australia lar reisende ta med medisiner til eget bruk uten tillatelse – etter den såkalte «traveller's exemption» (unntaksregelen for reisende), forutsatt at vilkårene følges. Unntaket gjelder også for et nært familiemedlem som reiser sammen med deg.`,
        },
        { h2: "Vilkårene" },
        {
          ul: [
            `Ta med høyst et forbruk for ${F.medicineSupplyMonths} måneder`,
            "Behold medisinene i originalemballasjen med apotekets etikett når det er mulig",
            "Ha med resepten eller en erklæring fra legen din som oppgir legemidlets navn og dosering",
            "Deklarer alle medisiner til Australian Border Force ved ankomst",
            "Ikke gi eller selg medisinene dine til andre, og ta med deg resten når du reiser",
          ],
        },
        { h2: "Sterke smertestillende, ADHD-medisiner og sovemedisiner" },
        {
          p: "Office of Drug Control presiserer at reseptbelagte legemidler som morfin, oksykodon, metadon, metylfenidat, Adderall og benzodiazepiner omfattes av traveller's exemption – med resept eller legeerklæring. Alle legemidler med kodein, uansett styrke, krever også resept eller legeerklæring.",
        },
        { h2: "Legemidler du ikke kan ta med" },
        {
          ul: [
            "Abortfremkallende midler som mifepriston (RU486)",
            "Yohimbe (yohimbin)",
            "Aminofenazon, aminopyrin, dipyron (metamizol)",
            "Amygdalin (laetril)",
          ],
        },
        {
          note: "Gå gjennom reiseapoteket ditt for stoffene på denne listen før du pakker.",
        },
        { h2: "Hvis du går tom for medisiner" },
        {
          p: "Gå til en australsk lege (GP) for å få en australsk resept. Det er begrenset hva du kan få tilsendt hjemmefra: Reseptbelagte medisiner krever en gyldig australsk resept, sendingen kan ikke overstige et forbruk for 3 måneder, og kontrollerte legemidler og vapes kan ikke sendes i det hele tatt.",
        },
        { source: { label: "Therapeutic Goods Administration (TGA) — Innreise til Australia med medisiner", url: "https://www.tga.gov.au/resources/consumer-information-and-resources/travelling-medicines-and-medical-devices/entering-australia" } },
        { source: { label: "Office of Drug Control — Reise til Australia med medisiner", url: "https://www.odc.gov.au/travellers/travelling-or-australia-medicines-and-medical-devices" } },
        { source: { label: "TGA — Personal Importation Scheme", url: "https://www.tga.gov.au/products/unapproved-therapeutic-goods/access-pathways/personal-importation-scheme" } },
      ],
      faq: [
        {
          q: "Hvor mye medisiner kan jeg ta med til Australia?",
          a: `Opptil et forbruk for ${F.medicineSupplyMonths} måneder til eget bruk eller til et nært familiemedlem som reiser med deg.`,
        },
        {
          q: "Kan jeg ta med ADHD-medisinene mine?",
          a: "Legemidler som metylfenidat og Adderall omfattes av traveller's exemption når du har med resept eller legeerklæring og deklarerer dem.",
        },
        {
          q: "Kan familien min sende meg medisiner til Australia?",
          a: "Bare på strenge vilkår. Reseptbelagte medisiner krever en gyldig australsk resept, og kontrollerte legemidler kan ikke sendes.",
        },
      ],
    },
    {
      slug: "royk-vape-alkohol",
      enSlug: "smoking-vaping-and-alcohol",
      added: ADDED,
      title: "Røyking, vapes og alkohol i Australia: regler besøkende overser",
      description: `Vapes selges bare på apotek; reisende kan ta med ${F.vapeDevices} til egen behandling. Alkohol fra ${F.legalAge} år, røykeforbud i lukkede offentlige rom.`,
      checked: CHECKED,
      practical: true,
      related: ["bilkjoring-i-australia", "ta-med-medisiner", "smartgate-australia"],
      blocks: [
        {
          p: `Australia regulerer vapes (e-sigaretter) som terapeutiske produkter, ikke som forbruksvarer. Det overrasker mange besøkende – særlig dem som hjemme kjøper vapes i butikken eller kiosken.`,
        },
        { h2: "Vapes" },
        {
          ul: [
            "Vapes selges bare av deltakende apotek. Tobakksbutikker, vapebutikker og kiosker kan ikke selge vapes, verken med eller uten nikotin",
            `Voksne fra ${F.legalAge} år kan muligens kjøpe vapes med høyst 20 mg/mL nikotin uten resept på apoteket der delstatens lovgivning tillater det – med legitimasjon, begrenset til et forbruk for én måned og bare med smakene mint, mentol eller tobakk`,
            "Du kan ikke bestille vapes til eget bruk fra utenlandske nettsider, heller ikke med resept",
            "Noen delstater forbyr besittelse av nikotin-vapes uten resept",
          ],
        },
        { h2: "Ta med vapes" },
        {
          p: `Reisende som ankommer med fly eller skip, kan ta med opptil ${F.vapeDevices} vapes, ${F.vapeAccessories} tilbehørsdeler (patroner, kapsler eller pods) og ${F.vapeLiquid} væske. Ifølge TGA må de være ment for behandling av den reisende selv eller av en person den reisende har ansvar for på samme fly eller skip. Border Force kan beslaglegge varer de mener er ulovlig import.`,
        },
        { h2: "Røyking" },
        {
          p: `Det er forbudt å selge tobakk til personer under ${F.legalAge} år. Røyking er forbudt i lukkede offentlige rom i alle delstater og territorier – blant annet i kollektivtransport, kontorer, kjøpesentre, kinoer og flyplasser. Reglene for uteområder som uteserveringer, strender og lekeplasser varierer fra delstat til delstat. Også den tollfrie mengden tobakk er begrenset.`,
        },
        { h2: "Alkohol" },
        {
          ul: [
            `Du kan kjøpe alkohol og drikke på et sted med skjenkebevilling fra ${F.legalAge} år`,
            "Hvor man kan drikke utendørs, bestemmes av delstater og kommuner – mange offentlige steder er alkoholfrie soner",
            `Promillegrensen for bilførere er en alkoholkonsentrasjon i blodet på ${BAC} (tilsvarer 0,5 promille) – og null for øvelseskjørere og nye førere med prøveførerkort`,
          ],
        },
        { source: { label: "TGA — Vapes: informasjon til privatpersoner", url: "https://www.tga.gov.au/products/unapproved-therapeutic-goods/therapeutic-vaping-goods/vaping-hub/vapes-information-individuals-and-patients" } },
        { source: { label: "Department of Health — Røyke- og tobakkslover i Australia", url: "https://www.health.gov.au/topics/smoking-vaping-and-tobacco/about-smoking/laws-in-australia" } },
        { source: { label: "Department of Health — Alkohollover i Australia", url: "https://www.health.gov.au/topics/alcohol/about-alcohol/alcohol-laws-in-australia" } },
      ],
      faq: [
        {
          q: "Kan jeg kjøpe en vape i en kiosk i Australia?",
          a: "Nei. Vapes kan bare selges av deltakende apotek. Andre forhandlere kan ikke selge noen form for vapes.",
        },
        {
          q: "Hvor mange vapes kan jeg ta med til Australia?",
          a: `Opptil ${F.vapeDevices} vapes, ${F.vapeAccessories} tilbehørsdeler og ${F.vapeLiquid} væske – til egen behandling eller til en medreisende du har ansvar for.`,
        },
        {
          q: "Hvor gammel må man være for å drikke alkohol i Australia?",
          a: `${F.legalAge} år. For å kjøpe alkohol eller drikke på et sted med skjenkebevilling må du være minst ${F.legalAge} år.`,
        },
      ],
    },
    {
      slug: "nodnumre-australia",
      enSlug: "emergency-and-safety",
      added: ADDED,
      title: `Nødnumre i Australia: ${F.emergency}, ${F.emergencyMobile} – og hvorfor 911 ikke virker`,
      description: `${F.emergency} for politi, brannvesen og ambulanse; ${F.emergencyMobile} bare fra mobil. 911 viderekobles ikke. Politiet utenom nødsituasjoner: ${F.policeAssistance}. Tolk på forespørsel.`,
      checked: CHECKED,
      practical: true,
      related: ["helsehjelp-for-besokende", "mobil-og-sim-kort", "bilkjoring-i-australia"],
      blocks: [
        {
          p: `Triple Zero (${F.emergency}) er Australias nødnummer for politi, brannvesen og ambulanse i livstruende eller tidskritiske situasjoner. Samtalene er gratis – fra fasttelefon, mobil, telefonkiosk eller satellittelefon.`,
        },
        { h2: "Numrene" },
        {
          ul: [
            `${F.emergency} — politi, brannvesen, ambulanse`,
            `${F.emergencyMobile} — virker bare fra mobiltelefon og kobler til den samme ${F.emergency}-tjenesten. Det har ingen forrang foran ${F.emergency}`,
            `${F.policeAssistance} — Police Assistance Line, for politisaker som ikke er nødsituasjoner`,
            `${F.ses} — State Emergency Service, for hjelp ved flom, storm og tsunami når det ikke er livsfare`,
            `Ikke ring 911 – anrop til 911 viderekobles ikke til ${F.emergency}`,
          ],
        },
        { h2: "Hvis du ikke snakker engelsk" },
        {
          p: `Ring ${F.emergency}, si «police», «fire» eller «ambulance», og bli i telefonen. Det blir skaffet en tolk.`,
        },
        { h2: "Mobil og dekning" },
        {
          ul: [
            `Har ditt eget nett ingen dekning, bruker mobilen automatisk et annet tilgjengelig nett for å nå ${F.emergency} – også uten SIM-kort`,
            `Er det ingen dekning på noe nett, kan du ikke nå ${F.emergency} med mobil. Store deler av den australske outbacken har ingen dekning`,
            `${F.emergency} kan ikke kontaktes via SMS`,
            "Blir ikke samtalen koblet opp innen omtrent 5 sekunder, legg på og prøv igjen",
          ],
        },
        {
          note: `Australias 3G-nett er stengt ned. 3G-telefoner og enkelte eldre 4G-telefoner – særlig slike som er kjøpt i utlandet – kan muligens ikke ringe ${F.emergency}. Tilsynsmyndigheten fraråder å teste dette ved å ringe ${F.emergency}; spør heller mobiloperatøren din.`,
        },
        { source: { label: "Department of Infrastructure — Triple Zero (000)", url: "https://www.infrastructure.gov.au/media-communications/phone/triple-zero" } },
        { source: { label: "ACMA — Nedstengingen av 3G-nettet", url: "https://www.acma.gov.au/3g-network-switch" } },
      ],
      faq: [
        {
          q: "Virker 911 i Australia?",
          a: `Nei. Anrop til 911 viderekobles ikke. Ring ${F.emergency}, eller ${F.emergencyMobile} fra mobil.`,
        },
        {
          q: `Kan jeg ringe ${F.emergency} uten australsk SIM-kort?`,
          a: `Ja, så lenge det er dekning på et mobilnett. Telefonen kobler seg til et hvilket som helst tilgjengelig nett for å ringe ${F.emergency}, også uten aktivt SIM-kort.`,
        },
        {
          q: `Kan jeg sende SMS til ${F.emergency}?`,
          a: `Nei. ${F.emergency} kan ikke kontaktes via SMS.`,
        },
      ],
    },
    {
      slug: "mobil-og-sim-kort",
      enSlug: "phones-and-sim-cards",
      added: ADDED,
      title: "Mobil og SIM-kort i Australia: ID-kontroll og nedstenging av 3G",
      description:
        "Australsk kontantkort bare med ID-kontroll – et pass i ditt navn godtas. Sjekk på forhånd at telefonen din støtter 4G/5G.",
      checked: CHECKED,
      practical: true,
      related: ["nodnumre-australia", "stikkontakter-og-strom", "penger-og-tips"],
      blocks: [
        {
          p: "Du kan bruke abonnementet ditt hjemmefra via roaming eller kjøpe et australsk kontantkort (prepaid SIM). Med et lokalt SIM-kort er det to forskjeller fra mange andre land: ID-kontrollen og slutten på 3G.",
        },
        { h2: "ID-kontrollen" },
        {
          p: "Etter loven må mobiloperatører ved aktivering av et kontantkort registrere navnet ditt, fødselsdatoen din og adressen din og kontrollere identiteten din. Et pass utstedt i ditt navn er blant dokumentene som godtas – det trenger ikke være et australsk pass. Dokumentet kan ikke være utløpt.",
        },
        {
          p: "Operatørene kan også kontrollere identiteten på andre måter, for eksempel ved oppslag mot offentlige dokumenter, en eksisterende kundekonto, en kortbetaling eller en akkreditert digital ID-tjeneste. Hvordan en bestemt operatør gjør det – i butikken eller på nett – bestemmer operatøren selv.",
        },
        { h2: "Sjekk telefonen din først" },
        {
          p: `Australias 3G-nett er stengt ned. Telefoner som bare støtter 3G, virker ikke lenger i det hele tatt, og enkelte 4G-telefoner som er avhengige av 3G for samtaler, kan verken ringe eller nå nødnummeret. Det rammer særlig eldre 4G-telefoner og telefoner kjøpt i utlandet. Operatørene kan ikke aktivere en telefon som de finner ut ikke kan ringe Triple Zero (${F.emergency}).`,
        },
        {
          ul: [
            "Få operatøren til å bekrefte før du betaler at modellen din virker på deres 4G/5G-nett og støtter VoLTE-samtaler",
            `Ikke test nødanrop ved å ringe ${F.emergency}`,
          ],
        },
        {
          note: "Reglene for ID-kontroll ved kontantkort blir i 2026 gjennomgått av tilsynsmyndigheten (ACMA). Hovedprinsippene – en ID-kontroll der pass godtas – har gjeldt i mange år.",
        },
        { source: { label: "ACMA — ID-kontroll ved kontantkort", url: "https://www.acma.gov.au/id-checks-prepaid-mobiles" } },
        { source: { label: "Federal Register of Legislation — Identity Checks for Prepaid Mobile Carriage Services Determination 2017", url: "https://www.legislation.gov.au/F2017L00399/latest/text" } },
        { source: { label: "ACMA — Slik når mobiler 000 etter nedstengingen av 3G", url: "https://www.acma.gov.au/ensuring-mobiles-can-reach-000-after-3g-shutdown" } },
      ],
      faq: [
        {
          q: "Kan jeg kjøpe et australsk SIM-kort med norsk pass?",
          a: "Ja. Et pass utstedt i ditt navn er et godkjent identitetsdokument ved aktivering av et kontantkort. Det kan ikke være utløpt.",
        },
        {
          q: "Virker telefonen min hjemmefra i Australia?",
          a: `De fleste nyere telefoner gjør det, men 3G-nettet er stengt ned. Eldre 4G-telefoner og enkelte telefoner kjøpt i utlandet kan muligens ikke ringe eller nå ${F.emergency} – få operatøren til å sjekke modellen din.`,
        },
      ],
    },
    {
      slug: "stikkontakter-og-strom",
      enSlug: "power-plugs",
      added: ADDED,
      title: `Stikkontakter i Australia: støpsel type I og ${F.voltage} ${F.frequency}`,
      description: `Australia bruker et støpsel med to flate pinner i omvendt V-form (type I) og ${F.voltage}, ${F.frequency}. Sjekk merkingen på laderen din.`,
      checked: CHECKED,
      practical: true,
      related: ["mobil-og-sim-kort", "penger-og-tips", "ankomst-til-australia"],
      blocks: [
        {
          p: `Australske stikkontakter passer til et støpsel med to flate metallpinner i form av en omvendt V, noen ganger med en tredje pinne i midten. Tourism Australia kaller det «Type 1»; internasjonalt heter det som regel type I. Europeiske støpsler med runde pinner passer ikke uten adapter.`,
        },
        { h2: "Spenning" },
        {
          p: `Nettspenningen er ${F.voltage}, ${F.frequency} (Tourism Australia nevner også intervallet 220–240 V). De fleste ladere til mobil og bærbar PC er laget for 100–240 V og virker med bare en støpseladapter. Sjekk merkingen: Dekker den ikke 230 V, trenger du en spenningsomformer, ikke bare en adapter.`,
        },
        { h2: "Hva du bør pakke" },
        {
          ul: [
            "En reiseadapter for type I eller en universaladapter",
            "En spenningsomformer bare for apparater som ikke er laget for 230 V",
          ],
        },
        { source: { label: "Tourism Australia — Nyttige tips til reisen til Australia", url: "https://www.australia.com/en-us/facts-and-planning/about-australia/useful-tips.html" } },
        { source: { label: "Tourism Australia — Den ultimate pakkelisten for Australia", url: "https://www.australia.com/en/facts-and-planning/planning-tools/ultimate-australia-packing-list.html" } },
      ],
      faq: [
        {
          q: "Trenger jeg adapter i Australia?",
          a: "Ja, hvis støpslene dine ikke er av den australske typen med to flate pinner i omvendt V-form. Europeiske støpsler med runde pinner krever adapter.",
        },
        {
          q: "Trenger jeg en spenningsomformer?",
          a: `Bare for apparater som ikke er laget for ${F.voltage}. Ladere merket 100–240 V virker med bare en adapter.`,
        },
      ],
    },
    {
      slug: "helligdager-australia",
      enSlug: "public-holidays",
      added: ADDED,
      title: "Helligdager i Australia 2026–2027: datoer etter delstat",
      description:
        "Hver delstat fastsetter sine egne helligdager. Hvilke datoer som gjelder overalt, hvilke som varierer, og hva det betyr for reisen din.",
      checked: CHECKED,
      practical: true,
      related: ["penger-og-tips", "bilkjoring-i-australia", "ankomst-til-australia"],
      blocks: [
        {
          p: `Det finnes ingen felles nasjonal liste. Hver delstat og hvert territorium fastsetter selv sine helligdager og bestemmer om det gis en erstatningsdag når en helligdag faller på en helg. Datoene nedenfor kommer fra Fair Work Ombudsman, den føderale arbeidsmyndigheten.`,
        },
        { h2: "Gjenværende helligdager i 2026" },
        {
          ul: [
            "Fre 25. desember — Christmas Day (1. juledag, overalt)",
            "Lør 26. desember — Boxing Day (2. juledag; i South Australia: Proclamation Day holiday)",
            "Man 28. desember — ekstra fridag for Boxing Day i de fleste delstater og territorier; i Tasmania faller selve Boxing Day på denne mandagen",
          ],
        },
        { h2: "2027: datoer som gjelder overalt" },
        {
          ul: [
            "Fre 1. januar — New Year's Day (1. nyttårsdag)",
            "Tir 26. januar — Australia Day",
            "Fre 26. mars — Good Friday (langfredag)",
            "Man 29. mars — Easter Monday (2. påskedag)",
            "Lør 25. desember — Christmas Day, med man 27. desember som ekstra fridag",
          ],
        },
        { h2: "2027: der delstatene avviker" },
        {
          ul: [
            "Påskeaften (27. mars) og 1. påskedag (28. mars) er ikke oppført for Tasmania; Western Australia fører ikke opp påskeaften",
            "Anzac Day faller på søndag 25. april. NSW og WA legger til mandag 26. april; ACT, NT og Queensland markerer den mandag 26. april; SA, Tasmania og Victoria holder seg til søndagen",
            "King's Birthday er i de fleste delstater mandag 14. juni – men i Western Australia mandag 27. september og i Queensland mandag 4. oktober",
            "Labour Day ligger, avhengig av delstat, i mars (WA, Victoria, Tasmania), mai (Queensland, NT) eller oktober (NSW, ACT, SA)",
            "Boxing Day er søndag 26. desember, med tirsdag 28. desember som ekstra fridag de fleste steder; i Tasmania faller Boxing Day på tirsdag 28. desember",
          ],
        },
        {
          note: "Datoene for 2027 følger Fair Work Ombudsmans foreløpige publisering. Fredagen før AFL Grand Final i Victoria er ennå ikke fastsatt. Enkelte regionale helligdager eller helligdager som bare gjelder i én by (for eksempel Show Days), er ikke tatt med her.",
        },
        { h2: "Hva det betyr for besøkende" },
        {
          p: "Banker og offentlige kontorer holder stengt. I byene har mange butikker, kafeer og restauranter åpent, noen med helligdagstillegg på regningen. Kollektivtransporten går som regel etter redusert rutetabell. Langhelger og sommerferien fra jul til januar er høysesong for australiernes egne reiser – bestill overnatting og leiebil i god tid.",
        },
        { source: { label: "Fair Work Ombudsman — Helligdager 2026", url: "https://www.fairwork.gov.au/employment-conditions/public-holidays/2026-public-holidays" } },
        { source: { label: "Fair Work Ombudsman — Helligdager 2027", url: "https://www.fairwork.gov.au/employment-conditions/public-holidays/2027-public-holidays" } },
      ],
      faq: [
        {
          q: "Er King's Birthday på samme dag i hele Australia?",
          a: "Nei. De fleste delstater markerer den andre mandagen i juni, men Western Australia i slutten av september og Queensland i begynnelsen av oktober.",
        },
        {
          q: "Er Boxing Day en helligdag overalt?",
          a: "Ja, men i South Australia heter den Proclamation Day holiday, og når den faller på en helg, varierer erstatningsdagen fra delstat til delstat.",
        },
      ],
    },
    {
      slug: "bilkjoring-i-australia",
      enSlug: "driving-in-australia",
      added: ADDED,
      title: "Bilkjøring i Australia med utenlandsk førerkort: regler etter delstat",
      description: `Hver delstat har egne regler: NSW tillater opptil ${F.driveNswMonths} måneder med utenlandsk førerkort, NT ${F.driveNtMonths}. Ikke på engelsk: oversettelse eller IDP.`,
      checked: CHECKED,
      practical: true,
      related: ["helligdager-australia", "nodnumre-australia", "royk-vape-alkohol"],
      blocks: [
        {
          p: `I Australia er det venstrekjøring. I rundkjøringer kjører man med klokka og har vikeplikt for trafikk fra høyre. Fartsgrensene oppgis i km/t: 50 km/t i tettbygde strøk med mindre annet er skiltet, på andre veier som regel 100 km/t og på enkelte motorveier (highways) opptil 110 km/t.`,
        },
        { h2: "Førerkort hører under delstatene" },
        {
          p: "Det finnes ingen felles nasjonal regel for besøkende. Hver delstat og hvert territorium bestemmer hvor lenge besøkende kan kjøre med utenlandsk førerkort, og hva de må ha med seg. Sjekk reglene for hver delstat du kjører i – en biltur kan gå gjennom flere.",
        },
        {
          ul: [
            `New South Wales: turister og midlertidig besøkende kan kjøre med gyldig utenlandsk førerkort i opptil ${F.driveNswMonths} måneder`,
            `Victoria: tillatt hvis du har bodd og kjørt i Victoria i mindre enn ${F.driveNswMonths} måneder, regnet fra første ankomst`,
            `Northern Territory: opptil ${F.driveNtMonths} måneder for besøkende og nye innbyggere`,
            "Queensland, Western Australia, South Australia, Tasmania og ACT: besøkende kan kjøre med gyldig utenlandsk førerkort; de offisielle sidene oppgir ingen fast frist for besøkende",
          ],
        },
        {
          note: "Tremånedersfrister som du kan lese om for Queensland, NSW, WA og ACT, gjelder for australske statsborgere og innehavere av permanent visum eller oppholdsvisum, ikke for turister.",
        },
        { h2: "Hvis førerkortet ditt ikke er på engelsk" },
        {
          p: "Ha med en engelsk oversettelse av førerkortet eller et internasjonalt førerkort (IDP, International Driving Permit) sammen med selve førerkortet. Detaljene varierer: Northern Territory anbefaler å skaffe et IDP før reisen eller en offisiell oversettelse fra en autorisert NT-oversetter; Queensland krever at du har med en godkjent engelsk oversettelse. Et IDP erstatter aldri det nasjonale førerkortet ditt – ha med begge.",
        },
        { h2: "Før du kjører" },
        {
          ul: [
            "Ha alltid med førerkortet når du kjører",
            "Førerkortet må være gyldig og gjelde for kjøretøyklassen du kjører",
            `Promillegrensen er en alkoholkonsentrasjon i blodet på ${BAC} (tilsvarer 0,5 promille)`,
            "Avstandene mellom stedene er store – planlegg stopp for drivstoff og pauser",
          ],
        },
        { source: { label: "Transport for NSW — Besøk fra utlandet", url: "https://www.nsw.gov.au/driving-boating-and-transport/driving-nsw/driver-and-rider-licences/visiting-or-moving-to-nsw/visiting-from-overseas-or-interstate" } },
        { source: { label: "VicRoads — Kjøring med utenlandsk førerkort", url: "https://www.vicroads.vic.gov.au/licences/convert-your-licence/driving-with-your-overseas-licence" } },
        { source: { label: "Queensland Government — Kjøring i Queensland med utenlandsk førerkort", url: "https://www.qld.gov.au/transport/licensing/driver-licensing/overseas/driving" } },
        { source: { label: "NT Government — Førerkortregler for besøkende", url: "https://nt.gov.au/driving/licence/new-nt-residents-and-visitors/driver-licence-rules-for-new-nt-residents-and-visiting-drivers" } },
        { source: { label: "Tourism Australia — Bilkjøring i Australia", url: "https://www.australia.com/en/facts-and-planning/getting-around/driving-in-australia.html" } },
      ],
      faq: [
        {
          q: "Trenger jeg internasjonalt førerkort i Australia?",
          a: "Er førerkortet ditt på engelsk, som regel ikke. Ellers må du ha med en engelsk oversettelse eller et IDP sammen med førerkortet. Den nøyaktige regelen avhenger av delstaten.",
        },
        {
          q: "Hvor lenge kan jeg kjøre med det norske førerkortet mitt?",
          a: `Det avhenger av delstaten: opptil ${F.driveNswMonths} måneder i NSW, under ${F.driveNswMonths} måneders opphold i Victoria, opptil ${F.driveNtMonths} måneder i NT. Andre delstater oppgir ingen fast frist for besøkende.`,
        },
      ],
    },
    /* ── Lagt til 2026-11-15 i originalen (engelsk: major-airports / public-transport). Kontrollert 15. november 2026. ── */
    {
      slug: "flyplasser-australia",
      enSlug: "major-airports",
      added: ADDED,
      title: "Ankomst til flyplassene i Sydney, Melbourne og Brisbane: hva operatørene sier",
      description:
        "Fra den internasjonale terminalen inn til byen: Sydney, Melbourne, Brisbane og Western Sydney International – ifølge flyplassene og transportmyndighetene.",
      checked: CHECKED_NOV,
      practical: true,
      related: ["kollektivtransport", "smartgate-australia", "sporsmal-ved-grensen", "ankomst-til-australia"],
      blocks: [
        {
          p: `Uansett hvilken flyplass du lander på, er trinnene ved grensen de samme: passkontroll (SmartGate eller tjenesteperson), deretter bagasje, deretter biosikkerhet og toll. ABF beskriver SmartGates som sluser som «use facial recognition technology and your passport to check your identity and process you through Passport Control» – altså bruker ansiktsgjenkjenning og passet ditt til å kontrollere identiteten din og føre deg gjennom passkontrollen. Det som skiller seg, er veien inn til byen. Denne siden gjengir bare det flyplassoperatørene og delstatenes transportmyndigheter selv publiserer.`,
        },
        { h2: "Sydney (SYD)" },
        {
          ul: [
            "Ifølge Sydney Airport ligger flyplassen 8 km fra sentrum (CBD) og kan nås med tog, buss, drosje og samkjøringstjenester. Internasjonale fly bruker terminal T1 International.",
            "Togstasjonene ligger under terminalene. Togene på linje T8 Airport & South går daglig mellom kl. 5 og midnatt.",
            "På flyplasstasjonene krever selskapet som eier stasjonene privat, et stasjonsgebyr (station access fee) i tillegg til billettprisen. Det regnes ikke med i Opals maksimumsbeløp per dag, uke eller fredag/helg.",
            `Mellom innenlands- og den internasjonale flyplasstasjonen er stasjonsgebyret ${F.sydneyStationFeeDomIntl} pluss billettpris. For bytte mellom innenlands- og internasjonal terminal viser Transport for NSW til toget T8 eller buss 420.`,
            `Kjøper eller fyller du på et Opal-kort på en flyplasstasjon, er minstebeløpet ${F.opalAirportMinTopUp}. Opals 60-minutters overgang gjelder ikke på Sydney Airports stasjoner.`,
            "Billetter for voksne kan betales med kontaktløst kreditt- eller debetkort uten forhåndsregistrering.",
          ],
        },
        { source: { label: "Sydney Airport", url: "https://www.sydneyairport.com.au/" } },
        { source: { label: "Transport for NSW — Getting to and from Sydney Airport", url: "https://transportnsw.info/travel-info/airport-travel/getting-to-from-sydney-airport" } },
        { h2: "Western Sydney International (WSI)" },
        {
          p: `Transport for NSW oppgir søndag 25. oktober 2026 som flyplassens åpningsdato. Ifølge myndigheten finnes det foreløpig ingen direkte togforbindelse til WSI. Gratisbussen WSI Link går hvert ${F.wsiLinkEveryMinutes}. minutt mellom St Marys stasjon og flyplassen, søndag til torsdag fra kl. 4.30 til midnatt og fredag og lørdag fra kl. 4.30 til kl. 1. Sydney Metro-linjen til flyplassen er fortsatt under bygging, og det finnes ingen faste drosjetakster ved WSI.`,
        },
        {
          p: "Australian Border Force tilbyr et nettskjema for Australia Travel Declaration som ifølge ABF er «only available for flights arriving at Western Sydney International Airport» – altså bare for fly som lander på Western Sydney International Airport. Lander du på en annen australsk flyplass, skal du ikke fylle det ut.",
        },
        {
          note: "Vi har ikke kunnet bekrefte den aktuelle driften ved WSI på flyplassens egen nettside. Spør flyselskapet og flyplassen før du reiser.",
        },
        { source: { label: "Transport for NSW — Getting to and from Western Sydney International Airport", url: "https://transportnsw.info/travel-info/airport-travel/getting-to-from-western-sydney-international-airport-wsi" } },
        { source: { label: "Australian Border Force — Australia Travel Declaration", url: "https://www.abf.gov.au/entering-and-leaving-australia/australia-travel-declaration" } },
        { h2: "Melbourne (MEL)" },
        {
          ul: [
            "Ifølge Melbourne Airport er flyplassen forbundet med sentrum og omegn med faste offentlige busslinjer, SkyBus og regionale busser og charterbusser.",
            "Sentrum ligger ifølge flyplassen omtrent 30 minutter unna med drosje. Ikke ta imot drosjetilbud utenfor de anviste drosjeholdeplassene ved terminal 1, 2 og 4.",
          ],
        },
        { source: { label: "Melbourne Airport — Getting to and from the airport", url: "https://www.melbourneairport.com.au/getting-to-from-the-airport" } },
        { h2: "Brisbane (BNE)" },
        {
          ul: [
            "Etter landing går du til immigrasjons- og passkontrollen, enten til en SmartGate eller til en tjenesteperson.",
            "Hver passasjer får en Passport Control-billett, som du viser til tjenestepersonene fra biosikkerhet og toll før du forlater terminalen.",
            "Brisbane Airport minner om at visse gjenstander må oppgis på Incoming Passenger Card, og at det kan gi bøter om man lar være.",
            "Til Airtrain tar du heisen til nivå 3, går ut av terminalen og over broen til stasjonen. Togene går hvert 15. minutt i rushtiden og ellers hvert 30. minutt.",
            "Drosjer går døgnet rundt fra drosjeholdeplassen ved ankomstveien på nivå 2.",
          ],
        },
        { source: { label: "Brisbane Airport — International arrivals", url: "https://www.bne.com.au/passenger/passenger-information/international-arrivals" } },
        { source: { label: "Australian Border Force — SmartGates on arrival", url: "https://www.abf.gov.au/entering-and-leaving-australia/smartgates/arrivals" } },
        {
          note: "Perth, Adelaide, Cairns, Gold Coast, Darwin, Hobart og Canberra er ikke med her, fordi vi ikke har kunnet kontrollere de offisielle sidene deres. Bruk nettsiden til den aktuelle flyplassoperatøren.",
        },
      ],
    },
    {
      slug: "kollektivtransport",
      enSlug: "public-transport",
      added: ADDED,
      title: "Kollektivtransport i Sydney, sørøstlige Queensland og Perth: Opal, go card, SmartRider",
      description:
        "Hver australsk by har sitt eget takstsystem. Slik betaler besøkende i Sydney (Opal), sørøstlige Queensland (go card) og Perth (SmartRider).",
      checked: CHECKED_NOV,
      practical: true,
      related: ["flyplasser-australia", "bilkjoring-i-australia", "penger-og-tips", "ankomst-til-australia"],
      blocks: [
        {
          p: "Det finnes ikke noe landsdekkende reisekort i Australia. Hver delstat driver sitt eget system med egne regler, og et kort fra én by virker ikke i en annen. Denne siden dekker de tre systemene der vi har kunnet kontrollere de offisielle sidene: Sydney og New South Wales, sørøstlige Queensland og Perth.",
        },
        { h2: "Sydney og NSW – Opal" },
        {
          ul: [
            "Opal er billettsystemet for kollektivtransport i Sydney, Blue Mountains, Central Coast, Hunter og Illawarra-regionen.",
            "Du sjekker inn og ut (tap on, tap off) med et Opal-kort eller, for de fleste billettyper, med et kontaktløst kreditt- eller debetkort (American Express, Mastercard, Visa). Bruk samme kort eller samme enhet på hele turen.",
            "Kontaktløs betaling koster samme Opal-pris og gir de samme Opal-fordelene.",
            "Uten Opal-kort eller kontaktløs betaling trenger du en Opal Single Trip Ticket, som bare finnes for metro, tog, ferje og bybane.",
            "Voksne får $2 rabatt for hvert bytte mellom transportmidler på samme tur, og utenom rushtiden er prisene 30 % lavere.",
            "Hold kortene adskilt i lommeboken: Transport for NSW advarer mot «card clash», der leseren registrerer feil kort.",
          ],
        },
        {
          note: "På Sydney Airports stasjoner betales et eget stasjonsgebyr i tillegg til billettprisen – se siden om flyplassene.",
        },
        { source: { label: "Transport for NSW — Opal", url: "https://transportnsw.info/tickets-fares/opal" } },
        { source: { label: "Transport for NSW — Fares", url: "https://transportnsw.info/tickets-fares/fares" } },
        { source: { label: "Transport for NSW — Contactless payments", url: "https://transportnsw.info/tickets-fares/contactless-payments" } },
        { h2: "Sørøstlige Queensland – go card (Translink)" },
        {
          ul: [
            `Ifølge Translink gjelder en enhetstakst på ${SEQ_FLAT_FARE} på alle linjer – uansett avstand og betalingsmåte.`,
            "Go card gjelder på alle Translinks busser, tog (inkludert Airtrain), ferjer og trikker i Stor-Brisbane, Ipswich, Moreton Bay, Redlands, Sunshine Coast og Gold Coast. På Airtrain gjelder Airtrains egne takster.",
            "Kontaktløs betaling godtas på alle tog, trikker, ferjer og busser i sørøstlige Queensland.",
            `Glemmer du å sjekke inn eller ut, kan du bli belastet en standardpris på ${F.seqDefaultFare}.`,
            "Apple Pay, Samsung Pay og Google Pay regnes som andre betalingsmidler enn det fysiske kortet bak dem – sjekk derfor inn og ut med samme betalingsmiddel.",
            "Translink sender ifølge egne opplysninger aldri forelegg eller bøter via SMS.",
          ],
        },
        { source: { label: "Translink — go card", url: "https://translink.com.au/tickets-and-fares/go-card" } },
        { source: { label: "Translink — Contactless payments", url: "https://translink.com.au/tickets-and-fares/contactless-payments" } },
        { h2: "Perth – SmartRider (Transperth)" },
        {
          ul: [
            "SmartRider er Transperths oppladbare reisekort med brikke. Kontaktløse bankkort godtas også, til ordinær kontantpris; rabatter gjelder ikke ved kontaktløs betaling.",
            "Go-Anywhere-taksten dekker reiser i hele nettet innen tre timer, og SmartRider- og kontaktløse priser får automatisk et tak på dette beløpet.",
            "På søndager reiser SmartRider-brukere og passasjerer som betaler kontaktløst, gratis.",
            "På Transperths busser tar ikke sjåførene imot kontanter.",
            "Transperth driver en Airport Line til flyplassen.",
          ],
        },
        { source: { label: "Transperth — What is SmartRider", url: "https://www.transperth.wa.gov.au/SmartRider/What-is-SmartRider" } },
        { source: { label: "Transperth — Fares", url: "https://www.transperth.wa.gov.au/Tickets-Fares/Fares" } },
        {
          note: "Ikke dekket: Melbourne (myki) og Adelaide (metroCARD), fordi vi ikke har kunnet lese de offisielle sidene, samt priser vi ikke har kunnet bekrefte. Finn opplysningene på nettsiden til den aktuelle transportmyndigheten.",
        },
      ],
    },
  ],
};
