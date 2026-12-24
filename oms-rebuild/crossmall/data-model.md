# CROSS MALL 推定データモデル（data-model）

取得日：2026-12-24。DBは非公開のため、すべて画面項目・CSV項目・記事の記述からの推定。各エンティティに根拠の状態を付ける（項目名が記事に出ている＝seen、関係・型の推測＝inferred）。

## 全体像
```
Company(会社コード) 1─* Staff ─* PermissionGroup
Company 1─* Shop(店舗＝モール/カートの接続単位)
Company 1─* StandardProduct 1─* SKU(属性1×属性2)
StandardProduct 1─* ShopProduct(店舗ごと) 1─* ShopSKU
StandardProduct ─ SetComponent(親→構成品, 数量)
SKU 1─1 Stock(在庫数, 確保在庫, 無制限, 配分パターン)
Order(伝票) 1─* OrderLine ─0..1 SKU（諸口はnull）
Order ─ Phase, Shop, PaymentMethod, ShippingMethod, Carrier(配送便)
Order ─ Order (同梱 親子 / 分割 / 複数届け先 親子)
ProvisionalOrderLine(仮注文明細), OrderError(注文エラー)
Supplier 1─* PurchaseOrder 1─* PurchaseOrderLine ─ Receipt(仕入伝票)
StockHistory, PhaseHistory, MailHistory
```

## エンティティ

### Shop（店舗）— seen/inferred
- 店舗ID、店舗名、モール種別（楽天、Yahoo!、Amazon…約45種）、接続情報（APIキー、SFTP、認証期限）、受信方法（API/メール）
- 注文設定：注文取込時の商品特定（する/しない）、属性名確認、取引オプション設定（オプションラベル1〜10の取込元）
- 在庫送信方法、画像フォルダ、サービス状態（受信・送信の開始/停止）
- 根拠：https://support.crossmall.jp/ja/articles/cm42356909304089-6d49672d、https://support.crossmall.jp/ja/articles/cm50624275158809-24ae3c71、https://support.crossmall.jp/ja/articles/cm360048851573-3ed5ecb7
- 同一モールに複数店舗可（料金例で楽天2店舗）：seen（https://cross-mall.jp/cost/index.html）

### StandardProduct（標準商品）— seen
- 商品コード（PK、半角英数-、20桁、変更不可）、商品名（100バイト）、属性1グループ・属性2グループ（各20文字）
- メインカテゴリ（階層、40文字）、サブカテゴリ（非階層、複数）
- 単価：定価・売上・仕入・原価（8桁）、税区分（税別/税込/非課税）、軽減税率区分、送料区分
- 在庫管理区分（する/しない）、在庫反映初期値（発注時に反映）、在庫配分パターンID、仕入先コード
- 製品コード（30桁）、商品備考、棚番（15桁）、品目、メール便（対象/非対象）、メール便同梱可能数、商品Mark
- 店舗別在庫連携フラグ（Shop×StandardProduct）
- 根拠：https://support.crossmall.jp/ja/articles/cm360050864893-c1df085a

### SKU（項目選択肢別在庫）— seen/inferred
- 商品コード＋属性1コード/名＋属性2コード/名（最大2軸。楽天の3軸以上は記事あり、要確認）
- JANコード、確保在庫数量、在庫無制限フラグ、発注点、発注ロット（https://cross-mall.jp/function/stocking.html でSKU単位と記載）
- 根拠：https://support.crossmall.jp/ja/articles/cm6819846413849-e0801543、https://support.crossmall.jp/ja/articles/cm6821683114393-785080a9

### Stock（在庫）— seen/inferred
- 在庫数（SKU単位、マイナス可）、内未完了数量（派生値）、最終更新日、前回送信値（店舗別、inferred）
- 実棚数量＝在庫数＋内未完了数量（記事の考え方）
- 根拠：https://support.crossmall.jp/ja/articles/cm360060665354-57fd8844、https://support.crossmall.jp/ja/articles/cm13162662614809-b4d35fad

### StockAllocationPattern（在庫配分パターン）— seen
- コード（半角英数-）、名称、設定上限（〜9999）、配分率開始在庫数、端数処理（切捨て/切上げ/四捨五入と推測）、配分表（店舗×在庫数列、最大50列）
- 根拠：https://support.crossmall.jp/ja/articles/cm1500005001342-0b349ab5

### SetProduct / SetComponent（セット品）— seen
- 親商品コード、構成品コード、構成数量（〜9999）
- 根拠：https://support.crossmall.jp/ja/articles/cm4409601774105-06028364

### ShopProduct（店舗商品）— seen/inferred
- 店舗ID＋店舗商品コード（モールごとの紐づけキー。楽天＝商品管理番号、Yahoo!＝code/subcode、Amazon＝出品者SKU…）、標準商品コード（FK）
- モール固有項目（可変スキーマと推測：モールごとに別テーブルか、汎用KVか不明）、コントロールカラム（新規/更新/削除）、店舗カテゴリ、画像、最終出品日時、出品処理状態（処理中ロック）
- 根拠：https://support.crossmall.jp/ja/articles/cm360049513214-59dfb96b、https://support.crossmall.jp/ja/articles/cm15698227289497-cdfec681

### Order（注文伝票）— seen
- 管理番号（CROSS MALL内部の連番。同梱で親に統一）、注文番号（モール側。重複不可）、店舗ID、注文日時、端末種別
- 注文者：氏名、カナ、会社名、郵便番号、住所、電話、メール／届け先：同様
- 支払方法、配送方法、配送便、配送時間帯、配送希望日、発送日、配送番号、配送番号なし理由（Yahoo!）
- 金額：小計、消費税、送料、代引料、手数料1、手数料2、ポイント、クーポン、（注文金額・伝票金額は派生）
- 処理フェーズID（処理状況）、管理区分（通常/中止/保留）
- 付箋、一言メモ、コメント、備考、配送備考、注文備考、メール追加文、オプションラベル1〜10（のし等）
- マーク：在庫警告、住所警告、メール便（候補/警告）、リピーター判定区分
- メール分類ごとの送信済みフラグ
- 関連：同梱親子、分割元、複数届け先の親子
- 根拠：https://support.crossmall.jp/ja/articles/cm360061899653-47f05368、https://support.crossmall.jp/ja/articles/cm360051099493-2deb47b7、https://support.crossmall.jp/ja/articles/cm360044477974-e63e8280、https://support.crossmall.jp/ja/articles/cm45831876231065-1175b760

### OrderLine（注文明細）— seen/inferred
- 商品コード、属性1/2、店舗商品コード、商品名（モール上の名称）、数量、単価、税率、項目選択肢、諸口フラグ（SKUと紐づかない行）、セット品の構成品展開（構成品は単価0で出力される記事あり）
- 根拠：https://support.crossmall.jp/ja/articles/cm1500001369342-d53fd772、サポートサイト「注文詳細にセット品の構成品を出力すると…0になる」

### Phase（処理フェーズ）— seen
- 名称、並び順、処理済（以後発送しない）、メール分類初期値、発送日設定（必須/任意）、同梱検索対象、在庫確認対象、発注予定対象
- 根拠：https://support.crossmall.jp/ja/articles/cm360058130473-d28c6b42

### Master（名称マスタ）— seen
- 種別（支払方法、配送方法、商品サブカテゴリ…）、名称。支払方法変換表、配送便、配送時間帯コード、配送便変換（配送方法×支払方法×郵便番号×都道府県→配送便）
- 根拠：https://support.crossmall.jp/ja/articles/cm42056292790553-3334a08c、https://support.crossmall.jp/ja/articles/cm5858333195929-f67f7fca

### AutoRule（自動処理）— seen/inferred
- 名称、メモ、使用フラグ、条件（候補項目×演算子×値の行、AND/ORは不明）、処理（項目×値の行）、順序
- 根拠：https://support.crossmall.jp/ja/articles/cm49919742266777-050a1c20

### AutoOrderSync（自動注文連携）— seen
- 店舗、種類（ステータス取得/発送情報登録）、対象フェーズ、成功/一部/失敗時の移動先、ステータス条件、稼働状態、前回処理日時
- 根拠：https://support.crossmall.jp/ja/articles/cm4912489443097-bec19ab2、https://support.crossmall.jp/ja/articles/cm33391757253657-afd6b9ec

### MailTemplate / AutoMailRule — seen
- メール分類（6前後）、定型文（PC/モバイル本文）、関連注文メール設定（親子個別/まとめて）／分類×最大10件の条件
- 根拠：https://support.crossmall.jp/ja/articles/cm45831876231065-1175b760

### Customer系 — seen
- BlackList：種別（ブラック/要注意）、氏名、住所、メール、電話
- RepeaterRule：判定区分×一致項目の組合せ
- 根拠：https://support.crossmall.jp/ja/articles/cm360048125193-0cfc8e16

### 発注・仕入 — seen
- Supplier：仕入先コード（10）、名称1/2、略称、住所1/2
- PurchasePlan（発注予定）→ PurchaseOrder（発注伝票・明細：仕入先、SKU、数量、仕入単価、在庫反映フラグ）→ Receipt（仕入伝票：仕入数、差異）
- 根拠：https://support.crossmall.jp/ja/articles/cm4590177436057-ff5c899b、https://support.crossmall.jp/ja/articles/cm5218830413593-9a57f5a7

### 履歴 — seen
- StockHistory：日時、対象（CM/FBA）、更新者、メニュー、画面、処理、注文番号、親商品コード、増減（6か月保持）
- PhaseHistory（30日）、MailHistory（1週間）
- 根拠：https://support.crossmall.jp/ja/articles/cm360050144614-dae96a6e、https://support.crossmall.jp/ja/articles/cm4406026923801-3132ff73、https://support.crossmall.jp/ja/articles/cm21256332512665-5af88f88

### Staff / PermissionGroup — seen
- 担当者：氏名、メール（ログインID）、パスワード、権限グループ、2要素（電話番号、バックアップコード）、ユーザーメニュー
- 権限グループ：メニュー×（更新/参照/なし）
- 根拠：https://support.crossmall.jp/ja/articles/cm360051005954-bfe9aa59、https://support.crossmall.jp/ja/articles/cm40857506995481-5b9bf4de

## 再構築時の注意点（推定に基づく設計メモ）
- 在庫はSKU 1か所に集約し、店舗への送信値は派生値として毎回計算（F6）。「前回送信値」を店舗×SKUで持つ必要がある。
- 名称マスタとの完全一致を取込の関門にしているため、モールごとの名称変換テーブルが中核になる。
- 処理フェーズが在庫計算（処理済/在庫確認対象）・同梱・発注・メールの挙動まで決めるので、ステータスは単なるラベルではなく属性付きエンティティにする。
