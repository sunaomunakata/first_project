# ネクストエンジン — 主要フロー

取得日 2026-12-24。状態：seen/inferred/unknown。

## FL-01 受注取込〜出荷〜モール反映（標準）
```
[モール] 注文
  │ ①受注確認メールを転送（任意だが多くの店舗で利用）
  ▼
[新規受付] 仮伝票（受注状態1：受注メール取込済）……ここで先に在庫を引当（仮取込時引当）
  │ ②受注データで補完：API自動（約15分間隔）／CSV手動／受注伝票有効化
  ▼  ※補完時に 規定値変換・区分変換・商品コード紐づけ・セット分解・受注確認内容の判定を1回実行
[確認待ち] ── 確認済チェック ──┐   （条件に当たらなければ素通り）
[入金待ち] ── 入金済み更新 ────┤   （前払い等。APIで自動の決済あり）
[引当待ち] ── 在庫入庫→自動引当┤   （欠品・予約・受注発注）
[発売日待] ── 発売日到来 ──────┤
[印刷日待] ── 印刷指示日到来 ──┘
  ▼
[印刷待ち]（受注状態20）── 納品書ダウンロード or 倉庫へ出荷依頼
  ▼
[印刷済み]（受注状態40）── 配送情報（送り状データ）出力 → 送り状ソフトで発行 → ピッキング/検品
  │ 出荷確定（一括/個別/バーコード検品で同時）
  ▼
[出荷済み]（受注状態50）── 配送番号取込（出荷済データ or 一括入力）
  ▼
[モール] 出荷実績反映：楽天・Amazon・Yahoo!等はAPI自動、他はCSV
```
- 状態：seen ／ 出典：https://manual.next-engine.net/main/orders/ord_overview/12709/ ・ https://manual.next-engine.net/main/orders/ord_overview/12201/ ・ https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_status-shori/10228/ ・ https://manual.next-engine.net/main/shipment/shp_settei-unyou/12771/ ・ https://manual.next-engine.net/main/shipment/shp_settei-unyou/12775/ ・ https://manual.next-engine.net/main/shipment/shp_settei-unyou/20649/
- 補足（seen）：伝票は条件を満たすまで右に進まず、戻すことも可能。1伝票が複数ステータスに出る場合がある。https://manual.next-engine.net/main/orders/ord_overview/12201/
- 補足（inferred）：受注メール取込は「先に在庫を確保して売り越しを防ぐ」ための仕組み。API取込が約15分間隔で、楽天は注文後30分取り込まないため、メール経由の仮伝票で在庫引当を前倒ししていると読める。https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_torikomi/juchu__rakuten/20632/

## FL-02 在庫連携
```
受注伝票作成（仮伝票含む）→ 引当処理（フリー在庫を割当）
 → フリー在庫数が変動 → 在庫更新処理（約5分間隔、変動商品のみ）
 → 全店舗の在庫数を上書き（送信値＝フリー在庫＋予約フリー在庫。受注発注はモール最大値）
 → 在庫振り分けがあれば店舗ごとに上限・割合・指定で調整
 → 拠点を紐づけた店舗は、紐づく拠点の中で最大のフリー在庫を送信
```
- 状態：seen ／ 出典：https://manual.next-engine.net/main/stock/stk_overview/4262/ ・ https://manual.next-engine.net/main/product/prd_zaiko-touroku/4497/ ・ https://manual.next-engine.net/main/stock/stk_settei-unyou/4451/ ・ https://manual.next-engine.net/faq/stock/56758/ ・ https://manual.next-engine.net/main/product/prd_shohin-overview/12907/ ・ https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/24174/ ・ https://manual.next-engine.net/main/product/prd_zaiko-kyoten/50802/
- 開始時の注意（seen）：在庫数を正しく登録する前に在庫更新処理を起動すると、モール側在庫が意図せず上書きされる。https://manual.next-engine.net/main/stock/stk_settei-unyou/4451/
- 在庫連携のみの利用（seen）：受注処理を使わない場合は「出荷通知一括登録」で[出荷済み]へ移す。https://manual.next-engine.net/main/orders/ord_overview/12201/

## FL-03 同梱
```
取込時：同店舗・送り先名/住所/電話一致・未出荷の有効伝票があれば 確認内容「同梱可能受注が存在します」→[確認待ち]
 → 親伝票を開く → 同梱処理 → 候補検索 → 対象チェック → 再計算する/しない → 実行
 → 商品計・他費用・ポイント合算、発送代・手数料は合算しない、税・総合計再計算
 → 子伝票は同梱先番号を保持（受注月が違えば親の月に売上集計）
 → 必要ならモール側注文を手で修正
```
- 状態：seen ／ 出典：https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_koushin/11161/ ・ API同梱候補グループ判定 https://developer.next-engine.com/llms-a77e40e4.txt

## FL-04 分割（一部欠品の先行出荷など）
```
伝票を開く → 分割処理 → 分割先数量入力 or 未引当分を移動 → 実行
 → 新伝票（受注番号-bk-n）作成、商品計・税・総合計を両伝票で再計算
 → 手数料・発送代・他費用・クーポン・ポイントは分割元に残る
 → 送り状出力済・メール送信済の状態は分割先にも引き継がれる
```
- 状態：seen ／ 出典：https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_koushin/11162/

## FL-05 キャンセル
```
伝票キャンセル（キャンセル区分を0以外に）または明細キャンセルフラグ
 → 引当が外れフリー在庫が戻る → 在庫更新処理で店舗へ
 → Yahoo!は設定すれば店舗側注文も自動キャンセル（約30分間隔）
 → 有効に戻す操作あり
```
- 状態：seen（キャンセル・有効化・Yahoo自動反映）／ 引当解除→在庫戻しの順序は inferred ／ 出典：https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_koushin/11164/ ・ https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_koushin/11165/ ・ https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_torikomi/juchu_yahoo/12910/ ・ https://developer.next-engine.com/llms.txt

## FL-06 欠品・返品
- 欠品：[出荷]→[欠品処理]→伝票番号（バーコード）→欠品数→実行→引当が減り[引当待ち]へ、商品に欠品数加算。seen ／ https://manual.next-engine.net/main/shipment/shp_keppin/11771/
- 返品：伝票→売上返品処理→事由→良品/不良数→実行。良品は引当拠点の在庫へ、不良は基本拠点の不良在庫へ。全数返品で伝票キャンセル。seen ／ https://manual.next-engine.net/main/shipment/shp_keppin/11770/

## FL-07 予約・受注発注
- 予約：商品区分10＋予約在庫登録→予約フリー在庫で販売→受注は[引当待ち]→入庫で自動引当→[印刷待ち]。seen ／ https://manual.next-engine.net/main/product/prd_shohin-overview/12908/
- 受注発注：商品区分20→受注は[引当待ち]→発注・仕入→仕入伝票作成で自動引当、未作成なら強制引当。seen ／ https://manual.next-engine.net/main/product/prd_shohin-overview/12909/ ・ https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_status-shori/10234/

## FL-08 発注〜仕入
```
発注伝票作成（発注計算 or 手入力）[未発行] → 発注書DL [発行済]
 → 商品の発注残数を更新 → 入荷 → 仕入伝票作成（商品ごと/発注ごと）
 → 最古の発注明細へ仕入数を消込 [注残あり/仕入完了] → 在庫入庫 → 引当待ち伝票へ自動引当
```
- 状態：seen ／ 出典：https://manual.next-engine.net/main/product/prd_hatchu-siire/35512/ ・ https://manual.next-engine.net/main/product/prd_hatchu-siire/20289/

## FL-09 倉庫（WMS）連携出荷
```
[印刷待ち] → 倉庫システムへ出荷依頼（メイン機能の倉庫連携 or アプリ。例：RSLは4:00〜23:00に約15分間隔で自動依頼）
 → 成功で[印刷済み]、エラーは作業用欄へ理由 → 倉庫の出荷実績取込 → [出荷済み]＋配送番号
```
- 状態：seen ／ 出典：https://manual.next-engine.net/main/orders/ord_overview/12201/ ・ https://manual.next-engine.net/main/orders/ord_system-renkei/logi/16215/ ・ https://manual.next-engine.net/app/rsl-auto/53320/

## FL-10 後払い与信
```
[確認待ち]等で与信依頼（NPコネクトPROは約20分間隔で自動連携）→ 与信結果取込 → OKなら進行、NG/要確認は専用ステータスで処理 → 出荷報告
```
- 状態：seen ／ 出典：https://manual.next-engine.net/main/orders/ord_system-renkei/17072/ ・ https://manual.next-engine.net/main/orders/ord_system-renkei/17074/

## FL-11 ブラック顧客
```
受け取り拒否 → 伝票の顧客区分を99:ブラックに → その日の夜間メンテで登録
 → 以降の受注をメール一致（無ければ購入者/送り先電話）で店舗横断判定 → 確認内容「BLACK顧客です」→[確認待ち]
```
- 状態：seen ／ 出典：https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_status-shori/5836/

## FL-12 初期導入（設定ナビ）
```
運営状況整理 → 待ち時間のある申請（楽天API承認1〜4営業日等）→ 企業情報・店舗登録・認証情報 → 商品登録（コード統一/紐づけ/セット）
 → 在庫数登録 → 在庫連携開始 → 受注処理設定（取込、支払/発送変換、確認待ち条件、納品書、送り状、メール）
 → 過去データでテスト取込 → 受注取得API処理を起動
```
- 状態：seen ／ 出典：https://manual.next-engine.net/start/ ・ https://manual.next-engine.net/llms.txt ・ https://manual.next-engine.net/main/settei-guide/tenpo-start/65577/ ・ https://manual.next-engine.net/main/settei-guide/tenpo-start/56029/

## FL-13 アプリ（API）からの受注更新
```
access_token（24h）/refresh_token（72h）で認証 → 受注伝票検索（fields必須、条件はAND）
 → receive_order_last_modified_date を付けて更新（XML）→ 他で更新済ならエラー→再検索して再実行
 → 通知機能はないので定期ポーリング
```
- 状態：seen ／ 出典：https://developer.next-engine.com/guides/behavior/token/ ・ https://developer.next-engine.com/guides/param/update_receive_order/ ・ https://developer.next-engine.com/llms.txt
