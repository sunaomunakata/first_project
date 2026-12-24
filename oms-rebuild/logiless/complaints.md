# LOGILESS — 不満・評判

取得日：2026-12-24。口コミは要約（原文の長い転載はしない）。件数が少ない（BOXIL 14件）ため、傾向は参考程度。ITreview は 503 で取得できず。

## 全体の評価 — seen
| 出典 | 件数 | 総合 | 項目別 |
|---|---|---|---|
| BOXIL https://boxil.jp/service/12205/reviews/ | 14件（★5×10、★4×3、★3×1） | 4.64 | 機能満足度4.8、安定性4.8、使いやすさ4.5、導入しやすさ4.5、サポート4.4、料金妥当性4.4、カスタマイズ性4.3（最低） |
- 投稿者は従業員1〜10名の会社が8件と多い（小規模EC中心）。

## 評価されている点 — seen（BOXIL https://boxil.jp/service/12205/reviews/ ）
- マクロで複雑な出荷条件を自動化できる。
- OMSとWMSが1つ。在庫がリアルタイムで売り越し・欠品が減った。
- 画面が直感的、ヘルプが分かりやすい、更新が多い。
- 導入時の支援が手厚い。
- ロット・賞味期限管理（評価3の口コミでも「マクロと賞味期限は良い」：https://boxil.jp/service/12205/reviews/?rate=3 ）。
- ネクストエンジン＋ロジザードの組み合わせより安く、機能も上回ったという乗り換え理由（https://boxil.jp/service/12205/reviews/59385/ ：検索結果の要約経由）。

## 不満（カテゴリ別）
| # | カテゴリ | 内容 | 状態 | 出典 |
|---|---|---|---|---|
| 1 | B 受注処理／税 | 1受注の中で8%と10%を分けて扱えない（APIは明細ごとに税率を持つので、帳票・計算側の制約か古い情報かは不明） | seen（口コミ） | https://boxil.jp/service/12205/reviews/ |
| 2 | I 帳票・画面 | 一覧の表示項目をカスタマイズできない。データ出力の選択肢が他社より少ない | seen（口コミ） | 同上 |
| 3 | I 分析 | ダッシュボードは件数のみで売上金額が出ない。在庫推移グラフがない | seen（口コミ） | 同上 |
| 4 | B キャンセル | キャンセルは毎回手作業 | seen（口コミ） | 同上 |
| 5 | J 端末 | 専用アプリがなく、スマホでは使いにくい | seen（口コミ） | 同上 |
| 6 | B メール | 自動メールのカスタマイズ（住所確認など）が限られる | seen（口コミ） | 同上 |
| 7 | L 料金 | 1人運営には高い、安い入門プランが欲しい／もっと細かい従量にしてほしい | seen（口コミ） | 同上 |
| 8 | サポート | チャット中心で専任窓口が欲しい（電話はスタンダード以上：https://www.logiless.com/price/ ） | seen（口コミ） | 同上 |
| 9 | A 連携 | 連携モールを増やしてほしい、店舗受取の機能が欲しい | seen（口コミ） | 同上 |
| 10 | 学習 | 最初は少し難しい | seen（口コミ） | 同上 |
| 11 | カスタマイズ | 個別開発はしない方針（seen：公式FAQ・API頁）。標準機能で賄えない特殊な出荷は人手対応になる旨の記載（検索結果の要約経由で、原ページ未確認＝inferred） | seen／inferred | https://www.logiless.com/ , https://www.logiless.com/features/api/ |

## 公式ヘルプのFAQから読める「つまずき所」 — seen（FAQ題名・本文）
| # | 内容 | 出典 |
|---|---|---|
| 12 | モールとLOGILESSの在庫数がずれる（商品対応表なし、自動連携OFF、予備・割当率設定、モール側で直接変更した値が残る）。LOGILESSはフリー在庫が変わったときだけ送るため、手で変えたモール在庫が上書きされない | https://support.logiless.com/faq/5064/ |
| 13 | マクロが意図どおり適用されない。マクロはイベント時に1回だけ動き、後から受注を直しても再実行されない | https://support.logiless.com/faq/5087/ , https://support.logiless.com/merchant/settings/stores/sales-order-macros/ |
| 14 | 受注確定時マクロで do_not_allocate_stock タグを付けるとエラー | https://support.logiless.com/faq/22976/ |
| 15 | 「同梱処理中」の出荷伝票を作業中に移せない | https://support.logiless.com/faq/4296/ |
| 16 | 入荷後にフリー在庫・保管中が増えない（入荷と入庫が別の操作で、入庫しないと「入庫待ち」に残る） | https://support.logiless.com/faq/27240/ , https://support.logiless.com/faq/4767/ |
| 17 | 確認待ち理由「商品マスタがありません」で止まる（商品対応表・エイリアス未設定） | https://support.logiless.com/faq/4229/ |
| 18 | 商品エイリアスが意図どおり適用されない | https://support.logiless.com/faq/22036/ |
| 19 | Qoo10連携で「販売者アカウント認証が必要」エラー | https://support.logiless.com/faq/21126/ |
| 20 | 同梱するとAmazon出荷通知APIでエラー、NP後払いの請求書が1枚になる | https://support.logiless.com/merchant/order-management/outbound-deliveries/combined-shippings/ |
| 21 | 倉庫間自動引当をONにすると、後の注文が先に引き当たることがある | https://support.logiless.com/merchant/settings/warehouses/multiple-warehouses/ |
| 22 | オファー承認前に出荷伝票が分割されると、どの伝票におまけが付くか制御できない | https://support.logiless.com/merchant/settings/stores/offer/ |

## 記事・メディア
- 「自動出荷率90%超」「約10分ごと連携」はタイアップ色のある媒体記事・公式の数字（https://netshop.impress.co.jp/node/9403 , https://netshop.impress.co.jp/node/9611 ）。第三者による検証はない（inferred）。
- 倉庫側事例：角川流通倉庫（2018年導入、生産性と収支の見える化が課題だった）（https://boxil.jp/mag/a9816/ ：検索結果の要約経由）。

## まとめ（inferred）
- 不満は「出荷自動化の外側」（分析・帳票の自由度・税・スマホ・メール）に集中し、自動化の中核（マクロ・引当・WMS）への不満は少ない。
- FAQのつまずきは「イベント駆動で1回だけ動く」「論理と物理の2段在庫」「入荷と入庫の2段」という設計の副作用。設計の明快さと、運用者の直感とのずれがトレードオフになっている。
