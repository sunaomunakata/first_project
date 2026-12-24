# CROSS MALL 連携先（integrations）

取得日：2026-12-24。●＝対応、-＝非対応（公式「対応モール・カート一覧」の表記どおり）。

## モール（在庫／商品登録／受注）— seen（https://cross-mall.jp/site/index.html）
| 連携先 | 在庫 | 商品登録 | 受注 | 補足 |
|---|---|---|---|---|
| 楽天市場 | ● | ● | ● | 楽天ペイ通知連携、注文確認代行、自動発送情報登録、SFTP（期限90日） |
| Yahoo!ショッピング | ● | ● | ● | 自動注文ステータス取得・自動注文処理実績。公開鍵の認可 |
| Amazon.co.jp／Amazon Business | ● | ▲（カタログ既存のみ） | ● | 自動出荷通知、仮注文、FBA注文取込、Easy Ship判別 |
| au PAY マーケット | ● | ● | ● | 自動ステータス取得、受注CSV自動アップロード |
| Qoo10 | ● | - | ● | |
| メルカリShops | ● | ● | ● | 2023年受注・在庫、2024年商品連携追加 |
| TikTok Shop | ● | - | ● | 2026年3月対応。自動配送情報登録 |
| dショッピング、ANA Mall、JAL Mall、JRE MALL、LINEギフト、RoomClipショッピング、ヤマダモール、スーパーデリバリー、楽天ラクマ、Yahoo!オークション | ● | - | ● | |

## 越境・ファッション系 — seen（https://cross-mall.jp/site/index.html）
| 連携先 | 在庫 | 商品登録 | 受注 |
|---|---|---|---|
| eBay、Qoo10.com、ZenPlus | ● | - | ● |
| ZOZOTOWN | ●（取り寄せ商品のみ） | - | - |
| SHOPLIST、&mall | ● | ● | ● |
| MAGASEEK、d fashion、ロコンド、マルイウェブチャネル | ● | - | ● |
| SNKRDUNK | ● | - | 公式表の該当列が読み取れず unknown |

## カート — seen（https://cross-mall.jp/site/index.html）
| 連携先 | 在庫 | 商品登録 | 受注 |
|---|---|---|---|
| futureshop、ショップサーブ、makeshop、メルカート、アラジンEC、EC-ORANGE | ● | ● | ● |
| Shopify、BASE、ecforce、aiship、EBISUMART、SHOPLINE、Mirakl、Live Commerce | ● | - | ● |
| AnyGift、たまごリピート | - | - | ● |
| EC-CUBE | ●（個別調査） | ▲（3系は出品不可） | ● |
| Facebook/Instagram ショップ | ● | ● | -（決済は自社カート） |
| BtoB：Bカート（連携アプリ別費用）、Shopify（アイルのBtoBアプリが必要） | ● | - | ● |
| 自社サイト | 標準対応外は初期設定費別見積り | | |

サポートサイトの「店舗追加」には上記に加え Cafe24、ecbeing、Rakuten Fashion、サンプル百貨店、Qoo10グローバル が記事として存在（約45店舗種別、64記事）— seen（https://support.crossmall.jp/ja のカテゴリ「店舗追加」）

## 送り状発行ソフト（配送）— seen（https://cross-mall.jp/site/index.html、https://support.crossmall.jp/ja/articles/cm360040552534-b0d5332a）
- ヤマト運輸 B2クラウド（CSV。API連携は有料オプション）／EAZY（置き配）
- 佐川急便 e飛伝・e飛伝II・e飛伝III（Pro）
- 日本郵便 ゆうパックプリントR、ゆうパケットパフ
- 福山通運 iSTAR-2、西濃運輸 カンガルーマジックII、エコ配 エコプラス
- いずれも基本は「送り状CSV出力→各ソフトで発行→配送番号CSVを取込」の往復（E系フロー）

## 物流代行・WMS — seen（https://cross-mall.jp/site/index.html、https://cross-mall.jp/partner/logistics.html）
- 物流サービス：楽天スーパーロジスティクス（有料オプション、出荷・入荷・商品・在庫）、FBAマルチチャネル（有料オプション）、イー・ロジット、関通、GAOW、ロジプレミアム、スクロール360、はぴロジ、ロジモプロ、SmartShip
- WMS：ロジザードZERO、ロジクラ、クラウドトーマス、Air Logi、ゼータロジ、W3 mimosa
- ヤマトのフルフィルメント連携は2025年2月に終了（https://cross-mall.jp/ トップ新着情報）
- ロジクラ連携の中身（ロジクラ側ヘルプ）：入荷数をCROSS MALL在庫に加算、CROSS MALLの注文をロジクラの出荷予定に取込、出荷確定でCROSS MALLの注文処理完了・追跡番号反映・在庫減算。在庫調整・商品情報は連携しない — seen（https://docs.channel.io/logikura_help/ja/articles/%E5%9F%BA%E6%9C%ACCROSS-MALL%E9%80%A3%E6%90%BA%E3%81%AE%E4%BB%95%E7%B5%84%E3%81%BF-fd5a2285）

## 決済 — seen（https://cross-mall.jp/site/index.html、https://support.crossmall.jp/ja/articles/cm360061818053-ed360751）
- NP後払い（取引登録CSV・出荷報告CSV・与信結果取込、NP後払いwiz）
- SMBCファイナンスサービス 決済ステーション、スコア後払い、後払い.com
- モール決済は各モールのステータス取得で扱う（楽天ペイ、Yahoo!、au PAY）

## メール・CRM・帳票 — seen（https://cross-mall.jp/site/index.html）
- メールディーラー、Re:lation（メール共有）
- LTV-Lab（CRM）
- PRO自動納品書・領収書（Web領収書）

## 実店舗・基幹 — seen（https://cross-mall.jp/function/real.html）
- POS：API公開により各POSが対応（例 PowerPOSクラウド、2024年5月〜、https://ecnomikata.com/ecnews/43310）
- アラジンオフィス（同社の販売・在庫管理。卸・実店舗）— 別料金（https://cross-mall.jp/cost/index.html）
- 需要予測AI「Vestory」（2026年8月）、Recustomer（2022年）— seen（https://cross-mall.jp/ トップ新着情報）

## 会計
- 会計ソフトとの直接連携は公開情報に見当たらない — unknown

## API
- WEB APIあり。仕様書は契約者が管理画面【契約/オプション＞仕様書ダウンロード】から入手（「更新」権限が必要）。一般公開の開発者サイトは見当たらない — seen（https://support.crossmall.jp/ja/articles/cm6255690422553-94ceec6b）
- 認証は会社コード＋認証鍵、API用のIPアクセス制限あり（ロジクラ側ヘルプ）— seen
- 在庫変動履歴で「WEBAPIの場合は更新者が空欄」→ API経由の在庫更新が存在 — seen（https://support.crossmall.jp/ja/articles/cm360050144614-dae96a6e）
- エンドポイント・レート制限・Webhookの有無 — unknown
