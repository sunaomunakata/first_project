# TEMPOSTAR — 推定データモデル

すべて画面名・CSV名・状態区分の説明からの推定（inferred）。「属性名seen」と書いたものは、その名前が公開ページに出ていることを示す。
重要な特徴：受注を「受注基本（受注詳細共通）」「受注配送情報」「受注商品情報」の3階層で持ち、進捗区分と状態区分タグをそれぞれの階層に持つ（seen S05）。1受注に複数の配送先（配送）を持てる（seen S53「配送先が複数ある受注」）。

## エンティティ一覧
| エンティティ | 主な属性 | 状態 | 根拠 |
|---|---|---|---|
| Account（店舗契約） | 店舗ID、プラン（スターター/スタンダード/カスタマイズ）、機能ON/OFF（商品・在庫・受注）、課金方式（従量/定額）、オプション契約、IP制限、マスク化日数 | inferred（プラン・ON/OFF・マスク化日数はseen） | S15, S53 |
| User（店舗担当者） | ユーザーID、氏名、有効/無効、権限情報（店舗共通設定・商品・在庫・受注・発注・仕入・顧客・ログ）、受注の新規/コピー/削除権限、二段階認証 | inferred（属性名seen） | S70, S104, S87 |
| Shop（連携ショップ） | ショップ種別（楽天/Yahoo!/Amazon…）、ショップ名、連携方式（API/FTP/CSV）、認証情報（APIキー、Shopifyはドメイン・クライアントID・シークレット）、在庫管理ロケーション、送信元メールアドレス、消費税計算方式、在庫連携ON/OFF、反映率 | inferred（Shopify項目はseen） | S57, S12, S74, S83 |
| Order（受注基本＝受注詳細共通） | システム受注番号、ショップ受注番号、ショップ、受注日時、キャンセル日時、受注進捗区分、受注タグ[]、状態区分タグ[]、注文者（氏名・カナ・郵便番号・住所・電話・メール）、顧客コード、支払方法、併用支払方法、請求金額合計（税率別）、ポイント/クーポン、作業用メモ、警告、同梱親子、更新日時、マスク済フラグ | inferred（属性名多数seen） | S05, S07, S53, S81, S52 |
| OrderShipment（受注配送情報） | 受注、配送No、送付先（氏名・住所・電話）、配送方法、配送業者、配送日・時間帯、配送料請求額（税率別）、倉庫、出荷日、出荷確定日、荷物番号、荷物番号報告区分、進捗区分 | inferred（属性名一部seen） | S05, S07, S52 |
| OrderItem（受注商品情報） | 受注配送、商品コード/SKU、商品名、項目選択肢、数量、税込単価、税率、引当区分（未引当/一部/引当済）、倉庫、ギフト/ラッピング | inferred（税込単価・税率・引当区分はseen） | S05, S52 |
| OrderStatus（受注進捗区分：固定列挙） | 確認待／入金待／引当待／出荷待／出荷中／出荷済／後払入金待／完了／キャンセル | seen | S05 |
| OrderTag（受注タグ） | 名称、色、出荷抑制フラグ、進捗停止箇所 | seen（属性） | S05 |
| OrderTagRule（受注タグ条件） | 条件式（受注項目・状態区分・商品・都道府県・警告文言など）、付与タグ、（オプション時）自動更新アクション（配送方法変更・送料変更・商品追加） | inferred | S04, S03, S81 |
| StateFlag（状態区分タグ：システム列挙） | 区分名（顧客管理/住所/配送日/与信/クレジット/前払入金/売上請求/引当/荷物番号報告/後払入金/リメール/注文確認メール/出荷完了メール/注文区分/キャンセル確認/決済完了待/個人情報マスク）×値 | seen（区分と値） | S05, S53, S82, S84 |
| PaymentMethod（支払方法設定） | 支払方法名、決済区分（前払・後払・代引・決済代行など）、ショップ別コード変換 | inferred | S05, S59 |
| Payment状態（受注に内包） | 与信状態、オーソリ状態、売上請求状態、入金日 | inferred | S05, S59 |
| Product（商品＝共通情報） | 商品コード、商品名、説明文、画像[]、価格、カテゴリ、項目選択肢、セットフラグ、予約設定、備考（テンプレ差込用） | inferred | S09, S39 |
| ProductShopOverride（ショップ別商品情報） | 商品、ショップ、各項目の「共通を使う/個別値」、ショップ別価格・カテゴリ・タブ固有項目（例：Yahoo!商品コード、ヤフオク併売フラグ） | inferred（概念seen） | S09, S52, S72 |
| SKU / Variation | 商品、SKUコード、バリエーション軸（楽天SKU）、SKUグループ | inferred | S09, S52 |
| SetComponent（セット構成） | セット商品、構成商品、数量 | inferred | S08 |
| Warehouse（倉庫） | 倉庫名、種別（自社/FBA/RSL/外部WMS）、連携方式 | inferred | S10 |
| Stock（在庫） | SKU、倉庫、実在庫、引当数、想定在庫（実在庫合計−発送前受注数） | inferred（想定在庫の定義はseen） | S31, S08 |
| StockLinkSetting（在庫連動設定） | SKU×ショップ、連動ON/OFF、反映率（想定在庫×率）、優先倉庫・引当順・使用可否 | inferred | S08, S10, S74 |
| StockHistory / StockReflectLog | 在庫変動履歴／反映日時・ショップ・結果 | inferred（ログ画面seen） | S08, S56 |
| ShopReflectJob（ショップ反映） | 対象商品、ショップ、予約日時、検証結果、送信結果、エラー一覧 | inferred | S52 |
| Customer（顧客） | 顧客コード、顧客名、カナ、電話、郵便番号、住所、FAX、メール（PC/携帯/楽天）、性別、生年月日、要注意顧客区分、購入回数（ショップ別） | inferred（属性名seen。多くは2026/12以降空欄化） | S53, S05 |
| MailTemplate | 名称、件名、本文（置換タグ）、種別（リメール/注文確認/出荷完了/手動）、送信条件、送信元 | inferred | S12, S81 |
| MailLog（送信メール） | 受注、依頼日時、件名、本文、宛先、成功/失敗 | inferred | S53, S52 |
| ScheduleJob（スケジュール） | 処理対象（受注/在庫/商品）、処理内容（例：CSV受注取込、◯◯受注取込(随時)/(前日)、在庫連動設定CSVインポート）、開始/終了、結果 | inferred（処理名seen） | S78, S52 |
| DownloadFile | 処理名、状態、ファイル、FTPS出力先 | inferred | S79 |
| PurchaseOrder / Arrival（発注・入荷） | 発注情報、入荷データ（CSV入出力） | inferred（入荷CSVのみseen） | S71 |
| ExportProfile（出力項目設定） | 対象（受注CSV/配送伝票/出荷指示）、列定義、配送業者 | inferred | S11, S52 |
| AutoProcessSetting | マスク化日数（1/7/30/90）ほか | inferred | S53 |

## 関係（推定）
```
Account 1─* User
Account 1─* Shop 1─* Order 1─* OrderShipment 1─* OrderItem *─1 SKU *─1 Product
Order *─* OrderTag ; Order/Shipment/Item ─* StateFlag
Order *─0..1 Customer ; Order 1─* MailLog
Product 1─* ProductShopOverride *─1 Shop ; Product 1─* SetComponent ; Product 1─* SKU
SKU 1─* Stock *─1 Warehouse ; SKU×Shop ─ StockLinkSetting
Product×Shop ─* ShopReflectJob ; すべてのバッチ → ScheduleJob
```

## 状態遷移（受注進捗区分）
```
確認待 ─(前払)→ 入金待 ─→ 引当待 → 出荷待 → 出荷中 → 出荷済 ─(先払)→ 完了
   └──(前払以外)──────────┘                         └─(後払)→ 後払入金待 → 完了
任意の段階 → キャンセル
受注タグで「停止箇所」を指定すると、その手前で止まる
```
（遷移の向きは S05 の定義からの推定。自動遷移の条件式は unknown）
