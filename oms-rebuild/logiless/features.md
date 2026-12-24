# LOGILESS — 機能一覧

取得日：2026-12-24。「側」列：**OMS**＝EC事業者（マーチャント）が使う、**WMS**＝倉庫事業者（オペレーター）が使う、**共通**＝両者が同じデータを見る・操作する。
LOGILESSは1つのシステムにマーチャント画面とオペレーター画面があり、受注伝票（OMS）から出荷伝票（WMS）が自動で作られる構造（S01, S42）。出典IDは sources.md 参照。

## A 受注取込
| ID | 機能名 | 説明 | 側 | 状態 | 出典 |
|---|---|---|---|---|---|
| A01 | モール・カートからの自動受注取込 | API連携先の受注を自動で取り込み、約10分ごとに倉庫側へ連携 | OMS | seen | https://www.logiless.com/ , https://www.logiless.com/features/order-management/ |
| A02 | 連携先（モール16・カート18） | Amazon・楽天・Yahoo!・au PAY・Qoo10・TikTok Shop・Temu・ZOZOTOWN 等／Shopify・BASE・futureshop・ecforce・makeshop・EC-CUBE 等。サービスごとに自動取込・在庫連携・CSVの可否を表示 | OMS | seen | https://www.logiless.com/platforms/ |
| A03 | 受注CSV一括登録 | モール・カートの受注CSVを取り込む。インポートはレイアウトを複数持てる | OMS | seen | https://support.logiless.com/merchant/order-management/ , https://support.logiless.com/merchant/function-list/ |
| A04 | APIでの受注登録 | 1件登録と100件一括登録。一括は1件でも失敗すると全件登録しない | OMS | seen | https://app2.logiless.com/developer/documents/interface/sales_order |
| A05 | 手入力の受注登録 | 電話・メール受注を画面から入力 | OMS | seen | https://www.logiless.com/features/order-management/ |
| A06 | 受注コードのフォーマット設定 | 店舗ごとに受注コードの書式を設定 | OMS | seen | https://support.logiless.com/merchant/settings/ |
| A07 | 取込時の商品コード変換 | 商品対応表・商品エイリアスで、モール側のコード違いを1つの商品マスタに寄せる。未登録なら確認待ち（理由「商品マスタがありません」） | OMS | seen | https://support.logiless.com/merchant/automatic-processing/ , https://support.logiless.com/faq/4229/ |
| A08 | 連携エラーの検知 | 店舗ごとに同期エラー種別と最終同期日時を保持（APIで取得可） | OMS | seen | https://app2.logiless.com/developer/documents/interface/store |
| A09 | 楽天ソーシャルギフトの受注取扱 | 2026-12に取扱変更のお知らせあり。詳細仕様は未確認 | OMS | seen（存在のみ） | https://support.logiless.com/merchant/ |

## B 受注処理
| ID | 機能名 | 説明 | 側 | 状態 | 出典 |
|---|---|---|---|---|---|
| B01 | 伝票ステータス | 処理中／入金待ち／引当待ち／出荷待ち／出荷済み／キャンセルの6種。別に引当・配送・入金・承認の各ステータスを持つ | OMS | seen | https://app2.logiless.com/developer/documents/type/document_status |
| B02 | 確認待ち（保留） | 自動処理を止めて人が確認する状態。理由は「商品マスタなし」「購入者コメントあり」「マクロ指定」など。理由ごとに解除。1伝票に複数理由が付く | OMS | seen | https://support.logiless.com/merchant/order-management/sales-orders/order-processing/ , https://app2.logiless.com/developer/documents/interface/sales_order |
| B03 | 確認待ち理由一覧 | 理由の種類・メッセージで検索できる一覧画面 | OMS | seen | https://support.logiless.com/merchant/order-management/sales-orders/sales-order-confirmations/ |
| B04 | 受注伝票のマクロ | イベント（新規受付時／受注確定時）×条件×自動処理。処理はヘルプ上28種、上から順に1回だけ実行。プレースホルダ（## buyer_name ## 等）で特記事項に差し込み。公式サイトは「処理60以上・条件90以上」、機能一覧は「条件60以上・処理30以上」と表記が揺れる | OMS | seen | https://support.logiless.com/merchant/settings/stores/sales-order-macros/ , https://www.logiless.com/features/rpa-macro/ , https://support.logiless.com/merchant/function-list/ |
| B05 | 受注確定時イベント | 確認待ちがすべて解けた時点（または確認待ちを経ずに登録された時点）で1回だけ発火。マクロと自動メールを実行。組織設定で有効化が必要 | OMS | seen | https://support.logiless.com/merchant/order-management/on_processed_event/ |
| B06 | 出荷伝票のマクロ | 倉庫ごとに登録。条件（合計数量・サイズ係数・商品マスタ項目・住所）で配送方法・梱包数・配送便種・荷送人・確認待ちを変更。登録時と変更時に実行 | OMS（倉庫単位の設定） | seen | https://support.logiless.com/merchant/settings/warehouses/outbound-delivery-macros/ |
| B07 | オファー | 条件（○円以上／○個ごと）でおまけ等の明細を自動追加。承認待ちで止め、手動または自動承認（取込から10分以上後） | OMS | seen | https://support.logiless.com/merchant/settings/stores/offer/ |
| B08 | タグ／システムタグ | 受注に任意タグ。マクロで付与可。動作を変えるシステムタグあり（例：do_not_allocate_stock 引当しない、no_inter_warehouse_auto_allocation 倉庫振替しない）。APIでOR/AND/NOT検索 | OMS | seen | https://support.logiless.com/merchant/function-list/ , https://support.logiless.com/merchant/settings/warehouses/multiple-warehouses/ , https://app2.logiless.com/developer/changelog |
| B09 | コメント・備考・添付 | 受注ごとに複数コメント（投稿者・日時付き、一括DL可）、1つの「マーチャントによる備考」、ファイル添付 | OMS | seen | https://support.logiless.com/merchant/order-management/sales-orders/order-processing/ , https://support.logiless.com/merchant/order-management/ |
| B10 | 受注の編集 | 「操作▽」から購入者・お届け先・配送・支払・金額・特記事項・フリー項目・明細を編集。倉庫で作業中になると編集・キャンセル不可 | OMS | seen | https://support.logiless.com/merchant/order-management/sales-orders/order-processing/ |
| B11 | 受注の複製 | 既存受注をコピーして新規作成 | OMS | seen | https://support.logiless.com/merchant/order-management/ |
| B12 | キャンセル／キャンセル取消 | 受注単位・明細単位のキャンセル、キャンセルの取り消し（再有効化）。APIではコードの再利用可否を指定 | OMS | seen | https://support.logiless.com/merchant/order-management/ , https://app2.logiless.com/developer/documents/interface/sales_order |
| B13 | 明細の追加・編集・分割 | 明細行の追加・編集・分割、割当済み商品マスタの付け替え | OMS | seen | https://support.logiless.com/merchant/order-management/ |
| B14 | 同梱 | 同じお届け先の出荷伝票をまとめる。手動（1件ずつ）と「同梱可能な出荷伝票をまとめて検索」での一括。Amazon出荷通知APIではエラーになる、NP後払いは請求書1枚になる等の注意 | OMS | seen | https://support.logiless.com/merchant/order-management/outbound-deliveries/combined-shippings/ |
| B15 | 出荷伝票の分割・自動分割 | 出荷伝票を手動分割。拡張機能で自動分割 | OMS | seen | https://support.logiless.com/merchant/order-management/ , https://support.logiless.com/merchant/automatic-processing/ |
| B16 | 自動メール配信 | 受付時・確定時・出荷時などのイベントでテンプレートメール送信。店舗ごとの送信元、フォローメール、テスト送信、送信者ドメイン認証、処理中・失敗メールの再送 | OMS | seen | https://support.logiless.com/merchant/settings/ , https://www.logiless.com/features/order-management/ |
| B17 | 注文ごとのマイページ | 受注コード＋購入者名でログインし、配送状況確認・領収書・納品書DL | OMS（購入者向け） | seen | https://www.logiless.com/features/order-management/ |
| B18 | 領収書・納品書発行 | 定型フォーマットのPDF。宛名・但し書き・印影を設定 | OMS | seen | https://support.logiless.com/merchant/function-list/ |
| B19 | エリアマスタ（離島判定） | 郵便番号・住所でエリア分類。離島フラグで送料加算や保留に使う | OMS | seen | https://support.logiless.com/merchant/function-list/ |
| B20 | 出荷予定日の自動入力 | 店舗・倉庫のカレンダー設定から出荷予定日を自動で入れる | OMS | seen | https://support.logiless.com/merchant/automatic-processing/ |
| B21 | 配送方法の自動選択 | 商品マスタのデフォルト配送方法、配送方法の自動選択（一部β） | OMS | seen | https://support.logiless.com/merchant/automatic-processing/ |
| B22 | 受注の一括更新 | CSVで既存受注をまとめて更新 | OMS | seen | https://support.logiless.com/merchant/order-management/ |
| B23 | 消費税計算 | 計算順序・丸め方法をマーチャント既定値で持ち、受注ごとに上書き可。税額を手入力すると自動計算停止 | OMS | seen | https://app2.logiless.com/developer/documents/interface/sales_order |
| B24 | 定期購入情報 | 定期ID・回数・次回お届け日を受注に保持（連携元の定期カートから） | OMS | seen | https://app2.logiless.com/developer/documents/interface/sales_order |
| B25 | 置き配 | 置き配場所を受注・出荷伝票に保持（読み取り専用） | 共通 | seen | https://app2.logiless.com/developer/changelog |
| B26 | 個人情報削除 | 店舗設定に個人情報削除機能 | OMS | seen | https://support.logiless.com/merchant/settings/ |
| B27 | 検索条件の保存 | よく使う検索条件を保存しワンクリックで再適用 | 共通 | seen | https://support.logiless.com/merchant/function-list/ |
| B28 | 問い合わせ受信用メールアドレス | 店舗ごとに問い合わせ受信アドレスを設定 | OMS | seen | https://support.logiless.com/merchant/settings/ |

## C 在庫連携
| ID | 機能名 | 説明 | 側 | 状態 | 出典 |
|---|---|---|---|---|---|
| C01 | 論理在庫の内訳 | 受注済み・入荷待ち・入庫待ち・保管中・保留・引当済み・引当待ち・フリー在庫・出荷済み・出庫済み（＋輸送中・予約済み）を商品／倉庫／在庫区分の層で集計 | 共通 | seen | https://app2.logiless.com/developer/documents/interface/logical_inventory_summary |
| C02 | 引当（論理） | 受注取込直後に出荷伝票を作り、受注日の古い順にフリー在庫を引き当てる | OMS | seen | https://support.logiless.com/operator/shipment/allocation-order/ |
| C03 | 物理引当 | 出荷待ち→出荷作業中に移した時点でロケーション・ロット・期限まで割り当てる。順序はマーチャント設定 | WMS | seen | https://support.logiless.com/operator/shipment/allocation-order/ , https://www.logiless.com/operator/features/shipping/ |
| C04 | 引当振替 | 入金待ち・確認待ち伝票に引き当て済みの在庫を、引当待ちの明細に移す。マーチャント・オペレーター両方で可 | 共通 | seen | https://support.logiless.com/operator/shipment/allocation-order/ |
| C05 | モール・カートへの在庫連携 | 10〜20分に1回反映。フリー在庫が変わったときだけ送信。店舗ごとに在庫元倉庫を選べる | OMS | seen | https://www.logiless.com/features/link-inventory/ , https://support.logiless.com/faq/5064/ |
| C06 | 予備在庫・割当率・上限・下限 | 商品対応表ごとに予備在庫数、在庫割当率、最大・最小在庫数を設定 | OMS | seen | https://app2.logiless.com/developer/documents/interface/article_map |
| C07 | 在庫数の再送信 | 有効在庫数を再送する機能（ずれ解消用） | OMS | seen | https://support.logiless.com/faq/5064/ |
| C08 | セット商品 | 構成品と数量を定義。売れると構成品が出荷指示に展開。セット在庫は構成品のフリー在庫から算出 | OMS | seen | https://www.logiless.com/features/inventory-management/ , https://app2.logiless.com/developer/documents/interface/article |
| C09 | 集合包装（ケース） | 商品区分の1つ。ケース単位の管理 | 共通 | seen | https://app2.logiless.com/developer/documents/type/article_type , https://www.logiless.com/operator/features/inventory/ |
| C10 | 在庫区分（有料オプション） | 同じ商品の在庫を「通常／B品」等に分け、販売チャネルに連携する区分を選ぶ。マクロで引当区分を指定 | 共通 | seen | https://www.logiless.com/features/inventory-management/ , https://www.logiless.com/operator/features/inventory/ |
| C11 | ロット・出荷期限日管理 | ロット番号・期限ごとの在庫、期限の近い順に出荷、ロット別出荷ログ。受注明細で期限・ロットを指定して出荷も可 | 共通 | seen | https://www.logiless.com/operator/features/inventory/ , https://support.logiless.com/merchant/order-management/ |
| C12 | 複数倉庫・倉庫振替 | 店舗のデフォルト倉庫、マクロで都道府県別などに振り分け、在庫のある倉庫へ自動振替（優先順・予備倉庫）、倉庫ごとの出荷分割。申込制オプション | OMS | seen | https://support.logiless.com/merchant/settings/warehouses/multiple-warehouses/ |
| C13 | 倉庫間移動伝票 | 倉庫間の在庫移動を伝票で管理（API一覧あり） | 共通 | seen | https://app2.logiless.com/developer/ |
| C14 | 輸送中在庫・予約済み | 「輸送中在庫機能」利用者のみ、輸送中・予約済み・受注可能数を持つ | 共通 | seen | https://app2.logiless.com/developer/documents/interface/logical_inventory_summary , https://app2.logiless.com/developer/changelog |
| C15 | 倉庫別発注点 | 発注点を下回ったかと、その時刻を保持 | OMS | seen | https://app2.logiless.com/developer/documents/interface/logical_inventory_summary |
| C16 | 日次在庫表・在庫操作ログ | 全在庫変動を14区分で記録、日次・月末在庫の根拠に | 共通 | seen | https://app2.logiless.com/developer/documents/type/transaction_type , https://www.logiless.com/operator/features/inventory/ |
| C17 | 予約販売（発売日保留） | 商品の発売日・作業開始可能日までは出荷を保留し、日付が来たら自動解除 | 共通 | seen | https://www.logiless.com/operator/features/shipping/ |
| C18 | 安全在庫アラート | 発注点以外の安全在庫アラートの記載なし | OMS | unknown | https://www.logiless.com/features/inventory-management/ |

## D 商品管理
| ID | 機能名 | 説明 | 側 | 状態 | 出典 |
|---|---|---|---|---|---|
| D01 | 商品マスタ | 区分（通常／セット／集合包装）、色・サイズ、寸法・重量・サイズ係数、温度帯、デフォルト配送方法、原価・定価、発売日、フリー項目20、タグ | OMS | seen | https://app2.logiless.com/developer/documents/interface/article |
| D02 | 商品の一括登録・取込 | CSV一括登録。楽天・Shopifyはワンクリックで商品取込 | OMS | seen | https://www.logiless.com/features/link-inventory/ , https://www.logiless.com/features/inventory-management/ |
| D03 | 商品対応表 | 店舗×商品ごとの対応（モール側コード・選択肢1〜3）。在庫連携設定もここに持つ | OMS | seen | https://support.logiless.com/merchant/function-list/ , https://app2.logiless.com/developer/documents/interface/article_map |
| D04 | 商品エイリアス | 別コードを同じ商品として扱う | OMS | seen | https://support.logiless.com/merchant/automatic-processing/ |
| D05 | 倉庫側の補足情報 | オペレーターが商品マスタに補足を書き、出荷指示書・入荷予定表に印字 | WMS | seen | https://www.logiless.com/operator/features/inventory/ , https://support.logiless.com/operator/ |
| D06 | モールへの商品出品・商品ページ更新 | 公開情報に記載なし。在庫数の連携のみと読める | OMS | unknown | https://www.logiless.com/features/link-inventory/ |

## E 出荷（大半はWMS側）
| ID | 機能名 | 説明 | 側 | 状態 | 出典 |
|---|---|---|---|---|---|
| E01 | 出荷伝票の自動作成 | 受注が有効になると受注内容＋サイズ・重量・梱包数を持つ出荷伝票を自動作成 | 共通 | seen | https://support.logiless.com/merchant/function-list/ |
| E02 | 配送ステータス | 出荷待ち／出荷作業中／一部出荷済み／出荷済み／保留／キャンセル | WMS | seen | https://app2.logiless.com/developer/documents/type/delivery_status |
| E03 | 出荷作業中ロック | 出荷作業中に移すと受注内容がロックされ、マーチャント側で編集できない | 共通 | seen | https://www.logiless.com/operator/features/shipping/ |
| E04 | 配送開始スケジュール | お届け希望日が先の伝票を保留し、指定日数以内に入ったら自動で出荷待ちへ | WMS | seen | https://www.logiless.com/operator/features/shipping/ |
| E05 | 出荷グループ | 作業中の伝票を配送業者順・都道府県順などでまとめ、グループ単位でピッキング・帳票・送り状。複数人で並行作業 | WMS | seen | https://www.logiless.com/operator/features/shipping/ |
| E06 | 出荷プラン・商品パターン | 待ち伝票の商品構成の共通パターンを分析してグループ化を提案 | WMS | seen | https://www.logiless.com/operator/features/shipping/ , https://support.logiless.com/operator/shipment/ |
| E07 | 出荷モデル | 検索条件を保存し、ワンクリックでパターン別グループを作る | WMS | seen | https://support.logiless.com/operator/shipment/ |
| E08 | ピッキング帳票 | トータルピッキングリスト、出荷指示書（伝票別）、納品書。項目・文字サイズ変更可。出力順を出荷順コードで制御 | WMS | seen | https://www.logiless.com/operator/features/shipping/ , https://support.logiless.com/operator/shipment/ |
| E09 | 送り状発行 | 送り状発行ソフト連携（グループ単位）、送り状番号のアップロード。連携先：Ship&co・ヤマト・日本郵便・西濃・佐川・エコ配 | WMS | seen | https://www.logiless.com/platforms/ , https://support.logiless.com/operator/shipment/ |
| E10 | 出荷検品 | 伝票バーコードと商品バーコードを照合。ハンディ・スマホ＋スキャナ・PC＋スキャナ | WMS | seen | https://www.logiless.com/operator/features/option/ |
| E11 | 欠品処理 | 出荷作業中に欠品が出たときの処理 | WMS | seen | https://support.logiless.com/operator/shipment/ |
| E12 | 出荷完了・追跡番号 | 出荷済みにすると追跡番号を受注に反映、対応モールへ自動で出荷通知 | 共通 | seen | https://www.logiless.com/operator/features/shipping/ |
| E13 | 出荷実績CSV・出荷通知エラー | 新たに出荷された受注をレイアウト指定でCSV出力。出荷通知の失敗を一覧化 | OMS | seen | https://support.logiless.com/merchant/function-list/ , https://support.logiless.com/merchant/order-management/ |
| E14 | 保留・開始取消・完了取消 | 出荷の保留と解除、作業開始の取消、出荷完了の取消（テスト・誤操作用） | WMS | seen | https://support.logiless.com/operator/shipment/ , https://support.logiless.com/faq/6920/ |
| E15 | マーチャント側での出荷済み処理 | 倉庫を通さない出荷をマーチャントが出荷済みにする | OMS | seen | https://support.logiless.com/merchant/order-management/ |
| E16 | 出荷元倉庫の変更・物理引当順序の変更 | 伝票ごとに出荷元倉庫・引当順序を変える | OMS | seen | https://support.logiless.com/merchant/order-management/ |
| E17 | 梱包資材ポリシー | 梱包資材の自動決定（β） | OMS | seen（存在のみ） | https://support.logiless.com/merchant/automatic-processing/ |
| E18 | お届け希望日の自動入力 | オペレーター側設定でお届け希望日を自動入力 | WMS | seen | https://support.logiless.com/operator/shipment/ |
| E19 | 後払い請求書の同梱印字 | 決済会社APIが対応していれば請求書を印字して同梱 | WMS | seen | https://www.logiless.com/operator/features/shipping/ |
| E20 | 配送方法マスタ | 配送方法110種（国内宅配・メール便・国際便・店頭受取など）を列挙型で保持 | 共通 | seen | https://app2.logiless.com/developer/documents/type/delivery_method |
| E21 | 入荷予定・入荷検品・入庫 | 入荷予定を倉庫と共有→検品（予定との照合、予定外品の追加、過剰入荷の許可/禁止）→ロケーションへ入庫 | 共通 | seen | https://www.logiless.com/operator/features/option/ , https://support.logiless.com/merchant/function-list/ |
| E22 | ロケーション・在庫検索・棚移動 | ロケーション登録無制限、場所→商品／商品→場所の検索、スキャンで棚移動（ピッキング中はロック）、フリーロケーション | WMS | seen | https://www.logiless.com/operator/features/inventory/ , https://www.logiless.com/operator/features/option/ |
| E23 | 引当不可ロケーション | 置いた在庫を引当対象外にする（返品・不良品置き場など） | WMS | seen | https://support.logiless.com/operator/shipment/allocation-order/ |
| E24 | 実地棚卸 | 画面入力・CSV・デバイスで実数を入れ帳簿と比較。差異の数量修正は管理画面で | WMS | seen | https://www.logiless.com/operator/features/inventory/ |
| E25 | 返品処理・売上返品 | 倉庫で返品・受取拒否を記録→マーチャントに自動通知→承認（返金／交換）。返品は引当不可ロケーションへ | 共通 | seen | https://www.logiless.com/operator/features/option/ , https://app2.logiless.com/developer/documents/interface/sales_return |
| E26 | LOGILESS Plus［WMS］ | ピッキング後送り状、ワンクリック送り状（API連携配送業者）、プットウォール（音声・誤投入警告）、スマートピッキング（最適ルート）、クラウド録画（検品動画を出荷データに紐付け）、生産性集計、請求データ集計 | WMS | seen | https://www.logiless.com/operator/features/logiless-plus/ |
| E27 | 温度帯管理 | 常温・冷蔵・冷凍の配送温度を受注・商品に持ち、温度帯別に倉庫を分けられる | 共通 | seen | https://www.logiless.com/ , https://app2.logiless.com/developer/documents/interface/sales_order |

## F 決済・入金
| ID | 機能名 | 説明 | 側 | 状態 | 出典 |
|---|---|---|---|---|---|
| F01 | 入金待ち制御 | 銀行振込・コンビニ等が未入金、カード・後払いが未承認なら入金待ちで止め、倉庫へ出荷指示を出さない。支払方法ごとに解除条件を設定 | OMS | seen | https://support.logiless.com/merchant/order-management/sales-orders/order-processing/ , https://www.logiless.com/features/order-management/ |
| F02 | 入金・承認ステータス更新 | 受注ごとに入金ステータス・承認ステータスを更新（モール・カートから自動同期も） | OMS | seen | https://support.logiless.com/merchant/order-management/ |
| F03 | 入金消込 | 銀行CSVを取り込み、購入者名と金額で受注に突合。一致しない場合は候補を提示 | OMS | seen | https://support.logiless.com/merchant/function-list/ |
| F04 | 支払方法34種 | カード・代引・振込・コンビニ・後払い・各モール決済・PayPay・Paidy 等 | OMS | seen | https://app2.logiless.com/developer/documents/type/payment_method |
| F05 | 後払い決済連携 | NP後払い・後払い.com・スコア＠払い。与信承認の反映、請求書同梱 | OMS | seen | https://www.logiless.com/platforms/ |
| F06 | 代引金額 | 代引総額（既定は受注合計）を出荷伝票へ | 共通 | seen | https://app2.logiless.com/developer/documents/interface/sales_order |
| F07 | 越境決済 Global-e | Global-e の注文IDを受注に保持 | OMS | seen | https://app2.logiless.com/developer/documents/interface/sales_order , https://www.logiless.com/platforms/ |

## G 顧客管理
| ID | 機能名 | 説明 | 側 | 状態 | 出典 |
|---|---|---|---|---|---|
| G01 | 顧客マスタ | 顧客コードを受注に保持。顧客マスタ一覧APIが2026-11に追加 | OMS | seen | https://app2.logiless.com/developer/changelog |
| G02 | 顧客タグ | 受注マクロで顧客マスタにタグを追加・削除 | OMS | seen | https://support.logiless.com/merchant/settings/stores/sales-order-macros/ |
| G03 | 購入回数・初回購入判定 | 受注に購入回数を持ち、初回購入をマクロ条件に使える | OMS | seen | https://app2.logiless.com/developer/documents/interface/sales_order , https://www.logiless.com/features/rpa-macro/ |
| G04 | ブラックリスト | 専用機能の記載なし。顧客タグ＋マクロで確認待ちに止める運用で代替できると推測 | OMS | inferred | https://support.logiless.com/merchant/settings/stores/sales-order-macros/ |
| G05 | CS連携 | Re:lation・Mail Dealer（問い合わせ管理）と連携 | OMS | seen | https://www.logiless.com/platforms/ |

## H 発注・仕入
| ID | 機能名 | 説明 | 側 | 状態 | 出典 |
|---|---|---|---|---|---|
| H01 | 仕入先マスタ | 仕入先情報、商品ごとのデフォルト仕入先、入荷予定と連動 | OMS | seen | https://support.logiless.com/merchant/function-list/ |
| H02 | 入荷予定伝票 | 発注から入荷・検品・入庫・計上までを追う。明細ごとに入荷予定日・ロット・期限。印刷済みフラグ | 共通 | seen | https://app2.logiless.com/developer/documents/interface/inbound_delivery |
| H03 | 発注書の作成・送付 | 入荷予定に「発注書備考」項目はあるが、発注書PDFの作成・仕入先への送付機能は記載なし | OMS | inferred | https://app2.logiless.com/developer/documents/interface/inbound_delivery |
| H04 | 発注点 | 倉庫別発注点と到達検知 | OMS | seen | https://app2.logiless.com/developer/ |

## I 分析・帳票
| ID | 機能名 | 説明 | 側 | 状態 | 出典 |
|---|---|---|---|---|---|
| I01 | 商品別レポート | 受注明細＋商品マスタ属性で集計。画面表示またはCSV | OMS | seen | https://support.logiless.com/merchant/function-list/ |
| I02 | ダッシュボード（アクションセンター） | 要対応の伝票と倉庫の作業状況を表示。売上金額は出ない（口コミ） | 共通 | seen | https://support.logiless.com/merchant/function-list/ , https://support.logiless.com/faq/6920/ , https://boxil.jp/service/12205/reviews/ |
| I03 | エクスポート | 各データをレイアウト指定でCSV出力。受注CSVは項目・並び順・見出しを選べる | 共通 | seen | https://support.logiless.com/merchant/function-list/ , https://www.logiless.com/features/order-management/ |
| I04 | 会計向け在庫データ | 物理在庫・商品属性を会計用に出力 | OMS | seen | https://support.logiless.com/merchant/function-list/ |
| I05 | 倉庫の生産性・請求集計 | 工程別・作業者別の生産性、請求データCSV（Plus） | WMS | seen | https://www.logiless.com/operator/features/logiless-plus/ |

## J 権限・ユーザー・ログ
| ID | 機能名 | 説明 | 側 | 状態 | 出典 |
|---|---|---|---|---|---|
| J01 | マーチャント／オペレーターの二者構造 | 同じデータをEC事業者と倉庫が別の画面で扱う。1つのデバイスを複数荷主で共用可 | 共通 | seen | https://support.logiless.com/ , https://www.logiless.com/operator/features/option/ |
| J02 | ユーザー・ロール権限 | 公開情報に記載なし | 共通 | unknown | — |
| J03 | 操作履歴 | 受注詳細に履歴、在庫操作ログで全在庫変動を記録 | 共通 | seen | https://support.logiless.com/merchant/order-management/sales-orders/order-processing/ |
| J04 | セキュリティ認証 | ISO/IEC 27001:2022（ISMS）取得を2026-12-24に告知。脆弱性影響のお知らせを随時掲載 | 共通 | seen | https://support.logiless.com/merchant/ |

## K API・拡張
| ID | 機能名 | 説明 | 側 | 状態 | 出典 |
|---|---|---|---|---|---|
| K01 | REST API | OAuth2、JSON、TLS1.2以上、目安1秒1回。受注・出荷・入荷予定・倉庫間移動・商品・商品対応表・仕入先・顧客・在庫・保管状況・日次在庫・在庫操作ログ・発注点・店舗・倉庫・ロケーション・売上返品 | 共通 | seen | https://app2.logiless.com/developer/ , https://app2.logiless.com/developer/documents/specifications |
| K02 | API利用審査 | 契約後に申請、事前審査3〜5営業日。利用料無料。LOGILESSは個別開発しない | OMS | seen | https://www.logiless.com/features/api/ |
| K03 | アクセス範囲の制限 | 認可時にマーチャント・店舗を指定してトークンの範囲を絞る（2026-02追加） | OMS | seen | https://app2.logiless.com/developer/changelog |
| K04 | Webhook | ドキュメントに記載なし。変更はポーリング（updated_at_from）で取る前提と推測 | OMS | inferred | https://app2.logiless.com/developer/documents/interface/sales_order |
| K05 | 外部サービス連携 | POS（スマレジ）、AnyGift、BOSS、Re:lation、Mail Dealer、Global-e。カウシェは先方開発の連携 | OMS | seen | https://www.logiless.com/platforms/ |
| K06 | 変更履歴の公開 | API変更履歴とRSSフィードを公開 | — | seen | https://app2.logiless.com/developer/changelog |

## L 料金・契約
| ID | 機能名 | 説明 | 側 | 状態 | 出典 |
|---|---|---|---|---|---|
| L01 | 基本料＋出荷従量 | 詳細は pricing.md | OMS | seen | https://www.logiless.com/price/ |
| L02 | 倉庫側は無料 | 倉庫事業者のシステム料0円（荷主が払う） | WMS | seen | https://www.logiless.com/operator/price/ |
| L03 | 1か月無料テスト | コンサルタントの設定支援付き | 共通 | seen | https://www.logiless.com/price/ |

---
**件数**：A9・B28・C18・D6・E27・F7・G5・H4・I5・J4・K6・L3＝計122項目（うち seen 116〔うち「存在のみ確認」2〕、inferred 3、unknown 3）。側の内訳はおおよそ OMS 7割・WMS 2割・共通 1割強。
