# LOGILESS（ロジレス）— 読んだ出典一覧

取得日：2026-12-24。公開ページのみ（ログイン不要）。各ファイルでは下記ID（S01…）と URL を併記する。

## 公式サイト（www.logiless.com）
| ID | URL | 書いてあったこと |
|---|---|---|
| S01 | https://www.logiless.com/ | 製品概要。OMS＋WMS一体、受注を約10分ごとに倉庫へ連携、自動出荷率90%超（2026年11月末時点）、導入1,900社以上、年間5,000万件超の出荷 |
| S02 | https://www.logiless.com/features/order-management/ | 受注管理：自動取込・CSV・API・手入力、マクロ（60以上の処理・90以上の条件）、入金管理、納品書・領収書PDF、注文ごとのマイページ、自動メール |
| S03 | https://www.logiless.com/features/rpa-macro/ | RPA（マクロ）：2つのイベント×条件×処理。条件例・処理例 |
| S04 | https://www.logiless.com/features/inventory-management/ | 在庫管理（EC側）：商品区分3種、セット商品、ロット・賞味期限、複数倉庫、入荷予定、在庫区分（有料） |
| S05 | https://www.logiless.com/features/link-inventory/ | 在庫連携：モール反映10〜20分に1回、予備在庫数・在庫割当率、店舗ごとの在庫元倉庫、商品対応表 |
| S06 | https://www.logiless.com/features/api/ | API：利用料無料、事前審査3〜5営業日、個別開発はしない（開発パートナー紹介） |
| S07 | https://www.logiless.com/platforms/ | 連携先一覧：モール16・カート18（自動受注取込／在庫連携／CSV の○×）、送り状、決済、POS、その他 |
| S08 | https://www.logiless.com/price/ | EC事業者向け料金：ライト2万円／スタンダード2.5万円、従量の段階単価、初期費用0円、1か月無料 |
| S09 | https://www.logiless.com/operator/features/shipping/ | 倉庫側の出荷：トータルピッキング、出荷指示書、出荷グループ／プラン／モデル、検品、配送開始スケジュール、出荷ステータス4種 |
| S10 | https://www.logiless.com/operator/features/inventory/ | 倉庫側の在庫：ロケーション無制限、実地棚卸、ロット・期限、在庫操作ログ、在庫区分、ケース管理、庫内デバイス |
| S11 | https://www.logiless.com/operator/features/option/ | 倉庫作業効率化オプション：入荷検品、在庫検索、棚移動、棚卸、出荷検品、返品処理。デバイス要件 |
| S12 | https://www.logiless.com/operator/features/logiless-plus/ | LOGILESS Plus［WMS］：ピッキング後送り状、ワンクリック送り状、プットウォール、スマートピッキング、クラウド録画、生産性集計、請求データ |
| S13 | https://www.logiless.com/operator/price/ | 倉庫事業者向け料金：システム料0円、オプションは見積 |

## 開発者向けAPI（app2.logiless.com/developer、公開・ログイン不要）
| ID | URL | 書いてあったこと |
|---|---|---|
| S20 | https://app2.logiless.com/developer/ | API概要。OAuth2、インターフェース17種＋列挙型20種の目次 |
| S21 | https://app2.logiless.com/developer/documents/specifications | ベースURL、TLS1.2以上、JSON、レート制限（目安1秒1回、429、X-RateLimit-*） |
| S22 | https://app2.logiless.com/developer/documents/authentication | OAuth2（authorization_code／refresh_token）、アクセストークン1時間・リフレッシュ30日、スコープなし（マーチャント/店舗で制限） |
| S23 | https://app2.logiless.com/developer/documents/interface/sales_order | 受注伝票API：10エンドポイント、全項目、明細、確認待ちオブジェクト、絞り込み |
| S24 | https://app2.logiless.com/developer/documents/interface/outbound_delivery | 出荷伝票API：一覧のみ、荷送人・お届け先、同梱フラグ、出荷済み物理在庫 |
| S25 | https://app2.logiless.com/developer/documents/interface/article | 商品マスタAPI：CRUD、属性20、構成品 components |
| S26 | https://app2.logiless.com/developer/documents/interface/logical_inventory_summary | 在庫API：数量の内訳12種、在庫レイヤー（Article／Warehouse／InventorySegment）、発注点 |
| S27 | https://app2.logiless.com/developer/documents/interface/inbound_delivery | 入荷予定伝票API：登録・キャンセル、仕入先、明細（入荷数量・ロット・期限） |
| S28 | https://app2.logiless.com/developer/documents/interface/sales_return | 売上返品API：承認フラグ、解決種別（Refund／Exchange） |
| S29 | https://app2.logiless.com/developer/documents/interface/store | 店舗API：同期エラー種別、最終同期日時 |
| S30 | https://app2.logiless.com/developer/documents/interface/article_map | 商品対応表API：予備在庫・割当率・上限下限・自動在庫連携フラグ |
| S31 | https://app2.logiless.com/developer/changelog | 変更履歴（2025-11〜2026-11）：顧客マスタAPI追加、アクセススコープ制限、タグ検索 など |
| S32 | https://app2.logiless.com/developer/documents/type/document_status | 伝票ステータス6種 |
| S33 | https://app2.logiless.com/developer/documents/type/delivery_status | 配送ステータス6種 |
| S34 | https://app2.logiless.com/developer/documents/type/allocation_status | 引当ステータス2種 |
| S35 | https://app2.logiless.com/developer/documents/type/transaction_type | 在庫操作区分14種 |
| S36 | https://app2.logiless.com/developer/documents/type/payment_method | 支払方法34種 |
| S37 | https://app2.logiless.com/developer/documents/type/delivery_method | 配送方法（ページ記載110種。ヤマト・佐川・日本郵便・西濃・エコ配・国際便・その他） |
| S38 | https://app2.logiless.com/developer/documents/type/article_type | 商品区分3種（通常／セット／集合包装） |

## ヘルプセンター（support.logiless.com）
| ID | URL | 書いてあったこと |
|---|---|---|
| S40 | https://support.logiless.com/ | トップ。マーチャント（OMS）／オペレーター（WMS）／外部連携 の3本立て |
| S41 | https://support.logiless.com/merchant/ | マーチャント側の目次（基本設定・自動処理・受注処理・在庫管理・マスタ・共通操作） |
| S42 | https://support.logiless.com/merchant/function-list/ | 機能一覧27項目（5カテゴリ） |
| S43 | https://support.logiless.com/merchant/order-management/ | 受注処理の記事一覧（受注伝票30・出荷伝票12・その他7） |
| S44 | https://support.logiless.com/merchant/order-management/sales-orders/order-processing/ | 受注処理早見表：確認待ち→入金待ち→引当待ち、受注詳細画面の構成、「操作▽」メニュー |
| S45 | https://support.logiless.com/merchant/order-management/sales-orders/sales-order-confirmations/ | 確認待ち理由一覧画面（種類・メッセージで検索） |
| S46 | https://support.logiless.com/merchant/order-management/on_processed_event/ | 受注確定時イベントの発火条件 |
| S47 | https://support.logiless.com/merchant/settings/stores/sales-order-macros/ | 受注伝票のマクロ：イベント2種、条件例、処理28種、プレースホルダ、上から順に実行 |
| S48 | https://support.logiless.com/merchant/automatic-processing/ | 自動処理機能の一覧（15項目） |
| S49 | https://support.logiless.com/merchant/settings/ | 基本設定の記事一覧（店舗設定18・メール7 ほか） |
| S50 | https://support.logiless.com/merchant/settings/warehouses/multiple-warehouses/ | 複数倉庫：デフォルト倉庫、倉庫振替、予備倉庫、倉庫間自動引当、出荷分割 |
| S51 | https://support.logiless.com/merchant/settings/stores/offer/ | オファー：以上購入／購入ごと、承認（自動承認は取込10分以上後） |
| S52 | https://support.logiless.com/merchant/settings/warehouses/outbound-delivery-macros/ | 出荷伝票のマクロ：倉庫単位、条件・処理5種 |
| S53 | https://support.logiless.com/operator/ | オペレーター側の目次 |
| S54 | https://support.logiless.com/operator/shipment/ | 出荷作業の記事一覧（配送開始スケジュール、検品、送り状番号アップロード、欠品処理、出荷グループ、商品パターン、引当順序 など） |
| S55 | https://support.logiless.com/operator/shipment/allocation-order/ | 引当と物理引当の違い、引当順序、引当振替、引当不可ロケーション |
| S56 | https://support.logiless.com/merchant/order-management/outbound-deliveries/combined-shippings/ | 同梱（手動・一括）。Amazon出荷通知APIとNP後払いの注意 |
| S57 | https://support.logiless.com/faq/5064/ | モールとLOGILESSの在庫数がずれる理由 |
| S58 | https://support.logiless.com/faq/6920/ | 出荷済み伝票のキャンセル可否と代替手順 |

## 第三者（レビュー・記事）
| ID | URL | 書いてあったこと |
|---|---|---|
| S70 | https://boxil.jp/service/12205/reviews/ | BOXIL：14件、総合4.64。項目別・長所・具体的な不満 |
| S71 | https://boxil.jp/service/12205/reviews/?rate=3 | BOXIL 評価3の口コミ（マクロ・賞味期限は良い、悪い所も多々） |
| S72 | https://netshop.impress.co.jp/node/9403 | ネットショップ担当者フォーラム（タイアップ色あり）：自動出荷90%、約10分ごと連携 |
| S73 | https://netshop.impress.co.jp/node/9611 | 同：Shopify連携の紹介 |
| S74 | https://boxil.jp/mag/a9816/ | 角川流通倉庫の導入事例（2018年導入） |
| S75 | https://cdn.cdata.com/help/FAJ/api/logiless/pg_logilessviews-salesorders.htm | CData ドライバのLOGILESSスキーマ（SalesOrders 43列、ビュー16種）。公式APIの裏付けとして参照 |

## 取得できなかったもの
- ITreview（https://www.itreview.jp/products/logiless/reviews）：HTTP 503 で取得不可。
- 発注ミツモア（https://saas.imitsu.jp/cate-oms/service/2702）：本文が空で取得できず。
