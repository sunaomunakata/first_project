# ロジクラ（現 freee在庫管理）出典一覧

更新日 2026-12-24（ループ2）

対象：ロジクラ（株式会社ロジクラ）。スマートフォンで入荷・出荷・棚卸を行う、小規模事業者向けのクラウド在庫管理・倉庫管理サービス。2026年4月15日から親会社のフリー株式会社（freee）が「freee在庫管理」の名で提供しているが、公式サイト（logikura.jp）とヘルプセンターは2026-12-24時点もロジクラの名で掲載している（[S1][S10][S52]）。
用語：WMS＝倉庫管理システム（Warehouse Management System）、OMS＝受注管理システム（Order Management System、ネット通販の注文をまとめて処理する仕組み）、POS＝店舗のレジシステム（Point of Sale）、API＝外部システムとデータをやり取りする窓口（Application Programming Interface）、SKU＝在庫管理の最小単位（Stock Keeping Unit）、3PL＝物流業務の代行事業者（Third Party Logistics）、CSV＝カンマ区切りのデータファイル、NE＝ネクストエンジン（OMS）、OCR＝画像から文字を読み取る仕組み。

アクセス日はすべて 2026-12-24。種別：公式＝公式サイト、ヘルプ＝公式ヘルプセンター（docs.channel.io/logikura_help）、報道＝プレスリリース配信・業界メディア、口コミ＝レビューサイト・アプリストア、二次＝第三者の比較サイト。
取得方法：WebFetch（本文を要約して読む）。ヘルプセンターは curl では HTTP 403 だったため、WebFetch のみで読んだ（回避はしていない）。
注意：ヘルプ記事の一部で、本文末尾の目次欄に読み手（AI）向けの指示らしき文があった旨を取得ツールが報告した。指示には従っていない。仕様の読み取りには影響なし。

| # | URL | 種別 | 一行メモ |
|---|---|---|---|
| S1 | https://logikura.jp/ | 公式 | 製品トップ。EC・店舗・卸の複数チャネル向け、累計アカウント36,000社突破、スマホアプリで検品（専用端末不要）、Android版2026年2月18日リリース、14日間無料 |
| S2 | https://logikura.jp/plan/ | 公式 | 料金。Lite 年契約月16,000円／月契約19,000円（出荷300件/月まで無料、1拠点、超過25円/件）、Premium 年40,000円／月49,000円（2,000件/月、2拠点、超過10円→5円→2円の段階）、Enterprise 要問合せ、プラン別機能 |
| S3 | https://logikura.jp/function/ | 公式 | 機能一覧（入荷・入庫／在庫／出荷・出庫）と連携先（NE、Shopify、CROSS MALL、STORES） |
| S4 | https://logikura.jp/function/receiving-inventory/ | 公式 | 入荷＝検品して在庫に数える、入庫＝棚に入れて紐付ける、の定義。アプリのカメラでバーコード検品、ラベル発行 |
| S5 | https://logikura.jp/function/shipping-inventory/ | 公式 | 出荷機能。スマホへの出荷指示、納品書、送り状CSV（ヤマト・佐川と記載）、追跡番号スキャンで出荷確定、出荷グループ、3つのピッキング方式 |
| S6 | https://logikura.jp/function/inventory/ | 公式 | 在庫機能。フリーロケーション、ロット・期限、セット品、複数拠点、権限、在庫変動ログ、ラベル印刷 |
| S7 | https://logikura.jp/case/ | 事例 | 導入事例一覧（31件中11件表示）。Shopify連携の事例が大半 |
| S8 | https://logikura.jp/3pl/ | 公式 | 発送代行業者の無料紹介サービス。「導入企業2万社超」と記載（S1 の36,000社と不一致） |
| S9 | https://corp.logikura.jp/ | 公式 | 運営会社サイト。理念とEC・倉庫事業者向けSaaSの説明のみ |
| S10 | https://docs.channel.io/logikura_help/ja | ヘルプ | ヘルプセンタートップ。14カテゴリ（出荷23、入荷14、在庫28、外部連携159、FAQ80記事など） |
| S11 | https://docs.channel.io/logikura_help/ja/articles/%E5%85%A5%E8%8D%B7%E3%83%95%E3%83%AD%E3%83%BC-eb03ce2d | ヘルプ | 入荷フロー。3つの入荷方法（WEBで予定登録→アプリ検品が推奨／WEBで実績登録／アプリで実績登録） |
| S12 | https://docs.channel.io/logikura_help/ja/articles/%E5%85%A5%E8%8D%B7%E5%85%A5%E8%8D%B7%E5%AE%9F%E7%B8%BE%E3%81%A8%E3%81%AF%0A-d574aa64 | ヘルプ | 入荷（予定）と入荷実績の違い。実績は仕入先・商品・点数を変更不可 |
| S13 | https://docs.channel.io/logikura_help/ja/articles/%E5%85%A5%E8%8D%B7%E5%85%A5%E8%8D%B7%E5%AE%9F%E7%B8%BECSV%E9%A0%85%E7%9B%AE%E4%B8%80%E8%A6%A7-ac5b1578 | ヘルプ | 入荷CSVの項目の種類。品番かバーコード＋数量が必須、ロットはPremiumかつ申し出た顧客のみ |
| S14 | https://docs.channel.io/logikura_help/ja/articles/%E5%85%A5%E8%8D%B7%E6%A4%9C%E5%93%81%E3%81%99%E3%82%8B-dd3acab8 | ヘルプ | アプリでの入荷検品。スキャン回数で加算、誤品で警告音、予定差異時に残数の入荷予定を作るか選択 |
| S15 | https://docs.channel.io/logikura_help/ja/articles/%E5%87%BA%E8%8D%B7%E4%BA%88%E5%AE%9A%E4%BF%9D%E7%95%99%E4%BD%9C%E6%A5%AD%E4%B8%AD%E5%87%BA%E8%8D%B7%E5%AE%9F%E7%B8%BE%E3%81%A8%E3%81%AF-e8916a3a | ヘルプ | 出荷の状態（予定／保留／作業中／出荷実績）の定義と引当の意味 |
| S16 | https://docs.channel.io/logikura_help/ja/articles/%E5%87%BA%E8%8D%B7%E3%82%92%E9%96%8B%E5%A7%8B%E3%81%99%E3%82%8B-38fbde01 | ヘルプ | 出荷開始＝引当。欠品時はエラーで予定に残る、引当順（注文日・有効期限・ロットはランダム）、欠品情報の用語 |
| S17 | https://docs.channel.io/logikura_help/ja/articles/%E5%87%BA%E8%8D%B7%E3%82%92%E4%BF%9D%E7%95%99%E3%81%99%E3%82%8B-84dd6152 | ヘルプ | 出荷保留。引当だけ先に行う、一部引当済み／引当済み、自動再引当なし |
| S18 | https://docs.channel.io/logikura_help/ja/articles/%E5%87%BA%E8%8D%B7%E3%82%92%E3%82%B0%E3%83%AB%E3%83%BC%E3%83%97%E5%88%86%E3%81%91%E3%81%99%E3%82%8B-d18844ed | ヘルプ | 出荷グループ。締め時間・配送会社・作業者ごと、名前は編集不可、全件確定で自動削除 |
| S19 | https://docs.channel.io/logikura_help/ja/articles/%E3%83%94%E3%83%83%E3%82%AD%E3%83%B3%E3%82%B0%E3%83%AA%E3%82%B9%E3%83%88%E3%82%92%E7%99%BA%E8%A1%8C%E3%81%99%E3%82%8B-9e04e101 | ヘルプ | ピッキングリスト（トータル／オーダー）。保管場所コード順、記載項目、アプリのトータルはPremium限定 |
| S20 | https://docs.channel.io/logikura_help/ja/articles/%E3%83%88%E3%83%BC%E3%82%BF%E3%83%AB%E3%83%94%E3%83%83%E3%82%AD%E3%83%B3%E3%82%B0%E3%82%92%E3%81%99%E3%82%8B-7f9c843b | ヘルプ | アプリでのトータルピッキング。完了後にオーダーピッキング（検品）を行う |
| S21 | https://docs.channel.io/logikura_help/ja/articles/%E3%82%AA%E3%83%BC%E3%83%80%E3%83%BC%E3%83%94%E3%83%83%E3%82%AD%E3%83%B3%E3%82%B0%E6%A4%9C%E5%93%81%E3%82%92%E3%81%99%E3%82%8B-4a20105c | ヘルプ | アプリでのオーダーピッキング・検品と、追跡番号スキャンによる出荷確定。画面要素A〜E |
| S22 | https://docs.channel.io/logikura_help/ja/articles/%E9%80%81%E3%82%8A%E7%8A%B6%E3%82%92%E7%99%BA%E8%A1%8C%E3%81%99%E3%82%8B-4593374b | ヘルプ | 送り状CSVの出力。ヤマトB2クラウド、佐川e飛伝Ⅱ/Ⅲ、日本郵便ゆうプリR・クリックポスト、福山、西濃。代引きの扱い、置き配エラー |
| S23 | https://docs.channel.io/logikura_help/ja/articles/%E8%BF%BD%E8%B7%A1%E7%95%AA%E5%8F%B7%E3%82%92%E6%9B%B4%E6%96%B0%E3%81%99%E3%82%8B-6f6b0fa6 | ヘルプ | 追跡番号CSVの取込。照合キーは出荷コード、列番号を指定、エラー行のスキップ |
| S24 | https://docs.channel.io/logikura_help/ja/articles/%E5%87%BA%E8%8D%B7%E3%82%92%E5%AE%8C%E4%BA%86%E3%81%99%E3%82%8B-a67ef674 | ヘルプ | WEBでの出荷完了（検品なし）。在庫はこの時点で減る、取消不可、100件超は分割推奨 |
| S25 | https://docs.channel.io/logikura_help/ja/articles/%E5%87%BA%E8%8D%B7%E3%82%92%E3%82%AD%E3%83%A3%E3%83%B3%E3%82%BB%E3%83%AB%E3%81%99%E3%82%8B-97aba4ac | ヘルプ | 出荷のキャンセル＝「出荷予定に戻す」。引当解除、出荷実績はキャンセル不可 |
| S26 | https://docs.channel.io/logikura_help/ja/articles/%E5%87%BA%E8%8D%B7%E5%AE%9F%E7%B8%BE%E3%82%92%E4%BD%9C%E6%88%90%E3%81%99%E3%82%8B%E5%87%BA%E8%8D%B7%E3%81%99%E3%82%8B--584d41be | ヘルプ | アプリで出荷実績を直接作る手順（予定なしの出荷） |
| S27 | https://docs.channel.io/logikura_help/ja/articles/%E4%BF%9D%E7%AE%A1%E5%A0%B4%E6%89%80%E3%81%A8%E3%81%AF-05994cfb | ヘルプ | 保管場所（ロケーション）の定義、ラベル、引当禁止 |
| S28 | https://docs.channel.io/logikura_help/ja/articles/%E4%BF%9D%E7%AE%A1%E5%A0%B4%E6%89%80%E3%81%AE%E5%BC%95%E3%81%8D%E5%BD%93%E3%81%A6%E5%84%AA%E5%85%88%E9%A0%86%E4%BD%8D%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6-544b58f3 | ヘルプ | 引当の優先順位。ロット指定＞有効期限昇順＞引当順位＞保管場所コード昇順 |
| S29 | https://docs.channel.io/logikura_help/ja/articles/%E6%A3%9A%E5%8D%B8%E3%81%97%E3%81%A8%E3%81%AF-433cd621 | ヘルプ | 棚卸。棚卸表は在庫一覧と非同期、反映で上書き |
| S30 | https://docs.channel.io/logikura_help/ja/articles/%E6%8B%A0%E7%82%B9%E9%96%93%E7%A7%BB%E5%8B%95%E3%81%A8%E3%81%AF-5392252c | ヘルプ | 拠点間移動。出荷予定と入荷予定を作る、移動先の入荷時に計上 |
| S31 | https://docs.channel.io/logikura_help/ja/articles/基本Shopify連携の仕組み-68499af4 | ヘルプ | Shopify連携の仕組み。注文→出荷予定、出荷確定→フルフィルメント発送済み＋追跡番号、入出荷のみ在庫連携、ロケーションと拠点は1対1 |
| S32 | https://docs.channel.io/logikura_help/ja/articles/Q-Shopify%E3%81%AE%E6%B3%A8%E6%96%87%E3%82%92%E5%8F%96%E3%82%8A%E8%BE%BC%E3%82%81%E3%81%BE%E3%81%9B%E3%82%93%E3%81%A9%E3%81%86%E3%81%97%E3%81%9F%E3%82%89%E3%81%84%E3%81%84%E3%81%A7%E3%81%99%E3%81%8B-59973af1 | ヘルプ | Shopify注文が取り込めない原因（商品未連携、支払状況、発送済み、60日以内） |
| S33 | https://docs.channel.io/logikura_help/ja/articles/Q-%E3%83%AD%E3%82%B8%E3%82%AF%E3%83%A9%E3%81%A7%E5%87%BA%E8%8D%B7%E3%81%97%E3%81%9F%E3%83%87%E3%83%BC%E3%82%BF%E3%81%8C%E9%80%A3%E6%90%BA%E3%81%8C%E3%81%95%E3%82%8C%E3%81%BE%E3%81%9B%E3%82%93%E3%81%A9%E3%81%86%E3%81%97%E3%81%9F%E3%82%89%E3%82%88%E3%81%84%E3%81%A7%E3%81%99%E3%81%8B-9f646754 | ヘルプ | Shopifyへの出荷確定連携。通常1〜3分、自動再試行、ログからリトライ、失敗原因 |
| S34 | https://docs.channel.io/logikura_help/ja/articles/Q-Shopify%E3%81%A7%E6%B3%A8%E6%96%87%E3%82%92%E3%82%AD%E3%83%A3%E3%83%B3%E3%82%BB%E3%83%AB%E8%BF%94%E9%87%91%E3%81%97%E3%81%9F%E5%A0%B4%E5%90%88%E3%83%AD%E3%82%B8%E3%82%AF%E3%83%A9%E3%81%AE%E5%87%BA%E8%8D%B7%E4%BA%88%E5%AE%9A%E3%81%AF%E5%89%8A%E9%99%A4%E3%81%95%E3%82%8C%E3%81%BE%E3%81%99%E3%81%8B-08d3868a | ヘルプ | Shopifyでキャンセル・返金したときの出荷予定の扱い（状態別） |
| S35 | https://docs.channel.io/logikura_help/ja/articles/Q-%E8%BF%94%E5%93%81%E3%81%AF%E3%81%A9%E3%81%86%E3%81%97%E3%81%9F%E3%82%89%E3%82%88%E3%81%84%E3%81%A7%E3%81%99%E3%81%8B-738b2653 | ヘルプ | 返品（Shopify連携時）。返品処理・赤伝の機能はなく、入荷で戻す。不良品は引当禁止の場所へ |
| S36 | https://docs.channel.io/logikura_help/ja/articles/Shopify%E9%80%A3%E6%90%BA%E3%82%A2%E3%83%83%E3%83%97%E3%83%87%E3%83%BC%E3%83%88%E3%81%AE%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B-57f2bf54 | ヘルプ | Shopify連携の新バージョン。保留・作業中で在庫連携、在庫調整も連携、ロケーション別に出荷予定を分ける |
| S37 | https://docs.channel.io/logikura_help/ja/articles/2025%E5%B9%B412%E6%9C%883%E6%97%A5%E3%83%AA%E3%83%AA%E3%83%BC%E3%82%B9Shopify%E6%B3%A8%E6%96%87%E6%83%85%E5%A0%B1%E5%8F%96%E3%82%8A%E8%BE%BC%E3%81%BF%E6%A9%9F%E8%83%BD%E3%81%AE%E6%94%B9%E5%96%84-130a2e28 | ヘルプ | 2025年12月3日、受注取込ボタンの60日制限を撤廃（再連携が必要） |
| S38 | https://docs.channel.io/logikura_help/ja/articles/%E5%9F%BA%E6%9C%AC%E3%83%8D%E3%82%AF%E3%82%B9%E3%83%88%E3%82%A8%E3%83%B3%E3%82%B8%E3%83%B3%E9%80%A3%E6%90%BA%E3%81%AE%E4%BB%95%E7%B5%84%E3%81%BF-fd80a1db | ヘルプ | NE連携の仕組み。受注取込、出荷確定連携（出荷済み＋追跡番号）、入出荷のみ在庫連携、通常拠点のみ |
| S39 | https://docs.channel.io/logikura_help/ja/articles/%E5%9F%BA%E6%9C%AC%E3%83%8D%E3%82%AF%E3%82%B9%E3%83%88%E3%82%A8%E3%83%B3%E3%82%B8%E3%83%B3%E3%81%AE%E5%8F%97%E6%B3%A8%E4%BC%9D%E7%A5%A8%E3%82%92%E3%83%AD%E3%82%B8%E3%82%AF%E3%83%A9%E3%81%AE%E5%87%BA%E8%8D%B7%E4%BA%88%E5%AE%9A%E3%81%A8%E3%81%97%E3%81%A6%E5%8F%96%E3%82%8A%E8%BE%BC%E3%82%80-9ba43b84 | ヘルプ | NE受注取込。対象は印刷待ち・印刷済みの受注のみ、「データを取り込む」で実行 |
| S40 | https://docs.channel.io/logikura_help/ja/articles/%E5%9F%BA%E6%9C%AC%E3%83%8D%E3%82%AF%E3%82%B9%E3%83%88%E3%82%A8%E3%83%B3%E3%82%B8%E3%83%B3%E3%81%8B%E3%82%89%E5%8F%96%E8%BE%BC%E3%81%97%E3%81%9F%E5%87%BA%E8%8D%B7%E4%BA%88%E5%AE%9A%E3%82%92%E5%87%BA%E8%8D%B7%E5%AE%8C%E4%BA%86%E3%81%AB%E3%81%99%E3%82%8B-9f1ab69d | ヘルプ | NEへの出荷完了連携。追跡番号は完了前に登録が必要、後からの変更は反映されない |
| S41 | https://docs.channel.io/logikura_help/ja/articles/%E8%87%AA%E5%8B%95%E5%87%BA%E8%8D%B7%E6%8C%87%E7%A4%BA-7660b414 | ヘルプ | 自動出荷指示。条件ルールで出荷予定を自動で作業中／保留へ、ルールの優先順、自動化されない場合 |
| S42 | https://docs.channel.io/logikura_help/ja/articles/%E6%96%99%E9%87%91%E3%83%97%E3%83%A9%E3%83%B3-c9d754ac | ヘルプ | 料金プランのヘルプ。OMS/POS連携は月額10,000円加算、年間保守費30,000円、基本機能は無料で試せる旨 |
| S43 | https://docs.channel.io/logikura_help/ja/articles/新デザイン移行について-b4c3d899 | ヘルプ | 2023年11月29日のWEB管理画面リニューアル。新旧メニュー対応表、検索条件の保存、出荷保留など |
| S44 | https://docs.channel.io/logikura_help/ja/articles/%E3%83%AD%E3%82%B8%E3%82%AF%E3%83%A9%E6%96%B0%E3%82%A2%E3%83%97%E3%83%AAAndroid%E7%89%88%E3%83%AA%E3%83%AA%E3%83%BC%E3%82%B9%E3%81%AE%E3%81%94%E6%A1%88%E5%86%85--ddc30155 | ヘルプ | 新アプリAndroid版。iPhone・Android両対応、旧アプリは2026年5月31日まで、入荷検品と保管場所登録の同時実行・分納・OCR |
| S45 | https://docs.channel.io/logikura_help/ja/articles/2025%E5%B9%B411%E6%9C%8818%E6%97%A5%E3%83%AA%E3%83%AA%E3%83%BC%E3%82%B9AI%E3%81%AB%E3%82%88%E3%82%8B%E6%B3%A8%E6%96%87%E7%94%BB%E5%83%8F%E8%AA%AD%E3%81%BF%E8%BE%BC%E3%81%BF%E6%A9%9F%E8%83%BD%CE%B2%E7%89%88-a05a3e3e | ヘルプ | AIによる注文画像読み込み（β版）。FAX・PDFの注文書から出荷予定の下書き、月50件まで |
| S46 | https://docs.channel.io/logikura_help/ja/articles/2026%E5%B9%B411%E6%9C%8818%E6%97%A5%E3%83%AA%E3%83%AA%E3%83%BC%E3%82%B9%E4%BA%88%E5%AE%9A%E5%A4%96%E9%83%A8%E9%80%A3%E6%90%BA%E3%81%8B%E3%82%89%E5%8F%96%E3%82%8A%E8%BE%BC%E3%82%93%E3%81%A0%E5%87%BA%E8%8D%B7%E4%BA%88%E5%AE%9A%E3%81%AE%E5%88%86%E5%89%B2%E3%81%AB%E9%96%A2%E3%81%99%E3%82%8B%E4%BB%95%E6%A7%98%E5%A4%89%E6%9B%B4%E3%81%AE%E3%81%94%E6%A1%88%E5%86%85-7333a4d6 | ヘルプ | 2026年11月18日予定：外部連携から取り込んだ出荷予定は分割不可に。分割すると連携先の注文と食い違うため |
| S47 | https://docs.channel.io/logikura_help/ja/categories/%E6%A9%9F%E8%83%BD%E3%83%AA%E3%83%AA%E3%83%BC%E3%82%B9%E3%81%AE%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B-4908ab44 | ヘルプ | 機能リリースのお知らせ一覧（2024年11月〜2026年11月の題名）。本文を読んだのは S36/S37/S44/S45/S46 のみ |
| S48 | https://docs.channel.io/logikura_help/ja/categories/%E3%82%A2%E3%83%97%E3%83%AA%E5%A4%96%E9%83%A8%E3%82%B5%E3%83%BC%E3%83%93%E3%82%B9%E9%80%A3%E6%90%BA%E3%81%AE%E6%93%8D%E4%BD%9C%E6%89%8B%E9%A0%86-aac421ad | ヘルプ | 外部連携の一覧（NE 35記事、Shopify 13＋FAQ 35、CROSS MALL 34、STORES 6、スマレジ 22、自動処理 2、freee会計 8、freee請求書 4） |
| S49 | https://apps.shopify.com/shopify-application-32?locale=ja | 口コミ | Shopifyアプリストア。無料インストール、評価4.6（8件、星1〜3なし）、表示3件のレビュー |
| S50 | https://boxil.jp/service/51074/ | 口コミ | BOXIL。口コミ0件。料金・機能は公式と同じ |
| S51 | https://digitalpr.jp/r/130734 | 報道 | 2026年3月18日、freeeがロジクラを完全子会社化と発表。設立2016年8月4日、代表 榊間浩人、千代田区 |
| S52 | https://digitalpr.jp/r/132996 | 報道 | 2026年4月15日、「ロジクラ」を「freee在庫管理」として提供開始。今後 freee会計との自動仕訳連携を追加予定 |
| S53 | https://it-trend.jp/inventory_control/23875 | 二次 | IT トレンド。レビュー0件、価格は問合せ、最終更新2026年4月30日 |
| S54 | https://www.itreview.jp/products/lojikura/reviews | 口コミ | ITreview。HTTP 503（Retry-After 3600）。実行中に2回試み、2回とも失敗。本文は読めていない。検索結果の要約には「満足度4.2、9件」とあるが未確認のため seen にしない |
| S55 | https://www.youtube.com/watch?v=g2Xb7VK3DAY ／ https://www.youtube.com/watch?v=i8EL9Ghbv3A ／ https://www.youtube.com/watch?v=a3eKgjztJ7w | 動画 | 「ロジクラ使い方」出荷・入荷・在庫移動の操作説明。検索結果の題名のみ（2026-12-24 検証役）。動画ページは本文を返さず、チャンネル名・公開日は未確認 |
| S56 | https://www.youtube.com/watch?v=rozz4tKrEL8 | 動画 | 使い方ウェビナー（検索結果の説明では初期設定・入荷・出荷・棚卸しを含む）。題名のみ |
| S57 | https://www.youtube.com/watch?v=zYNgNsx-1Ms ／ https://www.youtube.com/watch?v=FwCeqmqS3wc | 動画 | Shopify商品連携、NE連携の解説。題名のみ |
| S58 | https://docs.channel.io/logikura_help/ja/articles/基本CROSS-MALLから取込した出荷予定を出荷完了にする-e476b206 | ヘルプ | CROSS MALL取込の出荷を完了すると処理フェーズ「完了」＋追跡番号送信。追跡番号は完了前に登録が必要 |
| S59 | https://docs.channel.io/logikura_help/ja/articles/Q-%E3%83%AD%E3%82%B8%E3%82%AF%E3%83%A9%E3%81%A7%E5%87%BA%E8%8D%B7%E3%81%97%E3%81%9F%E3%83%87%E3%83%BC%E3%82%BF%E3%81%8C%E9%80%A3%E6%90%BA%E3%81%8C%E3%81%95%E3%82%8C%E3%81%BE%E3%81%9B%E3%82%93%E3%81%A9%E3%81%86%E3%81%97%E3%81%9F%E3%82%89%E3%82%88%E3%81%84%E3%81%A7%E3%81%99%E3%81%8B-a5871104 | ヘルプ | CROSS MALL出荷確定連携の失敗時FAQ。ログ「出荷確定連携」で確認、出荷データは再送不可で手動対応、失敗がログに出ないこともある |

## 参照しなかった・読めなかったもの
- 公式のデモ動画：調査役の検索3回では見つからなかったが、検証役の拡張検索で操作説明の動画が見つかった（S55〜S58、題名のみ）。以下は調査役時点の記録：検索結果の要約に、過去のプレスリリースに Shopify 連携の解説動画が載っていたとの記述があるが、プレスリリース本体も動画も今回は開いていない（unknown）。
- 資金調達の報道（ECのミカタ、THE BRIDGE ほか）：検索結果の題名のみ。本文未取得のため本パックでは使っていない。
- アイミツの製品ページ：本文が空で返り、読めなかった。
