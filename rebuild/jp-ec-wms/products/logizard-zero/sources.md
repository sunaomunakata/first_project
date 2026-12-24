# ロジザードZERO（ロジザード株式会社） 出典一覧

更新日 2026-12-24（ループ2）

用語：WMS＝倉庫管理システム（Warehouse Management System）。OMS＝受注管理システム（Order Management System）。API＝外部システムからデータをやり取りするための接続口。3PL＝物流業務を荷主から請け負う物流代行事業者。SKU＝在庫を管理する最小単位（色・サイズ違いを区別した商品）。 WES＝倉庫運用管理システム（Warehouse Execution System、ロボットなど設備の動きを束ねる仕組み）。

すべて 2026-12-24 にアクセス。WebFetch で本文を読めたものだけを「取得済み」とし、検索結果の要約しか得られなかったものは「検索のみ」と記す。features.md などで status=seen を付けたのは「取得済み」の出典だけ。

| # | URL | 種類 | 取得 | 一行メモ |
|---|---|---|---|---|
| S1 | https://www.logizard-zero.com/ | 公式トップ | 取得済み | 対象（3PLと荷主の両方）、稼働2,000現場以上、約7割がカスタマイズなし、最短1か月、多言語、365日サポート |
| S2 | https://www.logizard-zero.com/services/ | 公式・機能概要 | 取得済み | 品質区分、有効期限、先入先出、ロット・シリアル、セット品、トータル／フロア別／ペーパーレスピッキング、セキュリティ、帳票名 |
| S3 | https://www.logizard-zero.com/services/usage-fee/ | 公式・料金 | 取得済み | 初期費用（ライセンス・導入支援）と月額（利用料・サポート）の構成のみ。金額は非公開。アドオン開発プラン・専用環境プラン |
| S4 | https://www.logizard-zero.com/linkage/ | 公式・連携一覧 | 取得済み | 100以上の周辺システムと連携実績。カート、OMS、基幹、後払い、ロボット。自動連携（API・FTP）と手動連携（CSV、マッピング機能） |
| S5 | https://www.logizard-zero.com/services/movie/ | 公式・動画ページ | 取得済み | 運用紹介動画（10分34秒）の7章構成：導入効果、運用、入荷、棚移動、出荷、在庫照会、棚卸 |
| S6 | https://www.youtube.com/watch?v=mvhPcRUQpL0 | 公式動画（YouTube） | メタデータのみ取得（ループ2） | yt-dlp（動画ダウンロード用の公開ツール）でタイトル・長さ635秒・公開日2018-01-05・説明文は取得。字幕なし・チャプターなし。動画本体はYouTubeのボット確認で2回とも拒否（回避はしていない）。画面の中身は未確認 |
| S7 | https://www.logizard-zero.com/faq/ | 公式・よくある質問 | 取得済み | 2012年9月販売開始、1日10〜2万件出荷、返品バーコード、固定／フリーロケーション、API仕様は非公開、導入の5段階、ハンディのレンタル90%以上 |
| S8 | https://www.logizard-zero.com/services/inquiry/ | 公式・在庫照会 | 取得済み | ロケーション軸の在庫照会と商品軸の在庫状況照会、空ロケーション一覧 |
| S9 | https://www.logizard-zero.com/services/repeat/ | 公式・同梱物管理 | 取得済み | 購入回数・日付・ショップ・金額・ポイント等を条件にした同梱パターン、明細書印字除外、検品対象外 |
| S10 | https://www.logizard-zero.com/services/warehouse/ | 公式・3PL向け | 取得済み | 複数荷主対応が標準、入出荷件数とステータス確認、荷主紹介サービス |
| S11 | https://www.logizard-zero.com/services/robot/ | 公式・ロボット連携 | 取得済み | Geek+、HIKROBOT、ラピュタ、t-Sort（WES「+Hub」経由）。ピッキング支援型ロボットでも引当・出荷検品の前後はWMSが担うという一般的説明。ロボットの型（棚搬送・協働）の明記は再取得時に確認できず |
| S12 | https://www.logizard-zero.com/zerostore/ | 公式・店舗管理オプション | 取得済み | 店舗在庫と倉庫在庫の自動連携 |
| S13 | https://apps.shopify.com/zero-1?locale=ja | Shopifyアプリストア（公式アプリ） | 取得済み | 中継サービス「ZERO-LINK」経由。商品・受注→ZERO、出荷実績・在庫→Shopify。在庫は差分（最短10分）か日次。ロケーションは1つのみ。レビュー0件 |
| S14 | https://pca.jp/area_product/webapi/images/logizard_zero/logizard_zero.pdf | 公式パンフレット（PCA社サイト掲載） | 取得済み（PDFから文字抽出） | 標準機能＋アドオン開発の方針、誤ピッキング時にブザーと振動、荷姿管理、WES連携、主要事例。PDF作成日2025-08-29。ループ2で2ページ目のノートPCに写る管理画面（在庫照会）を作業用フォルダで拡大して目視（画像は保存していない） |
| S15 | https://www.logizard-zero.com/cases/grandprix.html | 導入事例（コンタクトレンズEC） | 取得済み | 入荷時ロット記録、受注管理システムでSKU分解、自動梱包機をAPI接続し未検品品をはじく、エリア別棚卸、1日約4,000件 |
| S16 | https://www.logizard-zero.com/cases/campanela.html | 導入事例（アウトドア用品EC） | 取得済み | 約1か月で稼働、条件で絞ったピッキングリストのグループ出荷、フリーロケーション、棚バーコード出力、受注取込エラーの問い合わせ |
| S17 | https://www.logizard-zero.com/cases/attention.html | 導入事例（アパレル） | 取得済み | フリーロケーション、複数荷主を同じフロアで管理 |
| S18 | https://www.logizard-zero.com/cases/madras.html | 導入事例（靴メーカー、専用環境） | 取得済み | 翌朝一括バッチ編成、間口ごとの送り状自動仕分け、入荷のSKU分解開発、作業時間約20%減 |
| S19 | https://www.logizard-zero.com/cases/zero/ec/ | 導入事例一覧（通販） | 取得済み | 通販22社の事例一覧 |
| S20 | https://www.lnews.jp/2024/10/q1017703.html | 物流ニュース（2024-10-17） | 取得済み | 佐川急便のAPIと連携。引当または出荷検品の後に送り状PDFを自動生成。以前はCSVを手作業で取り込み |
| S21 | https://ecnomikata.com/ecnews/34292/ | EC業界ニュース（2022-03） | 取得済み | ヤマト系「スマートCat」と標準連携。送り状の後発行、送り状・納品書の一体型帳票。問い合わせ番号がZEROへ戻る |
| S22 | https://ecnomikata.com/ecnews/25664/ | EC業界ニュース（2020） | 取得済み | ネクストエンジンと自動連携。受注・商品→ZERO（2020年1月）、在庫・出荷報告→ネクストエンジン（2020年4月） |
| S23 | https://www.commercepick.com/?p=67875 | EC業界ニュース（2025-06-19） | 取得済み | OMS「BOSS」とAPI連携。受注・出荷完了・在庫のやり取り |
| S24 | https://www.commercepick.com/archives/82564 | EC業界ニュース（2026-01-14） | 取得済み | OMS「TEMPOSTAR」と自動連携。受注→ZERO、出荷実績・在庫→TEMPOSTAR。商品マスタはCSV |
| S25 | https://ecnomikata.com/ecnews/33700/ | EC業界ニュース（2022-02） | 取得済み | 固定式スキャナー検品アプリ「LogiScanner」：入荷検品、現物入荷検品、卸・通販の出荷検品、三点検品 |
| S26 | https://www.logi-today.com/972275 | 物流ニュース（2026-07-02） | 取得済み | 2026年10月1日以降の新規見積から価格体系を改定。既存契約は据え置き |
| S27 | https://www.issoh.co.jp/column/details/20258/ | 第三者の解説記事 | 取得済み | ロット若番順引当、単一ロット出荷制御、3PL向けの従量／固定課金、サポート月15,000円の記述（日付不明）、API利用の手順。ループ2再取得：アイミツの月90,000円・初期200,000円は隣の欄のクラウドトーマスの金額で、ZEROの欄は要問合せと明記 |
| S28 | https://it-trend.jp/warehouse_management_system/4525/review | レビューサイト（ITトレンド） | 取得済み | 総合4.8（13件、★5が10件・★4が3件）。集計機能がない、注文取消機能の追加、ハンディをレンタルから買取へ切り替える際にレンタル費を無駄にしたくない、という要望（「レンタル費が高い」という記述はない） |
| S29 | https://it-trend.jp/warehouse_management_system/4525/review/86640 | レビュー個票 | 取得済み | 3PL、従量課金で中小荷主に向く。料金計算機能がほしい |
| S30 | https://it-trend.jp/warehouse_management_system/4525/review/86675 | レビュー個票 | 取得済み | 属人化が解消。導入時の設定ミスで伝票表示が誤った |
| S31 | https://it-trend.jp/warehouse_management_system/4525/review/86680 | レビュー個票 | 取得済み | 専用ハンディの読み取り精度、必要情報だけの画面。分析ダッシュボードがない（2021年時点） |
| S32 | https://it-trend.jp/warehouse_management_system/4525/review/86664 | レビュー個票 | 取得済み | ECと卸の在庫融通が正確に。より安価なプランを要望 |
| S33 | https://www.itmedia.co.jp/itselect/product/259/ | 比較サイト（ITセレクト、ITreview評価を転載） | 取得済み | 総合4.3（7件中3件掲載）。管理画面の検索・入出力が重い、UIが古い、セット組の負荷、独自帳票はカスタマイズ |
| S34 | https://www.aspicjapan.org/asu/service/19767 | 比較サイト（アスピック） | 取得済み | 料金非公開、口コミ0件、稼働数No.1の主張 |
| S35 | https://netshop.impress.co.jp/node/13834 | EC業界ニュース（3PL事例） | 取得済み | 西京物流サービス。バーコード検品、出荷検品の映像録画連携オプション（クラウドカメラ） |
| S36 | https://www.lnews.jp/2024/11/q1113601.html | 物流ニュース（2024-11） | 取得済み | Grand Prix事例の報道。導入前の出荷ミス0.1%前後 |
| S37 | https://www.lnews.jp/2026/11/s1110604.html | 物流ニュース（2026-11） | 取得済み | 就労支援型の物流拠点。目視照合で月30〜50件の誤配送→バーコード検品でほぼゼロ |
| S38 | https://www.itreview.jp/products/logizard-zero/reviews | レビューサイト（ITreview） | 取得失敗（ループ2でも2回503、Retry-After 3600秒） | 本文は読めず。S33の転載で代替 |
| S39 | https://saas.imitsu.jp/cate-wms/service/3334/price | 比較サイト（アイミツ） | 取得失敗（ループ2でも本文空。製品トップ /3334 も空） | 検索要約は月90,000円などを載せるが本文未確認。S27（ループ2再取得）は「アイミツの料金ページの月90,000円と初期サポート200,000円は隣の欄のクラウドトーマスの金額で、ZEROの欄は要問合せ」と明記 |
| S40 | https://goqsystem.com/manual/manual_pdf?id=156993 | 他社OMSの連携マニュアル（PDF） | 取得失敗（文字抽出不可） | 検索結果の要約では「管理→インポート→ファイル種類・取込パターン選択」の手順。未確認 |
| S41 | https://www.commercepick.com/archives/9099 | EC業界ニュース（2021-10-07） | 取得済み | ゆうパック・ゆうパケット向けに日本郵便専用形式の出荷詳細CSVを出力する機能。取込先ソフト・送り状番号の戻し方は記載なし |
| S42 | https://www.lnews.jp/2026/08/s0820503.html | 物流ニュース（2026-08-20） | 取得済み | AI在庫分析の提供開始。AIに原因・改善策を相談、分析結果をCSV出力。料金記載なし |
| S43 | https://www.lnews.jp/2026/09/s0929607.html | 物流ニュース（2026-09-29） | 取得済み | Philと API連携。販売・在庫データと倉庫の実績データを「リアルタイムに同期」と表現。方向の内訳・間隔・返品の記載なし |
| S44 | https://www.logi-today.com/1004902 | 物流ニュース（2026-09-29） | 取得済み | Phil→ZEROに入荷予定・出荷予定、ZERO→Philに確定した入荷実績・出荷実績。間隔・返品の記載なし |
| S45 | https://kigyolog.com/tool.php?id=2749 | 第三者のツール紹介記事（企業ログ） | 取得済み（ループ2再取得） | 更新日2026-11-12。比較表の列はZERO／クラウドトーマス／W-KEEPERの順で、ZEROの初期・月額欄は「要問合せ」。月90,000円などの金額はクラウドトーマスの列の内容と読める（ループ1の「ZEROの金額」という読みは誤り）。本文に「公式サイトでは料金を確認できなかった」。口コミ3件は公式HP参照。デメリット欄に画面が複雑・在庫一覧が見にくいことがある |
| S46 | https://meetsmore.com/products/logizard-zero | 比較サイト（ミツモア） | 取得済み | 料金は要問い合わせ、口コミ0件 |
| S47 | https://www.commercepick.com/?p=88930 | EC業界ニュース | 検索のみ | ノーコードの基幹業務システム（ERP＝Enterprise Resource Planning）「GEN」との自動連携（検索要約では2026-03-24）。本文未確認のため features には不採用 |
| S48 | https://www.commercepick.com/archives/67647 | EC業界ニュース | 検索のみ | KURANDO「ロジボード」とAPI連携（作業進捗の可視化）。本文未確認のため不採用 |
| S49 | https://www.itreview.jp/products/logizard-zero/price | レビューサイト（ITreview価格ページ） | 取得失敗（503） | 検索要約では「価格情報は現在調査中」 |

## ループ2で追加した出典（2026-12-24 アクセス）

| # | URL | 種類 | 取得 | 一行メモ |
|---|---|---|---|---|
| S50 | https://irtv.jp/wp-content/uploads/2026/04/（ロジザード-クラウドWMSの決定版「ロジザードZERO」.pdf） | 公式の説明資料（IR動画S51の配布PDF、28ページ、2026年4月掲載） | 取得済み（PDFの文字抽出と、ページ画像を作業用フォルダで目視。画像はリポジトリに保存していない） | 基本の業務フロー図（入荷受付→入荷検品→入荷確定→入荷実績、出荷指示→引当処理→帳票出力・送り状発行→ピッキング→出荷検品→出荷完了→出荷実績）、運用イメージ（管理画面で「引当、出荷指示画面」からピッキングリスト印刷）、HTのエラー文言3種、返品理由登録、3点検品、分納出荷指示、出荷先バッチ、リアルタイム状況画面（5分自動更新）、受払・滞留在庫検索、発注点メール、複数倉庫照会の表示例、ISMS・Pマーク・SOC2 Type2（2026年1月） |
| S51 | https://www.youtube.com/watch?v=p2LEv40eJAI | IR動画（IRTV、2026-05-07公開、2,556秒） | メタデータのみ（タイトル・説明・章立て） | 章：特長 1:12〜、機能 8:45〜、運用方法 32:00〜。説明欄にS50のPDFリンク。動画本体は未視聴 |
| S52 | https://www.youtube.com/watch?v=3sitiWkgLZA | 公式動画 CHAPTER 02（46秒、2018-02-02） | メタデータのみ（自動生成チャプターにナレーションの文が並ぶ） | 0:04〜0:46：運用案内→商品マスタ作成→CSV連携を想定した設計→受注・販売管理システムからCSVをダウンロードして取込→必要ならロット・有効期限・入荷日管理 |
| S53 | https://www.youtube.com/@logizard_official（yt-dlp の検索 "ytsearch25:ロジザードZERO" の結果一覧） | 公式チャンネルの動画一覧 | メタデータのみ | まるわかり動画の章別動画：02（46〜47秒）、03入荷（122秒）、04棚移動（34秒）、05出荷（139秒）、06在庫照会（62〜63秒）、07棚卸（91秒）。03・04・07は詳細取得がボット確認で拒否 |
| S54 | https://base.next-engine.org/apps/2702/detail/ | OMS側アプリストア（ネクストエンジン、提供ロジザード） | 取得済み | NE→ZERO：商品マスタ、受注を出荷指示データとして取込。ZERO→NE：出荷完了後に送り状番号入りの出荷実績、卸出荷・B品化などの差分在庫、夜間に在庫を比較し差分だけ連携。取消の記載なし。レビュー0件（/reviews/） |
| S55 | https://base.next-engine.org/apps/5732/detail | OMS側アプリストア（ZERO-LINK1版） | 取得済み | S54と同じ方向。日次在庫連携はZEROの在庫数でNEを上書き。取消・受注状態の更新の記載なし |
| S56 | https://next-engine.net/faq/function-souko-renkei-61/ | ネクストエンジン公式FAQ | 取得済み | 出荷指示・出荷実績・在庫数を自動連携できる。アプリの種類はロジザード側で確認 |
| S57 | https://www.otsuka-shokai.co.jp/erpnavi/product/aparevo/column-240620.html | 販売代理店のコラム（2024-06-20） | 取得済み | NE連携アプリで商品・通販出荷・出荷実績・送り状番号更新・在庫を連携。土日祝の手動連携が不要に。自動連携の利用はまだ少ないとの記述 |
| S58 | https://www.lnews.jp/2020/04/m0407305.html | 物流ニュース（2020-04-07） | 取得済み | NE連携アプリは当時 初期0円・月1万円（税別）、SFTPアップロード月2,000円〜 |
| S59 | https://base.next-engine.org/apps/2702/pricing/ | OMS側アプリストアの料金欄 | 取得済み | 現在の表示は初期0円・月額0円・利用者数無制限（S58の2020年の月1万円と異なる。日付の記載なし） |
| S60 | https://www.hunglead.com/solution/boss-functions/integration-with-logizard-zero.html | OMS（BOSS）提供元の解説（2025-07-18公開） | 取得済み | BOSS側で受注が「発送待ち」になると出荷指示が自動でZEROへ。送り状番号など出荷実績が自動でBOSSに登録され、モール・カートへ反映。間隔・取消の記載なし |
| S61 | https://it-trend.jp/warehouse_management_system/4525/review/86671 | ITトレンド個票（2021-12-24、★5） | 取得済み | 誤出荷ほぼゼロ、パートだけで出荷。細かく仕分けて伝票発行するのに管理画面で何度もクリックが必要。ベンダー返信で「カンタン引当機能」（検索条件をマスタに保存し、その条件で引当）を案内 |
| S62 | https://it-trend.jp/warehouse_management_system/4525/review/93468 | ITトレンド個票（2022-01-25、★5） | 取得済み | カスタマイズなしで一括管理。在庫照会から入荷履歴・在庫変動履歴へワンクリックで飛べるとよい |
| S63 | https://it-trend.jp/warehouse_management_system/4525/review/94153 | ITトレンド個票（2022-01-27、★5） | 取得済み | 安定性・汎用性・サポート。月間の入出荷件数・点数の集計機能がない。障害は数年に一度程度 |
| S64 | https://it-trend.jp/warehouse_management_system/4525/review/86654 | ITトレンド個票（2021-12-24、★5） | 取得済み | 導入から稼働が短く直感的。HTをレンタルから買取へ、払ったレンタル費を無駄にせず切り替えたい。サポート3・管理のしやすさ3 |
| S65 | https://it-trend.jp/warehouse_management_system/4525/review/86642 | ITトレンド個票（2021-12-24、★5） | 取得済み | 受注を複数グループに分けて引当できる点を評価。データ取込が遅い、注文取消ができるようにしてほしい、Windows更新の影響。参考費用：初期250〜499万円、年100〜249万円（投稿者の自己申告） |
| S66 | https://it-trend.jp/warehouse_management_system/4525/review/86640 | ITトレンド個票（2021-12-24、★4） | 取得済み | S29と同一のレビュー（3PL、従量課金、料金計算機能の要望）。ベンダー返信で料金計算は一部顧客で個別開発の実績 |
| S67 | https://it-trend.jp/warehouse_management_system/4525/review/137069 | ITトレンド個票（2022-06-03、★5） | 取得済み | 化粧品。ロット・先入先出が合う。検品エラーを音と振動で知らせる。管理画面が古い印象、権限まわりの画面を変えやすくしてほしい |
| S68 | https://it-trend.jp/warehouse_management_system/4525/review/136876 | ITトレンド個票（2022-06-03、★5） | 取得済み | カート・管理システムとの連携がスムーズ。クラウドのため細かい要望に応えられない部分がある。価格3・導入のしやすさ3 |
| S69 | https://it-trend.jp/warehouse_management_system/4525/review/138939 | ITトレンド個票（2022-06-13、★4） | 取得済み | 卸・小売。連携データとエクスポートの抽出パターンが柔軟。受払の抽出に引当が混ざるので入出庫と在庫調整だけで出したい。在庫資産台帳の抽出条件を増やしてほしい |
| S70 | https://it-trend.jp/warehouse_management_system/4525/review/192142 | ITトレンド個票（2023-11-14、★5） | 取得済み | 荷主と物流会社が同じ画面を見られ、権限で編集範囲を分けられる。機能が多く使い方が複雑、新規商品の自動採番、使い方動画がほしい。使いやすさ3・価格3 |
| S71 | https://www.youtube.com/watch?v=rF5u2Rq6avY | 公式動画（2023-02-10、298秒） | メタデータのみ | 章：悩み0:19、WMSとは0:47、選定ポイント1:44、ZEROの特長2:57。画面の中身は未確認 |
