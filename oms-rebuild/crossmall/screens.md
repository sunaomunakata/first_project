# CROSS MALL 画面一覧（screens）

取得日：2026-12-24。画面名・メニュー位置はサポート記事に出てくる【大メニュー＞画面】表記から復元。管理画面はログインが要るため直接は見ていない。項目・操作は記事の手順説明から再構成（要約）。
状態：seen＝記事に画面名と操作が書かれている／inferred＝推測。

## メニュー構成（復元）

左メニューの大分類（記事内の表記から）：
- 注文登録（注文情報／注文エラー情報／仮注文明細）
- 注文処理（注文一括処理／注文伝票CSV連携／メール送信履歴／注文処理フェーズ移動履歴／ブラックリスト／リピーター設定／後払い与信結果取込み／楽天通知履歴／注文エラー情報）
- 自動処理（自動処理設定／配送設定）
- 自動注文連携（自動注文連携店舗一覧／自動処理 開始/停止）
- 自動メール送信（自動メール送信設定）
- 出品処理（商品一括処理／商品情報取込／商品情報出力／商品画像取込・登録／店舗カテゴリ登録／商品一括変更）
- マスタ登録（担当者情報／名称マスタ／配送便／メールアカウント／セット品／仕入先情報／基本属性／商品カテゴリ登録）
- 発注処理（発注予定作成／発注予定一覧／発注情報一覧（伝票）／発注情報一覧（明細））
- 仕入処理（仕入情報一覧（伝票）ほか）
- CSV処理（CSV定義／ダウンロード／アップロード／サービス開始/停止／商品属性CSV生成）
- システム管理（在庫数量変更履歴／在庫数量確認／送信CSV確認）
- システム設定（基本情報／店舗情報／処理フェーズ／権限設定／メール定型文／楽天ペイ設定／同梱検索パターン／注文分割設定／配送便変換／住所警告設定／在庫配分パターン／商品複製定義／ユーザーメニュー設定／Amazon危険物情報）
- 注文分析（日別注文／商品別ほか／滞留在庫）
- 楽天物流連携・FBA連携・ヤマトB2連携（オプション）
- 契約/オプション（仕様書ダウンロード、各種申請）

---

| ID | 画面名（メニュー） | 主な項目 | 主な操作 | 状態（空・エラー） | 根拠 | 出典 |
|---|---|---|---|---|---|---|
| CM-S01 | トップページ | お知らせ、注文エラー件数、仮注文の異常件数の警告 | 各画面へ遷移 | 「注文エラーが○件存在しています」「キャンセル/未存在の仮注文が○件」と警告表示 | seen | サポートサイト「トップページに『注文エラーが○○件…』」記事 ／ https://support.crossmall.jp/ja/articles/cm21256332512665-5af88f88 |
| CM-S02 | ログイン／2要素認証 | ログインID（メール）、パスワード、認証コード、バックアップコード | ログイン、コード再送、パスワード再発行 | コード3回失敗でログイン画面へ戻る。未許可IPはログイン不可 | seen | https://support.crossmall.jp/ja/articles/cm40857506995481-5b9bf4de ／ https://support.crossmall.jp/ja/articles/cm59b5441f-59b5441f |
| CM-S03 | 注文処理＞注文一括処理（受注一覧・中核画面） | 検索条件（処理フェーズ、店舗、リピーター、メール便、同梱対象など、「注文詳細BOX」で詳細条件）、最大件数（〜1000）、一覧列（管理番号、注文者氏名、在庫警告、メール便マーク、付箋、一言メモ、配送便、備考、リンク等） | 検索、お気に入り条件呼出、列情報登録、チェック選択→下部メニュー：一括処理（帳票・送り状・メール・フェーズ移動）、同梱処理、同梱解除、注文分割、在庫確認、在庫警告更新、注文連携用CSV、一括項目変更 | 0件時は空一覧（inferred）。在庫不足は在庫警告マーク、住所不備は住所警告マーク | seen | https://support.crossmall.jp/ja/articles/cm900007130823-a84297b5 ／ https://support.crossmall.jp/ja/articles/cm50623440577561-8ae2075a ／ https://support.crossmall.jp/ja/articles/cm50624275158809-24ae3c71 ／ https://support.crossmall.jp/ja/articles/cma143fdae-a143fdae |
| CM-S04 | 注文個別確認（一括処理で注文者氏名をクリック） | 注文者・届け先・明細、管理区分（通常/中止/保留）、処理状況（フェーズ）、フラグ/メール送信済みチェック、メール追加文、リピーター判定 | 管理区分変更、メール追加文登録、個別メール送信、更新 | — | seen | https://support.crossmall.jp/ja/articles/cm360044477974-e63e8280 ／ https://support.crossmall.jp/ja/articles/cm4403275747225-1ed1784e ／ https://support.crossmall.jp/ja/articles/cm45831876231065-1175b760 |
| CM-S05 | 注文情報編集（一括処理で管理番号をクリック） | 金額欄（小計・消費税・送料・代引料・手数料1/2・ポイント・クーポン）、注文備考タブ、同梱伝票、構成品情報 | 金額・明細・住所の編集、更新 | 楽天注文の金額変更はAPIで戻せず二重修正が必要 | seen | https://support.crossmall.jp/ja/articles/cm360051099493-2deb47b7 ／ https://support.crossmall.jp/ja/articles/cm50623440577561-8ae2075a ／ https://support.crossmall.jp/ja/articles/cm50624275158809-24ae3c71 |
| CM-S06 | 一括処理ダイアログ | ＜出力関連＞ピッキング（PDF/CSV、商品計の有無）、納品書、受注票、送り状CSV（配送便別/会社別）、メール分類・定型文選択、フェーズ移動先 | 出力、送信、移動 | — | seen | https://support.crossmall.jp/ja/articles/cm360044547914-bd175fab ／ https://support.crossmall.jp/ja/articles/cm360040552534-b0d5332a ／ https://support.crossmall.jp/ja/articles/cm4402448374297-9aba0da6 |
| CM-S07 | 同梱処理画面 | 候補注文、親注文の選択、送料・手数料・注文備考 | 親選択、調整、登録 | 分割済み注文は同梱不可 | seen | https://support.crossmall.jp/ja/articles/cm50623440577561-8ae2075a |
| CM-S08 | 注文分割画面（かんたん/詳細） | 明細ごとの伝票番号プルダウン、分割詳細タブ（送料・手数料） | 伝票情報設定、注文分割 | かんたん分割は5明細まで。元に戻せない | seen | https://support.crossmall.jp/ja/articles/cm50624275158809-24ae3c71 |
| CM-S09 | 注文登録＞注文情報 | 注文検索、一覧 | 新規登録（手入力）、注文複製、削除（在庫を戻す/戻さない選択） | 必須未入力でエラー（inferred） | seen | https://support.crossmall.jp/ja/articles/cm360011282274-990433bc ／ https://support.crossmall.jp/ja/articles/cm360044477974-e63e8280 |
| CM-S10 | 注文新規登録 | 店舗、注文番号、注文日時、注文者氏名、商品（虫眼鏡で商品検索）、属性、項目選択肢 | 登録（この時点で在庫を引く） | 手入力用店舗は事前申請が必要 | seen | https://support.crossmall.jp/ja/articles/cm360011282274-990433bc |
| CM-S11 | 注文登録＞注文エラー情報 | エラー内容（SKU不一致、マスタ未登録など）、注文 | 再取込、削除 | ここにある注文は受注処理不可 | seen | https://support.crossmall.jp/ja/articles/cm7669265140377-6f78a2a8 |
| CM-S12 | 注文登録＞仮注文明細 | 仮注文、ステータス（キャンセル/未存在など） | 削除 | キャンセル/未存在が残ると売り損じの原因 | seen | https://support.crossmall.jp/ja/articles/cm13162662614809-b4d35fad ／ https://support.crossmall.jp/ja/articles/cm54253606090777-d0c3797f |
| CM-S13 | 注文処理＞注文伝票CSV連携 | CSVファイル、列名パターン（管理番号/注文番号/配送番号の列名と初期値）、一律発送日、続けて送るメール | アップロード | 列名が見つからない場合「○○用カラムが存在していません」 | seen | https://support.crossmall.jp/ja/articles/cm60753764585753-7c8945b4 ／ https://support.crossmall.jp/ja/articles/cm4409849427737-eb6c7fc9 |
| CM-S14 | 注文処理＞メール送信履歴 | 送信日時、宛先、結果（未送信エラー） | 参照 | 履歴は1週間。未送信でも送信済みフラグは付く | seen | https://support.crossmall.jp/ja/articles/cm21256332512665-5af88f88 ／ https://support.crossmall.jp/ja/articles/cm360013284254-9b221210 |
| CM-S15 | 注文処理＞注文処理フェーズ移動履歴 | 日時、注文、移動元/先、担当者（inferred） | 検索 | 過去30日分のみ | seen | https://support.crossmall.jp/ja/articles/cm4406026923801-3132ff73 |
| CM-S16 | 注文処理＞ブラックリスト | 種別（ブラック/要注意）、氏名、住所、メール、電話 | 検索、新規登録 | — | seen | https://support.crossmall.jp/ja/articles/cm360048125193-0cfc8e16 |
| CM-S17 | 注文処理＞リピーター設定 | 判定区分（ブラック/ブラック候補/要注意/リピーター/リピーター候補）ごとの一致条件行 | 行追加、更新 | 設定前の注文や手入力注文は判定対象外 | seen | https://support.crossmall.jp/ja/articles/cm360048125193-0cfc8e16 |
| CM-S18 | 注文処理＞後払い与信結果取込み | 与信結果CSV | 取込 | 列不足時「顧客請求額列が見つからない」エラー | seen | https://support.crossmall.jp/ja/articles/cm360061818053-ed360751 ／ https://support.crossmall.jp/ja/articles/cm360060547034-9e3527c9 |
| CM-S19 | 自動処理＞自動処理設定 | 名称、メモ、条件設定（▼条件候補：店舗・SKU・住所・金額・備考…）、処理設定（▼処理候補：処理フェーズ・配送便・一言メモ・明細追加…）、使用チェック、並び順 | 新規登録、シミュレーション、更新 | 設定誤りは大きなトラブルになると注意書き | seen | https://support.crossmall.jp/ja/articles/cm49919742266777-050a1c20 ／ https://support.crossmall.jp/ja/articles/cm360059780893-e73278a8 |
| CM-S20 | 自動注文連携＞自動注文連携店舗一覧（店舗別設定） | 自動注文情報ステータス取得（対象フェーズ、成功時/失敗時の移動先、決済ステータス選択）、自動発送情報登録（対象フェーズ、登録済み全て/一部/失敗の移動先） | 追加、更新 | 設定しただけでは動かない（開始/停止画面で開始が必要） | seen | https://support.crossmall.jp/ja/articles/cm33391757253657-afd6b9ec ／ https://support.crossmall.jp/ja/articles/cm4912489443097-bec19ab2 |
| CM-S21 | 自動注文連携＞自動処理 開始/停止 | 店舗×自動処理の状態 | 開始、停止 | 前回処理から15分経過で次回実行 | seen | https://support.crossmall.jp/ja/articles/cm4912489443097-bec19ab2 |
| CM-S22 | 自動メール送信＞自動メール送信設定 | メール分類（①〜⑥）ごとに最大10件：対象処理フェーズ、条件、定型文 | 新規登録、更新 | 完了フェーズや自動連携の対象フェーズは指定不可 | seen | https://support.crossmall.jp/ja/articles/cm45831876231065-1175b760 |
| CM-S23 | 出品処理＞商品一括処理（商品一覧・中核画面） | 編集対象（標準／各店舗）、検索条件、最大1000件、一覧列（画像・商品番号・倉庫指定・最終出品日時等） | 検索、商品詳細へ、一括在庫送信、一括在庫連携、出品処理（画像/在庫連携/コントロールカラムのオプション）、ダウンロード | 出品処理中の商品は「出品処理中です。更新不可」 | seen | https://support.crossmall.jp/ja/articles/cm4461125463577-1ef3775a ／ https://support.crossmall.jp/ja/articles/cm360050863033-ea27e2ea ／ https://support.crossmall.jp/ja/articles/cma143fdae-a143fdae |
| CM-S24 | 標準商品情報詳細・編集 | 商品コード、商品名、属性グループ、カテゴリ、単価（定価/売上/仕入/原価）、税区分、在庫管理区分、在庫配分パターン、仕入先、棚番、品目、メール便、店舗別在庫連携 | 更新、SKU編集へ | 在庫連携欄が無い＝店舗商品が1つも無い | seen | https://support.crossmall.jp/ja/articles/cm360050864893-c1df085a ／ https://support.crossmall.jp/ja/articles/cm13162662614809-b4d35fad |
| CM-S25 | SKU情報編集 | 情報設定（商品毎/SKU毎）、確保在庫、在庫無制限、JAN、発注点・ロット（inferred） | 登録 | — | seen | https://support.crossmall.jp/ja/articles/cm6819846413849-e0801543 ／ https://support.crossmall.jp/ja/articles/cm6821683114393-785080a9 |
| CM-S26 | 店舗別詳細編集（店舗商品） | モール固有項目、コントロールカラム、店舗カテゴリ、画像、プレビュー | 更新、プレビュー | 必須不足は「必要な情報が登録されていないため…」 | seen | https://support.crossmall.jp/ja/articles/cm15698227289497-cdfec681 ／ https://support.crossmall.jp/ja/articles/cm15693747377177-2c733d1d |
| CM-S27 | 出品処理＞商品情報取込 | 取込CSVの種類（モールCSV等）、対象店舗 | 取込 | 列名誤りなどエラー別対処表あり | seen | サポートサイト「【出品処理＞商品情報取込】で取り込むCSVデータの種類」記事 |
| CM-S28 | マスタ登録＞セット品 | 親商品、構成品、構成数量（〜9999） | 行追加、登録 | 登録だけでは在庫送信されない | seen | https://support.crossmall.jp/ja/articles/cm4409601774105-06028364 |
| CM-S29 | マスタ登録＞名称マスタ | 種別プルダウン（支払方法・配送方法・商品サブカテゴリ等）、名称 | 登録、名称変更 | 注文の名称と完全一致しないと注文エラー | seen | https://support.crossmall.jp/ja/articles/cm42056292790553-3334a08c |
| CM-S30 | マスタ登録＞配送便／システム設定＞配送便変換 | 配送便・配送時間帯コード／配送方法×支払方法（×郵便番号・都道府県）→配送便 | 新規登録 | — | seen | https://support.crossmall.jp/ja/articles/cm5858333195929-f67f7fca |
| CM-S31 | マスタ登録＞担当者情報 | 氏名、メール（ログインID）、パスワード、権限グループ、2要素認証設定 | 新規登録（管理者のみ）、編集 | — | seen | https://support.crossmall.jp/ja/articles/cm360051005954-bfe9aa59 |
| CM-S32 | システム設定＞権限設定 | 権限グループ、メニューごとの更新/参照/なし | 登録、更新 | 変更は再ログイン後に反映 | seen | https://support.crossmall.jp/ja/articles/cm360051005954-bfe9aa59 ／ https://support.crossmall.jp/ja/articles/cm6255690422553-94ceec6b |
| CM-S33 | システム設定＞処理フェーズ | フェーズ一覧（ドラッグで並べ替え）、フェーズ設定（名称、処理済、メール分類、発送日設定、同梱、在庫確認、発注予定） | 登録、更新、削除 | 追加・削除は受信停止が必要。注文が残るフェーズは削除不可 | seen | https://support.crossmall.jp/ja/articles/cm360058130473-d28c6b42 |
| CM-S34 | システム設定＞店舗情報 | 店舗ごとの接続情報（API鍵・SFTP等）、注文設定（商品特定・属性名確認）、取引オプション設定、在庫送信方法、画像フォルダ | 接続確認、編集、更新 | 「正常に接続しました」表示。期限切れで受信・送信停止 | seen | https://support.crossmall.jp/ja/articles/cm42356909304089-6d49672d ／ https://support.crossmall.jp/ja/articles/cm360048851573-3ed5ecb7 |
| CM-S35 | システム設定＞基本情報 | 会社情報、帳票出力設定（ピッキングのコード出力等）、在庫警告メール閾値、ラベル（商品Mark）、メール通知、API認証鍵（伏字） | 編集、更新 | — | seen | https://support.crossmall.jp/ja/articles/cm360044547914-bd175fab ／ https://support.crossmall.jp/ja/articles/cm360060001273-e52571bf ／ https://support.crossmall.jp/ja/articles/cm900006472343-8f4344c9 |
| CM-S36 | システム設定＞同梱検索パターン | 注文者・届け先・注文情報・商品情報の項目チェック、項目内AND/OR | 更新 | — | seen | https://support.crossmall.jp/ja/articles/cm50623440577561-8ae2075a |
| CM-S37 | システム設定＞在庫配分パターン | コード、名称、設定上限、配分率開始在庫数、端数処理、配分表（店舗×在庫数） | 登録、設定変更、反映、在庫配分更新 | 上限を下げると超過列がクリア。列は50まで | seen | https://support.crossmall.jp/ja/articles/cm1500005001342-0b349ab5 |
| CM-S38 | システム設定＞商品複製定義 | 複製元店舗、複製先店舗、処理モード（1から/標準設定）、6カテゴリの項目対応表、置換設定 | 新規登録、行追加、選択行削除 | 上の行から順に適用（同じ先項目は下の行が勝つ） | seen | https://support.crossmall.jp/ja/articles/cm360050076674-282190ed |
| CM-S39 | システム設定＞楽天ペイ設定 | 通知種別（発送指示・キャンセル・支払方法変更等）ごとの条件と処理 | 更新 | 設定直後の取込分から適用 | seen | https://support.crossmall.jp/ja/articles/cm4947077006617-3989d451 |
| CM-S40 | CSV処理＞CSV定義／ダウンロード／アップロード | 種別（商品情報・SKU情報・在庫情報・注文詳細ほか）、定義名、候補→出力対象の列移動 | 定義登録、CSVファイル生成、ダウンロード履歴、アップロード | 結果はログインID宛てメール | seen | https://support.crossmall.jp/ja/articles/cm6819846413849-e0801543 |
| CM-S41 | CSV処理＞サービス開始/停止 | 店舗×（注文データ受信・在庫データ送信）の状態（開始/開始中/停止中/停止） | 開始、停止 | 状態遷移に十数分 | seen | https://support.crossmall.jp/ja/articles/cm42365159769241-26de08c3 |
| CM-S42 | システム管理＞在庫数量変更履歴 | 対象（CM/FBA）、更新者、メニュー、画面、処理、注文番号、親商品コード | 検索 | 6か月分のみ、ダウンロード不可 | seen | https://support.crossmall.jp/ja/articles/cm360050144614-dae96a6e |
| CM-S43 | システム管理＞在庫数量確認 | 在庫数量条件（0/発注点/確保在庫/直接入力）、最終更新日 | 検索、ダウンロード（300件ずつ） | — | seen | https://support.crossmall.jp/ja/articles/cm360050144614-dae96a6e |
| CM-S44 | 注文分析＞日別注文 | 集計基準（注文日/発送日）、期間（1か月以内）、端末・店舗・送料・支払方法・商品名・配送便・フェーズ | 検索 | 1か月超は分割検索 | seen | https://support.crossmall.jp/ja/articles/cm360020346594-931bc7cf |
| CM-S45 | 発注処理＞発注予定作成／発注予定一覧 | 仕入先、対象商品、必要数 | データ作成、発注伝票へ引当 | — | seen | https://support.crossmall.jp/ja/articles/cm5148053606169-998ff892 ／ https://support.crossmall.jp/ja/articles/cm5207629116697-f38b7e9a |
| CM-S46 | 発注処理＞発注情報一覧（伝票/明細） | 発注伝票、仕入先、数量、仕入単価 | 仕入引当、発注書出力 | — | seen | https://support.crossmall.jp/ja/articles/cm5218830413593-9a57f5a7 ／ https://support.crossmall.jp/ja/articles/cm5208781773081-aab4882b |
| CM-S47 | 楽天物流連携＞出荷情報 | 出荷情報、送信状況（送信エラー等）、庫内備考 | 出荷依頼、取り下げ、削除、出荷実績確認 | 在庫不足で出荷不可 | seen | https://support.crossmall.jp/ja/articles/cm360049950174-42ed7033 |
| CM-S48 | 契約/オプション＞仕様書ダウンロード | API仕様書 | ダウンロード | 「参照」権限では不可 | seen | https://support.crossmall.jp/ja/articles/cm6255690422553-94ceec6b |
| CM-S49 | チャットウィジェット | 種別、AI/オペレーター選択 | 質問 | オペレーターは平日のみ | seen | https://support.crossmall.jp/ja/articles/cm43201150000153-9f0e96e3 |

---
集計：画面 49（すべて記事の記述から復元。画面キャプチャは転載していない）
