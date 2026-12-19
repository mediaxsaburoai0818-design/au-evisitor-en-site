import { FACTS as F, type LangContent } from "./_schema";
const DECISION = "beberapa minit hingga beberapa hari"; // = F.decisionTypical（表示用）

/*
 * マレー語（/ms/）。読者＝ブルネイ・マレーシアのパスポート保持者。
 *
 * 🚨 繁体字版・韓国語版と同じ事情。ブルネイ・マレーシアのパスポートは eVisitor の対象外（欧州36か国限定）。
 *    必要なのは ETA（subclass 601・F.etaFee・公式アプリ専用）。
 *    2026-12-19に一次情報で確認: eVisitor 651 の対象国にブルネイ・マレーシアは無し／ETA 601 の対象国にはどちらも有り。
 *    したがって主役は「あなたに必要なのはETA」。無料のeVisitorを勧める内容にしない。
 * ⚠️ 標準的な書き言葉のマレー語（"anda"）。ブルネイ・マレーシアの両方で通じる表現にする。
 * ⚠️ 数値は F（data/facts.ts）から入れる。文中に直接書かない。
 */
export const ms: LangContent = {
  code: "ms",
  htmlLang: "ms",
  label: "Bahasa Melayu",
  audience: "Brunei dan Malaysia",
  meta: {
    title: `eVisitor percuma bukan untuk pasport Brunei dan Malaysia — Panduan ETA Australia (${F.etaFee})`,
    description: `Visa percuma Australia, eVisitor (subclass 651), hanya dibuka kepada pasport ${F.eligibleCountries} negara Eropah. Pemegang pasport Brunei dan Malaysia perlu memohon ETA (subclass 601, ${F.etaFee}, hanya melalui aplikasi rasmi). Halaman ini menerangkan perbezaan kedua-duanya dan langkah permohonan.`,
  },
  header: {
    site: "Panduan eVisitor",
    tagline: "Australia · eVisitor(651) dan ETA(601)",
    official: "Laman rasmi",
  },
  hero: {
    eyebrow: "Australia · Visa pelawat · subclass 651 / 601",
    h1Before: "Pasport Brunei dan Malaysia tidak layak untuk ",
    h1Highlight: "eVisitor",
    h1After: " percuma",
    lead: `eVisitor (subclass 651) yang percuma hanya dibuka kepada pasport ${F.eligibleCountries} negara Eropah. Brunei dan Malaysia tidak termasuk dalam senarai itu. Pemegang pasport Brunei dan Malaysia perlu memohon ETA (subclass 601) dengan caj perkhidmatan ${F.etaFee}, dan permohonan hanya boleh dibuat melalui aplikasi mudah alih rasmi.`,
    ctaPrimary: "Semak senarai kelayakan di laman rasmi",
    ctaSecondary: "Jadi, visa mana yang saya perlukan?",
    disclaimer: "Laman maklumat bebas · Tiada kaitan dengan Kerajaan Australia · Tarikh semakan",
    imageAlt: "Pantai Australia di bawah sinaran matahari, dengan air laut biru kehijauan dan pasir keemasan",
  },
  stats: [
    { v: "Tidak layak", l: "eVisitor (pasport Brunei dan Malaysia)", s: `Hanya untuk ${F.eligibleCountries} negara Eropah` },
    { v: F.etaFee, l: "Caj perkhidmatan ETA", s: "Inilah visa untuk anda" },
    { v: `${F.validMonths} bulan`, l: "Tempoh sah", s: "Boleh masuk berkali-kali" },
    { v: `${F.stayMonths} bulan`, l: "Setiap kali tinggal", s: "Pelancongan atau lawatan perniagaan" },
  ],
  whatIs: {
    h2: "Mengapa pasport Brunei dan Malaysia tidak boleh memohon eVisitor?",
    p1: `Kerana eVisitor (subclass 651) terhad kepada ${F.eligibleCountries} negara, hampir semuanya negara anggota Kesatuan Eropah, ditambah United Kingdom (hanya pasport British Citizen), Iceland, Norway dan Switzerland. Ciri utamanya ialah percuma sepenuhnya (${F.fee}). Oleh sebab itu, banyak kenyataan di internet bahawa "visa Australia percuma" mengelirukan pembaca yang memegang pasport bukan Eropah.`,
    p2: `Pemegang pasport Brunei dan Malaysia layak untuk ETA (subclass 601). Syaratnya hampir sama: sah selama ${F.validMonths} bulan, boleh masuk berkali-kali dan setiap kali boleh tinggal sehingga ${F.stayMonths} bulan. Perbezaannya ialah caj ${F.etaFee}, dan permohonan hanya boleh dibuat melalui aplikasi rasmi (tidak boleh melalui laman web).`,
  },
  features: [
    {
      h: "Kedua-duanya visa, bukan sekadar \"kebenaran perjalanan\"",
      p: "Berbeza dengan NZeTA New Zealand, eVisitor dan ETA ialah visa sebenar. Kedua-duanya dikeluarkan secara elektronik, jadi tiada pelekat atau cop dalam pasport. Oleh itu, syarat yang dikenakan juga ialah syarat visa yang sebenar.",
    },
    {
      h: "ETA hanya melalui aplikasi rasmi",
      p: "Aplikasi rasmi perlu membaca cip pasport, jadi permohonan tidak boleh dibuat di laman web. Ini bertentangan dengan eVisitor (hanya melalui laman web, tiada aplikasi). Salah memilih saluran ialah punca masalah yang paling biasa.",
    },
    {
      h: `${F.etaFee} ialah caj perkhidmatan rasmi`,
      p: `ETA tidak mengenakan yuran visa, tetapi ada caj perkhidmatan ${F.etaFee} yang dibayar kepada pihak berkuasa Australia. Jika sesuatu laman web mengenakan bayaran yang jauh lebih tinggi, perbezaannya ialah yuran ejen.`,
    },
  ],
  eligibility: {
    h2: "Pasport mana untuk visa mana?",
    lead: "\"Percuma\" hanya terpakai kepada eVisitor, dan eVisitor hanya untuk pasport Eropah. Hampir semua salah faham bermula di sini.",
    th: ["Pasport anda", "Visa", "Bayaran", "Saluran permohonan"],
    rows: [
      [
        "Brunei dan Malaysia",
        "ETA (subclass 601)",
        F.etaFee,
        "Hanya melalui aplikasi mudah alih rasmi",
      ],
      [
        "Singapura, Jepun, Korea Selatan, Amerika Syarikat, Kanada, Hong Kong, Taiwan dan lain-lain",
        "ETA (subclass 601)",
        F.etaFee,
        "Hanya melalui aplikasi mudah alih rasmi",
      ],
      [
        `Kesatuan Eropah, United Kingdom (hanya pasport British Citizen; pasport British lain seperti BN(O) tidak layak), Iceland, Norway, Switzerland dan negara Eropah lain (${F.eligibleCountries} negara kesemuanya)`,
        "eVisitor (subclass 651)",
        F.fee,
        "Laman web Department of Home Affairs",
      ],
      ["Tidak layak untuk kedua-duanya", "Visa Pelawat (subclass 600)", "Berbayar", "Laman web Department of Home Affairs"],
    ],
    note: `ETA tidak boleh dipohon di laman web; permohonan hanya melalui aplikasi rasmi yang membaca cip pasport. eVisitor pula sebaliknya: hanya di laman web, tiada aplikasi. Tarikh semakan: 17 Ogos 2026.`,
  },
  steps: {
    h2: "Langkah memohon ETA dengan pasport Brunei atau Malaysia",
    items: [
      {
        h: "Pastikan dahulu anda tidak layak untuk eVisitor",
        p: `Langkah ini menjimatkan masa. eVisitor hanya dibuka kepada ${F.eligibleCountries} negara Eropah. Brunei dan Malaysia tiada dalam senarai, jadi permohonan di laman web tidak dapat dihantar.`,
      },
      {
        h: "Muat turun aplikasi rasmi",
        p: "ETA hanya boleh dipohon melalui aplikasi rasmi Australia. Aplikasi itu percuma dan boleh didapati di App Store atau Google Play. Pastikan pembangunnya ialah agensi Kerajaan Australia sebelum memuat turun.",
      },
      {
        h: "Baca cip pasport dengan telefon",
        p: "Aplikasi akan meminta anda mendekatkan pasport pada telefon untuk membaca cipnya, dan mengambil gambar wajah anda. Inilah sebabnya permohonan hanya melalui aplikasi, dan inilah juga sebabnya ia kurang terdedah kepada kesilapan berbanding menaip secara manual.",
      },
      {
        h: `Bayar ${F.etaFee} dan tunggu keputusan`,
        p: `Caj perkhidmatan dibayar dengan kad kredit dalam aplikasi. Kebanyakan permohonan mendapat keputusan dalam ${DECISION}, tetapi ini tidak dijamin. Jangan tunggu sehingga hari berlepas.`,
      },
    ],
    cta: "Semak maklumat ETA di laman rasmi",
  },
  rules: {
    h2: "Apa yang dibenarkan dan apa yang tidak",
    allowedH: "Dibenarkan",
    allowed: [
      "Melancong, melawat keluarga dan rakan",
      "Lawatan perniagaan seperti mesyuarat, rundingan dan persidangan",
      `Mengikuti kursus atau latihan sehingga ${F.studyMonths} bulan`,
      "Masuk berkali-kali dalam tempoh sah",
    ],
    deniedH: "Tidak dibenarkan",
    denied: [
      "Bekerja untuk majikan di Australia",
      `Tinggal lebih daripada ${F.stayMonths} bulan bagi setiap kemasukan`,
      "Memohon semasa berada di Australia",
      "Menjual barangan atau perkhidmatan kepada orang awam",
    ],
  },
  border: {
    h2: "Semasa ketibaan",
    p: "Bawa pasport yang sama seperti yang digunakan semasa memohon. Visa dipautkan secara elektronik kepada pasport, jadi tiada dokumen yang perlu dicetak. Di lapangan terbang utama, pelancong yang layak boleh menggunakan pintu automatik (SmartGate). Kebenaran masuk diputuskan di tempat oleh Australian Border Force. Peraturan biosekuriti Australia bagi makanan serta produk haiwan dan tumbuhan dikuatkuasakan dengan ketat; jika ragu-ragu, isytiharkan sahaja.",
  },
  faq: {
    h2: "Soalan lazim",
    items: [
      {
        q: "Bolehkah pasport Brunei atau Malaysia memohon eVisitor yang percuma?",
        a: `Tidak. eVisitor hanya dibuka kepada pasport ${F.eligibleCountries} negara Eropah. Pasport Brunei dan Malaysia layak untuk ETA (subclass 601) dengan caj perkhidmatan ${F.etaFee}.`,
      },
      {
        q: "Bolehkah ETA dipohon di laman web?",
        a: "Tidak. ETA hanya boleh dipohon melalui aplikasi mudah alih rasmi kerana cip pasport perlu dibaca. Ini bertentangan dengan eVisitor (hanya melalui laman web).",
      },
      {
        q: `${F.etaFee} itu dibayar kepada siapa?`,
        a: "Kepada pihak berkuasa Australia sebagai caj perkhidmatan. ETA tidak mengenakan yuran visa yang berasingan. Jika sesuatu laman web mengenakan bayaran yang jelas lebih tinggi, perbezaannya ialah yuran perkhidmatan ejen.",
      },
      {
        q: "Berapa lama saya boleh tinggal?",
        a: `Sehingga ${F.stayMonths} bulan bagi setiap kemasukan. Visa itu sendiri sah selama ${F.validMonths} bulan dan membenarkan kemasukan berkali-kali, asalkan setiap tempoh tinggal tidak melebihi had.`,
      },
      {
        q: "Bolehkah saya bekerja di Australia?",
        a: `Tidak. Bekerja untuk majikan di Australia tidak dibenarkan. Lawatan perniagaan (mesyuarat, rundingan, persidangan) dibenarkan, begitu juga kursus sehingga ${F.studyMonths} bulan, tetapi kerja bergaji tidak dibenarkan.`,
      },
      {
        q: "Saya sudah berada di Australia. Bolehkah saya memohon?",
        a: "Tidak. Anda mesti berada di luar Australia semasa memohon dan semasa visa dikeluarkan. Jika anda sudah berada di Australia dan mahu tinggal lebih lama, visa lain diperlukan.",
      },
      {
        q: "Adakah kanak-kanak perlu memohon secara berasingan?",
        a: "Ya. Setiap pelancong memerlukan visa sendiri, termasuk bayi, dan setiap permohonan dibuat dengan pasport masing-masing.",
      },
    ],
  },
  cta: {
    h2: "Pastikan dahulu visa yang anda perlukan",
    p: `Pasport Brunei dan Malaysia layak untuk ETA (${F.etaFee}, hanya melalui aplikasi rasmi), bukan eVisitor yang percuma. Laman ini ialah laman maklumat bebas dan tidak membuat permohonan bagi pihak anda.`,
    button: "Ke laman rasmi Australia",
  },
  footer: {
    disclaimer:
      "Laman ini ialah laman maklumat bebas dan tiada kaitan dengan Kerajaan Australia atau Department of Home Affairs. Kami tidak membuat permohonan bagi pihak anda. Sila buat permohonan melalui saluran rasmi sahaja.",
  },
  ui: {
    updated: "Tarikh semakan",
    backToTop: "Kembali ke atas",
    languages: "Bahasa",
    articles: "Kandungan berkaitan",
    readMore: "Baca lanjut",
    updatedLabel: "17 Ogos 2026",
  },
  pages: [
    {
      slug: "eta-vs-evisitor",
      added: "2026-12-19",
      title: `Perbezaan ETA dan eVisitor — mengapa pasport Brunei dan Malaysia perlu membayar ${F.etaFee}`,
      description:
        "Syarat kedua-dua visa hampir sama; perbezaannya ialah senarai negara, bayaran dan saluran permohonan. Mana satu untuk pasport Brunei dan Malaysia.",
      blocks: [
        {
          p: `Australia mempunyai dua visa pelawat elektronik yang hampir serupa. Visa yang anda layak ditentukan sepenuhnya oleh pasport anda; anda tidak boleh memilihnya sendiri.`,
        },
        { h2: `eVisitor (subclass 651): percuma, tetapi bukan untuk Brunei dan Malaysia` },
        {
          ul: [
            `Untuk ${F.eligibleCountries} negara Eropah (Kesatuan Eropah, United Kingdom [hanya pasport British Citizen; pasport British lain seperti BN(O) tidak layak], Iceland, Norway, Switzerland dan lain-lain)`,
            `Bayaran ${F.fee}`,
            "Saluran permohonan: laman web Department of Home Affairs (tiada aplikasi)",
          ],
        },
        { h2: `ETA (subclass 601): untuk pasport Brunei dan Malaysia` },
        {
          ul: [
            "Untuk Brunei, Malaysia, Singapura, Jepun, Korea Selatan, Amerika Syarikat, Kanada, Hong Kong, Taiwan dan lain-lain",
            `Bayaran ${F.etaFee} (caj perkhidmatan)`,
            "Saluran permohonan: aplikasi mudah alih rasmi (tidak boleh melalui laman web)",
          ],
        },
        { h2: "Syaratnya hampir sama" },
        {
          p: `Kedua-duanya sah selama ${F.validMonths} bulan, membenarkan kemasukan berkali-kali dan setiap kali boleh tinggal sehingga ${F.stayMonths} bulan. Kedua-duanya juga tidak membenarkan bekerja untuk majikan di Australia. Perbezaannya hanya pada senarai negara, bayaran dan saluran.`,
        },
        {
          note: "Jika anda memegang lebih daripada satu pasport, jawapannya mungkin berbeza. Ikut pasport yang benar-benar anda gunakan untuk perjalanan ini.",
        },
      ],
    },
    {
      slug: "eta-app-guide",
      added: "2026-12-19",
      title: "Langkah sebenar memohon ETA melalui aplikasi rasmi",
      description:
        "Mengapa hanya melalui aplikasi, masalah biasa semasa membaca cip, dan mengapa anda tidak perlu membayar ejen.",
      blocks: [
        {
          p: `ETA hanya boleh dipohon melalui aplikasi mudah alih rasmi Australia. Sebabnya, aplikasi itu membaca cip pasport secara terus, jadi ia kurang terdedah kepada kesilapan berbanding menaip secara manual.`,
        },
        { h2: "Perkara yang perlu disediakan" },
        {
          ul: [
            "Telefon pintar dengan NFC (boleh membaca cip)",
            "Pasport yang akan anda gunakan untuk perjalanan ini",
            "Kad kredit untuk pembayaran dalam talian",
            "Alamat e-mel yang boleh anda semak semasa dalam perjalanan",
          ],
        },
        { h2: "Jika cip tidak dapat dibaca" },
        {
          p: "Biasanya kedudukan NFC telefon tidak sejajar dengan cip pasport. Letakkan pasport di atas permukaan rata dan gerakkan belakang telefon perlahan-lahan di atas kulit pasport; jika sarung telefon tebal, tanggalkan dahulu. Masalah cara penggunaan seperti ini jauh lebih kerap berlaku berbanding pasport yang rosak.",
        },
        { h2: "Ejen tidak lebih cepat" },
        {
          p: `Tiada perkhidmatan segera berbayar yang rasmi. Laman web yang mengenakan bayaran jelas lebih tinggi daripada ${F.etaFee} hanya mengenakan yuran mengisi borang; ia tidak mengubah susunan penilaian dan tidak meningkatkan peluang kelulusan.`,
        },
        {
          note: `Kebanyakan permohonan mendapat keputusan dalam ${DECISION}, tetapi ini tidak dijamin. Memohon sebaik sahaja rancangan perjalanan ditetapkan ialah satu-satunya langkah berkesan.`,
        },
      ],
    },
    {
      slug: "eta-cost",
      added: "2026-12-19",
      title: `Kos ETA ${F.etaFee} — dan sebab harga tinggi di internet`,
      description: "Jumlah caj perkhidmatan rasmi, mengapa anda melihat harga yang lebih mahal, dan mengapa visa percuma itu tidak berkaitan dengan anda.",
      blocks: [
        { h2: "Jumlah rasmi" },
        {
          p: `ETA tidak mengenakan yuran permohonan visa, tetapi ada caj perkhidmatan ${F.etaFee} yang dibayar dengan kad kredit dalam aplikasi. Itulah sahaja bayaran yang diperlukan.`,
        },
        { h2: "Mengapa ada laman web yang mengenakan lebih" },
        {
          p: "Kerana laman itu ialah ejen yang mengenakan yuran untuk mengisi borang. Mereka tidak membuat penilaian, tidak boleh mempercepatkan proses dan tidak meningkatkan peluang kelulusan.",
        },
        { h2: `Mengapa "visa Australia percuma" tidak berkaitan dengan anda` },
        {
          p: `Itu merujuk kepada eVisitor (${F.fee}), yang hanya dibuka kepada pasport ${F.eligibleCountries} negara Eropah. Brunei dan Malaysia tiada dalam senarai, jadi harga itu tidak terpakai kepada anda. Apabila melihat perkataan "percuma", semak dahulu visa mana yang dimaksudkan.`,
        },
        {
          note: "Urutan yang betul sentiasa sama: pastikan dahulu visa yang anda layak, kemudian barulah soal bayaran.",
        },
      ],
    },
    {
      slug: "eta-validity-and-stay",
      added: "2026-12-19",
      title: "Tempoh sah dan tempoh tinggal ialah dua perkara berbeza",
      description: `Tempoh sah ${F.validMonths} bulan dan tempoh tinggal ${F.stayMonths} bulan setiap kali sering dikelirukan. Apakah perbezaannya dalam amalan.`,
      blocks: [
        {
          p: `ETA sah selama ${F.validMonths} bulan dari tarikh dikeluarkan. Ini bermaksud "berapa lama visa boleh digunakan", bukan "berapa lama anda boleh tinggal setiap kali".`,
        },
        { h2: "Setiap kemasukan" },
        {
          p: `Setiap kali tinggal paling lama ${F.stayMonths} bulan. Anda boleh keluar masuk berkali-kali dalam tempoh sah, asalkan setiap tempoh tinggal tidak melebihi had.`,
        },
        { h2: "Keluar dan masuk semula tidak menetapkan semula kiraan" },
        {
          p: "Keluar sebentar dan masuk semula untuk \"memulakan semula\" kiraan hari ialah cara yang diketahui umum, dan akan dinilai sebagai cara sedemikian. Australian Border Force melihat corak keluar masuk anda secara keseluruhan, bukan hanya cop yang terakhir.",
        },
        { h2: "Jika mahu tinggal lebih lama" },
        {
          p: "Tinggal melebihi tempoh yang dibenarkan memerlukan visa lain. ETA tidak boleh dilanjutkan, dan tidak boleh dipohon semasa berada di Australia.",
        },
        {
          note: "Jika pasport tamat tempoh lebih awal, visa juga turut tamat. Semak kedua-dua tarikh sebelum menempah tiket.",
        },
      ],
    },
    {
      slug: "eta-status-check",
      added: "2026-12-19",
      title: "Menyemak status visa melalui VEVO",
      description: "Ke mana notis kelulusan dihantar, cara menyemak visa sedia ada, dan di mana anda tidak patut memasukkan nombor pasport.",
      blocks: [
        {
          p: "Keputusan dihantar melalui e-mel ke alamat yang anda berikan semasa memohon. Visa dipautkan secara elektronik kepada pasport, jadi tiada dokumen yang perlu dicetak.",
        },
        { h2: "VEVO ialah cara semakan rasmi" },
        {
          p: "Department of Home Affairs menyediakan VEVO (Visa Entitlement Verification Online) untuk menyemak status dan syarat visa sedia ada. Jika anda tidak menemui e-mel tersebut, inilah sumber yang paling boleh dipercayai.",
        },
        { h2: "Jika e-mel tidak diterima" },
        {
          ul: [
            "Semak folder spam terlebih dahulu",
            "Pastikan alamat e-mel yang diisi tiada kesilapan ejaan",
            "Buka aplikasi rasmi: status permohonan dipaparkan di dalamnya",
          ],
        },
        {
          note: "Masukkan nombor pasport hanya di laman rasmi Department of Home Affairs atau aplikasi rasmi. Laman pihak ketiga yang mengenakan bayaran untuk \"menyemak status bagi pihak anda\" tidak diperlukan.",
        },
      ],
    },
    {
      slug: "eta-faq",
      added: "2026-12-19",
      title: "Soalan lazim visa Australia (pasport Brunei dan Malaysia)",
      description: "Soalan yang paling kerap ditanya oleh pemegang pasport Brunei dan Malaysia yang ke Australia, dengan jawapan ringkas.",
      blocks: [
        { h2: "Visa mana yang saya perlukan?" },
        { p: `ETA (subclass 601), caj perkhidmatan ${F.etaFee}, hanya boleh dipohon melalui aplikasi rasmi.` },
        { h2: "Bolehkah saya menggunakan visa yang percuma?" },
        { p: `Tidak. eVisitor hanya dibuka kepada pasport ${F.eligibleCountries} negara Eropah.` },
        { h2: "Berapa lama saya boleh tinggal?" },
        {
          p: `Sehingga ${F.stayMonths} bulan setiap kali; visa sah selama ${F.validMonths} bulan dan membenarkan kemasukan berkali-kali.`,
        },
        { h2: "Bolehkah saya bekerja?" },
        {
          p: `Tidak. Lawatan perniagaan dan kursus sehingga ${F.studyMonths} bulan dibenarkan, tetapi kerja bergaji tidak dibenarkan.`,
        },
        { h2: "Bagaimana jika saya menukar pasport?" },
        { p: "Visa terikat pada pasport asal, jadi anda perlu memohon semula dengan pasport baharu." },
        { h2: "Bolehkah saya memohon tanpa telefon pintar?" },
        {
          p: "ETA hanya boleh dipohon melalui aplikasi rasmi. Jika anda tidak dapat menggunakan aplikasi itu, anda perlu memohon Visa Pelawat (subclass 600), yang dipohon di laman web dan berbayar.",
        },
      ],
    },
    {
      slug: "site-info",
      added: "2026-12-19",
      title: "Maklumat laman dan pengendali",
      description: "Mengenai laman ini — keterangan pengendali dan penafian bagi laman maklumat bebas tentang visa Australia.",
      blocks: [
        { h2: "Pengendali" },
        {
          p: "Laman ini ialah laman maklumat bebas tentang eVisitor (subclass 651) dan ETA (subclass 601) Australia. Kami bukan agensi kerajaan dan tiada sebarang kaitan dengan Kerajaan Australia atau Department of Home Affairs. Pengendali: MediaX Co., Ltd. (Jepun). Hubungi: webmaster@mediax.biz",
        },
        { h2: "Perkara yang tidak kami lakukan" },
        { ul: ["Kami tidak membuat permohonan bagi pihak anda.", "Kami tidak mengutip sebarang bayaran permohonan.", "Kami tidak memberikan nasihat undang-undang atau imigresen."] },
        { h2: "Ketepatan kandungan" },
        {
          p: "Semua kandungan berdasarkan maklumat rasmi yang diterbitkan pada tarikh semakan yang dinyatakan. Peraturan boleh berubah; rujuk laman rasmi untuk pengesahan muktamad. Jika anda menemui kesilapan, sila maklumkan kepada kami dan kami akan membetulkannya.",
        },
      ],
    },
    {
      slug: "privacy",
      added: "2026-12-19",
      title: "Dasar privasi",
      description: "Data yang diproses oleh laman ini, sebab ia diproses, dan hak pelawat.",
      blocks: [
        { h2: "Ringkasan" },
        {
          p: "Laman ini terdiri daripada halaman maklumat statik. Tiada fungsi pendaftaran, tiada jualan barangan, dan kami tidak mengumpul data pasport. Data peribadi hanya diproses setakat yang diperlukan secara teknikal untuk mengendalikan laman.",
        },
        { h2: "Log pelayan" },
        {
          p: "Laman ini disediakan melalui Cloudflare Pages. Semasa akses, alamat IP, masa, URL yang diminta dan maklumat pelayar direkodkan untuk memastikan operasi yang stabil dan mencegah serangan.",
        },
        { h2: "Kuki dan analitik" },
        {
          p: "Laman ini tidak menggunakan kuki pengiklanan dan tidak memasukkan penjejak pihak ketiga. Jika analitik trafik ditambah pada masa hadapan, perkara itu akan diterangkan di halaman ini terlebih dahulu.",
        },
        { h2: "Pautan luar" },
        { p: "Laman ini mengandungi pautan ke laman luar seperti laman rasmi. Laman tersebut tertakluk kepada dasar privasi masing-masing." },
        { h2: "Hubungi" },
        { p: "Sebarang pertanyaan berkaitan privasi boleh dihantar ke webmaster@mediax.biz." },
      ],
    },
    {
      slug: "terms",
      added: "2026-12-19",
      title: "Terma penggunaan",
      description: "Syarat yang terpakai apabila menggunakan maklumat di laman ini.",
      blocks: [
        { h2: "Tujuan" },
        {
          p: "Kandungan laman ini bertujuan memberikan maklumat umum tentang visa pelawat Australia. Ia bukan nasihat undang-undang atau imigresen dan tidak mewujudkan sebarang hubungan pelantikan.",
        },
        { h2: "Tiada perkhidmatan permohonan" },
        {
          p: "Kami bukan ejen dan bukan agensi kerajaan. Permohonan hanya dibuat melalui saluran rasmi; kami tidak menerima borang permohonan, bayaran atau data pasport.",
        },
        { h2: "Had liabiliti" },
        {
          p: "Kami berusaha memastikan maklumat tepat dan terkini, tetapi tidak menjamin bahawa ia lengkap atau bebas daripada kesilapan. Kami tidak bertanggungjawab atas kerugian akibat penggunaan maklumat di laman ini, kecuali dalam hal kesengajaan atau kecuaian besar.",
        },
        { h2: "Hak cipta" },
        {
          p: "Teks dan reka bentuk laman ini dilindungi hak cipta. Penerbitan semula keseluruhan halaman tanpa kebenaran tidak dibenarkan; petikan ringkas dengan menyatakan sumber dan pautan dialu-alukan.",
        },
      ],
    },
  ],
  articles: [
    {
      slug: "brunei-malaysia-passport-australia-visa",
      added: "2026-12-19",
      title: "Pasport Brunei dan Malaysia ke Australia: bermula dengan salah faham tentang \"percuma\"",
      description:
        "Mengapa hasil carian sering menyebut visa Australia percuma, visa mana yang dimaksudkan, dan laluan sebenar bagi pasport Brunei dan Malaysia.",
      blocks: [
        {
          p: `Apabila mencari "visa Australia percuma", kebanyakan hasilnya ialah penerangan tentang eVisitor. Visa itu memang percuma (${F.fee}), tetapi hanya dibuka kepada pasport ${F.eligibleCountries} negara Eropah. Brunei dan Malaysia tiada dalam senarai.`,
        },
        { h2: "Pasport Brunei dan Malaysia memerlukan ETA" },
        {
          p: `Syarat ETA (subclass 601) hampir sama dengan eVisitor: sah selama ${F.validMonths} bulan, boleh masuk berkali-kali dan setiap kali boleh tinggal sehingga ${F.stayMonths} bulan. Perbezaannya ialah caj perkhidmatan ${F.etaFee}, dan permohonan hanya melalui aplikasi rasmi.`,
        },
        { h2: "Laman ejen mengambil kesempatan atas jurang ini" },
        {
          ul: [
            "Menarik klik dengan perkataan \"percuma\", kemudian mengenakan yuran perkhidmatan di halaman pembayaran",
            `Mengenakan bayaran yang jelas lebih tinggi daripada ${F.etaFee} rasmi, dan menamakan perbezaannya sebagai "yuran ejen"`,
            "Terus membawa anda ke borang tanpa membiarkan anda menentukan dahulu visa mana yang anda layak",
          ],
        },
        {
          note: "Sebelum memasukkan nombor pasport, pastikan alamat laman web dan pembangun aplikasi ialah agensi Kerajaan Australia.",
        },
        { h2: "Jika tidak layak untuk kedua-duanya" },
        {
          p: "Anda memerlukan Visa Pelawat (subclass 600), yang dipohon di laman web Department of Home Affairs dan berbayar. Bagi pemegang pasport kewarganegaraan lain, jawapannya mungkin berbeza; ikut pasport yang benar-benar anda gunakan.",
        },
      ],
    },
    {
      slug: "australia-entry-checklist",
      added: "2026-12-19",
      title: "Perkara yang perlu diberi perhatian sebelum dan selepas tiba di Australia",
      description:
        "Pintu automatik, pengisytiharan biosekuriti, dan hakikat bahawa \"memiliki visa tidak menjamin kebenaran masuk\".",
      blocks: [
        {
          p: "Mendapat visa hanyalah langkah pertama. Semasa ketibaan, ada dua perkara yang terus mempengaruhi perjalanan anda: pintu automatik dan pengisytiharan biosekuriti.",
        },
        { h2: "Pintu automatik (SmartGate)" },
        {
          p: "Di lapangan terbang utama, pelancong yang layak boleh menggunakan pintu automatik. Visa dipautkan secara elektronik kepada pasport, jadi tiada dokumen yang perlu dicetak; pastikan anda membawa pasport yang sama seperti yang digunakan semasa memohon.",
        },
        { h2: "Isi pengisytiharan biosekuriti dengan teliti" },
        {
          p: "Australia menguatkuasakan kawalan ke atas makanan serta produk tumbuhan dan haiwan dengan sangat ketat. Pelanggaran yang tidak diisytiharkan boleh menyebabkan denda, malah pembatalan visa. Jika ragu-ragu, isytiharkan; pengisytiharan itu sendiri tidak merugikan anda, paling teruk barang tersebut hanya ditahan.",
        },
        { h2: "Memiliki visa tidak menjamin kebenaran masuk" },
        {
          p: "Kebenaran masuk diputuskan di tempat oleh Australian Border Force. Anda mungkin masih ditanya tentang tiket pulang, maklumat penginapan dan tujuan perjalanan; sediakan jawapan yang boleh diterangkan dengan ringkas.",
        },
        {
          note: "Kecuaian yang biasa: buah-buahan yang diterima dalam penerbangan, kacang dan buah kering dalam beg tangan, kasut mendaki yang bertanah, dan cenderamata kayu.",
        },
      ],
    },
    {
      slug: "eta-common-mistakes",
      added: "2026-12-19",
      title: "Kesilapan paling biasa semasa memohon ETA",
      description:
        "Daripada salah saluran hingga ejaan nama, perkara yang benar-benar menyebabkan permohonan tersekat.",
      blocks: [
        {
          p: "Proses permohonan ETA sendiri tidak rumit, tetapi punca permohonan tersekat hampir sentiasa sama. Berikut ialah perkara yang paling kerap berlaku.",
        },
        { h2: "1. Mencari pautan permohonan di laman web" },
        {
          p: "ETA hanya melalui aplikasi rasmi. Jika anda tidak menemui tempat untuk menghantar permohonan di laman web, itu perkara biasa dan bukan kerosakan laman. Ini bertentangan sepenuhnya dengan eVisitor.",
        },
        { h2: "2. Ejaan nama tidak sama dengan pasport" },
        {
          p: "Inilah yang paling biasa. Membaca cip melalui aplikasi dapat mengelakkannya dengan ketara, tetapi jika ada medan yang anda ubah secara manual, semak setiap huruf dengan ejaan dalam pasport.",
        },
        { h2: "3. Memohon dengan pasport yang akan diperbaharui" },
        {
          p: "Visa terikat pada pasport. Jika anda menukar pasport baharu selepas visa dikeluarkan, visa asal tidak boleh digunakan untuk pasport baharu dan anda perlu memohon semula.",
        },
        { h2: "4. Memohon sehari dua sebelum berlepas" },
        {
          p: `Walaupun kebanyakan permohonan mendapat keputusan dalam ${DECISION}, masa tidak akan cukup jika penilaian manual diperlukan. Mohon sebaik sahaja rancangan perjalanan ditetapkan.`,
        },
        {
          note: "5. Memohon semasa berada di Australia. Anda mesti berada di luar Australia semasa memohon dan semasa visa dikeluarkan; ini ialah syarat visa, bukan had sistem.",
        },
      ],
    },
  ],
};
