import { FACTS as F } from "./_schema";
import type { PracticalPack } from "./_schema";

/**
 * マレー語（/ms/）の入国後実用ページ（2026-12-19・zh-tw-practical.ts をモデルに翻案）。
 * 読者＝ブルネイ・マレーシアのパスポート保持者（ETA subclass 601）。英語版 data/pages-practical.ts と事実は同一。文体＝標準的な丁寧体（anda）。
 * ⚠️ ブルネイ・マレーシアはいずれも相互医療協定（RHCA）の対象外 → 医療ページは「協定なし＝旅行保険を推奨」を先頭に。
 * ⚠️ 数値は F 経由。スラッグは英語と同じ（slugs/ms.txt）。
 * ⚠️ SmartGate 画面・IPC 見本の言語一覧にマレー語は無い（英語原文どおり、追記しない）。
 */

const CHECKED = "12 Oktober 2026";
const CHECKED_NOV = "15 November 2026";
const ADDED = "2026-12-19";

export const msPractical: PracticalPack = {
  ui: { faq: "Soalan lazim", source: "Sumber", related: "Halaman berkaitan" },
  articles: [
    {
      slug: "arriving-in-australia",
      enSlug: "arriving-in-australia",
      added: ADDED,
      title: "Selepas tiba di Australia: panduan praktikal untuk pemegang ETA",
      description:
        "Visa hanya menentukan sama ada anda boleh masuk. SmartGate, wang tunai, bayaran balik cukai, rawatan kesihatan, memandu dan kecemasan, disusun satu demi satu berdasarkan maklumat rasmi Australia.",
      blocks: [
        {
          p: `ETA (subclass 601) yang digunakan oleh pemegang pasport Brunei dan Malaysia hanya menjawab satu perkara: sama ada anda boleh pergi ke Australia, dan tinggal sehingga ${F.stayMonths} bulan bagi setiap lawatan. Apa yang akan anda temui di lapangan terbang, apa yang boleh dibawa, cara membayar dan apa yang perlu dilakukan jika berlaku masalah tidak dinyatakan dalam visa itu sendiri. Halaman-halaman berikut mengisi kekosongan tersebut. Setiap halaman telah disemak dengan agensi kerajaan Australia yang bertanggungjawab dan disertakan pautan.`,
        },
        { h2: "Di sempadan" },
        { links: ["major-airports", "smartgate-australia", "border-questions", "biosecurity", "customs-allowances", "bringing-medicines", "eta-transit"] },
        { h2: "Wang" },
        { links: ["money-and-tipping", "tourist-refund-scheme"] },
        { h2: "Pengangkutan dan komunikasi" },
        { links: ["public-transport", "driving-in-australia", "phones-and-sim-cards", "power-plugs", "public-holidays"] },
        { h2: "Kesihatan dan keselamatan" },
        { links: ["healthcare-for-visitors", "emergency-and-safety", "smoking-vaping-and-alcohol"] },
        { h2: "Penerbangan pulang" },
        { links: ["airport-security-liquids", "eta-three-months-per-visit", "eta-leaving-and-returning"] },
        {
          note: "Australia tidak mempunyai sistem pengangkutan awam yang seragam di seluruh negara. Setiap bandar mempunyai kad perjalanan dan peraturan tambangnya sendiri. Halaman pengangkutan awam di laman ini merangkumi Sydney, South East Queensland dan Perth. Jika anda ke Melbourne, Adelaide atau bandar lain, sila rujuk pihak berkuasa pengangkutan tempatan.",
        },
      ],
      related: ["smartgate-australia", "money-and-tipping", "healthcare-for-visitors"],
      faq: [
        {
          q: "Selepas mendapat ETA, apakah lagi yang perlu disediakan semasa ketibaan?",
          a: "Anda masih perlu mengisi Kad Penumpang Masuk (Incoming Passenger Card) bercetak, dan kad itu mesti diisi dalam bahasa Inggeris. Ini juga terpakai jika anda menggunakan SmartGate. Lihat halaman SmartGate untuk butirannya.",
        },
        {
          q: "Dari manakah maklumat di halaman-halaman ini diperoleh?",
          a: "Setiap halaman telah disemak dengan agensi kerajaan Australia yang bertanggungjawab bagi topik tersebut (contohnya Australian Border Force, Services Australia dan TGA), dan pautan sumber disenaraikan di bahagian bawah halaman.",
        },
      ],
      checked: CHECKED,
      practical: false,
    },
    {
      slug: "smartgate-australia",
      enSlug: "smartgate-australia",
      added: ADDED,
      title: `SmartGate Australia: siapa yang boleh menggunakannya (${F.smartgateMinAge} tahun ke atas) dan apa lagi yang diperlukan`,
      description: `Australian Border Force sedang membuat percubaan: SmartGate ketibaan dibuka kepada pengembara berumur ${F.smartgateMinAge} tahun ke atas yang memegang pasport sah. Kad Penumpang Masuk bercetak masih wajib diisi.`,
      blocks: [
        {
          p: "SmartGate ialah pintu pemeriksaan automatik yang dipasang oleh Australian Border Force (ABF) di lapangan terbang antarabangsa utama Australia. Semasa ketibaan, pintu ini membaca pasport anda, mengambil gambar dan membandingkan wajah anda. Jika padanan berjaya, satu tiket akan dicetak dan anda boleh melepasinya.",
        },
        { h2: "Siapa yang boleh menggunakan SmartGate ketibaan" },
        {
          ul: [
            "Memegang pasport yang sah",
            `Tinggi sekurang-kurangnya ${F.smartgateMinHeight}`,
            `Berumur ${F.smartgateMinAge} tahun ke atas`,
            `Kanak-kanak di bawah umur ${F.smartgateAccompanyUnder} tahun mesti diiringi ibu bapa atau penjaga yang sah`,
          ],
        },
        {
          p: "Sebelum ini, hanya pasport elektronik (dengan logo cip pada kulit hadapan) boleh digunakan. ABF kini sedang membuat percubaan untuk membenarkan semua pasport menggunakan SmartGate ketibaan, jadi pasport tanpa cip juga mungkin boleh digunakan. ABF tidak menerbitkan senarai kewarganegaraan: syarat di atas melihat kepada pasport dan pengembara itu sendiri, bukan negara yang mengeluarkan pasport.",
        },
        {
          note: "ETA dan SmartGate adalah dua perkara yang berbeza. Visa menentukan sama ada anda boleh menaiki pesawat dan masuk ke Australia; SmartGate hanyalah cara pasport anda diperiksa. Menggunakan pintu ini tidak mengubah syarat visa anda.",
        },
        { h2: "Kad Penumpang Masuk (Incoming Passenger Card) masih perlu diisi" },
        {
          p: "Kebanyakan penumpang mesti mengisi Kad Penumpang Masuk (Incoming Passenger Card, IPC) bercetak. Kad ini diedarkan di dalam pesawat atau di terminal, dan mesti diisi dalam bahasa Inggeris. ABF menerbitkan contoh kad yang diterjemahkan (termasuk bahasa Cina, Korea, Jerman, Perancis, Belanda, Itali dan Sepanyol) untuk membantu anda memahami soalan, tetapi kad yang diserahkan mesti dijawab dalam bahasa Inggeris.",
        },
        {
          p: "Di pintu keluar, serahkan tiket SmartGate bersama Kad Penumpang Masuk kepada pegawai sempadan atau biosekuriti. Mengenai Australia Travel Declaration digital: menurut ABF (setakat 15 November 2026), borang dalam talian itu hanya untuk penerbangan yang tiba di Western Sydney International Airport; pengembara yang masuk melalui lapangan terbang lain di Australia tidak perlu mengisinya. Sila semak halaman ABF berdasarkan lapangan terbang ketibaan anda.",
        },
        { source: { label: "Australian Border Force — Australia Travel Declaration", url: "https://www.abf.gov.au/entering-and-leaving-australia/australia-travel-declaration" } },
        { h2: "Bahasa pada skrin" },
        {
          p: `Skrin SmartGate ketibaan menggunakan bahasa Inggeris, dengan ${F.smartgateArrivalLanguages} bahasa lain untuk dipilih, termasuk bahasa Cina ringkas dan tradisional, serta bahasa Korea, Jerman, Belanda, Perancis, Itali dan Sepanyol. Skrin SmartGate pelepasan pula tersedia dalam bahasa Inggeris, Jepun, Korea dan Cina (Mandarin).`,
        },
        { h2: "Semasa meninggalkan Australia" },
        {
          p: "Semua pengembara yang memegang pasport sah yang boleh dibaca mesin boleh menggunakan SmartGate pelepasan. Namun, SmartGate tidak boleh digunakan jika teman perjalanan anda memerlukan bantuan untuk mengikut arahan (contohnya bayi atau kanak-kanak kecil).",
        },
        { source: { label: "Australian Border Force — Siapa yang boleh menggunakan SmartGate ketibaan", url: "https://www.abf.gov.au/entering-and-leaving-australia/smartgate/arrivals/who-can-use-smartgates" } },
        { source: { label: "Australian Border Force — SmartGate pelepasan", url: "https://www.abf.gov.au/entering-and-leaving-australia/smartgate/departures" } },
        { source: { label: "Australian Border Force — Kad Penumpang Masuk (Incoming Passenger Card)", url: "https://www.abf.gov.au/entering-and-leaving-australia/crossing-the-border/at-the-border/incoming-passenger-card-(ipc)" } },
      ],
      related: ["arriving-in-australia", "bringing-medicines", "airport-security-liquids"],
      faq: [
        {
          q: "Bolehkah pasport Brunei atau Malaysia digunakan di SmartGate?",
          a: `ABF tidak menerbitkan senarai kewarganegaraan. SmartGate ketibaan dibuka kepada pengembara yang memegang pasport sah, berumur ${F.smartgateMinAge} tahun ke atas dan tinggi sekurang-kurangnya ${F.smartgateMinHeight}, dan ABF juga sedang membuat percubaan untuk membenarkan semua pasport menggunakannya.`,
        },
        {
          q: "Jika menggunakan SmartGate, adakah saya masih perlu mengisi Kad Penumpang Masuk?",
          a: "Ya. Di pintu keluar, anda perlu menyerahkan tiket SmartGate bersama Kad Penumpang Masuk yang telah diisi. Kad itu mesti diisi dalam bahasa Inggeris.",
        },
        {
          q: "Bolehkah kanak-kanak berumur 5 tahun menggunakan SmartGate?",
          a: `Tidak. SmartGate ketibaan memerlukan pengembara berumur ${F.smartgateMinAge} tahun ke atas. Keluarga dengan kanak-kanak yang lebih kecil akan diproses secara manual oleh pegawai.`,
        },
      ],
      checked: CHECKED,
      practical: true,
    },
    {
      slug: "airport-security-liquids",
      enSlug: "airport-security-liquids",
      added: ADDED,
      title: `Peraturan cecair untuk penerbangan dari Australia: prinsip ${F.lagsContainer} dan had serbuk`,
      description: `Bagi penerbangan antarabangsa dari Australia, cecair, aerosol dan gel dalam bagasi kabin mesti diisi dalam bekas ${F.lagsContainer} atau kurang dan dimasukkan ke dalam satu beg lutsinar. Serbuk bukan organik juga dihadkan.`,
      blocks: [
        {
          p: "Australia mengehadkan cecair, aerosol, gel dan sesetengah serbuk dalam bagasi kabin untuk penerbangan antarabangsa. Bagasi daftar masuk dan kebanyakan penerbangan domestik tidak tertakluk kepada sekatan ini.",
        },
        { h2: "Bilakah peraturan ini terpakai" },
        {
          ul: [
            "Apabila meninggalkan Australia dengan penerbangan antarabangsa",
            "Apabila transit melalui Australia ke negara lain",
            "Pada sektor domestik bagi penerbangan yang berlepas dari terminal antarabangsa Australia",
            "Sebelum menaiki pesawat di persinggahan terakhir penerbangan ke Australia",
          ],
        },
        { h2: "Cecair, aerosol dan gel" },
        {
          ul: [
            `Setiap bekas mesti ${F.lagsContainer} (atau 100 g) atau kurang. Bekas yang lebih besar tidak dibenarkan walaupun hanya diisi sebahagian`,
            `Semua bekas mesti dimasukkan ke dalam satu beg plastik lutsinar yang boleh ditutup semula, dengan jumlah panjang keempat-empat sisi tidak melebihi ${F.lagsBagPerimeterCm} cm (contohnya 20 × 20 cm)`,
            "Satu beg bagi setiap penumpang; anda boleh membawa beg bagi orang di bawah jagaan anda (termasuk kanak-kanak)",
            "Tin aerosol mesti mempunyai penutup atau alat pengunci",
          ],
        },
        {
          p: "Sapuan dan makanan lembut juga dikira sebagai cecair atau gel. Senarai rasmi menyebut Vegemite, mentega kacang, madu dan yogurt. Cenderamata seperti ini sering ditahan semasa pemeriksaan keselamatan.",
        },
        { h2: "Serbuk" },
        {
          p: `Serbuk bukan organik, seperti garam, skrub mandian garam, pasir dan sesetengah bedak, mesti diisi dalam bekas ${F.powderLimit} atau kurang, dan jumlah keseluruhan bagi setiap orang juga tidak boleh melebihi ${F.powderLimit}. Serbuk organik seperti susu formula bayi, kopi, serbuk protein, tepung, rempah dan gula tidak dihadkan. Anda mungkin diminta mengeluarkan serbuk secara berasingan semasa pemeriksaan.`,
        },
        { h2: "Pengecualian" },
        {
          ul: [
            "Barangan bayi dalam kuantiti yang munasabah",
            "Ubat preskripsi dan ubat tanpa preskripsi yang diperlukan semasa penerbangan. Anda mungkin perlu menunjukkan bukti, contohnya surat doktor",
            "Peralatan dan kelengkapan perubatan",
          ],
        },
        { h2: "Barangan bebas cukai" },
        {
          p: "Cecair bebas cukai yang dibeli di lapangan terbang mesti kekal di dalam beg asal yang dimeterai dan menunjukkan tanda jika dibuka, bersama bukti pembelian.",
        },
        { source: { label: "Department of Home Affairs (TravelSECURE) — Barang yang boleh dan tidak boleh dibawa", url: "https://www.homeaffairs.gov.au/about-us/what-we-do/travelsecure/security-screening-at-airports/what-you-can-and-cant-bring" } },
      ],
      related: ["tourist-refund-scheme", "bringing-medicines", "arriving-in-australia"],
      faq: [
        {
          q: "Adakah penerbangan domestik di Australia juga mengehadkan cecair?",
          a: "Kebanyakan penerbangan domestik tidak. Namun, sektor domestik bagi penerbangan yang berlepas dari terminal antarabangsa masih tertakluk kepada peraturan ini.",
        },
        {
          q: "Bolehkah Vegemite dibawa dalam bagasi kabin?",
          a: `Hanya dalam bekas ${F.lagsContainer} atau kurang, dan dimasukkan ke dalam beg cecair. Balang yang lebih besar perlu diletakkan dalam bagasi daftar masuk.`,
        },
        {
          q: "Adakah susu formula bayi dihadkan?",
          a: "Susu formula ialah serbuk organik dan tidak dihadkan. Barangan bayi dalam kuantiti yang munasabah juga tidak tertakluk kepada had cecair.",
        },
      ],
      checked: CHECKED,
      practical: true,
    },
    {
      slug: "money-and-tipping",
      enSlug: "money-and-tipping",
      added: ADDED,
      title: "Wang di Australia: tunai, surcaj kad, GST dan tip",
      description: `Harga yang dipaparkan sudah termasuk GST ${F.gstPercent}%, surcaj kad dilarang mulai 1 Oktober 2026, dan tip adalah pilihan. Tunai ${F.cashReportThreshold} atau lebih mesti dilaporkan.`,
      blocks: [
        {
          p: "Australia menggunakan dolar Australia (AUD). Ada beberapa peraturan yang wajar diketahui sebelum membayar, dan salah satunya baru sahaja berubah.",
        },
        { h2: "Harga sudah termasuk cukai" },
        {
          p: `Cukai barang dan perkhidmatan (GST) ialah ${F.gstPercent}%, dan peniaga mesti memaparkan jumlah harga termasuk cukai. Harga yang anda lihat ialah jumlah yang anda bayar di kaunter.`,
        },
        { h2: "Surcaj kad tidak lagi dibenarkan" },
        {
          p: "Mulai 1 Oktober 2026, peniaga tidak boleh lagi mengenakan surcaj bagi pembayaran menggunakan kad Visa, Mastercard, American Express atau eftpos (kad kredit, debit atau prabayar). Sebelum itu, banyak kafe dan teksi mengenakan peratusan tambahan bagi pembayaran kad. Jika anda masih dikenakan surcaj kad sekarang, anda wajar mempersoalkannya.",
        },
        {
          note: "Surcaj hujung minggu dan cuti umum adalah perkara berbeza dan masih dibenarkan. Sesetengah kafe dan restoran mengenakan caj tambahan pada hari Ahad dan cuti umum. Bank pengeluar kad anda juga mungkin mengenakan caj transaksi luar negara; itu urusan antara anda dan bank anda.",
        },
        { h2: "Tip" },
        {
          p: "Tourism Australia menyatakan bahawa tip adalah pilihan dan tidak dijangka dalam kebanyakan situasi. Di restoran yang lebih mewah, memberi kira-kira 10% untuk perkhidmatan yang baik adalah amalan biasa. Tidak memberi tip di kafe atau teksi bukanlah sesuatu yang tidak sopan.",
        },
        { h2: `Tunai ${F.cashReportThreshold} atau lebih mesti dilaporkan` },
        {
          p: `Tiada had jumlah wang yang boleh dibawa masuk atau keluar dari Australia. Namun, jika tunai serta instrumen seperti cek kembara, cek dan kiriman wang (dalam apa jua mata wang) yang anda bawa bernilai keseluruhan ${F.cashReportThreshold} atau lebih, anda mesti melaporkannya semasa ketibaan dan pelepasan.`,
        },
        {
          ul: [
            "Laporkan melalui borang dalam talian AUSTRAC sebelum melalui kastam, dan simpan resitnya",
            "Jika tidak dapat menggunakan borang dalam talian, minta borang bercetak daripada pegawai sempadan atau polis",
            "Soalan 5 pada Kad Penumpang Masuk juga bertanyakan perkara yang sama",
            "Laporan ini percuma. Membahagikan tunai kepada teman perjalanan supaya tidak melebihi had adalah menyalahi undang-undang",
          ],
        },
        { source: { label: "AUSTRAC — Membawa wang merentasi sempadan antarabangsa", url: "https://www.austrac.gov.au/individuals/moving-money-across-international-borders" } },
        { source: { label: "ACCC (Australian Competition and Consumer Commission) — Surcaj kad", url: "https://www.accc.gov.au/consumers/pricing/card-surcharges" } },
        { source: { label: "Tourism Australia — Fakta utama tentang Australia", url: "https://www.australia.com/en/facts-and-planning/about-australia/key-facts-about-australia.html" } },
      ],
      related: ["tourist-refund-scheme", "phones-and-sim-cards", "public-holidays"],
      faq: [
        {
          q: `Adakah membawa lebih daripada ${F.cashReportThreshold} ke Australia menyalahi undang-undang?`,
          a: `Tidak. Tiada had. Tunai dan instrumen seumpamanya yang bernilai keseluruhan ${F.cashReportThreshold} atau lebih hanya perlu dilaporkan.`,
        },
        {
          q: "Bolehkah kedai masih mengenakan surcaj bagi pembayaran kad?",
          a: "Mulai 1 Oktober 2026, tidak bagi kad Visa, Mastercard, American Express dan eftpos. Surcaj hujung minggu dan cuti umum adalah perkara berbeza dan masih dibenarkan.",
        },
        {
          q: "Perlukah saya memberi tip di Australia?",
          a: "Terpulang kepada anda. Di restoran yang lebih mewah, memberi kira-kira 10% adalah biasa; dalam situasi lain, tip biasanya tidak dijangka.",
        },
      ],
      checked: CHECKED,
      practical: true,
    },
    {
      slug: "tourist-refund-scheme",
      enSlug: "tourist-refund-scheme",
      added: ADDED,
      title: `Tourist Refund Scheme (TRS) Australia: tuntut semula GST semasa berlepas (${F.trsMinSpend} atau lebih)`,
      description: `Belanjakan ${F.trsMinSpend} atau lebih di peniaga yang sama dalam tempoh ${F.trsDays} hari sebelum berlepas, bawa barangan bersama anda, dan buat tuntutan di lapangan terbang sekurang-kurangnya ${F.trsCutoffMinutes} minit sebelum berlepas.`,
      blocks: [
        {
          p: "Pengembara boleh menuntut semula GST bagi barangan yang dibeli di Australia dan dibawa bersama semasa berlepas. Bagi wain, Wine Equalisation Tax (WET) juga boleh dituntut. Skim ini dikenali sebagai Tourist Refund Scheme (TRS) dan dikendalikan oleh Australian Border Force di lapangan terbang pada hari anda berlepas.",
        },
        { h2: "Syarat" },
        {
          ul: [
            `Berbelanja ${F.trsMinSpend} atau lebih (termasuk GST) di peniaga yang sama (ABN yang sama). Boleh terdiri daripada beberapa invois daripada peniaga yang sama`,
            `Barangan dibeli dalam tempoh ${F.trsDays} hari sebelum anda meninggalkan Australia`,
            "Memegang invois cukai asal. Invois bernilai AUD 1,000 atau lebih mesti mencatatkan nama anda",
            "Membawa barangan bersama anda semasa berlepas. Barangan yang dipos atau dihantar melalui kargo tidak layak",
          ],
        },
        { h2: "Membuat tuntutan di lapangan terbang" },
        {
          p: `Pada hari berlepas, sekurang-kurangnya ${F.trsCutoffMinutes} minit sebelum waktu berlepas yang dijadualkan, pergi ke kaunter TRS dengan pasport, pas masuk pesawat, barangan dan invois asal. ABF mencadangkan anda tiba ${F.trsArriveMinutes} minit sebelum berlepas kerana barisan pada waktu puncak boleh mengambil masa selama itu.`,
        },
        {
          ul: [
            "Tuntutan tidak boleh dibuat dalam talian, sebelum hari berlepas, atau di lapangan terbang domestik",
            "Bayaran balik tidak diberikan secara tunai. Wang akan dikreditkan ke kad kredit (Amex, Diners, JCB, Mastercard, UnionPay atau Visa) atau akaun bank Australia, biasanya dalam tempoh 60 hari",
            "Aplikasi rasmi TRS boleh menyimpan butiran dan invois anda sebagai kod QR untuk mempercepatkan barisan, tetapi tidak menggantikan tuntutan di kaunter",
          ],
        },
        { h2: "Perkara yang tidak layak dituntut" },
        {
          ul: [
            "Perkhidmatan seperti penginapan, lawatan, teksi dan kereta sewa",
            "Barangan yang telah digunakan sepenuhnya atau sebahagiannya di Australia, termasuk makanan, minuman, minyak wangi dan makanan tambahan kesihatan",
            "Minuman beralkohol selain wain dengan kandungan alkohol 22% atau kurang, serta tembakau",
            "Kad hadiah dan baucar, serta barangan yang dipos atau dihantar pulang melalui kargo",
          ],
        },
        { source: { label: "Australian Border Force — Tourist Refund Scheme", url: "https://www.abf.gov.au/entering-and-leaving-australia/tourist-refund-scheme" } },
        { source: { label: "Australian Border Force — Cara membuat tuntutan", url: "https://www.abf.gov.au/entering-and-leaving-australia/tourist-refund-scheme/making-the-claim" } },
      ],
      related: ["money-and-tipping", "airport-security-liquids", "arriving-in-australia"],
      faq: [
        {
          q: `Bolehkah saya menggabungkan resit dari kedai berlainan untuk mencapai ${F.trsMinSpend}?`,
          a: `Tidak. ${F.trsMinSpend} mesti dibelanjakan di peniaga yang sama (ABN yang sama), tetapi boleh dipecahkan kepada beberapa invois daripada peniaga tersebut.`,
        },
        {
          q: "Bolehkah saya menerima bayaran balik secara tunai?",
          a: "Tidak. Bayaran balik akan dikreditkan ke kad kredit atau akaun bank Australia.",
        },
        {
          q: "Bilakah masa terakhir untuk membuat tuntutan?",
          a: `Sekurang-kurangnya ${F.trsCutoffMinutes} minit sebelum waktu berlepas yang dijadualkan. ABF mencadangkan anda tiba di kaunter TRS ${F.trsArriveMinutes} minit sebelum berlepas.`,
        },
      ],
      checked: CHECKED,
      practical: true,
    },
    {
      slug: "healthcare-for-visitors",
      enSlug: "healthcare-for-visitors",
      added: ADDED,
      title: "Rawatan kesihatan di Australia: pengembara dari Brunei dan Malaysia perlu insurans perjalanan",
      description: `Brunei dan Malaysia tiada perjanjian penjagaan kesihatan timbal balik dengan Australia, jadi kos rawatan ditanggung sepenuhnya sendiri dan insurans disyorkan. Hanya ${F.rhcaCountries} negara mempunyai perjanjian ini.`,
      blocks: [
        {
          p: "Kesimpulannya dahulu: Brunei dan Malaysia tidak mempunyai Reciprocal Health Care Agreement (RHCA) dengan Australia. Jika anda berjumpa doktor, dimasukkan ke hospital atau menggunakan ambulans di Australia, anda perlu membayar kos sepenuhnya kecuali jika anda diinsuranskan. Department of Home Affairs menyatakannya dengan jelas: anda bertanggungjawab secara peribadi ke atas semua kos penjagaan kesihatan anda di Australia, dan jabatan itu mengesyorkan insurans kesihatan.",
        },
        { h2: "Semak insurans sebelum berlepas" },
        {
          ul: [
            "Dapatkan insurans perubatan perjalanan yang meliputi Australia sebelum berlepas",
            "Department of Home Affairs mengesyorkan insurans; sila rujuk VEVO atau surat kelulusan visa anda untuk syarat visa anda sendiri",
            "Tanpa insurans, kos hospital, ambulans dan doktor perlu dibayar sepenuhnya sendiri",
          ],
        },
        { h2: "Sistem kesihatan awam Australia (Medicare) adalah untuk penduduk" },
        {
          p: `Medicare, sistem kesihatan awam Australia, direka untuk penduduk. Pengembara pada dasarnya membayar kos rawatan sendiri, kecuali mereka yang datang dari negara yang mempunyai RHCA dengan Australia. Hanya ${F.rhcaCountries} negara yang mempunyai perjanjian ini: Belgium, Finland, Ireland, Itali, Malta, Belanda, New Zealand, Norway, Slovenia, Sweden dan United Kingdom.`,
        },
        {
          note: "Brunei dan Malaysia tidak termasuk dalam senarai ini. Jerman, Perancis, Sepanyol, Austria, Switzerland, Korea Selatan, China dan Taiwan juga tiada perjanjian. Pengembara dari negara-negara ini perlu membayar sepenuhnya kos hospital, ambulans atau doktor kecuali jika mereka diinsuranskan.",
        },
        { h2: "Perkara yang diliputi oleh perjanjian (sebagai rujukan)" },
        {
          p: "Maklumat berikut hanya terpakai kepada pengembara dari negara yang mempunyai perjanjian, dan tidak terpakai kepada pemegang pasport Brunei atau Malaysia. Ia disenaraikan untuk membantu anda memahami sistem ini.",
        },
        {
          ul: [
            "Rawatan di luar hospital yang perlu dari segi perubatan (contohnya lawatan ke doktor am atau GP)",
            "Rawatan yang perlu dari segi perubatan sebagai pesakit awam di hospital awam, sama ada pesakit dalam atau pesakit luar",
            "Sesetengah ubat preskripsi di bawah PBS (Pharmaceutical Benefits Scheme) pada kadar umum",
          ],
        },
        {
          p: "Pengembara dari Ireland (dan New Zealand) hanya dilindungi untuk rawatan hospital awam dan ubat PBS, tidak termasuk lawatan GP. Mereka tidak perlu mendaftar dengan Medicare, sebaliknya perlu meminta kakitangan hospital atau farmasi merawat mereka di bawah perjanjian tersebut.",
        },
        { h2: "Perkara yang tidak diliputi" },
        {
          ul: [
            "Rawatan sebagai pesakit persendirian, sama ada di hospital awam atau swasta",
            "Datang ke Australia semata-mata untuk mendapatkan rawatan perubatan",
            "Apa-apa yang tidak perlu dari segi perubatan",
          ],
        },
        { h2: "Tempoh perlindungan perjanjian" },
        {
          ul: [
            "Itali dan Malta: sehingga 6 bulan dari tarikh ketibaan, atau sehingga visa tamat jika lebih awal",
            "United Kingdom dan Ireland: sehingga visa tamat",
            "Belanda, Belgium, Norway dan Slovenia: sehingga insurans negara asal, EHIC atau visa tamat, mengikut mana yang lebih awal",
          ],
        },
        { h2: "Mendaftar dengan Medicare" },
        {
          p: "Pengembara dari negara yang mempunyai perjanjian (selain Ireland dan New Zealand) boleh mendaftar dengan Medicare dan menerima kad Medicare berwarna kuning. Anda memerlukan pasport, visa dan bukti perlindungan di negara asal, biasanya EHIC (atau GHIC bagi penduduk UK) atau kad insurans kesihatan negara. Jika anda hanya berada di Australia untuk tempoh singkat dan tidak memerlukan rawatan, tidak perlu mendaftar. Rawatan yang diterima sebelum mendaftar mungkin masih dilindungi selepas anda mendaftar.",
        },
        { source: { label: "Services Australia — Reciprocal Health Care Agreements", url: "https://www.servicesaustralia.gov.au/reciprocal-health-care-agreements" } },
        { source: { label: "Services Australia — Melawat Australia (Visiting Australia)", url: "https://www.servicesaustralia.gov.au/visiting-australia" } },
        { source: { label: "Department of Home Affairs — eVisitor (subclass 651): insurans kesihatan", url: F.officialUrl } },
      ],
      related: ["bringing-medicines", "emergency-and-safety", "arriving-in-australia"],
      faq: [
        {
          q: "Adakah Brunei atau Malaysia mempunyai perjanjian penjagaan kesihatan timbal balik dengan Australia?",
          a: "Tidak. Brunei dan Malaysia tidak mempunyai Reciprocal Health Care Agreement (RHCA) dengan Australia. Pengembara dari kedua-dua negara ini wajar mendapatkan insurans perubatan perjalanan.",
        },
        {
          q: "Adakah insurans wajib untuk ETA?",
          a: "Department of Home Affairs mengesyorkannya dan menyatakan bahawa anda bertanggungjawab secara peribadi ke atas semua kos penjagaan kesihatan anda di Australia. Sila rujuk VEVO atau surat kelulusan visa anda untuk syarat visa anda sendiri.",
        },
        {
          q: "Pengembara dari negara manakah yang boleh menggunakan Medicare?",
          a: `Hanya dari ${F.rhcaCountries} negara yang mempunyai perjanjian dengan Australia: Belgium, Finland, Ireland, Itali, Malta, Belanda, New Zealand, Norway, Slovenia, Sweden dan United Kingdom, dan perlindungannya pun terhad.`,
        },
      ],
      checked: CHECKED,
      practical: true,
    },
    {
      slug: "bringing-medicines",
      enSlug: "bringing-medicines",
      added: ADDED,
      title: `Membawa ubat ke Australia: peraturan bekalan ${F.medicineSupplyMonths} bulan`,
      description: `Ubat untuk kegunaan sendiri sehingga bekalan ${F.medicineSupplyMonths} bulan, dalam bungkusan asal, bersama preskripsi atau surat doktor, dan diisytiharkan semasa ketibaan. Sesetengah ubat dilarang.`,
      blocks: [
        {
          p: "Di bawah \"pengecualian pengembara\" (traveller's exemption), Australia membenarkan pengembara membawa ubat untuk kegunaan sendiri tanpa permit, dengan syarat mematuhi syarat-syaratnya. Pengecualian ini juga meliputi ubat ahli keluarga terdekat yang melancong bersama anda.",
        },
        { h2: "Syarat" },
        {
          ul: [
            `Tidak melebihi bekalan ${F.medicineSupplyMonths} bulan`,
            "Simpan ubat dalam bungkusan asal bersama label farmasi jika boleh",
            "Bawa preskripsi atau surat doktor yang menyatakan nama ubat dan dosnya",
            "Isytiharkan semua ubat kepada Australian Border Force semasa ketibaan",
            "Jangan berikan atau jual ubat anda kepada orang lain, dan bawa pulang baki ubat semasa berlepas",
          ],
        },
        { h2: "Ubat tahan sakit yang kuat, ubat ADHD dan pil tidur" },
        {
          p: "Office of Drug Control menyatakan bahawa ubat preskripsi seperti morfin, oxycodone, methadone, methylphenidate, Adderall dan benzodiazepine diliputi oleh pengecualian pengembara, dengan syarat disertakan preskripsi atau surat doktor. Sebarang ubat yang mengandungi codeine, walau apa pun kekuatannya, juga memerlukan preskripsi atau surat doktor.",
        },
        { h2: "Ubat yang tidak boleh dibawa" },
        {
          ul: [
            "Ubat pengguguran seperti mifepristone (RU486)",
            "Yohimbe (yohimbine)",
            "Aminophenazone, aminopyrine, dipyrone (metamizole)",
            "Amygdalin (laetrile)",
          ],
        },
        { h2: "Jika ubat anda habis" },
        {
          p: "Berjumpa doktor (GP) di Australia untuk mendapatkan preskripsi Australia. Menghantar ubat dari luar negara adalah sangat terhad: ubat preskripsi memerlukan preskripsi Australia yang sah, setiap bungkusan tidak boleh melebihi bekalan 3 bulan, dan ubat terkawal serta vape tidak boleh dipos sama sekali.",
        },
        { source: { label: "Therapeutic Goods Administration (TGA) — Membawa ubat ke Australia", url: "https://www.tga.gov.au/resources/consumer-information-and-resources/travelling-medicines-and-medical-devices/entering-australia" } },
        { source: { label: "Office of Drug Control — Melancong ke Australia dengan ubat", url: "https://www.odc.gov.au/travellers/travelling-or-australia-medicines-and-medical-devices" } },
        { source: { label: "TGA — Personal Importation Scheme", url: "https://www.tga.gov.au/products/unapproved-therapeutic-goods/access-pathways/personal-importation-scheme" } },
      ],
      related: ["healthcare-for-visitors", "airport-security-liquids", "smoking-vaping-and-alcohol"],
      faq: [
        {
          q: "Berapa banyak ubat yang boleh dibawa ke Australia?",
          a: `Sehingga bekalan ${F.medicineSupplyMonths} bulan, untuk kegunaan sendiri atau ahli keluarga terdekat yang melancong bersama.`,
        },
        {
          q: "Bolehkah saya membawa ubat ADHD?",
          a: "Ubat seperti methylphenidate dan Adderall diliputi oleh pengecualian pengembara, dengan syarat anda membawa preskripsi atau surat doktor dan mengisytiharkannya.",
        },
        {
          q: "Bolehkah keluarga saya menghantar ubat dari Brunei atau Malaysia ke Australia?",
          a: "Hanya di bawah syarat yang ketat. Ubat preskripsi memerlukan preskripsi Australia yang sah, dan ubat terkawal tidak boleh dipos.",
        },
      ],
      checked: CHECKED,
      practical: true,
    },
    {
      slug: "smoking-vaping-and-alcohol",
      enSlug: "smoking-vaping-and-alcohol",
      added: ADDED,
      title: "Rokok, vape dan alkohol di Australia: peraturan yang sering terlepas pandang",
      description: `Vape hanya dijual di farmasi, dan pengembara boleh membawa ${F.vapeDevices} peranti untuk rawatan diri sendiri. Umur minimum minum alkohol ialah ${F.legalAge} tahun, dan merokok dilarang di tempat awam tertutup.`,
      blocks: [
        {
          p: "Australia mengawal vape sebagai barangan terapeutik (therapeutic goods), bukan sebagai barangan pengguna biasa. Ramai pengembara terkejut dengan perkara ini.",
        },
        { h2: "Vape" },
        {
          ul: [
            "Vape hanya boleh dijual oleh farmasi yang mengambil bahagian. Kedai tembakau, kedai vape dan kedai serbaneka tidak boleh menjual sebarang vape, sama ada mengandungi nikotin atau tidak",
            `Orang dewasa berumur ${F.legalAge} tahun ke atas mungkin boleh membeli vape dengan kepekatan nikotin 20 mg/mL atau kurang di farmasi tanpa preskripsi, jika dibenarkan oleh undang-undang negeri. Anda perlu menunjukkan dokumen pengenalan, pembelian dihadkan kepada bekalan sebulan setiap kali, dan hanya perisa pudina, mentol atau tembakau`,
            "Walaupun dengan preskripsi, anda tidak boleh memesan vape dari laman web luar negara untuk kegunaan sendiri",
            "Sesetengah negeri melarang pemilikan vape bernikotin tanpa preskripsi",
          ],
        },
        { h2: "Membawa vape ke Australia" },
        {
          p: `Pengembara yang tiba melalui udara atau laut boleh membawa sehingga ${F.vapeDevices} peranti vape, ${F.vapeAccessories} aksesori (kartrij, kapsul atau pod) dan ${F.vapeLiquid} cecair vape. Menurut TGA, barangan ini mesti untuk rawatan pengembara itu sendiri, atau untuk rawatan orang di bawah jagaannya yang menaiki penerbangan atau kapal yang sama. Pegawai sempadan boleh merampasnya jika mengesyaki import haram.`,
        },
        { h2: "Merokok" },
        {
          p: `Menjual tembakau kepada sesiapa yang berumur bawah ${F.legalAge} tahun adalah menyalahi undang-undang. Semua negeri dan wilayah melarang merokok di tempat awam tertutup, termasuk pengangkutan awam, pejabat, pusat beli-belah, pawagam dan lapangan terbang. Peraturan bagi tempat terbuka seperti kawasan makan luar, pantai dan taman permainan berbeza mengikut negeri. Kuantiti tembakau bebas cukai juga dihadkan.`,
        },
        { h2: "Alkohol" },
        {
          ul: [
            `Anda mesti berumur ${F.legalAge} tahun ke atas untuk membeli alkohol atau minum di premis berlesen`,
            "Tempat terbuka yang membenarkan minum alkohol ditentukan oleh kerajaan negeri dan kerajaan tempatan. Banyak tempat awam merupakan zon larangan alkohol",
            `Had memandu dalam keadaan mabuk ialah kepekatan alkohol dalam darah ${F.bacLimit}. Bagi pemandu lesen belajar dan lesen percubaan, hadnya ialah sifar`,
          ],
        },
        { source: { label: "TGA — Vape: maklumat untuk individu", url: "https://www.tga.gov.au/products/unapproved-therapeutic-goods/therapeutic-vaping-goods/vaping-hub/vapes-information-individuals-and-patients" } },
        { source: { label: "Department of Health — Undang-undang merokok dan tembakau di Australia", url: "https://www.health.gov.au/topics/smoking-vaping-and-tobacco/about-smoking/laws-in-australia" } },
        { source: { label: "Department of Health — Undang-undang alkohol di Australia", url: "https://www.health.gov.au/topics/alcohol/about-alcohol/alcohol-laws-in-australia" } },
      ],
      related: ["bringing-medicines", "driving-in-australia", "emergency-and-safety"],
      faq: [
        {
          q: "Bolehkah saya membeli vape di kedai serbaneka di Australia?",
          a: "Tidak. Vape hanya boleh dijual oleh farmasi yang mengambil bahagian, dan peruncit lain yang menjual sebarang vape melanggar undang-undang.",
        },
        {
          q: "Berapa banyak vape yang boleh dibawa ke Australia?",
          a: `Sehingga ${F.vapeDevices} peranti vape, ${F.vapeAccessories} aksesori dan ${F.vapeLiquid} cecair vape, hanya untuk rawatan anda sendiri atau orang di bawah jagaan anda yang melancong bersama.`,
        },
        {
          q: "Pada umur berapakah seseorang boleh minum alkohol di Australia?",
          a: `${F.legalAge} tahun. Anda mesti berumur ${F.legalAge} tahun ke atas untuk membeli alkohol atau minum di premis berlesen.`,
        },
      ],
      checked: CHECKED,
      practical: true,
    },
    {
      slug: "emergency-and-safety",
      enSlug: "emergency-and-safety",
      added: ADDED,
      title: `Nombor kecemasan Australia: ${F.emergency}, ${F.emergencyMobile}, dan mengapa 911 tidak berfungsi`,
      description: `Untuk polis, bomba dan ambulans, dail ${F.emergency}; dari telefon bimbit, ${F.emergencyMobile} juga boleh digunakan. Panggilan 911 tidak disambungkan. Laporan polis bukan kecemasan: ${F.policeAssistance}. Jurubahasa disediakan jika anda tidak boleh berbahasa Inggeris.`,
      blocks: [
        {
          p: `Triple Zero (${F.emergency}) ialah nombor kecemasan Australia untuk menghubungi polis, bomba dan ambulans dalam situasi yang mengancam nyawa atau memerlukan tindakan segera. Panggilan adalah percuma dari talian tetap, telefon bimbit, telefon awam atau telefon satelit.`,
        },
        { h2: "Nombor telefon" },
        {
          ul: [
            `${F.emergency}: polis, bomba dan ambulans`,
            `${F.emergencyMobile}: hanya dari telefon bimbit; disambungkan ke perkhidmatan ${F.emergency} yang sama dan tidak lebih diutamakan daripada ${F.emergency}`,
            `${F.policeAssistance}: Police Assistance Line, untuk urusan polis yang bukan kecemasan`,
            `${F.ses}: State Emergency Service, untuk bantuan banjir, ribut dan tsunami yang tidak mengancam nyawa`,
            `Jangan dail 911. Panggilan ke 911 tidak akan disambungkan ke ${F.emergency}`,
          ],
        },
        { h2: "Jika anda tidak boleh berbahasa Inggeris" },
        {
          p: `Dail ${F.emergency}, sebut "police" (polis), "fire" (bomba) atau "ambulance" (ambulans), dan jangan letakkan telefon. Jurubahasa akan disediakan.`,
        },
        { h2: "Telefon bimbit dan liputan" },
        {
          ul: [
            `Jika rangkaian penyedia anda tiada liputan, telefon anda akan menggunakan rangkaian lain yang tersedia secara automatik untuk mendail ${F.emergency}, walaupun tanpa kad SIM`,
            `Jika tiada liputan daripada mana-mana rangkaian, ${F.emergency} tidak boleh didail dari telefon bimbit. Kawasan pedalaman Australia yang luas langsung tiada liputan`,
            `${F.emergency} tidak boleh dihubungi melalui SMS`,
            "Jika panggilan tidak bersambung dalam kira-kira 5 saat, letakkan telefon dan dail semula",
          ],
        },
        {
          note: `Rangkaian 3G Australia telah ditutup. Telefon 3G dan sesetengah telefon 4G yang lebih lama, terutamanya yang dibeli di luar negara, mungkin tidak dapat mendail ${F.emergency}. Pihak berkuasa menasihatkan agar tidak menguji dengan benar-benar mendail ${F.emergency}, sebaliknya bertanya kepada penyedia perkhidmatan telefon anda.`,
        },
        { source: { label: "Department of Infrastructure — Triple Zero (000)", url: "https://www.infrastructure.gov.au/media-communications/phone/triple-zero" } },
        { source: { label: "ACMA (Australian Communications and Media Authority) — Penutupan rangkaian 3G", url: "https://www.acma.gov.au/3g-network-switch" } },
      ],
      related: ["healthcare-for-visitors", "phones-and-sim-cards", "driving-in-australia"],
      faq: [
        {
          q: "Adakah 911 berfungsi di Australia?",
          a: `Tidak. Panggilan ke 911 tidak disambungkan. Dail ${F.emergency}, atau ${F.emergencyMobile} dari telefon bimbit.`,
        },
        {
          q: `Bolehkah saya mendail ${F.emergency} tanpa kad SIM Australia?`,
          a: `Boleh, selagi ada liputan daripada mana-mana rangkaian. Walaupun tanpa kad SIM yang boleh digunakan, telefon akan menyambung ke rangkaian yang tersedia untuk mendail ${F.emergency}.`,
        },
        {
          q: `Bolehkah saya menghantar SMS kepada ${F.emergency}?`,
          a: `Tidak. ${F.emergency} tidak boleh dihubungi melalui SMS.`,
        },
      ],
      checked: CHECKED,
      practical: true,
    },
    {
      slug: "phones-and-sim-cards",
      enSlug: "phones-and-sim-cards",
      added: ADDED,
      title: "Telefon bimbit dan kad SIM di Australia: semakan identiti dan penutupan 3G",
      description:
        "Pengaktifan kad SIM prabayar Australia memerlukan semakan identiti, dan pasport atas nama anda sendiri sudah memadai. Sebelum membeli, pastikan telefon anda boleh menggunakan rangkaian 4G/5G Australia.",
      blocks: [
        {
          p: "Anda boleh menggunakan perayauan antarabangsa nombor telefon dari negara anda, atau membeli kad SIM prabayar Australia. Jika membeli kad SIM tempatan, terdapat dua perkara yang berbeza daripada banyak negara: semakan identiti, dan rangkaian 3G yang telah dihentikan.",
        },
        { h2: "Semakan identiti" },
        {
          p: "Mengikut undang-undang, penyedia perkhidmatan telekomunikasi mesti mengumpul nama, tarikh lahir dan alamat anda serta menyemak identiti anda sebelum mengaktifkan perkhidmatan mudah alih prabayar. Pasport yang dikeluarkan atas nama anda sendiri merupakan salah satu dokumen yang diterima, dan ia tidak perlu pasport Australia. Dokumen itu mesti masih sah.",
        },
        {
          p: "Penyedia juga boleh menyemak identiti melalui cara lain, seperti semakan dokumen kerajaan, akaun sedia ada, transaksi kad atau perkhidmatan identiti digital (Digital ID) yang diiktiraf. Cara sebenar setiap penyedia melakukannya, sama ada di kedai atau dalam talian, ditentukan oleh penyedia itu sendiri.",
        },
        { h2: "Semak telefon anda terlebih dahulu" },
        {
          p: "Rangkaian 3G Australia telah ditutup. Telefon yang hanya menyokong 3G tidak boleh digunakan langsung, dan sesetengah telefon 4G yang bergantung pada 3G untuk panggilan suara juga tidak dapat membuat panggilan atau menghubungi perkhidmatan kecemasan. Telefon 4G yang lebih lama dan telefon yang dibeli di luar negara paling berisiko. Penyedia tidak boleh mengaktifkan perkhidmatan bagi telefon yang didapati tidak dapat mendail Triple Zero (000).",
        },
        {
          ul: [
            "Sebelum membayar, minta penyedia mengesahkan bahawa model telefon anda boleh menggunakan rangkaian 4G/5G mereka dan menyokong panggilan VoLTE",
            "Jangan uji panggilan kecemasan dengan mendail 000",
          ],
        },
        {
          note: "Pihak berkuasa (ACMA) akan mengkaji semula peraturan semakan identiti bagi perkhidmatan prabayar pada tahun 2026. Namun, prinsip asasnya, iaitu identiti mesti disemak dan pasport boleh digunakan, telah dilaksanakan selama bertahun-tahun.",
        },
        { source: { label: "ACMA — Semakan identiti bagi telefon bimbit prabayar", url: "https://www.acma.gov.au/id-checks-prepaid-mobiles" } },
        { source: { label: "Federal Register of Legislation — Identity Checks for Prepaid Mobile Carriage Services Determination 2017", url: "https://www.legislation.gov.au/F2017L00399/latest/text" } },
        { source: { label: "ACMA — Memastikan telefon bimbit boleh mendail 000 selepas penutupan 3G", url: "https://www.acma.gov.au/ensuring-mobiles-can-reach-000-after-3g-shutdown" } },
      ],
      related: ["emergency-and-safety", "power-plugs", "money-and-tipping"],
      faq: [
        {
          q: "Bolehkah saya membeli kad SIM Australia dengan pasport Brunei atau Malaysia?",
          a: "Boleh. Pasport yang dikeluarkan atas nama anda sendiri merupakan dokumen identiti yang diterima untuk mengaktifkan perkhidmatan prabayar. Dokumen itu mesti masih sah.",
        },
        {
          q: "Adakah telefon yang saya gunakan di negara saya boleh digunakan di Australia?",
          a: "Kebanyakan telefon yang lebih baharu boleh digunakan, tetapi rangkaian 3G telah ditutup. Telefon 4G yang lebih lama dan sesetengah telefon yang dibeli di luar negara mungkin tidak dapat membuat panggilan atau mendail 000. Minta penyedia menyemak model telefon anda.",
        },
      ],
      checked: CHECKED,
      practical: true,
    },
    {
      slug: "power-plugs",
      enSlug: "power-plugs",
      added: ADDED,
      title: `Palam dan voltan di Australia: palam Type I, ${F.voltage} ${F.frequency}`,
      description: `Australia menggunakan palam dengan dua pin leper berbentuk V terbalik (Type I), dengan voltan ${F.voltage} dan ${F.frequency}. Semak label pengecas anda sebelum memasangnya.`,
      blocks: [
        {
          p: "Soket di Australia menggunakan palam dengan dua pin logam leper yang disusun dalam bentuk V terbalik, kadangkala dengan pin ketiga di tengah. Tourism Australia menyebutnya palam \"Type 1\", dan di peringkat antarabangsa ia biasanya dilabel sebagai Type I. Jika bentuk palam anda berbeza, ia tidak boleh dipasang tanpa penyesuai.",
        },
        { h2: "Voltan" },
        {
          p: `Bekalan elektrik ialah ${F.voltage}, ${F.frequency} (Tourism Australia juga menyenaraikan julat 220–240 V). Kebanyakan pengecas telefon dan komputer riba berlabel 100–240 V dan hanya memerlukan penyesuai. Semak labelnya: jika tidak meliputi 230 V, anda memerlukan penukar voltan, bukan sekadar penyesuai.`,
        },
        { h2: "Apa yang perlu disediakan" },
        {
          ul: [
            "Penyesuai Type I, atau penyesuai universal",
            "Penukar voltan hanya diperlukan bagi peralatan yang tidak menyokong 230 V",
          ],
        },
        { source: { label: "Tourism Australia — Petua berguna untuk melancong ke Australia", url: "https://www.australia.com/en-us/facts-and-planning/about-australia/useful-tips.html" } },
        { source: { label: "Tourism Australia — Senarai barang untuk dibawa ke Australia", url: "https://www.australia.com/en/facts-and-planning/planning-tools/ultimate-australia-packing-list.html" } },
      ],
      related: ["phones-and-sim-cards", "money-and-tipping", "arriving-in-australia"],
      faq: [
        {
          q: "Adakah saya memerlukan penyesuai di Australia?",
          a: "Ya, jika palam anda bukan jenis Australia yang mempunyai dua pin leper berbentuk V terbalik.",
        },
        {
          q: "Adakah saya memerlukan penukar voltan?",
          a: `Hanya bagi peralatan yang tidak menyokong ${F.voltage}. Pengecas berlabel 100–240 V hanya memerlukan penyesuai.`,
        },
      ],
      checked: CHECKED,
      practical: true,
    },
    {
      slug: "public-holidays",
      enSlug: "public-holidays",
      added: ADDED,
      title: "Cuti umum Australia 2026–2027: tarikh mengikut negeri",
      description:
        "Cuti umum di Australia ditetapkan oleh setiap negeri dan wilayah. Tarikh yang sama di seluruh negara, tarikh yang berbeza mengikut negeri, dan kesannya terhadap perjalanan anda.",
      blocks: [
        {
          p: "Australia tidak mempunyai satu senarai cuti umum kebangsaan. Setiap negeri dan wilayah menetapkan cuti umumnya sendiri, dan memutuskan sendiri sama ada cuti gantian diberikan apabila cuti jatuh pada hujung minggu. Tarikh di bawah diambil daripada Fair Work Ombudsman, pihak berkuasa tempat kerja persekutuan.",
        },
        { h2: "Baki cuti umum tahun 2026" },
        {
          ul: [
            "25 Disember (Jumaat): Hari Krismas (seluruh negara)",
            "26 Disember (Sabtu): Boxing Day (di South Australia, cuti Proclamation Day)",
            "28 Disember (Isnin): cuti gantian Boxing Day di kebanyakan negeri dan wilayah; di Tasmania, Boxing Day itu sendiri ditetapkan pada hari ini",
          ],
        },
        { h2: "2027: tarikh yang sama di seluruh negara" },
        {
          ul: [
            "1 Januari (Jumaat): Hari Tahun Baharu",
            "26 Januari (Selasa): Australia Day",
            "26 Mac (Jumaat): Good Friday",
            "29 Mac (Isnin): Easter Monday",
            "25 Disember (Sabtu): Hari Krismas, dengan cuti gantian pada 27 Disember (Isnin)",
          ],
        },
        { h2: "2027: tarikh yang berbeza mengikut negeri" },
        {
          ul: [
            "Easter Saturday (27 Mac) dan Easter Sunday (28 Mac) tidak disenaraikan sebagai cuti di Tasmania; Western Australia tidak menyenaraikan Easter Saturday",
            "Anzac Day jatuh pada 25 April (Ahad). New South Wales dan Western Australia memberikan cuti tambahan pada 26 April (Isnin); Australian Capital Territory, Northern Territory dan Queensland bercuti pada 26 April (Isnin) sebagai ganti; South Australia, Tasmania dan Victoria hanya bercuti pada hari Ahad itu",
            "King's Birthday jatuh pada 14 Jun (Isnin) di kebanyakan negeri, tetapi pada 27 September (Isnin) di Western Australia dan 4 Oktober (Isnin) di Queensland",
            "Labour Day jatuh pada bulan Mac (Western Australia, Victoria, Tasmania), Mei (Queensland, Northern Territory) atau Oktober (New South Wales, Australian Capital Territory, South Australia)",
            "Boxing Day jatuh pada 26 Disember (Ahad), dengan cuti gantian pada 28 Disember (Selasa) di kebanyakan tempat; di Tasmania, Boxing Day ditetapkan pada 28 Disember (Selasa)",
          ],
        },
        {
          note: "Tarikh tahun 2027 adalah seperti yang diterbitkan lebih awal oleh Fair Work Ombudsman. Hari Jumaat sebelum AFL Grand Final di Victoria belum ditetapkan. Sesetengah cuti yang hanya terpakai di kawasan atau bandar tertentu (contohnya show day) tidak disenaraikan.",
        },
        { h2: "Kesan kepada pengembara" },
        {
          p: "Bank dan pejabat kerajaan ditutup. Di bandar, banyak kedai, kafe dan restoran tetap dibuka, tetapi kadangkala surcaj cuti umum dikenakan pada bil. Pengangkutan awam biasanya beroperasi mengikut jadual yang dikurangkan. Cuti panjang serta cuti musim panas dari Krismas hingga Januari ialah musim puncak pelancongan domestik di Australia, jadi tempah penginapan dan kereta sewa lebih awal.",
        },
        { source: { label: "Fair Work Ombudsman — Cuti umum 2026", url: "https://www.fairwork.gov.au/employment-conditions/public-holidays/2026-public-holidays" } },
        { source: { label: "Fair Work Ombudsman — Cuti umum 2027", url: "https://www.fairwork.gov.au/employment-conditions/public-holidays/2027-public-holidays" } },
      ],
      related: ["money-and-tipping", "driving-in-australia", "arriving-in-australia"],
      faq: [
        {
          q: "Adakah King's Birthday jatuh pada hari yang sama di seluruh Australia?",
          a: "Tidak. Kebanyakan negeri menetapkannya pada hari Isnin kedua bulan Jun, tetapi Western Australia pada akhir September dan Queensland pada awal Oktober.",
        },
        {
          q: "Adakah Boxing Day cuti umum di seluruh negara?",
          a: "Ya, tetapi di South Australia ia dipanggil cuti Proclamation Day, dan apabila jatuh pada hujung minggu, tarikh cuti gantian berbeza mengikut negeri.",
        },
      ],
      checked: CHECKED,
      practical: true,
    },
    {
      slug: "driving-in-australia",
      enSlug: "driving-in-australia",
      added: ADDED,
      title: "Memandu di Australia dengan lesen asing: peraturan berbeza mengikut negeri",
      description: `Setiap negeri menetapkan peraturannya sendiri: New South Wales sehingga ${F.driveNswMonths} bulan, Northern Territory ${F.driveNtMonths} bulan. Lesen bukan dalam bahasa Inggeris memerlukan terjemahan bahasa Inggeris atau Permit Memandu Antarabangsa.`,
      blocks: [
        {
          p: "Australia memandu di sebelah kiri. Di bulatan, kenderaan bergerak mengikut arah jam dan memberi laluan kepada kenderaan dari sebelah kanan. Had laju dinyatakan dalam kilometer sejam: 50 km/j di kawasan bandar jika tiada papan tanda, biasanya 100 km/j di jalan lain, dan sehingga 110 km/j di sesetengah lebuh raya.",
        },
        { h2: "Lesen memandu ditadbir oleh negeri" },
        {
          p: "Australia tidak mempunyai satu peraturan kebangsaan untuk pengembara. Tempoh pengembara boleh memandu dengan lesen asing dan dokumen yang perlu dibawa ditentukan oleh setiap negeri dan wilayah. Semak peraturan bagi setiap negeri yang akan anda lalui, kerana satu perjalanan jalan raya mungkin merentasi beberapa negeri.",
        },
        {
          ul: [
            `New South Wales: pelancong dan pelawat jangka pendek boleh memandu dengan lesen asing yang sah sehingga ${F.driveNswMonths} bulan`,
            `Victoria: anda boleh memandu jika tempoh anda tinggal dan memandu di Victoria kurang daripada ${F.driveNswMonths} bulan (dikira dari ketibaan pertama)`,
            `Northern Territory: pelawat dan penduduk baharu sehingga ${F.driveNtMonths} bulan`,
            "Queensland, Western Australia, South Australia, Tasmania dan Australian Capital Territory: pelawat boleh memandu dengan lesen asing yang sah; laman rasmi tidak menyatakan tempoh tetap bagi pelawat",
          ],
        },
        {
          note: "Anda mungkin melihat tempoh \"3 bulan\" di Queensland, New South Wales, Western Australia dan Australian Capital Territory. Itu ialah peraturan bagi warganegara dan penduduk tetap Australia atau pemegang visa pemastautin, dan tidak terpakai kepada pelancong.",
        },
        { h2: "Jika lesen anda bukan dalam bahasa Inggeris" },
        {
          p: "Bawa terjemahan bahasa Inggeris lesen anda atau Permit Memandu Antarabangsa (International Driving Permit, IDP) bersama lesen itu sendiri. Butirannya berbeza mengikut negeri: Northern Territory memerlukan IDP yang diperoleh sebelum berlepas, atau terjemahan rasmi oleh penterjemah yang diiktiraf oleh Northern Territory; Queensland pula memerlukan terjemahan bahasa Inggeris yang diiktiraf. IDP tidak sekali-kali menggantikan lesen negara asal anda, jadi bawa kedua-duanya.",
        },
        { h2: "Sebelum memandu" },
        {
          ul: [
            "Sentiasa bawa lesen memandu semasa memandu",
            "Lesen mesti masih sah dan sesuai untuk jenis kenderaan yang dipandu",
            `Had memandu dalam keadaan mabuk ialah kepekatan alkohol dalam darah ${F.bacLimit}`,
            "Jarak antara bandar sangat jauh. Rancang tempat mengisi minyak dan berehat",
          ],
        },
        { source: { label: "Transport for NSW — Melawat dari luar negara", url: "https://www.nsw.gov.au/driving-boating-and-transport/driving-nsw/driver-and-rider-licences/visiting-or-moving-to-nsw/visiting-from-overseas-or-interstate" } },
        { source: { label: "VicRoads (Victoria) — Memandu dengan lesen asing", url: "https://www.vicroads.vic.gov.au/licences/convert-your-licence/driving-with-your-overseas-licence" } },
        { source: { label: "Queensland Government — Memandu di Queensland dengan lesen asing", url: "https://www.qld.gov.au/transport/licensing/driver-licensing/overseas/driving" } },
        { source: { label: "NT Government — Peraturan lesen bagi pemandu pelawat", url: "https://nt.gov.au/driving/licence/new-nt-residents-and-visitors/driver-licence-rules-for-new-nt-residents-and-visiting-drivers" } },
        { source: { label: "Tourism Australia — Memandu di Australia", url: "https://www.australia.com/en/facts-and-planning/getting-around/driving-in-australia.html" } },
      ],
      related: ["public-holidays", "emergency-and-safety", "smoking-vaping-and-alcohol"],
      faq: [
        {
          q: "Adakah saya memerlukan Permit Memandu Antarabangsa untuk memandu di Australia?",
          a: "Jika lesen anda dalam bahasa Inggeris, biasanya tidak. Jika tidak, bawa terjemahan bahasa Inggeris atau IDP bersama lesen anda. Peraturan sebenar bergantung pada negeri.",
        },
        {
          q: "Berapa lama saya boleh memandu di Australia dengan lesen asing?",
          a: `Bergantung pada negeri: New South Wales sehingga ${F.driveNswMonths} bulan, Victoria jika tinggal kurang daripada ${F.driveNswMonths} bulan, dan Northern Territory sehingga ${F.driveNtMonths} bulan. Negeri lain tidak menyatakan tempoh tetap bagi pelawat.`,
        },
      ],
      checked: CHECKED,
      practical: true,
    },
    {
      slug: "major-airports",
      enSlug: "major-airports",
      added: ADDED,
      title: "Tiba di lapangan terbang Sydney, Melbourne dan Brisbane: apa kata pengendali lapangan terbang",
      description: "Cara ke pusat bandar Sydney, Melbourne dan Brisbane dari terminal antarabangsa, serta Western Sydney International Airport, berdasarkan maklumat pengendali lapangan terbang dan pihak berkuasa pengangkutan.",
      blocks: [
        {
          p: "Di mana-mana lapangan terbang anda mendarat, proses di sempadan adalah sama: pemeriksaan pasport (SmartGate atau pegawai), kemudian tuntutan bagasi, dan akhir sekali pemeriksaan biosekuriti dan kastam. ABF menerangkan SmartGate sebagai pintu yang \"menggunakan teknologi pengecaman wajah dan pasport anda untuk mengesahkan identiti anda serta memproses pemeriksaan pasport anda\". Yang berbeza antara lapangan terbang ialah cara ke bandar. Halaman ini hanya merangkumi maklumat yang diterbitkan oleh pengendali lapangan terbang dan pihak berkuasa pengangkutan negeri.",
        },
        { h2: "Sydney (SYD)" },
        {
          ul: [
            "Sydney Airport menyatakan bahawa lapangan terbang terletak 8 km dari pusat bandar Sydney (CBD) dan boleh dihubungi dengan kereta api, bas, teksi dan perkhidmatan perkongsian kenderaan. Penerbangan antarabangsa menggunakan Terminal Antarabangsa T1.",
            "Stesen kereta api terletak di bawah terminal. Laluan T8 Airport & South Line beroperasi setiap hari dari jam 5 pagi hingga tengah malam.",
            "Apabila menaiki kereta api di stesen lapangan terbang, selain tambang, anda juga perlu membayar yuran akses stesen (station access fee) yang dikenakan oleh syarikat swasta yang memiliki stesen tersebut. Yuran ini tidak dikira dalam had caj harian, mingguan atau Jumaat/hujung minggu Opal.",
            `Antara stesen lapangan terbang domestik dan antarabangsa, yuran akses stesen ialah ${F.sydneyStationFeeDomIntl}, ditambah tambang kereta api. Untuk berulang-alik antara terminal domestik dan antarabangsa, Transport for NSW mencadangkan kereta api T8 atau bas laluan 420.`,
            `Apabila membeli atau menambah nilai kad Opal di stesen lapangan terbang, nilai tambah minimum ialah ${F.opalAirportMinTopUp}. Diskaun pertukaran 60 minit Opal tidak terpakai di stesen Sydney Airport.`,
            "Tambang dewasa boleh dibayar terus dengan kad kredit atau debit tanpa sentuh, tanpa perlu membuat tetapan terlebih dahulu.",
          ],
        },
        { source: { label: "Sydney Airport", url: "https://www.sydneyairport.com.au/" } },
        { source: { label: "Transport for NSW — Getting to and from Sydney Airport", url: "https://transportnsw.info/travel-info/airport-travel/getting-to-from-sydney-airport" } },
        { h2: "Western Sydney International Airport (WSI)" },
        {
          p: `Transport for NSW menyatakan tarikh mula operasi ialah 25 Oktober 2026 (Ahad). Menurut agensi itu, tiada kereta api terus ke WSI buat masa ini. Bas percuma WSI Link berulang-alik antara stesen St Marys dan lapangan terbang setiap ${F.wsiLinkEveryMinutes} minit, dari jam 4:30 pagi hingga tengah malam pada Ahad hingga Khamis, dan dari jam 4:30 pagi hingga 1 pagi pada Jumaat dan Sabtu. Laluan Sydney Metro ke lapangan terbang masih dalam pembinaan, dan tiada tambang teksi tetap ke WSI.`,
        },
        {
          p: "Australian Border Force menyediakan borang dalam talian Australia Travel Declaration dan menyatakan bahawa borang itu \"hanya untuk penerbangan yang tiba di Western Sydney International Airport\". Pengembara yang masuk melalui lapangan terbang lain di Australia tidak perlu mengisinya.",
        },
        {
          note: "Status operasi semasa WSI tidak dapat disahkan daripada laman web lapangan terbang itu sendiri. Sila semak dengan syarikat penerbangan dan lapangan terbang sebelum berlepas.",
        },
        { source: { label: "Transport for NSW — Getting to and from Western Sydney International Airport", url: "https://transportnsw.info/travel-info/airport-travel/getting-to-from-western-sydney-international-airport-wsi" } },
        { source: { label: "Australian Border Force — Australia Travel Declaration", url: "https://www.abf.gov.au/entering-and-leaving-australia/australia-travel-declaration" } },
        { h2: "Melbourne (MEL)" },
        {
          ul: [
            "Melbourne Airport menyatakan bahawa lapangan terbang dihubungkan dengan pusat bandar dan kawasan lain melalui bas awam berjadual, SkyBus, serta bas serantau dan perkhidmatan sewa khas.",
            "Menurut lapangan terbang, perjalanan dengan teksi ke pusat bandar mengambil masa kira-kira 30 minit, dan anda dinasihatkan agar tidak menerima tawaran teksi selain di perhentian teksi rasmi Terminal 1, 2 dan 4.",
          ],
        },
        { source: { label: "Melbourne Airport — Getting to and from the airport", url: "https://www.melbourneairport.com.au/getting-to-from-the-airport" } },
        { h2: "Brisbane (BNE)" },
        {
          ul: [
            "Selepas mendarat, pergi ke kawasan ketibaan dan pemeriksaan pasport, dan gunakan SmartGate atau diproses oleh pegawai.",
            "Setiap penumpang akan menerima tiket pemeriksaan pasport (Passport Control ticket) yang perlu ditunjukkan kepada pegawai biosekuriti dan kastam sebelum keluar dari terminal.",
            "Brisbane Airport mengingatkan penumpang yang tiba bahawa sesetengah barang mesti diisytiharkan pada Kad Penumpang Masuk (Incoming Passenger Card), dan kegagalan mengisytiharkannya boleh dikenakan penalti.",
            "Untuk menaiki Airtrain, naik lif ke Tingkat 3, keluar dari terminal dan ke stesen melalui jejantas. Kereta api bertolak setiap 15 minit pada waktu puncak dan setiap 30 minit pada waktu luar puncak.",
            "Teksi beroperasi 24 jam, dan perhentian teksi terletak di laluan ketibaan Tingkat 2.",
          ],
        },
        { source: { label: "Brisbane Airport — International arrivals", url: "https://www.bne.com.au/passenger/passenger-information/international-arrivals" } },
        { source: { label: "Australian Border Force — SmartGates on arrival", url: "https://www.abf.gov.au/entering-and-leaving-australia/smartgates/arrivals" } },
        {
          note: "Perth, Adelaide, Cairns, Gold Coast, Darwin, Hobart dan Canberra tidak dimasukkan dalam halaman ini kerana halaman rasmi lapangan terbang tersebut tidak dapat disemak. Sila rujuk laman web pengendali lapangan terbang masing-masing.",
        },
      ],
      related: ["public-transport", "smartgate-australia", "australia-entry-checklist", "arriving-in-australia"],
      checked: CHECKED_NOV,
      practical: true,
    },
    {
      slug: "public-transport",
      enSlug: "public-transport",
      added: ADDED,
      title: "Pengangkutan awam di Sydney, South East Queensland dan Perth: Opal, go card dan SmartRider",
      description: "Setiap bandar di Australia mempunyai sistem tambangnya sendiri. Cara pengembara membayar di Sydney (Opal), South East Queensland (go card) dan Perth (SmartRider), berdasarkan maklumat rasmi.",
      blocks: [
        {
          p: "Australia tidak mempunyai kad perjalanan yang boleh digunakan di seluruh negara. Setiap negeri mengendalikan pengangkutan awamnya sendiri dengan peraturan yang berbeza, dan kad dari satu bandar tidak boleh digunakan di bandar lain. Halaman ini merangkumi tiga sistem yang halaman rasminya dapat disemak: Sydney dan New South Wales, South East Queensland, dan Perth.",
        },
        { h2: "Sydney dan New South Wales: Opal" },
        {
          ul: [
            "Opal ialah sistem tiket bagi pengangkutan awam di Sydney, Blue Mountains, Central Coast, Hunter dan Illawarra.",
            "Ketik kad Opal semasa naik dan turun. Bagi kebanyakan jenis tambang, kad kredit atau debit tanpa sentuh (American Express, Mastercard, Visa) juga boleh digunakan. Gunakan kad atau peranti yang sama sepanjang perjalanan.",
            "Pembayaran dengan kad tanpa sentuh dikenakan tambang yang sama seperti Opal dan menikmati diskaun Opal yang sama.",
            "Jika anda tiada kad Opal dan tidak menggunakan pembayaran tanpa sentuh, anda perlu membeli tiket perjalanan tunggal Opal, yang hanya boleh digunakan untuk metro, kereta api, feri dan rel ringan.",
            "Bagi tambang dewasa, setiap pertukaran antara mod pengangkutan dalam perjalanan yang sama mendapat diskaun $2; tambang waktu luar puncak 30% lebih murah.",
            "Asingkan kad-kad dalam dompet anda: Transport for NSW memberi amaran tentang \"pertembungan kad\" (card clash).",
          ],
        },
        {
          note: "Di stesen Sydney Airport, yuran akses stesen dikenakan sebagai tambahan kepada tambang. Lihat halaman lapangan terbang untuk butirannya.",
        },
        { source: { label: "Transport for NSW — Opal", url: "https://transportnsw.info/tickets-fares/opal" } },
        { source: { label: "Transport for NSW — Fares", url: "https://transportnsw.info/tickets-fares/fares" } },
        { source: { label: "Transport for NSW — Contactless payments", url: "https://transportnsw.info/tickets-fares/contactless-payments" } },
        { h2: "South East Queensland: go card (Translink)" },
        {
          ul: [
            `Translink menyatakan bahawa semua perkhidmatannya mengenakan tambang rata ${F.seqFlatFare}, tanpa mengira jarak atau cara pembayaran.`,
            "go card boleh digunakan untuk semua bas, kereta api (termasuk Airtrain), feri dan trem Translink di Greater Brisbane, Ipswich, Moreton Bay, Redlands, Sunshine Coast dan Gold Coast. Bagi Airtrain, tambang Airtrain dikenakan.",
            "Semua kereta api, trem, feri dan bas di South East Queensland menerima pembayaran tanpa sentuh.",
            `Jika anda terlupa mengetik semasa naik atau turun, anda mungkin dikenakan tambang lalai ${F.seqDefaultFare}.`,
            "Apple Pay, Samsung Pay dan Google Pay dianggap sebagai kaedah pembayaran yang berbeza daripada kad fizikal di sebaliknya, jadi gunakan kaedah yang sama semasa naik dan turun.",
            "Translink menyatakan bahawa ia tidak sekali-kali menghantar tiket denda atau notis penalti melalui SMS.",
          ],
        },
        { source: { label: "Translink — go card", url: "https://translink.com.au/tickets-and-fares/go-card" } },
        { source: { label: "Translink — Contactless payments", url: "https://translink.com.au/tickets-and-fares/contactless-payments" } },
        { h2: "Perth: SmartRider (Transperth)" },
        {
          ul: [
            "SmartRider ialah kad pintar Transperth yang boleh digunakan berulang kali. Kad bank tanpa sentuh juga diterima dan dikenakan tambang tunai biasa; tambang konsesi tidak terpakai bagi pembayaran tanpa sentuh.",
            "Tambang Go Anywhere membolehkan perjalanan ke mana-mana dalam rangkaian dalam tempoh tiga jam, dan tambang SmartRider serta pembayaran tanpa sentuh dihadkan secara automatik pada jumlah ini.",
            "Setiap hari Ahad, penumpang yang menggunakan SmartRider atau pembayaran tanpa sentuh menaiki secara percuma.",
            "Pemandu bas Transperth tidak menerima wang tunai.",
            "Transperth mengendalikan Airport line.",
          ],
        },
        { source: { label: "Transperth — What is SmartRider", url: "https://www.transperth.wa.gov.au/SmartRider/What-is-SmartRider" } },
        { source: { label: "Transperth — Fares", url: "https://www.transperth.wa.gov.au/Tickets-Fares/Fares" } },
        {
          note: "Halaman ini tidak merangkumi Melbourne (myki) dan Adelaide (metroCARD) kerana halaman rasmi mereka tidak dapat dibaca, serta jumlah tambang yang tidak dapat disahkan. Sila rujuk laman web pihak berkuasa pengangkutan tempatan untuk maklumat ini.",
        },
      ],
      related: ["major-airports", "driving-in-australia", "money-and-tipping", "arriving-in-australia"],
      checked: CHECKED_NOV,
      practical: true,
    },
  ],
};
