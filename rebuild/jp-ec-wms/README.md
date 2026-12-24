# 日本のEC向けWMS 主要7製品 ティアダウン（仕様パック）

- 更新日 2026-12-24（ループ2）（根拠はすべて、この日に取得した公開情報）
- 方式：クリーンルーム。公式サイト、ヘルプ、API文書、料金ページ、導入事例、レビュー・比較サイトだけを使い、他社のコード・画像・文言・ブランドは使っていない。記述はすべて自分の言葉での言い換え。

用語：WMS（Warehouse Management System、倉庫管理システム）＝入荷・在庫・ピッキング・出荷・棚卸を管理する仕組み。OMS（Order Management System、受注管理システム）＝モールやカートの注文を集めて処理する仕組み。EC（電子商取引、ネット通販）。3PL（Third Party Logistics）＝荷主から物流業務を請け負う倉庫会社。API（Application Programming Interface）＝システム同士を自動でつなぐ窓口。MVP（Minimum Viable Product）＝最初に出す最小限の製品。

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

選定の理由、ループ2で追加した2製品の理由、次点の製品は selection.md を参照。

## フォルダ構成

```
jp-ec-wms/
├── README.md              このファイル
├── selection.md           選定理由と次点（ループ2の追加を含む）
├── comparison.md          軸A〜Hでの7製品比較と画面構成の違い
├── differentiation.md     他社共通の不満 → 新規参入の差別化ポイント
├── LOOP.md                次の調査ループの優先バックログ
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
    ├── flows.md           重点3機能の業務フロー
    ├── screens.md         重点3機能の画面
    ├── unknowns.md        未解決事項の統合
    └── acceptance/        受入基準（前提 → 入力 → 期待結果）
        ├── receiving-putaway.md
        ├── order-allocation-picking.md
        └── ship-inspection-label.md
```

## status の凡例

| 記号 | 意味 |
|---|---|
| seen | 2026-12-24に取得した出典で実際に読んだ（ループ1・2とも同日） |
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

次のループの予定は LOOP.md（P2：返品・棚卸・複数倉庫の受入基準、配送会社APIの条件、価格試算）。

## 限界

- 口コミの母数は製品で大きく違う（LL 25件、LZ 16件、AL 10件、CO 6件、CT 5件、LK 3件、CI 0件）。ITreview は全製品で HTTP 503 が続き、反映できていない。投稿が短期間に集中している製品があり、提供元が投稿を依頼した可能性がある。
- 画面はループ2で骨格だけ読んだ。YouTube のボット確認で動画本体を取れなかった製品が多く（回避はしていない）、サムネイルや説明資料の写真からの読み取りにとどまる。画面の画像は仕様パックに入れていない。CI の画面は確認できていない。
- 導入数は各社の自己申告で、数え方（社数・現場数・センター数・アカウント数・合算）が違うため、横並びの比較には使えない。
