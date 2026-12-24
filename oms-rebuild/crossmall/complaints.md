# CROSS MALL ユーザーの不満・評判（complaints）

取得日：2026-12-24。口コミは要約（短い言い換え）。件数が少ないため傾向は弱い根拠として扱う。
注意：ITreview は取得日時点で緊急メンテナンス中（不正アクセス調査のため閲覧不可）で、個別レビュー本文は検索結果の要約経由でしか確認できていない。BOXIL はアクセス遮断。

## 評価スコア
| サイト | 内容 | 状態 | 出典 |
|---|---|---|---|
| ITreview | レビュー6件、満足度4.3。比較ページではネクストエンジン3.7に対しCROSS MALL 4.3（ただし件数5〜6件） | seen（検索結果の要約） | https://www.itreview.jp/products/crossmall/reviews ／ https://www.itreview.jp/compares/crossmall_vs_nextengine |
| ITトレンド | 1件（2024/3/20、100〜250名、利用6か月〜1年）総合4、機能4、使いやすさ4、サポート5、価格4 | seen | https://it-trend.jp/online_shop_management_system/13666/review/199910 |
| BOXIL | レビュー1件（☆5、小売/流通/商社、「サポート体制が充実」） | seen（検索結果のタイトルのみ） | https://boxil.jp/service/1221/reviews/ |

## 不満・改善要望（テーマ別）

### 1. 商品登録が複雑・学習コストが高い（最多）
- 商品登録の工程が細かく複雑、項目が多くチェック漏れがあると在庫反映・管理がされない — seen（ITトレンド https://it-trend.jp/online_shop_management_system/13666/review/199910）
- 標準商品と店舗商品の違いを理解するのに時間がかかった、画面の文字が小さく取っつきにくい — seen（ITreview要約 https://www.itreview.jp/products/crossmall/reviews）
- 使い方を覚えるまで時間がかかる、マニュアルや動画チュートリアルの充実を望む — seen（比較記事 https://leapdog.co.jp/ec_management/crossmall/）
- 裏付け：サポートサイトでも「標準商品/店舗商品」「紐づけコード」「コントロールカラム」の説明記事が多く、商品管理カテゴリだけで約150記事 — seen（https://support.crossmall.jp/ja）

### 2. Amazon連携が分かりにくい
- Amazonへの登録や在庫反映が分かりにくく毎回時間がかかる — seen（ITトレンド 同上）
- Amazonだけ出品が難しい（カタログ既存商品のみ出品可という仕様とも整合）— seen（検索結果の要約、https://cross-mall.jp/site/index.html の注記）

### 3. 動作が重い
- SKU数・展開モールが多いと管理画面の動作が遅い — seen（ITreview 個別レビュー要約 https://www.itreview.jp/products/crossmall/reviews/208147 ／ https://leapdog.co.jp/ec_management/crossmall/）

### 4. 受注画面の検索・絞り込みの柔軟性
- 注文処理画面の検索・絞り込みをもっと柔軟にしてほしい — seen（https://leapdog.co.jp/ec_management/crossmall/）

### 5. ロケーション（拠点別在庫）がない
- 外部物流と自社物流を併用すると管理が難しい — seen（https://leapdog.co.jp/ec_management/crossmall/）
- 関連：Shopifyは単一倉庫（ロケーション）でしか連携できないとの記載 — seen（https://www.issoh.co.jp/column/details/20201/）

### 6. 契約・運用リスク（第三者記事の指摘。一次情報は未確認）
- 契約は1年単位で中途解約でも満期分を支払い、解約後のデータ返却・保管義務なし — seen（第三者記事）／一次（利用規約PDF https://crossmall.jp/download/cm-userpolicy.pdf）は未読
- ZOZOTOWNは在庫表示が1時間以上遅れることがある — seen（第三者記事）
- ヤマトB2のAPI連携は有料で、送り状1,001件超で月額が5倍 — seen（第三者記事）
- 2026年10月の稼働率99.39%（271分停止）、2026年11月に検証環境への不正アクセス公表（本番侵入は未確認、一部API認証情報が取得）との記載 — seen（第三者記事）／公式の公表文は検索で見つからず未確認
- 出典：https://www.issoh.co.jp/column/details/20201/

## サポートサイトから読める「運用上の痛点」（ユーザー投稿ではなくFAQの量から推測）
- 認証期限切れで受信・送信が止まる（楽天SFTP 90日など）。接続エラー解消法カテゴリに12記事、連休前点検の専用記事あり — inferred（https://support.crossmall.jp/ja/articles/cm360048851573-3ed5ecb7）
- 注文エラー（名称マスタ不一致、SKU不一致など）の記事が25件 → 取込時の厳密一致が日常的なつまずきになっている — inferred（受注管理/注文エラー カテゴリ）
- キャンセル・金額変更がモールと非連動で二重作業 — inferred（https://support.crossmall.jp/ja/articles/cm360044547114-a55df393 ／ https://support.crossmall.jp/ja/articles/cm50624275158809-24ae3c71）
- 自動化は「設定」と「開始」が別で、誤設定への注意書きが強い → 自動化の心理的ハードル — inferred（https://support.crossmall.jp/ja/articles/cm360059780893-e73278a8）
- 帳票（ピッキング・納品書・領収書）のレイアウトが固定 — seen（https://support.crossmall.jp/ja/articles/cm360044547914-bd175fab ／ https://support.crossmall.jp/ja/articles/cm360047475434-e4eeec4a）
- 履歴の保持期間が短い（メール送信1週間、フェーズ移動30日、在庫6か月、在庫履歴はダウンロード不可）— seen（https://support.crossmall.jp/ja/articles/cm360050144614-dae96a6e ほか）

## 評価されている点（対比のため）
- 複数モールの受注・在庫を1画面で処理でき、売り越しが減った — seen（ITreview要約、ITトレンド）
- セット品マスタで在庫連動 — seen（ITreview要約）
- 電話サポートが丁寧、専任担当の導入支援 — seen（ITトレンド、BOXILタイトル、https://cross-mall.jp/support/index.html）
- 月額固定で受注が増えても料金が上がらない — seen（https://cross-mall.jp/cost/index.html）
