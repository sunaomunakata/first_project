# ネクストエンジン — 機能一覧

取得日 2026-12-24。状態：seen＝公開ページで確認／inferred＝推測／unknown＝不明。
出典の「API:」は developer.next-engine.com、その他は manual.next-engine.net 等の公開ページ。

## A 受注取込
| ID | 機能名 | 説明 | 状態 | 出典 |
|---|---|---|---|---|
| NE-F001 | 受注メール取込（仮伝票） | モール・カートの受注確認メールを本システム宛てに転送し、在庫を先に引き当てるための仮の受注伝票を[新規受付]に作る。メールだけでは情報不足のことが多い | seen | https://manual.next-engine.net/main/orders/ord_overview/12709/ / https://manual.next-engine.net/main/orders/ord_overview/12201/ |
| NE-F002 | 受注API自動取込 | 「受注取得API処理」を起動すると、楽天・Amazon・Yahoo!・au PAY・おちゃのこ・makeshop・ショップサーブ等の受注データを自動取込し、仮伝票を補完して次ステータスへ進める | seen | https://manual.next-engine.net/main/orders/ord_overview/12201/ / https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_torikomi/4660/ |
| NE-F003 | 取込間隔 約15分 | 楽天・Amazon・Yahoo!は平常時約15分間隔。楽天は購入者キャンセル猶予のため注文後30分は取り込まない（当日出荷・最強翌日配送は例外） | seen | https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_torikomi/juchu__rakuten/64643/ / https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_torikomi/juchu__rakuten/20632/ / https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_torikomi/juchu_amazon/64600/ / https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_torikomi/juchu_yahoo/64626/ |
| NE-F004 | 受注CSV手動取込 | モール側で落とした受注CSVをアップロードして仮伝票を補完。futureshop・カラーミー・SUPER DELIVERY・Bカート等はこの方式 | seen | https://manual.next-engine.net/main/orders/ord_overview/12201/ / https://manual.next-engine.net/main/orders/orders_furoku/18474/ |
| NE-F005 | 受注伝票有効化 | データ取込できない店舗（Qoo10・EC-CUBE・SHOPLIST・汎用等）向けに、仮伝票のまま次ステータスへ進める操作 | seen | https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_torikomi/8719/ / https://manual.next-engine.net/main/orders/ord_overview/12201/ |
| NE-F006 | 汎用形式の受注取込 | 決められた汎用CSV形式で任意のカート・電話/FAX受注を取込 | seen | https://manual.next-engine.net/main/orders/orders_furoku/18474/ / https://manual.next-engine.net/llms.txt |
| NE-F007 | 手入力での伝票起票 | 受注伝票管理の「伝票起票」から電話・FAX等の受注を手入力作成。顧客マスタや卸先から購入者を呼び出せる | seen | https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_sakusei/11025/ / https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/34770/ |
| NE-F008 | 規定値設定（取込時の項目変換） | 取込時に「発送方法が空なら固定値」「商品名の一部削除」等の変換ルールを店舗ごとに登録。手入力伝票は対象外 | seen | https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_benri/10221/ |
| NE-F009 | 備考欄変換 | 備考欄の文字列を読み取り、配達希望日などの項目へ変換 | seen | https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_benri/10219/ |
| NE-F010 | 支払/発送方法の区分変換 | モール側の支払方法・発送方法名を本システムの区分コードへ変換する取込設定（支払い発送変換） | seen | https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_benri/9148/ / API: https://developer.next-engine.com/llms.txt |
| NE-F011 | 受注CSV取込ミス防止（一括登録制限） | 誤ったCSVパターンの取込を防ぐ制限設定 | seen | https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_benri/10224/ |
| NE-F012 | 郵便番号自動補正・住所表記ゆれ吸収 | 住所から郵便番号を自動補正、表記ゆれを同一文字として処理 | seen | https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_benri/38773/ / https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_benri/48575/ |
| NE-F013 | 商品情報自動作成 | 取込受注に含まれる未登録商品を自動で商品マスタ登録（在庫10億個で登録されるため在庫連携とは併用不可） | seen | https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_torikomi/4660/ / https://manual.next-engine.net/main/product/prd_shohin-touroku/9466/ |
| NE-F014 | 為替レート設定 | 円以外の通貨の店舗向けレート | seen | https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_benri/19838/ / https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/8069/ |

## B 受注処理
| ID | 機能名 | 説明 | 状態 | 出典 |
|---|---|---|---|---|
| NE-F015 | 9段階の受注ステータス自動振り分け | 新規受付→確認待ち→入金待ち→引当待ち→発売日待→印刷日待→印刷待ち→印刷済み→出荷済み。条件を満たすまで右へ進まない。1伝票が複数ステータスに出ることもある | seen | https://manual.next-engine.net/main/orders/ord_overview/12201/ |
| NE-F016 | 受注状態コード | 内部の受注状態は 0取込情報不足/1受注メール取込済/2起票済/20納品書印刷待ち/30印刷中/40印刷済/50出荷確定済。画面の9ステータスとは別の軸 | seen | https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/11159/ |
| NE-F017 | 受注確認内容（確認待ちルール） | 30以上の条件（商品コード不一致、高額5万円以上、受注数100以上、住所と郵便番号不一致、住所17文字以上、ギフト、代引不可の発送方法、海外発送、BLACK顧客、備考欄あり 等）にチェックすると[確認待ち]に止め、該当理由を赤字表示 | seen | https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_status-shori/38471/ / https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_status-shori/10228/ |
| NE-F018 | 確認済み更新（個別/一括） | 内容確認後「確認済」チェック→更新で次へ。一括更新、一括でチェックを外す機能も | seen | https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_status-shori/10227/ / https://manual.next-engine.net/main/orders/ord_overview/12201/ |
| NE-F019 | 入金待ち条件（出荷可能設定） | 前払い等の支払方法を[入金待ち]に止める条件を設定 | seen | https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_status-shori/10232/ |
| NE-F020 | 発売日待・印刷日待 | 商品の発売日、伝票の納品書印刷指示日まで出荷可能ステータスへ進めない。日付到来で自動前進 | seen | https://manual.next-engine.net/main/orders/ord_overview/12201/ / https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_status-shori/12911/ / https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_status-shori/12912/ |
| NE-F021 | 日付自動登録 | 納品書印刷日・出荷予定日を自動登録 | seen | https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_benri/10218/ |
| NE-F022 | 同梱 | 同店舗・送り先名/住所/電話一致・未出荷の有効伝票を親伝票に統合。商品計・他費用・ポイントは合算、発送代・手数料は合算しない。税と総合計は再計算。「同梱可能受注が存在します」で候補表示 | seen | https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_koushin/11161/ / API: https://developer.next-engine.com/api/api_v1_receiveorder_base/ |
| NE-F023 | 分割 | 明細を別伝票へ。未引当分だけ移す操作あり。受注番号に「-bk-n」が付く。手数料・発送代・ポイントは分割元に残る | seen | https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_koushin/11162/ |
| NE-F024 | 複写（コピー） | 伝票をコピーして新規伝票作成（複写元番号を保持） | seen | https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_koushin/11163/ / API: https://developer.next-engine.com/llms-a77e40e4.txt |
| NE-F025 | キャンセル／一部キャンセル／有効に戻す | 伝票または明細行をキャンセル。キャンセルは受注状態とは別の「キャンセル区分」で管理。明細は削除せずキャンセルフラグ | seen | https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_koushin/11164/ / https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_koushin/11165/ / https://developer.next-engine.com/guides/param/update_receive_order/ |
| NE-F026 | ステータスの戻し | 進めた伝票を戻せる。出荷確定戻し（出荷済→印刷待ち/印刷済み）も | seen | https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_benri/12208/ / https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/11159/ |
| NE-F027 | 受注分類タグ | 伝票に目印タグを付与。アプリ連携の制御（例：[RSL出荷]タグ）にも使われる | seen | https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_koushin/12330/ / https://manual.next-engine.net/app/rsl-auto/53320/ |
| NE-F028 | オリジナルステータス | 詳細検索条件を保存し独自ステータスとして表示。並べ替え・複製・削除（編集は不可） | seen | https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_kensaku/11495/ |
| NE-F029 | 受注伝票検索・検索結果カスタマイズ | 多条件検索、検索履歴・保存、表示列カスタマイズ、明細一覧（受注数/欠品数） | seen | https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_kensaku/16290/ / https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_kensaku/12915/ |
| NE-F030 | 一言メモ・メッセージ・のし・ラッピング | 伝票オプション項目（オプション1〜10含む）を保持 | seen | https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_koushin/19841/ / API: https://developer.next-engine.com/llms-a77e40e4.txt |
| NE-F031 | 操作履歴 | 伝票ごとの操作履歴、購入履歴、同一メールの伝票一覧 | seen | https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_koushin/10235/ / https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/11159/ |
| NE-F032 | 金額自動計算 | 総合計自動算出、支払方法ごとの手数料自動計算、発送代算出 | seen | https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_sakusei/19845/ / https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_benri/10223/ / https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/11159/ |
| NE-F033 | 伝票スタイル切替 | スタンダード／トラディショナル（旧画面互換）。ユーザー×ブラウザごとに保持 | seen | https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_overview/36356/ |
| NE-F034 | ショートカットキー・アシスタント | 伝票画面のショートカット、次にやる操作を示すアシスタント表示 | seen | https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_benri/11169/ / https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/11159/ |
| NE-F035 | モール注文画面へのリンク・配送状況リンク | 伝票からモール側注文情報、配送会社の追跡画面を開く | seen | https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_benri/11168/ / https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_benri/37729/ |
| NE-F036 | 確認待ち件数の通知メール | 1件以上あれば8/10/12/14/16時頃に通知 | seen | https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_benri/55469/ |
| NE-F037 | 自動送信メール | 受注確認／印刷日待ち連絡／印刷待ち以降連絡／発送連絡／フォロー（Amazon除く）。約1時間ごとに作成・送信（最大2時間遅延） | seen | https://manual.next-engine.net/main/orders/ord_mail/mail_overview/14739/ |
| NE-F038 | メールテンプレート・タグ | テンプレート、購入回数でのテンプレート切替、受注項目を差し込むメールタグ、支払方法別・商品別メッセージ、独自タグ、送信時間帯 | seen | https://manual.next-engine.net/main/orders/ord_mail/mail_settei/14836/ / https://manual.next-engine.net/main/orders/ord_mail/mail_settei/14862/ / https://manual.next-engine.net/main/orders/ord_mail/mail_benri/15036/ / https://manual.next-engine.net/main/orders/ord_mail/mail_settei/14769/ |
| NE-F039 | フリーメール・個別送信・督促 | 任意メール、伝票からの個別送信、入金督促/確認メール、送信待ち・送信履歴の確認、特定受注の送信停止 | seen | https://manual.next-engine.net/main/orders/ord_mail/mail_soushin/14952/ / https://manual.next-engine.net/main/orders/ord_mail/mail_soushin/14969/ / https://manual.next-engine.net/main/orders/ord_mail/mail_soushin/14983/ / https://manual.next-engine.net/main/orders/ord_mail/mail_soushin/15008/ |
| NE-F040 | メール到達率設定 | ドメイン認証（SPF/DKIM等）の推奨設定 | seen | https://manual.next-engine.net/main/orders/ord_mail/mail_settei/46808/ |
| NE-F041 | 店舗へのキャンセル自動反映（Yahoo!） | 伝票キャンセルをYahoo側注文にも反映（約30分間隔） | seen | https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_torikomi/juchu_yahoo/12910/ |

## C 在庫連携
| ID | 機能名 | 説明 | 状態 | 出典 |
|---|---|---|---|---|
| NE-F042 | 引当処理（自動） | フリー在庫を受注伝票へ割り当てる。初期値で起動 | seen | https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_torikomi/4660/ / https://manual.next-engine.net/main/stock/stk_settei-unyou/4451/ |
| NE-F043 | 在庫更新処理（全店舗へ送信） | フリー在庫数でモール・カート側在庫を上書き。約5分間隔で変動商品のみ | seen | https://manual.next-engine.net/main/stock/stk_settei-unyou/4451/ / https://manual.next-engine.net/faq/stock/56758/ / https://manual.next-engine.net/main/stock/stk_overview/4262/ |
| NE-F044 | 在庫数の定義 | 在庫数・引当数・フリー在庫数、予約在庫数・予約引当数・予約フリー在庫数。送信値はフリー＋予約フリー | seen | https://manual.next-engine.net/main/product/prd_zaiko-touroku/4497/ |
| NE-F045 | 手動引当・引当振替・強制引当 | 1受注ずつ手動引当、他伝票への引当振替（後の受注を優先）、受注発注商品の強制引当 | seen | https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_status-shori/12333/ / https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_status-shori/10233/ / https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_status-shori/10234/ |
| NE-F046 | 在庫振り分け | 店舗ごとの上限在庫数、割合在庫数、残りわずか時に1店舗へ寄せる指定在庫数、シミュレーション（対応モール限定） | seen | https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/24174/ |
| NE-F047 | 拠点管理（複数倉庫） | 拠点別在庫、店舗と拠点の紐づけ（複数拠点なら最大フリー在庫の拠点値を連携）、都道府県条件の引当拠点パターン、優先順位、まとめて引当できる拠点を自動採用 | seen | https://manual.next-engine.net/main/product/prd_zaiko-kyoten/50802/ / https://manual.next-engine.net/main/product/prd_zaiko-kyoten/56550/ / https://manual.next-engine.net/main/product/prd_zaiko-kyoten/57802/ |
| NE-F048 | セット商品 | 受注取込時にセット商品コードを内訳商品に変換、内訳在庫からセット可能数を算出して連携 | seen | https://manual.next-engine.net/main/product/prd_set-touroku/57311/ / https://manual.next-engine.net/main/product/prd_zaiko-touroku/9470/ |
| NE-F049 | 予約商品・無限売り | 商品区分10予約で予約在庫を持つ。予約在庫99999で常に売り切れない | seen | https://manual.next-engine.net/main/product/prd_shohin-overview/12908/ / https://manual.next-engine.net/main/product/prd_zaiko-touroku/24746/ |
| NE-F050 | 受注発注商品 | 商品区分20。在庫を持たず店舗にはモール最大値を送信。受注は[引当待ち]に止まる | seen | https://manual.next-engine.net/main/product/prd_shohin-overview/12909/ / https://manual.next-engine.net/main/product/prd_shohin-overview/12907/ |
| NE-F051 | 商品コード紐づけ | 店舗側コードと本システムコードが違う商品を紐づけ（対応モール限定） | seen | https://manual.next-engine.net/main/product/prd_shohin-touroku/8642/ |
| NE-F052 | 区分け在庫 | 卸用・取り置き用に在庫を区分け（APIに区分け在庫マスタ） | seen | API: https://developer.next-engine.com/api |
| NE-F053 | 在庫入出庫履歴 | 入出庫日、更新前後在庫、事由、担当者を記録。不良在庫の履歴も | seen | https://manual.next-engine.net/main/product/prd_zaiko-touroku/20121/ / API: https://developer.next-engine.com/llms-8929c738.txt |
| NE-F054 | 在庫連携の履歴確認・エラー表示 | モールごとのエラー内容（例：Amazonの更新間隔制限）と次回処理の案内 | seen | https://manual.next-engine.net/main/stock/stk_logs/4725/ |
| NE-F055 | 棚卸 | 棚卸モード、画面入力（タブレット可）／Excelファイル、差異確認、確定、クイック棚卸 | seen | https://manual.next-engine.net/main/product/prd_tanaoroshi/29103/ / https://manual.next-engine.net/main/product/prd_tanaoroshi/20602/ |
| NE-F056 | 在庫アラート・発注点 | 商品マスタに在庫アラートメール閾値、発注点、在庫定数、ロット | seen | API: https://developer.next-engine.com/llms-591c34db.txt |

## D 商品管理
| ID | 機能名 | 説明 | 状態 | 出典 |
|---|---|---|---|---|
| NE-F057 | 商品マスタ（手入力・コピー・一括編集） | 約140項目。選択肢（バリエーション）10軸、自由項目20、JAN、型番、寸法、原価・売価、ロケーション 等 | seen | https://manual.next-engine.net/main/product/prd_shohin-touroku/8412/ / https://manual.next-engine.net/main/product/prd_shohin-touroku/29363/ / API: https://developer.next-engine.com/llms-591c34db.txt |
| NE-F058 | 商品CSV一括登録/更新 | 商品管理の一括登録（syohin_code, syohin_kbn 等の列名）。空欄更新も可 | seen | https://manual.next-engine.net/main/product/prd_shohin-touroku/8599/ / https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/24204/ |
| NE-F059 | 店舗の商品データから簡易登録 | 楽天・Yahoo!・Amazon・makeshop・au PAY・futureshop（Shopify・メルカリShopsはβ）の商品データを読み込んで登録 | seen | https://manual.next-engine.net/main/product/prd_shohin-touroku/51569/ |
| NE-F060 | 商品コードのルール | 半角英数・-・_、30字以内。選択肢つきは代表（親）＋子番号 | seen | https://manual.next-engine.net/main/product/prd_shohin-code/7621/ |
| NE-F061 | 商品区分 | 0通常／10予約／20受注発注 | seen | https://manual.next-engine.net/main/product/prd_shohin-overview/12907/ |
| NE-F062 | 商品タグ・変更履歴・検索保存 | 商品分類タグ、商品情報の変更履歴、検索条件保存 | seen | https://manual.next-engine.net/main/product/prd_data/12963/ / https://manual.next-engine.net/main/product/prd_shohin-touroku/12825/ |
| NE-F063 | ページ作成（出品） | 商品管理データを各モール形式の「店舗別ページ」に変換・アップロード（楽天・Yahoo!・Amazon・au PAY・makeshop・futureshop）。項目変換ルール、カテゴリ変換 | seen | https://manual.next-engine.net/main/page/pg_overview/57426/ / https://manual.next-engine.net/main/page/pg_sakusei-koushin/23390/ / https://manual.next-engine.net/main/page/pg_settei/16275/ |
| NE-F064 | 商品画像管理 | 画像登録、画像分類タグ | seen | API: https://developer.next-engine.com/api |
| NE-F065 | 全商品ダウンロード・日別/月別データ | 商品マスタ全件DL、商品ごとの日別/月別実績 | seen | https://manual.next-engine.net/main/product/prd_data/6640/ / https://manual.next-engine.net/main/product/prd_data/28153/ |
| NE-F066 | 発送元マスタ | 商品ごとの発送元 | seen | https://manual.next-engine.net/main/product/prd_shohin-touroku/24249/ |
| NE-F067 | 登録上限 | 登録可能商品数の上限50万 | seen | https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/9220/ |

## E 出荷
| ID | 機能名 | 説明 | 状態 | 出典 |
|---|---|---|---|---|
| NE-F068 | 納品書・出荷指示書ダウンロード | [印刷待ち]の伝票の納品書PDF/CSVを出力すると[印刷済み]へ進む（納品書を使わなくても進めるには必要）。テンプレート設定、インボイス形式 | seen | https://manual.next-engine.net/main/shipment/shp_settei-unyou/12771/ / https://manual.next-engine.net/main/shipment/shp_settei-unyou/48646/ / https://manual.next-engine.net/main/shipment/shp_settei-unyou/47861/ / https://manual.next-engine.net/main/shipment/shp_settei-unyou/55149/ |
| NE-F069 | ピッキングリスト | 各種情報からピッキングリストを出力 | seen | https://manual.next-engine.net/main/shipment/shp_settei-unyou/11174/ |
| NE-F070 | 配送情報（送り状データ）出力 | B2クラウド、ゆうパックプリントR、e飛伝3、クリックポスト、EMS（オンラインシッピングツール）等の形式でCSV出力 | seen | https://manual.next-engine.net/main/shipment/shp_settei-unyou/12774/ / https://manual.next-engine.net/main/shipment/shp_system-renkei/okurijyo/16720/ / https://manual.next-engine.net/main/shipment/shp_system-renkei/okurijyo/47923/ / https://manual.next-engine.net/main/shipment/shp_system-renkei/okurijyo/61827/ |
| NE-F071 | ゆうパック送り状PDF直接作成 | 承認コード登録で本システムから送り状PDFを出力 | seen | https://manual.next-engine.net/main/shipment/shp_system-renkei/okurijyo/18396/ |
| NE-F072 | 配送番号反映 | 送り状ソフトの出荷済データ取込、または一括入力（配送番号サポート）で伝票に追跡番号を入れる | seen | https://manual.next-engine.net/main/shipment/shp_settei-unyou/12775/ / https://manual.next-engine.net/main/shipment/shp_settei-unyou/11175/ |
| NE-F073 | 出荷確定（一括/個別） | [印刷済み]→[出荷済み] | seen | https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_status-shori/11176/ / https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_status-shori/11177/ |
| NE-F074 | バーコード検品出荷 | 納品書バーコード→商品JAN読取で検品し、完了と同時に出荷確定。対象は受注状態40 | seen | https://manual.next-engine.net/main/shipment/shp_settei-unyou/11178/ / https://manual.next-engine.net/main/shipment/shp_settei-unyou/12773/ |
| NE-F075 | モールへの出荷実績反映 | 楽天：発送完了報告API自動、Amazon：出荷通知API（予約→約5分ごと）、Yahoo!：ステータス更新自動、CSV反映も | seen | https://manual.next-engine.net/main/shipment/shp_settei-unyou/20649/ / https://manual.next-engine.net/main/shipment/shp_settei-unyou/12922/ / https://manual.next-engine.net/main/orders/ord_overview/12201/ |
| NE-F076 | 一括注文完了 | Amazon・Yahoo!の受注をまとめて出荷通知 | seen | https://manual.next-engine.net/main/shipment/shp_settei-unyou/34830/ |
| NE-F077 | 欠品処理 | 引当済みだが実在庫がない場合に引当を外し[引当待ち]へ | seen | https://manual.next-engine.net/main/shipment/shp_keppin/11771/ |
| NE-F078 | 返品処理 | 売上返品（良品→在庫戻し／不良→不良在庫）、返品事由、返品伝票の検索・修正、メーカー返品、償却 | seen | https://manual.next-engine.net/main/shipment/shp_keppin/11770/ / https://manual.next-engine.net/main/shipment/shp_keppin/11773/ / https://manual.next-engine.net/main/shipment/shp_keppin/42559/ |
| NE-F079 | 倉庫システム連携（出荷依頼） | 楽天スーパーロジ、ロジザード、LogiMoPro、Yahoo!ロジスティクス等へ商品・入荷予定・出荷依頼を送り実績を取込 | seen | https://manual.next-engine.net/main/orders/ord_system-renkei/logi/16215/ / https://manual.next-engine.net/main/shipment/shp_system-renkei/logi/18205/ / https://manual.next-engine.net/main/shipment/shp_system-renkei/logi/17482/ |
| NE-F080 | メール便容量管理 | 商品名の[M便 ?/?]表記で容量オーバーを判定 | seen | https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_status-shori/12712/ |
| NE-F081 | 複数倉庫の運用 | 倉庫が複数ある場合の運用方法 | seen | https://manual.next-engine.net/main/shipment/shp_settei-unyou/19840/ |

## F 決済・入金
| ID | 機能名 | 説明 | 状態 | 出典 |
|---|---|---|---|---|
| NE-F082 | 入金状況更新（手入力/CSV/API） | 入金済みにすると[入金待ち]から進む。楽天共通決済・Yahoo!等はAPIで自動 | seen | https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_status-shori/10230/ / https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_status-shori/10229/ / https://manual.next-engine.net/main/orders/ord_overview/12201/ / https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_torikomi/juchu__rakuten/20977/ |
| NE-F083 | 代引受注の入金登録 | 出荷後の代引入金登録 | seen | https://manual.next-engine.net/main/shipment/shp_settei-unyou/19843/ |
| NE-F084 | 後払い連携 | NPコネクトPRO（約20分間隔）、NP後払い、後払い.com、スコア@払い、電算システム等の与信依頼〜出荷報告 | seen | https://manual.next-engine.net/main/orders/ord_system-renkei/17072/ / https://manual.next-engine.net/main/orders/ord_system-renkei/17943/ |
| NE-F085 | クレジット承認管理 | 承認番号・承認額・承認日・FAX印刷日などを伝票に保持、カード承認FAX、請求CSV | seen | API: https://developer.next-engine.com/llms-a77e40e4.txt / https://manual.next-engine.net/main/orders/ord_system-renkei/34261/ |
| NE-F086 | 店舗との金額差異確認 | Yahoo!・Amazonの店舗側金額と比較 | seen | https://manual.next-engine.net/main/shipment/shp_settei-unyou/12918/ |
| NE-F087 | 見積書・請求書・領収書・合算請求書 | 伝票からPDF出力、請求書の合算出力 | seen | https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_data/17669/ / https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_data/17670/ / https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_data/17671/ / https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_data/52216/ |

## G 顧客管理
| ID | 機能名 | 説明 | 状態 | 出典 |
|---|---|---|---|---|
| NE-F088 | 顧客マスタ | 氏名・住所・生年月日・性別等を登録、受注伝票へ呼び出し、顧客マスタから伝票作成 | seen | https://manual.next-engine.net/main/orders/ord_kokyaku/52737/ / https://manual.next-engine.net/main/orders/ord_kokyaku/55635/ |
| NE-F089 | 顧客マスタ自動生成 | 受注情報から自動登録（自動実行処理）、過去受注の一括登録 | seen | https://manual.next-engine.net/main/orders/ord_kokyaku/53549/ |
| NE-F090 | ブラック顧客 | 顧客区分99で登録→夜間メンテ後に有効。メール一致（なければ電話）で店舗横断判定し[確認待ち]へ | seen | https://manual.next-engine.net/main/orders/ord_torikomi-shori/juchu_status-shori/5836/ |
| NE-F091 | 顧客情報マスキング | 出荷済/キャンセル伝票の個人情報を不可逆に伏字化（1回1,000件）。既定は管理ロールのみ | seen | https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_koushin/67952/ |
| NE-F092 | 購入回数・TOP100 | 購入金額・回数TOP100、購入回数でメールテンプレ切替 | seen | https://manual.next-engine.net/main/orders/ord_data/11170/ / https://manual.next-engine.net/main/orders/ord_mail/mail_settei/14862/ |

## H 発注・仕入
| ID | 機能名 | 説明 | 状態 | 出典 |
|---|---|---|---|---|
| NE-F093 | 仕入先マスタ | 手入力/CSV、検索、削除 | seen | https://manual.next-engine.net/main/product/prd_hatchu-siire/20281/ |
| NE-F094 | 発注伝票（手入力/発注計算） | 発注点・在庫定数などから自動計算で発注伝票作成。予定納期を明細/商品ごとに登録 | seen | https://manual.next-engine.net/main/product/prd_hatchu-siire/20286/ / https://manual.next-engine.net/main/product/prd_hatchu-siire/24247/ |
| NE-F095 | 発注書テンプレート・ダウンロード | ダウンロードで「発行済」へ | seen | https://manual.next-engine.net/main/product/prd_hatchu-siire/20280/ / https://manual.next-engine.net/main/product/prd_hatchu-siire/20287/ |
| NE-F096 | 仕入伝票と発注残消込 | 仕入伝票作成で最古の発注から消し込み（順序設定可）、在庫入庫 | seen | https://manual.next-engine.net/main/product/prd_hatchu-siire/20290/ / https://manual.next-engine.net/main/product/prd_hatchu-siire/20289/ / https://manual.next-engine.net/main/product/prd_hatchu-siire/35512/ |
| NE-F097 | 卸先マスタ | 卸先を登録し伝票の購入者・送り先へ呼び出し、商品別卸先 | seen | https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/11159/ / API: https://developer.next-engine.com/llms-c905efda.txt |

## I 分析・帳票
| ID | 機能名 | 説明 | 状態 | 出典 |
|---|---|---|---|---|
| NE-F098 | トップ画面ダッシュボード | 受注状態件数、販売実績、在庫金額、自動出荷率（無修正で出荷された割合）、店舗別、売れ筋 | seen | https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/9220/ |
| NE-F099 | 各種情報（集計） | 受注速報、売上速報、月別店舗別売上、日別/月別受注件数、受注発注キャンセル商品一覧、自動実行処理状態 など | seen | https://manual.next-engine.net/main/starter/str_overview/kiso_menu-name/11900/ |
| NE-F100 | 動きのない商品・店舗別売上 | 不動在庫、受注日/出荷日基準の店舗別売上 | seen | https://manual.next-engine.net/main/orders/ord_data/11171/ / https://manual.next-engine.net/main/orders/ord_data/12328/ |
| NE-F101 | 集計データ出力・DL/UL履歴 | 集計データのCSV出力、ダウンロード/アップロード履歴 | seen | https://manual.next-engine.net/main/starter/str_overview/kiso_kyoutsuu/8068/ / https://manual.next-engine.net/main/starter/str_overview/kiso_kyoutsuu/8070/ |

## J 権限・ユーザー・ログ
| ID | 機能名 | 説明 | 状態 | 出典 |
|---|---|---|---|---|
| NE-F102 | 担当者と権限グループ | 担当者追加、権限グループで機能ごとに制限（チェック＝制限） | seen | https://manual.next-engine.net/main/starter/str_tantousha-kengen/8074/ / https://manual.next-engine.net/main/starter/str_tantousha-kengen/22770/ |
| NE-F103 | プラットフォームのメンバー役割 | 管理者／一般／ゲスト、開発権限、アプリのみ利用 | seen | https://manual.next-engine.net/pf/pf001/ |
| NE-F104 | 二段階認証・多要素認証・ログイン通知 | メールOTP（標準）または認証アプリ、新規ログイン通知 | seen | https://manual.next-engine.net/main/starter/str_overview/kiso_kyoutsuu/68119/ / https://manual.next-engine.net/main/starter/str_overview/kiso_kyoutsuu/63845/ |
| NE-F105 | 実行結果のお知らせ | 非同期処理（CSV取込等）の結果通知。APIにもある | seen | https://manual.next-engine.net/main/starter/str_overview/kiso_kyoutsuu/22832/ / API: https://developer.next-engine.com/api |
| NE-F106 | テスト環境 | メイン機能のテスト環境を発行（マスキングは全伝票対象） | seen | https://manual.next-engine.net/main/orders/ord_denpyo/j-denpyo_koushin/67952/ / https://manual.next-engine.net/partner/ |

## K API・拡張
| ID | 機能名 | 説明 | 状態 | 出典 |
|---|---|---|---|---|
| NE-F107 | 公開API | 43カテゴリ138エンドポイント（受注伝票13、区分情報31、店舗マスタ6 等）。全てPOST。webhookなし | seen | https://developer.next-engine.com/api / https://developer.next-engine.com/llms.txt |
| NE-F108 | アプリストア | 無料/有料アプリ。公式アプリ（カスタムデータ作成、受注伝票一括更新、ダッシュボード 等）とサードパーティ | seen | https://next-engine.net/app/ / https://manual.next-engine.net/main/starter/str_overview/kiso_app/51449/ |
| NE-F109 | アプリ開発・販売 | 開発権限メンバーがアプリ作成、料金プラン設定、審査申込で販売。支払明細書で報酬確認 | seen | https://manual.next-engine.net/partner/ / https://manual.next-engine.net/pf/pf002/ |
| NE-F110 | 拡張機能（メイン画面内の起動） | アプリを伝票画面などから起動する「拡張機能」型、単独機能型のサンプル | seen | https://developer.next-engine.com/llms.txt |

## L 料金・契約
| ID | 機能名 | 説明 | 状態 | 出典 |
|---|---|---|---|---|
| NE-F111 | 受注件数従量課金 | 基本3,000円で200件まで、以降段階単価。取込した全受注（キャンセル含む）が対象 | seen | https://next-engine.net/price/ |
| NE-F112 | 1契約＝1事業者 | 運営事業者が異なる店舗は別契約 | seen | https://manual.next-engine.net/keiyaku/kt001/ |
| NE-F113 | 3か月自動更新 | 解約は満了1か月前まで | seen | https://manual.next-engine.net/keiyaku/kt002/ |
| NE-F114 | 設定ナビ | 画面内で初期設定の順番を案内（店舗登録→在庫連携→受注処理→テスト） | seen | https://manual.next-engine.net/start/ / https://manual.next-engine.net/main/settei-guide/tenpo-start/65577/ |

件数：114機能（すべて seen）。
