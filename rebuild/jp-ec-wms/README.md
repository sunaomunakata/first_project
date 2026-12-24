# 日本のEC向けWMS 主要5製品 ティアダウン（仕様パック）

- 作成日：2026-12-24（根拠はすべて、この日に取得した公開情報）
- 方式：クリーンルーム。公式サイト、ヘルプ、API文書、料金ページ、導入事例、レビュー・比較サイトだけを使い、他社のコード・画像・文言・ブランドは使っていない。記述はすべて自分の言葉での言い換え。

用語：WMS（Warehouse Management System、倉庫管理システム）＝入荷・在庫・ピッキング・出荷・棚卸を管理する仕組み。OMS（Order Management System、受注管理システム）＝モールやカートの注文を集めて処理する仕組み。EC（電子商取引、ネット通販）。3PL（Third Party Logistics）＝荷主から物流業務を請け負う倉庫会社。API（Application Programming Interface）＝システム同士を自動でつなぐ窓口。MVP（Minimum Viable Product）＝最初に出す最小限の製品。

## 目的

1. 日本のEC向けWMSの主要5製品を、共通の8つの軸（A〜H）で比べ、実際の違いを明らかにする。
2. その結果から、自社でEC向けWMSのMVPを作るための、特定の製品に依存しない仕様（PRD、機能一覧、データモデル、フロー、画面、受入基準）を作る。
3. 他社に共通する不満から、新規参入者が差別化できる点を見つける。

## 対象の5製品

| slug | 製品 | 提供会社 | ひとことで |
|---|---|---|---|
| logizard-zero | ロジザードZERO | ロジザード | 稼働2,000現場以上の定番。専用ハンディと連携数の多さ |
| cloud-thomas | クラウドトーマス | 関通 | 物流会社が自社現場から作った。スマホ＋指輪型スキャナと公開価格 |
| logiless | LOGILESS（ロジレス） | ロジレス | OMSとWMSが一体。荷主が払い、倉庫は無料 |
| air-logi | Air Logi（エアロジ） | コマースロボティクス | 3PL向け。特許のバッチ処理と送り状の自動化 |
| cooola | COOOLa（クーラ） | ブライセン | 自社開発で個別改修に強い。AIピッキングと画像検品 |

選定の理由と次点の製品は selection.md を参照。

## フォルダ構成

```
jp-ec-wms/
├── README.md              このファイル
├── selection.md           5製品の選定理由と次点
├── comparison.md          軸A〜Hでの5製品比較
├── differentiation.md     他社共通の不満 → 新規参入の差別化ポイント
├── LOOP.md                次の調査ループの優先バックログ
├── products/<slug>/       製品ごとの調査結果（5製品）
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
| seen | 2026-12-24に取得した出典で実際に読んだ |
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

例：「LL:S28」＝LOGILESS の出典 S28。

## 読む順番のおすすめ

1. comparison.md で全体の違いをつかむ
2. differentiation.md で、どこで勝てるかの意見を読む
3. spec/PRD.md → spec/flows.md → spec/acceptance/ の順で、自社の仕様を確かめる
4. 気になる製品の細部は products/<slug>/features.md で確かめる

## 限界

- 口コミの母数が小さい（各製品3〜14件）。ITreview は全製品で HTTP 503 が続き、反映できていない。
- 画面の実物（レイアウト、エラー表示）は5製品とも公開資料で確認できていない。公式動画の本文・字幕も取得できなかった。
- 導入数は各社の自己申告で、数え方（社数・現場数・倉庫数・合算）が違うため、横並びの比較には使えない。
