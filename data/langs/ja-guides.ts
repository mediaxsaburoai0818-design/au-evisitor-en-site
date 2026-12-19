import { FACTS as F } from "./_schema";
import type { Article } from "./_schema";
const DECISION = "数分から数日"; // = F.decisionTypical（表示用）

/**
 * 日本語版ガイド（2026-12-19 追加）。zh-tw-guides.ts と同じ14本・同じ順序・同じ enSlug。
 * 読者＝日本のパスポート保持者。結論＝日本は eVisitor（subclass 651）の対象外、ETA（subclass 601）の対象。
 *   ETA は公式アプリのみで申請・サービス料 F.etaFee。日本は TWOV（ビザなし乗り継ぎ）対象国。
 * ⚠️ 数値は F（data/facts.ts）から入れる。本文に直接書かない。
 * ⚠️ eVisitor の申請を勧めない。台湾固有の記述（公用・外交旅券の除外など）は日本に当てはまる事実だけ置き換え、他は削除。
 * ⚠️ スラッグは英語 ASCII（slugs/ja.txt の右列）。
 */
const CHECKED = "2026年11月15日";
const ADDED = "2026-12-19";

export const jaGuides: Article[] = [
  {
    slug: "eta-eligible-passports",
    enSlug: "eligible-passports",
    added: ADDED,
    checked: CHECKED,
    title: `eVisitor の対象パスポートは？${F.eligibleCountries}か国の一覧と、日本のパスポートが ETA になる理由`,
    description: `eVisitor はヨーロッパ${F.eligibleCountries}か国の国籍者だけが対象です。対象国の一覧、対象外となる英国パスポートの種類、そして日本のパスポートが含まれる ETA（subclass 601）の対象リストをまとめました。`,
    related: ["eta-vs-evisitor", "japan-passport-australia-visa", "eta-transit", "eta-app-guide"],
    blocks: [
      {
        p: `結論から言うと、日本のパスポートは eVisitor（subclass 651）の対象リストには含まれておらず、ETA（subclass 601）の対象リストに含まれています。eVisitor の対象かどうかは、居住地ではなく国籍と所持しているパスポートで決まります。オーストラリア内務省（Department of Home Affairs）は、申請者が${F.eligibleCountries}か国のいずれかの国籍を持ち、その国の有効なパスポートを所持している必要があるとしています。`,
      },
      { h2: `eVisitor の対象${F.eligibleCountries}か国` },
      {
        p: "アンドラ、オーストリア、ベルギー、ブルガリア、クロアチア、キプロス、チェコ、デンマーク、エストニア、フィンランド、フランス、ドイツ、ギリシャ、ハンガリー、アイスランド、アイルランド、イタリア、ラトビア、リヒテンシュタイン、リトアニア、ルクセンブルク、マルタ、モナコ、オランダ、ノルウェー、ポーランド、ポルトガル、ルーマニア、サンマリノ、スロバキア、スロベニア、スペイン、スウェーデン、スイス、英国（英国市民 British Citizen のパスポートに限る）、バチカン。",
      },
      { h2: "eVisitor の対象にならないパスポート" },
      {
        ul: [
          "英国は英国市民（British Citizen）のパスポートだけが対象です",
          "英国海外国民（BN(O)）、英国属領市民（British Dependent Territories Citizen）、英国海外市民（British Overseas Citizen）、英国保護民（British Protected Person）、英国臣民（British Subject）のパスポートは使えません",
          "非市民用パスポート、身分証明書（certificate of identity）、Titre de Voyage などの渡航文書も使えません",
          "バチカンのパスポートは、所持者がバチカン（聖座）の国民であると記載されている必要があります",
        ],
      },
      { h2: "日本のパスポートが含まれる ETA の対象リスト" },
      {
        p: `ETA（subclass 601）には独自の対象リストがあり、${F.etaEligibleCountries}種類のパスポートが含まれています。ブルネイ、カナダ、香港（中国香港特別行政区）、日本、マレーシア、シンガポール、韓国、台湾（公用・外交旅券を除く）、米国、英国海外国民（BN(O)）のパスポートなどです。ETA の費用は公式アプリのサービス料として ${F.etaFee} です。どちらのリストにも含まれないパスポートの場合は、訪問者ビザ（subclass 600）を申請できる可能性があります。`,
      },
      {
        note: "日本のパスポートは ETA の対象リストに含まれています。リストは変更されることがあるため、申請前に公式ページでご確認ください。",
      },
      { h2: "両方のリストに含まれるパスポート" },
      {
        p: `当サイトで2つの公式リストを照合したところ、${F.bothListsCountries}種類のパスポートが両方のリストに含まれていました。残りの${F.eligibleCountries - F.bothListsCountries}か国（ブルガリア、クロアチア、キプロス、チェコ、エストニア、ハンガリー、ラトビア、リトアニア、ポーランド、ルーマニア、スロバキア、スロベニア）は ETA のリストに含まれていません。両方のリストに含まれるパスポートについて、ETA の案内ページには、ヨーロッパのパスポート所持者は eVisitor の対象となる「可能性がある」こと、eVisitor の申請は無料であることが記載されています。日本のパスポートには関係しませんが、ヨーロッパの国のパスポートもお持ちの方は留意してください。`,
      },
      { h2: "そのほかの注意点" },
      {
        ul: [
          "オーストラリア市民は、対象リストの国のパスポートを併せて持っていても eVisitor や ETA を申請できません。オーストラリアへの入国にビザは不要です",
          "家族旅行では、親のパスポートに記載されている子どもも含め、一人ひとりに申請が必要です",
        ],
      },
      { source: { label: "Department of Home Affairs — eVisitor (subclass 651)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/evisitor-651" } },
      { source: { label: "Department of Home Affairs — Electronic Travel Authority (subclass 601)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/electronic-travel-authority-601" } },
      {
        note: "対象リストは変わることがあります。申請前に、実際に使うパスポートで公式ページをご確認ください。",
      },
    ],
    faq: [
      {
        q: "英国海外国民（BN(O)）のパスポートで eVisitor を申請できますか？",
        a: "できません。BN(O) パスポートは eVisitor の対象外で、ETA（subclass 601）の対象リストに含まれています。",
      },
      {
        q: "ヨーロッパに住んでいますが、日本のパスポートで eVisitor を申請できますか？",
        a: "できません。eVisitor は対象国の国籍を持ち、その国の有効なパスポートを所持していることが条件で、居住地によって変わることはありません。日本のパスポートでは ETA を申請してください。",
      },
    ],
  },
  {
    slug: "eta-transit",
    enSlug: "transit",
    added: ADDED,
    checked: CHECKED,
    title: `オーストラリアでの乗り継ぎ：${F.twovHours}時間ルールと通過ビザ（subclass 771）`,
    description: `乗り継ぎだけでもビザまたは渡航許可が必要です。ETA を持っている場合の扱い、${F.twovHours}時間以内のビザなし乗り継ぎの条件、${F.transitVisaHours}時間までの通過ビザについて解説します。`,
    related: ["eta-eligible-passports", "airport-security-liquids", "major-airports", "eta-vs-evisitor"],
    blocks: [
      {
        p: "オーストラリア内務省によると、オーストラリア市民以外の人がオーストラリアに入るにはビザまたは渡航許可が必要です。短期滞在の旅行者や、空港の外に出ずトランジットエリアで乗り継ぐだけの旅行者も含まれます。この許可を得る方法は3つあります。",
      },
      { h2: "1. ETA を持っている（または申請できる）場合" },
      {
        p: "内務省は、eVisitor、ETA、訪問者ビザ（Visitor visa）、APEC ビジネス・トラベル・カードを、オーストラリアでの乗り継ぎに使えるビザとして挙げています。これらはより長い滞在も認めるものです。旅程にオーストラリアでの乗り継ぎが含まれていても、日本のパスポートで取得した ETA があれば対応できます。",
      },
      { h2: "2. ビザなし乗り継ぎ（TWOV）" },
      {
        p: "次の条件をすべて満たす場合に限り、ビザなしで乗り継ぐことができます。",
      },
      {
        ul: [
          "飛行機でオーストラリアに到着すること",
          `到着後${F.twovHours}時間以内にオーストラリアを出発して第三国へ向かう、確定済みの航空券を持っていること`,
          "目的地の国に入国できる有効な渡航文書を持っていること",
          "次の便に搭乗するまでに、理由を問わず入国審査を受けたり空港のトランジットエリアを出たりする必要がないこと",
          "所持するパスポートの国が TWOV の対象リストに含まれていること",
        ],
      },
      {
        p: "当サイトで2つの公式リストを照合したところ、eVisitor の対象国はすべて TWOV の対象リストに含まれており、TWOV のリストにはそれ以外の国も含まれています。日本も TWOV の対象リストに含まれていますが、上記のほかの条件もすべて満たす必要があります。なお内務省は、この案内は無国籍者や難民には適用されないとしています。",
      },
      { h2: "入国審査を受ける必要がある場合" },
      {
        p: "内務省がよくある例として挙げているのは、手荷物を受け取って預け直す必要がある場合と、次の便が別のターミナルから出発する場合です。入国審査を受けるにはビザが必要です。内務省は、TWOV の条件を満たすか確信が持てない場合は、念のためビザを申請しておくことも検討するよう勧めています。",
      },
      { h2: "3. 通過ビザ（subclass 771）" },
      {
        ul: [
          `オーストラリアを経由し、乗り継ぎが${F.transitVisaHours}時間以内の場合が対象です`,
          "無料です",
          "親のパスポートに記載されている乳幼児も含め、旅行者一人ひとりの申請が必要です",
          "申請時と審査結果が出る時点の両方で、オーストラリア国外にいる必要があります",
        ],
      },
      {
        note: "内務省の注意：すでにオーストラリアのビザを持っている場合、通過ビザを取得すると元のビザが無効になる可能性が高いとされています。ETA はそれ自体で乗り継ぎに使えるため、ETA を持っている場合は別途申請する必要はありません。",
      },
      { source: { label: "Department of Home Affairs — Transit visa (subclass 771)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/transit-771" } },
      { source: { label: "Department of Home Affairs — Travellers eligible to transit without a visa", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/transit-771/travellers-eligible-to-transit-without-visa" } },
      { source: { label: "Department of Home Affairs — Transit facilities at Australian airports", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/transit-771/transit-facilities-at-australian-airports" } },
    ],
    faq: [
      {
        q: "シドニーで10時間の乗り継ぎがあります。ビザなしで乗り継げますか？",
        a: `TWOV は使えません。TWOV は到着後${F.twovHours}時間以内に確定済みの次の便に搭乗することが条件だからです。ビザが必要になります。日本のパスポートであれば ETA を申請するか、通過ビザ（subclass 771）を申請してください。`,
      },
      {
        q: "どの空港にもトランジットエリアはありますか？",
        a: "内務省がオーストラリア各空港のトランジット施設に関する案内ページを公開しています。利用する空港について、そのページを確認したうえで航空会社にもお問い合わせください。",
      },
    ],
  },
  {
    slug: "eta-official-site",
    enSlug: "official-site",
    added: ADDED,
    checked: CHECKED,
    title: "オーストラリアのビザの公式窓口：ETA 公式アプリ、ImmiAccount と詐欺の見分け方",
    description: "日本のパスポートで ETA を申請できるのは内務省の公式アプリだけです。そのほかのビザは ImmiAccount で申請します。公式の URL と、内務省が公表している詐欺の注意点をまとめました。",
    related: ["eta-app-guide", "eta-cost", "eta-status-check", "eta-common-mistakes"],
    blocks: [
      {
        p: "オーストラリア内務省（Department of Home Affairs）は、ImmiAccount を同省の移民関連ポータルであり、「オーストラリアのビザを申請する際に使うべき唯一の公式サイト」としています。ただし、日本のパスポート所持者が申請する ETA（subclass 601）はウェブサイトでは申請できず、内務省が提供する公式アプリ（Australian ETA）を使う必要があります。アプリを使えない場合は、ImmiAccount からほかの適切なビザを申請できると内務省は案内しています。",
      },
      { h2: "公式の URL とアプリ" },
      {
        ul: [
          "ビザ情報：immi.homeaffairs.gov.au",
          "ImmiAccount へのログインと申請：online.immi.gov.au",
          "Australian ETA アプリ（ETA 専用）：提供元はオーストラリア内務省（Department of Home Affairs）",
        ],
      },
      { h2: "公式窓口でかかる費用" },
      {
        p: `ETA にビザ申請料はかかりませんが、公式アプリの利用に ${F.etaFee} の申請サービス料がかかり、返金されません。これ以外に公式の費用はありません。`,
      },
      { h2: "内務省が公表している詐欺の注意点" },
      {
        ul: [
          "オーストラリア内務省を名乗っていても、送信元アドレスが .gov.au で終わらないメールは詐欺です",
          "ビザ発給のために追加の支払い（「CIS charge」と呼ばれることもあります）を求められたら、すぐにやり取りをやめてください。オーストラリア政府がビザ発給のために追加料金を請求することはありません",
          "ImmiAccount で自分の申請内容を確認させてもらえない場合、相手は何かを隠しています",
          "VEVO（Visa Entitlement Verification Online）で確認できないビザ発給通知は、偽造である可能性が高いです",
          "内務省の職員が電話をかける際は必ず身元を名乗り、クレジットカード情報やパスワードを尋ねることはありません",
          "手続きはオーストラリア政府の公式窓口だけで行ってください。内務省のウェブサイト、オーストラリア生体認証収集センター（Australian Biometric Collection Centres）、またはお住まいの国にあるオーストラリアの高等弁務官事務所・大使館・領事館です",
        ],
      },
      { h2: "ほかの人に申請を頼む場合" },
      {
        p: "ImmiAccount は、申請者本人、申請者の代理となる家族、申請を手伝う友人が作成できます。内務省によると、オーストラリアでは登録移民エージェント（registered migration agent）またはオーストラリアの開業弁護士でない第三者が、報酬を受け取って移民手続きを支援することは違法です。また、ほかの人が申請を送信した場合でも、ビザの条件はご自身で確認する必要があります。ETA については、アプリでの申請を手伝ってもらうことはできますが、手伝う人は申請者のそばに実際にいなければならないとされています。",
      },
      { source: { label: "Department of Home Affairs — How to avoid being scammed", url: "https://immi.homeaffairs.gov.au/help-support/visa-scams/what-you-need-to-know" } },
      { source: { label: "Department of Home Affairs — Visa scams", url: "https://immi.homeaffairs.gov.au/help-support/visa-scams" } },
      { source: { label: "Department of Home Affairs — Applying online in ImmiAccount", url: "https://immi.homeaffairs.gov.au/help-support/applying-online-or-on-paper/online" } },
      { source: { label: "Department of Home Affairs — Who can help with your application", url: "https://immi.homeaffairs.gov.au/help-support/who-can-help-with-your-application/overview" } },
      { source: { label: "Department of Home Affairs — eVisitor (subclass 651)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/evisitor-651" } },
      { source: { label: "Department of Home Affairs — Electronic Travel Authority (subclass 601)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/electronic-travel-authority-601" } },
      {
        note: "当サイトは独立した情報サイトであり、政府のサイトではありません。申請の受付や手数料の徴収は一切行っていません。",
      },
    ],
  },
  {
    slug: "customs-allowances",
    enSlug: "customs-allowances",
    added: ADDED,
    title: "オーストラリア入国時の免税範囲：一般品・酒類・たばこ",
    description: `成人は一般品 ${F.customsGoodsAllowance}、酒類 ${F.customsAlcoholLitres}リットル、たばこ ${F.customsTobaccoGrams}グラムまで免税で持ち込めます。範囲を超える場合は申告が必要です。`,
    related: ["arriving-in-australia", "money-and-tipping", "tourist-refund-scheme", "smoking-vaping-and-alcohol"],
    blocks: [
      {
        p: "税関（customs）と生物安全（biosecurity）は別々の検査です。生物安全はその品物がオーストラリアにとってリスクになるかどうかを、税関はその品物に関税や税金がかかるかどうかを確認します。一方の検査を通っても、もう一方で止められることがあります。",
      },
      { h2: "免税範囲" },
      {
        ul: [
          `一般品：${F.customsAgeMin}歳以上は ${F.customsGoodsAllowance}、${F.customsAgeMin}歳未満は ${F.customsGoodsAllowanceMinor}`,
          `酒類：${F.customsAlcoholLitres}リットル（${F.customsAgeMin}歳以上に限る）`,
          `たばこ：形態を問わず合計 ${F.customsTobaccoGrams}グラムと、開封済みのたばこ1箱（${F.customsAgeMin}歳以上に限る）`,
        ],
      },
      { h2: "よくある誤解" },
      {
        ul: [
          "入国途中で購入した免税品も、免税範囲に含めて計算されます",
          "贈り物も含まれます。自分が支払った金額ではなく、持ち込む品物の価値で判断されます",
          "家族の間で免税範囲を思うように合算できるとは限りません。当てにする前に確認してください",
        ],
      },
      { h2: "免税範囲を超える場合" },
      {
        p: "申告して購入時の証明書類を提示すれば、支払うべき関税と税金が計算されます。免税範囲を超える品物を申告しなかった場合、罰金、起訴、ビザの取り消しにつながるおそれがあります。申告すれば、支払うべき金額を納めるだけで済みます。",
      },
      { source: { label: "Australian Border Force / Home Affairs — Duty free concessions", url: "https://www.abf.gov.au/entering-and-leaving-australia/duty-free" } },
      {
        note: `現金にも国境での申告ルールがあります。現金と旅行小切手などの合計額が ${F.cashReportThreshold} 以上の場合は申告が必要です。申告方法は「オーストラリアのお金」のページをご覧ください。`,
      },
    ],
  },
  {
    slug: "eta-if-refused",
    enSlug: "if-your-application-is-refused",
    added: ADDED,
    title: "ETA が承認されなかったときはどうする？",
    description: "承認されなかった場合、次にやるべきことが変わります。確認すべきこと、やってはいけないこと、すぐに再申請するのがたいてい得策でない理由をまとめました。",
    related: ["eta-common-mistakes", "eta-app-guide", "eta-status-check", "eta-vs-evisitor"],
    blocks: [
      {
        p: `ほとんどの申請は${DECISION}で結果が出ます。ETA が承認されなかった場合に最も大切なのは、何か行動する前にまず理由を把握することです。`,
      },
      { h2: "そのまま再申請しない" },
      {
        p: "同じ内容で送り直しても、たいてい同じ結果になります。申請を繰り返した記録も有利には働きません。内務省の ETA 案内ページでも、申請が照会（referral）に回された後にアプリで ETA を再申請しても同じ結果になるとされています。まずは通知の内容をよく確認してください。",
      },
      { h2: "よくある理由" },
      {
        ul: [
          "パスポートが ETA の対象リストに含まれていない。この場合は、訪問者ビザ（subclass 600）が正しい申請先である可能性があります",
          "入力した情報がパスポートと完全に一致していない。氏名、番号、日付はすべてパスポートに印字されているとおりである必要があります",
          "健康状態や素行に関する申告に人による審査が必要で、自動では判断できない",
        ],
      },
      { h2: "航空券をすでに予約している場合" },
      {
        p: "空港に行けば何とかなると考えてそのまま出発しないでください。有効なビザがなければ、航空会社は搭乗させてくれません。正しい申請が済むまでは、先に航空会社に日程変更を相談してください。",
      },
      {
        note: `申請が承認されないことと、ビザが取り消されることは別の問題です。すでに持っているビザが取り消された場合、今後の申請に最長${F.visaCancelExclusionYears}年の禁止期間が適用されることがあります。`,
      },
      { source: { label: "Department of Home Affairs — eVisitor (subclass 651)", url: F.officialUrl } },
      { source: { label: "Department of Home Affairs — Electronic Travel Authority (subclass 601)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/electronic-travel-authority-601" } },
    ],
  },
  {
    slug: "travel-authorisations-compared",
    enSlug: "travel-authorisations-compared",
    added: ADDED,
    title: "どの電子渡航認証が必要？NZeTA、オーストラリア ETA、K-ETA、ESTA などを比較",
    description: "名前は似ていても、ルールは大きく異なります。それぞれの制度がどの渡航先に対応するか、費用、混同したときによくある間違いをまとめました。",
    related: ["eta-vs-evisitor", "eta-cost", "eta-official-site"],
    blocks: [
      {
        p: "各国の電子渡航認証は見た目こそ似ていますが、実際はそうではありません。国ごとに制度も対象リストも価格も異なり、「その書類が何なのか」という定義さえ違います。ビザであるものもあれば、ビザではないと明記されているものもあります。",
      },
      {
        p: `このページでは各制度の対応関係を整理します。オーストラリアへ渡航する場合、日本のパスポートで申請するのは ETA（subclass 601）で、費用は ${F.etaFee} です。`,
      },
      {
        note: "どこでも当てはまるルールが1つあります。申請は政府のウェブサイトかアプリで行ってください。どの代行業者を使っても結果が早く出ることはありません。公式の何倍もの料金を取るサイトでも、記入するのは同じ申請書です。",
      },
      { h2: "オーストラリア：eVisitor または ETA" },
      {
        p: `eVisitor（subclass 651）はビザで、無料（${F.fee}）ですが、eVisitor の対象リストにあるパスポートだけが申請できます。日本のパスポートは対象外のため、ETA（subclass 601）を公式アプリで申請します。費用は ${F.etaFee} です。どちらも1回の滞在は最長${F.stayMonths}か月、有効期間は${F.validMonths}か月です。`,
      },
      { h2: "ニュージーランド：NZeTA" },
      {
        p: "ビザ免除の対象となるパスポートの所持者が出発前に取得する渡航認証で、ビザではありません。費用は申請料と、別途徴収される国際観光客保全・観光税の2つに分かれているため、紹介されている合計額は情報源によって異なります。",
      },
      { h2: "韓国：K-ETA" },
      {
        p: "現在は多くの国籍が K-ETA を一時的に免除されているため、まず確認すべきは申請方法ではなく、そもそも必要かどうかです。",
      },
      { h2: "英国：ETA" },
      {
        p: "英国、ジャージー、ガーンジー、マン島への最長6か月の訪問が対象です。GOV.UK に記載されている費用は £20 で、公式サービスから申請します。",
      },
      { source: { label: "GOV.UK — Apply for an electronic travel authorisation (ETA)", url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta" } },
      { h2: "米国：ESTA、カナダ：eTA" },
      {
        p: "両国ともビザ免除の旅行者向けに同様の制度を設けています。このページでは費用を掲載していません。執筆時点で現在の金額を公式情報と照合できなかったためで、古い価格は価格がないことより有害だからです。公式サイトを直接、そして公式サイトだけを確認してください。",
      },
      {
        ul: [
          "米国：esta.cbp.dhs.gov",
          "カナダ：canada.ca（カナダ移民・難民・市民権省 IRCC）",
        ],
      },
      { h2: "本当に余計な出費につながる間違い" },
      {
        ul: [
          "1つの許可で複数国の旅程をカバーできると考えること。渡航先ごとに別々で、乗り継ぎで空港の外に出る場合も同様です。",
          "それがビザだと思い込むこと。ビザであるものもそうでないものもあり、その違いで到着後にできることが決まります。",
          "表示価格がすべてだと考えること。制度によっては税金が別途かかったり、申請方法によって金額が変わったりします。",
          "有料の代行業者を通せば早くなると考えること。申請書も審査も同じです。",
        ],
      },
      { h2: "他人のまとめではなく、ご自身のパスポートで確認を" },
      {
        p: "対象リストは変わりますし、パスポートを2冊持っている場合は答えが異なることもよくあります。上の各制度にはいずれも公式の確認方法がありますので、実際に使うパスポートで確認してください。",
      },
    ],
  },
  /* ── 2026-11-15 追加分その2（コーディネーター指示: 束ねページ・FAQ一行は「網羅」と数えない）── */
  {
    slug: "eta-three-months-per-visit",
    enSlug: "three-months-per-visit",
    added: ADDED,
    title: `ETA の「1回につき${F.stayMonths}か月」は実際にどう数える？`,
    description: `ETA の有効期間は${F.validMonths}か月ですが、1回の滞在は${F.stayMonths}か月が上限です。この2つは別々に数えるもので、混同は旅程を立てるときのよくある間違いです。`,
    related: ["arriving-in-australia", "public-holidays", "driving-in-australia"],
    blocks: [
      {
        p: `ETA（subclass 601）は発給日から${F.validMonths}か月間有効で、その間は何度でも入国できます。ただし、オーストラリアに${F.validMonths}か月続けて滞在できるという意味ではありません。1回の滞在はそれぞれ${F.stayMonths}か月が上限です。`,
      },
      { h2: "時計は1つではなく2つ" },
      {
        ul: [
          `ビザの有効期間：${F.validMonths}か月。最初の入国日ではなく、発給日から数えます`,
          `1回の滞在：${F.stayMonths}か月。入国するたびにその日から数えます`,
          "入国回数：有効期間内なら何度でも入国できます",
        ],
      },
      {
        p: `つまり1月に発給されたビザは、使っても使わなくても翌年の1月に期限が切れます。12月に入国した場合でも${F.stayMonths}か月滞在できますが、ビザの期限が切れた後は再入国できません。`,
      },
      { h2: `この${F.stayMonths}か月に含まれないこと` },
      {
        ul: [
          "オーストラリアの雇用主に雇われて働くこと",
          `${F.studyMonths}か月を超える学習`,
          "入国の保証。入国を認めるかどうかは国境の係官が判断します",
        ],
      },
      { source: { label: "Department of Home Affairs — eVisitor (subclass 651)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/evisitor-651" } },
      { source: { label: "Department of Home Affairs — Electronic Travel Authority (subclass 601)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/electronic-travel-authority-601" } },
      {
        note: `オーストラリア国内で再申請しても、滞在を延長する方法にはなりません。1回で${F.stayMonths}か月を超えて滞在する必要がある場合は、出発前に訪問者ビザ（subclass 600）をご確認ください。`,
      },
    ],
  },
  {
    slug: "eta-leaving-and-returning",
    enSlug: "leaving-and-returning",
    added: ADDED,
    title: `オーストラリアを出国して戻れば${F.stayMonths}か月を数え直せる？`,
    description: `入国するたびに${F.stayMonths}か月の計算は新しく始まりますが、短期間の出入国を繰り返すと質問を受けることがあり、国境の係官は入国を拒否することもできます。`,
    related: ["arriving-in-australia", "tourist-refund-scheme", "airport-security-liquids"],
    blocks: [
      {
        p: `入国するたびに、最長${F.stayMonths}か月の新しい滞在期間が始まります。そのため、ETA の有効期間中にニュージーランドやバリ島へ出かけて戻ってくれば、1回ごとの滞在の計算は確かに新しく始まります。`,
      },
      { h2: "ただし、これは訪問者のためのビザです" },
      {
        p: `ETA は「訪問である」ことを前提に発給されます。1年（${F.validMonths}か月）のうち9か月をオーストラリアで過ごし、短期間だけ出国することを繰り返す人は、訪問しているのではなく、訪問者ビザでオーストラリアに住んでいることになります。国境の係官は今回の入国だけでなく、パスポートに残る出入国の履歴全体を見ます。`,
      },
      { h2: "再入国時に提示を求められる可能性があるもの" },
      {
        ul: [
          "出国用または帰りの航空券",
          "滞在中の生活費をまかなえる資金",
          "帰国することを示すもの：仕事、学業、賃貸契約、家族",
          "短期間で再び訪れた理由",
        ],
      },
      { h2: "入国を拒否された場合" },
      {
        p: "有効なビザはオーストラリアへ渡航するための許可であって、入国の保証ではありません。国境の係官があなたを本当の訪問者ではないと判断すれば、国境でビザが取り消され、次に利用できる便で出国させられることもあります。この記録は残り、今後の申請にも影響します。",
      },
      { source: { label: "Department of Home Affairs — eVisitor (subclass 651)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/evisitor-651" } },
      { source: { label: "Department of Home Affairs — Electronic Travel Authority (subclass 601)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/electronic-travel-authority-601" } },
      {
        note: `ETA は期限が切れると使えなくなります。つまり発給から${F.validMonths}か月後です。この期間の終わり近くに再訪を予定している場合は、航空券を予約する前に発給日を確認してください。`,
      },
    ],
  },
  {
    slug: "border-questions",
    enSlug: "border-questions",
    added: ADDED,
    title: "オーストラリア到着時に聞かれること",
    description: "入国審査、税関、生物安全は別々の検査で、それぞれ聞かれることが違います。どの検査で何を聞かれるかを区別しておけば、列はずっと早く進みます。",
    related: ["arriving-in-australia", "smartgate-australia", "bringing-medicines"],
    blocks: [
      {
        p: "到着した旅行者が通る検査は1つではなく3つです。担当する機関も確認する内容もそれぞれ異なります。ある検査に別の検査向けの答えをしてしまうことが、足止めされる原因になります。",
      },
      { h2: "1. 入国審査：本当に訪問者かどうか" },
      {
        ul: [
          "滞在期間と滞在先",
          "出国用または帰りの航空券を持っているか",
          "旅費をどう工面しているか",
          "働くつもりがあるか。ETA では働けません",
        ],
      },
      { h2: "2. 税関：関税がかかるかどうか" },
      {
        p: `免税範囲を超える品物と、申告基準額に達する現金は申告が必要です。一般品の免税範囲は、${F.customsAgeMin}歳以上で ${F.customsGoodsAllowance}（${F.customsAgeMin}歳未満は ${F.customsGoodsAllowanceMinor}）です。`,
      },
      { h2: "3. 生物安全：荷物に何が入っているか" },
      {
        p: "準備をしていない旅行者が最も止められやすいのがこの検査です。食品、植物や動物由来の製品、土や淡水に触れたものについて質問されます。申告して損をすることはありませんが、申告しなければビザを失うおそれがあります。",
      },
      { h2: "入国カード（Incoming Passenger Card）" },
      {
        p: "税関と生物安全に関する回答は、着陸前に記入する入国カードに書きます。丁寧に記入してください。このカードは法的な効力を持つ申告であり、係官が荷物から申告されていない品物を見つけた場合、持っていないと申告した証拠として扱われます。",
      },
      { source: { label: "Australian Border Force / Home Affairs — Duty free concessions", url: "https://www.abf.gov.au/entering-and-leaving-australia/duty-free" } },
      {
        note: "申告が必要か迷う品物は「はい」にチェックし、係官に判断を任せてください。申告した結果、持ち込み可能だった品物について罰せられることはありません。",
      },
    ],
  },
  {
    slug: "biosecurity",
    enSlug: "biosecurity",
    added: ADDED,
    title: "オーストラリアの生物安全：申告すべきものと、ビザが取り消される理由",
    description: `生物安全に関わる品物を申告しなかった場合、罰金は最大${F.biosecurityPenaltyUnits}罰金単位に達することがあり、ビザ所持者はビザ取り消しと${F.visaCancelExclusionYears}年間の入国禁止の対象になる可能性もあります。`,
    related: ["arriving-in-australia", "bringing-medicines", "smartgate-australia"],
    blocks: [
      {
        p: "オーストラリアは自国の農業を守ろうとしている島国です。そのため生物安全のルールは非常に厳しく、後日事務所で処理されるのではなく、空港のその場で執行されます。申告を形式的なものと考える旅行者こそが摘発されます。",
      },
      { h2: "罰則" },
      {
        p: `申告しなかった品物に対する違反通知（infringement notice）の罰金は、最大${F.biosecurityPenaltyUnits}罰金単位（penalty units）です。⚠️ 1罰金単位あたりの金額は法律で定められ、定期的に引き上げられます。所管機関のページでは${F.biosecurityPenaltyUnits}単位を ${F.biosecurityFineDaff} としている一方、2023年の改定を発表した大臣のプレスリリースでは同じ${F.biosecurityPenaltyUnits}単位を ${F.biosecurityFineIndexed} と計算しています。この金額を当てにする前に、公式ページで現在の金額を確認してください。`,
      },
      { h2: "ビザ所持者にとって、罰金は最悪の事態ではありません" },
      {
        p: `違反通知を受けた旅行者は、ビザ取り消しの審査に回されることがあります。ビザが取り消されると、利用できる最も早い便でオーストラリアから出国させられ、${F.visaCancelExclusionYears}年間の禁止期間中は再申請ができません。`,
      },
      { h2: "実際に見つかるもの" },
      {
        ul: [
          "あらゆる食品。機内で配られた軽食も含みます",
          "肉類、乳製品、卵、はちみつ、またはそれらを含むもの",
          "生鮮の果物や野菜、種子、ナッツ",
          "植物由来のもの：木製品、編み細工、花",
          "土や植物が付着した登山靴、テント、スポーツ用品",
          "動物の近くや淡水で使ったもの",
        ],
      },
      { h2: "荷造りの前に" },
      {
        ul: [
          "靴や道具の土は、列に並んでからではなく自宅で落としておく",
          "食べ物は着陸前に食べきるか捨てる",
          "木製品や編み細工のお土産は申告する。これらはただの小物ではなく、リスクのある品物です",
        ],
      },
      { source: { label: "Department of Agriculture, Fisheries and Forestry — Infringement notices at the airport", url: "https://www.agriculture.gov.au/biosecurity-trade/policy/legislation/compliance/infringement-notice-scheme/infringement-notices-at-the-airport" } },
      {
        note: "生物安全の検査場の手前には廃棄ボックスがあり、無料で使えます。「なし」と申告した後に品物が見つかった場合は、無料では済みません。",
      },
    ],
  },
  {
    slug: "eta-work-and-study",
    enSlug: "working-and-studying",
    added: ADDED,
    title: `ETA でできないこと：就労と${F.studyMonths}か月を超える学習`,
    description: `ETA は訪問者ビザです。オーストラリアの雇用主に雇われて働くことはできず、学習は最長${F.studyMonths}か月までです。`,
    related: ["arriving-in-australia", "healthcare-for-visitors", "eta-validity-and-stay"],
    blocks: [
      {
        p: `ETA はスマートフォンで申請でき、結果もすぐに出るため、${F.stayMonths}か月の間なら何をしてもよい手軽な許可だと考える人もいます。そうではありません。条件付きの訪問者ビザであり、その条件は実際に執行されます。`,
      },
      { h2: "就労" },
      {
        p: "オーストラリアの雇用主に雇われて働くことはできません。商用の訪問と就労は別物です。会議への出席、商談、研究会への参加は一般に問題ありませんが、オーストラリアの企業から報酬を受けて仕事をすることは認められません。",
      },
      { h2: "海外の雇用主のためのリモートワーク" },
      {
        p: "海外（たとえば日本）の勤務先の仕事をリモートで行うことはグレーゾーンで、具体的な状況によって判断が分かれます。情報サイトが代わりに結論を出せる問題ではありません。旅程がこの答えに左右される場合は、航空券を予約する前にオーストラリア内務省に確認してください。",
      },
      { h2: "学習" },
      {
        p: `学習は${F.studyMonths}か月が上限です。短期コースは問題ありませんが、1学期まるごとは認められません。より長い就学には学生ビザが必要で、出発前に申請しなければなりません。`,
      },
      { h2: "見た目以上に重要な理由" },
      {
        p: `ビザの条件に違反すると、ビザの取り消し、国外退去、最長${F.visaCancelExclusionYears}年の禁止期間につながる可能性があります。間違えた場合の代償は罰金ではなく、二度と戻れなくなることです。`,
      },
      { source: { label: "Department of Home Affairs — eVisitor (subclass 651)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/evisitor-651" } },
      { source: { label: "Department of Home Affairs — Electronic Travel Authority (subclass 601)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/electronic-travel-authority-601" } },
    ],
  },
  {
    slug: "eta-travelling-with-children",
    enSlug: "travelling-with-children",
    added: ADDED,
    title: "子どもにも専用の ETA が必要？",
    description: "旅行者は乳幼児も含めて一人ひとりにビザが必要です。子どもは親の ETA に含まれないため、子ども本人のパスポートで申請します。",
    related: ["arriving-in-australia", "smartgate-australia", "healthcare-for-visitors"],
    blocks: [
      {
        p: "必要です。ETA は1冊のパスポートに紐づくため、家族一人ひとりに ETA が必要です。親のひざの上に座って搭乗する乳児も例外ではありません。",
      },
      { h2: "子どもの申請方法" },
      {
        p: "子ども本人の名前で、子ども本人のパスポートを使って申請します。内務省によると、同じスマートフォンで申請する家族は、まとめて送信・支払いができます。申請を手伝ってもらうこともできますが、手伝う人は申請者のそばに実際にいなければなりません。",
      },
      { h2: "まずパスポートを確認" },
      {
        p: `子どものパスポートは、大人のものより有効期間が短いことがよくあります。ETA の有効期間${F.validMonths}か月の間にパスポートの期限が切れると、ビザは発給時に使ったパスポートに紐づいているため、後で問題になりがちです。`,
      },
      { h2: "子どもが親の一方だけ、またはほかの人と旅行する場合" },
      {
        p: "オーストラリアでは、国境で同意の状況について質問されることがあります。同行しない親が署名した同意書と、親権に関する書類のコピーを持参することはビザの要件ではありませんが、予想できる足止めを避けられます。",
      },
      { source: { label: "Department of Home Affairs — eVisitor (subclass 651)", url: F.officialUrl } },
      { source: { label: "Department of Home Affairs — Electronic Travel Authority (subclass 601)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/electronic-travel-authority-601" } },
    ],
  },
  {
    slug: "eta-passport-and-details",
    enSlug: "passport-and-details",
    added: ADDED,
    title: "ETA は1冊のパスポートに紐づく：入力内容は必ず正確に",
    description: "ETA は申請時に使ったパスポートに紐づきます。パスポートの切り替え、氏名の不一致、別の国籍のパスポートの使用は、いずれもチェックインカウンターで止められる原因になります。",
    related: ["eta-common-mistakes", "eta-new-passport", "eta-app-guide"],
    blocks: [
      {
        p: "ETA にはシールも印刷する書類もありません。パスポート番号に紐づいた記録で、チェックインの際に航空会社がこの記録を照会します。手元のパスポートが記録上のものと違えば、ビザは存在しないのと同じです。",
      },
      { h2: "新しいパスポートにしたら再申請が必要" },
      {
        p: "内務省の ETA 案内ページによると、新しいパスポートが発給されると元の ETA は無効になり、再申請が必要です。元の ETA が有効期間内であっても同じです。出発前に新しいパスポートで申請し直してください。",
      },
      { h2: "入力内容はパスポートと完全に一致させる" },
      {
        p: "内務省によると、ETA の情報はパスポートと完全に一致している必要があり、ETA の発給後に内務省がその情報を変更することはできません。公式アプリはパスポートを読み取って情報を自動入力しますが、ご自身で修正・入力した項目があれば、1つずつ確認してください。",
      },
      {
        ul: [
          "氏名は普段の書き方ではなく、パスポートの機械読取領域（MRZ）の表記に合わせる",
          "パスポート番号は1文字ずつ確認する（数字の0と英字のO、数字の1と英字のI）",
          "国籍は居住地ではなく、パスポートの記載に合わせる",
        ],
      },
      { h2: "二重国籍の場合" },
      {
        p: "ETA が紐づいているパスポートで渡航してください。ほかの国籍を持っていても資格を失うことはありませんが、チェックインで違うパスポートを提示すると問題になります。",
      },
      { source: { label: "Department of Home Affairs — eVisitor (subclass 651)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/evisitor-651" } },
      { source: { label: "Department of Home Affairs — Electronic Travel Authority (subclass 601)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/electronic-travel-authority-601" } },
      {
        note: `ETA の公式の費用は、アプリのサービス料 ${F.etaFee} です。これより高い料金で申請を代行すると称するサイトは、公式の費用に自社の利益を上乗せしている第三者であり、公式の窓口ではありません。`,
      },
    ],
  },
  {
    slug: "eta-new-passport",
    enSlug: "new-passport-after-approval",
    added: ADDED,
    title: "ETA 承認後にパスポートを新しくした場合はどうする？",
    description: "ETA は発給時に使ったパスポートに紐づきます。内務省によると、新しいパスポートが発給されると元の ETA は無効になり、新しいパスポートで再申請が必要です。",
    related: ["eta-passport-and-details", "eta-common-mistakes", "eta-app-guide"],
    blocks: [
      {
        p: "期限切れによる更新、紛失による再発給、氏名変更による切り替えなど、こうした場合に元の ETA がまだ使えるのか迷う人は少なくありません。答えは、ETA が新しいパスポートに自動で引き継がれることはない、です。",
      },
      { h2: "実際に起きること" },
      {
        p: "ETA は発給時に使ったパスポート番号に紐づいており、航空会社や国境のシステムが照会するのは提示されたパスポートです。内務省の ETA 案内ページによると、新しいパスポートにすると元の ETA は無効になり、再申請が必要です。",
      },
      { h2: "やるべきこと" },
      {
        ul: [
          "新しいパスポートを受け取ったら、公式アプリで新しいパスポートを使って ETA を再申請する",
          `再申請でも ${F.etaFee} のアプリのサービス料がかかる`,
          "古いパスポートを持っていけば元の ETA で出発できる、とは考えない",
        ],
      },
      {
        note: "新しいパスポートを受け取ったらすぐに手続きし、空港まで持ち越さないでください。時間に余裕があれば単なる定型の手続きですが、時間がなければ大きな問題になります。",
      },
      {
        note: "この点は eVisitor と異なります。インターネット上で「パスポートを替えたら内務省に知らせればよく、再申請は不要」という説明を見かけたら、それは eVisitor のルールで、日本のパスポートで取得する ETA には当てはまりません。",
      },
      { source: { label: "Department of Home Affairs — eVisitor (subclass 651)", url: F.officialUrl } },
      { source: { label: "Department of Home Affairs — Electronic Travel Authority (subclass 601)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/electronic-travel-authority-601" } },
    ],
  },
];
