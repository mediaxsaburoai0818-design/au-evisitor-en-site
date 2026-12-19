import { FACTS as F } from "./_schema";
import type { Article } from "./_schema";
const DECISION = "beberapa minit hingga beberapa hari"; // = F.decisionTypical（表示用）

/**
 * マレー語版ガイド（2026-12-19 追加）。zh-tw-guides.ts と同じ14本・同じ順序・同じ enSlug。
 * 読者＝ブルネイ・マレーシアのパスポート保持者。結論＝両国とも eVisitor（subclass 651）の対象外、ETA（subclass 601）の対象。
 *   ETA は公式アプリのみで申請・サービス料 F.etaFee。ブルネイ・マレーシアとも TWOV（ビザなし乗り継ぎ）対象国。
 * ⚠️ 数値は F（data/facts.ts）から入れる。本文に直接書かない。
 * ⚠️ eVisitor の申請を勧めない。台湾固有の記述（公用・外交旅券の除外など）はブルネイ・マレーシアに当てはまる事実だけ置き換え、他は削除。
 * ⚠️ スラッグは英語 ASCII（slugs/ms.txt の右列）。文体は正式なマレー語（"anda"）。
 */
const CHECKED = "15 November 2026";
const ADDED = "2026-12-19";

export const msGuides: Article[] = [
  {
    slug: "eta-eligible-passports",
    enSlug: "eligible-passports",
    added: ADDED,
    checked: CHECKED,
    title: `Pasport mana yang layak untuk eVisitor? Senarai ${F.eligibleCountries} negara dan sebab pasport Brunei dan Malaysia menggunakan ETA`,
    description: `eVisitor hanya dibuka kepada warganegara ${F.eligibleCountries} negara Eropah. Senarai penuh, jenis pasport United Kingdom yang tidak layak, serta senarai ETA (subclass 601) yang merangkumi pasport Brunei dan Malaysia.`,
    related: ["eta-vs-evisitor", "brunei-malaysia-passport-australia-visa", "eta-transit", "eta-app-guide"],
    blocks: [
      {
        p: `Kesimpulannya dahulu: pasport Brunei dan Malaysia tidak tersenarai untuk eVisitor (subclass 651), tetapi tersenarai untuk ETA (subclass 601). Kelayakan eVisitor ditentukan oleh kewarganegaraan dan pasport yang anda pegang, bukan tempat tinggal anda. Jabatan Hal Ehwal Dalam Negeri Australia (Department of Home Affairs) menyatakan bahawa pemohon mestilah warganegara salah satu daripada ${F.eligibleCountries} negara tersebut dan memegang pasport sah negara itu.`,
      },
      { h2: `${F.eligibleCountries} negara eVisitor` },
      {
        p: "Andorra, Austria, Belgium, Bulgaria, Croatia, Cyprus, Republik Czech, Denmark, Estonia, Finland, Perancis, Jerman, Greece, Hungary, Iceland, Ireland, Itali, Latvia, Liechtenstein, Lithuania, Luxembourg, Malta, Monaco, Belanda, Norway, Poland, Portugal, Romania, Republik San Marino, Slovakia, Slovenia, Sepanyol, Sweden, Switzerland, United Kingdom (hanya pasport British Citizen) dan Vatican.",
      },
      { h2: "Pasport yang tidak layak untuk eVisitor" },
      {
        ul: [
          "Bagi United Kingdom, hanya pasport British Citizen yang tersenarai",
          "Pasport British National (Overseas) BN(O), British Dependent Territories Citizen, British Overseas Citizen, British Protected Person dan British Subject tidak boleh digunakan",
          "Pasport bukan warganegara, sijil identiti (certificate of identity) atau dokumen perjalanan lain seperti Titre de Voyage tidak boleh digunakan",
          "Pasport Vatican mesti menyatakan bahawa pemegangnya ialah warganegara Vatican (Holy See)",
        ],
      },
      { h2: "Senarai ETA yang merangkumi pasport Brunei dan Malaysia" },
      {
        p: `ETA (subclass 601) mempunyai senarai tersendiri yang merangkumi ${F.etaEligibleCountries} jenis pasport. Antaranya ialah Brunei, Kanada, Hong Kong (Wilayah Pentadbiran Khas China), Jepun, Malaysia, Singapura, Korea Selatan, Taiwan (kecuali pasport rasmi atau diplomatik), Amerika Syarikat dan pasport United Kingdom — British National (Overseas) BN(O). Kos ETA ialah ${F.etaFee}, iaitu caj perkhidmatan bagi penggunaan aplikasi rasmi. Pemegang pasport yang tiada dalam kedua-dua senarai mungkin layak memohon visa pelawat (subclass 600).`,
      },
      {
        note: "Pasport Brunei dan Malaysia tersenarai untuk ETA. Senarai ini boleh berubah, jadi sila semak halaman rasmi sebelum memohon.",
      },
      { h2: "Pasport yang tersenarai dalam kedua-dua senarai" },
      {
        p: `Menurut perbandingan kami terhadap kedua-dua senarai rasmi, ${F.bothListsCountries} jenis pasport terdapat dalam kedua-dua senarai. Baki ${F.eligibleCountries - F.bothListsCountries} negara eVisitor tidak tersenarai untuk ETA: Bulgaria, Croatia, Cyprus, Republik Czech, Estonia, Hungary, Latvia, Lithuania, Poland, Romania, Slovakia dan Slovenia. Bagi pasport yang terdapat dalam kedua-dua senarai, halaman penerangan ETA menyatakan bahawa pemegang pasport Eropah "mungkin layak" untuk eVisitor dan permohonan eVisitor adalah percuma. Perkara ini tidak berkaitan dengan pasport Brunei atau Malaysia, tetapi wajar diberi perhatian jika anda juga memegang pasport negara Eropah.`,
      },
      { h2: "Situasi lain yang perlu diberi perhatian" },
      {
        ul: [
          "Warganegara Australia tidak boleh memohon eVisitor atau ETA walaupun turut memegang pasport yang tersenarai — mereka tidak memerlukan visa untuk memasuki Australia",
          "Jika melancong sekeluarga, setiap ahli keluarga memerlukan permohonan masing-masing, termasuk kanak-kanak yang didaftarkan dalam pasport ibu bapa",
        ],
      },
      { source: { label: "Department of Home Affairs — eVisitor (subclass 651)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/evisitor-651" } },
      { source: { label: "Department of Home Affairs — Electronic Travel Authority (subclass 601)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/electronic-travel-authority-601" } },
      {
        note: "Senarai boleh berubah. Sebelum memohon, sila semak di halaman rasmi menggunakan pasport yang benar-benar akan anda gunakan untuk perjalanan.",
      },
    ],
    faq: [
      {
        q: "Bolehkah saya memohon eVisitor dengan pasport British National (Overseas) BN(O)?",
        a: "Tidak. Pasport BN(O) dikecualikan daripada eVisitor, sebaliknya tersenarai untuk ETA (subclass 601).",
      },
      {
        q: "Saya tinggal di Eropah tetapi memegang pasport Malaysia. Bolehkah saya memohon eVisitor?",
        a: "Tidak. eVisitor mensyaratkan pemohon ialah warganegara negara yang tersenarai dan memegang pasport sah negara itu; tempat tinggal tidak mengubah perkara ini. Dengan pasport Brunei atau Malaysia, sila mohon ETA.",
      },
    ],
  },
  {
    slug: "eta-transit",
    enSlug: "transit",
    added: ADDED,
    checked: CHECKED,
    title: `Transit di Australia: peraturan ${F.twovHours} jam dan visa transit (subclass 771)`,
    description: `Walaupun hanya transit, anda tetap memerlukan visa atau kebenaran. Kedudukan jika anda memegang ETA, syarat transit tanpa visa dalam ${F.twovHours} jam, dan visa transit untuk tempoh ${F.transitVisaHours} jam.`,
    related: ["eta-eligible-passports", "airport-security-liquids", "major-airports", "eta-vs-evisitor"],
    blocks: [
      {
        p: "Jabatan Hal Ehwal Dalam Negeri Australia menyatakan bahawa semua bukan warganegara Australia memerlukan visa atau kebenaran untuk ke Australia, termasuk pelawat jangka pendek dan penumpang yang hanya transit di kawasan transit lapangan terbang tanpa keluar. Terdapat tiga cara untuk mendapatkan kebenaran ini.",
      },
      { h2: "1. Sudah memegang ETA (atau layak memohonnya)" },
      {
        p: "Jabatan tersebut menyenaraikan eVisitor, ETA, visa pelawat (Visitor visa) dan Kad Perjalanan Perniagaan APEC sebagai visa yang membolehkan transit melalui Australia, dan visa-visa ini juga membenarkan tempoh tinggal yang lebih lama. Jika perjalanan anda melibatkan transit di Australia, ETA yang diperoleh dengan pasport Brunei atau Malaysia sudah merangkuminya.",
      },
      { h2: "2. Transit tanpa visa (TWOV)" },
      {
        p: "Anda boleh transit tanpa visa hanya jika semua syarat berikut dipenuhi:",
      },
      {
        ul: [
          "Anda tiba di Australia melalui udara",
          `Anda memegang tiket penerbangan yang telah disahkan untuk berlepas dari Australia ke negara ketiga dalam tempoh ${F.twovHours} jam selepas ketibaan`,
          "Anda memegang dokumen perjalanan yang sah untuk memasuki negara destinasi",
          "Anda tidak perlu melalui pemeriksaan imigresen atau keluar dari kawasan transit lapangan terbang atas apa-apa sebab sebelum menaiki penerbangan seterusnya",
          "Negara pasport anda tersenarai dalam senarai TWOV",
        ],
      },
      {
        p: "Menurut perbandingan kami terhadap kedua-dua senarai rasmi, semua negara eVisitor terdapat dalam senarai TWOV, dan senarai TWOV juga merangkumi negara lain. Brunei dan Malaysia turut tersenarai dalam senarai TWOV, tetapi semua syarat lain di atas juga mesti dipenuhi. Jabatan tersebut juga menyatakan bahawa maklumat ini tidak terpakai kepada orang tanpa kewarganegaraan dan pelarian.",
      },
      { h2: "Situasi yang memerlukan pemeriksaan imigresen" },
      {
        p: "Contoh biasa yang diberikan oleh Jabatan tersebut ialah apabila anda perlu mengambil dan mendaftar semula bagasi, dan apabila penerbangan seterusnya berlepas dari terminal yang berbeza. Untuk melalui pemeriksaan imigresen, anda memerlukan visa. Jabatan tersebut mencadangkan agar anda mempertimbangkan untuk memohon visa sebagai langkah berjaga-jaga jika anda tidak pasti sama ada anda memenuhi syarat TWOV.",
      },
      { h2: "3. Visa transit (subclass 771)" },
      {
        ul: [
          `Untuk transit melalui Australia selama tidak melebihi ${F.transitVisaHours} jam`,
          "Percuma",
          "Setiap penumpang perlu memohon secara berasingan, termasuk bayi yang didaftarkan dalam pasport ibu bapa",
          "Anda mesti berada di luar Australia semasa memohon dan semasa keputusan dibuat",
        ],
      },
      {
        note: "Jabatan tersebut mengingatkan bahawa jika anda sudah memegang visa Australia, mendapatkan visa transit berkemungkinan menyebabkan visa sedia ada anda terbatal. ETA sendiri sudah membenarkan transit, jadi anda tidak perlu memohon visa transit secara berasingan jika memegang ETA.",
      },
      { source: { label: "Department of Home Affairs — Transit visa (subclass 771)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/transit-771" } },
      { source: { label: "Department of Home Affairs — Travellers eligible to transit without a visa", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/transit-771/travellers-eligible-to-transit-without-visa" } },
      { source: { label: "Department of Home Affairs — Transit facilities at Australian airports", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/transit-771/transit-facilities-at-australian-airports" } },
    ],
    faq: [
      {
        q: "Saya perlu menunggu 10 jam untuk transit di Sydney. Bolehkah saya transit tanpa visa?",
        a: `TWOV tidak terpakai, kerana TWOV mensyaratkan anda menaiki penerbangan seterusnya yang telah disahkan dalam tempoh ${F.twovHours} jam selepas ketibaan. Anda memerlukan visa — dengan pasport Brunei atau Malaysia, anda boleh memohon ETA atau visa transit (subclass 771).`,
      },
      {
        q: "Adakah setiap lapangan terbang mempunyai kawasan transit?",
        a: "Jabatan tersebut menerbitkan halaman penerangan tentang kemudahan transit di lapangan terbang Australia. Sila semak halaman itu untuk lapangan terbang yang akan anda gunakan dan sahkan dengan syarikat penerbangan anda.",
      },
    ],
  },
  {
    slug: "eta-official-site",
    enSlug: "official-site",
    added: ADDED,
    checked: CHECKED,
    title: "Saluran rasmi visa Australia: aplikasi rasmi ETA, ImmiAccount dan cara mengenal pasti penipuan",
    description: "Dengan pasport Brunei atau Malaysia, ETA hanya boleh dipohon melalui aplikasi rasmi Jabatan Hal Ehwal Dalam Negeri; visa lain dipohon melalui ImmiAccount. Alamat rasmi dan amaran penipuan yang diterbitkan oleh Jabatan tersebut.",
    related: ["eta-app-guide", "eta-cost", "eta-status-check", "eta-common-mistakes"],
    blocks: [
      {
        p: "Jabatan Hal Ehwal Dalam Negeri Australia (Department of Home Affairs) menyifatkan ImmiAccount sebagai portal imigresennya dan \"satu-satunya laman web rasmi yang patut digunakan untuk memohon visa Australia\". Namun, ETA (subclass 601) yang dipohon oleh pemegang pasport Brunei dan Malaysia tidak dipohon melalui laman web, tetapi mesti melalui aplikasi rasmi (Australian ETA) yang dikeluarkan oleh Jabatan tersebut. Jika anda tidak dapat menggunakan aplikasi itu, Jabatan tersebut menyatakan bahawa anda boleh memohon visa lain yang sesuai melalui ImmiAccount.",
      },
      { h2: "Alamat rasmi dan aplikasi" },
      {
        ul: [
          "Maklumat visa: immi.homeaffairs.gov.au",
          "Log masuk dan permohonan ImmiAccount: online.immi.gov.au",
          "Aplikasi Australian ETA (untuk ETA sahaja): dikeluarkan oleh Jabatan Hal Ehwal Dalam Negeri Australia (Department of Home Affairs)",
        ],
      },
      { h2: "Kos melalui saluran rasmi" },
      {
        p: `ETA tidak mengenakan caj permohonan visa, tetapi penggunaan aplikasi rasmi dikenakan caj perkhidmatan permohonan sebanyak ${F.etaFee} yang tidak akan dikembalikan. Selain itu, tiada caj rasmi lain.`,
      },
      { h2: "Amaran penipuan daripada Jabatan tersebut" },
      {
        ul: [
          "E-mel yang mendakwa datang daripada Jabatan Hal Ehwal Dalam Negeri Australia tetapi alamat pengirimnya tidak berakhir dengan .gov.au ialah penipuan",
          "Jika seseorang meminta bayaran tambahan untuk mengeluarkan visa (kadangkala dipanggil \"CIS charge\"), tinggalkan segera — kerajaan Australia tidak mengenakan bayaran tambahan untuk mengeluarkan visa",
          "Jika seseorang tidak membenarkan anda melihat permohonan anda sendiri dalam ImmiAccount, ini bermakna mereka menyembunyikan sesuatu",
          "Surat pemberian visa yang tidak dapat disemak dalam VEVO (Visa Entitlement Verification Online) berkemungkinan besar palsu",
          "Pegawai Jabatan tersebut sentiasa memperkenalkan diri apabila menelefon dan tidak akan sekali-kali meminta butiran kad kredit atau kata laluan",
          "Gunakan hanya saluran rasmi kerajaan Australia: laman web Jabatan tersebut, Pusat Pengumpulan Biometrik Australia (Australian Biometric Collection Centres), atau Pesuruhjaya Tinggi, Kedutaan atau Konsulat Australia di negara anda",
        ],
      },
      { h2: "Jika orang lain memohon bagi pihak anda" },
      {
        p: "ImmiAccount boleh dibuat oleh pemohon sendiri, ahli keluarga yang bertindak bagi pihak pemohon, atau rakan yang membantu permohonan. Jabatan tersebut menyatakan bahawa di Australia, adalah menyalahi undang-undang bagi pihak ketiga untuk mengenakan bayaran bagi bantuan imigresen kecuali mereka ejen migrasi berdaftar (registered migration agent) atau peguam yang mempunyai sijil amalan di Australia; dan walaupun permohonan dihantar oleh orang lain, anda tetap perlu memastikan sendiri syarat-syarat visa anda. Bagi ETA, Jabatan tersebut menyatakan bahawa seseorang boleh membantu anda memohon melalui aplikasi, tetapi orang itu mesti berada bersama anda secara fizikal.",
      },
      { source: { label: "Department of Home Affairs — How to avoid being scammed", url: "https://immi.homeaffairs.gov.au/help-support/visa-scams/what-you-need-to-know" } },
      { source: { label: "Department of Home Affairs — Visa scams", url: "https://immi.homeaffairs.gov.au/help-support/visa-scams" } },
      { source: { label: "Department of Home Affairs — Applying online in ImmiAccount", url: "https://immi.homeaffairs.gov.au/help-support/applying-online-or-on-paper/online" } },
      { source: { label: "Department of Home Affairs — Who can help with your application", url: "https://immi.homeaffairs.gov.au/help-support/who-can-help-with-your-application/overview" } },
      { source: { label: "Department of Home Affairs — eVisitor (subclass 651)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/evisitor-651" } },
      { source: { label: "Department of Home Affairs — Electronic Travel Authority (subclass 601)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/electronic-travel-authority-601" } },
      {
        note: "Laman ini ialah laman maklumat bebas dan bukan laman web kerajaan. Kami tidak menerima permohonan dan tidak mengenakan sebarang bayaran.",
      },
    ],
  },
  {
    slug: "customs-allowances",
    enSlug: "customs-allowances",
    added: ADDED,
    title: "Elaun bebas cukai semasa memasuki Australia: barangan umum, minuman beralkohol dan tembakau",
    description: `Orang dewasa boleh membawa barangan umum bernilai ${F.customsGoodsAllowance}, ${F.customsAlcoholLitres} liter minuman beralkohol dan ${F.customsTobaccoGrams} gram tembakau tanpa cukai. Jika melebihi elaun, anda mesti membuat pengisytiharan.`,
    related: ["arriving-in-australia", "money-and-tipping", "tourist-refund-scheme", "smoking-vaping-and-alcohol"],
    blocks: [
      {
        p: "Kastam (customs) dan biosekuriti (biosecurity) ialah dua pemeriksaan yang berbeza. Biosekuriti menilai sama ada sesuatu barang menimbulkan risiko kepada Australia; kastam menilai sama ada barang itu dikenakan duti dan cukai. Lulus satu pemeriksaan tidak bermakna anda tidak akan ditahan di pemeriksaan yang satu lagi.",
      },
      { h2: "Elaun bebas cukai" },
      {
        ul: [
          `Barangan umum: ${F.customsGoodsAllowance} bagi yang berumur ${F.customsAgeMin} tahun ke atas, ${F.customsGoodsAllowanceMinor} bagi yang berumur bawah ${F.customsAgeMin} tahun`,
          `Minuman beralkohol: ${F.customsAlcoholLitres} liter, hanya bagi yang berumur ${F.customsAgeMin} tahun ke atas`,
          `Tembakau: jumlah ${F.customsTobaccoGrams} gram dalam apa jua bentuk, serta satu bungkus rokok yang telah dibuka, hanya bagi yang berumur ${F.customsAgeMin} tahun ke atas`,
        ],
      },
      { h2: "Salah faham yang biasa" },
      {
        ul: [
          "Barangan bebas cukai yang dibeli dalam perjalanan ke Australia juga dikira dalam elaun",
          "Hadiah juga dikira — yang dinilai ialah nilai barang yang anda bawa, bukan jumlah yang anda bayar sendiri",
          "Ahli keluarga tidak semestinya boleh menggabungkan elaun seperti yang disangka; sila semak dahulu sebelum bergantung kepadanya",
        ],
      },
      { h2: "Jika melebihi elaun" },
      {
        p: "Isytiharkan barang tersebut dan tunjukkan bukti pembelian supaya duti dan cukai yang perlu dibayar dapat dikira. Tidak mengisytiharkan barang yang melebihi elaun boleh menyebabkan denda, pendakwaan atau pembatalan visa. Membuat pengisytiharan hanya bermakna anda membayar jumlah yang sepatutnya.",
      },
      { source: { label: "Australian Border Force / Home Affairs — Duty free concessions", url: "https://www.abf.gov.au/entering-and-leaving-australia/duty-free" } },
      {
        note: `Wang tunai juga tertakluk kepada peraturan pengisytiharan di sempadan: jika jumlah nilai wang tunai dan instrumen seperti cek kembara mencapai ${F.cashReportThreshold} atau lebih, anda mesti mengisytiharkannya — cara membuat pengisytiharan diterangkan di halaman tentang wang di Australia.`,
      },
    ],
  },
  {
    slug: "eta-if-refused",
    enSlug: "if-your-application-is-refused",
    added: ADDED,
    title: "Apa yang perlu dilakukan jika permohonan ETA anda tidak diluluskan?",
    description: "Permohonan yang tidak diluluskan mengubah langkah anda seterusnya. Apa yang perlu disemak, apa yang tidak patut dilakukan, dan mengapa memohon semula dengan segera biasanya bukan cara yang baik.",
    related: ["eta-common-mistakes", "eta-app-guide", "eta-status-check", "eta-vs-evisitor"],
    blocks: [
      {
        p: `Kebanyakan permohonan mendapat keputusan dalam tempoh ${DECISION}. Jika ETA anda tidak diluluskan, perkara paling penting ialah memahami sebabnya sebelum mengambil sebarang tindakan.`,
      },
      { h2: "Jangan terus memohon semula" },
      {
        p: "Menghantar semula permohonan dengan maklumat yang sama biasanya akan memberikan keputusan yang sama, dan rekod permohonan berulang tidak membantu anda. Halaman penerangan ETA Jabatan tersebut juga menyatakan bahawa selepas permohonan dirujuk (referral), menghantar semula permohonan ETA melalui aplikasi hanya akan memberikan keputusan yang sama. Sila baca kandungan notis dengan teliti terlebih dahulu.",
      },
      { h2: "Sebab yang biasa" },
      {
        ul: [
          "Pasport tidak tersenarai untuk ETA. Dalam keadaan ini, visa pelawat (subclass 600) mungkin merupakan laluan yang betul",
          "Maklumat yang diisi tidak sepadan sepenuhnya dengan pasport. Nama, nombor dan tarikh mesti sama seperti yang tercetak dalam pasport",
          "Pengisytiharan berkaitan kesihatan atau perwatakan memerlukan semakan oleh pegawai dan tidak dapat diputuskan secara automatik",
        ],
      },
      { h2: "Jika tiket penerbangan sudah ditempah" },
      {
        p: "Jangan berlepas seperti biasa dengan anggapan masalah ini boleh diselesaikan di lapangan terbang. Tanpa visa yang sah, syarikat penerbangan tidak akan membenarkan anda menaiki pesawat. Sebelum permohonan yang betul selesai, hubungi syarikat penerbangan anda untuk menukar tarikh.",
      },
      {
        note: `Permohonan yang tidak diluluskan berbeza daripada visa yang dibatalkan. Jika visa yang sedang dipegang dibatalkan, tempoh larangan sehingga ${F.visaCancelExclusionYears} tahun mungkin dikenakan ke atas permohonan akan datang.`,
      },
      { source: { label: "Department of Home Affairs — eVisitor (subclass 651)", url: F.officialUrl } },
      { source: { label: "Department of Home Affairs — Electronic Travel Authority (subclass 601)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/electronic-travel-authority-601" } },
    ],
  },
  {
    slug: "travel-authorisations-compared",
    enSlug: "travel-authorisations-compared",
    added: ADDED,
    title: "Kebenaran perjalanan elektronik mana yang perlu dipohon? Perbandingan NZeTA, ETA Australia, K-ETA, ESTA dan lain-lain",
    description: "Namanya hampir sama, tetapi peraturannya sangat berbeza. Destinasi bagi setiap sistem, kosnya, dan kesilapan biasa apabila sistem-sistem ini dikelirukan.",
    related: ["eta-vs-evisitor", "eta-cost", "eta-official-site"],
    blocks: [
      {
        p: "Pada pandangan pertama, kebenaran perjalanan elektronik setiap negara kelihatan serupa, tetapi hakikatnya tidak. Setiap negara mempunyai sistem sendiri, senarai kelayakan sendiri, harga sendiri, malah takrif \"dokumen apakah ini sebenarnya\" juga berbeza — sesetengahnya ialah visa, sesetengahnya pula dinyatakan dengan jelas sebagai bukan visa.",
      },
      {
        p: `Halaman ini menyusun hubungan antara sistem-sistem tersebut. Untuk ke Australia, pasport Brunei dan Malaysia menggunakan ETA (subclass 601) dengan kos ${F.etaFee}.`,
      },
      {
        note: "Satu peraturan terpakai di mana-mana: mohon melalui laman web atau aplikasi kerajaan sendiri. Tiada ejen yang dapat mempercepat keputusan. Laman yang mengenakan bayaran beberapa kali ganda caj rasmi mengisi borang yang sama.",
      },
      { h2: "Australia — eVisitor atau ETA" },
      {
        p: `eVisitor (subclass 651) ialah visa dan percuma (${F.fee}), tetapi hanya dibuka kepada pasport dalam senarai eVisitor. Pasport Brunei dan Malaysia tiada dalam senarai itu, jadi perlu menggunakan ETA (subclass 601) dengan kos ${F.etaFee} yang dipohon melalui aplikasi rasmi. Kedua-duanya membenarkan tempoh tinggal sehingga ${F.stayMonths} bulan bagi setiap lawatan, dan kedua-duanya sah selama ${F.validMonths} bulan.`,
      },
      { h2: "New Zealand — NZeTA" },
      {
        p: "Ini ialah kebenaran perjalanan sebelum berlepas untuk pemegang pasport yang dikecualikan visa, bukan visa. Kosnya terdiri daripada dua bahagian: caj permohonan, dan levi pemuliharaan dan pelancongan pelawat antarabangsa yang dikenakan berasingan, sebab itulah jumlah yang disebut di pelbagai tempat berbeza-beza.",
      },
      { h2: "Korea Selatan — K-ETA" },
      {
        p: "Pada masa ini banyak kewarganegaraan dikecualikan sementara daripada K-ETA, jadi soalan pertama ialah sama ada anda benar-benar memerlukannya, bukan cara memohonnya.",
      },
      { h2: "United Kingdom — ETA" },
      {
        p: "Untuk lawatan ke United Kingdom, Jersey, Guernsey dan Isle of Man selama sehingga 6 bulan. GOV.UK menyatakan kosnya £20, dipohon melalui perkhidmatan rasmi.",
      },
      { source: { label: "GOV.UK — Apply for an electronic travel authorisation (ETA)", url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta" } },
      { h2: "Amerika Syarikat — ESTA, dan Kanada — eTA" },
      {
        p: "Kedua-dua negara mempunyai sistem yang serupa untuk pelawat yang dikecualikan visa. Halaman ini tidak menyenaraikan kosnya kerana semasa penulisan, kami tidak dapat mengesahkan jumlah semasa berdasarkan sumber rasmi, dan harga yang lapuk lebih buruk daripada tiada harga. Sila semak terus laman web rasmi — dan hanya laman web rasmi.",
      },
      {
        ul: [
          "Amerika Syarikat: esta.cbp.dhs.gov",
          "Kanada: canada.ca (Immigration, Refugees and Citizenship Canada, IRCC)",
        ],
      },
      { h2: "Kesilapan yang benar-benar menambah kos" },
      {
        ul: [
          "Menyangka satu kebenaran merangkumi perjalanan ke beberapa negara. Setiap destinasi adalah berasingan, begitu juga semasa transit jika anda keluar dari lapangan terbang.",
          "Menyangka ia ialah visa. Sesetengahnya visa, sesetengahnya bukan, dan perbezaan ini menentukan apa yang boleh anda lakukan selepas tiba.",
          "Menyangka harga yang dinyatakan ialah jumlah keseluruhan. Sesetengah sistem mengenakan cukai tambahan atau caj berbeza mengikut cara permohonan.",
          "Menyangka permohonan melalui ejen berbayar lebih cepat. Borangnya sama, semakannya juga sama.",
        ],
      },
      { h2: "Rujuk pasport anda sendiri, bukan ringkasan orang lain" },
      {
        p: "Senarai kelayakan boleh berubah, dan jika anda memegang dua pasport, jawapannya sering berbeza. Setiap sistem di atas mempunyai cara semakan rasmi; sila semak menggunakan pasport yang benar-benar akan anda gunakan.",
      },
    ],
  },
  /* ── 2026-11-15 追加分その2（コーディネーター指示: 束ねページ・FAQ一行は「網羅」と数えない）── */
  {
    slug: "eta-three-months-per-visit",
    enSlug: "three-months-per-visit",
    added: ADDED,
    title: `Bagaimana "${F.stayMonths} bulan bagi setiap lawatan" ETA sebenarnya dikira`,
    description: `ETA sah selama ${F.validMonths} bulan, tetapi setiap lawatan dihadkan kepada ${F.stayMonths} bulan. Kedua-dua angka ini dikira secara berasingan, dan mencampuradukkannya ialah kesilapan biasa semasa merancang perjalanan.`,
    related: ["arriving-in-australia", "public-holidays", "driving-in-australia"],
    blocks: [
      {
        p: `ETA (subclass 601) sah selama ${F.validMonths} bulan dari tarikh dikeluarkan, dan anda boleh memasuki Australia berkali-kali dalam tempoh itu. Namun, ini tidak bermakna anda boleh tinggal di Australia secara berterusan selama ${F.validMonths} bulan — setiap lawatan dihadkan kepada ${F.stayMonths} bulan.`,
      },
      { h2: "Dua jam, bukan satu" },
      {
        ul: [
          `Tempoh sah visa — ${F.validMonths} bulan, dikira dari tarikh dikeluarkan, bukan dari kemasukan pertama`,
          `Setiap lawatan — ${F.stayMonths} bulan, dikira dari setiap ketibaan`,
          "Bilangan kemasukan — boleh masuk berkali-kali dalam tempoh sah",
        ],
      },
      {
        p: `Jadi, visa yang dikeluarkan pada bulan Januari akan tamat pada bulan Januari tahun berikutnya, sama ada digunakan atau tidak. Jika anda masuk pada bulan Disember, anda masih boleh tinggal selama ${F.stayMonths} bulan, tetapi selepas visa tamat, anda tidak boleh masuk semula.`,
      },
      { h2: `Perkara yang tidak termasuk dalam ${F.stayMonths} bulan ini` },
      {
        ul: [
          "Bekerja untuk majikan Australia",
          `Belajar lebih daripada ${F.studyMonths} bulan`,
          "Jaminan kemasukan — kebenaran masuk diputuskan oleh pegawai sempadan",
        ],
      },
      { source: { label: "Department of Home Affairs — eVisitor (subclass 651)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/evisitor-651" } },
      { source: { label: "Department of Home Affairs — Electronic Travel Authority (subclass 601)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/electronic-travel-authority-601" } },
      {
        note: `Memohon semula semasa berada di Australia bukanlah cara untuk melanjutkan tempoh tinggal. Jika anda perlu tinggal lebih daripada ${F.stayMonths} bulan dalam satu lawatan, semak visa pelawat (subclass 600) sebelum berlepas.`,
      },
    ],
  },
  {
    slug: "eta-leaving-and-returning",
    enSlug: "leaving-and-returning",
    added: ADDED,
    title: `Bolehkah ${F.stayMonths} bulan dikira semula jika anda keluar dan kembali ke Australia?`,
    description: `Setiap kemasukan memulakan semula kiraan ${F.stayMonths} bulan, tetapi keluar masuk berulang kali dalam tempoh singkat akan menimbulkan pertanyaan, dan pegawai sempadan boleh menolak kemasukan.`,
    related: ["arriving-in-australia", "tourist-refund-scheme", "airport-security-liquids"],
    blocks: [
      {
        p: `Setiap ketibaan memulakan tempoh tinggal baharu sehingga ${F.stayMonths} bulan. Jadi, pergi ke New Zealand atau Bali dan kembali semasa ETA masih sah memang memulakan semula kiraan bagi setiap lawatan.`,
      },
      { h2: "Tetapi ini ialah visa pelawat" },
      {
        p: `ETA dikeluarkan atas dasar bahawa anda datang untuk melawat. Seseorang yang berada di Australia selama 9 daripada ${F.validMonths} bulan setahun dan hanya keluar sebentar setiap kali bukan sedang melawat, tetapi sedang tinggal di Australia dengan visa pelawat. Pegawai sempadan melihat corak keluar masuk keseluruhan dalam pasport anda, bukan hanya kemasukan kali ini.`,
      },
      { h2: "Perkara yang mungkin diminta semasa masuk semula" },
      {
        ul: [
          "Tiket penerbangan keluar atau pulang",
          "Dana yang mencukupi untuk menampung tempoh tinggal",
          "Bukti bahawa anda akan pulang: pekerjaan, pengajian, perjanjian sewa, keluarga",
          "Sebab anda kembali dalam masa yang begitu singkat",
        ],
      },
      { h2: "Jika kemasukan ditolak" },
      {
        p: "Visa yang sah ialah kebenaran untuk melakukan perjalanan ke Australia, bukan jaminan kemasukan. Jika pegawai sempadan tidak berpuas hati bahawa anda pelawat sebenar, visa anda boleh dibatalkan di sempadan dan anda mungkin dihantar pulang dengan penerbangan terawal yang ada. Rekod ini akan kekal dan menjejaskan permohonan anda pada masa hadapan.",
      },
      { source: { label: "Department of Home Affairs — eVisitor (subclass 651)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/evisitor-651" } },
      { source: { label: "Department of Home Affairs — Electronic Travel Authority (subclass 601)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/electronic-travel-authority-601" } },
      {
        note: `ETA tidak boleh digunakan lagi sebaik sahaja tamat tempoh — iaitu ${F.validMonths} bulan selepas dikeluarkan. Jika anda merancang untuk kembali ke Australia menjelang akhir tempoh ini, semak tarikh ETA dikeluarkan sebelum menempah tiket.`,
      },
    ],
  },
  {
    slug: "border-questions",
    enSlug: "border-questions",
    added: ADDED,
    title: "Soalan yang akan ditanya semasa tiba di Australia",
    description: "Imigresen, kastam dan biosekuriti ialah tiga pemeriksaan berbeza, dan setiap satunya bertanya soalan yang berbeza. Jika anda tahu pemeriksaan mana bertanya apa, barisan akan bergerak lebih cepat.",
    related: ["arriving-in-australia", "smartgate-australia", "bringing-medicines"],
    blocks: [
      {
        p: "Penumpang yang tiba perlu melalui bukan satu, tetapi tiga pemeriksaan. Setiap satu dikendalikan oleh pihak yang berbeza dan mengambil berat tentang perkara yang berbeza. Memberikan jawapan yang salah kepada pemeriksaan yang salah itulah punca orang tersekat.",
      },
      { h2: "1. Imigresen — adakah anda pelawat sebenar" },
      {
        ul: [
          "Berapa lama anda akan tinggal dan di mana",
          "Sama ada anda memegang tiket keluar atau pulang",
          "Dari mana datangnya wang perbelanjaan perjalanan anda",
          "Sama ada anda bercadang untuk bekerja — pemegang ETA tidak boleh bekerja",
        ],
      },
      { h2: "2. Kastam — sama ada duti perlu dibayar" },
      {
        p: `Barang yang melebihi elaun bebas cukai dan wang tunai yang mencapai had pengisytiharan mesti diisytiharkan. Elaun barangan umum ialah ${F.customsGoodsAllowance} bagi yang berumur ${F.customsAgeMin} tahun ke atas (${F.customsGoodsAllowanceMinor} bagi yang berumur bawah ${F.customsAgeMin} tahun).`,
      },
      { h2: "3. Biosekuriti — apa yang ada dalam bagasi anda" },
      {
        p: "Pelawat yang tidak bersedia paling kerap ditahan di pemeriksaan ini. Australia akan bertanya tentang makanan, tumbuhan dan produk haiwan, serta apa-apa barang yang pernah terkena tanah atau air tawar. Membuat pengisytiharan tidak merugikan anda; tidak mengisytiharkan pula boleh menyebabkan anda kehilangan visa.",
      },
      { h2: "Kad Penumpang Masuk (Incoming Passenger Card)" },
      {
        p: "Jawapan untuk kastam dan biosekuriti ditulis dalam Kad Penumpang Masuk yang diisi sebelum mendarat. Isi dengan teliti: kad ini ialah pengisytiharan yang mempunyai kesan undang-undang, dan jika pegawai menemui barang yang tidak diisytiharkan dalam bagasi anda, kad ini akan dijadikan bukti bahawa anda telah menyatakan tidak membawanya.",
      },
      { source: { label: "Australian Border Force / Home Affairs — Duty free concessions", url: "https://www.abf.gov.au/entering-and-leaving-australia/duty-free" } },
      {
        note: "Jika tidak pasti sama ada sesuatu perlu diisytiharkan, tandakan \"Ya\" dan biarkan pegawai membuat keputusan. Tiada penalti untuk mengisytiharkan barang yang ternyata dibenarkan.",
      },
    ],
  },
  {
    slug: "biosecurity",
    enSlug: "biosecurity",
    added: ADDED,
    title: "Biosekuriti Australia: apa yang perlu diisytiharkan, dan mengapa visa boleh dibatalkan",
    description: `Tidak mengisytiharkan barang biosekuriti boleh dikenakan denda sehingga ${F.biosecurityPenaltyUnits} unit penalti; bagi pemegang visa, visa juga boleh dibatalkan dengan larangan kemasukan selama ${F.visaCancelExclusionYears} tahun.`,
    related: ["arriving-in-australia", "bringing-medicines", "smartgate-australia"],
    blocks: [
      {
        p: "Australia ialah sebuah pulau yang mahu melindungi pertaniannya, maka peraturan biosekuritinya sangat ketat dan dikuatkuasakan di lapangan terbang, bukan diproses kemudian di pejabat. Pelawat yang menganggap pengisytiharan sebagai formaliti sahaja ialah mereka yang akan ditangkap.",
      },
      { h2: "Penalti" },
      {
        p: `Notis pelanggaran (infringement notice) bagi barang yang tidak diisytiharkan boleh dikenakan denda sehingga ${F.biosecurityPenaltyUnits} unit penalti (penalty units). ⚠️ Nilai setiap unit penalti ditetapkan oleh undang-undang dan dinaikkan secara berkala: halaman pihak berkuasa yang berkenaan menyatakan ${F.biosecurityPenaltyUnits} unit bersamaan ${F.biosecurityFineDaff}, manakala kenyataan media menteri yang mengumumkan pelarasan 2023 mengira ${F.biosecurityPenaltyUnits} unit yang sama sebagai ${F.biosecurityFineIndexed}. Sebelum bergantung pada angka ini, sila semak jumlah semasa di halaman rasmi.`,
      },
      { h2: "Bagi pemegang visa, denda bukanlah akibat paling buruk" },
      {
        p: `Pelawat yang menerima notis pelanggaran boleh dirujuk untuk pertimbangan pembatalan visa. Jika visa dibatalkan, anda akan dihantar keluar dari Australia dengan penerbangan terawal yang ada dan tidak boleh memohon semula dalam tempoh larangan ${F.visaCancelExclusionYears} tahun.`,
      },
      { h2: "Barang yang sebenarnya akan ditemui" },
      {
        ul: [
          "Apa-apa makanan — termasuk snek yang diberikan dalam pesawat",
          "Daging, produk tenusu, telur, madu, dan apa-apa yang mengandungi bahan-bahan ini",
          "Buah-buahan dan sayur-sayuran segar, biji benih, kacang",
          "Bahan tumbuhan — barangan kayu, barangan anyaman, bunga",
          "Kasut mendaki, khemah dan peralatan sukan yang terdapat tanah atau tumbuhan",
          "Apa-apa barang yang pernah digunakan di sekitar haiwan atau dalam air tawar",
        ],
      },
      { h2: "Sebelum berkemas" },
      {
        ul: [
          "Bersihkan tanah pada kasut dan peralatan di rumah, bukan semasa beratur",
          "Habiskan atau buang makanan sebelum mendarat",
          "Isytiharkan cenderamata kayu dan anyaman — ia barang berisiko, bukan sekadar perhiasan kecil",
        ],
      },
      { source: { label: "Department of Agriculture, Fisheries and Forestry — Infringement notices at the airport", url: "https://www.agriculture.gov.au/biosecurity-trade/policy/legislation/compliance/infringement-notice-scheme/infringement-notices-at-the-airport" } },
      {
        note: "Tong pelupusan disediakan sebelum pemeriksaan biosekuriti dan boleh digunakan secara percuma. Jika barang ditemui selepas anda mengisytiharkan \"tiada\", akibatnya tidak lagi percuma.",
      },
    ],
  },
  {
    slug: "eta-work-and-study",
    enSlug: "working-and-studying",
    added: ADDED,
    title: `Perkara yang tidak boleh dilakukan dengan ETA: bekerja, dan belajar lebih daripada ${F.studyMonths} bulan`,
    description: `ETA ialah visa pelawat. Bekerja untuk majikan Australia tidak dibenarkan, dan pengajian dihadkan kepada ${F.studyMonths} bulan.`,
    related: ["arriving-in-australia", "healthcare-for-visitors", "eta-validity-and-stay"],
    blocks: [
      {
        p: `Oleh sebab ETA boleh dipohon dengan telefon dan keputusannya cepat, ada yang menganggapnya sebagai kebenaran mudah untuk melakukan apa sahaja dalam tempoh ${F.stayMonths} bulan. Hakikatnya tidak begitu. Ia ialah visa pelawat yang mempunyai syarat, dan syarat-syarat ini dikuatkuasakan.`,
      },
      { h2: "Bekerja" },
      {
        p: "Anda tidak boleh bekerja untuk majikan Australia. Lawatan perniagaan dan bekerja ialah dua perkara berbeza: menghadiri mesyuarat, rundingan atau persidangan biasanya tidak menjadi masalah; dibayar oleh syarikat Australia untuk melakukan sesuatu kerja pula tidak dibenarkan.",
      },
      { h2: "Bekerja dari jauh untuk majikan di luar negara" },
      {
        p: "Bekerja dari jauh untuk majikan anda di luar negara (contohnya di Brunei atau Malaysia) ialah kawasan kelabu yang bergantung pada keadaan sebenar, dan bukan sesuatu yang boleh diputuskan oleh laman maklumat bagi pihak anda. Jika perjalanan anda bergantung pada jawapan ini, sila dapatkan pengesahan daripada Jabatan Hal Ehwal Dalam Negeri Australia sebelum menempah tiket.",
      },
      { h2: "Belajar" },
      {
        p: `Pengajian dihadkan kepada ${F.studyMonths} bulan. Kursus jangka pendek dibenarkan, tetapi satu semester penuh tidak. Pengajian yang lebih lama memerlukan visa pelajar yang mesti dipohon sebelum berlepas.`,
      },
      { h2: "Mengapa perkara ini lebih penting daripada yang disangka" },
      {
        p: `Melanggar syarat visa boleh menyebabkan visa dibatalkan, pengusiran, dan tempoh larangan sehingga ${F.visaCancelExclusionYears} tahun. Akibat kesilapan ini bukan denda, tetapi tidak dapat kembali lagi.`,
      },
      { source: { label: "Department of Home Affairs — eVisitor (subclass 651)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/evisitor-651" } },
      { source: { label: "Department of Home Affairs — Electronic Travel Authority (subclass 601)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/electronic-travel-authority-601" } },
    ],
  },
  {
    slug: "eta-travelling-with-children",
    enSlug: "travelling-with-children",
    added: ADDED,
    title: "Adakah kanak-kanak juga memerlukan ETA sendiri?",
    description: "Setiap penumpang memerlukan visa sendiri, termasuk bayi. Kanak-kanak tidak termasuk dalam ETA ibu bapa dan perlu dipohon menggunakan pasport kanak-kanak itu sendiri.",
    related: ["arriving-in-australia", "smartgate-australia", "healthcare-for-visitors"],
    blocks: [
      {
        p: "Ya. ETA dikaitkan dengan satu pasport, jadi setiap ahli keluarga memerlukan ETA masing-masing — termasuk bayi yang duduk di riba ibu bapa dalam pesawat.",
      },
      { h2: "Cara memohon untuk kanak-kanak" },
      {
        p: "Mohon atas nama kanak-kanak itu sendiri dan menggunakan pasport kanak-kanak itu sendiri. Jabatan tersebut menyatakan bahawa ahli keluarga yang memohon pada telefon yang sama boleh menghantar dan membayar bersama; seseorang juga boleh membantu permohonan, tetapi orang itu mesti berada bersama pemohon secara fizikal.",
      },
      { h2: "Semak pasport terlebih dahulu" },
      {
        p: `Pasport kanak-kanak selalunya mempunyai tempoh sah yang lebih pendek daripada pasport dewasa. Jika pasport tamat dalam tempoh sah ETA selama ${F.validMonths} bulan, ia sering menimbulkan masalah kemudian, kerana visa terikat pada pasport yang digunakan semasa dikeluarkan.`,
      },
      { h2: "Jika kanak-kanak melancong dengan seorang ibu bapa sahaja atau dengan orang lain" },
      {
        p: "Australia mungkin bertanya tentang persetujuan di sempadan. Membawa surat persetujuan yang ditandatangani oleh ibu bapa yang tidak ikut serta, serta salinan apa-apa dokumen berkaitan hak penjagaan, bukanlah syarat visa, tetapi dapat mengelakkan kelewatan yang boleh dijangka.",
      },
      { source: { label: "Department of Home Affairs — eVisitor (subclass 651)", url: F.officialUrl } },
      { source: { label: "Department of Home Affairs — Electronic Travel Authority (subclass 601)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/electronic-travel-authority-601" } },
    ],
  },
  {
    slug: "eta-passport-and-details",
    enSlug: "passport-and-details",
    added: ADDED,
    title: "ETA terikat pada satu pasport — pastikan butirannya betul",
    description: "ETA dikaitkan dengan pasport yang digunakan semasa memohon. Pasport baharu, nama yang tidak sepadan atau pasport kewarganegaraan yang salah akan menyebabkan anda ditahan di kaunter daftar masuk.",
    related: ["eta-common-mistakes", "eta-new-passport", "eta-app-guide"],
    blocks: [
      {
        p: "ETA tidak mempunyai pelekat dan tiada dokumen yang perlu dicetak. Ia ialah rekod yang dikaitkan dengan nombor pasport anda, dan syarikat penerbangan akan menyemak rekod ini semasa anda mendaftar masuk. Jika pasport di tangan anda bukan pasport dalam rekod, visa itu seolah-olah tidak wujud.",
      },
      { h2: "Pasport baharu bermakna permohonan baharu" },
      {
        p: "Halaman penerangan ETA Jabatan tersebut menyatakan bahawa apabila anda mendapat pasport baharu, ETA sedia ada tidak lagi sah dan anda perlu memohon semula, walaupun ETA asal masih dalam tempoh sah. Sila mohon semula dengan pasport baharu sebelum berlepas.",
      },
      { h2: "Butiran mesti sepadan sepenuhnya dengan pasport" },
      {
        p: "Jabatan tersebut menyatakan bahawa butiran ETA mesti sepadan sepenuhnya dengan pasport, dan selepas ETA dikeluarkan, Jabatan tersebut tidak dapat mengubah butiran ini. Aplikasi rasmi membaca pasport untuk mengisi butiran secara automatik, tetapi jika ada medan yang anda ubah atau isi sendiri, semak satu per satu:",
      },
      {
        ul: [
          "Nama mengikut ejaan dalam zon boleh baca mesin (MRZ) pasport, bukan ejaan yang biasa anda gunakan",
          "Semak nombor pasport aksara demi aksara — angka 0 dan huruf O, angka 1 dan huruf I",
          "Kewarganegaraan mengikut yang tercatat dalam pasport, bukan tempat tinggal",
        ],
      },
      { h2: "Jika anda mempunyai dua kewarganegaraan" },
      {
        p: "Gunakan pasport yang terikat dengan ETA anda untuk perjalanan. Memegang kewarganegaraan lain tidak menyebabkan anda hilang kelayakan, tetapi menunjukkan pasport yang salah semasa daftar masuk akan menimbulkan masalah.",
      },
      { source: { label: "Department of Home Affairs — eVisitor (subclass 651)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/evisitor-651" } },
      { source: { label: "Department of Home Affairs — Electronic Travel Authority (subclass 601)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/electronic-travel-authority-601" } },
      {
        note: `Kos rasmi ETA ialah caj perkhidmatan aplikasi sebanyak ${F.etaFee}. Laman web yang mengenakan bayaran lebih tinggi dan menawarkan untuk menghantar permohonan bagi pihak anda ialah pihak ketiga yang menambah keuntungan sendiri di atas caj rasmi, bukan saluran rasmi.`,
      },
    ],
  },
  {
    slug: "eta-new-passport",
    enSlug: "new-passport-after-approval",
    added: ADDED,
    title: "Apa yang perlu dilakukan jika anda mendapat pasport baharu selepas ETA diluluskan?",
    description: "ETA terikat pada pasport yang digunakan semasa dikeluarkan. Jabatan Hal Ehwal Dalam Negeri menyatakan bahawa selepas mendapat pasport baharu, ETA sedia ada tidak lagi sah dan anda perlu memohon semula dengan pasport baharu.",
    related: ["eta-passport-and-details", "eta-common-mistakes", "eta-app-guide"],
    blocks: [
      {
        p: "Pasport diperbaharui kerana tamat tempoh, diganti kerana hilang, atau dikeluarkan semula kerana pertukaran nama — dalam situasi ini, ramai tidak pasti sama ada ETA asal masih boleh digunakan. Jawapannya: ETA tidak dipindahkan secara automatik ke pasport baharu.",
      },
      { h2: "Apa yang sebenarnya berlaku" },
      {
        p: "ETA terikat pada nombor pasport yang digunakan semasa dikeluarkan, dan syarikat penerbangan serta sistem sempadan menyemak pasport yang anda tunjukkan. Halaman penerangan ETA Jabatan tersebut menyatakan bahawa jika anda mendapat pasport baharu, ETA sedia ada tidak lagi sah dan anda perlu memohon semula.",
      },
      { h2: "Apa yang perlu dilakukan" },
      {
        ul: [
          "Selepas menerima pasport baharu, mohon semula ETA dengan pasport baharu melalui aplikasi rasmi",
          `Permohonan semula juga dikenakan caj perkhidmatan aplikasi sebanyak ${F.etaFee}`,
          "Jangan menganggap anda boleh berlepas dengan pasport lama dan ETA asal",
        ],
      },
      {
        note: "Uruskan sebaik sahaja anda menerima pasport baharu, jangan tunggu sehingga di lapangan terbang. Jika masa mencukupi, ini hanyalah prosedur biasa; jika masa tidak mencukupi, ia menjadi masalah besar.",
      },
      {
        note: "Perkara ini berbeza daripada eVisitor. Jika anda menemui penerangan dalam talian yang mengatakan \"selepas menukar pasport, cukup maklumkan kepada Jabatan tersebut dan tidak perlu memohon semula\", itu ialah peraturan eVisitor dan tidak terpakai kepada ETA yang dipegang dengan pasport Brunei atau Malaysia.",
      },
      { source: { label: "Department of Home Affairs — eVisitor (subclass 651)", url: F.officialUrl } },
      { source: { label: "Department of Home Affairs — Electronic Travel Authority (subclass 601)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/electronic-travel-authority-601" } },
    ],
  },
];
