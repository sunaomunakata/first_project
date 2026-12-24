# LOGILESS — 連携先とAPI

取得日：2026-12-24。主出典：https://www.logiless.com/platforms/ （S07）。○＝対応、−＝非対応、CSV＝CSV取込可。モール・カート連携は追加費用なし（https://www.logiless.com/price/ ）。

## モール（16）— seen
| 連携先 | 自動受注取込 | 在庫連携 | CSV | 備考 |
|---|---|---|---|---|
| Amazon | ○ | ○ | ○ | 同梱するとAmazon出荷通知APIでエラー（https://support.logiless.com/merchant/order-management/outbound-deliveries/combined-shippings/ ） |
| 楽天市場 | ○ | ○ | ○ | 商品のワンクリック取込。ソーシャルギフト受注の取扱変更（2026-12） |
| Yahoo!ショッピング | ○ | ○ | ○ | |
| LINEギフト | ○ | ○ | ○ | |
| TikTok Shop | ○ | ○ | − | |
| au PAY マーケット | ○ | ○ | ○ | |
| Qoo10 | ○ | ○ | ○ | CSV受注取込に制限 |
| Temu | ○ | ○ | ○ | |
| メルカリShops | ○ | ○ | ○ | CSV受注取込に制限 |
| カウシェ | ○ | ○ | ○ | 先方（カウシェ社）開発の連携 |
| ZOZOTOWN | ○ | ○ | − | 利用前に要確認 |
| SHOPLIST | ○ | ○ | − | |
| ベルーナ | ○ | ○ | − | 利用前に要確認 |
| LOCONDO | ○ | ○ | ○ | 利用前に要確認 |
| NETSEA | ○ | ○ | ○ | |
| MAGASEEK | ○ | ○ | ○ | 利用前に要確認 |

出荷実績（追跡番号）の自動送信は「国内主要モール」で対応とのみ記載。サービス別の○×は非公開（https://www.logiless.com/features/order-management/ ）。

## カート（18）— seen
| 連携先 | 自動受注取込 | 在庫連携 | CSV | 備考 |
|---|---|---|---|---|
| Shopify | ○ | ○ | ○ | 商品ワンクリック取込。Shopify Partner of the Year受賞 |
| BASE | ○ | ○ | ○ | |
| STORES ネットショップ | ○ | ○ | ○ | |
| makeshop | ○ | ○ | ○ | |
| カラーミーショップ | ○ | ○ | ○ | |
| Bカート | ○ | ○ | ○ | BtoB |
| ecforce | ○ | ○ | ○ | 定期通販 |
| shopserve | ○ | ○ | ○ | |
| futureshop | ○ | ○ | ○ | 自動連携は申請制 |
| ebisumart | ○ | ○ | ○ | |
| おちゃのこネット | − | − | ○ | CSVのみ |
| CraftCart | ○ | ○ | ○ | |
| スマレジEC B2B（旧楽楽B2B） | ○ | ○ | ○ | |
| スマレジECリピート（旧楽楽リピート） | ○ | ○ | ○ | |
| リピスト | ○ | − | ○ | |
| リピストXROSS | ○ | − | ○ | |
| EC-CUBE | ○ | ○ | ○ | 自動連携に環境条件 |
| サブスクストア | ○ | − | ○ | |

## 送り状発行・配送業者 — seen
Ship&co、ヤマト運輸、日本郵便、西濃運輸、佐川急便、エコ配（https://www.logiless.com/platforms/ ）。
- 連携方式：送り状発行ソフトへのデータ出力→送り状番号アップロード（seen：https://support.logiless.com/operator/shipment/ ）。LOGILESS PlusではAPI連携業者のワンクリック送り状発行（seen：https://www.logiless.com/operator/features/logiless-plus/ ）。
- 配送方法マスタは110種（国際便 DHL／FedEx／UPS／EMS 等、地域路線便、楽天EXPRESS、コンビニ受取 含む）（seen：https://app2.logiless.com/developer/documents/type/delivery_method ）。
- 各業者とどの方式（B2クラウド／e飛伝 等のCSV／API）でつなぐかの詳細は unknown。

## 決済 — seen
| 連携先 | 種別 | 内容 |
|---|---|---|
| NP後払い | 後払い | 与信・請求書同梱（同梱時は請求書1枚になる注意） |
| 後払い.com | 後払い | |
| スコア＠払い | 後払い | |
| Global-e | 越境EC | 受注にGlobal-e注文IDを保持 |
出典：https://www.logiless.com/platforms/ , https://app2.logiless.com/developer/documents/interface/sales_order 。カード決済代行（GMO-PG等）との直接連携は記載なし（unknown。モール・カート経由で入金・承認状態を同期する設計と推測：inferred）。

## POS・CS・その他 — seen
| 連携先 | 種別 |
|---|---|
| スマレジ | POS（有料オプション。https://www.logiless.com/price/ ） |
| Re:lation | 問い合わせ管理 |
| Mail Dealer | 問い合わせ管理 |
| BOSS | 記載は名前のみ（業務内容は unknown） |
| AnyGift | ソーシャルギフト |

## 会計・ERP
直接連携の記載なし（unknown）。会計向けに物理在庫・商品属性のエクスポートを用意（seen：https://support.logiless.com/merchant/function-list/ ）。

## WMS
自社WMS（オペレーター画面）を内蔵。他社WMSとの連携は記載なし（unknown）。倉庫事業者は無料でLOGILESSを使い、EC事業者と倉庫が直接契約する（seen：https://www.logiless.com/operator/price/ ）。

## 公開API — seen
| 項目 | 内容 | 出典 |
|---|---|---|
| 公開状況 | ドキュメントはログイン不要で閲覧可。利用は契約＋事前審査（3〜5営業日） | https://app2.logiless.com/developer/ , https://www.logiless.com/features/api/ |
| 料金 | 無料 | https://www.logiless.com/features/api/ |
| 方式 | REST、JSON（日本語は \uNNNN エスケープ）、HTTPS（TLS1.2以上）、ベース https://app2.logiless.com/api/ | https://app2.logiless.com/developer/documents/specifications |
| 認証 | OAuth2（authorization_code、refresh_token）。アクセストークン1時間、リフレッシュ30日（更新ごとに新トークン）、認可コード10分。スコープなし。マーチャント・店舗でアクセス範囲を制限可 | https://app2.logiless.com/developer/documents/authentication |
| レート制限 | 動的、目安1秒1回。超過で429。X-RateLimit-Limit/Remaining/Reset | https://app2.logiless.com/developer/documents/specifications |
| ページング | limit（既定20、最大100〜500）＋page | 各interfaceページ |
| 書き込み可能 | 受注（登録・一括100件・編集・キャンセル・明細追加/キャンセル・確認待ち設定/解除）、入荷予定（登録・キャンセル）、商品マスタ（登録・一括・編集・削除） | https://app2.logiless.com/developer/documents/interface/sales_order ほか |
| 読み取りのみ | 出荷伝票、商品対応表、仕入先、顧客、在庫、保管状況、日次在庫、在庫操作ログ、発注点、店舗、倉庫、ロケーション、売上返品 | https://app2.logiless.com/developer/ |
| Webhook | 記載なし（updated_at_from でのポーリング前提と推測） | inferred |
| 変更履歴 | 公開・RSSあり。2026年は約15件の追加（顧客マスタAPI、タグ検索、在庫区分、アクセス範囲制限 等） | https://app2.logiless.com/developer/changelog |
| 開発支援 | LOGILESSは個別開発しない。開発パートナーを紹介 | https://www.logiless.com/features/api/ |
| 第三者 | CData がLOGILESSドライバ（SQLで参照）を提供 | https://cdn.cdata.com/help/FAJ/api/logiless/pg_logilessviews-salesorders.htm |
