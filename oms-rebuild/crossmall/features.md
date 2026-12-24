# CROSS MALL 機能一覧（features）

取得日：2026-12-24　対象：CROSS MALL（株式会社アイル）
状態：seen＝公開ページで確認／inferred＝公開情報からの推測／unknown＝不明
出典URLは sources.md に一覧あり。

前提の用語（CROSS MALL固有）
- 標準商品：全店舗共通の土台の商品データ。在庫数はここだけに持つ。
- 店舗商品：モール/カートごとの商品データ。標準商品にぶら下がる。
- 処理フェーズ：受注ステータスのこと。数・名前は自由に変えられる。
- 仮注文明細：確定前の注文を、在庫だけ先に引いておく置き場。
- 諸口（しょくち）：店舗商品と紐づかなかった注文明細行。在庫は引かれない。

---

## A 受注取込

| 機能名 | 説明 | 状態 | 出典 |
|---|---|---|---|
| 定期自動取込 | 店舗ごとに約7分間隔でモール/カートから注文を自動取込。件数が多いと7分を超える | seen | https://support.crossmall.jp/ja/articles/cm21256332512665-5af88f88 ／ https://support.crossmall.jp/ja/articles/cm42365159769241-26de08c3 |
| 注文データ受信の開始/停止 | 【CSV処理＞サービス開始/停止】で「注文データ受信」「在庫データ送信」を店舗連携ごとに開始・停止。状態は開始中→開始のように遷移し、十数分かかる | seen | https://support.crossmall.jp/ja/articles/cm42365159769241-26de08c3 ／ https://support.crossmall.jp/ja/articles/cm360058130473-d28c6b42 |
| サービス停止が必要な設定のガード | 処理フェーズ・送信メールアカウント・納品書/領収書・注文備考初期値の変更は、受信（・送信）サービスを止めてから行う運用 | seen | https://support.crossmall.jp/ja/articles/cm50629184513049-5b685a68 |
| 注文エラー一覧と再取込 | 取込時に整合しない注文は【注文登録＞注文エラー情報】に溜まり、受注処理不可。原因修正後に「再取込」。トップページにも件数表示 | seen | https://support.crossmall.jp/ja/articles/cm7669265140377-6f78a2a8 ／ https://support.crossmall.jp/ja/articles/cm21256332512665-5af88f88 |
| 注文エラーの種類（約23種） | SKUコード/店舗商品コード不一致、支払方法・配送方法・配送便・配送時間が名称マスタに無い、二重注文番号、桁数超過、金額合計不一致、消費税率混在、送料未確定、複数届け先非対応など | seen | サポートサイト「受注管理/注文エラー」カテゴリ（例 https://support.crossmall.jp/ja/articles/cm360049461434-d53ea529 ／ https://support.crossmall.jp/ja/articles/cm360050218333-7e0efbe4） |
| 仮注文明細 | 確定前の注文（Amazonの未確定、TikTok Shopの1時間キャンセル可能期間、メルカリShopsの支払待ち、makeshopの仮注文、LINEギフト等）を仮注文として取り込み在庫だけ先に引く。確定で本注文化。キャンセル/未存在になったものは手動削除が必要 | seen | https://support.crossmall.jp/ja/articles/cm54253606090777-d0c3797f ／ https://support.crossmall.jp/ja/articles/cm54297047037593-c38c3117 |
| 名称マスタとの完全一致チェック | 注文の支払方法・配送方法名がマスタと完全一致しないとエラー。「支払方法変換」で似た名称を寄せられる | seen | https://support.crossmall.jp/ja/articles/cm42056292790553-3334a08c |
| 配送便変換 | 支払方法×配送方法（任意で郵便番号・都道府県）の組合せから実際の配送便（送り状種別）を自動決定 | seen | https://support.crossmall.jp/ja/articles/cm5858333195929-f67f7fca ／ https://support.crossmall.jp/ja/articles/cm42056292790553-3334a08c |
| 注文取込時の商品特定ON/OFF | 店舗ごとに「注文取込時の商品特定」「属性名確認」を「しない」にでき、未登録商品でも取込可（諸口扱い、在庫は引かれない） | seen | https://support.crossmall.jp/ja/articles/cm42356909304089-6d49672d ／ https://support.crossmall.jp/ja/articles/cm1500001369342-d53fd772 |
| 手入力での注文登録 | 電話・FAX注文を画面から登録。必須は店舗・注文番号・注文日時・注文者氏名・商品。登録時点で在庫を引く | seen | https://support.crossmall.jp/ja/articles/cm360011282274-990433bc |
| 注文複製 | 既存注文をコピーして新規注文を作成 | seen | https://support.crossmall.jp/ja/articles/cm360020905454-d06829d6 |
| 注文CSV一括登録 | 注文情報を1からCSVで登録できる | seen | サポートサイト「注文情報を1からCSVで登録するには？」 |
| 電話番号の置換・クーポン/割引取込 | 「+81」始まりの電話番号置換、各モールのクーポン・割引の取込ルール | seen | サポートサイト「受注管理/注文取り込み設定」カテゴリ |
| メール受信型の取込 | 一部店舗は受信方法「メール」で注文を取り込む | seen | サポートサイト「【受信方法：メール】店舗の注文が取り込まれない」 |
| 特殊注文の取込 | 予約注文（楽天は事前の予約注文情報取得が必要）、定期購入・頒布会、ソーシャルギフト（住所マスク）、置き配情報、Amazon FBA注文の取込 | seen | https://support.crossmall.jp/ja/articles/cm4403668115609-d11037e9 ／ https://support.crossmall.jp/ja/articles/cm360051831193-3b0efb4b ／ https://support.crossmall.jp/ja/articles/cm55944624904729-39a62c45 ／ https://support.crossmall.jp/ja/articles/cm4415618197401-e13aeb67 |

## B 受注処理

| 機能名 | 説明 | 状態 | 出典 |
|---|---|---|---|
| 処理フェーズ（自由定義のステータス） | 初期値は注文確認・入金待ち・発送待ち・発送作業中・予約・発送完了・キャンセル・完了の8つ。追加・削除・名称変更・並べ替え（ドラッグ）可、登録数は無制限 | seen | https://support.crossmall.jp/ja/articles/cm21256332512665-5af88f88 ／ https://support.crossmall.jp/ja/articles/cm360058130473-d28c6b42 |
| フェーズ属性 | フェーズごとに「処理済（以後発送しない）」「メール分類初期値」「発送日設定（必須/任意）」「同梱検索対象」「在庫確認対象」「発注予定対象」を持つ。在庫計算と連動 | seen | https://support.crossmall.jp/ja/articles/cm360058130473-d28c6b42 |
| フェーズ移動（単件/一括）と移動履歴 | 注文単位でも、支払条件などで絞り込んで一括でも移動。【注文処理＞注文処理フェーズ移動履歴】で過去30日分の履歴 | seen | https://cross-mall.jp/function/order.html ／ https://support.crossmall.jp/ja/articles/cm4406026923801-3132ff73 |
| 注文自動処理（ルールエンジン） | 【自動処理＞自動処理設定】で「条件」と「処理」を定義し、取込時に注文を編集。条件例：店舗・SKU・届け先住所・金額・備考有無。処理例：フェーズ移動、配送便変更、一言メモ追記、明細追加、付箋付与。使用チェックで有効化、シミュレーション機能あり | seen | https://support.crossmall.jp/ja/articles/cm360059780893-e73278a8 ／ https://support.crossmall.jp/ja/articles/cm49919742266777-050a1c20 |
| 自動処理の設定例テンプレ | 「すぐ発送できる注文を発送OKへ」「離島注文の配送便変更」「当日出荷/あすつくの発送日・配送希望日自動設定」「合計○円以上でプレゼント明細追加」「発送場所が異なる商品の混在判定」「確認内容を一言メモへ」 | seen | https://support.crossmall.jp/ja/articles/cm360055844393-26459655 ／ https://support.crossmall.jp/ja/articles/cm360054057094-d593d738 ／ https://support.crossmall.jp/ja/articles/cm4417220363417-566de6ee ／ https://support.crossmall.jp/ja/articles/cm360054056434-ec2d7749 ／ https://support.crossmall.jp/ja/articles/cm360055840913-4575f511 |
| 取込後のステータス自動追従（楽天） | 【システム設定＞楽天ペイ設定】で、RMS側の通知（発送指示、キャンセル、支払方法変更等）ごとに条件と処理を指定し自動でフェーズ移動 | seen | https://support.crossmall.jp/ja/articles/cm4947077006617-3989d451 ／ https://support.crossmall.jp/ja/articles/cm21388410680217-d2ba6dc8 |
| 取込後のステータス自動追従（Yahoo!・au PAY） | 【自動注文連携＞自動注文連携店舗一覧】で決済/受注ステータスを自動取得し、成功時・失敗時の移動先フェーズへ自動移動。【自動処理 開始/停止】で別途起動 | seen | https://support.crossmall.jp/ja/articles/cm33391757253657-afd6b9ec ／ https://support.crossmall.jp/ja/articles/cm7437206039321-e55faa17 |
| 楽天「注文確認」の代行 | CROSS MALLからRMSの注文確認（決済開始の報告）を実行。自動化も可 | seen | https://support.crossmall.jp/ja/articles/cm26018654302489-8304b1ac |
| 同梱（検索パターン＋処理＋解除） | 【システム設定＞同梱検索パターン】で一致項目（注文者・届け先・注文情報・商品のAND/OR）を定義→一括処理画面で「同梱対象」検索→親注文を選び送料等を調整して同梱。解除で子は元フェーズに戻る | seen | https://support.crossmall.jp/ja/articles/cm50623440577561-8ae2075a |
| 注文分割 | かんたん分割（1明細1伝票、5明細まで）と詳細分割（明細ごとに伝票番号指定）。分割時に複製する項目を【システム設定＞注文分割設定】で指定。分割後は同梱不可・元に戻せない | seen | https://support.crossmall.jp/ja/articles/cm50624275158809-24ae3c71 |
| キャンセル（管理区分） | 注文の管理区分を「中止」（在庫を戻す）「保留」（戻さない）に変えて履歴を残す方法と、伝票削除（在庫を戻す/戻さない選択）の2通り | seen | https://support.crossmall.jp/ja/articles/cm360044477974-e63e8280 |
| モールへのキャンセル非連動 | CROSS MALLでキャンセルしてもモール側は自動キャンセルされない（楽天の注文者/楽天キャンセル通知の取込は可） | seen | https://support.crossmall.jp/ja/articles/cm360044547114-a55df393 ／ https://support.crossmall.jp/ja/articles/cm21256332512665-5af88f88 |
| 一括項目変更 | 複数注文の配送便・送料・手数料・配送希望日・時間帯・発送日・付箋・一言メモ・支払/配送方法・備考・配送番号などを一括変更 | seen | https://support.crossmall.jp/ja/articles/cm360061899653-47f05368 |
| 在庫警告と在庫確認（引当） | 注文時に在庫不足なら在庫警告マーク。入荷後「在庫確認」（注文指定、チェック順に割当）か「在庫警告更新」（フェーズ指定）で出荷可能な注文の警告を外す。割当可能数＝現在庫＋対象フェーズ内の注文数 | seen | https://support.crossmall.jp/ja/articles/cm900007130823-a84297b5 |
| 住所警告 | 日本郵便の住所マスタと照合し、不一致・番地漏れに警告マーク。表記揺れは【システム設定＞住所警告設定】で調整 | seen | https://support.crossmall.jp/ja/articles/cm1500004423742-988a9be8 |
| メール便判断 | 取込時に配送便・支払方法・商品種類数・商品のメール便可否・同梱可能数の5条件で「候補」「警告」マークを付与 | seen | https://support.crossmall.jp/ja/articles/cm360044480334-bdc41cff |
| 付箋・一言メモ・フラグ | 注文に色付き付箋や一言メモを付け、自動処理からも付与可 | seen | https://cross-mall.jp/function/auto.html ／ https://support.crossmall.jp/ja/articles/cm360061899653-47f05368 |
| 検索条件のお気に入り | 注文一括処理・商品一括処理で検索条件を番号付きで保存し既定に設定 | seen | https://support.crossmall.jp/ja/articles/cm360048538754-816ec73d |
| 一覧の列カスタマイズ | 「列情報登録」で列の表示/非表示・並び順・固定列を保存。最大表示件数1000件 | seen | https://support.crossmall.jp/ja/articles/cma143fdae-a143fdae ／ https://support.crossmall.jp/ja/articles/cm36956089668121-f9f78da9 |
| メール個別/一括送信 | 一覧で注文を選びメール分類・定型文を選んで一括送信。個別画面から単件送信。送信履歴は1週間保持 | seen | https://support.crossmall.jp/ja/articles/cm4402448374297-9aba0da6 ／ https://support.crossmall.jp/ja/articles/cm39118093202457-06db7897 ／ https://support.crossmall.jp/ja/articles/cm21256332512665-5af88f88 |
| 自動メール送信 | 【自動メール送信＞自動メール送信設定】でメール分類ごとに最大10件の条件（処理フェーズ等）と定型文を登録。メール分類ごとの送信済みフラグで二重送信防止 | seen | https://support.crossmall.jp/ja/articles/cm45831876231065-1175b760 |
| メール定型文・メール追加文 | 【システム設定＞メール定型文】で分類別テンプレ。注文ごとに「メール追加文」を差し込み可。送信は自社のメールアカウント（SMTP。Microsoftアカウント対応記事あり） | seen | https://support.crossmall.jp/ja/articles/cm4403275747225-1ed1784e ／ サポートサイト「送信メールアカウントの登録について」 |
| メール非対応モール | LINEギフト・&mall・ZOZOTOWN・Instagram・メルカリShops・SHOPLIST・TikTok Shopは注文者メールが取れず自動送信対象外 | seen | https://support.crossmall.jp/ja/articles/cm45831876231065-1175b760 |
| 購入者マイページ | フェーズ追加時に「購入者マイページの設定を追加」と促される。注文者向けの状況確認ページと推測 | inferred | https://support.crossmall.jp/ja/articles/cm360058130473-d28c6b42 |

## C 在庫連携

| 機能名 | 説明 | 状態 | 出典 |
|---|---|---|---|
| 自動在庫送信 | 約7分間隔。店舗ごとに「在庫連携：する」で、かつ在庫変動があり前回送信値と差がある時だけ送る差分方式。0以下になったら必ず0を送る | seen | https://support.crossmall.jp/ja/articles/cm13162662614809-b4d35fad |
| 店舗別の在庫連携ON/OFF | 標準商品×店舗ごとに「在庫連携 する/しない」。新規は「しない」が初期値。一括変更あり | seen | https://support.crossmall.jp/ja/articles/cm13162662614809-b4d35fad |
| 一括在庫送信 | 差分がなくても現在庫を強制送信。即時ではなく次の送信カウンタで反映（目安約10分後） | seen | https://support.crossmall.jp/ja/articles/cm360050863033-ea27e2ea |
| 在庫送信結果確認 | 送信後の処理結果（エラー）を確認。店舗によっては1商品のエラーで全件反映されない | seen | https://support.crossmall.jp/ja/articles/cm360050604873-27314c62 |
| 在庫数の登録（画面/CSV/モールCSV） | 在庫は標準商品だけに登録。手入力、CROSS MALL形式CSV、モールのCSVから登録 | seen | サポートサイト「在庫管理/在庫情報の登録・修正」カテゴリ |
| 確保在庫 | 店舗に送る在庫＝CROSS MALL在庫－確保在庫数。商品単位またはSKU単位 | seen | https://support.crossmall.jp/ja/articles/cm6819846413849-e0801543 |
| 在庫配分パターン | 店舗ごとに在庫数に応じた送信値を表で定義（固定値列＋割合％、端数処理、設定上限、列は50まで）。標準商品に割当 | seen | https://support.crossmall.jp/ja/articles/cm1500005001342-0b349ab5 |
| 在庫無制限 | 常に9999を送信（受注生産・取寄向け）。商品/SKU単位 | seen | https://support.crossmall.jp/ja/articles/cm6821683114393-785080a9 |
| セット品 | 親商品と構成品（構成数量 最大9999）を登録。親の在庫＝構成品から算出される最小値。親・構成品どちらの注文でも相互に連動 | seen | https://support.crossmall.jp/ja/articles/cm4409601774105-06028364 ／ https://support.crossmall.jp/ja/articles/cm360046582613-5f8c8e36 |
| 内未完了数量 | 未発送注文分の在庫（処理済でないフェーズ内＋仮注文＋注文エラー）。CROSS MALL在庫＋内未完了＝実棚数量という考え方。CSVで出力 | seen | https://support.crossmall.jp/ja/articles/cm360060665354-57fd8844 |
| 在庫数量変更履歴 | 過去6か月の変動を日付・担当者・メニュー・画面・処理内容・注文番号で表示。ダウンロード不可。WEBAPIからの変動は担当者欄が空 | seen | https://support.crossmall.jp/ja/articles/cm360050144614-dae96a6e |
| 在庫数量確認 | 現在庫の条件検索（0・発注点・確保在庫と比較）とCSVダウンロード（300件ずつ） | seen | https://support.crossmall.jp/ja/articles/cm360050144614-dae96a6e |
| 在庫切れ通知メール | 取込時に閾値を下回った商品の在庫警告メール | seen | https://support.crossmall.jp/ja/articles/cm360060001273-e52571bf |
| 売り越し原因チェックリスト | 送信サービス状態・最終送信日時・連携設定・配分/確保/無制限・店舗商品エラー・モール側手動変更などの確認表 | seen | https://support.crossmall.jp/ja/articles/cm360050286733-e80138fc |
| セール商品との在庫共有 | 通常商品とセール用商品をセット品として組み、在庫を共有（楽天スーパーSALE対策） | seen | https://support.crossmall.jp/ja/articles/cm16854965430681-58ae26c9 |
| ロケーション（棚・拠点別在庫） | 標準商品に「棚番」はあるが、拠点別在庫の概念は見当たらない。比較記事でも「ロケーション概念がない」と指摘 | inferred | https://support.crossmall.jp/ja/articles/cm360050864893-c1df085a ／ https://leapdog.co.jp/ec_management/crossmall/ |

## D 商品管理

| 機能名 | 説明 | 状態 | 出典 |
|---|---|---|---|
| 標準商品/店舗商品の2層モデル | 標準商品（在庫・原価・仕入先など）に店舗商品（モール固有項目）を紐づけ、同一在庫を複数店舗で共有 | seen | https://support.crossmall.jp/ja/articles/cm18567690893977-69aa3ac4 |
| 標準商品の項目 | 商品コード（20桁、登録後変更不可）、商品名、属性1・2グループ（2軸バリエーション）、メイン/サブカテゴリ、単価（定価・売上・仕入・原価）、税区分、軽減税率区分、送料区分、在庫管理区分、在庫配分パターン、仕入先、製品コード、棚番、品目、メール便可否・同梱可能数 | seen | https://support.crossmall.jp/ja/articles/cm360050864893-c1df085a |
| 商品登録の3経路 | 画面登録／モールのCSV取込（標準商品は楽天・Yahoo!・ショップサーブ・futureshop・makeshop・Amazon、店舗商品はさらにau PAY・SHOPLIST・BASE・メルカリShops）／コピー作成 | seen | https://support.crossmall.jp/ja/articles/cm18913896220057-a679ae33 |
| 出品処理（モールへの新規登録・更新） | 商品一括処理で選んだ店舗商品をモールへ送信。画像アップロード、在庫連携ON、コントロールカラムを「更新」に切替のオプション。対応：楽天・Amazon（カタログ既存前提）・au PAY・futureshop・ショップサーブ・Yahoo!・makeshop・SHOPLIST・&mall・Instagram・メルカリShops | seen | https://support.crossmall.jp/ja/articles/cm4461125463577-1ef3775a ／ https://support.crossmall.jp/ja/articles/cm18913896220057-a679ae33 |
| コントロールカラム | 店舗商品ごとに新規/更新/削除の指示を持つ（楽天・futureshop等）。出品処理の動作を決める | seen | https://support.crossmall.jp/ja/articles/cm15698227289497-cdfec681 |
| 商品複製（店舗間コピー） | 【システム設定＞商品複製定義】で複製元店舗→複製先店舗の項目対応表を定義（標準設定あり、6カテゴリのタブ、置換設定可）し、A店の店舗商品からB店の店舗商品を一括作成 | seen | https://support.crossmall.jp/ja/articles/cm360050076674-282190ed |
| 同一店舗内コピー（参照作成） | 既存商品を元に別標準商品を作成（セール品など） | seen | https://support.crossmall.jp/ja/articles/cm18913896220057-a679ae33 |
| 一括編集 | 画面上の一括変更、CSV定義で列を選んだCSVのダウンロード→編集→アップロード | seen | https://support.crossmall.jp/ja/articles/cm360047247093-dbd001a2 |
| CSV定義 | 【CSV処理＞CSV定義】で種別（商品情報・SKU情報・在庫情報・注文詳細など）ごとに出力列を選んだ定義を保存。【CSV処理＞ダウンロード】で生成し履歴から取得、【CSV処理＞アップロード】で取込、結果はメール通知 | seen | https://support.crossmall.jp/ja/articles/cm6819846413849-e0801543 ／ https://support.crossmall.jp/ja/articles/cm360060665354-57fd8844 |
| カテゴリ管理 | CROSS MALL内のメインカテゴリ（階層）・サブカテゴリ、店舗カテゴリ登録、モール側カテゴリ改編への対応 | seen | https://support.crossmall.jp/ja/articles/cm360050864893-c1df085a ／ https://support.crossmall.jp/ja/articles/cm15693747377177-2c733d1d |
| 画像登録 | 画像の一括登録、楽天/Yahoo!のSKU画像の登録と複製 | seen | https://support.crossmall.jp/ja/articles/cm360048800514-121bff05 ／ https://support.crossmall.jp/ja/articles/cm40426370795673-cde5de6f |
| 商品Mark | 商品に目印（Mark）を付け一括設定・解除、検索に使用 | seen | https://support.crossmall.jp/ja/articles/cm900006472343-8f4344c9 |
| 商品削除 | CROSS MALL内の削除と、各店舗の商品ページ削除 | seen | https://support.crossmall.jp/ja/articles/cm360046850853-f6e1f639 |
| モール固有項目対応 | 楽天の代表SKU・SKU倉庫指定・システム連携用SKU、Yahoo!のオプション/sub-code横縦変換、Amazonの危険物情報・リードタイム・ASIN/UPC等 | seen | サポートサイト「商品管理/商品情報の登録・編集」カテゴリ |
| 紐づけコード規則 | 注文受信・在庫送信・出品処理で使う商品キーがモールごとに異なる（例 楽天＝商品管理番号＋SKU管理番号、Amazon＝出品者SKU＝店舗商品コード＋属性1＋属性2） | seen | https://support.crossmall.jp/ja/articles/cm360049513214-59dfb96b |

## E 出荷

| 機能名 | 説明 | 状態 | 出典 |
|---|---|---|---|
| 送り状CSV出力 | 一括処理から配送便ごと/会社ごとに送り状CSVを出力し、B2クラウド・e飛伝（II/III/Pro）・ゆうパックプリントR・ゆうパケットパフ・iSTAR-2・カンガルーマジック2・エコプラス等に取込 | seen | https://support.crossmall.jp/ja/articles/cm360040552534-b0d5332a ／ https://cross-mall.jp/site/index.html |
| ヤマトB2クラウドAPI連携 | API連携は有料オプション。連携履歴画面あり | seen | https://cross-mall.jp/site/index.html ／ https://support.crossmall.jp/ja/articles/cm360040552534-b0d5332a |
| 配送番号の取込 | 【注文処理＞注文伝票CSV連携】で管理番号（または注文番号）と配送番号列を含む任意列名のCSVを取込。同時に一律の発送日登録と発送完了メール送信が可能。列名パターン保存可 | seen | https://support.crossmall.jp/ja/articles/cm21256332512665-5af88f88 ／ https://support.crossmall.jp/ja/articles/cm60753764585753-7c8945b4 |
| 帳票（ピッキングリスト） | PDF/CSV。出力コード（商品コード＋属性/JAN）、セット品は親か構成品か、仕入先コード・製品コード・在庫数の有無を設定。レイアウト固定 | seen | https://support.crossmall.jp/ja/articles/cm360044547914-bd175fab |
| 帳票（納品書・受注票・領収書） | テンプレート固定で出力。インボイス対応（登録番号、税率別合計、軽減税率※印、ポイントの課税区分設定） | seen | https://support.crossmall.jp/ja/articles/cm360047475434-e4eeec4a ／ https://support.crossmall.jp/ja/articles/cm360021097773-efd7b0c9 ／ https://support.crossmall.jp/ja/articles/cm360047811294-bb075bf7 ／ https://support.crossmall.jp/ja/articles/cm21564320371865-b1f6589a |
| 注文詳細CSV | 外部倉庫・別システム連携用の明細CSV | seen | https://support.crossmall.jp/ja/articles/cm4407831341977-b3d572af |
| モールへの発送完了報告（自動） | 【自動注文連携】で、対象フェーズの注文の発送情報を楽天（自動発送情報登録）・Yahoo!（自動注文処理実績）・Amazon（自動出荷通知）・au PAY（受注CSV自動アップロード）・TikTok Shopへ自動登録。結果「全て/一部/失敗」ごとに移動先フェーズ指定。処理は前回から15分経過で実行 | seen | https://support.crossmall.jp/ja/articles/cm33391757253657-afd6b9ec ／ https://support.crossmall.jp/ja/articles/cm4912489443097-bec19ab2 |
| モールへの発送完了報告（CSV） | Yahoo!・au PAY・Amazon・futureshop・ショップサーブ・makeshop・Qoo10・aiship・BASE・メルカリShopsは「注文連携用CSV」を出力して各管理画面へ | seen | https://support.crossmall.jp/ja/articles/cm21256332512665-5af88f88 |
| 楽天物流（RSL）連携 | 出荷情報登録（1件/一括/自動）→出荷依頼→出荷実績確認。入荷依頼、商品連携、在庫確認、ラッピング依頼、冷凍・特大品の振り分け。有料オプション | seen | https://support.crossmall.jp/ja/articles/cm360049950174-42ed7033 ／ https://support.crossmall.jp/ja/articles/cm360050698793-a2a1dbd4 |
| FBA連携・FBAマルチチャネル | FBA注文取込、FBA在庫の変動を履歴に「FBA」として記録、他チャネル注文をFBAから出荷依頼 | seen | https://support.crossmall.jp/ja/articles/cm4415618197401-e13aeb67 ／ https://support.crossmall.jp/ja/articles/cm4415637442457-e79891dd ／ https://support.crossmall.jp/ja/articles/cm360050144614-dae96a6e |
| WMS・物流代行連携 | ロジザードZERO、ロジクラ、クラウドトーマス、Air Logi、ゼータロジ、W3 mimosa、はぴロジ、ロジモプロ、SmartShip等。出荷指示CSVのカスタマイズやAPI連携 | seen | https://cross-mall.jp/site/index.html ／ https://cross-mall.jp/partner/logistics.html |
| 出荷検品（ハンディ） | 注文単位のバーコード付きピッキングリストを読み、ハンディで誤出荷を検知 | seen | https://cross-mall.jp/function/real.html |

## F 決済・入金

| 機能名 | 説明 | 状態 | 出典 |
|---|---|---|---|
| 入金待ち運用 | オーソリ/入金未確認は「入金待ち」、確認後「発送待ち」へ。楽天・Yahoo!・au PAYはCROSS MALLからステータス確認・自動移動可。Amazonは確定済のみ取込 | seen | https://support.crossmall.jp/ja/articles/cm21256332512665-5af88f88 |
| NP後払い連携 | 取引登録用CSV・出荷報告用CSVを出力、与信結果CSVを【注文処理＞後払い与信結果取込み】で取込。NP後払いwiz対応 | seen | https://support.crossmall.jp/ja/articles/cm360061818053-ed360751 ／ https://support.crossmall.jp/ja/articles/cm360061817053-732358f9 |
| その他後払い | スコア後払い、後払い.com、SMBC決済ステーション | seen | https://cross-mall.jp/site/index.html ／ https://support.crossmall.jp/ja/articles/cm360060547034-9e3527c9 |
| 入金消込（銀行振込の照合） | 銀行明細との自動照合機能は公開情報に見当たらない | unknown | — |

## G 顧客管理

| 機能名 | 説明 | 状態 | 出典 |
|---|---|---|---|
| ブラックリスト | 【注文処理＞ブラックリスト】に「ブラック」「要注意」を登録 | seen | https://support.crossmall.jp/ja/articles/cm360048125193-0cfc8e16 |
| リピーター/ブラック判定 | 【注文処理＞リピーター設定】で氏名・住所・メール・電話の一致条件を組み、取込時に「ブラック/ブラック候補/要注意/リピーター/リピーター候補」を判定。設定後に自動取込した注文のみ対象 | seen | https://support.crossmall.jp/ja/articles/cm360048125193-0cfc8e16 |
| 顧客マスタ（名寄せされた顧客台帳） | 独立した顧客台帳画面は公開情報に見当たらない。判定は注文情報ベース | inferred | https://support.crossmall.jp/ja/articles/cm360048125193-0cfc8e16 |
| CRM連携 | LTV-Lab、メールディーラー、Re:lation と連携 | seen | https://cross-mall.jp/site/index.html |

## H 発注・仕入

| 機能名 | 説明 | 状態 | 出典 |
|---|---|---|---|
| 仕入先マスタ | 仕入先コード（10文字）・名称・略称・住所。CSV一括登録 | seen | https://support.crossmall.jp/ja/articles/cm4590177436057-ff5c899b ／ https://support.crossmall.jp/ja/articles/cm4403650802841-a9951dad |
| 発注予定作成 | 在庫管理商品は発注点以下を、取寄商品は受注数を元に必要数を算出した発注予定表を作成。発注点・発注ロットはSKU単位 | seen | https://support.crossmall.jp/ja/articles/cm5148053606169-998ff892 ／ https://cross-mall.jp/function/stocking.html |
| 発注伝票 | 発注予定を発注伝票に引き当て、仕入先別の発注書を出力。発注残管理 | seen | https://support.crossmall.jp/ja/articles/cm5207629116697-f38b7e9a ／ https://support.crossmall.jp/ja/articles/cm5208781773081-aab4882b |
| 仕入引当 | 入荷した発注伝票から仕入伝票を作成し在庫加算。発注数と仕入数の差異、入荷できない商品の扱い | seen | https://support.crossmall.jp/ja/articles/cm5218830413593-9a57f5a7 |
| 在庫反映タイミング選択 | 発注時に在庫加算するか、仕入時に加算するかを商品ごとに初期値設定 | seen | https://support.crossmall.jp/ja/articles/cm4590177436057-ff5c899b |

## I 分析・帳票

| 機能名 | 説明 | 状態 | 出典 |
|---|---|---|---|
| 注文分析 | 店舗別・商品別・カテゴリ別、週推移・期間対比、ベスト/ワースト | seen | https://cross-mall.jp/function/analytics.html |
| 日別注文 | 注文日/発送日基準、1か月以内、端末・店舗・送料・支払方法・商品名・配送便・フェーズで絞り込み。注文金額・伝票数・平均注文金額・商品数量・平均単価・粗利・粗利率 | seen | https://support.crossmall.jp/ja/articles/cm360020346594-931bc7cf |
| 粗利算出 | 粗利＝税抜商品金額－標準商品の原価×数量 | seen | https://support.crossmall.jp/ja/articles/cm360051099493-2deb47b7 |
| 滞留在庫 | 一定日以降注文が無い在庫を抽出 | seen | サポートサイト「注文分析＞滞留在庫…」記事 |

## J 権限・ユーザー・ログ

| 機能名 | 説明 | 状態 | 出典 |
|---|---|---|---|
| 担当者アカウント | メールアドレス＝ログインID。新規登録は管理者のみ。管理者は1アカウント | seen | https://support.crossmall.jp/ja/articles/cm360051005954-bfe9aa59 ／ https://support.crossmall.jp/ja/articles/cm4407897613081-6add3130 |
| 権限グループ | メニュー単位で「更新/参照/なし」の3段階。「なし」はメニュー非表示 | seen | https://support.crossmall.jp/ja/articles/cm360051005954-bfe9aa59 |
| 2要素認証 | 担当者ごと、SMSの6桁コード（有効10分、再送30秒後、3回失敗でログイン画面へ）、バックアップコード4つ | seen | https://support.crossmall.jp/ja/articles/cm40857506995481-5b9bf4de |
| IPアドレス制限 | 管理画面へのアクセス元を制限。設定はアイル側が依頼を受けて行う | seen | https://support.crossmall.jp/ja/articles/cm59b5441f-59b5441f |
| ユーザーメニュー | 担当者ごとの左メニューのカスタマイズと他担当者の設定読み込み | seen | https://support.crossmall.jp/ja/articles/cm360057219174-6db6ea66 ／ https://support.crossmall.jp/ja/articles/cm360059082133-f5e664c6 |
| 操作ログ | 在庫変動履歴・フェーズ移動履歴・メール送信履歴は個別にある。全操作の監査ログは見当たらない | inferred | https://support.crossmall.jp/ja/articles/cm360050144614-dae96a6e ／ https://support.crossmall.jp/ja/articles/cm4406026923801-3132ff73 |
| 通知メール設定 | 接続エラー・お知らせの通知先、処理結果メール（エラー時のみ等） | seen | サポートサイト「全般設定/メール通知」カテゴリ |

## K API・拡張

| 機能名 | 説明 | 状態 | 出典 |
|---|---|---|---|
| WEB API | 外部システム連携用API。仕様書は管理画面【契約/オプション＞仕様書ダウンロード】からのみ（公開されていない）。会社コード＋認証鍵、API用IP制限あり | seen | https://support.crossmall.jp/ja/articles/cm6255690422553-94ceec6b ／ https://docs.channel.io/logikura_help/ja/articles/%E5%9F%BA%E6%9C%ACCROSS-MALL%E9%80%A3%E6%90%BA%E3%81%AE%E4%BB%95%E7%B5%84%E3%81%BF-fd5a2285 |
| POS連携 | API経由で実店舗の売上を在庫に反映（PowerPOSクラウド等） | seen | https://cross-mall.jp/function/real.html ／ https://ecnomikata.com/ecnews/43310 |
| アラジンオフィス連動 | 同社の販売・在庫管理システムと連動し卸・実店舗を統合（別料金） | seen | https://cross-mall.jp/function/real.html ／ https://cross-mall.jp/cost/index.html |
| アプリストア | ネクストエンジンのようなアプリストアは見当たらない | inferred | — |
| AIチャットサポート | 管理画面右下のチャット。AIは24時間、オペレーターは平日 | seen | https://support.crossmall.jp/ja/articles/cm43201150000153-9f0e96e3 |

## L 料金・契約

| 機能名 | 説明 | 状態 | 出典 |
|---|---|---|---|
| 商品点数×サイト数の月額固定 | 受注件数課金なし。詳細は pricing.md | seen | https://cross-mall.jp/cost/index.html |
| 注文保持期間 | 契約で決まる保持期間を過ぎた注文は自動削除 | seen | https://support.crossmall.jp/ja/articles/cm21256332512665-5af88f88 |
| 有料オプション | 楽天物流連携、FBAマルチチャネル、B2 API等 | seen | https://support.crossmall.jp/ja/articles/cm21256332512665-5af88f88 ／ https://cross-mall.jp/site/index.html |
| 専任サポートでの導入 | 申込後に商品データチェック→専任担当→初期設定案内 | seen | https://cross-mall.jp/feature/flow.html ／ https://cross-mall.jp/support/index.html |

---
集計：機能 115 行（seen 109／inferred 5／unknown 1）
