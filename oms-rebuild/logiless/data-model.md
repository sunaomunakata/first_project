# LOGILESS — 推定データモデル

取得日：2026-12-24。主な根拠は**公開されている開発者API仕様**（https://app2.logiless.com/developer/ ）。項目名はAPIのもの。APIに出ている項目は seen、DB内部の構造（テーブル分割・外部キー）は inferred。
LOGILESSは5製品の中で唯一、項目レベルのAPI仕様を無料で公開しているため、データモデルの確度が高い。

## 全体像（inferred：APIのリソースと参照関係から）

```
Merchant(EC事業者) 1─* Store(店舗=モール/カートの1アカウント)
Merchant 1─* Article(商品マスタ) 1─* ArticleMap(店舗×モール側コード) *─1 Store
Article 1─* Component(セット構成)          Article *─1 Supplier
Merchant *─* Warehouse(倉庫) 1─* Location
SalesOrder(受注) *─1 Store, *─0..1 Customer
SalesOrder 1─* SalesOrderLine *─1 Article
SalesOrder 1─* Confirmation(確認待ち理由)
SalesOrder 1─* OutboundDelivery(出荷伝票) *─1 Warehouse
OutboundDelivery 1─* OutboundDeliveryLine (origin→SalesOrderLine)
OutboundDelivery 1─* ShippedActualStock(出荷済み物理在庫: ロット/期限)
InboundDelivery(入荷予定) 1─* InboundDeliveryLine, *─1 Supplier, *─1 Warehouse
InterWarehouseTransfer(倉庫間移動) 1─* Line
SalesReturn(売上返品) 1─* Line(→SalesOrderLine)
LogicalInventorySummary(在庫: 商品/倉庫/在庫区分の層)
ActualInventorySummary(保管状況: ロケーション×ロット×期限)
DailyInventorySummary(日次在庫表)
TransactionLog(在庫操作ログ: 14区分)
ReorderPoint(倉庫別発注点)
```

## SalesOrder（受注伝票）— seen
出典：https://app2.logiless.com/developer/documents/interface/sales_order
| グループ | 項目 |
|---|---|
| 識別 | id, object_code（受注管理番号）, code（受注コード・必須）, parent_code, customer_code |
| ステータス | document_status（6種）, allocation_status（引当待ち／引当済み）, delivery_status（6種）, incoming_payment_status, authorization_status, waiting_for_confirmation, shipping_confirmed（出荷通知済み）, is_multiple_deliveries（分割出荷） |
| 購入者 | buyer_name1/2, buyer_name_kana1/2, buyer_country, buyer_post_code, buyer_prefecture, buyer_address1〜3, buyer_phone, buyer_fax, buyer_email |
| お届け先 | recipient_ 同上（name1・address1は必須） |
| 金額 | subtotal, total, use_point, use_coupon, store_coupon, mall_coupon（楽天・Yahoo!のみ）, delivery_fee, sundry_fee, discount, cod_total |
| 税 | tax_processing_method, tax_rounding_method, document_tax_rate, tax_total（数値を入れると自動計算停止） |
| 配送 | payment_method（必須）, delivery_method（必須）, delivery_package_quantity, express_type, delivery_temperature_control, scheduled_shipping_date, delivery_preferred_date, delivery_preferred_time_zone, drop_off_location, is_isolated_area, delivery_tracking_number |
| 特記事項 | buyer_comment, merchant_comment, statement_notes（納品書）, picking_notes（出荷指示書）, way_bill_notes（送り状）, gift, wrapping, noshi |
| 自由項目 | attr1〜attr10（API）※ヘルプでは「フリー項目1〜20」→ 差異あり |
| 定期 | subscription_id, subscription_delivery_number, subscription_next_delivery_date |
| 日時 | document_date, payment_due_date, posting_date, ordered_at, finished_at, created_at, updated_at |
| その他 | total_quantity, purchasing_times, tags[], inventory_segment_name, platform_attributes（global_e_ge_order_id のみ）, store, warehouse |
| 関連 | lines[], outbound_deliveries[], confirmations[] |

### SalesOrderLine（受注明細）— seen
id, code, status, article_code（店舗商品コード・必須）, article_name（必須）, article_option, price, quantity, is_parent / is_child / parent_id（セット親子）, cached_allocated_quantity, is_partial_cancel, tax_indicator, tax_rate（既定10）, tax_total, subtotal, inventory_segment_name, deadline（出荷期限日）, lot_number, article{…}, origin{id, code}

- 明細ごとに tax_rate を持つため、データ上は8%/10%混在が可能に見える。一方で口コミは「1受注で8%と10%を分けられない」（https://boxil.jp/service/12205/reviews/ ）。帳票・計算側の制約か、口コミが古いかは unknown。

### Confirmation（確認待ち）— seen
id, message, confirmed, required, created_at, updated_at。APIで「確認待ちにする」「解除する」が可能。

## OutboundDelivery（出荷伝票）— seen
出典：https://app2.logiless.com/developer/documents/interface/outbound_delivery
- 識別・状態：id, code, document_status, allocation_status, delivery_status
- 荷送人：shipper_name1/2, kana, country, post_code, prefecture, address1〜3, phone（荷送人は店舗設定・マクロで変更可）
- お届け先：recipient_*
- 配送：cod_total, delivery_method, delivery_package_quantity, delivery_temperature_control, scheduled_shipping_date, **release_date**, delivery_preferred_date/time_zone, drop_off_location, delivery_tracking_numbers[]（複数個口）
- 集計：total_quantity, total_weight, total_size_coefficient
- フラグ：waiting_for_confirmation, is_combined, combined_shipping, combined_payment_receipts, gift
- 子：lines[], inter_warehouse_transfer_lines[]（uses_blocked_stock あり）, shipped_actual_stocks[]（article_code, deadline, lot_number, quantity）
- 参照：warehouse, store, sales_order{id, code, parent_code}, inter_warehouse_transfer
- 書き込みAPIはない（一覧取得のみ）。出荷側の更新は倉庫画面でのみ行う設計と読める（inferred）。

## Article（商品マスタ）— seen
出典：https://app2.logiless.com/developer/documents/interface/article
id, code, identification_code, object_code（ロジレスコード）, model_number, name, name_kana, article_type（Single／Assortment＝セット／Crate＝集合包装）, price, list_price, cost, tax_indicator, tax_rate, color, color_code, size, size_code, temperature_control, width, height, depth, weight, size_coefficient, default_delivery_method, delivery_category, attr1〜20, comment, unit, release_date, contents_description, label_text, limiting_sales, reorder_point, tags[], supplier, components[{component, quantity}]
- APIで登録できる区分は Single と Assortment のみ。集合包装は画面のみ（seen）。
- 色・サイズはSKU単位の属性で、親商品（SKUグループ）の概念は見当たらない（inferred）。

## ArticleMap（商品対応表）— seen
出典：https://app2.logiless.com/developer/documents/interface/article_map
id, mapped_code, mapped_choice1〜3（楽天の項目選択肢などを想定：inferred）, attr1, article_option, cached_stock_quantity, cached_orderable_quantity, standby_stock_quantity（予備）, stock_allocation_rate, max_stock_quantity, min_stock_quantity, available_stock_quantity, is_inventory_synced, is_automatic_inventory_sync_enables, article{…}, store{id, name}

## Store（店舗）— seen
id, name, code, sync_error_types[], last_synced_at。連携先種別・認証情報はAPIに出ない（unknown）。
店舗は「モール／カートの1アカウント」と推測（inferred）。店舗ごとに：荷送人、受注コード書式、支払方法設定、メール、マクロ、オファー、デフォルト倉庫、在庫元倉庫（seen：https://support.logiless.com/merchant/settings/ ）。

## 在庫 — seen
出典：https://app2.logiless.com/developer/documents/interface/logical_inventory_summary
- LogicalInventorySummary：layer（Article／Warehouse／InventorySegment）, ordered, in_transit, transferring, logical_reserved, received, available, blocked, allocated, stock_out, free, shipped, issued, is_reorder_level, reached_reorder_level_at, article, warehouse, inventory_segment_name
- 数量の関係（inferred）：free ≒ available − allocated（物理在庫のうち未引当）。stock_out は引当待ちの不足数。blocked は引当不可ロケーション分。
- ActualInventorySummary（保管状況）：ロケーション×ロット×期限ごとの物理在庫（API名のみ seen、項目は unknown）
- TransactionLog：transaction_type 14種＝Transfer(入荷予定), TransferReversal, Receipt(入荷), ReceiptReversal, PutAway(入庫), Allocation(引当), Moving(移動), Issue(出庫), PhysicalAllocation(物理引当), Shipment(出荷), ShipmentReversal, ReturnDelivery(返品入荷), Conversion(変換), PhysicalInventory(実地棚卸)（seen：https://app2.logiless.com/developer/documents/type/transaction_type ）
- **在庫の状態機械（inferred）**：入荷予定(in_transit) →入荷(received＝入庫待ち) →入庫(available＝保管中) →引当(allocated) →物理引当(ピッキング中) →出荷(shipped)。返品入荷は引当不可(blocked)へ。

## InboundDelivery（入荷予定）— seen
id, code, object_code, inbound_delivery_category, status（WaitingForReceipt 等）, is_printed, supplier_*（name必須）, recipient_*, subtotal, tax_*, total, delivery_preferred_date, scheduled_delivery_date, delivery_career_name, delivery_tracking_numbers[], purchase_order_notes, receiving_notes, remarks_on_received, attr1〜3, warehouse（必須）, lines[{article_code, supplier_article_code, article_name, price, quantity, received_quantity, deadline, lot_number, scheduled_delivery_date, inventory_segment_name, status, is_partial_cancel}]

## SalesReturn（売上返品）— seen
id, quantity, remarks, is_approved, resolution_type（Refund／Exchange）, approved_at, lines[{…, sales_order{…}}]

## 列挙型（seen）
| 型 | 値 |
|---|---|
| document_status | Processing（処理中）, WaitingForPayment, WaitingForAllocation, WaitingForShipment, Shipped, Cancel |
| delivery_status | WaitingForShipment, Working（出荷作業中）, PartlyShipped, Shipped, Pending（保留）, Cancel |
| allocation_status | WaitingForAllocation, Allocated |
| article_type | Single, Assortment, Crate |
| payment_method | 34種（credit_card_payment, cod, bank_transfer, cvs_payment, post_payment, np_atobarai, amazon_pay, rakuten_pay, paypay_*, paidy, sales_on_credit（掛売）ほか） |
| delivery_method | ページ記載110種（ヤマト・佐川・日本郵便・西濃・エコ配・国際便・楽天EXPRESS・店頭受取・倉庫受取・メーカー直送 ほか） |
| その他（値未取得） | incoming_payment_status, authorization_status（Authorized／AuthorizationFailure は例で確認）, document_line_status, express_type, temperature_control（Normal 他）, tax_indicator（Included 他）, tax_processing_method, tax_rounding_method, inbound_delivery_status, inbound_delivery_category, inventory_summary_layer, drop_off_location, store_sync_error_type |

出典：https://app2.logiless.com/developer/documents/type/document_status ほか各typeページ

## 第三者による裏付け
CData のLOGILESSドライバは SalesOrders（43列）, SalesOrderLines, OutboundDeliveries, OutboundDeliveryLines, InboundDeliveries, InboundDeliveryLines, Articles, ArticleMaps, Suppliers, Stores, Warehouses, Locations, LogicalInventorySummaries, ActualInventorySummaries, DailyInventorySummaries, TransactionLogs をビューとして持つ。公式APIの構成と一致（seen：https://cdn.cdata.com/help/FAJ/api/logiless/pg_logilessviews-salesorders.htm ）。

## 設計上の要点（再構築向け、inferred）
1. 受注（商取引）と出荷（物流作業）を別エンティティにし、1受注→N出荷（分割）、N受注→1出荷（同梱）の両方を表現。
2. 引当を「論理（商品×倉庫の数量）」と「物理（ロケーション×ロット×期限）」の2段に分け、後者を作業開始時に遅らせる。
3. ステータスを1本にせず、伝票・引当・配送・入金・承認の5軸で持つ。
4. 確認待ちは状態ではなく「理由レコードの集合」。全理由が解消されたら先へ進む。
5. 在庫変動はすべて TransactionLog に区分付きで残し、在庫集計はその投影。
