import { FACTS as F } from "./_schema";
import type { PracticalPack } from "./_schema";

/**
 * 日本語（/ja/）の入国後実用ページ（data/pages-practical.ts / zh-tw-practical.ts の翻訳、2026-12-19）。
 * 読者＝日本国籍のパスポート保持者（ETA subclass 601。eVisitor の対象外）。文体＝です・ます調。
 * ⚠️ 日本は相互医療協定（RHCA）の対象11か国に含まれない → 医療ページは「協定なし＝旅行保険を推奨」が結論。
 * ⚠️ 数値は F 経由のみ。スラッグは英語と同じ。事実は英語版から変えない。
 * ⚠️ SmartGate 入国画面・IPC 見本の言語一覧に日本語は無い（英語原文どおり、追記しない）。出国画面の日本語は英語原文にある。
 * ⚠️ 運転免許・SIM について日本固有のルールは英語原文に無いため、一般論のみ（日本独自の規定を創作しない）。
 */

const CHECKED = "2026年10月12日";
const CHECKED_NOV = "2026年11月15日";
const ADDED = "2026-12-19";

export const jaPractical: PracticalPack = {
  ui: { faq: "よくある質問", source: "出典", related: "関連ページ" },
  articles: [
    {
      slug: "arriving-in-australia",
      enSlug: "arriving-in-australia",
      added: ADDED,
      title: "オーストラリア到着後の実用ガイド：ETA で渡航する方へ",
      description:
        "ビザが決めるのは入国できるかどうかだけです。SmartGate、現金、免税、医療、運転、緊急時の対応を、オーストラリア政府の公式情報をもとに整理しました。",
      blocks: [
        {
          p: `日本のパスポートで利用する ETA（subclass 601）が答えるのは、オーストラリアへ渡航できるか、そして1回の滞在が最長 ${F.stayMonths} か月であるという点だけです。空港で何があるのか、何を持ち込めるのか、支払いはどうするのか、トラブルの際にどうすればよいのかは、ビザからはわかりません。以下の各ページはその部分を補うもので、いずれも担当するオーストラリア政府機関の情報と照合し、リンクを付けています。`,
        },
        { h2: "入国時の手続き" },
        { links: ["major-airports", "smartgate-australia", "border-questions", "biosecurity", "customs-allowances", "bringing-medicines", "eta-transit"] },
        { h2: "お金のこと" },
        { links: ["money-and-tipping", "tourist-refund-scheme"] },
        { h2: "移動と通信" },
        { links: ["public-transport", "driving-in-australia", "phones-and-sim-cards", "power-plugs", "public-holidays"] },
        { h2: "健康と安全" },
        { links: ["healthcare-for-visitors", "emergency-and-safety", "smoking-vaping-and-alcohol"] },
        { h2: "帰国の際に" },
        { links: ["airport-security-liquids", "eta-three-months-per-visit", "eta-leaving-and-returning"] },
        {
          note: "オーストラリアには全国共通の公共交通制度がなく、都市ごとに交通カードや運賃のルールが異なります。当サイトの公共交通ページはシドニー、クイーンズランド州南東部、パースを扱っています。メルボルン、アデレードなどほかの都市へ行く場合は、各地の交通当局の情報をご確認ください。",
        },
      ],
      related: ["smartgate-australia", "money-and-tipping", "healthcare-for-visitors"],
      faq: [
        {
          q: "ETA を取得したあと、入国時にほかに必要なものはありますか？",
          a: "紙の入国カード（Incoming Passenger Card）の記入が引き続き必要で、英語で記入しなければなりません。SmartGate を利用する場合も同じです。詳しくは SmartGate のページをご覧ください。",
        },
        {
          q: "これらのページの情報はどこから来ていますか？",
          a: "各ページは、そのテーマを担当するオーストラリア政府機関（オーストラリア国境警備隊、Services Australia、TGA など）の情報と照合しており、ページ末尾に出典のリンクを載せています。",
        },
      ],
      checked: CHECKED,
      practical: false,
    },
    {
      slug: "smartgate-australia",
      enSlug: "smartgate-australia",
      added: ADDED,
      title: `オーストラリアの SmartGate（自動化ゲート）：利用できる人（${F.smartgateMinAge} 歳以上）とほかに必要なもの`,
      description: `オーストラリア国境警備隊の試行により、入国時の SmartGate は有効なパスポートを持つ ${F.smartgateMinAge} 歳以上の旅行者が利用できます。紙の入国カードは引き続き必要です。`,
      blocks: [
        {
          p: "SmartGate は、オーストラリア国境警備隊（Australian Border Force、ABF）が主要な国際空港に設置している自動の入国審査ゲートです。入国時にはゲートがパスポートを読み取り、顔写真を撮影して照合します。照合が完了するとチケットが発行され、そのまま通過できます。",
        },
        { h2: "入国時の SmartGate を利用できる人" },
        {
          ul: [
            "有効なパスポートを持っていること",
            `身長が ${F.smartgateMinHeight} 以上であること`,
            `${F.smartgateMinAge} 歳以上であること`,
            `${F.smartgateAccompanyUnder} 歳未満の子どもは親または法定後見人の同伴が必要`,
          ],
        },
        {
          p: "以前は IC チップ付きのパスポート（表紙にチップのマークがあるもの）が必要でした。現在 ABF は、すべてのパスポートで入国時の SmartGate を利用できるようにする試行を行っており、IC チップのないパスポートでも通過できる場合があります。ABF は国籍の一覧を公表していません。上記の条件は、パスポートと旅行者本人についてのもので、パスポートの発行国によるものではありません。",
        },
        {
          note: "ETA と SmartGate は別のものです。ビザは搭乗と入国ができるかどうかを決めるもので、SmartGate はパスポート審査の方法にすぎません。ゲートを利用しても、ビザの条件は変わりません。",
        },
        { h2: "入国カード（Incoming Passenger Card）は引き続き必要" },
        {
          p: "ほとんどの旅行者は紙の入国カード（Incoming Passenger Card、IPC）を記入する必要があります。カードは機内または空港ターミナルで配布され、英語で記入しなければなりません。ABF は翻訳版の見本（中国語、韓国語、ドイツ語、フランス語、オランダ語、イタリア語、スペイン語）を公開しており、質問の内容を理解するのに使えますが、提出するカードは英語で回答してください。",
        },
        {
          p: "出口では、SmartGate のチケットと入国カードを一緒に国境警備隊またはバイオセキュリティの係員に渡します。デジタル版の Australia Travel Declaration については、ABF の説明（2026年11月15日時点）によると、そのウェブフォームはウエスタンシドニー国際空港に到着する便のみが対象で、ほかのオーストラリアの空港から入国する方は記入しないこととされています。到着空港に応じて ABF のページをご確認ください。",
        },
        { source: { label: "Australian Border Force — Australia Travel Declaration", url: "https://www.abf.gov.au/entering-and-leaving-australia/australia-travel-declaration" } },
        { h2: "画面の言語" },
        {
          p: `入国時の SmartGate の画面は英語が基本で、ほかに ${F.smartgateArrivalLanguages} の言語を選べます。その中には簡体字中国語と繁体字中国語のほか、韓国語、ドイツ語、オランダ語、フランス語、イタリア語、スペイン語が含まれます。出国時の SmartGate の画面は、英語、日本語、韓国語、中国語（普通話）です。`,
        },
        { h2: "オーストラリアを出国するとき" },
        {
          p: "有効な機械読み取り式パスポートを持つ旅行者は、出国時の SmartGate を利用できます。ただし、同行者が案内に従って操作するのに手助けを必要とする場合（乳児や幼い子どもなど）は利用できません。",
        },
        { source: { label: "オーストラリア国境警備隊（Australian Border Force）— 入国時の SmartGate を利用できる人", url: "https://www.abf.gov.au/entering-and-leaving-australia/smartgate/arrivals/who-can-use-smartgates" } },
        { source: { label: "オーストラリア国境警備隊（Australian Border Force）— 出国時の SmartGate", url: "https://www.abf.gov.au/entering-and-leaving-australia/smartgate/departures" } },
        { source: { label: "オーストラリア国境警備隊（Australian Border Force）— 入国カード（Incoming Passenger Card）", url: "https://www.abf.gov.au/entering-and-leaving-australia/crossing-the-border/at-the-border/incoming-passenger-card-(ipc)" } },
      ],
      related: ["arriving-in-australia", "bringing-medicines", "airport-security-liquids"],
      faq: [
        {
          q: "日本のパスポートで SmartGate を利用できますか？",
          a: `ABF は国籍の一覧を公表していません。入国時の SmartGate は、有効なパスポートを持ち、${F.smartgateMinAge} 歳以上で身長 ${F.smartgateMinHeight} 以上の旅行者が利用でき、ABF はすべてのパスポートで利用できるようにする試行も行っています。`,
        },
        {
          q: "SmartGate を利用しても、入国カードは必要ですか？",
          a: "必要です。出口で SmartGate のチケットと記入済みの入国カードを一緒に提出します。カードは英語で記入してください。",
        },
        {
          q: "5歳の子どもは SmartGate を通れますか？",
          a: `通れません。入国時の SmartGate は ${F.smartgateMinAge} 歳以上が条件です。それより小さい子ども連れの家族は、係員による審査を受けます。`,
        },
      ],
      checked: CHECKED,
      practical: true,
    },
    {
      slug: "airport-security-liquids",
      enSlug: "airport-security-liquids",
      added: ADDED,
      title: `オーストラリア出国時の液体物ルール：${F.lagsContainer} の原則と粉末の制限`,
      description: `オーストラリアから国際線に乗る場合、機内持ち込みの液体・エアゾール・ジェルは ${F.lagsContainer} 以下の容器に入れ、透明な袋1つにまとめます。無機質の粉末にも制限があります。`,
      blocks: [
        {
          p: "オーストラリアでは、国際線の機内持ち込み手荷物に含まれる液体、エアゾール、ジェル、および一部の粉末に制限があります。受託手荷物やほとんどの国内線には、この制限は適用されません。",
        },
        { h2: "適用される場面" },
        {
          ul: [
            "国際線でオーストラリアを出国するとき",
            "オーストラリアで乗り継いでほかの国へ向かうとき",
            "オーストラリアの国際線ターミナルから出発する便の国内区間",
            "オーストラリア行きの便の最終経由地で搭乗する前",
          ],
        },
        { h2: "液体、エアゾール、ジェル" },
        {
          ul: [
            `容器1つあたり ${F.lagsContainer}（または 100 g）以下であること。容器が大きい場合は、中身が一部しか入っていなくても持ち込めません`,
            `すべての容器を、透明で再封可能なプラスチック袋1つに入れること。袋の4辺の長さの合計は ${F.lagsBagPerimeterCm} cm 以下（例：20 × 20 cm）`,
            "1人につき1袋。世話をしている人（子どもを含む）の袋は代わりに持つことができます",
            "エアゾール缶にはキャップまたはロック機構が必要です",
          ],
        },
        {
          p: "スプレッドやペースト状の食品も液体・ジェルとして扱われます。公式の一覧には Vegemite、ピーナッツバター、はちみつ、ヨーグルトが挙げられており、こうしたお土産は保安検査でよく止められます。",
        },
        { h2: "粉末" },
        {
          p: `塩、バスソルトスクラブ、砂、一部のベビーパウダーなどの無機質の粉末は、容器1つあたり ${F.powderLimit} 以下、1人あたりの合計も ${F.powderLimit} 以下でなければなりません。粉ミルク、コーヒー、プロテインパウダー、小麦粉、スパイス、砂糖などの有機質の粉末には制限がありません。保安検査で粉末を取り出すよう求められる場合があります。`,
        },
        { h2: "例外" },
        {
          ul: [
            "適量のベビー用品",
            "機内で必要な処方薬と市販薬（医師の手紙など、証明の提示を求められる場合があります）",
            "医療器具と医療機器",
          ],
        },
        { h2: "免税品" },
        {
          p: "空港で購入した免税の液体物は、購入時に封をされた開封確認ができる袋に入れたままにし、購入の証明を添えておく必要があります。",
        },
        { source: { label: "オーストラリア内務省（Department of Home Affairs、TravelSECURE）— 持ち込めるもの・持ち込めないもの", url: "https://www.homeaffairs.gov.au/about-us/what-we-do/travelsecure/security-screening-at-airports/what-you-can-and-cant-bring" } },
      ],
      related: ["tourist-refund-scheme", "bringing-medicines", "arriving-in-australia"],
      faq: [
        {
          q: "オーストラリアの国内線にも液体物の制限はありますか？",
          a: "ほとんどの国内線にはありません。ただし、国際線ターミナルから出発する便の国内区間には適用されます。",
        },
        {
          q: "Vegemite は機内持ち込みできますか？",
          a: `${F.lagsContainer} 以下の容器に入れ、液体物の袋にまとめた場合に限ります。大きな瓶は受託手荷物に入れてください。`,
        },
        {
          q: "粉ミルクに制限はありますか？",
          a: "粉ミルクは有機質の粉末にあたるため、制限はありません。適量のベビー用品も液体物の制限の対象外です。",
        },
      ],
      checked: CHECKED,
      practical: true,
    },
    {
      slug: "money-and-tipping",
      enSlug: "money-and-tipping",
      added: ADDED,
      title: "オーストラリアのお金：現金、カード手数料、GST、チップ",
      description: `表示価格は ${F.gstPercent}% の GST 込みで、2026年10月1日からカード手数料の上乗せは禁止されました。チップは任意です。現金 ${F.cashReportThreshold} 以上は申告が必要です。`,
      blocks: [
        {
          p: "オーストラリアの通貨はオーストラリアドル（AUD）です。支払いの前に知っておきたいルールがいくつかあり、そのうち1つは最近変わったばかりです。",
        },
        { h2: "表示価格は税込み" },
        {
          p: `物品サービス税（GST）は ${F.gstPercent}% で、事業者は税込みの総額を表示しなければなりません。表示されている価格が、会計時に支払う金額です。`,
        },
        { h2: "カード手数料の上乗せは禁止に" },
        {
          p: "2026年10月1日から、Visa、Mastercard、American Express、eftpos のカード（クレジットカード、デビットカード、プリペイドカード）による支払いに、事業者が手数料を上乗せすることはできなくなりました。それまでは、多くのカフェやタクシーがカード払いに一定の割合を上乗せしていました。現在カード手数料を請求された場合は、確認してみる価値があります。",
        },
        {
          note: "週末・祝日の追加料金は別物で、現在も認められています。日曜日や祝日に追加料金を取るカフェやレストランがあります。また、ご自身のカード発行会社が海外利用手数料を請求することがありますが、それはカード会社との間の問題です。",
        },
        { h2: "チップ" },
        {
          p: "オーストラリア政府観光局（Tourism Australia）によると、チップは任意で、ほとんどの場面で期待されていません。高級なレストランでは、サービスが良かった場合に約10%を渡すのが一般的です。カフェやタクシーでチップを渡さなくても失礼にはあたりません。",
        },
        { h2: `現金 ${F.cashReportThreshold} 以上は申告が必要` },
        {
          p: `オーストラリアに持ち込む・持ち出す金額に上限はありません。ただし、現金と、トラベラーズチェック、小切手、為替手形などの証券を合わせて、通貨を問わず ${F.cashReportThreshold} 以上を持っている場合は、入国時・出国時ともに申告が必要です。`,
        },
        {
          ul: [
            "税関を通る前に AUSTRAC のオンラインフォームで申告し、受領証を保管します",
            "オンラインフォームを使えない場合は、国境警備隊の職員または警察に紙のフォームを求めます",
            "入国カードの第5問も同じ内容を尋ねています",
            "申告は無料です。基準額を超えないよう同行者に現金を分けて持たせることは違法です",
          ],
        },
        { source: { label: "AUSTRAC（オーストラリア取引報告分析センター）— 国境を越えたお金の持ち運び", url: "https://www.austrac.gov.au/individuals/moving-money-across-international-borders" } },
        { source: { label: "ACCC（オーストラリア競争・消費者委員会）— カード手数料", url: "https://www.accc.gov.au/consumers/pricing/card-surcharges" } },
        { source: { label: "オーストラリア政府観光局（Tourism Australia）— オーストラリアの基本情報", url: "https://www.australia.com/en/facts-and-planning/about-australia/key-facts-about-australia.html" } },
      ],
      related: ["tourist-refund-scheme", "phones-and-sim-cards", "public-holidays"],
      faq: [
        {
          q: "AUD 10,000 を超える金額をオーストラリアに持ち込むのは違法ですか？",
          a: `いいえ。上限はありません。現金や同様の証券が合計 ${F.cashReportThreshold} 以上の場合に申告が必要になる、というだけです。`,
        },
        {
          q: "お店はまだカード払いに手数料を上乗せできますか？",
          a: "2026年10月1日からは、Visa、Mastercard、American Express、eftpos のカードについてはできません。週末・祝日の追加料金は別物で、現在も認められています。",
        },
        {
          q: "オーストラリアではチップが必要ですか？",
          a: "任意です。高級なレストランでは約10%が一般的ですが、そのほかの場面では通常期待されていません。",
        },
      ],
      checked: CHECKED,
      practical: true,
    },
    {
      slug: "tourist-refund-scheme",
      enSlug: "tourist-refund-scheme",
      added: ADDED,
      title: `オーストラリアの旅行者向け税還付（TRS）：出国時に GST を取り戻す（${F.trsMinSpend} 以上）`,
      description: `出国前 ${F.trsDays} 日以内に同じ事業者で ${F.trsMinSpend} 以上購入し、商品を携行したうえで、出発の ${F.trsCutoffMinutes} 分前までに空港で申請します。`,
      blocks: [
        {
          p: "旅行者がオーストラリアで購入し、出国時に携行して持ち出す商品については、GST の還付を申請できます。ワインはワイン平衡税（WET）も還付されます。この制度は Tourist Refund Scheme（TRS）と呼ばれ、出国当日に空港でオーストラリア国境警備隊が取り扱います。",
        },
        { h2: "条件" },
        {
          ul: [
            `同じ事業者（同じ ABN）で ${F.trsMinSpend} 以上（GST 込み）購入していること。同じ事業者の複数の請求書を合算できます`,
            `オーストラリア出国前 ${F.trsDays} 日以内に購入した商品であること`,
            "タックスインボイスの原本を持っていること。AUD 1,000 以上の請求書には氏名の記載が必要です",
            "出国時に商品を携行していること（郵送・貨物は不可）",
          ],
        },
        { h2: "空港での申請" },
        {
          p: `出国当日、出発予定時刻の少なくとも ${F.trsCutoffMinutes} 分前までに TRS カウンターへ行き、パスポート、搭乗券、商品、請求書の原本を提示します。混雑時は列がそのくらい長くなることがあるため、ABF は出発の ${F.trsArriveMinutes} 分前にカウンターへ着くよう勧めています。`,
        },
        {
          ul: [
            "オンラインでの申請、出国日より前の申請、国内線空港での申請はできません",
            "現金での還付はありません。還付金はクレジットカード（Amex、Diners、JCB、Mastercard、銀聯 UnionPay、Visa）またはオーストラリアの銀行口座に、通常60日以内に振り込まれます",
            "公式の TRS アプリで情報と請求書を QR コードとして保存しておくと、手続きが早くなります。ただし、空港での申請の代わりにはなりません",
          ],
        },
        { h2: "還付の対象外" },
        {
          ul: [
            "サービス（宿泊、ツアー、タクシー、レンタカー）",
            "オーストラリア国内で全部または一部を使用した商品（食品、飲料、香水、サプリメントを含む）",
            "アルコール度数22%以下のワイン以外の酒類、およびたばこ",
            "ギフトカードや商品券、郵送・貨物で送った商品",
          ],
        },
        { source: { label: "オーストラリア国境警備隊（Australian Border Force）— Tourist Refund Scheme", url: "https://www.abf.gov.au/entering-and-leaving-australia/tourist-refund-scheme" } },
        { source: { label: "オーストラリア国境警備隊（Australian Border Force）— 還付の申請方法", url: "https://www.abf.gov.au/entering-and-leaving-australia/tourist-refund-scheme/making-the-claim" } },
      ],
      related: ["money-and-tipping", "airport-security-liquids", "arriving-in-australia"],
      faq: [
        {
          q: "別々の店のレシートを合算して AUD 300 にできますか？",
          a: `できません。${F.trsMinSpend} は同じ事業者（同じ ABN）での購入でなければなりませんが、その事業者の複数の請求書に分かれていてもかまいません。`,
        },
        {
          q: "還付を現金で受け取れますか？",
          a: "受け取れません。還付金はクレジットカードまたはオーストラリアの銀行口座に振り込まれます。",
        },
        {
          q: "申請はいつまでにすればよいですか？",
          a: `出発予定時刻の少なくとも ${F.trsCutoffMinutes} 分前までです。ABF は出発の ${F.trsArriveMinutes} 分前に TRS カウンターへ着くよう勧めています。`,
        },
      ],
      checked: CHECKED,
      practical: true,
    },
    {
      slug: "healthcare-for-visitors",
      enSlug: "healthcare-for-visitors",
      added: ADDED,
      title: "オーストラリアでの医療：日本からの旅行者は海外旅行保険の加入を",
      description: `日本とオーストラリアの間には相互医療協定がなく、医療費は全額自己負担です。公式にも保険加入が勧められています。協定国は ${F.rhcaCountries} か国のみです。`,
      blocks: [
        {
          p: "結論から言うと、日本とオーストラリアの間には相互医療協定（Reciprocal Health Care Agreement、RHCA）がありません。日本からの旅行者がオーストラリアで医師の診察、入院、救急車を利用した場合、保険に入っていなければ費用は全額自己負担です。オーストラリア内務省（Department of Home Affairs）は eVisitor と ETA の案内ページで、オーストラリアでの医療費はすべて本人の負担であると明記し、健康保険への加入を勧めています。",
        },
        { h2: "出発前に保険を確認" },
        {
          ul: [
            "出発前に、オーストラリアでの医療をカバーする海外旅行保険に加入してください",
            "内務省は保険への加入を勧めています。ご自身のビザ条件は VEVO または許可通知でご確認ください",
            "保険がない場合、病院、救急車、医師の費用はすべて自己負担です",
          ],
        },
        { h2: "オーストラリアの公的医療（Medicare）は居住者向け" },
        {
          p: `オーストラリアの公的医療制度 Medicare は居住者のための制度です。旅行者の医療費は原則として自己負担で、例外はオーストラリアと RHCA を結んでいる国からの旅行者だけです。協定国は次の ${F.rhcaCountries} か国のみです：ベルギー、フィンランド、アイルランド、イタリア、マルタ、オランダ、ニュージーランド、ノルウェー、スロベニア、スウェーデン、英国。`,
        },
        {
          note: "日本はこの協定国に含まれていません。協定のない国からの旅行者は、保険に入っていなければ、病院、救急車、医師の費用を全額負担することになります。",
        },
        { h2: "協定でカバーされる範囲（参考）" },
        {
          p: "以下は協定国からの旅行者にのみ適用されるもので、日本のパスポートには適用されません。制度を理解するための参考として掲載しています。",
        },
        {
          ul: [
            "医療上必要な病院外での診療（一般医 GP の受診など）",
            "公立病院で公費患者として受ける、医療上必要な入院・外来治療",
            "PBS（医薬品給付制度）の対象となる一部の処方薬を通常価格で入手すること",
          ],
        },
        {
          p: "アイルランド（およびニュージーランド）からの旅行者は、公立病院と PBS の医薬品のみが対象で、GP の受診は含まれません。Medicare への登録は不要で、病院や薬局の職員に協定にもとづく対応を依頼します。",
        },
        { h2: "協定でカバーされないもの" },
        {
          ul: [
            "公立・私立病院で自費患者として受ける治療",
            "治療を目的としたオーストラリアへの渡航",
            "医療上必要でないもの",
          ],
        },
        { h2: "協定の適用期間" },
        {
          ul: [
            "イタリアとマルタ：入国から最長6か月、ビザの期限がそれより早い場合はビザの期限まで",
            "英国とアイルランド：ビザの期限まで",
            "オランダ、ベルギー、ノルウェー、スロベニア：自国の保険、EHIC、ビザのいずれか最も早い期限まで",
          ],
        },
        { h2: "Medicare への登録" },
        {
          p: "協定国（アイルランドとニュージーランドを除く）からの旅行者は Medicare に登録し、黄色の Medicare カードを受け取ることができます。パスポート、ビザ、自国で保険に加入していることの証明（通常は EHIC、英国居住者は GHIC、または自国の健康保険証）が必要です。短期の滞在で受診の必要がなければ、登録は不要です。登録前に受けた治療も、登録後に給付の対象となる場合があります。",
        },
        { source: { label: "Services Australia — 相互医療協定（Reciprocal Health Care Agreements）", url: "https://www.servicesaustralia.gov.au/reciprocal-health-care-agreements" } },
        { source: { label: "Services Australia — オーストラリアを訪れる方へ（Visiting Australia）", url: "https://www.servicesaustralia.gov.au/visiting-australia" } },
        { source: { label: "オーストラリア内務省（Department of Home Affairs）— eVisitor（subclass 651）：健康保険", url: F.officialUrl } },
      ],
      related: ["bringing-medicines", "emergency-and-safety", "arriving-in-australia"],
      faq: [
        {
          q: "日本とオーストラリアの間に相互医療協定はありますか？",
          a: "ありません。日本とオーストラリアの間には相互医療協定（RHCA）がないため、日本からの旅行者は海外旅行保険に加入してください。",
        },
        {
          q: "ETA の申請に保険は必須ですか？",
          a: "オーストラリア内務省は保険への加入を勧めており、オーストラリアでの医療費はすべて本人の負担であるとしています。ご自身のビザ条件は VEVO または許可通知でご確認ください。",
        },
        {
          q: "Medicare を利用できるのはどの国からの旅行者ですか？",
          a: `オーストラリアと協定を結んでいる ${F.rhcaCountries} か国（ベルギー、フィンランド、アイルランド、イタリア、マルタ、オランダ、ニュージーランド、ノルウェー、スロベニア、スウェーデン、英国）の旅行者だけで、しかも範囲は限られています。`,
        },
      ],
      checked: CHECKED,
      practical: true,
    },
    {
      slug: "bringing-medicines",
      enSlug: "bringing-medicines",
      added: ADDED,
      title: `オーストラリアへの医薬品の持ち込み：${F.medicineSupplyMonths} か月分の原則`,
      description: `自分用の薬は最大 ${F.medicineSupplyMonths} か月分まで。元の容器のまま、処方箋または医師の手紙を添え、入国時に申告します。持ち込めない薬もあります。`,
      blocks: [
        {
          p: "オーストラリアでは「旅行者特例」（traveller's exemption）により、条件を守れば、旅行者は許可なしで自分用の医薬品を持ち込むことができます。同行する近親の家族が使う薬も対象です。",
        },
        { h2: "条件" },
        {
          ul: [
            `${F.medicineSupplyMonths} か月分以内であること`,
            "できるだけ元の容器と薬局のラベルのままにすること",
            "処方箋、または薬の名前と用量を記載した医師の手紙を持参すること",
            "入国時にすべての薬をオーストラリア国境警備隊に申告すること",
            "薬を他人に譲ったり売ったりしないこと。残った薬は出国時に持ち帰ること",
          ],
        },
        { h2: "強い鎮痛薬、ADHD の薬、睡眠薬" },
        {
          p: "オーストラリア薬物管理局（Office of Drug Control）によると、モルヒネ、オキシコドン（oxycodone）、メサドン（methadone）、methylphenidate、Adderall、ベンゾジアゼピン系（benzodiazepines）などの処方薬は、処方箋または医師の手紙があれば旅行者特例の対象です。コデイン（codeine）を含む薬は、量にかかわらず処方箋または医師の手紙が必要です。",
        },
        { h2: "持ち込めない薬" },
        {
          ul: [
            "mifepristone（RU486）などの中絶薬",
            "ヨヒンベ（Yohimbe／yohimbine）",
            "Aminophenazone、aminopyrine、dipyrone（metamizole）",
            "アミグダリン（amygdalin／laetrile）",
          ],
        },
        { h2: "薬がなくなったら" },
        {
          p: "オーストラリアの医師（GP）を受診し、オーストラリアの処方箋を受け取ってください。母国から薬を送ってもらうことには厳しい制限があります。処方薬には有効なオーストラリアの処方箋が必要で、1つの小包につき3か月分までです。規制薬物と電子たばこは郵送できません。",
        },
        { source: { label: "オーストラリア医薬品行政局（Therapeutic Goods Administration、TGA）— オーストラリアへの医薬品の持ち込み", url: "https://www.tga.gov.au/resources/consumer-information-and-resources/travelling-medicines-and-medical-devices/entering-australia" } },
        { source: { label: "オーストラリア薬物管理局（Office of Drug Control）— 医薬品を持ってオーストラリアへ渡航する", url: "https://www.odc.gov.au/travellers/travelling-or-australia-medicines-and-medical-devices" } },
        { source: { label: "TGA — 個人輸入制度（Personal Importation Scheme）", url: "https://www.tga.gov.au/products/unapproved-therapeutic-goods/access-pathways/personal-importation-scheme" } },
      ],
      related: ["healthcare-for-visitors", "airport-security-liquids", "smoking-vaping-and-alcohol"],
      faq: [
        {
          q: "オーストラリアに薬はどのくらい持ち込めますか？",
          a: `最大 ${F.medicineSupplyMonths} か月分までで、本人または同行する近親の家族が使うものに限られます。`,
        },
        {
          q: "ADHD の薬は持ち込めますか？",
          a: "methylphenidate や Adderall などは旅行者特例の対象です。処方箋または医師の手紙を持参し、申告することが条件です。",
        },
        {
          q: "家族に日本から薬をオーストラリアへ送ってもらえますか？",
          a: "厳しい条件のもとでのみ可能です。処方薬には有効なオーストラリアの処方箋が必要で、規制薬物は郵送できません。",
        },
      ],
      checked: CHECKED,
      practical: true,
    },
    {
      slug: "smoking-vaping-and-alcohol",
      enSlug: "smoking-vaping-and-alcohol",
      added: ADDED,
      title: "オーストラリアのたばこ・電子たばこ・お酒：旅行者が見落としがちなルール",
      description: `電子たばこは薬局でのみ販売され、旅行者は自身の治療用に ${F.vapeDevices} 台まで持ち込めます。飲酒は ${F.legalAge} 歳から。屋内の公共の場所は禁煙です。`,
      blocks: [
        {
          p: "オーストラリアでは、電子たばこ（vape）は一般の消費財ではなく、医療用品（therapeutic goods）として規制されています。これに驚く旅行者は少なくありません。",
        },
        { h2: "電子たばこ" },
        {
          ul: [
            "電子たばこを販売できるのは参加している薬局だけです。たばこ店、電子たばこ専門店、コンビニエンスストアは、ニコチンの有無にかかわらず電子たばこを販売できません",
            `${F.legalAge} 歳以上の成人は、州法で認められていれば、ニコチン濃度 20 mg/mL 以下の電子たばこを処方箋なしで薬局で購入できる場合があります。身分証の提示が必要で、1回につき1か月分まで、フレーバーはミント、メンソール、たばこ味のみです`,
            "処方箋があっても、自分用に海外のウェブサイトから電子たばこを注文することはできません",
            "州によっては、処方箋なしでニコチン入りの電子たばこを所持することが禁止されています",
          ],
        },
        { h2: "電子たばこの持ち込み" },
        {
          p: `飛行機または船で入国する旅行者は、電子たばこ ${F.vapeDevices} 台、アクセサリー（カートリッジ、カプセル、ポッド）${F.vapeAccessories} 個、リキッド ${F.vapeLiquid} まで持ち込めます。TGA によると、これらは旅行者本人、または同じ便・船で本人が世話をしている人の治療用でなければなりません。不法な輸入が疑われる場合、国境警備隊の職員が没収することがあります。`,
        },
        { h2: "喫煙" },
        {
          p: `${F.legalAge} 歳未満にたばこを販売することは違法です。すべての州と準州で、屋内の公共の場所での喫煙は禁止されており、公共交通機関、オフィス、ショッピングセンター、映画館、空港も含まれます。屋外の飲食スペース、ビーチ、遊び場など屋外の場所のルールは州によって異なります。免税たばこの数量にも制限があります。`,
        },
        { h2: "お酒" },
        {
          ul: [
            `お酒の購入や、免許を持つ店での飲酒は ${F.legalAge} 歳以上でなければできません`,
            "屋外のどこで飲酒できるかは州や地方自治体が決めており、多くの公共の場所が禁酒区域になっています",
            `飲酒運転の基準は血中アルコール濃度 ${F.bacLimit} です。仮免許・暫定免許の運転者はゼロです`,
          ],
        },
        { source: { label: "TGA（オーストラリア医薬品行政局）— 電子たばこ：個人向けの情報", url: "https://www.tga.gov.au/products/unapproved-therapeutic-goods/therapeutic-vaping-goods/vaping-hub/vapes-information-individuals-and-patients" } },
        { source: { label: "オーストラリア保健省（Department of Health）— オーストラリアの喫煙・たばこに関する法律", url: "https://www.health.gov.au/topics/smoking-vaping-and-tobacco/about-smoking/laws-in-australia" } },
        { source: { label: "オーストラリア保健省（Department of Health）— オーストラリアのお酒に関する法律", url: "https://www.health.gov.au/topics/alcohol/about-alcohol/alcohol-laws-in-australia" } },
      ],
      related: ["bringing-medicines", "driving-in-australia", "emergency-and-safety"],
      faq: [
        {
          q: "オーストラリアのコンビニで電子たばこは買えますか？",
          a: "買えません。電子たばこを販売できるのは参加している薬局だけで、ほかの小売店が電子たばこを販売することは違法です。",
        },
        {
          q: "電子たばこはいくつまで持ち込めますか？",
          a: `電子たばこ ${F.vapeDevices} 台、アクセサリー ${F.vapeAccessories} 個、リキッド ${F.vapeLiquid} までで、本人または同行して世話をしている人の治療用に限られます。`,
        },
        {
          q: "オーストラリアでは何歳からお酒を飲めますか？",
          a: `${F.legalAge} 歳からです。お酒の購入や、免許を持つ店での飲酒は ${F.legalAge} 歳以上でなければできません。`,
        },
      ],
      checked: CHECKED,
      practical: true,
    },
    {
      slug: "emergency-and-safety",
      enSlug: "emergency-and-safety",
      added: ADDED,
      title: `オーストラリアの緊急通報：${F.emergency}、${F.emergencyMobile}、そして 911 がつながらない理由`,
      description: `警察・消防・救急は ${F.emergency}、携帯電話からは ${F.emergencyMobile} も使えます。911 は転送されません。緊急でない警察への連絡は ${F.policeAssistance}。英語が話せなくても通訳が手配されます。`,
      blocks: [
        {
          p: `Triple Zero（${F.emergency}）はオーストラリアの緊急通報番号で、命にかかわる場面や一刻を争う場面で警察、消防、救急に連絡できます。固定電話、携帯電話、公衆電話、衛星電話のいずれからも無料でかけられます。`,
        },
        { h2: "電話番号" },
        {
          ul: [
            `${F.emergency}：警察、消防、救急`,
            `${F.emergencyMobile}：携帯電話専用。同じ ${F.emergency} のサービスにつながり、${F.emergency} より優先されるわけではありません`,
            `${F.policeAssistance}：警察支援ライン（Police Assistance Line）。緊急でない警察への用件`,
            `${F.ses}：州緊急サービス（State Emergency Service）。命にかかわらない洪水、嵐、津波での救援要請`,
            "911 にはかけないでください。911 にかけても 000 には転送されません",
          ],
        },
        { h2: "英語が話せないとき" },
        {
          p: `${F.emergency} にかけ、「police」（警察）、「fire」（消防）、「ambulance」（救急車）のいずれかを伝えて、電話を切らずに待ってください。通訳が手配されます。`,
        },
        { h2: "携帯電話と電波" },
        {
          ul: [
            `契約している通信会社の電波がない場合でも、携帯電話はほかに利用できるネットワークを自動的に使って ${F.emergency} に発信します。SIM カードがなくてもかけられます`,
            `どのネットワークの電波もない場合は、携帯電話から ${F.emergency} にかけることはできません。オーストラリアの内陸部には電波がまったく届かない広い地域があります`,
            `${F.emergency} に SMS で連絡することはできません`,
            "5秒ほどでつながらない場合は、いったん切ってかけ直してください",
          ],
        },
        {
          note: `オーストラリアの 3G ネットワークはすでに停止しています。3G の携帯電話や一部の古い 4G の携帯電話、特に海外で購入した端末は、${F.emergency} に発信できない場合があります。当局は、実際に ${F.emergency} にかけて試すのではなく、通信会社に確認するよう勧めています。`,
        },
        { source: { label: "オーストラリアインフラ省（Department of Infrastructure）— Triple Zero（000）", url: "https://www.infrastructure.gov.au/media-communications/phone/triple-zero" } },
        { source: { label: "ACMA（オーストラリア通信メディア庁）— 3G ネットワークの停止", url: "https://www.acma.gov.au/3g-network-switch" } },
      ],
      related: ["healthcare-for-visitors", "phones-and-sim-cards", "driving-in-australia"],
      faq: [
        {
          q: "オーストラリアで 911 にかけるとつながりますか？",
          a: `つながりません。911 にかけても転送されません。${F.emergency}、携帯電話からは ${F.emergencyMobile} にかけてください。`,
        },
        {
          q: "オーストラリアの SIM カードがなくても 000 にかけられますか？",
          a: `いずれかの通信会社の電波があればかけられます。使える SIM カードがなくても、携帯電話は利用できるネットワークにつないで ${F.emergency} に発信します。`,
        },
        {
          q: "000 に SMS を送れますか？",
          a: `送れません。${F.emergency} に SMS で連絡することはできません。`,
        },
      ],
      checked: CHECKED,
      practical: true,
    },
    {
      slug: "phones-and-sim-cards",
      enSlug: "phones-and-sim-cards",
      added: ADDED,
      title: "オーストラリアでの携帯電話と SIM カード：本人確認と 3G 停止",
      description:
        "オーストラリアのプリペイド SIM の開通には本人確認が必要で、本人名義のパスポートで手続きできます。購入前に、端末がオーストラリアの 4G/5G で使えるか確認しましょう。",
      blocks: [
        {
          p: "日本で契約している携帯電話の国際ローミングを使うことも、オーストラリアのプリペイド SIM を購入することもできます。現地の SIM を購入する場合、多くの国と異なる点が2つあります。本人確認と、3G がすでに停止していることです。",
        },
        { h2: "本人確認" },
        {
          p: "法律により、通信会社はプリペイドの携帯サービスを開通する際に、氏名、生年月日、住所を取得し、本人確認を行わなければなりません。本人名義で発行されたパスポートは使える書類の1つで、オーストラリアのパスポートである必要はありません。書類は有効期限内でなければなりません。",
        },
        {
          p: "通信会社は、政府発行書類の照合、既存のアカウント、カード決済、認定されたデジタル ID（Digital ID）サービスなど、ほかの方法で本人確認を行うこともできます。店頭かオンラインかなど、実際の手続きは各社が決めています。",
        },
        { h2: "まず端末を確認" },
        {
          p: "オーストラリアの 3G ネットワークは停止しています。3G のみ対応の端末はまったく使えず、通話を 3G に頼っていた一部の 4G 端末も、音声通話や緊急通報ができません。古い 4G 端末や海外で購入した端末は特に注意が必要です。通信会社は、Triple Zero（000）に発信できないと判断した端末のサービスを開通できません。",
        },
        {
          ul: [
            "支払いの前に、お使いの機種がその会社の 4G/5G ネットワークで使え、VoLTE 通話に対応しているか通信会社に確認してもらいましょう",
            "000 にかけて緊急通報を試すことはしないでください",
          ],
        },
        {
          note: "当局（ACMA）は 2026年にプリペイドの本人確認ルールを見直す予定です。ただし、本人確認が必要でパスポートが使えるという基本は、長年変わっていません。",
        },
        { source: { label: "ACMA（オーストラリア通信メディア庁）— プリペイド携帯電話の本人確認", url: "https://www.acma.gov.au/id-checks-prepaid-mobiles" } },
        { source: { label: "オーストラリア連邦法令登録（Federal Register of Legislation）— Identity Checks for Prepaid Mobile Carriage Services Determination 2017", url: "https://www.legislation.gov.au/F2017L00399/latest/text" } },
        { source: { label: "ACMA — 3G 停止後も携帯電話から 000 に発信できるようにするために", url: "https://www.acma.gov.au/ensuring-mobiles-can-reach-000-after-3g-shutdown" } },
      ],
      related: ["emergency-and-safety", "power-plugs", "money-and-tipping"],
      faq: [
        {
          q: "日本のパスポートでオーストラリアの SIM カードを買えますか？",
          a: "買えます。本人名義で発行されたパスポートは、プリペイドサービスの開通時に使える本人確認書類です。有効期限内であることが必要です。",
        },
        {
          q: "日本で使っている携帯電話はオーストラリアで使えますか？",
          a: "比較的新しい端末の多くは使えますが、3G ネットワークは停止しています。古い 4G 端末や海外で購入した一部の端末は、通話や 000 への発信ができない場合があるため、通信会社に機種を確認してもらってください。",
        },
      ],
      checked: CHECKED,
      practical: true,
    },
    {
      slug: "power-plugs",
      enSlug: "power-plugs",
      added: ADDED,
      title: `オーストラリアのコンセントと電圧：Type I プラグ、${F.voltage} ${F.frequency}`,
      description: `オーストラリアでは2本の平たいピンがハの字に並んだプラグ（Type I）を使い、電圧は ${F.voltage}、${F.frequency} です。差し込む前に充電器の表示を確認しましょう。`,
      blocks: [
        {
          p: "オーストラリアのコンセントは、2本の平たい金属ピンがハの字（逆 V 字）に並んだプラグを使い、中央に3本目のピンがあるものもあります。オーストラリア政府観光局はこれを「Type 1」プラグと呼んでおり、国際的には通常 Type I と表記されます。プラグの形が違う場合、変換プラグがなければ差し込めません。",
        },
        { h2: "電圧" },
        {
          p: `電源は ${F.voltage}、${F.frequency} です（オーストラリア政府観光局は 220–240 V という範囲も示しています）。スマートフォンやノートパソコンの充電器の多くは 100–240 V と表示されており、変換プラグだけで使えます。表示を確認し、230 V が範囲に含まれていない場合は、変換プラグだけでは足りず変圧器が必要です。`,
        },
        { h2: "用意するもの" },
        {
          ul: [
            "Type I の変換プラグ、またはマルチ変換プラグ",
            "変圧器が必要なのは 230 V に対応していない機器だけです",
          ],
        },
        { source: { label: "オーストラリア政府観光局（Tourism Australia）— オーストラリア旅行の便利情報", url: "https://www.australia.com/en-us/facts-and-planning/about-australia/useful-tips.html" } },
        { source: { label: "オーストラリア政府観光局（Tourism Australia）— オーストラリア旅行の持ち物リスト", url: "https://www.australia.com/en/facts-and-planning/planning-tools/ultimate-australia-packing-list.html" } },
      ],
      related: ["phones-and-sim-cards", "money-and-tipping", "arriving-in-australia"],
      faq: [
        {
          q: "オーストラリアに変換プラグは必要ですか？",
          a: "お使いのプラグが、オーストラリアの2本の平たいピンがハの字に並んだ形でなければ必要です。",
        },
        {
          q: "変圧器は必要ですか？",
          a: `${F.voltage} に対応していない機器の場合だけ必要です。100–240 V と表示された充電器は、変換プラグだけで使えます。`,
        },
      ],
      checked: CHECKED,
      practical: true,
    },
    {
      slug: "public-holidays",
      enSlug: "public-holidays",
      added: ADDED,
      title: "オーストラリアの祝日 2026–2027：州ごとの日付一覧",
      description:
        "オーストラリアの祝日は州・準州ごとに定められています。全国共通の日、州によって異なる日、旅行への影響をまとめました。",
      blocks: [
        {
          p: "オーストラリアには全国共通の祝日リストがありません。各州・準州が祝日を定め、祝日が週末に重なった場合の振替休日の有無もそれぞれが決めています。以下の日付は、連邦の職場監督機関である公正労働オンブズマン（Fair Work Ombudsman）の情報によるものです。",
        },
        { h2: "2026年の残りの祝日" },
        {
          ul: [
            "12月25日（金）：クリスマス（全国）",
            "12月26日（土）：ボクシング・デー（南オーストラリア州では Proclamation Day の祝日）",
            "12月28日（月）：ほとんどの州・準州でボクシング・デーの振替休日。タスマニア州ではこの日がボクシング・デーそのものです",
          ],
        },
        { h2: "2027年：全国共通の日" },
        {
          ul: [
            "1月1日（金）：元日",
            "1月26日（火）：オーストラリア・デー（Australia Day）",
            "3月26日（金）：聖金曜日（Good Friday）",
            "3月29日（月）：イースター・マンデー（Easter Monday）",
            "12月25日（土）：クリスマス。12月27日（月）が振替休日",
          ],
        },
        { h2: "2027年：州によって異なる日" },
        {
          ul: [
            "イースター・サタデー（3月27日）とイースター・サンデー（3月28日）は、タスマニア州では祝日になっていません。西オーストラリア州ではイースター・サタデーが祝日になっていません",
            "アンザック・デー（Anzac Day）は4月25日（日）です。ニューサウスウェールズ州と西オーストラリア州では4月26日（月）も振替休日、首都特別地域、北部準州、クイーンズランド州では4月26日（月）に休日が移り、南オーストラリア州、タスマニア州、ビクトリア州は日曜日当日のみです",
            "国王誕生日（King's Birthday）はほとんどの州で6月14日（月）ですが、西オーストラリア州は9月27日（月）、クイーンズランド州は10月4日（月）です",
            "レイバー・デー（Labour Day）は、3月（西オーストラリア州、ビクトリア州、タスマニア州）、5月（クイーンズランド州、北部準州）、10月（ニューサウスウェールズ州、首都特別地域、南オーストラリア州）と分かれています",
            "ボクシング・デーは12月26日（日）で、ほとんどの地域で12月28日（火）が振替休日です。タスマニア州では12月28日（火）がボクシング・デーです",
          ],
        },
        {
          note: "2027年の日付は公正労働オンブズマンが事前に公表した内容です。ビクトリア州の AFL グランドファイナル前日（金曜日）は未確定です。特定の地域や都市に限った祝日（show day など）は含めていません。",
        },
        { h2: "旅行者への影響" },
        {
          p: "銀行や官公庁は休みになります。都市部では多くの店、カフェ、レストランが営業していますが、祝日の追加料金が加算されることがあります。公共交通機関は通常、減便ダイヤで運行します。連休や、クリスマスから1月にかけての夏休みはオーストラリア国内の旅行シーズンにあたるため、宿泊とレンタカーは早めに予約してください。",
        },
        { source: { label: "公正労働オンブズマン（Fair Work Ombudsman）— 2026年の祝日", url: "https://www.fairwork.gov.au/employment-conditions/public-holidays/2026-public-holidays" } },
        { source: { label: "公正労働オンブズマン（Fair Work Ombudsman）— 2027年の祝日", url: "https://www.fairwork.gov.au/employment-conditions/public-holidays/2027-public-holidays" } },
      ],
      related: ["money-and-tipping", "driving-in-australia", "arriving-in-australia"],
      faq: [
        {
          q: "国王誕生日はオーストラリア全土で同じ日ですか？",
          a: "いいえ。ほとんどの州では6月の第2月曜日ですが、西オーストラリア州は9月下旬、クイーンズランド州は10月上旬です。",
        },
        {
          q: "ボクシング・デーは全国で祝日ですか？",
          a: "はい。ただし南オーストラリア州では Proclamation Day の祝日と呼ばれ、週末に重なった場合の振替休日は州によって異なります。",
        },
      ],
      checked: CHECKED,
      practical: true,
    },
    {
      slug: "driving-in-australia",
      enSlug: "driving-in-australia",
      added: ADDED,
      title: "外国の運転免許でオーストラリアを運転する：ルールは州ごとに異なります",
      description: `ルールは各州が定めています。ニューサウスウェールズ州は最長 ${F.driveNswMonths} か月、北部準州は ${F.driveNtMonths} か月。英語以外の免許証には英訳または国際運転免許証が必要です。`,
      blocks: [
        {
          p: "オーストラリアは左側通行です。ラウンドアバウトは時計回りに進み、右から来る車に道を譲ります。速度制限は時速キロメートルで表示され、市街地では表示がなければ 50 km/h、そのほかの道路は通常 100 km/h、一部の高速道路では最高 110 km/h です。",
        },
        { h2: "運転免許は州ごとに管理" },
        {
          p: "旅行者向けの全国共通ルールはありません。旅行者が外国の免許でどのくらいの期間運転できるか、どんな書類を携帯する必要があるかは、各州・準州が決めています。運転して通過するすべての州のルールを確認してください。1回のロードトリップで複数の州をまたぐこともあります。",
        },
        {
          ul: [
            `ニューサウスウェールズ州：観光客や短期の訪問者は、有効な外国の免許で最長 ${F.driveNswMonths} か月運転できます`,
            `ビクトリア州：最初に到着してから、ビクトリア州に住んで運転している期間が ${F.driveNswMonths} か月未満であれば運転できます`,
            `北部準州：訪問者と新しい居住者は最長 ${F.driveNtMonths} か月`,
            "クイーンズランド州、西オーストラリア州、南オーストラリア州、タスマニア州、首都特別地域：訪問者は有効な外国の免許で運転できます。公式ページには訪問者向けの決まった期限は記載されていません",
          ],
        },
        {
          note: "クイーンズランド州、ニューサウスウェールズ州、西オーストラリア州、首都特別地域で「3か月」という期限を目にすることがありますが、これはオーストラリア市民・永住者または居住ビザ保持者向けのルールで、観光客には適用されません。",
        },
        { h2: "免許証が英語でない場合" },
        {
          p: "免許証本体と一緒に、免許証の英訳または国際運転免許証（International Driving Permit、IDP）を携帯してください。細かな点は州によって異なり、北部準州では出発前に国際運転免許証を取得するか、北部準州が認める翻訳者による正式な翻訳が必要です。クイーンズランド州では認定された英訳の携帯が求められます。国際運転免許証は自国の免許証の代わりにはならないため、両方を持参してください。",
        },
        { h2: "出発前に" },
        {
          ul: [
            "運転中は必ず免許証を携帯してください",
            "免許証は有効期限内で、運転する車種に対応している必要があります",
            `飲酒運転の基準は血中アルコール濃度 ${F.bacLimit} です`,
            "町と町の間の距離が長いため、給油や休憩の場所を計画しておきましょう",
          ],
        },
        { source: { label: "ニューサウスウェールズ州交通局（Transport for NSW）— 海外から訪れる方へ", url: "https://www.nsw.gov.au/driving-boating-and-transport/driving-nsw/driver-and-rider-licences/visiting-or-moving-to-nsw/visiting-from-overseas-or-interstate" } },
        { source: { label: "VicRoads（ビクトリア州）— 外国の免許での運転", url: "https://www.vicroads.vic.gov.au/licences/convert-your-licence/driving-with-your-overseas-licence" } },
        { source: { label: "クイーンズランド州政府（Queensland Government）— 外国の免許でクイーンズランド州を運転する", url: "https://www.qld.gov.au/transport/licensing/driver-licensing/overseas/driving" } },
        { source: { label: "北部準州政府（NT Government）— 訪問者の運転免許のルール", url: "https://nt.gov.au/driving/licence/new-nt-residents-and-visitors/driver-licence-rules-for-new-nt-residents-and-visiting-drivers" } },
        { source: { label: "オーストラリア政府観光局（Tourism Australia）— オーストラリアでの運転", url: "https://www.australia.com/en/facts-and-planning/getting-around/driving-in-australia.html" } },
      ],
      related: ["public-holidays", "emergency-and-safety", "smoking-vaping-and-alcohol"],
      faq: [
        {
          q: "オーストラリアで運転するには国際運転免許証が必要ですか？",
          a: "免許証が英語であれば、一般的には不要です。英語でない場合は、免許証と一緒に英訳または国際運転免許証（IDP）を携帯してください。正確なルールは州によって異なります。",
        },
        {
          q: "外国の免許でオーストラリアをどのくらい運転できますか？",
          a: `州によって異なります。ニューサウスウェールズ州は最長 ${F.driveNswMonths} か月、ビクトリア州は居住期間が ${F.driveNswMonths} か月未満の間、北部準州は最長 ${F.driveNtMonths} か月です。ほかの州には訪問者向けの決まった期限が記載されていません。`,
        },
      ],
      checked: CHECKED,
      practical: true,
    },
    /* ── 英語 major-airports / public-transport（2026-11-15 追加分）の横展開。
          ⚠️ 英語版と同じく、パース・アデレードの空港、myki、SkyBus・Airtrain の運賃、Opal の上限額、WSI の実開港は書かない ── */
    {
      slug: "major-airports",
      enSlug: "major-airports",
      added: ADDED,
      title: "シドニー・メルボルン・ブリスベンの空港に到着したら：空港運営者の案内",
      description: "国際線ターミナルからシドニー、メルボルン、ブリスベンの市内への移動手段と、ウエスタンシドニー国際空港について、空港運営者と交通当局の情報をもとにまとめました。",
      blocks: [
        {
          p: "どの空港に到着しても、国境での流れは同じです。まずパスポート審査（SmartGate または係員）、次に手荷物の受け取り、最後にバイオセキュリティと税関の検査です。ABF は SmartGate について、ゲートが「顔認証技術とパスポートを使って本人確認を行い、パスポート審査を処理する」と説明しています。空港ごとに違うのは市内への移動手段です。このページでは、空港運営者と州の交通当局が公表している内容だけをまとめています。",
        },
        { h2: "シドニー（SYD）" },
        {
          ul: [
            "シドニー空港によると、空港はシドニー中心部（CBD）から8キロの距離にあり、電車、バス、タクシー、ライドシェアで移動できます。国際線は T1 国際線ターミナルを使用します。",
            "駅はターミナルの地下にあります。T8 Airport & South Line は毎日早朝5時から深夜0時まで運行しています。",
            "空港駅で電車に乗る場合、運賃とは別に駅利用料（station access fee）がかかります。これは駅を所有する民間会社が徴収するもので、Opal の1日・1週間・金曜／週末の上限額には含まれません。",
            `国内線空港駅と国際線空港駅の間の駅利用料は ${F.sydneyStationFeeDomIntl} で、これに電車の運賃が加わります。国内線と国際線のターミナル間の移動には、ニューサウスウェールズ州交通局（Transport for NSW）が T8 の電車または 420 番のバスを勧めています。`,
            `空港駅で Opal カードを購入またはチャージする場合、最低チャージ額は ${F.opalAirportMinTopUp} です。Opal の60分以内の乗り換え割引は、シドニー空港の駅には適用されません。`,
            "大人運賃は、事前の設定なしにタッチ決済対応のクレジットカードやデビットカードで直接支払えます。",
          ],
        },
        { source: { label: "Sydney Airport", url: "https://www.sydneyairport.com.au/" } },
        { source: { label: "Transport for NSW — Getting to and from Sydney Airport", url: "https://transportnsw.info/travel-info/airport-travel/getting-to-from-sydney-airport" } },
        { h2: "ウエスタンシドニー国際空港（WSI）" },
        {
          p: `ニューサウスウェールズ州交通局が公表している就航開始日は2026年10月25日（日）です。同局によると、現在 WSI へ直通する電車はありません。無料の WSI Link バスが St Marys 駅と空港の間を ${F.wsiLinkEveryMinutes} 分ごとに運行しており、日曜日から木曜日は早朝4時30分から深夜0時まで、金曜日と土曜日は早朝4時30分から深夜1時までです。空港へ向かうシドニーメトロ（Sydney Metro）の路線はまだ建設中で、WSI には決まったタクシー料金もありません。`,
        },
        {
          p: "オーストラリア国境警備隊は Australia Travel Declaration のウェブフォームを提供しており、このフォームは「ウエスタンシドニー国際空港に到着する便のみが対象」で、ほかのオーストラリアの空港から入国する旅行者は記入しないよう案内しています。",
        },
        {
          note: "WSI の現在の運営状況は、空港自身のウェブサイトでは確認できませんでした。出発前に航空会社と空港にご確認ください。",
        },
        { source: { label: "Transport for NSW — Getting to and from Western Sydney International Airport", url: "https://transportnsw.info/travel-info/airport-travel/getting-to-from-western-sydney-international-airport-wsi" } },
        { source: { label: "Australian Border Force — Australia Travel Declaration", url: "https://www.abf.gov.au/entering-and-leaving-australia/australia-travel-declaration" } },
        { h2: "メルボルン（MEL）" },
        {
          ul: [
            "メルボルン空港によると、空港と市内やそのほかの地域の間は、定期の路線バス、SkyBus、地方行きのバスや貸切サービスで結ばれています。",
            "空港の案内では、市内までタクシーで約30分です。第1・第2・第4ターミナルの指定タクシー乗り場以外での客引きには応じないよう注意を呼びかけています。",
          ],
        },
        { source: { label: "Melbourne Airport — Getting to and from the airport", url: "https://www.melbourneairport.com.au/getting-to-from-the-airport" } },
        { h2: "ブリスベン（BNE）" },
        {
          ul: [
            "到着後はまず入国・パスポート審査へ進み、SmartGate または係員による審査を受けます。",
            "旅行者には1人1枚パスポート審査のチケット（Passport Control ticket）が渡され、ターミナルを出る前にバイオセキュリティと税関の係員に提示します。",
            "ブリスベン空港は到着する旅行者に対し、一部の物品は入国カード（Incoming Passenger Card）で申告が必要で、申告しないと罰則を受けることがあると注意を呼びかけています。",
            "Airtrain に乗る場合は、エレベーターで3階へ上がり、ターミナルを出て連絡橋から駅へ向かいます。ピーク時は15分ごと、オフピーク時は30分ごとの運行です。",
            "タクシーは24時間営業で、乗り場は2階の到着レーンにあります。",
          ],
        },
        { source: { label: "Brisbane Airport — International arrivals", url: "https://www.bne.com.au/passenger/passenger-information/international-arrivals" } },
        { source: { label: "Australian Border Force — SmartGates on arrival", url: "https://www.abf.gov.au/entering-and-leaving-australia/smartgates/arrivals" } },
        {
          note: "パース、アデレード、ケアンズ、ゴールドコースト、ダーウィン、ホバート、キャンベラは、公式ページを確認できなかったため、このページには含めていません。各空港運営者のウェブサイトをご覧ください。",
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
      title: "シドニー、クイーンズランド州南東部、パースの公共交通：Opal、go card、SmartRider",
      description: "オーストラリアの都市はそれぞれ独自の運賃制度を持っています。シドニー（Opal）、クイーンズランド州南東部（go card）、パース（SmartRider）での旅行者の支払い方法を、公式情報をもとにまとめました。",
      blocks: [
        {
          p: "オーストラリアには全国共通の交通カードがありません。公共交通は州ごとに運営されてルールも異なり、ある都市のカードは別の都市では使えません。このページでは、公式ページを確認できた3つの制度、シドニーとニューサウスウェールズ州、クイーンズランド州南東部、パースを扱っています。",
        },
        { h2: "シドニーとニューサウスウェールズ州：Opal" },
        {
          ul: [
            "Opal は、シドニー、ブルーマウンテンズ、セントラルコースト、ハンター（Hunter）、イラワラ（Illawarra）地域の公共交通の乗車券システムです。",
            "乗車時と降車時に Opal カードをタッチします。ほとんどの乗車券種では、タッチ決済対応のクレジットカードやデビットカード（American Express、Mastercard、Visa）も使えます。1回の移動では同じカードまたは同じ端末を使ってください。",
            "タッチ決済のカードで支払う場合も、運賃は Opal と同じで、同じ Opal の割引が受けられます。",
            "Opal カードもタッチ決済も使わない場合は Opal の片道乗車券を購入しますが、メトロ、電車、フェリー、ライトレールでのみ使えます。",
            "大人運賃では、1回の移動の中で別の交通機関に乗り換えるたびに $2 が割り引かれます。オフピーク時間帯の運賃は30%安くなります。",
            "財布の中のカードは分けて入れてください。ニューサウスウェールズ州交通局は「カードの干渉」（card clash）が起こると注意を呼びかけています。",
          ],
        },
        {
          note: "シドニー空港の駅では、運賃とは別に駅利用料がかかります。詳しくは空港のページをご覧ください。",
        },
        { source: { label: "Transport for NSW — Opal", url: "https://transportnsw.info/tickets-fares/opal" } },
        { source: { label: "Transport for NSW — Fares", url: "https://transportnsw.info/tickets-fares/fares" } },
        { source: { label: "Transport for NSW — Contactless payments", url: "https://transportnsw.info/tickets-fares/contactless-payments" } },
        { h2: "クイーンズランド州南東部：go card（Translink）" },
        {
          ul: [
            `Translink によると、同社のすべての路線で、距離や支払い方法にかかわらず運賃は一律 ${F.seqFlatFare} です。`,
            "go card は、ブリスベン都市圏、イプスウィッチ（Ipswich）、モートンベイ（Moreton Bay）、レッドランズ（Redlands）、サンシャインコースト、ゴールドコーストのすべての Translink のバス、電車（Airtrain を含む）、フェリー、トラムで使えます。Airtrain に乗る場合は Airtrain の運賃がかかります。",
            "クイーンズランド州南東部のすべての電車、トラム、フェリー、バスでタッチ決済が使えます。",
            `乗車時または降車時のタッチを忘れると、${F.seqDefaultFare} の既定運賃が請求される場合があります。`,
            "Apple Pay、Samsung Pay、Google Pay は、元になっている実物のカードとは別の支払い方法として扱われるため、乗車時と降車時は同じ方法でタッチしてください。",
            "Translink は、反則金や罰金の通知を SMS で送ることは絶対にないとしています。",
          ],
        },
        { source: { label: "Translink — go card", url: "https://translink.com.au/tickets-and-fares/go-card" } },
        { source: { label: "Translink — Contactless payments", url: "https://translink.com.au/tickets-and-fares/contactless-payments" } },
        { h2: "パース：SmartRider（Transperth）" },
        {
          ul: [
            "SmartRider は Transperth の繰り返し使える IC カードです。タッチ決済の銀行カードも使え、通常の現金運賃で計算されます。タッチ決済には割引運賃は適用されません。",
            "Go Anywhere 運賃では3時間以内なら路線網のどこへでも乗車でき、SmartRider とタッチ決済の運賃は自動的にこの金額が上限になります。",
            "毎週日曜日は、SmartRider またはタッチ決済で乗車すると無料です。",
            "Transperth のバスの運転手は現金を受け取りません。",
            "Transperth は空港線（Airport line）を運行しています。",
          ],
        },
        { source: { label: "Transperth — What is SmartRider", url: "https://www.transperth.wa.gov.au/SmartRider/What-is-SmartRider" } },
        { source: { label: "Transperth — Fares", url: "https://www.transperth.wa.gov.au/Tickets-Fares/Fares" } },
        {
          note: "このページで扱っていないもの：公式ページを確認できなかったメルボルン（myki）とアデレード（metroCARD）、および確認できなかった運賃の金額。これらは各地の交通当局のウェブサイトをご確認ください。",
        },
      ],
      related: ["major-airports", "driving-in-australia", "money-and-tipping", "arriving-in-australia"],
      checked: CHECKED_NOV,
      practical: true,
    },
  ],
};
