# CROSS MALL 主要フロー（flows）

取得日：2026-12-24。画面IDは screens.md。状態：seen／inferred。

## F1 導入〜受信開始（初期設定）
1. ログイン・担当者作成（CM-S31、権限グループ CM-S32）— seen（https://support.crossmall.jp/ja/articles/cm41560715968537-400445dd）
2. 店舗の接続設定（API鍵・SFTPなど、店舗ごと。CM-S34）— seen（はじめてのCROSS MALL「STEP 3」記事群、モール約35種）
3. 名称マスタに支払方法・配送方法を登録（モール管理画面の名称と完全一致）→配送便・配送時間帯→配送便変換（CM-S29/S30）— seen（https://support.crossmall.jp/ja/articles/cm42056292790553-3334a08c）
4. 処理開始前の注文を自動で「完了」へ逃がす自動処理を作る（CM-S19）— seen（https://support.crossmall.jp/ja/articles/cm49919742266777-050a1c20）
5. 商品未登録のうちは「注文取込時の商品特定：しない」— seen（https://support.crossmall.jp/ja/articles/cm42356909304089-6d49672d）
6. 【CSV処理＞サービス開始/停止】で注文データ受信を開始（CM-S41）— seen（https://support.crossmall.jp/ja/articles/cm42365159769241-26de08c3）
7. 並行して商品データを標準商品→店舗商品→在庫→在庫連携ON→一括在庫送信の順に整える（F5）

設計上の特徴：アイルが申込後に顧客の商品データを預かってコード整合性をチェックし、専任担当が稼働まで伴走する前提（https://cross-mall.jp/support/index.html、https://cross-mall.jp/feature/flow.html）。

## F2 受注取込
```
モール/カート ─(約7分ごと)→ 取込処理
  ├─ 確定前 → 仮注文明細（在庫だけ引く）─確定→ 本注文
  ├─ 名称/商品が不一致 → 注文エラー情報（受注処理不可）─修正→ 再取込
  └─ 正常 → 自動処理（条件→処理）を上から適用
          → ブラック/リピーター判定、メール便判断、住所警告、在庫警告のマーク付与
          → 処理フェーズ「注文確認」または自動処理で指定したフェーズへ
          → 在庫を減算 → 在庫送信の対象に
```
- 取込間隔・仮注文・エラー：seen（https://support.crossmall.jp/ja/articles/cm21256332512665-5af88f88、https://support.crossmall.jp/ja/articles/cm54253606090777-d0c3797f、https://support.crossmall.jp/ja/articles/cm7669265140377-6f78a2a8）
- マーク付与のタイミングが「取込時」で、後から条件が変わっても付け直さない（メール便マーク、同梱判定）：seen（https://support.crossmall.jp/ja/articles/cm360044480334-bdc41cff、https://support.crossmall.jp/ja/articles/cm360055844393-26459655）
- 自動処理の評価順は登録順と推測：inferred

## F3 標準的な受注処理（初期フェーズ）
```
注文確認 →(サンクスメール)→ 入金待ち →(オーソリ/入金確認)→ 発送待ち
 → 発送作業中（分割/同梱、注文詳細CSV、ピッキング・納品書、送り状CSV）
 → 送り状発行ソフトで発行 → 配送番号CSVを注文伝票CSV連携で取込（発送日一律登録＋発送完了メール）
 → 発送完了 →(モールへ発送完了報告)→ 完了 →(保持期間後に自動削除)
分岐：予約（先日付）／キャンセル
```
seen（https://support.crossmall.jp/ja/articles/cm21256332512665-5af88f88）

## F4 自動化した受注処理（応用）
1. 取込前振り分け：自動処理で「確認事項なし」を発送OK（発送待ち）へ、備考ありなどを要確認へ。楽天は「注文確認」も自動化 — seen（https://support.crossmall.jp/ja/articles/cm33391757253657-afd6b9ec）
2. 取込後の追従：楽天は楽天ペイ設定（RMS通知ごとの条件・処理）、Yahoo!/au PAYは自動注文情報ステータス取得（成功→発送待ち、失敗→要確認） — seen（同上、https://support.crossmall.jp/ja/articles/cm4947077006617-3989d451）
3. 自動メール送信：フェーズ条件でメール分類ごとに送信（送信済みフラグで1回限り） — seen（https://support.crossmall.jp/ja/articles/cm45831876231065-1175b760）
4. 出荷後：対象フェーズに置いた注文の発送情報をモールへ自動登録し、結果（全て/一部/失敗）でフェーズ移動（楽天・Yahoo!・Amazon・au PAY・TikTok Shop） — seen（https://support.crossmall.jp/ja/articles/cm4912489443097-bec19ab2）
5. 外部倉庫：楽天物流/FBAマルチチャネル/WMSにAPIで出荷依頼→実績で配送番号・発送日登録、フェーズ移動、発送完了メール — seen（https://support.crossmall.jp/ja/articles/cm21256332512665-5af88f88、https://support.crossmall.jp/ja/articles/cm360049950174-42ed7033）

設計上の特徴：自動化の「設定」と「開始」を分けており、設定しただけでは動かない。公式は「失敗しない自動化」と表現（https://cross-mall.jp/function/auto.html）。

## F5 商品登録〜在庫連携
```
標準商品作成（画面/モールCSV/CM形式CSV）
 → 店舗商品作成（店舗ごと。画面/モールCSV/商品複製定義で他店舗からコピー）
 → 在庫数を標準商品に登録（店舗商品には持たない）
 →［モールに商品が無い場合］出品処理（画像・在庫連携ON・コントロールカラム更新のオプション）
 →［既にある場合］紐づけコードをモール側と一致させる
 → 在庫連携を「する」（店舗ごと）
 → 一括在庫送信（初回は必須）→ 以後は差分を約7分ごとに自動送信
```
seen（https://support.crossmall.jp/ja/articles/cm18913896220057-a679ae33、https://support.crossmall.jp/ja/articles/cm13162662614809-b4d35fad、https://support.crossmall.jp/ja/articles/cm360049513214-59dfb96b）

## F6 在庫送信値の決定（推定アルゴリズム）
```
base = 標準商品の在庫数（注文取込で減算、入荷・仕入で加算。マイナス可）
セット品の親なら base = min(構成品在庫 ÷ 構成数量)
if 在庫無制限: send = 9999
else:
  send = base − 確保在庫
  if 在庫配分パターンあり: send = 配分表[店舗][base]（上限超は base そのまま、割合範囲は base×%で端数処理）
  if send <= 0: send = 0（必ず送る）
if 在庫連携=する and send != 前回送信値: 送信
```
各要素はseen（https://support.crossmall.jp/ja/articles/cm6819846413849-e0801543、https://support.crossmall.jp/ja/articles/cm1500005001342-0b349ab5、https://support.crossmall.jp/ja/articles/cm6821683114393-785080a9、https://support.crossmall.jp/ja/articles/cm4409601774105-06028364）。確保在庫と配分パターンを併用した時の適用順は「親と構成品に設定した場合」記事があるが詳細未確認のため、上の順序は inferred。

## F7 在庫不足注文の引当（在庫確認）
1. 取込時に在庫不足→在庫警告マーク
2. 入荷・在庫修正
3. 一括処理で対象注文を選び「在庫確認」（チェック順＝優先順、一括選択なら古い注文順）または「在庫警告更新」（フェーズ指定）
4. 割当可能数＝現在庫＋在庫確認対象フェーズ内の注文数。割り当たった注文は警告が外れる
seen（https://support.crossmall.jp/ja/articles/cm900007130823-a84297b5）

## F8 キャンセル
- モール側でキャンセル（「在庫を戻さない」で）＋CROSS MALL側で管理区分「中止」（在庫戻す）またはフェーズを「キャンセル」へ。履歴不要なら伝票削除（在庫を戻す/戻さない） — seen（https://support.crossmall.jp/ja/articles/cm360044477974-e63e8280）
- 楽天の注文者キャンセル・楽天キャンセルは通知で取り込める — seen（https://support.crossmall.jp/ja/articles/cm21256332512665-5af88f88）
- 楽天物流に出荷依頼済みなら出荷情報も取り下げ — seen（https://support.crossmall.jp/ja/articles/cm360044477974-e63e8280）

## F9 同梱・分割
- 同梱：同梱検索パターン定義→同梱対象フェーズ設定→一括処理で「同梱対象」検索（若い管理番号が自動選択）→親を選び送料等調整→登録（親の番号に統一、親のフェーズへ）→解除可 — seen（https://support.crossmall.jp/ja/articles/cm50623440577561-8ae2075a）
- 分割：注文分割設定（複製項目）→かんたん/詳細分割→子伝票ごとに出荷。モールへの発送報告は配送番号を全部登録できない場合あり — seen（https://support.crossmall.jp/ja/articles/cm50624275158809-24ae3c71）

## F10 発注〜仕入
発注予定作成（発注点以下/取寄の受注数）→発注予定一覧→発注伝票に引当→発注書出力→入荷→仕入引当（仕入伝票、在庫加算。発注時加算の設定も可）— seen（https://support.crossmall.jp/ja/articles/cm4590177436057-ff5c899b、https://support.crossmall.jp/ja/articles/cm5148053606169-998ff892、https://support.crossmall.jp/ja/articles/cm5218830413593-9a57f5a7）

## F11 長期休業前の点検
楽天のSFTPパスワード（90日）・ライセンスキー、Yahoo!・au PAY・Qoo10の鍵の期限確認、Amazonのリードタイム変更。期限切れで受信・送信が止まる — seen（https://support.crossmall.jp/ja/articles/cm360048851573-3ed5ecb7）
