import type { Article, LangContent, PracticalPack } from "./_schema";
import { dePractical } from "./de-practical";
import { nlPractical } from "./nl-practical";
import { frPractical } from "./fr-practical";
import { itPractical } from "./it-practical";
import { esPractical } from "./es-practical";
import { koPractical } from "./ko-practical";
import { zhPractical } from "./zh-practical";
import { zhTwPractical } from "./zh-tw-practical";
import { deGuides } from "./de-guides";
import { nlGuides } from "./nl-guides";
import { frGuides } from "./fr-guides";
import { itGuides } from "./it-guides";
import { esGuides } from "./es-guides";
import { koGuides } from "./ko-guides";
import { zhGuides } from "./zh-guides";
import { zhTwGuides } from "./zh-tw-guides";
import { de } from "./de";
import { es } from "./es";
import { fr } from "./fr";
import { it } from "./it";
import { nl } from "./nl";
import { ko } from "./ko";
import { zh } from "./zh";
import { zhTw } from "./zh-tw";

import { plPractical } from "./pl-practical";
import { plGuides } from "./pl-guides";
import { pl } from "./pl";

import { ptPractical } from "./pt-practical";
import { ptGuides } from "./pt-guides";
import { pt } from "./pt";

import { daPractical } from "./da-practical";
import { daGuides } from "./da-guides";
import { da } from "./da";

import { noPractical } from "./no-practical";
import { noGuides } from "./no-guides";
import { no } from "./no";

import { fiPractical } from "./fi-practical";
import { fiGuides } from "./fi-guides";
import { fi } from "./fi";

import { csPractical } from "./cs-practical";
import { csGuides } from "./cs-guides";
import { cs } from "./cs";

import { elPractical } from "./el-practical";
import { elGuides } from "./el-guides";
import { el } from "./el";

import { huPractical } from "./hu-practical";
import { huGuides } from "./hu-guides";
import { hu } from "./hu";

import { roPractical } from "./ro-practical";
import { roGuides } from "./ro-guides";
import { ro } from "./ro";

import { hrPractical } from "./hr-practical";
import { hrGuides } from "./hr-guides";
import { hr } from "./hr";

import { hePractical } from "./he-practical";
import { heGuides } from "./he-guides";
import { he } from "./he";

import { jaPractical } from "./ja-practical";
import { jaGuides } from "./ja-guides";
import { ja } from "./ja";

import { msPractical } from "./ms-practical";
import { msGuides } from "./ms-guides";
import { ms } from "./ms";

/**
 * 言語ディレクトリの登録簿。
 * ⚠️ 英語はルート（/）で配信しているのでここには入れない。
 *    hreflang では en = SITE のルートを指す。
 * ⚠️ 対象／対象外で主張が真逆になる。ここを取り違えると読者を誤った申請に誘導する。
 *    対象（欧州36か国・無料のeVisitor）… de / nl / fr / it / es / pl / pt / da / no / fi / cs / el / hu / ro / hr
 *    対象外（有料のETA 601が必要）……… ko / zh / zh-tw / ja / ms
 *    対象外（eVisitor も ETA も不可→Visitor visa 600・有料）… he（イスラエル。乗継も TWOV 対象外→Transit visa 771）
 *    ⚠️ es はスペイン国籍向け。中南米のスペイン語圏はeVisitorの対象外なので、
 *       比較表と記事で subclass 600 へ誘導している（文面を削らないこと）。
 */
/** 入国後の実用ページ（ETA横展開バッチ3・2026-10-12）を各言語の articles の末尾に合流させる。
 *  guides＝英語ページの横展開（2026-11-15・{code}-guides.ts）。言語版の記事の後・実用ページの前に並べる */
function withPractical(t: LangContent, pack: PracticalPack, guides: Article[] = []): LangContent {
  return { ...t, articles: [...t.articles, ...guides, ...pack.articles], practicalUi: pack.ui };
}

export const LANGS: Record<string, LangContent> = {
  de: withPractical(de, dePractical, deGuides),
  nl: withPractical(nl, nlPractical, nlGuides),
  fr: withPractical(fr, frPractical, frGuides),
  it: withPractical(it, itPractical, itGuides),
  es: withPractical(es, esPractical, esGuides),
  ko: withPractical(ko, koPractical, koGuides),
  zh: withPractical(zh, zhPractical, zhGuides),
  "zh-tw": withPractical(zhTw, zhTwPractical, zhTwGuides),
  pl: withPractical(pl, plPractical, plGuides),
  pt: withPractical(pt, ptPractical, ptGuides),
  da: withPractical(da, daPractical, daGuides),
  no: withPractical(no, noPractical, noGuides),
  fi: withPractical(fi, fiPractical, fiGuides),
  cs: withPractical(cs, csPractical, csGuides),
  el: withPractical(el, elPractical, elGuides),
  hu: withPractical(hu, huPractical, huGuides),
  ro: withPractical(ro, roPractical, roGuides),
  hr: withPractical(hr, hrPractical, hrGuides),
  he: withPractical(he, hePractical, heGuides),
  ja: withPractical(ja, jaPractical, jaGuides),
  ms: withPractical(ms, msPractical, msGuides),
};
export const LANG_CODES = Object.keys(LANGS);
export type { LangContent };
