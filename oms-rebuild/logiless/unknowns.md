# LOGILESS — 公開情報では分からない点

取得日：2026-12-24。各項目に「手がかり」と、確かめる方法（ログイン不要の範囲）を書く。

## 受注処理
| # | 不明点 | 手がかり | 確かめ方 |
|---|---|---|---|
| U01 | マクロの条件項目の全リスト（公式は90以上／60以上と表記揺れ）と処理の全リスト（ヘルプ28種 vs 公式60以上） | https://support.logiless.com/merchant/settings/stores/sales-order-macros/ , https://www.logiless.com/features/rpa-macro/ | 1か月無料テストで画面確認 |
| U02 | 確認待ち理由の全種類 | 例：「商品マスタがありません」「保留」「購入者コメント」 | ヘルプの各理由記事、テスト環境 |
| U03 | 自動同梱の有無と同梱条件（同一お届け先の判定キー） | 出荷伝票に combined_shipping フラグ。ヘルプは手動・一括検索のみ | テスト環境 |
| U04 | 伝票ステータス「処理中」が確認待ちと同じか | https://app2.logiless.com/developer/documents/type/document_status | API例・テスト環境 |
| U05 | 入金待ちの受注に出荷伝票・論理引当が既に存在するか（引当振替の説明からは存在すると読める） | https://support.logiless.com/operator/shipment/allocation-order/ | テスト環境 |
| U06 | 自動メールのイベント全種類（受付時・確定時・出荷時以外） | https://support.logiless.com/merchant/settings/ | メール配信の設定記事 |
| U07 | 1受注内の8%/10%混在の扱い（APIは明細税率あり、口コミは不可） | https://boxil.jp/service/12205/reviews/ | 消費税額の計算記事 https://support.logiless.com/merchant/order-management/calculate-tax/ |
| U08 | フリー項目の数（API attr1〜10、ヘルプ早見表は1〜20） | https://app2.logiless.com/developer/documents/interface/sales_order | テスト環境 |
| U09 | 楽天ソーシャルギフトの取扱変更の内容 | https://support.logiless.com/28894/ | お知らせ本文 |

## 在庫
| # | 不明点 | 手がかり |
|---|---|---|
| U10 | モールへ送る在庫数の計算式（予備・割当率・上限下限の適用順） | https://support.logiless.com/faq/5064/ |
| U11 | 予約販売（在庫ゼロでの受注受付）の可否。輸送中在庫機能の「受注可能数」との関係 | https://app2.logiless.com/developer/documents/interface/article_map |
| U12 | セット商品のモール在庫計算（構成品の最小値か） | https://www.logiless.com/features/inventory-management/ |
| U13 | 在庫レイヤーの全種類 | inventory_summary_layer ページ未取得 |
| U14 | 2026-12-23「在庫に関する項目名の修正」の中身 | https://support.logiless.com/28919/ |

## 出荷・WMS
| # | 不明点 | 手がかり |
|---|---|---|
| U15 | 各配送業者との連携方式（B2クラウド／e飛伝等のCSVか、API直結か） | https://www.logiless.com/platforms/ |
| U16 | モール別の出荷通知（追跡番号送信）対応の○× | 「国内主要モール」とのみ記載 |
| U17 | LOGILESS Plus・効率化オプション・ハンディの料金 | https://www.logiless.com/operator/price/ |
| U18 | 自動分割（拡張機能）の分割条件 | https://support.logiless.com/merchant/settings/stores/extended-functions/auto-partition/ （未取得） |
| U19 | 梱包資材ポリシーの判定ロジック（β） | https://support.logiless.com/merchant/settings/warehouses/package-policy/ （未取得） |

## 商品・顧客・発注
| # | 不明点 |
|---|---|
| U20 | モールへの商品出品・商品情報更新の機能（記載なし＝ないと推測） |
| U21 | 顧客マスタの項目、名寄せルール、ブラックリスト専用機能の有無 |
| U22 | 発注書の作成・仕入先への送付機能、発注点からの自動発注 |

## 権限・運用
| # | 不明点 |
|---|---|
| U23 | ユーザー数の上限、ロール・権限の粒度、操作ログ（監査ログ）の範囲 |
| U24 | 2段階認証・IP制限・SSOの有無（ISMS取得は告知あり） |
| U25 | 取込間隔「約10分」の店舗・プランによる違い、手動即時取込ボタンの有無 |
| U26 | データ保持期間、個人情報削除の対象と時期 |

## 料金・契約
| # | 不明点 |
|---|---|
| U27 | 「出荷件数」の定義（同梱・分割・個口数で数え方が変わるか） |
| U28 | 最低契約期間・解約条件・支払方法 |
| U29 | 複数倉庫・POS・在庫区分オプションの金額 |

## API
| # | 不明点 |
|---|---|
| U30 | Webhook・イベント通知の有無（ドキュメントに記載なし） |
| U31 | 出荷伝票の書き込みAPIがない理由（倉庫画面専用の設計か、将来追加予定か） |
| U32 | 列挙型の残り（incoming_payment_status、authorization_status、express_type、tax_* 等）の全値（各typeページは公開されているが今回未取得） |
