# OMS teardown — 共通ブリーフ（spec-to-rebuild）

目的：日本の主要OMS（受注管理システム）5製品を、公開情報と観察できる振る舞いだけから読み解き、仕様パック（teardown）を作る。後で機能単位のビルドに使う。

## 対象5製品
| ID | 製品 | 提供 | 起点URL |
|---|---|---|---|
| crossmall | CROSS MALL | アイル | https://support.crossmall.jp/ja |
| nextengine | ネクストエンジン | Hamee | https://manual.next-engine.net/ ／ https://developer.next-engine.com/ |
| tempostar | TEMPOSTAR | SAVAWAY | https://www.tempostar.net/ |
| goqsystem | GoQSystem | GoQ | https://goqsystem.com/ |
| logiless | LOGILESS | ロジレス | https://www.logiless.com/ ／ ヘルプ・API仕様 |

## ルール（固定）
- 公開情報のみ。ログインが要るページ・逆コンパイル・解析ツールは使わない。相手の文言・画像は長く転載しない（要約し、短い引用だけ）。
- すべての項目に **seen（ページで確認）／inferred（推測）／unknown（不明）** と出典URLを付ける。
- 事実と推測を混ぜない。料金・数値は出典ページの記載どおり、取得日（2026-12-24）付き。

## 各製品フォルダに作るファイル（oms-rebuild/<ID>/）
1. sources.md — 読んだURL一覧（1行1URL＋何が書いてあったか）
2. features.md — 機能一覧。下記の共通機能カテゴリで分類。各行：機能名｜説明｜状態(seen/inferred/unknown)｜出典
3. screens.md — 画面一覧（ID付き。例 CM-S01 受注一覧）。主な項目・操作・状態（空/エラー）
4. flows.md — 主要フロー（受注取込→確認→引当→出荷指示→出荷確定→モール反映 など）
5. data-model.md — 推定データモデル（受注・受注明細・商品・SKU・在庫・店舗/モール・出荷・顧客 など）
6. integrations.md — 連携先（モール・カート・WMS・決済・配送・会計）とAPIの有無
7. pricing.md — 料金体系
8. complaints.md — ユーザーの不満・評判（ITreview、BOXIL、比較記事、X等。出典付き）
9. unknowns.md — 公開情報では分からない点

## 共通機能カテゴリ（全製品で同じ見出しを使う）
A 受注取込（モール/カート連携、取込間隔、手動取込）
B 受注処理（ステータス管理、自動振り分けルール、同梱、分割、キャンセル、メール送信）
C 在庫連携（在庫数の同期、引当、セット商品、予約）
D 商品管理（一括登録、モールへの商品出品・更新）
E 出荷（送り状・納品書・ピッキングリスト出力、配送業者連携、伝票番号反映）
F 決済・入金（入金確認、後払い等）
G 顧客管理（顧客情報、ブラックリスト、リピート）
H 発注・仕入（仕入先、発注書）
I 分析・帳票
J 権限・ユーザー・ログ
K API・拡張（アプリストア、外部連携）
L 料金・契約
