# ネクストエンジン（Hamee → 現 NE株式会社）— 読んだ出典

取得日：2026-12-24。すべて公開ページ（ログイン不要）。
主な一次情報は2系統：①公開マニュアル（manual.next-engine.net、2,733ページ。AI向けに llms.txt / manual-index.json / 区分ごとの全文 txt が公開されている）、②開発者向けAPIリファレンス（developer.next-engine.com、43カテゴリ138エンドポイント。OpenAPI 3.1 と llms.txt あり）。

## A. 公式マニュアル（全体・索引）
- https://manual.next-engine.net/ — マニュアルのトップ。区分（はじめての設定／メイン機能／アプリ／Q&A／契約関連／アプリ開発／お知らせ／リリース情報／用語集）
- https://manual.next-engine.net/llms.txt — AI向け索引。初期設定6段階、区分ごとの全文ファイル一覧、メイン機能のカテゴリ木、対応モール・カート60前後の一覧
- https://manual.next-engine.net/manual-index.json — 全2,734ページのURL・タイトル・区分・更新日。kind別件数（メイン機能1,273、Q&A1,019、アプリ181、リリース156 など）、モール別ページ数
- https://manual.next-engine.net/llms-full.txt — 全文（13.3MB）。本調査の本文確認はこのファイルから該当ページを切り出して行った
- https://manual.next-engine.net/start/ — はじめての設定（運営状況整理→申請→店舗登録→在庫連携→受注処理→テスト）

## B. 公式マニュアル（画面・機能の概要ページ）
- https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/9220/ — トップ画面（受注状態件数、販売実績、商品・在庫状況、自動出荷率、店舗別、売れ筋ランキング、更新間隔）
- https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/9088/ — 画面上部メニュー（お気に入り、画面検索、機能一覧）
- https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/34770/ — 受注伝票管理画面（ステータス、検索、伝票起票、表示件数、検索結果）
- https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/11159/ — 受注伝票画面の各部名称（メニュー＝伝票操作/出力/検索/履歴/設定/計算、ボタン、メッセージ/アシスタント、伝票情報。受注状態コード0/1/2/20/30/40/50）
- https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/4529/ — 自動実行処理画面（起動/停止、履歴は[分析]→[各種情報]）
- https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/24174/ — 在庫振り分け設定（上限・割合・指定在庫数、シミュレーション、対応モール）
- https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/11900/ — 各種情報（受注速報、売上速報、月別店舗別売上など集計メニュー）
- https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/8069/ — その他設定（ゆうパケット厚み、為替レート、ゆうパック承認コード、配送番号なし発送方法、Yahooキャンセル理由など）
- https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/34889/ — 商品管理画面（商品検索、店舗別ページ検索、新規作成、一括編集、ページ作成、アップロード、ダウンロード）
- https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/24204/ — 商品管理の一括登録（CSV）
- https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/36033/ — 発注伝票管理（[発注・仕入]メニュー）
- https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/36036/ — 仕入伝票管理

## C. 公式マニュアル（受注処理）
- https://manual.next-engine.net/main/orders/ord_overview/12709/ — 受注処理の流れ（受注メール取込→仮伝票→受注データ取込で完成→自動振り分け→出荷）
- https://manual.next-engine.net/main/orders/ord_overview/12201/ — 受注ステータス9種の役割と必要操作、API/CSV/有効化の対応モール表
- https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_torikomi/4660/ — 自動実行処理（受注処理）：引当処理、受注取得API処理、NPコネクトAPI処理、商品情報自動作成
- https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_torikomi/8719/ — 受注伝票有効化（新規受付の仮伝票を進める）
- https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_status-shori/38471/ — [確認待ち]に止める条件の一覧（約30条件以上）
- https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_status-shori/10228/ — 受注確認内容の設定手順と処理タイミング
- https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_status-shori/5836/ — ブラック顧客の判定（メール→電話番号、夜間メンテで登録）
- https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_benri/10221/ — 規定値設定（取込時の項目変換ルール）
- https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_benri/55469/ — 確認待ち件数の自動通知メール（1日5回目安）
- https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_koushin/11161/ — 同梱（判定条件、金額合算ルール、明細100行注意、売上月の扱い）
- https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_koushin/11162/ — 分割（金額の残し方、分割不可条件、受注番号に -bk-n 付与）
- https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_koushin/67952/ — 顧客情報マスキング（出荷済/キャンセル対象、1,000件/回、復元不可）
- https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_kensaku/11495/ — オリジナルステータス（保存検索条件をステータスとして表示）
- https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_overview/36356/ — 受注伝票のスタイル（スタンダード／トラディショナル）
- https://manual.next-engine.net/main/orders/ord_kokyaku/52737/ — 顧客マスタの概要
- https://manual.next-engine.net/main/orders/ord_mail/mail_overview/14739/ — メールの種類（受注確認／印刷日待ち／印刷待ち以降／発送／フォロー／フリー）と約1時間ごとの処理
- https://manual.next-engine.net/main/orders/ord_system-renkei/17072/ ほか（17943, 17958, 17960）— 外部システム連携（NPコネクトPRO、後払い、メールディーラー、BIZTEL等）
- https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_torikomi/juchu__rakuten/64643/ — 楽天の受注取込開始設定（約15分間隔）
- https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_torikomi/juchu__rakuten/20632/ — 楽天：注文後30分は取込しない、当日出荷は約15分間隔
- https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_torikomi/juchu_amazon/64600/ — Amazon受注取込（約15分間隔）
- https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_torikomi/juchu_yahoo/12910/ — Yahoo：キャンセルを店舗に自動反映（約30分間隔のAPI処理）
- https://manual.next-engine.net/main/orders/orders_furoku/18474/ — 受注CSVファイルの出力と取込（モール一覧）

## D. 公式マニュアル（商品・在庫・発注・出荷）
- https://manual.next-engine.net/main/stock/stk_overview/4262/ — 在庫連携のしくみ（受注伝票→引当→フリー在庫を全店舗へ）
- https://manual.next-engine.net/main/product/prd_zaiko-touroku/4497/ — 在庫数・引当数・フリー在庫数・予約在庫系の定義、送信値＝フリー＋予約フリー
- https://manual.next-engine.net/main/stock/stk_settei-unyou/4451/ — 自動実行処理（在庫連携）：引当処理、在庫更新処理
- https://manual.next-engine.net/faq/stock/56758/ — 在庫連携は5分間隔で変動商品を対象
- https://manual.next-engine.net/main/product/prd_shohin-overview/12907/ — 商品区分 0通常/10予約/20受注発注 と在庫連携値・受注処理の違い
- https://manual.next-engine.net/main/product/prd_shohin-overview/12908/ — 予約商品（予約在庫、99999で無限売り）
- https://manual.next-engine.net/main/product/prd_shohin-overview/12909/ — 受注発注商品（名入れ等）
- https://manual.next-engine.net/main/product/prd_shohin-code/7621/ — 商品コードのルール（半角英数-_、30字、親番号＋子番号）
- https://manual.next-engine.net/main/product/prd_shohin-touroku/8642/ — 商品コード紐づけ（対応モール限定）
- https://manual.next-engine.net/main/product/prd_set-touroku/57311/ — セット商品（受注取込時に内訳へ変換、内訳在庫からセット可能数を連携）
- https://manual.next-engine.net/main/product/prd_zaiko-kyoten/50802/ — 拠点管理（拠点別在庫、引当拠点パターン、優先順位、都道府県条件）
- https://manual.next-engine.net/main/product/prd_hatchu-siire/35512/ — 発注〜仕入の流れ（未発行→発行済→注残あり/仕入完了）
- https://manual.next-engine.net/main/product/prd_tanaoroshi/29103/ — 棚卸（画面入力／ファイル作成、棚卸モード）
- https://manual.next-engine.net/main/shipment/shp_keppin/11770/ — 返品（良品／不良、事由）
- https://manual.next-engine.net/main/shipment/shp_keppin/11771/ — 欠品処理（引当を外し[引当待ち]へ）
- https://manual.next-engine.net/main/shipment/shp_settei-unyou/11178/ — バーコード検品出荷（NW-7、JAN、色で進捗）
- https://manual.next-engine.net/main/shipment/shp_settei-unyou/34830/ — 一括注文完了（Amazon/Yahooのみ）
- https://manual.next-engine.net/main/shipment/shp_settei-unyou/12771/ ・ 12774 ・ 12775 ・ 11175 — 納品書/出荷指示書ダウンロード、配送情報出力、配送番号反映、配送番号サポート
- https://manual.next-engine.net/main/shipment/shp_settei-unyou/12922/ — Amazon自動出荷通知（予約→約5分ごと）

## E. 公式マニュアル（共通・権限・契約）
- https://manual.next-engine.net/main/starter/str_tantousha-kengen/22770/ — 権限グループ（制限したい項目にチェック）
- https://manual.next-engine.net/main/starter/str_overview/kiso_kyoutsuu/68119/ — 二段階認証（メール）／多要素認証（認証アプリ）
- https://manual.next-engine.net/main/starter/str_overview/kiso_kyoutsuu/63845/ — ログイン通知メール
- https://manual.next-engine.net/main/starter/str_overview/kiso_app/51449/ — アプリとは（公式アプリ一覧：カスタムデータ作成、受注伝票一括更新 等）
- https://manual.next-engine.net/keiyaku/kt001/ — 契約手続き（1契約＝1事業者）
- https://manual.next-engine.net/keiyaku/kt002/ — 解約（3か月ごと自動更新、満了1か月前まで）
- https://manual.next-engine.net/pf/pf001/ — プラットフォーム画面のメンバー役割（管理者／一般／ゲスト、開発権限、アプリのみ利用）
- https://manual.next-engine.net/releasenote/20250722-2/ — リリース情報（楽天の取込タイミング変更：平常時約15分間隔）

## F. 開発者向けAPI
- https://developer.next-engine.com/api — APIリファレンス目次（43カテゴリ、138エンドポイント）
- https://developer.next-engine.com/llms.txt — AI向け索引。「APIの基本ルール」：webhookなし（ポーリング）、OR不可、区分コードは文字列、キャンセルは別項目、モール直接指定なし 等
- https://developer.next-engine.com/llms-a77e40e4.txt — 受注伝票カテゴリ13件（検索の出力項目148、同梱候補グループ判定条件など）
- https://developer.next-engine.com/llms-0a2b7bd8.txt — 受注明細（引当数、予約引当数、返品数、キャンセルフラグ等）
- https://developer.next-engine.com/llms-591c34db.txt — 商品マスタ（約140項目、選択肢10軸、項目1〜20、画像）
- https://developer.next-engine.com/llms-51634516.txt — 在庫マスタ（在庫数、引当数、不良、発注残、欠品、フリー、予約系）
- https://developer.next-engine.com/llms-900e0ddd.txt — 店舗マスタ（モールID、税区分、通貨単位 等。作成・更新・接続確認API）
- https://developer.next-engine.com/llms-daa47c5c.txt — 拠点在庫マスタ
- https://developer.next-engine.com/llms-d4c02000.txt — 拠点マスタ
- https://developer.next-engine.com/llms-e3e904d1.txt — セット商品マスタ
- https://developer.next-engine.com/llms-4ca8fa12.txt — 発注伝票
- https://developer.next-engine.com/llms-8929c738.txt — 在庫入出庫履歴
- https://developer.next-engine.com/llms-0e6a41ad.txt — 受注確認内容
- https://developer.next-engine.com/llms-b22ad37d.txt — 商品コード紐づけ
- https://developer.next-engine.com/llms-9ba90e95.txt — 区分情報31種（受注状態、キャンセル、支払、発送方法、入金、返品事由 等）
- https://developer.next-engine.com/guides/behavior/token/ — access_token 24時間／refresh_token 72時間、ローテーション、同時呼び出しの注意
- https://developer.next-engine.com/guides/param/update_receive_order/ — 受注伝票更新：XML、最終更新日による楽観ロック、状態別の更新制限、明細は削除不可でキャンセル
- https://developer.next-engine.com/api/api_v1_receiveorder_base/ — 受注伝票APIページ（同梱候補グループ取得等）

## G. 料金・アプリストア・企業情報
- https://next-engine.net/price/ — 公式料金（基本3,000円/月で200件まで、段階従量、年間保守15,000円、30日無料体験）
- https://next-engine.net/app/ — アプリストア（無料/有料、カテゴリタグ、ダッシュボード・TēPs等）
- 検索結果経由（本文未取得）：https://www2.jpx.co.jp/disc/441A0/140120260612569310.pdf — NE株式会社 2026年4月期 通期決算説明資料（総契約社数6,764社等。検索要約でのみ確認）

## H. 口コミ・比較
- https://boxil.jp/service/1223/ — BOXIL：評価4.00（5件）、機能一覧、最低契約3か月、導入企業例
- https://boxil.jp/service/1223/reviews/?rate=2 — BOXIL★2レビュー（UIが分かりにくい、API連携モールが少ない、件数課金）
- https://www.itreview.jp/products/nextengine/reviews — ITreview（取得時503。検索結果で「全40件」の表示を確認）
- https://www.itreview.jp/compares/nextengine_vs_tempostar — ITreview比較（検索要約：導入のしやすさ3.1・管理のしやすさ3.4でTEMPOSTARより低い）
- https://www.issoh.co.jp/column/details/20197/ — 料金解説記事（2023年6月から現行の1プラン体系、と記載。検索要約）
- https://saas.imitsu.jp/cate-inventory-control/service/1496/price — 旧料金体系の記載が残る比較サイト（検索要約）
