# Toast：浅いティアダウン（製品全体）

確認日：2026-12-24 ／ 市場：米国 ／ カテゴリ：POS（＋決済・KDS・オンライン注文・予約・給与・在庫などの一体型プラットフォーム）
表記：各項目に **[seen]** 公式・動画・画面で確認／**[inferred]** 推測／**[unknown]** 不明、と出典URL（動画は時刻）を付ける。
補足タグ：**[seen（抜粋）]** は、ページ本体は取得できず、検索エンジンが表示したそのページの抜粋で確認したもの。**[seen（二次）]** は報道・第三者レビューサイトで確認したもの（Toast 公式ではない）。

## 0. 調査の範囲と、取得できなかったもの

- **取得できなかった（HTTP 403）**：Toast の公式サイト `pos.toasttab.com` 全般（トップ、料金ページ `/pricing`、ブログ、ニュースリリース、製品ページ）、G2、Capterra、Software Advice。これらは検索結果の抜粋か、第三者サイト経由でのみ確認した。
- **取得できた**：ヘルプセンター `support.toasttab.com` の記事、開発者ドキュメント `doc.toasttab.com`（開発者ガイド、プラットフォームガイド、OpenAPI 仕様の YAML ファイル）、SEC 提出書類（8-K 添付の決算リリース）、FTC の事件ページ、App Store、Trustpilot、NerdWallet、Nation's Restaurant News。
- **Kitchen API の仕様ファイル**（`toast-kitchen-api.yaml`）は 403 で取得できなかった。
- **YouTube のデモ動画は今回使っていない**。字幕を取得していないため、画面の記述はすべてヘルプ記事とプラットフォームガイドによる。
- **Reddit** は検索ツールの対象外で、一次確認していない。
- 画面の記述は、ヘルプ記事の文章から読み取ったもの。**実機の画面は見ていない。**

---

## 1. 概要（PRD相当）

### 誰のための製品か
- 米国のレストラン全般。カウンター式（クイックサービス・ファストカジュアル）とテーブルサービスの両方に、POS のモードを分けて対応している（Quick Order／Table Order）。[seen] https://support.toasttab.com/en/article/New-POS-Experience-Ordering-Screens
- 規模は個店からチェーンまで。2026年Q3の新規顧客には Ruby Tuesday、Luke's Lobster、Hopdoddy など（合計250拠点超）が挙がっている。[seen] https://www.sec.gov/Archives/edgar/data/0001650164/000165016426000214/tost-20260930xexhibit991.htm
- 飲食以外にも広げている：小売（Toast Retail）、ガソリンスタンド・コンビニ向けの Toast Fuel（2026年Q3発表）。カナダは全10州に展開（ケベック追加、仏語対応）。[seen] 同上 8-K
- 規模：約189,000拠点（2026年9月30日時点、前年比+21%、四半期で約8,500拠点の純増）、ARR 25億ドル（うちサブスク12.79億ドル、決済12.24億ドル）、決済総額（GPV）618億ドル。[seen] 同上 8-K

### 解いている課題
- 注文・会計・キッチン・オンライン注文・人件費・給与・在庫・資金繰りを、1つのクラウドとハードウェアにまとめ、別々のソフトをつなぐ手間をなくす。[inferred]（製品群とAPIの範囲から推定。公式トップページは403で未確認）
- 収益の柱は決済（売上の約8割がフィンテック収益：Q3 で 16.19億ドル／総収益 19.81億ドル）。ソフトを安く入口にして、決済手数料で稼ぐ構造。[seen]（数値）／[inferred]（構造の読み）同上 8-K

### 範囲（製品が担う業務）
- POS（据え置き端末・ハンディ Toast Go）、決済処理、KDS、オンライン注文・自社配達の手配（Toast Delivery Services）、QRのモバイルオーダー＆ペイ、キオスク、予約・ウェイトリスト（Toast Tables）、ギフトカード、ロイヤルティ、マーケティング（Toast IQ Grow）、シフト・給与・チップ分配（Toast IQ Team、Toast Payroll）、仕入れ請求書・原価・棚卸（xtraCHEF）、レポート、融資（Toast Capital）、口座（Toast Checking）、AIアシスタント（Toast IQ）。[seen] 各項目の出典は §2 の表
### 範囲外（他社連携に任せる業務）
- 外部デリバリー（DoorDash、Uber Eats、Grubhub は直接連携）、会計ソフト、他社の予約・シフト・在庫ソフトは、パートナー連携（Toast Partner Integrations）で接続。[seen] https://doc.toasttab.com/doc/platformguide/adminRestaurantServiceIntegrationsAndToastPartnerIntegrations.html ／[seen（抜粋）] https://support.toasttab.com/en/article/Set-Up-Toast-Partner-Integrations

### 料金体系
公式の料金ページは 403 で未確認。以下は第三者サイトの値。

| 項目 | 値 | 根拠 | 出典 |
|---|---|---|---|
| Starter Kit（ソフト月額） | $0（決済手数料が高い方式） | [seen（二次）] | https://www.nerdwallet.com/business/software/reviews/toast-pos （「Last updated Aug 6, 2026」表記だが10月の記事も引用しており、更新日は不正確な可能性） |
| Point of Sale プラン | 月$69〜 | [seen（二次）] | 同上 |
| カスタムプラン | 見積り | [seen（二次）] | 同上 |
| 決済手数料（対面） | ハードを一括購入：2.49%＋$0.15／後払い方式：3.09〜3.69%＋$0.15 | [seen（二次）] | 同上 |
| 決済手数料（非対面） | 3.50%＋$0.15（ハード一括購入時） | [seen（二次）] | 同上 |
| ハードウェア | Toast Tap $99、Toast Go 3 $599、カウンター型スターターキット $1,203、ハンディ型 $1,113、セルフサービス型 $1,454 | [seen（二次）] | 同上 |
| 導入支援 | 訪問 $1,000/日、リモート $800/日 | [seen（二次）] | 同上 |
| 追加モジュール | オンライン注文・多店舗管理は見積り。xtraCHEF は月$100超。給与・マーケティング・KDS は追加料金だが金額は不明 | [seen（二次）]／金額は [unknown] | 同上 |
| 契約期間 | 2〜3年 | [seen（二次）] | 同上 |
| AIアシスタント Toast IQ | POS に追加料金なしで含まれる（中堅・大手はカスタマーサクセス経由） | [seen（抜粋）] | https://support.toasttab.com/en/article/Toast-IQ-Overview |

注：2026年10月29日、FTC と7州の司法長官ほかが、隠れた手数料・頼んでいない追加機能・解約の難しさ・サポートの約束不履行を理由に Toast を提訴（係争中、裁判所の判断はまだない）。料金の実態は表の値と違う可能性がある。[seen] https://www.ftc.gov/legal-library/browse/cases-proceedings/252-3101-toast-inc

---

## 2. 機能一覧（feature matrix）

| 領域 | 機能 | 有無 | 根拠 | 出典 |
|---|---|---|---|---|
| 注文・会計 | 2つの注文モード（Quick Order／Table Order） | あり | [seen] | https://support.toasttab.com/en/article/New-POS-Experience-Ordering-Screens |
| 注文・会計 | 送信・保留・その場で送信（Send／Hold／Stay）、品目ごとの送信 | あり | [seen] | 同上 |
| 注文・会計 | コース設定（必須／任意／オフ） | あり | [seen] | 同上 |
| 注文・会計 | 座席ごとの注文、席ごと・均等の分割会計 | あり | [seen（抜粋）] | https://support.toasttab.com/en/article/Order-by-Seat ／ https://support.toasttab.com/en/article/New-POS-Managing-Payments |
| 注文・会計 | ハンディ端末（Toast Go 2／3）での注文・会計 | あり | [seen] | https://support.toasttab.com/en/article/New-POS-Experience-Ordering-Screens |
| 注文・会計 | オフラインモード（約40秒で自動切替、カード決済は保留で受付） | あり（制約多い） | [seen] | https://support.toasttab.com/en/article/Offline-Mode-Overview-1492794307880 |
| 注文・会計 | 権限による操作制限（例：1.20 分割会計、マネージャーのパスコード） | あり | [seen（抜粋）] | https://support.toasttab.com/en/article/New-POS-Managing-Payments |
| 注文・会計 | セルフ注文キオスク | あり | [seen（抜粋）] | https://support.toasttab.com/en/article/Kiosk-Placing-Orders-Making-Payments-and-Tipping |
| キッチン | KDS（調理場ごとの画面、エキスポ画面、経過時間で色が変わる、全日集計、呼び戻し） | あり | [seen] | https://doc.toasttab.com/doc/platformguide/platformKDSOverview.html |
| キッチン | 2段階のエキスポ、組み立てライン、負荷分散、バンプバー | あり | [seen] | 同上（関連ページ一覧） |
| キッチン | 調理時間に合わせた自動送信、キッチン実績レポート | あり | [seen] | https://doc.toasttab.com/doc/platformguide/adminInterpretingTicketTimes.html （抜粋）／ https://support.toasttab.com/en/article/Getting-Started-with-Analytics-and-Reports |
| 予約・顧客 | 予約・ウェイトリスト・フロア図（Toast Tables）、SMS通知、Google経由の予約 | あり | [seen] | https://support.toasttab.com/en/article/Using-Toast-Tables-Waitlist |
| 予約・顧客 | 顧客台帳（Guestbook）、来店履歴・メモ・VIP表示 | あり（アプリ上の詳細画面は記載なし） | [seen] | 同上 |
| 予約・顧客 | ロイヤルティ、ギフトカード | あり | [seen] | https://support.toasttab.com/en/article/Offline-Mode-Overview-1492794307880 （オフライン時に使えない機能として記載）／ https://doc.toasttab.com/openapi/ |
| 予約・顧客 | マーケティング（メール・SMS、AIによる SEO・口コミ・オファー：Toast IQ Grow） | あり | [seen] | 8-K https://www.sec.gov/Archives/edgar/data/0001650164/000165016426000214/tost-20260930xexhibit991.htm |
| オンライン注文 | 自社オンライン注文サイト、Local by Toast アプリ | あり | [seen] | https://support.toasttab.com/en/article/Managing-Off-Premise-Orders-with-Orders-Hub?lang=en_US |
| オンライン注文 | 店外注文の管理画面（Orders Hub）：承認・予約注文・調理中・受け渡し待ち・完了 | あり | [seen] | 同上 |
| オンライン注文 | 受付の一時停止・遅延（20/40分スヌーズなど） | あり | [seen] | 同上 ／ https://support.toasttab.com/en/article/Get-Started-with-the-Toast-Now-App |
| オンライン注文 | 自社配達の手配（Toast Delivery Services、再手配は1注文1回） | あり | [seen] | https://support.toasttab.com/en/article/Managing-Off-Premise-Orders-with-Orders-Hub?lang=en_US |
| オンライン注文 | QRのモバイルオーダー＆ペイ（タブ方式／都度払い） | あり | [seen（抜粋）] | https://support.toasttab.com/en/article/Setting-Up-Toast-Mobile-Order-and-Pay |
| オンライン注文 | ケータリング | あり | [seen]（ヘルプの分類「Takeout & catering」のみ。中身は未確認） | https://support.toasttab.com/ |
| 在庫・発注 | 品切れ（86）と残数の管理（在庫あり／数量／品切れ） | あり | [seen] | Stock API 仕様 https://doc.toasttab.com/toast-api-specifications/toast-stock-api.yaml |
| 在庫・発注 | 請求書の自動読み取り、原価・レシピ、棚卸（xtraCHEF。レシピと棚卸は Pro プラン） | あり | [seen（抜粋）] | https://support.toasttab.com/en/article/xtraCHEF-101 |
| 在庫・発注 | 消費のリアルタイム追跡 | なし（xtraCHEF はリアルタイムで消費を追わない） | [seen（抜粋）] | 同上 |
| 人員・シフト | 従業員・職種・時給・シフト・打刻・休憩 | あり | [seen] | Labor API 仕様 https://doc.toasttab.com/toast-api-specifications/toast-labor-api.yaml |
| 人員・シフト | AIのシフト作成（Scheduling Agent、ベータ）、チップ分配、給与、福利厚生、従業員アプリ MyToast | あり | [seen]（8-K）／[seen（二次）]（細部） | 8-K（上記）／ https://www.qsrmagazine.com/news/toast-launches-iq-team-to-help-restaurants-manage-labor-costs/ |
| 分析 | 11分類・40以上のレポート、週次の概要ダッシュボード、店舗比較、売上予測 | あり | [seen] | https://support.toasttab.com/en/article/Getting-Started-with-Analytics-and-Reports |
| 分析 | オーナー向けアプリ（Toast Now）：売上・人件費・品切れ・オンライン注文の停止 | あり（1日単位のみ） | [seen] | https://support.toasttab.com/en/article/Get-Started-with-the-Toast-Now-App |
| 分析 | 会話型AIアシスタント（Toast IQ）：価格・品切れの変更、予約の操作、キャンペーン文案 | あり | [seen（抜粋）] | https://support.toasttab.com/en/article/Toast-IQ-Overview |
| 決済 | 自社決済（他社の決済代行は使えない） | あり | [seen（二次）] | https://fitsmallbusiness.com/toast-pos-review/ （抜粋） |
| 決済 | 融資（Toast Capital）、事業用口座・即時入金（Toast Checking） | あり | [seen] | https://www.ftc.gov/legal-library/browse/cases-proceedings/252-3101-toast-inc （被告に Toast Capital LLC）／ https://support.toasttab.com/en/article/Get-Started-with-the-Toast-Now-App |
| 連携・API | 公開API（18種）とWebhook、パートナー連携の一覧 | あり | [seen] | https://doc.toasttab.com/doc/devguide/apiOverview.html |
| 連携・API | 標準APIアクセスを店舗が購入（読み取り中心） | あり | [seen] | https://support.toasttab.com/en/article/Standard-API-Access |

---

## 3. 主な画面（ID付き）

| ID | 画面 | 主な要素 | 空・エラー状態 | 根拠 | 出典 |
|---|---|---|---|---|---|
| T-POS-01 | POS 注文画面（Quick Order） | 右：メニュー→グループ→品目のボタン、検索、Open Item（価格を手入力する品目）。左：伝票（テーブル番号、タブ名、担当、サービス料、分割、割引、人数）。伝票の下に Hold／Stay／Send、Print、Pay | Send などのボタンは品目が1つ以上あるときだけ表示。ボタンが出ないときは設定を保存・公開し、再ログイン・再同期する、とだけ記載。具体的なエラーメッセージの記載なし | [seen] | https://support.toasttab.com/en/article/New-POS-Experience-Ordering-Screens |
| T-POS-02 | POS 注文画面（Table Order） | T-POS-01 に加え、伝票の上に担当の付け替え・サービス料、オーバーフローに注文形態・顧客。Send で「テーブルサービス画面」に戻る | Table Order では Send などのボタンを消せない | [seen] | 同上 |
| T-POS-03 | テーブル（フロア）画面 | テーブル一覧から伝票を開く。テーブル配置は Toast Web で作るサービスエリアとテーブルに対応 | [unknown] | [seen（抜粋）]（記事名のみ）／要素は [inferred] | https://support.toasttab.com/en/article/New-POS-Managing-Tables |
| T-POS-04 | 品目の詳細 | 数量、説明と画像、繰り返し・削除、コース・分割・特別リクエスト・割引。下部に修飾（サイドなど） | 必須の修飾を選ぶまで送信できない場合がある | [seen] | https://support.toasttab.com/en/article/New-POS-Experience-Ordering-Screens |
| T-POS-05 | 分割会計画面 | 席ごとの分割（テーブル注文のみ）、均等分割（Split evenly）、Done | 権限 1.20 がない従業員はマネージャーのパスコードが必要 | [seen（抜粋）] | https://support.toasttab.com/en/article/New-POS-Managing-Payments |
| T-POS-06 | オフライン状態の表示 | 画面上部に黄色のバナー。文言で原因（自店のネット障害か Toast 側の障害か）を区別 | 使えない支払い方法はグレー表示。ギフト・ロイヤルティ・オンライン注文・品切れのクイック編集・締め作業・退勤が不可。カード決済はレシート上「Pending」 | [seen] | https://support.toasttab.com/en/article/Offline-Mode-Overview-1492794307880 |
| T-GO-01 | ハンディ（Toast Go）注文画面 | 最初にメニュー、伝票はメニューの上に積み上がる。All Checks／Print／Pay を常に表示、Hold／Stay／Send は下部に固定。サービス料・分割・割引はオーバーフローへ | 新しい KDS 表示は Toast Go 1／2 では表示が切れるため非対応 | [seen] | 同上 T-POS-01 ／ https://doc.toasttab.com/doc/platformguide/platformKDSOverview.html |
| T-KDS-01 | KDS（調理場） | 担当品目だけのチケット。可変サイズまたはグリッド配置、続きは「CONTINUED」。経過時間でヘッダー色が変化、新規・変更で点滅。右上に全日集計・最近の完了・呼び戻し。品目を完了すると緑のチェック、全品完了でチケットが消える。PAID／NOT PAID 表示 | プレビューのチケットは完了できず、アプリが落ちると最大30分残ることがある。「Device Status」で接続状態を表示。具体的なエラーコードの記載なし | [seen] | https://doc.toasttab.com/doc/platformguide/platformKDSOverview.html |
| T-KDS-02 | KDS（エキスポ） | 全調理場が終わるとチケットが緑に。黄色の点（一部の調理場だけ完了）、緑のチェック1つ／2つ（2段階エキスポ）。完了すると注文した端末に通知 | — | [seen] | 同上 |
| T-OH-01 | Orders Hub（店外注文の管理） | 5つのタブ：承認待ち／予約注文／調理中／受け渡し待ち／完了。上部に持ち帰り・配達の待ち時間。チャネル別（自社、DoorDash、Uber Eats、Grubhub）。操作：承認、今すぐ送信、準備完了、完了、支払い、修正、再手配、再開、オンライン注文の停止・遅延 | 未払いの注文は「完了」がグレー。「今すぐ送信」は自動送信端末でのみ可。自動送信端末がないと予約注文が永遠に送信されない。配達員がキャンセルすると赤い表示。DoorDash・Grubhub の注文は POS から取消不可。完了タブは営業日の終わりに消える | [seen] | https://support.toasttab.com/en/article/Managing-Off-Premise-Orders-with-Orders-Hub?lang=en_US |
| T-TBL-01 | Toast Tables（受付用アプリ）フロア図 | 下部タブ：Home／Schedule／Servers／Guests／More。テーブルカード（状態、担当の色、滞在時間のバー、次の予約3件）。左にウェイトリスト、上に担当ローテーション、タイムライン表示に切替 | 同じテーブルで予約が重なると赤表示。電話番号のない客には通知ボタンがグレー。予約数の上限超えで「Limited functionality」表示。空状態の画面は記載なし | [seen] | https://support.toasttab.com/en/article/Using-Toast-Tables-Waitlist |
| T-TBL-02 | Toast Tables 予約一覧・履歴 | 予約一覧（次に来る順、検索、日付）、予約元の表示（Google、オンライン予約、オンラインウェイトリスト）、履歴タブ（キャンセル・無断キャンセル・完了）、予約ごとの変更履歴 | 通知後15分反応がない客は自動で完了扱いになり履歴へ（履歴から戻せる） | [seen] | 同上 |
| T-WEB-01 | Toast Web レポート | 週次の概要（Weekly Overview）から始まる。11分類のレポート。期間・時間帯・従業員・店舗・注文形態などのフィルターと「Update」ボタン。前年・前期間・店舗間の比較 | 多店舗×長期間の前年比較はタイムアウトすることがある。権限がないかモジュール未契約だとレポートが出ない | [seen] | https://support.toasttab.com/en/article/Getting-Started-with-Analytics-and-Reports |
| T-WEB-02 | Toast Web メニュー作成（Menu Builder） | メニュー→グループ→サブグループ→品目の入れ子。右に設定パネル。ドラッグで並べ替え（自動保存）、その他は「保存」のあと「公開」。修飾グループはメニュー・グループ・品目に付けられる | グループは削除できず、アーカイブのみ。「既存グループの追加」は廃止（参照が壊れるため）。公開には権限 6.4 が必要。サブグループはオンライン注文に出ない | [seen] | https://support.toasttab.com/en/article/Creating-Menus-Groups-and-Items-in-the-Menu-Builder?lang=en_US |
| T-NOW-01 | Toast Now（オーナー向けアプリ）ホーム | 選んだ1日の売上と人件費の棒グラフ（先週・昨年・2年前と比較）。カード：チーム、SPLH（人時売上）、客数、注文数、客単価、品目売上、品切れ、返金、取消、割引、伝票。下部に Toast IQ チャット | 1日ずつしか見られない。多店舗の合算は売上と人件費だけ。プッシュ通知なし。空いているテーブルの状態は見られない | [seen] | https://support.toasttab.com/en/article/Get-Started-with-the-Toast-Now-App |
| T-NOW-02 | Toast Now 持ち帰り・配達の操作 | 自社注文の受付：オン／20分・40分停止／明日までオフ／オフ。DoorDash・Grubhub・Uber Eats のオンオフ、待ち時間の調整 | — | [seen] | 同上 |
| T-MOP-01 | モバイルオーダー＆ペイ（客側、QR） | テーブルごとのQRから注文・支払い | 同名のテーブル、または名前に「空白＋大文字H」を含むテーブルにはQRを発行できない。テーブル番号を変えるとQRの再発行が必要 | [seen（抜粋）]（設定条件）／客側の画面要素は [unknown] | https://support.toasttab.com/en/article/Setting-Up-Toast-Mobile-Order-and-Pay |

---

## 4. 主なユーザーフロー

- **F1 テーブルサービス：着席〜注文〜会計**
  1. 受付が Toast Tables でウェイトリストの客をテーブルにドラッグして案内（T-TBL-01）。[seen]
  2. 担当が POS かハンディで伝票を開き、席ごとに品目を入れる。コースを使う場合は Hold で保留し、順番に Send（T-POS-02、T-GO-01）。[seen]
  3. KDS の調理場→エキスポで完了（T-KDS-01／02）。完了で注文端末に通知。[seen]
  4. 席ごと・均等に分割して会計（T-POS-05）。[seen（抜粋）]
  5. POS の注文状況が Toast Tables のテーブル状態（着席→注文済み→会計済み）に自動で反映。[seen] https://support.toasttab.com/en/article/Using-Toast-Tables-Waitlist
  - 注意：Toast Tables で受けた予約は POS 端末には表示されず、Toast Tables は Toast のハードには入れられない（別の iPad 等が必要）。[seen] 同上

- **F2 カウンター式：注文〜会計〜調理**
  1. Quick Order モードで注文（T-POS-01）。「支払い後に送信」の設定なら会計後に自動でキッチンへ。[seen]
  2. KDS で調理、完了でチケットが消える。[seen]

- **F3 オンライン注文：受付〜調理〜受け渡し**
  1. 客が自社サイトか Local by Toast で注文。外部デリバリーの注文も同じ画面に入る。[seen]
  2. Orders Hub で承認（自社注文で手動承認の設定時のみ）→ 予約注文なら「予約注文」タブ、すぐなら「調理中」へ。[seen]
  3. 自動送信端末がキッチンへ送る → 準備完了 → 完了。自社配達は配達状況が自動で進む。[seen]
  4. 混雑時は Orders Hub か Toast Now で受付を停止・遅延。客には遅れた待ち時間だけが表示され、混雑中であることは表示されない。[seen] https://support.toasttab.com/en/article/Managing-Online-Order-Volume-Throttling-Orders-1492627940253 （抜粋）

- **F4 メニュー変更：作成〜公開〜各チャネルへの反映**
  1. Toast Web の Menu Builder で品目・修飾を編集し、保存。[seen]
  2. 「公開」で POS・オンライン注文に反映。多店舗は公開設定ページから店舗を選ぶ。[seen（抜粋）] https://doc.toasttab.com/doc/platformguide/adminAddingModifierGroupsAndModifiers.html
  3. 当日の品切れは POS のクイック編集、Toast Now、Toast IQ のチャットから。[seen]

- **F5 障害時：オフライン〜復旧**
  1. 約40秒つながらないと黄色のバナーが出てオフラインへ。注文とカード決済（保留扱い）は続けられる。[seen]
  2. 締め作業・退勤・現金チップの申告はできない。オンライン注文は止まる。[seen]
  3. 復旧後、保留中のカード決済が自動で確定。拒否・期限切れのカードは店が損を負う。[seen] https://support.toasttab.com/en/article/Offline-Mode-Overview-1492794307880

---

## 5. 推定データモデル

すべて **[inferred]**。根拠は Toast の公開 OpenAPI 仕様（YAML）のスキーマ名とフィールド名。
- Orders API v2.30.2：https://doc.toasttab.com/toast-api-specifications/toast-orders-api.yaml ／ 説明 https://doc.toasttab.com/doc/devguide/portalOrdersApiOverview.html
- Menus API：https://doc.toasttab.com/toast-api-specifications/toast-menus-api.yaml
- Configuration API：https://doc.toasttab.com/toast-api-specifications/toast-config-api.yaml
- Labor API v1.9.0：https://doc.toasttab.com/toast-api-specifications/toast-labor-api.yaml
- Restaurants API：https://doc.toasttab.com/toast-api-specifications/toast-restaurants-api.yaml
- Stock API：https://doc.toasttab.com/toast-api-specifications/toast-stock-api.yaml
- Cash Management API v1.1.0：https://doc.toasttab.com/toast-api-specifications/toast-cashmgmt-api.yaml

### 全体の構造
```
管理グループ（managementGroup）
 └─ 店舗 Restaurant（タイムゾーン、締め時刻 closeoutHour、通貨、オンライン注文設定）
     ├─ 営業設定：売上センター RevenueCenter ─ サービスエリア ServiceArea ─ テーブル Table
     │            注文形態 DiningOption（behavior：店内/持ち帰り/配達、カーブサイド、ドライブスルー）
     │            割引 Discount、サービス料 ServiceCharge、税率 TaxRate、取消理由 VoidReason、
     │            売上カテゴリ SalesCategory、プリンター、レジ CashDrawer、休憩の種類 BreakType
     ├─ メニュー Menu ─ メニューグループ MenuGroup（入れ子可）─ 品目 MenuItem
     │            品目 ─ 修飾グループ ModifierGroup（最小/最大選択数、必須）─ 修飾 ModifierOption
     │            前置修飾 PreModifier（「少なめ」「抜き」など）、セット Combo
     │            価格ルール PricingRules（時間帯別価格、サイズ別価格）、提供時間 Availability、表示先 Visibility
     │            在庫 MenuItemInventory（IN_STOCK / QUANTITY / OUT_OF_STOCK と残数）
     ├─ 注文 Order ─ 伝票 Check（1注文に複数＝分割）─ 明細 Selection ─ 修飾の明細（Selection の入れ子）
     │            伝票 ─ 支払い Payment ─ 返金 Refund
     │            伝票/明細 ─ 適用割引 AppliedDiscount、伝票 ─ 適用サービス料、適用税
     │            伝票 ─ 顧客 Customer（氏名・電話・メール）、ロイヤルティ情報
     │            注文 ─ 配達情報 DeliveryInfo、カーブサイド情報、外部デリバリー情報
     ├─ 従業員 Employee ─ 職種 Job（時給、チップの有無）、職種ごとの時給上書き
     │            予定シフト Shift（従業員×職種×開始/終了）
     │            打刻 TimeEntry（予定シフトへの参照、通常/残業時間、チップ、売上）─ 休憩 TimeEntryBreak
     └─ 現金：入出金 CashEntry（理由、レジ、従業員）、預け入れ Deposit
```

### 主なエンティティと特徴的なフィールド
| エンティティ | 特徴的なフィールド（仕様から） | 読み取れる設計 |
|---|---|---|
| Order | `businessDate`、`diningOption`、`table`、`serviceArea`、`revenueCenter`、`server`、`source`、`promisedDate`、`estimatedFulfillmentDate`、`numberOfGuests`、`voided`、`approvalStatus`、`displayNumber`、`thirdPartyProviderInfo` | 店内・持ち帰り・配達・外部デリバリーを1つの注文オブジェクトで扱う。営業日（暦日と別）で集計する |
| Check | `selections`、`payments`、`appliedDiscounts`、`appliedServiceCharges`、`amount`／`taxAmount`／`totalAmount`、`paymentStatus`、`tabName`、`splitOrigin`、`taxExempt` | 金額計算の単位は注文ではなく伝票。分割すると伝票が増え、元をたどれる |
| Selection | `item`、`itemGroup`、`optionGroup`、`preModifier`、`quantity`、`seatNumber`、`modifiers`（入れ子）、`fulfillmentStatus`、`receiptLinePrice`、`price`、`voidReason`、`deferred` | 修飾も Selection として入れ子で持つ。席番号と調理状態は明細ごと。上位明細に1,000件の上限あり（開発者ガイド。注文単位か伝票単位かは未確認） |
| Payment | `type`、`amount`、`tipAmount`、`cardEntryMode`、`last4Digits`、`cashDrawer`、`refund`、`voidInfo`、`houseAccount` | チップは支払いに付く。確定後の支払いは変更不可、チップだけ更新できる（開発者ガイド） |
| MenuItem | `kitchenName`、`posName`、`pricingStrategy`、`pricingRules`、`prepStations`、`prepTime`、`modifierGroupReferences`、`allergens`、`plu`／`sku`、`multiLocationId`／`masterId` | 同じ品目の名前を POS 用・キッチン用で分ける。多店舗では本部の品目（masterId）を各店に配る |
| ModifierGroup | `minSelections`、`maxSelections`、`requiredMode`、`isMultiSelect`、`defaultOptionsChargePrice`、`modifierOptionReferences` | 修飾は参照で共有（同じ修飾グループを複数の品目で使う） |
| TimeEntry | `shiftReference`、`regularHours`、`overtimeHours`、`hourlyWage`、`declaredCashTips`、`nonCashTips`、`tipsWithheld`、`cashSales`／`nonCashSales`、`autoClockedOut` | 打刻に売上とチップを持たせ、給与とチップ分配の元データにしている |
| DiningOption | `behavior`、`curbside`、`driveThru` | 注文形態ごとに必要な情報が変わる（配達なら住所、店内ならテーブルと担当） |

### API から推定できない点
- 予約・ウェイトリスト（Toast Tables）、顧客台帳、ロイヤルティ残高、ギフトカード残高、給与、xtraCHEF（請求書・レシピ）のデータは公開APIに出てこない。構造は [unknown]。
- ロイヤルティ・ギフトカード・支払い手段は「Toast が外部に問い合わせる」型の仕様（外部側がエンドポイントを持つ）として公開されている。https://doc.toasttab.com/doc/devguide/apiOverview.html

---

## 6. 連携・エコシステム

| 項目 | 内容 | 根拠 | 出典 |
|---|---|---|---|
| 公開API | 18種：分析、現金管理、設定、クレジットカード、端末情報、ギフトカード、キッチン、労務、ロイヤルティ、メニュー、注文、オンライン注文の設定、包装の設定、パートナー、オンライン注文の受付可否、店舗、在庫、支払い手段。ほかにカート、認証 | [seen] | https://doc.toasttab.com/doc/devguide/apiOverview.html ／ https://doc.toasttab.com/openapi/ |
| アクセスの種類 | パートナー連携、自社開発（custom）、標準APIアクセス（店舗が購入、読み取り中心）、分析APIアクセス。書き込み（注文作成、従業員の更新など）はパートナーと自社開発のみ | [seen] | https://doc.toasttab.com/doc/devguide/apiOverview.html ／ https://support.toasttab.com/en/article/Standard-API-Access |
| Webhook | プラットフォームのイベント通知（例：注文の受け渡し状態） | [seen] | https://doc.toasttab.com/doc/devguide/index.html |
| パートナー一覧 | 会計、労務、オンライン注文、予約、在庫、マーケティングなど。パートナー数は Toast のページにより「200以上」「250以上」と揺れる。第三者の集計では143件（2025年10月時点） | [seen（抜粋）]／件数は確定できず | https://pos.toasttab.com/partners （403、抜粋のみ）／ https://appmarketplace.com/marketplaces/toast-integrations |
| パートナー連携の利用条件 | Restaurant Management スイートに含まれる。DoorDash・Uber Eats・Grubhub の直接連携は不要 | [seen（抜粋）] | https://support.toasttab.com/en/article/Set-Up-Toast-Partner-Integrations |
| 外部デリバリー | DoorDash、Uber Eats、Grubhub を Orders Hub に統合。Uber Eats は POS から取消可、DoorDash・Grubhub は不可 | [seen] | https://support.toasttab.com/en/article/Managing-Off-Premise-Orders-with-Orders-Hub?lang=en_US |
| 予約 | Google 経由の予約を受け付ける（Toast Tables の予約元表示） | [seen] | https://support.toasttab.com/en/article/Using-Toast-Tables-Waitlist |
| 会計ソフト | xtraCHEF の請求書の自動処理は会計ソフトとの同期が前提 | [seen（抜粋）] | https://support.toasttab.com/en/article/xtraCHEF-101 |
| 買収で取り込んだ製品 | xtraCHEF（バックオフィス）、Sling（シフト、2022年7月）、StratEx（給与。FTC の被告一覧の Stratex Holdco から推定） | [seen]（xtraCHEF・Stratex は FTC ページの被告名）／[seen（抜粋）]（Sling）／給与との対応は [inferred] | https://www.ftc.gov/legal-library/browse/cases-proceedings/252-3101-toast-inc ／ https://pos.toasttab.com/news/toast-acquires-sling-to-expand-its-team-management-suite |

---

## 7. ユーザーの不満（レビューから）

G2・Capterra・Software Advice は 403 のため、検索結果の抜粋（各サイトのAI要約を含む）から読み取った。頻度感は「高＝複数サイトで繰り返し出る／中＝複数の言及あり／低＝散発」。

| # | 不満 | 頻度感 | 引用（短く） | 出典 |
|---|---|---|---|---|
| 1 | サポートの待ち時間と質 | 高（G2 の要約で29件の言及、Capterra の要約で電話サポート46件中78%が否定的） | 「long wait times and unhelpful representatives」（G2 要約）／「you wait only to be told to call and then you're on hold」 | https://www.g2.com/products/toasttab-com/reviews （抜粋）／ https://www.capterra.com/p/136301/Toast-POS/reviews/ （抜粋） |
| 2 | 手数料とハード代が高く、分かりにくい | 高（Capterra の要約で38件中89%が否定的） | 「high costs associated with Toast, including fees and expensive hardware」（G2） | https://www.g2.com/products/toasttab-com/reviews （抜粋）／ https://www.capterra.com/p/136301/Toast-POS/reviews/ （抜粋） |
| 3 | 長期契約・解約の難しさ・違約金 | 中〜高（第三者レビューの多くが指摘。FTC の訴えの柱の1つ） | 4年使った後の解約で $5,318.87 の違約金という例（訴状の記載として報道） | https://www.ftc.gov/legal-library/browse/cases-proceedings/252-3101-toast-inc （訴えの項目）／ https://thenextweb.com/news/toast-ftc-lawsuit-hidden-fees-cancellation 、 https://ppc.land/ftc-and-eight-states-sue-toast-over-hidden-fees-and-0-hardware-claims/ [seen（二次・抜粋）]（金額）／契約期間 https://www.nerdwallet.com/business/software/reviews/toast-pos |
| 4 | 頼んでいない追加機能・身に覚えのない請求 | 中（FTC の訴えの柱。レビューでの頻度は未計測）※申し立て段階で未立証 | 「Hidden and unauthorized fees」「Unwanted add-ons」（FTC の事件ページの見出し） | https://www.ftc.gov/legal-library/browse/cases-proceedings/252-3101-toast-inc |
| 5 | 管理画面（Toast Web）が分かりにくい、レポートの不足 | 中（ただしレポートを褒める声も多い） | 「the back end confusing and connection issues disruptive」（G2 要約） | https://www.g2.com/products/toast/reviews （抜粋） |
| 6 | 接続障害・クラウド依存（障害時に止まる機能が多い） | 中 | 2025年10月20日の AWS 障害で多くの店舗の POS が完全に停止、ある店は「a lot of business lost」 | https://www.nrn.com/restaurant-technology/the-aws-outage-left-many-restaurants-scrambling ／ オフライン時の制約 https://support.toasttab.com/en/article/Offline-Mode-Overview-1492794307880 |
| 7 | 給与・在庫との連携の不具合 | 低〜中（Toast Payroll は Capterra 3.5／21件と件数が少ない） | 「syncing with payroll has been a big issue」 | https://www.capterra.com/p/136301/Toast-POS/reviews/ （抜粋）／ https://www.capterra.com/p/155642/eStratEx/ （抜粋） |
| 8 | ハンディの同期不良・消せない伝票 | 低（散発） | 「Major syncing issues with Go devices」（Trustpilot）／「few open checks presents, with no reason」（App Store） | https://www.trustpilot.com/review/toasttab.com ／ https://apps.apple.com/us/app/toast-now/id6444586410 |
| 9 | 客（食べる側）からの苦情がブランドに跳ね返る：オンライン注文の返金、勝手なSMS、連絡先がない | 中（Trustpilot の苦情の多くは客側。総合2.4、1,537件） | 「Getting a refund impossible through Toast」 | https://www.trustpilot.com/review/toasttab.com |

参考：評価の全体像は G2 4.2（約368件）、Capterra 4.1〜4.2（約551件）、Software Advice 4.1（554件）と中位、Trustpilot は 2.4（1,537件、1つ星26%）。Toast Now アプリは App Store 4.9（1.3万件）と高い。[seen（抜粋）]／[seen] 各出典は上記

---

## 8. 不明点

- **料金の実額**：公式の料金ページが 403。第三者の値も時期でずれる（Starter Kit の手数料は 3.09%〜3.69%と幅がある）。追加モジュール（給与、KDS、マーケティング、オンライン注文）の価格は [unknown]。
- **POS の画面そのもの**：実機・動画で確認していない。テーブル画面（T-POS-03）と客側のQR注文画面（T-MOP-01）の要素は推定か不明。
- **オンライン注文サイト（客側）の画面と手数料**：今回は見ていない。客に課した99セントの手数料（2021〜2023年）が訴訟の論点になっていると報道されているが、現行の扱いは [unknown]。
- **サーバー側の処理**：オフライン中に複数端末で同じ伝票を触った場合の衝突の解き方（Toast は「1人1台」を推奨しているだけ）、税計算・端数処理の詳細、営業日の切り替え（`closeoutHour`）の挙動。
- **KDS への振り分けルール**：Kitchen API の仕様は 403。調理場への振り分け条件の詳細は [unknown]。
- **予約・顧客台帳・ロイヤルティ・給与のデータ構造**：公開APIになし。
- **AI 機能（Toast IQ のエージェント群）の実際の精度と権限の範囲**：公式の説明のみで、第三者の検証なし。
- **パートナー数**：200以上／250以上／143件と出典で食い違う。
- **Reddit の一次情報**：未確認。

---

## 9. 差別化の示唆

後発が突けるところ。各項目は §7 の不満か §3〜§6 の機能の穴に対応させた。

1. **料金を全部見せ、月単位でやめられる契約にする**（不満 #2・#3・#4 に対応）
   Toast は決済手数料で稼ぐ構造で、2〜3年契約・違約金・追加機能の請求が FTC に訴えられている。月額と手数料を1画面で全部見せる、管理画面から解約できる、追加機能は本人の操作でしか有効にならない、を約束として打ち出せる。規制の流れ（解約しやすさ）も追い風になる。[inferred]

2. **本当のオフラインファースト**（不満 #6 に対応）
   Toast のオフラインモードでは、オンライン注文・ギフト・ロイヤルティ・品切れの編集・締め作業・退勤・レポートが止まる。新しい KDS 表示も「ローカルハブ端末がルーターにつながっていること」が条件。店内の機器同士で動き、締め作業まで店内で完結し、あとで同期する設計なら、障害時の売上損失を直接うたえる。[inferred]（Toast 側の制約は [seen] https://support.toasttab.com/en/article/Offline-Mode-Overview-1492794307880）

3. **受付（予約・ウェイトリスト）とPOSを同じ端末・同じ画面に**（機能の穴）
   Toast Tables は Toast のハードに入れられず、受けた予約は POS 端末に表示されない。受付から会計までを1つの端末で回せると、小さな店の機器代と操作の手間を減らせる。[inferred]（Toast 側の制約は [seen] https://support.toasttab.com/en/article/Using-Toast-Tables-Waitlist）

4. **オーナー向けアプリを「通知と期間で見る」ものにする**（機能の穴、不満 #5）
   Toast Now は1日ずつしか見られず、プッシュ通知がなく、多店舗の合算は売上と人件費だけ。週・月の推移、異常（売上の急減、取消・割引の急増、人件費率の超過）を通知で知らせるアプリにすれば、管理画面の分かりにくさも回避できる。[inferred]（Toast 側の制約は [seen] https://support.toasttab.com/en/article/Get-Started-with-the-Toast-Now-App）

5. **サポートを製品に組み込み、応答時間を約束する**（不満 #1 に対応）
   サポートは最も多い不満で、FTC も「24/7 サポート」の約束を問題にしている。画面上での問題の自己診断（例：Orders Hub で予約注文が送信されないのは自動送信端末がないため、といった設定不備を自動で指摘）と、人の対応時間の約束を組み合わせる。[inferred]
