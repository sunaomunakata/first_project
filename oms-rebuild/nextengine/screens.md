# ネクストエンジン — 画面一覧

取得日 2026-12-24。画面は2層：①「プラットフォーム画面」（ログイン直後。契約・メンバー・アプリ・請求）、②「メイン機能」（main.next-engine.com。上部メニュー [受注][商品][発注・仕入][出荷][分析][設定]）。
画面IDは本調査で付けたもの。状態：seen/inferred/unknown。

## プラットフォーム
### NE-S01 プラットフォーム画面（ホーム）
- 主な項目：メイン機能への入口、アプリ一覧、[アプリを探す]、[請求と支払]、[設定]（ユーザー/メンバー/企業）
- 操作：アプリ利用開始・停止、メンバー追加、請求書PDF
- 状態：seen ／ 出典：https://manual.next-engine.net/pf/ ・ https://manual.next-engine.net/keiyaku/kt003/

### NE-S02 メンバー設定
- 項目：役割（管理者/一般/ゲスト）、メールアドレス（改行で複数招待）、開発権限、アプリのみ利用、ログイン通知の有効/無効
- 操作：招待メール送信、編集・削除
- 空/エラー：他IDで使用中のメールはゲスト招待のみ（seen）
- 状態：seen ／ 出典：https://manual.next-engine.net/pf/pf001/ ・ https://manual.next-engine.net/main/starter/str_overview/kiso_kyoutsuu/63845/

### NE-S03 ユーザー設定（多要素認証）
- 項目：多要素認証を設定（QRコード、手動入力キー、6桁コード）
- 状態：seen ／ 出典：https://manual.next-engine.net/main/starter/str_overview/kiso_kyoutsuu/68119/

### NE-S04 アプリストア／アプリ詳細
- 項目：キーワード・カテゴリ検索、無料/有料、月額でのフィルタ、詳細、利用規約同意、レビュー投稿
- 状態：seen ／ 出典：https://next-engine.net/app/ ・ https://manual.next-engine.net/main/starter/str_overview/kiso_app/51449/ ・ https://manual.next-engine.net/pf/pf0026/

## メイン機能：共通
### NE-S05 トップ画面
- 項目：受注状態（ステータス別件数→クリックで受注伝票管理）、販売実績（今日/昨日/今月/先月、受注日 or 出荷確定日基準）、商品・在庫状況（登録数/上限50万、在庫金額）、自動出荷率（毎日13時更新、2日前〜30日間）、店舗別受注、売れ筋ランキング、モール管理画面へのリンク
- 空状態：商品情報自動作成を起動中は「商品・在庫状況」非表示（seen）
- 状態：seen ／ 出典：https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/9220/

### NE-S06 画面上部メニュー（グローバルナビ）
- 項目：お気に入り（画面の登録・名前変更）、画面検索（キーワード）、機能一覧
- 権限で制限された機能は検索に出ない（seen）
- 状態：seen ／ 出典：https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/9088/

### NE-S07 設定ナビ
- 項目：初期設定ステップ（店舗登録→認証情報→商品登録→在庫連携→受注処理→テスト取込）
- 状態：seen（ステップ構成）／画面レイアウトは inferred ／ 出典：https://manual.next-engine.net/start/ ・ https://manual.next-engine.net/main/settei-guide/tenpo-start/66033/

## 受注
### NE-S08 受注伝票管理（一覧）
- 項目：受注ステータス9種の件数タブ、オリジナルステータス、受注伝票検索（詳細検索・検索履歴・保存）、伝票起票ボタン、表示件数、検索結果（色分け：ステータスや状態で行色が変わる）
- 操作：一括の確認済み更新、納品書出力、出荷確定（一括）、配送情報出力、選択伝票の明細一覧を開く
- 空状態：出荷済みタブは当日分のみ件数表示（前日以前は検索）
- 状態：seen ／ 出典：https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/34770/ ・ https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_kensaku/16290/ ・ https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_overview/12914/ ・ https://manual.next-engine.net/main/orders/ord_overview/12201/ ・ https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_status-shori/11176/

### NE-S09 受注伝票（詳細・編集）
- ブロック：①メニュー（伝票操作＝同梱/分割/複写/引当振替/売上返品/強制引当/明細入出力補助/購入者⇔送り先コピー/自動送信停止/画面ALLクリア/出荷確定戻し、出力＝納品書/受注CSV/配送情報/見積書/請求書/領収書、検索＝受注/商品/卸先/住所/郵便番号/配送状況/複数配送先、履歴＝操作/購入/メモ/外部メール、設定、計算＝金額算出/発送情報算出、個別メール送信）②ボタン（お気に入り、再読込み、伝票検索、新規作成・更新保存、前後伝票◀▶）③メッセージ＋アシスタント ④伝票情報（伝票番号、受注番号、店舗、受注状態、キャンセル、確認チェック、確認内容…）⑤購入者・送り先 ⑥支払・発送 ⑦金額 ⑧明細行
- エラー：確認内容に止まった理由を赤字表示。更新できない時のチェック項目ページあり。明細100行以上で更新不可の恐れ
- 状態：seen ／ 出典：https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/11159/ ・ https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_status-shori/10228/ ・ https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_koushin/11161/ ・ https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_koushin/12332/

### NE-S10 同梱処理ダイアログ
- 項目：同梱候補を検索／伝票番号直接入力、同梱対象チェック、再計算する/しない
- 状態：seen ／ 出典：https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_koushin/11161/

### NE-S11 分割処理ダイアログ
- 項目：分割先の受注数入力、[未引当分を分割先へ移動]
- エラー：受注状態0/1/50、複数配送先の伝票は不可
- 状態：seen ／ 出典：https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_koushin/11162/

### NE-S12 受注明細一覧
- 項目：商品ごとの受注数・欠品数
- 状態：seen ／ 出典：https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_kensaku/12915/

### NE-S13 受注伝票有効化
- 項目：店舗・条件で[新規受付]の仮伝票を検索し有効化
- 状態：seen（メニュー位置）／画面項目は inferred ／ 出典：https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_torikomi/8719/ ・ https://manual.next-engine.net/main/orders/ord_overview/12201/

### NE-S14 受注一括登録（受注CSVアップロード）
- 項目：店舗、取込パターン、ファイル選択。区分変換警告の表示
- 状態：seen（存在と警告）／項目は inferred ／ 出典：https://manual.next-engine.net/main/orders/orders_furoku/18474/ ・ https://manual.next-engine.net/faq/received-order/1002/

### NE-S15 顧客マスタ
- 項目：顧客検索（3条件）、新規作成、検索結果（更新・削除）、受注伝票作成
- 状態：seen ／ 出典：https://manual.next-engine.net/main/orders/ord_kokyaku/52737/

### NE-S16 一括注文完了
- 項目：店舗選択、受注日、検索、[出荷通知を行う]（Amazon/Yahoo!のみ）
- 状態：seen ／ 出典：https://manual.next-engine.net/main/shipment/shp_settei-unyou/34830/

### NE-S17 入金状況更新
- 項目：手入力更新、CSV一括、入金額修正
- 状態：seen ／ 出典：https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_status-shori/10230/ ・ https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_status-shori/10229/ ・ https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_status-shori/10231/

## 商品
### NE-S18 商品管理（検索・一覧）
- 項目：商品検索、検索履歴/保存、店舗別ページ検索、商品新規作成、セット商品新規作成、全チェック、編集（一括編集・カテゴリ編集）、ページ作成、削除、アップロード、ダウンロード、一覧編集
- 状態：seen ／ 出典：https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/34889/

### NE-S19 商品編集（詳細）
- タブ／項目：基本情報、バリエーション（選択肢番号）、在庫情報（在庫数・予約在庫数の入庫）、拠点、画像
- 状態：seen（バリエーションタブ・在庫情報）／タブ構成全体は inferred ／ 出典：https://manual.next-engine.net/main/product/prd_shohin-code/7621/ ・ https://manual.next-engine.net/main/product/prd_shohin-overview/12908/ ・ https://manual.next-engine.net/main/product/prd_shohin-touroku/9467/

### NE-S20 商品管理の一括登録（CSV）
- 項目：CSVファイル選択、登録種別。エラー時はエラー一覧と対応方法
- 状態：seen ／ 出典：https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/24204/ ・ https://manual.next-engine.net/main/product/prd_shohin-touroku/53632/

### NE-S21 棚卸（棚卸モード）
- 項目：棚卸リスト作成、カウント入力（タブレット可）、差異確認、進捗、確定、中断
- 状態：seen ／ 出典：https://manual.next-engine.net/main/product/prd_tanaoroshi/29103/

### NE-S22 ページ作成（店舗別ページ編集・アップロード結果）
- 項目：店舗別ページ一括編集、カテゴリ編集、アップロード、結果確認、エラーと対処
- 状態：seen ／ 出典：https://manual.next-engine.net/main/page/pg_overview/57426/ ・ https://manual.next-engine.net/main/page/pg_sakusei-koushin/23390/

## 発注・仕入
### NE-S23 発注伝票管理
- 項目：発注伝票検索、手入力作成、発注書ダウンロード、予定納期登録、修正・削除/キャンセル、発注残確認。ステータス 未発行/発行済/注残あり/仕入完了
- 状態：seen ／ 出典：https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/36033/ ・ https://manual.next-engine.net/main/product/prd_hatchu-siire/35512/

### NE-S24 発注計算
- 項目：条件（数量・金額・発注条件区分）で自動計算し発注伝票化
- 状態：seen ／ 出典：https://manual.next-engine.net/main/product/prd_hatchu-siire/24247/ ・ API: https://developer.next-engine.com/llms-4ca8fa12.txt

### NE-S25 仕入伝票管理
- 項目：仕入伝票の作成（発注伝票ごと/商品ごと）、検索、修正
- 状態：seen ／ 出典：https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/36036/ ・ https://manual.next-engine.net/main/product/prd_hatchu-siire/20290/

### NE-S26 仕入先マスタ
- 状態：seen ／ 出典：https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/22441/

## 出荷
### NE-S27 納品書・出荷指示書ダウンロード
- 項目：対象（印刷待ち／全ステータス）、配送情報を出力対象にする/しない、テンプレート
- 状態：seen ／ 出典：https://manual.next-engine.net/main/shipment/shp_settei-unyou/12771/ ・ https://manual.next-engine.net/main/shipment/shp_settei-unyou/12772/

### NE-S28 配送番号反映（出荷済データ取込）
- 項目：ファイル選択（送り状ソフトの出力ファイル）
- 状態：seen ／ 出典：https://manual.next-engine.net/main/shipment/shp_settei-unyou/12775/

### NE-S29 配送番号サポート（一括入力）
- 状態：seen ／ 出典：https://manual.next-engine.net/main/shipment/shp_settei-unyou/11175/

### NE-S30 バーコード検品出荷処理
- 項目：納品書バーコード入力、明細表示（商品画像）、JAN読取、数量入力。色：黄＝検品済明細、緑＝不足、青＝全完了
- エラー：受注状態40以外はエラー
- 状態：seen ／ 出典：https://manual.next-engine.net/main/shipment/shp_settei-unyou/11178/

### NE-S31 欠品処理
- 項目：伝票番号入力（バーコード可）、明細、欠品数、[欠品処理を実行]
- エラー：フリー在庫が欠品数以上なら不可
- 状態：seen ／ 出典：https://manual.next-engine.net/main/shipment/shp_keppin/11771/

## 分析
### NE-S32 各種情報
- 左メニュー：受注速報、売上速報、月別店舗別売上一覧、日別/月別受注件数、受注発注キャンセル商品一覧、ピッキングリスト、自動実行処理状態 等
- 状態：seen ／ 出典：https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/11900/ ・ https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/4529/ ・ https://manual.next-engine.net/main/shipment/shp_settei-unyou/11174/

## 設定
### NE-S33 自動実行処理
- 項目：処理名称（？で説明）、状態 起動/停止（初期はすべて停止、引当処理は起動）、[自動実行処理を変更]
- 状態：seen ／ 出典：https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/4529/ ・ https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_torikomi/4660/ ・ https://manual.next-engine.net/main/stock/stk_settei-unyou/4451/

### NE-S34 受注確認内容
- 項目：店舗選択、確認内容メッセージ／表示条件／設定値のチェック表、[確認内容を保存]
- エラー：設定値の末尾カンマ・スラッシュ不可
- 状態：seen ／ 出典：https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_status-shori/10228/ ・ https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_status-shori/38471/

### NE-S35 規定値設定
- 項目：店舗、処理内容プルダウン行の追加、保存
- 状態：seen ／ 出典：https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_benri/10221/

### NE-S36 在庫振り分け
- 項目：上限在庫数、割合在庫数、指定在庫数、シミュレーション、保存
- 状態：seen ／ 出典：https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/24174/

### NE-S37 権限グループ
- 項目：グループ名、制限項目チェック
- 状態：seen ／ 出典：https://manual.next-engine.net/main/starter/str_tantousha-kengen/22770/

### NE-S38 企業設定・店舗設定
- 項目：企業情報（税・端数）、通知先メール、確認待ち通知、店舗情報（モール、通貨、税）、店舗の使用停止/再開
- 状態：seen ／ 出典：https://manual.next-engine.net/main/starter/str_settei/4054/ ・ https://manual.next-engine.net/main/starter/str_settei/4055/ ・ https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_benri/55469/

### NE-S39 API設定（モール認証情報）
- 項目：店舗ごとのAPI認証、連携認可、自動出荷通知の予約履歴
- 状態：seen ／ 出典：https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/12707/ ・ https://manual.next-engine.net/main/shipment/shp_settei-unyou/12922/

### NE-S40 メール設定（自動送信・テンプレート）
- 項目：自動送信の種類、テンプレート、購入回数切替、送信時間帯、送信元・署名
- 状態：seen ／ 出典：https://manual.next-engine.net/main/orders/ord_mail/mail_settei/14836/ ・ https://manual.next-engine.net/main/orders/ord_mail/mail_settei/14769/

### NE-S41 その他設定
- 項目：ゆうパケット厚み、為替、ゆうパック承認コード、配送番号なし発送方法、Yahooキャンセル理由、コンビニ受取、EMS内容品
- 状態：seen ／ 出典：https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/8069/

### NE-S42 履歴（ダウンロード/アップロード）
- 状態：seen ／ 出典：https://manual.next-engine.net/main/starter/str_overview/kiso_kyoutsuu/8070/

件数：42画面。
