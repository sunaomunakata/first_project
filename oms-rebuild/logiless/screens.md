# LOGILESS — 画面一覧

取得日：2026-12-24。ログイン後の画面は見ていない。**画面があること**はヘルプ記事の題名・本文で確認したもの（seen）、**項目・操作の細部**はAPI項目やヘルプの記述から組み立てたもの（inferred）と分けて書く。
ID：LL-M＝マーチャント（OMS）画面、LL-O＝オペレーター（WMS）画面、LL-D＝庫内デバイス画面、LL-P＝購入者向け画面。

## マーチャント（OMS）

### LL-M01 ダッシュボード（アクションセンター）
- 存在：seen（https://support.logiless.com/merchant/function-list/ ／ https://support.logiless.com/faq/6920/ にアクションセンターから確認待ち伝票を開く手順）
- 主な項目：要対応の伝票件数（確認待ち・入金待ち・引当待ち・出荷通知エラー等）、倉庫の作業状況（inferred）
- 状態：売上金額・在庫推移グラフは出ない（口コミ https://boxil.jp/service/12205/reviews/ ）

### LL-M02 受注一覧（メニュー「受注」）
- 存在：seen（https://support.logiless.com/merchant/order-management/sales-orders/order-processing/ ）
- 検索：受注コード・購入者名・電話番号など。保存した検索条件をワンクリック適用（seen：https://support.logiless.com/merchant/function-list/ ）。ステータス・タグ・期間・店舗での絞り込み（inferred：APIの絞り込み項目 https://app2.logiless.com/developer/documents/interface/sales_order ）
- 操作：受注コードクリックで詳細、CSV一括登録、一括更新、エクスポート（seen：https://support.logiless.com/merchant/order-management/ ）
- 状態：一覧の表示項目は変更できない（口コミ https://boxil.jp/service/12205/reviews/ ）

### LL-M03 受注詳細
- 存在：seen（https://support.logiless.com/merchant/order-management/sales-orders/order-processing/ ）
- 構成：ステータス行、明細行セクション（商品と引当状況）、「出荷伝票」タブ、履歴、コメント、添付ファイル（seen）
- 操作：「操作▽」メニューから購入者／お届け先／配送／支払・金額／特記事項／フリー項目の編集、明細の追加・編集・分割・キャンセル、複製、キャンセル、キャンセル取消、確認待ちにする、入金・承認ステータス更新、納品書印刷、領収書発行、メール配信、マクロを適用しない、期限・ロット指定で出荷（seen：https://support.logiless.com/merchant/order-management/ ）
- 状態：「確定前」アイコン（受注確定時イベント未発火）（seen：https://support.logiless.com/merchant/order-management/on_processed_event/ ）。出荷作業中以降は編集・キャンセル不可（seen）

### LL-M04 受注登録（手入力）
- 存在：seen（https://support.logiless.com/merchant/order-management/ 「受注伝票を登録する」）
- 必須項目：受注コード、購入者名、お届け先名・住所1、支払方法、配送方法、店舗、明細（商品コード・商品名・数量）（inferred：APIの必須項目 https://app2.logiless.com/developer/documents/interface/sales_order ）

### LL-M05 確認待ち理由一覧
- 存在：seen（https://support.logiless.com/merchant/order-management/sales-orders/sales-order-confirmations/ ：「受注」→「確認待ち」）
- 項目：理由の種類（例「保留」＝マクロ由来、「商品マスタがありません」）、メッセージ、対象受注（seen）
- 操作：理由ごとに確認済みにする（seen：早見表）。一括解除の有無は unknown

### LL-M06 出荷伝票詳細（マーチャント側）
- 存在：seen（https://support.logiless.com/merchant/order-management/ 「出荷伝票の詳細を確認する」）
- 操作：編集、分割、別の出荷と同梱、出荷元倉庫変更、物理引当順序変更、マーチャントで出荷済み、出荷された在庫の期限・ロット確認、マクロを適用しない（seen）
- 自動計算項目：合計数量・合計重量・合計サイズ係数（seen：https://app2.logiless.com/developer/documents/interface/outbound_delivery ）

### LL-M07 同梱候補検索
- 存在：seen（「同梱可能な出荷伝票をまとめて検索する」https://support.logiless.com/merchant/order-management/ ）
- 項目：同じお届け先の伝票グループ（inferred）。操作：まとめて同梱（seen）

### LL-M08 出荷通知エラー一覧
- 存在：seen（「出荷通知エラー」https://support.logiless.com/merchant/order-management/ ）
- 項目：モールへ出荷通知できなかった受注と理由（inferred）

### LL-M09 入金消込
- 存在：seen（https://support.logiless.com/merchant/function-list/ ）
- 操作：銀行CSVアップロード→購入者名・金額で自動突合→不一致は候補提示から手動で紐付け（seen）

### LL-M10 売上返品
- 存在：seen（https://support.logiless.com/merchant/function-list/ ）
- 項目：受注コード、商品、数量、備考、承認済みか、解決種別（返金／交換）、承認日時（seen：https://app2.logiless.com/developer/documents/interface/sales_return ）
- 操作：承認（seen）

### LL-M11 商品別レポート
- 存在：seen（https://support.logiless.com/merchant/function-list/ ）
- 操作：受注明細×商品マスタ属性で集計軸を選び、画面表示／CSV（seen）

### LL-M12 商品マスタ一覧・詳細
- 存在：seen（https://support.logiless.com/merchant/function-list/ ）
- 項目：商品コード、識別コード、ロジレスコード、型番、名前、区分、色・サイズ、寸法・重量、温度帯、デフォルト配送方法、構成品、フリー項目20（seen：API）

### LL-M13 商品対応表
- 存在：seen（https://support.logiless.com/merchant/function-list/ ）
- 項目：店舗、モール側コード、選択肢1〜3、予備在庫数、割当率、上限・下限、有効在庫数、自動在庫連携ON/OFF、連携済みか（seen：https://app2.logiless.com/developer/documents/interface/article_map ）
- 操作：在庫数の再送信、在庫連携履歴（seen：https://support.logiless.com/faq/5064/ ）

### LL-M14 商品エイリアス
- 存在：seen（https://support.logiless.com/merchant/automatic-processing/ ）

### LL-M15 仕入先マスタ
- 存在：seen（https://support.logiless.com/merchant/function-list/ ）

### LL-M16 エリアマスタ
- 存在：seen（https://support.logiless.com/merchant/function-list/ ）。項目：郵便番号・住所、離島フラグ（seen）

### LL-M17 在庫（論理在庫）
- 存在：seen（https://support.logiless.com/merchant/function-list/ 、メニュー名「在庫 > フリー在庫」https://support.logiless.com/operator/shipment/allocation-order/ ）
- 項目：受注済み・入荷待ち・入庫待ち・保管中・保留・引当済み・引当待ち・フリー・出荷済み・出庫済み、発注点到達（seen：API）
- 切替：商品／倉庫／在庫区分の層（inferred：APIのlayer）
- 備考：在庫項目名の修正のお知らせ（2026-12-23）あり（seen：https://support.logiless.com/merchant/ ）

### LL-M18 保管状況（物理在庫）
- 存在：seen（メニュー名「保管状況 > ピッキング中」https://support.logiless.com/operator/shipment/allocation-order/ ）
- 項目：ロケーション、ロット、出荷期限日、数量、ピッキング中（inferred）

### LL-M19 在庫操作ログ
- 存在：seen（https://support.logiless.com/merchant/function-list/ ）
- 項目：日時、操作区分（入荷・入庫・引当・移動・出荷・棚卸など14種）、商品、数量、ロケーション（seen：https://app2.logiless.com/developer/documents/type/transaction_type ）

### LL-M20 入荷予定一覧・登録
- 存在：seen（https://support.logiless.com/merchant/function-list/ ）
- 項目：入荷予定コード、カテゴリ、ステータス（入荷待ち等）、仕入先、倉庫、入荷予定日、明細（数量・入荷済数・ロット・期限）（seen：API）

### LL-M21 店舗設定
- 存在：seen（https://support.logiless.com/merchant/settings/ ）
- タブ／項目：店舗追加・編集、荷送人、受注コード書式、連携設定、領収書、納品書、支払方法、マイページ、問い合わせ受信アドレス、メール配信、フォローメール、詳細設定、個人情報削除、出荷予定日カレンダー、拡張機能（自動分割等）（seen）

### LL-M22 受注伝票のマクロ
- 存在：seen（https://support.logiless.com/merchant/settings/stores/sales-order-macros/ ）
- 項目：マクロ名、イベント、条件（項目＋比較「と同じか大きい」「から始まる」「を含む」等）、自動処理と値（seen）
- 操作：登録・編集・並べ替え（seen）。テスト受注での確認を推奨（seen）

### LL-M23 出荷伝票のマクロ（倉庫ごと）
- 存在：seen（https://support.logiless.com/merchant/settings/warehouses/outbound-delivery-macros/ ）
- 項目：すべて／いずれかの条件、条件、処理（seen）

### LL-M24 オファー
- 存在：seen（https://support.logiless.com/merchant/settings/stores/offer/ ）
- 項目：種類（以上購入／購入ごと）、受注条件、明細条件、親子明細の除外、以降のオファーを止める、自動承認（seen）
- 操作：登録・編集・削除・複製、承認待ち受注に「適用する／適用しない」（seen）

### LL-M25 メールテンプレート・配信状況
- 存在：seen（https://support.logiless.com/merchant/settings/ ）
- 操作：テンプレート管理、テスト送信、配信ステータス一覧、処理中・失敗の再送、ドメイン認証（seen）

### LL-M26 倉庫設定（複数倉庫・倉庫振替）
- 存在：seen（https://support.logiless.com/merchant/settings/warehouses/multiple-warehouses/ ）
- 項目：振替先倉庫と優先順、予備倉庫、自動実行ON/OFF、梱包資材ポリシー、出荷予定日カレンダー（seen）

### LL-M27 インポート／エクスポートのレイアウト設定
- 存在：seen（https://support.logiless.com/merchant/function-list/ ）
- 操作：CSVレイアウトを複数作成し項目・順序・見出しを選ぶ（seen）

## オペレーター（WMS）

### LL-O01 出荷伝票一覧（ステータスタブ）
- 存在：seen（https://support.logiless.com/operator/shipment/ ／ https://support.logiless.com/faq/6920/ に「出荷済みタブ」「出荷作業中タブ」）
- タブ：出荷待ち／出荷作業中／出荷済み／保留（seen：https://www.logiless.com/operator/features/shipping/ ）
- 一括操作：出荷作業中に移動、出荷待ちに戻す、保留／解除、作業開始取消、出荷完了取消（seen）
- 状態：「同梱処理中」表示の伝票（seen：https://support.logiless.com/faq/4296/ の題名）

### LL-O02 出荷グループ
- 存在：seen（https://support.logiless.com/operator/shipment/ ）
- 操作：グループ単位でトータルピッキングリスト・出荷指示書・納品書・送り状を出力（seen）

### LL-O03 出荷プラン・商品パターン
- 存在：seen（https://support.logiless.com/operator/shipment/ ）。操作：提案されたパターンからグループ作成（seen）

### LL-O04 出荷モデル
- 存在：seen（同上）。操作：保存条件からワンクリックでグループ作成（seen）

### LL-O05 送り状番号アップロード
- 存在：seen（同上）。操作：送り状ソフトの出力を取り込み、伝票に追跡番号を付ける（inferred：記事題名から）

### LL-O06 出荷完了・欠品処理
- 存在：seen（「出荷作業を完了させる」「欠品処理を行う」同上）

### LL-O07 配送開始スケジュール設定
- 存在：seen（同上）。項目：何日前から出荷待ちにするか（seen：https://www.logiless.com/operator/features/shipping/ ）

### LL-O08 入荷予定（オペレーター側）
- 存在：seen（https://support.logiless.com/operator/ のFAQ「入荷予定数量に対して検品済み数量が足りない場合」）
- 状態：検品数量不足、「入庫待ち」数量が残る（seen：FAQ題名 https://support.logiless.com/ ）

### LL-O09 在庫操作（入出庫・調整）
- 存在：seen（https://www.logiless.com/operator/features/inventory/ ）。PC入力・CSV一括・デバイス（seen）

### LL-O10 実地棚卸
- 存在：seen（同上）

### LL-O11 ロケーションマスタ
- 存在：seen（同上、登録数無制限）。引当不可ロケーションの指定（seen：https://support.logiless.com/operator/shipment/allocation-order/ ）

### LL-O12 生産性集計・請求データ（Plus）
- 存在：seen（https://www.logiless.com/operator/features/logiless-plus/ ）

## 庫内デバイス（ハンディ／スマホ＋スキャナ／PC＋スキャナ、Chrome、320×480以上）
| ID | 画面 | 状態 | 出典 |
|---|---|---|---|
| LL-D01 | 入荷検品（予定照合・予定外追加・入庫ロケーション） | seen | https://www.logiless.com/operator/features/option/ |
| LL-D02 | 在庫検索（場所→商品／商品→場所） | seen | 同上 |
| LL-D03 | 棚移動 | seen | 同上 |
| LL-D04 | 棚卸スキャン（1点ずつ／数量入力） | seen | 同上 |
| LL-D05 | 出荷検品（送り状・出荷指示書・納品書から開始） | seen | 同上 |
| LL-D06 | 返品登録 | seen | 同上 |
| LL-D07 | スマートピッキング（最適ルート）・プットウォール（Plus） | seen | https://www.logiless.com/operator/features/logiless-plus/ |

## 購入者向け
| ID | 画面 | 状態 | 出典 |
|---|---|---|---|
| LL-P01 | 注文ごとのマイページ（受注コード＋購入者名でログイン、配送状況、領収書・納品書DL） | seen | https://www.logiless.com/features/order-management/ |

## 開発者向け
| ID | 画面 | 状態 | 出典 |
|---|---|---|---|
| LL-X01 | 開発者コンソール（アプリケーション登録、クライアントID発行、接続元登録） | seen（存在） | https://app2.logiless.com/developer/ |

---
**件数**：マーチャント27・オペレーター12・デバイス7・購入者1・開発者1＝計48画面。スマホ専用アプリはない（口コミ）。
