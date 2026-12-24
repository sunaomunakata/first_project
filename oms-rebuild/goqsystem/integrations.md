# GoQSystem — 連携先とAPI

取得日 2026-12-24。出典は sources.md。

## モール（20）— S15
| モール | 方式 | 受注 | 在庫 | 商品 | 状態 |
|---|---|---|---|---|---|
| 楽天市場 | API | ○ | ○ | ○ | seen |
| Yahoo!ショッピング | API | ○ | ○ | ○ | seen |
| au PAY マーケット | API | ○ | ○ | ○ | seen |
| Amazon | API | ○ | ○ | ○（データ出力のみ） | seen（S05） |
| Qoo10 / Qoo10グローバル | API | ○/○ | ○/— | ○/— | seen |
| SHOPLIST | API | ○ | — | — | seen |
| Yahoo!オークション | API | ○ | ○ | — | 在庫はinferred |
| LINEギフト | API | ○ | ○ | ○ | seen |
| メルカリShops | API | ○ | ○ | ○ | seen |
| dショッピング | API | ○ | ○ | — | 在庫はinferred |
| DMM通販 | API | ○ | ○ | 対応予定 | seen |
| TEMU | API | ○ | ○ | ○ | seen |
| TikTok Shop | API | ○ | ○ | ○ | seen |
| 楽天ラクマ | API | ○ | ○ | ○ | seen（1点ものアカウントのみ：S36） |
| Giftmall / カウシェ / ヤマダモール / NETSEA / ANAモール | CSV | ○ | — | — | seen |

## カート（17）— S15
| カート | 方式 | 受注 | 在庫 | 商品 | 状態 |
|---|---|---|---|---|---|
| makeshop / Shopify / Bカート / カラーミーショップ / BASE / ショップサーブ / futureshop / ecforce | API | ○ | ○ | ○ | seen（Shopifyは基本プランで商品管理含まず：S03） |
| STORES | API | ○ | ○ | 対応予定 | seen |
| EC-CUBE | 2系CSV／3・4系API | ○ | ○ | — | 在庫はinferred |
| CS-Cart | API | ○ | ○ | — | 在庫はinferred |
| EBiSUMART / スマレジ | API | ○ | — | — | seen |
| aishipR / サブスクストア / W2 | CSV | ○ | — | — | seen |
| e-shopsカートS | カスタムCSV | ○ | — | — | seen |
| その他未対応 | カスタムCSV店舗 | ○ | — | — | seen（S03） |

## 配送・送り状 — S02, S21
| 業者 | CSV連携ソフト | API発行 | 状態 |
|---|---|---|---|
| ヤマト運輸 | B2クラウド、B2web、（ヤマトシステム開発 Smart Cat） | ○（＋Web出荷コントロール） | seen |
| 佐川急便 | e飛伝3、e飛伝Pro、Biz Logi DEPO | ○（スマートAPI） | seen |
| 日本郵便 | ゆうパックプリントR、クリックポスト、Webゆうパック | ○（置き配指定対応） | seen |
| 西濃運輸／セイノースーパーエクスプレス | カンガルーマジックII／R-Smile | — | seen |
| 福山通運 | iSTAR-2 | — | seen |
| Amazon Easy Ship | — | ○ | seen |
| トナミ運輸 | トップページに記載 | unknown | seen（S01） |

## 倉庫（GoQロジ）— S10
FBAフルフィルメント、楽天スーパーロジスティクス、オープンロジ、ロジザードZERO、STOCKCREW、ミモザ、ハピロジ（seen）。方式はAPI。ロジオプション＋APIオプション＋倉庫ごとの申込が必要。

## 決済 — S02, S26
- 後払い：NP後払い、後払い.com、nissen@払い、クロネコ代金後払い、アトディーネ（seen、与信APIと推定＝inferred）。
- 楽天Pay注文確認、DMM決済依頼、Shopify入金ステータス取得（seen）。
- クレジット入金照合は楽天RMSのCSV取込（seen, S06）。

## メール・CS・電話
- メールディーラー、リレーション、Gmailとの送信履歴連動（seen, S02）。
- SMSサービス連携（seen, 事業者名unknown, S18）。
- GoQ CTI（自社製、固定電話をそのまま利用）（seen, S29）。
- 楽天RMS Service Squareライセンスキーで問い合わせ取得（seen, S24）。

## 会計・基幹・その他
- 会計ソフトとの直接連携：記載なし（unknown）。
- 外部システム連携オプション：基幹システム/WMSと、SFTPまたはAmazon S3で定時CSV入出力。1フォーマット月5,000円（seen, S28）。
- POS：ハンディのPOS機能で店頭販売を受注登録（seen, S08）。実店舗在庫CSV取込は非対応（seen, S16）。
- グループサービス：GoQStore（スキャナ販売）、ランキング等（seen, S01/S14）。

## API
| 種類 | 内容 | 状態 |
|---|---|---|
| モール向けAPI連携（アウトバウンド） | 受注取得、在庫反映、出荷実績書出し（1時間おき）、受注変更・キャンセル反映 | seen（S12） |
| 配送API | 各社送り状発行 | seen（S21） |
| 第三者向け公開API（GoQSystemのデータを外から読む/書く） | 開発者ドキュメント・アプリストアは見当たらない。外部連携はCSV（SFTP/S3）方式 | unknown（公開されていないと推定＝inferred） |
