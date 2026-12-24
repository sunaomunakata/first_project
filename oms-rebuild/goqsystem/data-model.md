# GoQSystem — 推定データモデル

すべて画面項目・CSV項目・機能説明からの推定（inferred）。項目に seen が付くものは、その属性名が公開ページに出ていることを示す。

## エンティティ一覧
| エンティティ | 主な属性 | 状態 | 根拠 |
|---|---|---|---|
| Contract（契約者） | プラン、オプション、担当者名、契約店舗数、SKU上限、アカウント上限 | inferred（担当者・プランはseen） | S03, S22 |
| Account（ユーザー） | user_id、ユーザー名、パスワード、権限（スーパー/管理者/一般/倉庫）、売上管理表示フラグ、PW期限、2FA秘密鍵・回復コード | inferred（属性名はseen） | S22, S20 |
| Shop（店舗＝モール/カート接続） | モール種別、店舗名、連携方式（API/CSV/カスタムCSV）、認証情報（トークン/ライセンスキー）、受注取得日数、書き出し対象ステータス、配送伝票設定 | inferred | S04, S15, S26 |
| OrderStatus | 店舗、名称、並び順、表示タイプ（倉庫アカウント紐づけ）、初期/ユーザー作成 | inferred（seenの概念） | S02, S22 |
| Order（受注） | 受注番号、管理番号、店舗、注文日時、ステータス、注文者（氏名・住所・電話・メール・PC/モバイル区分）、支払方法、配送方法、配送業者、お届け日・時間帯・最短日、請求金額、送料、手数料、ポイント/クーポン、入金日、入荷日、出荷日、伝票番号、配送状況、個口数、チェック01〜10、配送フラグ（ギフト/離島/定期/代引不可…）、ひとことメモ、備考、レビュー記入日、リピーター回数、ランク、端末、同梱親子、過去注文フラグ、住所エラーフラグ、自動処理実行回数、発注先・発注日 | inferred（属性名はS02/S21でseen） | S02, S21, S26 |
| OrderRecipient（送付先） | 氏名、郵便番号、住所1/2、電話。楽天複数送付先対応 | inferred | S16, S23 |
| OrderItem（受注明細） | 商品コード、商品名、オプション（項目選択肢）、数量、単価、税率、ラッピング、ライセンスキー | inferred | S11, S13 |
| OrderBundle（同梱） | 親受注、子受注、送料計算方式 | inferred | S23 |
| OrderHistory（処理履歴） | 受注、種別（メール/ステータス変更/自動処理/住所変更）、日時、操作者名（自動はnull） | inferred | S02, S22, S25 |
| OrderNote（対応履歴・特記事項） | 受注、本文、作成者。特記事項は氏名+住所キー | inferred | S02 |
| MailTemplate / MailLog | 件名、本文、差込項目／送信日時、件名、本文、受注 | inferred | S02 |
| Inquiry / InquiryMessage | 店舗、受注、ステータス（返信が必要/返信済み/対応完了）、非公開、メッセージ、添付 | inferred | S24 |
| AddressError | 受注、種類（不一致/存在しない郵便番号/英語）、可能性（高中低）、重要度、AI修正案、処理結果 | inferred | S25 |
| AutomationRule | 名称、条件群（AND）、処理群、タイマー（時間帯）、起動時刻、有効フラグ、実行回数 | inferred | S11 |
| Product（商品管理） | 商品コード、商品名、モール別カテゴリ/ID、税率、価格（モール別）、画像（最大20）、伝票用コード・名称、ポイント倍率、送料、書出し先、納期、在庫連携フラグ、最終仕入金額 | inferred | S05, S16 |
| ProductMallAttr | 商品×モールの個別項目（楽天/Yahoo!/au/Amazon/MakeShop） | inferred | S05 |
| ItemMaster（商品マスター） | 統一商品コード、JAN、伝票用短縮名、原価、荷物サイズ、重量 | inferred | S13, S26 |
| SKU / InventoryItem（在庫連携） | SKU、総在庫数、モール別SKU紐づけ、通知閾値、Amazonリードタイム・入荷予定日、Yahoo!超過購入制限 | inferred | S04, S26 |
| SetComponent | セット商品、構成SKU、数量 | inferred | S04 |
| InventorySyncLog | モール、商品、反映在庫、日時、結果/エラー | inferred | S04 |
| Location / Shelf（棚・BOX） | 棚番、BOX番号、商品、数量 | inferred | S08 |
| StockMovement（入出庫） | 種別（入荷/出荷/返品/棚移動/棚卸）、商品、数量、日時 | inferred | S08, S14 |
| Warehouse / LogiRequest（GoQロジ） | 連携倉庫、受注、引当状態、出荷依頼状態、保留、注意事項備考 | inferred | S10, S26 |
| Carrier / ShippingFee | 配送業者、送り状ソフト形式、都道府県別送料（47）、警告ルール（地域） | inferred | S02, S16 |
| CustomerRank | ランクA〜E、名称、色 | inferred | S02 |
| SalesTarget / Expense | 月次目標、経費項目 | inferred | S06, S16 |
| Review（楽天レビュー） | 受注、店舗/商品レビュー、記入日 | inferred | S02, S19 |

## 関係（推定）
```
Contract 1─* Account
Contract 1─* Shop 1─* OrderStatus
Shop 1─* Order 1─* OrderItem
Order 1─* OrderRecipient
Order *─1 OrderBundle(親)          ※同梱は親注文情報をモールへ送る
Order 1─* OrderHistory / OrderNote / MailLog / AddressError
Order 0..1─* Inquiry 1─* InquiryMessage
Order 0..1─1 LogiRequest *─1 Warehouse
Product 1─* ProductMallAttr ; Product ─ ItemMaster（コード/JANで紐づけ）
SKU 1─* (Shop別SKU紐づけ) ; SKU(セット) 1─* SetComponent
SKU 1─* StockMovement ; Location 1─* (SKU在庫)
AutomationRule ─(条件評価)→ Order
```

## 不明点（データ）
- 顧客（Customer）が独立テーブルか、受注上の氏名・住所等で毎回名寄せするのか（リピーター判定・特記事項は「氏名＋住所」キーと読める）→ unknown（S02）。
- 在庫は「総在庫数」の単一値か、倉庫別/ロケーション別の在庫を持つか（物流管理では棚単位）→ unknown。
