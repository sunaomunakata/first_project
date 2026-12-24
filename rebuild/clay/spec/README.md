# Clay ティアダウン 仕様パック（章立て）

対象：Clay（clay.com）。GTM（営業・マーケティングの見込み客開拓）向けのデータ強化スプレッドシート。
目的：teardown（競合の読み解き）＋ build（機能単位の再構築）。技術スタックは Next.js。
方針：公開情報と、画面・動画で観察できる振る舞いだけを使う。全項目に seen（見た）／inferred（推測）／unknown（不明）と出典を付ける。

## 範囲（第1弾）
| ID | 機能 | 概要 |
|---|---|---|
| F1 | ウォーターフォール強化 | 複数のデータ提供元を順に試し、最初に検証を通った結果で止める |
| F2 | AI 調査列（Clay では Claygent） | Web を調べて、行ごとに列を埋める AI エージェント |
| F3 | 人物・企業の検索ソース（Find People／Find Companies） | 条件からリストを作り、テーブルの行として取り込む入口 |
| E | 変遷 | 2017年〜2026年の製品・料金・資金調達の年表 |

範囲外：CRM 連携、シーケンス（メール配信）、Signals、Workflows のキャンバス、課金の決済処理。

## ファイル構成
| ファイル | 中身 |
|---|---|
| PRD.md | 目的、対象ユーザー、範囲と範囲外、差別化の方針 |
| evolution.md | 変遷の年表と、そこから読める方向性 |
| screens.md | 画面一覧（ID付き。空・読み込み中・エラーの状態も含む） |
| flows.md | ユーザーフロー |
| data-model.md | 推定データモデル（テーブル・列・セル・実行・クレジット台帳） |
| features.csv | 機能一覧（feature matrix）。行ごとに seen/inferred/unknown と出典 |
| acceptance/F1-waterfall.md | 見本。仕様、受け入れ条件、参照フレーム |
| acceptance/F2-ai-research-column.md | 了承後に作成 |
| acceptance/F3-search-source.md | 了承後に作成 |
| unknowns.md | 不明点（サーバー側の処理、画面に出ない条件、例外系） |
| complaints.md | レビューから拾ったユーザーの不満と、差別化の材料 |
| ../frames/ | 参照フレーム（動画のキーフレーム） |
| ../prompts/F1〜F3.md | 機能ごとのビルドプロンプト（1機能＝1本の /goal） |
| ../raw/ | 調査メモ（言い換えと短い引用だけ。公開リポジトリのため） |
