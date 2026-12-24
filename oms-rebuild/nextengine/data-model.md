# ネクストエンジン — データモデル（APIの出力項目から復元）

取得日 2026-12-24。主な根拠は公開APIの検索出力フィールド（seen）。テーブル間の関係・内部の正規化は推測（inferred）。
出典略記：RO=https://developer.next-engine.com/llms-a77e40e4.txt（受注伝票）／RR=llms-0a2b7bd8.txt（受注明細）／GD=llms-591c34db.txt（商品）／ST=llms-51634516.txt（在庫）／SH=llms-900e0ddd.txt（店舗）／WH=llms-d4c02000.txt・llms-daa47c5c.txt（拠点・拠点在庫）／SG=llms-e3e904d1.txt（セット）／PO=llms-4ca8fa12.txt（発注）／IO=llms-8929c738.txt（入出庫履歴）／CF=llms-0e6a41ad.txt（受注確認内容）／GM=llms-b22ad37d.txt（商品コード紐づけ）／KB=llms-9ba90e95.txt（区分情報）。いずれも https://developer.next-engine.com/ 配下。

## 全体図（inferred）
```
企業(company) 1─* 店舗(shop) *─1 モール(mall)
店舗 1─* 受注伝票(receive_order_base) 1─1 受注オプション(receive_order_option)
受注伝票 1─* 受注明細(receive_order_row) *─1 商品(goods)
商品 1─1 在庫(stock)   商品 1─* 拠点在庫(warehouse_stock) *─1 拠点(warehouse)
セット商品(set_goods) 1─* 内訳 → 商品
店舗 + 店舗商品コード → 商品（goods_mapping）
仕入先(supplier) 1─* 発注伝票(place_order) 1─* 発注明細 → 商品
仕入伝票(supply_order) 1─* 仕入明細 → 商品
在庫入出庫履歴(stock_io_history) → 商品・伝票番号
受注伝票 *─* 受注確認内容(confirm)（receive_order_confirm_ids に複数ID）
顧客マスタ（APIカテゴリなし）← 受注の顧客コード
卸先(wholesale) 1─* 商品別卸先
```

## 1. 受注伝票（receive_order_base）— seen（RO：検索の出力148項目のうち主要なもの）
| 区分 | 主な項目（日本語名=フィールド名） |
|---|---|
| 識別 | 伝票番号=receive_order_id（自動採番）、受注番号=receive_order_shop_cut_form_id（モール注文番号）、店舗コード=receive_order_shop_id、受注日、取込日、取込種類区分 |
| 状態 | 受注状態区分=receive_order_order_status_id（0/1/2/20/30/40/50）、受注キャンセル区分=receive_order_cancel_type_id（0のみ有効）、キャンセル日、確認チェック区分、重要チェック区分、受注確認内容ID（複数）、メール送信状態値、受注分類タグ |
| 支払・発送 | 支払区分、発送方法区分、便種区分、配達希望日、配達希望時間帯区分、シール1〜4、営業止め、送り状区分、温度区分、営業所名、ギフトフラグ、置き配フラグ・指定場所、発送伝票番号（追跡番号）、発送伝票備考 |
| 金額 | 総合計、税金、手数料、発送代、他費用、ポイント数、商品計、入金額、入金状況区分、入金日 |
| 関連伝票 | 同梱候補伝票番号、同梱先伝票番号、複数配送親伝票番号・親フラグ、分割元伝票番号、複写元伝票番号 |
| 出荷 | 納品書印刷指示日、納品書発行日、納品書特記事項、出荷確定日、出荷予定日、出荷順序、作業用欄、ピッキング指示内容、ラベル発行日・フラグ |
| クレジット | クレジット区分、承認番号、承認額、承認区分、承認日、承認時レート、支払回数、承認センター、承認FAX印刷日 |
| 顧客 | 顧客区分（99=ブラック）、顧客コード、購入者（名・カナ・郵便番号・住所1/2・電話・FAX・メール）、送り先（名・カナ・郵便番号・住所1/2・電話・FAX） |
| 担当・監査 | 重要チェック担当者、受注担当者、出荷担当者、作成日/作成者、最終更新日/更新者（楽観ロックに使用） |
| 備考 | 備考=receive_order_note |
- 受注状態コードの意味（seen）：0取込情報不足／1受注メール取込済／2起票済(CSV/手入力)／20納品書印刷待ち／30納品書印刷中／40納品書印刷済／50出荷確定済（完了）。出典：https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/11159/
- 画面の9ステータス（確認待ち〜印刷日待）は受注状態2の中を、確認チェック・入金状況・引当状況・発売日・印刷指示日で細分した「派生ビュー」（inferred）。根拠：受注状態コードに確認待ち等の値がなく、1伝票が複数ステータスに出る記述。https://manual.next-engine.net/main/orders/ord_overview/12201/ https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/11159/
- キャンセルは受注状態と直交（seen）。出典：https://developer.next-engine.com/llms.txt
- 列名のタイプミス `receive_order_gruoping_tag` がそのまま公開仕様（seen, RO）。

## 2. 受注オプション（receive_order_option）— seen（RO）
一言メモ、メッセージ、のし、ラッピング、オプション1〜10、受注時店舗原資クーポン、受注時モール原資クーポン。伝票と1対1（inferred）。

## 3. 受注明細（receive_order_row）— seen（RR）
| 項目 | フィールド |
|---|---|
| キー | 伝票番号 receive_order_row_receive_order_id ＋ 明細行番号 receive_order_row_no、モール側明細行番号 |
| 商品 | 商品コード、商品名、商品OP（選択肢テキスト）、受注時商品区分、受注時取扱区分 |
| 数量・金額 | 受注数、単価、受注時原価、消費税率、掛率、小計金額 |
| 引当 | 引当数、予約引当数、引当日（明細単位で引当。引当拠点は明細ごとに変更可 https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_koushin/56268/） |
| 返品 | 良品返品数、不良品返品数、返品事由区分 |
| 系譜 | 分割元明細行番号、複写元明細行番号、元受注明細行番号、複数配送親伝票番号 |
| 状態 | キャンセルフラグ、削除フラグ |
- 明細は削除不可、キャンセルフラグで無効化（seen）。https://developer.next-engine.com/guides/param/update_receive_order/
- 欠品数は在庫側（ST）と明細一覧画面で扱う（seen）、明細行の項目には無い。

## 4. 商品（goods）— seen（GD、約140項目）
- 識別：商品コード goods_id（半角英数-_ 30字 https://manual.next-engine.net/main/product/prd_shohin-code/7621/）、代表商品コード goods_representation_id（選択肢つきの親）、JAN、型番、メーカー型番、HSコード
- 区分：商品区分 goods_type_id（0通常/10予約/20受注発注 https://manual.next-engine.net/main/product/prd_shohin-overview/12907/）、取扱区分（取扱中止等）、商品ステータス、輸送方法指定、発送方法、表示フラグ、在庫管理フラグ
- 価格：原価、定価、売価、外国売価、税率・消費税区分、掛率
- 物流：重さ・幅・奥行・高さ、パッケージ込み寸法、ロケーション、メール便可否・最大数量、発送元コード、ギフト可、のし対応、当日翌日配送
- 在庫運用：在庫定数、発注点、ロット、在庫アラートメール閾値、卸引当用敷居値、ヒット商品お知らせ個数、仕入先コード
- 日付：発売日、初/最終販売日、初/最終仕入日、販売開始/終了日、掲載日、納期ID・納期指定日
- 自由項目：項目1〜20、選択肢ID/名 1〜10
- ページ用：商品説明・スペック・注意事項（テキスト/HTML）、ブランド、原産地、原材料、保存方法、保証書、モール/店舗カテゴリ、商品分類タグ、メールタグ
- 画像（子テーブル）：画像ID、ファイル名、URL、サイズ、alt、並び順
- 推測：選択肢つき商品は「親コード＋子番号」を連結した goods_id を1SKUとする（seen：連結ルール https://manual.next-engine.net/main/product/prd_shohin-code/7621/）。SKUと商品の分離テーブルは無く、代表商品コードでグルーピング（inferred）。

## 5. 在庫（stock）— seen（ST）
商品コード、在庫数、引当数、不良在庫数、発注残数、欠品数、フリー在庫数、予約在庫数、予約引当数、予約フリー在庫数。
- 計算（seen）：フリー＝在庫数−引当数、予約フリー＝予約在庫−予約引当、店舗送信値＝フリー＋予約フリー。https://manual.next-engine.net/main/product/prd_zaiko-touroku/4497/
- 拠点在庫（seen, WH）：拠点ID×商品コードで 在庫数・引当数・フリー在庫数。拠点マスタは拠点ID・拠点名のみ公開。
- セット在庫・区分け在庫マスタのAPIあり（seen：カテゴリ名のみ確認）。区分け在庫の項目は unknown。

## 6. セット商品（set_goods）— seen（SG）
セット商品コード、セット名、セット販売価格、内訳商品コード、内訳数量、JAN、税率、寸法 等。1行＝セット×内訳1品の非正規形で返る（inferred：detail_* が同じ行にある）。

## 7. 店舗・モール — seen（SH）
店舗ID、店舗名・カナ・略名、モールID shop_mall_id、閉店日、オーソリ区分、税区分、通貨単位区分、税計算順序、後払い.comサイトID、削除フラグ。店舗作成・更新・接続確認のAPIあり（llms.txt）。受注はモールIDを持たず店舗経由で辿る（seen, llms.txt）。

## 8. 商品コード紐づけ — seen（GM）
店舗コード×店舗商品コード → 商品コード。

## 9. 受注確認内容 — seen（CF）
確認内容ID、内容（メッセージ）、表示順、説明HTML、設定値、有効フラグ。店舗ごとに有効化（seen https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_status-shori/10228/）。

## 10. 発注・仕入 — seen（PO）／一部 inferred
発注伝票：番号、発注日、仕入先コード、合計金額、備考、発注伝票区分（未発行/発行済/注残あり/仕入完了 https://manual.next-engine.net/main/product/prd_hatchu-siire/35512/）、数量条件、金額条件、発注条件区分、キャンセルフラグ。発注明細・仕入伝票・仕入明細もAPIあり（項目詳細は未取得＝unknown）。

## 11. 在庫入出庫履歴 — seen（IO）
履歴ID、店舗、商品、入出庫日、更新前後の在庫数・不良在庫数、入出庫数、伝票番号、入出庫フラグ、入出庫区分、事由、担当者。

## 12. 顧客マスタ — seen（画面）／項目は一部 inferred
氏名、住所、生年月日、性別などを保持 https://manual.next-engine.net/main/orders/ord_kokyaku/52737/。APIカテゴリは無い（seen：43カテゴリに未掲載）。受注伝票側の顧客コード receive_order_customer_id で紐づく（inferred）。

## 13. 区分情報（マスタコード）— seen（KB、31種）
受注状態、受注キャンセル、支払区分、支払方法、発送方法、入金、確認チェック、重要チェック、顧客区分、取込種類、受注一括登録パターン、商品区分、商品ステータス、商品選択肢、取扱、税、端数処理、通貨単位、オーソリ、クレジット種類/承認/センター、納期、入出荷、発注、発注条件、返品事由、輸送、ページステータス、社会保険、項目名。
- 区分コードは数字に見えても文字列型（seen, llms.txt）。

## 14. その他
- 発送方法別区分（forwardingagent）：発送方法ごとの便種・シール・温度などのコード対応（seen：カテゴリ名、inferred：内容）
- 支払い発送変換（paymentdeliveryconvert）：モール側名称→区分コードの変換表（seen：カテゴリ、https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_benri/9148/）
- 受注税金内訳：税率ごとの金額（インボイス対応）（seen：カテゴリ）
- アップロードキュー：CSV等の非同期取込の状態（seen：カテゴリ）
- 実行結果お知らせ：非同期処理の結果（seen）

## 再構築時の設計メモ（inferred）
- 「受注状態（工程）」「キャンセル区分」「確認チェック」「入金状況」「引当状況」「日付ゲート（発売日/印刷指示日）」を独立した列に持ち、画面のステータスはそれらの組合せで計算する構造がNEの実装に近い。
- 同梱・分割・複写・複数配送はすべて「元伝票番号」列で系譜を保持し、明細にも元行番号を持たせる。
- 楽観ロックは最終更新日時。明細は物理削除しない。
