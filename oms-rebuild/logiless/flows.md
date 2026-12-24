# LOGILESS — 主要フロー

取得日：2026-12-24。各段に状態（seen／inferred）と出典を付ける。LOGILESSの特徴は、**受注伝票（OMS）と出荷伝票（WMS）が別の伝票**で、受注が条件を満たすと出荷伝票が倉庫側に自動で現れる点。

## F1 受注取込から出荷完了まで（標準・自動出荷）

```
[モール/カート]
   │ 約10分ごと自動取込 / CSV / API / 手入力
   ▼
受注伝票 作成 ──(商品対応表・エイリアスでコード変換)
   │ ① 新規受付時マクロ・オファー判定
   ▼
確認待ち? ──yes→ 人が理由を解消（商品マスタ作成・コメント確認・オファー承認 等）
   │no / 解消
   ▼  ② 受注確定時イベント（マクロ・自動メール、1回だけ）
入金待ち? ──yes→ 入金・与信の反映（モール同期 or 入金消込）
   │no
   ▼
出荷伝票 自動作成 → 論理引当（受注日の古い順）
   │在庫不足 → 引当待ち（入荷・引当振替で解消）
   ▼
出荷待ち（倉庫に見える）──③ 出荷伝票マクロ（倉庫単位）
   │ お届け希望日が先 → 保留（配送開始スケジュールで自動解除）
   │ 発売日前 → 保留（作業開始可能日で自動解除）
   ▼ オペレーターが「出荷作業中」へ移動
出荷作業中 = 物理引当（ロケーション・ロット・期限）＋受注ロック
   │ 出荷グループ → ピッキングリスト・出荷指示書・納品書・送り状
   │ 検品（バーコード照合）
   │ 送り状番号アップロード
   ▼
出荷済み → 追跡番号を受注へ → モールへ出荷通知（自動）→ 出荷メール
```

| 段 | 内容 | 状態 | 出典 |
|---|---|---|---|
| 1 | 取込：自動（約10分）・CSV・API・手入力 | seen | https://www.logiless.com/ , https://www.logiless.com/features/order-management/ |
| 2 | 新規受付時マクロは手入力・API・CSVのすべてで動く | seen | https://support.logiless.com/merchant/settings/stores/sales-order-macros/ |
| 3 | 確認待ち→入金待ち→引当待ちの順で止まる | seen | https://support.logiless.com/merchant/order-management/sales-orders/order-processing/ |
| 4 | 受注確定時イベントは確認待ち解消時に1回だけ発火（再保留後は再発火しない） | seen | https://support.logiless.com/merchant/order-management/on_processed_event/ |
| 5 | 出荷伝票は受注取込後に作られ、その時点で論理引当（フリー在庫が減る） | seen | https://support.logiless.com/operator/shipment/allocation-order/ |
| 6 | 入金待ちの間は倉庫に出荷指示を出さない | seen | https://www.logiless.com/features/order-management/ |
| 7 | 出荷作業中への移動で物理引当、受注はロック | seen | https://www.logiless.com/operator/features/shipping/ |
| 8 | 出荷済みで追跡番号が受注に反映、モール・カートへ自動通知 | seen | https://www.logiless.com/operator/features/shipping/ |
| 9 | 「入金待ちでも出荷伝票は作られて論理引当される」のか「入金後に作られる」のかは記述が分かれる。引当振替の説明（入金待ち伝票の在庫を移す）から、入金待ちでも出荷伝票と論理引当は存在すると推測 | inferred | https://support.logiless.com/operator/shipment/allocation-order/ |

注：伝票ステータス（受注）は 処理中→入金待ち→引当待ち→出荷待ち→出荷済み（＋キャンセル）。配送ステータス（出荷）は 出荷待ち→出荷作業中→（一部出荷済み）→出荷済み（＋保留・キャンセル）（seen：https://app2.logiless.com/developer/documents/type/document_status , https://app2.logiless.com/developer/documents/type/delivery_status ）。「処理中」が確認待ちに相当するかは inferred。

## F2 在庫不足（引当待ち）の解消
1. 受注は引当待ちで止まる（seen：早見表）。
2. 解消方法：入荷で在庫を増やす／入金待ち・確認待ち伝票の引当済み在庫を「引当振替」で移す（引当待ち側から操作）（seen：https://support.logiless.com/operator/shipment/allocation-order/ ）。
3. 複数倉庫なら、全明細が引当待ちの伝票を在庫のある倉庫へ自動振替（優先順→予備倉庫）。1明細でも引当済みなら振替しない（seen：https://support.logiless.com/merchant/settings/warehouses/multiple-warehouses/ ）。
4. 倉庫間自動引当がONだと「今すぐ全部出せる伝票」を優先するため、後の注文が先に引き当たることがある（seen：同上）。

## F3 同梱
1. 同じお届け先の出荷伝票を検索（一括）または受注詳細の出荷伝票タブ「別の出荷と同梱」（手動）（seen：https://support.logiless.com/merchant/order-management/outbound-deliveries/combined-shippings/ ）。
2. 伝票に「同梱処理中」表示が出る場合がある（seen：FAQ題名 https://support.logiless.com/faq/4296/ ）。
3. 自動同梱の有無は unknown（API出荷伝票に combined_shipping フラグはある：https://app2.logiless.com/developer/documents/interface/outbound_delivery ）。

## F4 キャンセル
1. 出荷待ちまでなら受注・明細をキャンセル可。キャンセル取消（再有効化）も可（seen：https://support.logiless.com/merchant/order-management/ ）。
2. 出荷作業中以降は受注から編集・キャンセル不可（seen：早見表）。
3. 作業中の伝票を止めるには、オペレーターが「出荷待ちに戻す」→確認待ちに変更→マーチャントがアクションセンターから受注をキャンセル（seen：https://support.logiless.com/faq/6920/ ）。
4. 出荷済みの取消はテスト・誤操作用。返送品は売上返品で処理（seen：同上）。
5. 口コミ：キャンセルは都度手作業（seen：https://boxil.jp/service/12205/reviews/ ）。

## F5 入荷（仕入）
1. マーチャントが入荷予定伝票を登録（画面・CSV・API）。カテゴリ・仕入先・倉庫・明細（予定日・ロット・期限）（seen：https://app2.logiless.com/developer/documents/interface/inbound_delivery ）。
2. 倉庫がデバイスで入荷検品（予定照合、予定外品追加、過剰入荷可否は設定）（seen：https://www.logiless.com/operator/features/option/ ）。
3. 入荷（Receipt）→入庫（PutAway）の2段。入庫しないと「入庫待ち」に残り、フリー在庫・保管中が増えない（seen：在庫操作区分 https://app2.logiless.com/developer/documents/type/transaction_type 、FAQ題名「入荷と入庫の違い」「入荷後にフリー在庫が増えない」https://support.logiless.com/ ）。

## F6 返品
1. 倉庫で受取拒否・返品を記録→引当不可ロケーションへ（seen：https://www.logiless.com/operator/features/option/ ）。
2. マーチャントへ自動通知→売上返品を承認（返金／交換）（seen：https://support.logiless.com/merchant/function-list/ , https://app2.logiless.com/developer/documents/interface/sales_return ）。
3. 交換時に新しい受注を作る動きは unknown。

## F7 在庫連携（モールへ）
1. 倉庫の在庫変動はLOGILESSにリアルタイム反映（seen：https://www.logiless.com/features/link-inventory/ ）。
2. フリー在庫が変わった商品だけ、商品対応表の設定（予備・割当率・上限下限）を通してモールへ送る。10〜20分に1回（seen：https://support.logiless.com/faq/5064/ ）。
3. 計算式（例：送信数＝min(上限, max(下限, (フリー在庫−予備)×割当率))）は公開されていない（unknown）。

## F8 入金消込（銀行振込）
1. 受注は入金待ち（seen）。2. 銀行CSVを取込→購入者名・金額で突合→不一致は候補提示（seen：https://support.logiless.com/merchant/function-list/ ）。3. 入金済みになると引当・出荷へ進む（inferred）。
