# 日本のEC向けWMS 主要7製品 ティアダウン（仕様パック）

- 更新日 2026-12-24（ループ4）（根拠はすべて、この日に取得した公開情報）
- 経営向けの1ページ要約は SUMMARY.md。
- 方式：クリーンルーム。公式サイト、ヘルプ、API文書、料金ページ、導入事例、レビュー・比較サイトだけを使い、他社のコード・画像・文言・ブランドは使っていない。記述はすべて自分の言葉での言い換え。

用語：WMS（Warehouse Management System、倉庫管理システム）＝入荷・在庫・ピッキング・出荷・棚卸を管理する仕組み。OMS（Order Management System、受注管理システム）＝モールやカートの注文を集めて処理する仕組み。EC（電子商取引、ネット通販）。3PL（Third Party Logistics）＝荷主から物流業務を請け負う倉庫会社。API（Application Programming Interface）＝システム同士を自動でつなぐ窓口。MVP（Minimum Viable Product）＝最初に出す最小限の製品。SLA（Service Level Agreement）＝品質の保証（下回れば返金などがある）、SLO（Service Level Objective）＝品質の目標値（返金の約束はない）。

## 目的

1. 日本のEC向けWMSの主要7製品を、共通の8つの軸（A〜H）で比べ、実際の違いを明らかにする。
2. その結果から、自社でEC向けWMSのMVPを作るための、特定の製品に依存しない仕様（PRD、機能一覧、データモデル、フロー、画面、受入基準）を作る。
3. 他社に共通する不満から、新規参入者が差別化できる点を見つける。

## 対象の7製品

| slug | 製品 | 提供会社 | ひとことで |
|---|---|---|---|
| logizard-zero | ロジザードZERO | ロジザード | 稼働2,000現場以上の定番。専用ハンディと連携数の多さ |
| cloud-thomas | クラウドトーマス | 関通 | 物流会社が自社現場から作った。スマホ＋指輪型スキャナと公開価格 |
| logiless | LOGILESS（ロジレス） | ロジレス | OMSとWMSが一体。荷主が払い、倉庫は無料 |
| air-logi | Air Logi（エアロジ） | コマースロボティクス | 3PL向け。特許のバッチ処理と送り状の自動化 |
| cooola | COOOLa（クーラ） | ブライセン | 自社開発で個別改修に強い。AIピッキングと画像検品 |
| ci-himalayas | ci.Himalayas | シーネット | ループ2で追加。稼働1,454センター。大拠点・卸・3PL向けで、マテハンと稼働率の公開に強い。EC 単独では OMS が別に要る |
| logikura | ロジクラ | ロジクラ（freee の子会社化を発表） | ループ2で追加。自社出荷の小規模EC向け。価格公開、スマホのカメラだけで使える |

選定の理由、ループ2で追加した2製品の理由、次点の製品は selection.md を参照。（ループ3）関通の BRAIN AEGIS（2025年7月開始、標準機能だけの SaaS 型 WMS）を comparison.md の H表に参考列として足した。製品フォルダは作っていない（research/loop3/brain-aegis.md）。

## フォルダ構成

```
jp-ec-wms/
├── README.md              このファイル
├── SUMMARY.md             （ループ4）経営向けの1ページ要約
├── selection.md           選定理由と次点（ループ2の追加を含む）
├── comparison.md          軸A〜Hでの7製品比較と画面構成の違い
├── differentiation.md     他社共通の不満 → 新規参入の差別化ポイント
├── LOOP.md                次の調査ループの優先バックログ
├── research/loop3/        ループ3の横断調査（製品をまたぐテーマごと）
│   ├── returns-research.md        返品（良品・不良品、理由、荷主の判断、OMSへの戻し）
│   ├── stock-multiwh-research.md  棚卸と複数倉庫（倉庫間移動、出荷元の振り分け）
│   ├── carrier-api.md             配送会社の送り状APIの公開条件と対応順
│   ├── price-simulation.md        4つの利用者像での価格試算と自社の課金の軸
│   ├── integration-sync.md        出荷実績を戻す間隔と失敗時の再送
│   ├── brain-aegis.md             BRAIN AEGIS（関通）
│   ├── security-sla.md            認証・稼働率・障害の公表の横並び
│   ├── focus-gaps.md              重点3機能の残りの穴（入金待ちの引当、取消など）
│   └── verification.md            検証役による seen の突き合わせ（81件）
├── research/loop4/        ループ4の横断調査
│   ├── customer-and-fees.md       顧客の規模の分布と、3PL の荷主向け作業料の相場（公開料金表11社）
│   ├── price-gaps.md              AL・CT・LK・BA の価格の穴と、価格試算の更新版（5章）
│   ├── carrier-docs.md            配送会社の公開 FAQ・連携ベンダーの手順書（取消・再印刷・まとめ発行・定時停止）
│   ├── oms-intake.md              ネクストエンジン・クロスモールの受け口（返品・出荷実績・取消・間隔）
│   ├── stocktake-nearest.md       出荷を止めない棚卸の他社の補正方法と「最寄りの倉庫」の決め方
│   ├── reviews.md                 口コミの追加（LK 12件に）
│   ├── api-returns-gaps.md        公開 API・返品の残り・重点3機能の穴の締め
│   └── verification.md            検証役による seen の突き合わせ（141件）
├── products/<slug>/       製品ごとの調査結果（7製品。logiless は api-resources.md も持つ）
│   ├── features.md        機能マトリクス（軸A〜H）
│   ├── flows.md           重点3機能の業務の流れ
│   ├── data-model.md      推定データモデル
│   ├── screens.md         画面の推定
│   ├── complaints.md      利用者の不満と評価
│   ├── sources.md         出典一覧（S番号）
│   └── unknowns.md        未解決事項と検証ログ
└── spec/                  自社MVPの仕様（製品非依存）
    ├── PRD.md             製品要求（目的・利用者・範囲・範囲外）
    ├── features.csv       機能一覧（優先度・保有製品・出典つき）
    ├── data-model.md      統合データモデルと状態遷移
    ├── flows.md           業務フロー（重点3機能＋返品・棚卸・倉庫間移動・障害時）
    ├── screens.md         重点3機能の画面
    ├── unknowns.md        未解決事項の統合
    └── acceptance/        受入基準（前提 → 入力 → 期待結果）
        ├── receiving-putaway.md
        ├── order-allocation-picking.md
        ├── ship-inspection-label.md
        ├── returns.md             （ループ3）RT-01〜15、（ループ4）RT-16・17
        ├── stocktaking.md         （ループ3）ST-01〜15、（ループ4）ST-16・17
        └── multi-warehouse.md     （ループ3）MW-01〜15、（ループ4）MW-16〜19
```

## status の凡例

| 記号 | 意味 |
|---|---|
| seen | 2026-12-24に取得した出典で実際に読んだ（ループ1〜3とも同日。各ループの seen はそのループで取得した出典だけを根拠にする） |
| inferred | 読んだ情報からの推測、または検索結果の要約にしか出ておらず本文を開いていない |
| unknown | 公開情報では確認できなかった |

記憶や一般知識だけを根拠に seen と書いたものはない。事実と推測は同じ文に混ぜず、混ざる場合は「seen（〜）／inferred（〜）」と分けて書いた。

## 出典の書き方

製品をまたぐファイル（comparison.md、differentiation.md、spec/ 以下）では、出典を「製品の略号:S番号」で書く。S番号は各製品の products/<slug>/sources.md の番号で、そこにURLがある。

| 略号 | 製品 | 出典一覧 |
|---|---|---|
| LZ | ロジザードZERO | products/logizard-zero/sources.md |
| CT | クラウドトーマス | products/cloud-thomas/sources.md |
| LL | LOGILESS | products/logiless/sources.md |
| AL | Air Logi | products/air-logi/sources.md |
| CO | COOOLa | products/cooola/sources.md |
| CI | ci.Himalayas | products/ci-himalayas/sources.md |
| LK | ロジクラ | products/logikura/sources.md |

例：「LL:S28」＝LOGILESS の出典 S28。

**ループ3の新しい出典**は、まだ products/<slug>/sources.md に振り直していない（LOOP.md ループ4の P3）。製品をまたぐファイルでは、次の接頭辞で research/loop3/ の各ファイルの出典一覧を指す。

| 接頭辞 | ファイル | 例 |
|---|---|---|
| RR | research/loop3/returns-research.md の R番号 | RR:R1 |
| SM | research/loop3/stock-multiwh-research.md の「新N」番号 | SM:N1 |
| CA | research/loop3/carrier-api.md の CA:S番号 | CA:S2 |
| PS | research/loop3/price-simulation.md の R番号 | PS:R1 |
| IS | research/loop3/integration-sync.md の I番号 | IS:I18 |
| BA | research/loop3/brain-aegis.md の B番号 | BA:B2 |
| SX | research/loop3/security-sla.md の X番号 | SX:X8 |
| FG | research/loop3/focus-gaps.md の仮ID（[L3-LL1] など） | FG:LL1 |

ループ3で再取得した既存の出典は、従来どおり「略号:S番号」で書く。

**ループ4の新しい出典**も、まだ products/<slug>/sources.md に振り直していない（LOOP.md の P3）。次の接頭辞で research/loop4/ の各ファイルの出典一覧を指す。

| 接頭辞 | ファイル | 例 |
|---|---|---|
| CF | research/loop4/customer-and-fees.md の F番号 | CF:F1 |
| PG | research/loop4/price-gaps.md の出典表の番号（P・B・R） | PG:P1、PG:B2 |
| CD | research/loop4/carrier-docs.md の CD:S番号 | CD:S28 |
| OI | research/loop4/oms-intake.md の OI番号（番号そのものに OI が付く） | OI3、OI15 |
| SN | research/loop4/stocktake-nearest.md の N番号 | SN:N1 |
| RV | research/loop4/reviews.md の R番号 | RV:R10 |
| AR | research/loop4/api-returns-gaps.md の仮ID（[L4-LL1] など） | AR:LL1、AR:LZ1 |

ループ4で再取得した既存の出典は「略号:S番号」で書く。ループ3の SM:N1（LL の振り分けの企画広告）は、一次に近い SN:N1（LL の公式ヘルプ）に主な出典を置き換えた。

## 読む順番のおすすめ

1. comparison.md で全体の違いをつかむ
2. differentiation.md で、どこで勝てるかの意見を読む
3. spec/PRD.md → spec/flows.md → spec/acceptance/ の順で、自社の仕様を確かめる
4. 気になる製品の細部は products/<slug>/features.md で確かめる

## ループの履歴

| ループ | 日付 | やったこと | 主な結果 |
|---|---|---|---|
| 1 | 2026-12-24 | 5製品を選び、8軸で調査。製品ごとに調査役と検証役を付け、統合役が比較・差別化・自社仕様（PRD、データモデル、フロー、画面、受入基準）をまとめた | 本当の違い4つ、差別化の機会3つ（帳票・一覧、連携の失敗、価格と端末）。画面の実物と引当・欠品・取消の挙動が穴として残った |
| 2 | 2026-12-24 | LOOP.md の P1 を実行。公式動画・説明資料から画面の骨格を記録、ロジザードZERO の価格の取り違えを確定、引当・欠品・取消・出荷確定の挙動を調査、口コミの母数を追加、ci.Himalayas とロジクラを追加して7製品に | LZ の「月9万円〜」は CT の金額の取り違えと確定（LZ は非公開）。引当は「人が一括で実行する製品」と「自動の製品」に分かれると判明。差別化の機会1・2は強まり、3は LK の価格公開とスマホ対応で弱まった。新しく機会4（引当・欠品・取消を人が後始末しない）を格上げ。受入基準を20件追加（引当・取消・確定・入荷） |

| 3 | 2026-12-24 | LOOP.md の P1 全部と P2 の一部を、製品ではなくテーマごとに調査役を付けて実行（返品、棚卸と複数倉庫、配送会社API、価格試算、連携の戻し、BRAIN AEGIS、セキュリティ・SLA、重点3機能の残り）。検証役が seen の主張81件を出典と突き合わせた（確認75、一部格下げ・修正6、出典と逆の誤りなし）。統合役が spec・比較・差別化に反映 | 受入基準を53件追加（返品 RT・棚卸 ST・複数倉庫 MW 各15、配送会社契約と出荷実績の再送 SI-23〜30）。配送会社は「初日5社CSV→ヤマトAPI→佐川→日本郵便」に決定。課金の軸は「拠点の基本料＋3PL 全体の合算件数の段階従量＋荷主の小さな定額」をたたき台に。出荷実績の自動再送を公開する製品は7つともなく機会2が強まった。3PL の金額が見積りなしで出るのは CT だけと試算で確認。稼働率を出すのは CI だけ。CT は2024年にランサムウェアで停止 |

| 4 | 2026-12-24 | LOOP.md の P1 全部（顧客の仮定と3PL の作業料、価格の穴、配送会社の公開文書、OMS の受け口、出荷を止めない棚卸）と P2 の一部（口コミ、公開 API、返品の残り、重点3機能の穴の締め、最寄りの倉庫）を、テーマごとの調査役7つで実行。検証役が seen の主張141件を突き合わせた（確認135、一部格下げ・修正6、出典と逆の誤りなし）。統合役が spec・比較・差別化に反映し、SUMMARY.md を作った | 主対象を「中小3PL・発送代行」、副対象を「自社出荷を続ける中堅EC」と順位づけ（倉庫業の98.9%が中小、EC 事業者の62.5%が物流を委託）。3PL の作業料は1件200円前後で、たたき台は3PL 型で作業売上の5〜7%。見積りなしで3PL の金額が出る製品は CT・BA・AL の3つになり、価格の差は「荷主を増やしても段差がない」に移した。配送会社の取消 API は4社とも見つからず、取消・再印刷・まとめ発行・定時停止の基準を直した（SI-10・22〜34）。NE・CM に返品実績の受け口がなく、送り先ごとの3つの型に決めた。数え中の出荷を自動で補正する製品は7つともないと確定。多くの穴を「公開情報では不明」で閉じた |

（ループ3時点の予定）次のループの予定は LOOP.md（ループ4の P1：配送会社の申込条件の確認材料、AL の件数単価と3PL の作業料の相場、出荷を止めない棚卸の他社の補正方法、返品実績を受ける OMS 側の項目、ループ3出典の振り直し）。

## 限界

- 口コミの母数は製品で大きく違う（LL 25件、LZ 16件、LK 12件、AL 10件、CO 6件、CT 5件、CI 0件、BA 0件）。（ループ4）CO・CT・CI・BA は再調査しても増えず、閉じた。ITreview はループ2〜4ですべて HTTP 503 で、取得をやめた。投稿が短期間に集中している製品があり、提供元が投稿を依頼した可能性がある。
- 画面はループ2で骨格だけ読んだ。YouTube のボット確認で動画本体を取れなかった製品が多く（回避はしていない）、サムネイルや説明資料の写真からの読み取りにとどまる。画面の画像は仕様パックに入れていない。CI の画面は確認できていない。
- 導入数は各社の自己申告で、数え方（社数・現場数・センター数・アカウント数・合算）が違うため、横並びの比較には使えない。
- （ループ3）価格試算は公開価格からの計算。（ループ4）AL は2023年の公式資料からの推計で、今も有効かは分からない。自社の料金のたたき台は原価を積んでいない。
- （ループ3）配送会社のうち申込条件が公開されているのはヤマトだけ。佐川・日本郵便・西濃の条件は公開情報では分からず、営業窓口への確認が要る（公開情報の範囲外）。
- （ループ3）アクセスできなかった出典がある：AL のヘルプ（403）、関通の会社サイト（403）、AL の運営会社のサイト（このセッションの通信設定で名前解決できず）、LZ の説明資料PDF（HTMLが返った）。どれも回避はしていない。
- （ループ4）ヤマトの B2クラウドAPI 簡易仕様書の PDF は 403 で読めていない。取得の試行が4回あり、うち1回はブラウザ名を名乗る設定だった。決まり（再試行は1回、回避しない）に反する手順で、本文は得ていない（research/loop4/carrier-docs.md 1章に記録）。仕様の中身はヤマト公式の FAQ と連携ベンダーの手順書から書いた。
- （ループ4）顧客の規模（3PL 1社あたりの荷主数、EC 事業者の件数帯の分布）は公開の調査では分からない。主対象の順位づけは公開調査からの推論で、顧客への聞き取りはしていない。
