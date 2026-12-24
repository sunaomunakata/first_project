# EC向けクラウドWMS（日本）主要製品の選定（ループ1で5製品、ループ2で7製品）

- 更新日 2026-12-24（ループ2）（このファイルの根拠は、この日に取得した公開情報だけ）
- 用語: WMS（Warehouse Management System、倉庫管理システム）＝入荷・在庫・ピッキング・出荷・棚卸を管理する仕組み。OMS（Order Management System、受注管理システム）＝ECモールやカートの注文を集めて処理する仕組み。3PL（Third Party Logistics）＝荷主から物流業務を請け負う倉庫会社。EC（電子商取引、ネット通販）。
- 状態の記号: seen＝今回取得したページで実際に読んだ／inferred＝読んだ情報からの推測、または検索結果の要約にだけ出ていて本文を開いていない／unknown＝確認できなかった。

## 1. 選定基準

1. 導入規模（公式・業界メディアが出す導入社数・稼働拠点数）
2. 比較記事・ランキングでの登場頻度（ITトレンド、BOXIL、ITreview、LOGISTICS TODAY、Shopify公式ブログ、ECのミカタ、コマースピック）
3. EC（BtoC、通販）向けであることが明示されているか
4. 除外: 受注管理だけのOMS（ネクストエンジン等）、大企業向けの個別パッケージ（Manhattan、Blue Yonder、Oracle 等）、物流代行サービス（オープンロジ等）

注意: ITトレンドとBOXILのランキングは「資料請求数」の集計であり、機能の優劣や導入数ではない（両ページに明記、seen）。

## 2. 選定結果（主要5製品）

| 順 | slug | 製品 | 提供会社 | 主な根拠 |
|---|---|---|---|---|
| 1 | logizard-zero | ロジザードZERO | ロジザード | 稼働2,000現場以上、主要な比較記事のほぼ全部に登場 |
| 2 | cloud-thomas | クラウドトーマス | 関通 | ITトレンド2026上半期WMS部門1位、認知度3位 |
| 3 | logiless | LOGILESS（ロジレス） | ロジレス | 利用1,900社、BOXIL WMS部門1位、EC専用 |
| 4 | air-logi | Air Logi（エアロジ） | コマースロボティクス | EC企業向けと明記、3PL約200社の倉庫に導入 |
| 5 | cooola | COOOLa（クーラ） | ブライセン | 700社以上、通販向け機能、比較記事・関心度ランキングに登場 |

### 2.1 ロジザードZERO（logizard-zero）
- 「稼働数2,000現場以上」「クラウドWMSトップシェア 稼働数No.1」と公式サイトに表記。根拠としてLOGISTICS TODAYの調査（2020年アクティブアカウント数調査、2023年クラウドWMS導入調査など）を注記。— seen / https://www.logizard-zero.com/
- 対象業種に「EC物流」を挙げ、BtoC物流、オムニチャネル、D2C（メーカーの直販）を打ち出す。— seen / https://www.logizard-zero.com/
- ITトレンド2026上半期WMSランキング2位。— seen / https://it-trend.jp/award/2026-firsthalf/warehouse_management_system?r=no1_ranking
- LOGISTICS TODAY「WMS認知度・関心度ランキング2024」で認知度2位（約45%）、関心度1位タイ（約25%）。— seen / https://www.logi-today.com/612595
- Shopify公式ブログ（2026-06-09）、コマースピック、BOXIL、ECのミカタ（2023）の比較記事すべてに登場。— seen / https://www.shopify.com/jp/blog/ec-wms-guide , https://www.commercepick.com/archives/2103 , https://boxil.jp/mag/a8704/ , https://ecnomikata.com/ecnews/eclogistics/38225/
- 2025年4月に稼働1,800現場を突破と報道。— inferred（検索結果の要約のみ、本文未取得）/ https://www.logi-today.com/755952

### 2.2 クラウドトーマス（cloud-thomas）
- ITトレンド2026上半期WMSランキング1位（集計期間2026-01-01〜05-31、資料請求数ベース）。— seen / https://it-trend.jp/award/2026-firsthalf/warehouse_management_system?r=no1_ranking
- ITトレンド比較記事（2026-12-18更新）で「改善実績1000社以上」と表記。導入社数ではなく改善実績の数字である点に注意。— seen / https://it-trend.jp/warehouse_management_system/article/comparison?viewport=pc
- LOGISTICS TODAY 2024で認知度3位（25.3%）、関心度4位タイ（10.1%）。— seen / https://www.logi-today.com/612595
- Shopify公式ブログ、BOXIL、ECのミカタの比較記事に登場。— seen（上記URL）
- 提供元の関通は自社でEC物流代行を営み、その現場で作ったWMSという位置づけ。— inferred（検索結果の要約のみ）
- 公式サイトは今回取得できず（cloudthomas.jp は名前解決不可）。正確な導入社数は unknown。

### 2.3 LOGILESS（logiless）
- 公式サイトで「OMS・WMS一体型システム」と説明。受注管理だけの製品ではなく倉庫管理を含むため、除外対象（純粋なOMS）に当たらないと判断。— seen / https://www.logiless.com/
- 利用企業1,900社（2026年11月末時点）、自動出荷率90%以上、年間出荷5,000万件以上（出荷件数は日付の注記なし）。— seen / https://www.logiless.com/
- BOXIL 2025年下半期 倉庫管理システム部門1位（資料請求数ベース、2025-07-01〜12-31）。— seen / https://boxil.jp/ranking/archive/2025-half/sc-warehouse_logistics/
- ITトレンド比較記事で「EC事業者向けのクラウドサービス」「全国400以上の倉庫で導入」と記載。— seen / https://it-trend.jp/warehouse_management_system/article/comparison?viewport=pc
- Shopify公式ブログに登場。LOGISTICS TODAY 2024関心度8.9%。— seen / https://www.shopify.com/jp/blog/ec-wms-guide , https://www.logi-today.com/612595

### 2.4 Air Logi（air-logi）
- ITトレンド比較記事で「物流会社やEC企業向けのクラウドWMS」と記載。目的別一覧「EC・BtoCビジネスを強化したい」にも入る。— seen / https://it-trend.jp/warehouse_management_system/article/comparison?viewport=pc
- 2026年時点で3PL約200社の倉庫に導入。同社のEC向けOMS・WMS「コマースロボ」と合わせて約2,000社（合算値で、Air Logi単独の数ではない）。ITトレンド年間ランキングのWMS新規掲載部門1位（2026-12-22記事）。— seen / https://www.logi-today.com/1034938
- ECのミカタ比較記事（2023）で「導入企業1,000社以上、年間出荷2,500万件以上」と記載（当時の数字）。— seen / https://ecnomikata.com/ecnews/eclogistics/38225/
- LOGISTICS TODAY 2024関心度6.3%。— seen / https://www.logi-today.com/612595
- 2026年12月にBtoB向けの荷姿管理機能を提供予定との報道。— inferred（検索結果の要約のみ）/ https://www.lnews.jp/2026/10/s1020701.html

### 2.5 COOOLa（cooola）
- ITトレンド製品ページで「大手企業から中小企業まで700社以上」。通販向けに、配送方法・決済方法・会員ランクごとの同梱指定や、商品画像による検品オプションを記載。— seen / https://it-trend.jp/warehouse_management_system/8725
- 同ページではAPI連携が「不可」、ECカート連携先の記載なし（ファイル取込は対応）。— seen / 同上
- BOXIL比較記事ではShopify・Amazonとの連携を記載。— seen / https://boxil.jp/mag/a8704/
- ITトレンド2026上半期WMSランキング6位、LOGISTICS TODAY 2024関心度8.9%、ECのミカタ比較記事に登場。— seen / 上記各URL
- 公式サイト（www.cooola.jp）は今回取得できず。ECモール（Amazon・楽天・Yahoo!）連携先の一覧は inferred（検索結果の要約のみ）。

## 3. 次点（選ばなかった製品と理由）

| slug | 製品 | 見送った理由 |
|---|---|---|
| ci-himalayas | ci.Himalayas（シーネット） | 導入規模は最大級（クラウド型930センター、seen: https://www.logi-today.com/948753）、認知度1位（seen: https://www.logi-today.com/612595）。ただし比較記事では食品・飲料や賞味期限・ロット管理向けとされ（seen: https://www.commercepick.com/archives/2103）、BOXILでも汎用型扱いで、EC特化の根拠が弱い。EC限定をはずせば5位以内に入る第一候補。 |
| w3-mimosa | W3 mimosa（ダイアログ） | ITトレンド2026上半期3位（seen）。ただし導入数の公表値が見つからない（unknown）。ECモール一元管理ツールとのAPI連携は inferred（検索要約のみ）。 |
| slims | SLIMS（セイノー情報サービス） | ITトレンド4位、「大手企業を中心に450社以上」（seen: ITトレンド比較記事）。大企業寄りでEC専用の記載なし。 |
| oneslogi | ONEsLOGI（ロジスティードソリューションズ） | 認知度4位タイ（seen）。BtoB・大規模センター寄り、EC専用の記載なし。 |
| logikura | ロジクラ | BOXIL・Shopify記事に登場（seen）、EC事業者の事例多数（inferred）。導入数の公表値を確認できず（unknown）。 |
| logiecwms | logiecWMS（はぴロジ） | ITトレンド7位（seen）。比較記事での登場が少ない。 |
| shiphub | ShipHub | BOXILで小規模EC向けと明記（seen）。他の比較記事・ランキングにほぼ出ない。 |

除外したもの: オープンロジ（Shopify記事自体が「WMS製品ではなく物流代行」と記載、seen）、Manhattan / Blue Yonder / Oracle（海外の大企業向け）、ネクストエンジン等の純粋なOMS。魔法陣WMS、助ネコ系、LogiMoverクラウドは今回の取得範囲で比較記事・ランキングへの登場を確認できず（unknown）。

## 4. 注意点・限界

- ITreview Grid Award 2026 Fall（WMS部門）のページは取得時にHTTP 503で読めず、ITreviewの順位は未反映（unknown）。
- 導入数は各社の自己申告で、数え方（社数・拠点数・倉庫数・合算）が製品ごとに違う。横並びの比較には使えない。
- クラウドトーマスとCOOOLaの公式サイトは、このセッションのネットワーク制限で取得できなかった（cloudthomas.jp、www.cooola.jp）。以降の機能調査では、ITトレンド・BOXIL・ITreviewの製品ページ、ヘルプ、YouTube動画を代わりの情報源にする必要がある。

## 5. ループ2での追加（2026-12-24）

LOOP.md の P1-5 に従い、次点から2製品を追加して7製品にした。調査は同じ8軸で products/<slug>/ に置き、comparison.md に列を足した。略号は CI＝ci.Himalayas、LK＝ロジクラ。

| slug | 製品 | 追加した理由 | 注意点 |
|---|---|---|---|
| ci-himalayas | ci.Himalayas（シーネット） | 導入規模が最大級（稼働1,454センター、2026年3月末、seen CI:S1）、クラウドWMS売上シェア14年連続1位（提供元発表、seen CI:S3, CI:S28）、認知度1位（seen、上の3章）。EC 向けの製品と並べたとき、大拠点向けの標準がどこまでEC出荷に効くかを見る基準になる | ループ1で見送った理由（EC特化の根拠が弱い）は変わらない。公式は「BtoC・EC出荷にも対応」と書くが、モール・カートとの連携先一覧も EC の事例もない（seen CI:S3, CI:S8, CI:S9）。第三者の利用者口コミは0件、画面の実物も確認できていない |
| logikura | ロジクラ | 自社出荷の小規模EC・Shopify の事例が多く（seen LK:S7）、全プランの価格を公開している（seen LK:S2）。入口の価格帯で LL・AL と比べる相手として欠かせない | 3PL の多荷主運用は前提にしていない（inferred）。導入規模は「36,000社」と「2万社超」の2つの表記があり、数え方が不明（seen LK:S1, LK:S8）。2026年4月から freee の子会社となり「freee在庫管理」として提供と発表されたが、サイトとヘルプはロジクラ名のまま（seen LK:S51, LK:S52, LK:S1） |

### ループ2で見えた、次の候補

- **BRAIN AEGIS（関通）**：クラウドトーマスの提供元が2025年7月に出した別製品。標準機能のみ、30日の無料体験がある。公式トップの比較表で小中規模向けの枠に載っており、CT の小中規模の入口がこちらに移っている可能性がある（seen CT:S42／入口の移動は inferred）。次のループで、CT の列に注記するか、独立した製品として扱うかを決める。
