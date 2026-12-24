# ネクストエンジン — 連携先とAPI

取得日 2026-12-24。状態：seen/inferred/unknown。

## 1. モール・カート（受注・在庫）
マニュアルの「モール・カート別ガイド」に約60の連携先が並ぶ（mall_counts：モール31・カート27。seen）。出典：https://manual.next-engine.net/llms.txt ・ https://manual.next-engine.net/manual-index.json

| 連携方式 | 連携先（例） | 状態 | 出典 |
|---|---|---|---|
| 受注API取込（メイン機能） | 楽天市場、Amazon、Yahoo!ショッピング、au PAY マーケット、おちゃのこネット、makeshop、ショップサーブ | seen | https://manual.next-engine.net/main/orders/ord_overview/12201/ |
| 受注API取込（アプリ連携） | eBay、ANA Mall、Kaago、TikTok Shop、dショッピング、BUYMA、メルカリShops、YAiCHi、楽天ラクマ、Shopify、STORES、BASE、Cafe24 | seen | https://manual.next-engine.net/main/orders/ord_overview/12201/ ・ https://manual.next-engine.net/app/cafe24pro/66576/ |
| 受注CSV取込 | futureshop、カラーミーショップ、SUPER DELIVERY、らくうるカート、Bカート、ヤマダモール、EBISUMART、たまごリピート、リピスト、マルチドメインカート、NETSEA ほか（API対応モールもCSV可） | seen | https://manual.next-engine.net/main/orders/ord_overview/12201/ ・ https://manual.next-engine.net/main/orders/orders_furoku/18474/ |
| 受注伝票有効化（メールのみ） | Qoo10、EC-CUBE、SHOPLIST、Zen Cart Pro-R、汎用形式 | seen | https://manual.next-engine.net/main/orders/ord_overview/12201/ |
| 受注メール取込 | 多くのモール・カート（店舗の受注確認メールを転送） | seen | https://manual.next-engine.net/main/orders/ord_overview/12709/ ・ https://manual.next-engine.net/main/stock/stock_furoku/12708/ |
| 在庫連携 | 約59のモール・カート別設定ページ（API/FTP/CSV。Yahoo!はFTP方式もあり） | seen | https://manual.next-engine.net/main/category/stock/stk_settei-unyou/ |
| 在庫振り分け対応 | 楽天、Yahoo!、Amazon、au PAY、futureshop、makeshop、ショップサーブ、カラーミー、EC-CUBE、おちゃのこ、汎用（Shopify・TikTok Shop除く）、メルカリShops | seen | https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/24174/ |
| 商品コード紐づけ対応 | 楽天、Yahoo!、Amazon、au PAY、汎用、makeshop、ショップサーブ、futureshop、カラーミー、EC-CUBE、らくうるカート | seen | https://manual.next-engine.net/main/product/prd_shohin-touroku/8642/ |
| ページ作成（出品） | 楽天、Yahoo!、Amazon、au PAY、makeshop、futureshop | seen | https://manual.next-engine.net/main/page/pg_overview/57426/ |
| 出荷実績反映 | 楽天（発送完了報告API自動）、Amazon（出荷通知API）、Yahoo!（ステータス更新自動）、au PAY、makeshop（CSV）ほか | seen | https://manual.next-engine.net/main/shipment/shp_settei-unyou/20649/ ・ https://manual.next-engine.net/main/shipment/shp_settei-unyou/12922/ ・ https://manual.next-engine.net/main/orders/ord_overview/12201/ |
| 入金自動確認 | 楽天（楽天共通決済）、Yahoo!（API）等 | seen | https://manual.next-engine.net/main/orders/ord_overview/12201/ ・ https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_torikomi/juchu__rakuten/20977/ ・ https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_status-shori/13787/ |
| 海外 | Amazon(USA)、eBay、Shopee、Cafe24、SHOPLINE、Mirakl | seen | https://manual.next-engine.net/llms.txt |

- モール側の認可運用（seen）：Yahoo!はAPI公開鍵を1年ごと更新、連携の再認可が4週間ごと。楽天はAPI利用申請に1〜4営業日。出典：https://manual.next-engine.net/llms.txt（Yahoo!関連ページ 10681, 21128）・https://manual.next-engine.net/start/

## 2. 倉庫（WMS・物流代行）
| 連携先 | 内容 | 状態 | 出典 |
|---|---|---|---|
| 楽天スーパーロジ（RSL） | 商品登録、入荷予定、出荷依頼・実績、在庫増減反映、返品、ギフト。自動連携アプリあり（4:00〜23:00、約15分間隔） | seen | https://manual.next-engine.net/main/orders/ord_system-renkei/logi/16215/ ・ https://manual.next-engine.net/app/rsl-auto/53320/ |
| ロジザード | 商品・仕入先・入荷予定・出荷依頼と実績取込 | seen | https://manual.next-engine.net/main/shipment/shp_system-renkei/logi/18205/ |
| LogiMoPro | 同上 | seen | https://manual.next-engine.net/main/shipment/shp_system-renkei/logi/17482/ |
| Yahoo!ロジスティクス | アカウント・店舗・商品登録 | seen | https://manual.next-engine.net/main/shipment/shp_system-renkei/logi/17487/ |
| ロジスティックサポート、スクロール360 | 商品・出荷指示連携 | seen | https://manual.next-engine.net/main/shipment/shp_system-renkei/logi/17490/ |
| STOCKCREW 等 | お知らせで特集ページ | seen | https://manual.next-engine.net/news-main/65544/ |
| Amazon FBA・Easy Ship | アプリ（FBA管理、Easy Ship連携：15分ごと） | seen | https://manual.next-engine.net/app/easyship/67667/ |
| その他WMS | アプリ経由でロジクラ等（BOXIL掲載） | seen（掲載）／ 方式は unknown | https://boxil.jp/service/1223/ |

## 3. 配送・送り状
| 連携先 | 方式 | 状態 | 出典 |
|---|---|---|---|
| ヤマト B2クラウド（楽天ヤマトEAZY含む） | 配送情報CSV出力→出荷済データ取込。B2クラウド連携アプリもあり | seen | https://manual.next-engine.net/main/shipment/shp_system-renkei/okurijyo/16720/ |
| 日本郵便 ゆうパックプリントR | 同上（ゆうパック/ゆうパケット/定形外/置き配） | seen | https://manual.next-engine.net/main/shipment/shp_system-renkei/okurijyo/17470/ |
| ゆうパック連携 | 承認コードで送り状PDFを直接作成 | seen | https://manual.next-engine.net/main/shipment/shp_system-renkei/okurijyo/18396/ |
| 佐川 e飛伝3 | 出荷依頼データ・出荷済データ | seen | https://manual.next-engine.net/main/shipment/shp_system-renkei/okurijyo/47923/ |
| クリックポスト | 配送情報取込・一括決済 | seen | https://manual.next-engine.net/main/shipment/shp_system-renkei/okurijyo/61827/ |
| EMS（オンラインシッピングツール）、R-Waybill、海外発送 | 配送情報出力 | seen | https://manual.next-engine.net/main/shipment/shp_system-renkei/okurijyo/39619/ |
| 配送状況確認 | 伝票から配送会社の追跡画面を開く | seen | https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_benri/37729/ |

## 4. 決済・後払い
| 連携先 | 状態 | 出典 |
|---|---|---|
| NPコネクトPRO / NP後払い / NP後払いwiz | seen | https://manual.next-engine.net/main/orders/ord_system-renkei/17072/ ・ https://manual.next-engine.net/main/orders/ord_system-renkei/17943/ |
| 後払い.com、スコア@払い、クロネコ代金後払い、アトディーネ（アプリ、約10〜20分間隔） | seen | https://manual.next-engine.net/faq/app/613/ |
| 電算システム、PAYGENT、GMOペイメント、ゼウス、ベリトランス、NICOS、ウェルネット、S!まとめて支払 | seen | https://manual.next-engine.net/main/category/orders/ord_system-renkei/ |

## 5. 会計・POS・CS
| 連携先 | 状態 | 出典 |
|---|---|---|
| freee（専用会計ソフト連携アプリ） | seen | https://manual.next-engine.net/manual-index.json（アプリ区分） |
| スマレジ（POS） | seen（BOXIL掲載）／方式 unknown | https://boxil.jp/service/1223/ |
| メールディーラー（相互に開く） | seen | https://manual.next-engine.net/main/orders/ord_system-renkei/17958/ |
| BIZTEL（CTI） | seen | https://manual.next-engine.net/main/orders/ord_system-renkei/17960/ |
| BtoB：WEB受発注システム BtoBオーダー（アプリ） | seen | https://manual.next-engine.net/manual-index.json |

## 6. 公開API（developer.next-engine.com）
- 規模：43カテゴリ・138エンドポイント（seen）。https://developer.next-engine.com/api
- 方式：ホスト https://api.next-engine.org 、全てPOST、フォームパラメータ（seen, RO）。更新系は data にXML（seen）。https://developer.next-engine.com/guides/param/update_receive_order/
- 認証：NEログイン→uid/state→access_token。access_token 24時間、refresh_token 72時間。どのAPI呼び出しでも期限切れ時に自動ローテーション（seen）。https://developer.next-engine.com/guides/behavior/token/
- 検索：fields 必須、条件は `項目-演算子=値`、すべてAND、ORなし、否定はNULLを落とす（seen）。https://developer.next-engine.com/llms.txt
- 通知：webhook・イベントなし → ポーリング（seen）。同上
- 過負荷：wait_flag=1 で「メイン機能過負荷でもできるだけ実行」、それ以外は003002エラー（seen, RO）
- 主な書き込みAPI：受注伝票アップロード／更新／一括更新／一括同梱／分割／納品書印刷済み／配送情報出力済み／出荷確定（一括）、商品アップロード、在庫（拠点在庫）更新、店舗作成・更新、フリーメール送信キュー（seen：エンドポイント一覧）。https://developer.next-engine.com/llms.txt
- 同梱候補グループ取得API：条件＝同店舗・有効・受注状態が起票済/印刷待ち/印刷済・送り先名/住所/電話一致・マスク化されていない（seen）。https://developer.next-engine.com/api/api_v1_receiveorder_base/
- SDK：PHP等の公式SDK（seen：ガイド存在）。https://developer.next-engine.com/guides/sdk/
- 開発者ドキュメント自体が OpenAPI 3.1 / llms.txt で提供（seen）。
- レート制限の数値：unknown（トークンページに記載なし）。

## 7. アプリストア
- 公式アプリ（seen）：カスタムデータ作成、受注伝票一括更新、後払い.com自動連携 等。 https://manual.next-engine.net/main/starter/str_overview/kiso_app/51449/
- マニュアル掲載アプリ（seen）：RSL自動連携、Shopify用自動連携、TikTok Shop連携、BtoBオーダー、B2クラウド連携、Cafe24 PRO連携、freee連携、NE STUDIO、Amazon Easy Ship、Amazon FBA管理、ダッシュボード、Stock Keep、NE LINKS、汎用受注一括登録。 https://manual.next-engine.net/manual-index.json
- ストア掲載例（seen）：ダッシュボード（有料）、テレAI（無料）、TēPs（有料、30以上のサービスとノーコード連携）。https://next-engine.net/app/
- 総アプリ数：unknown（ストアに総数表示なし）。
