# 5製品の比較（軸A〜H）

作成日：2026-12-24
用語：WMS（倉庫管理システム）、OMS（Order Management System、受注管理システム）、EC（ネット通販）、3PL（Third Party Logistics、物流代行事業者）、API（システム同士を自動でつなぐ窓口）、CSV（カンマ区切りのデータファイル）、SKU（在庫管理の最小単位）、HT（ハンディターミナル、バーコードを読む携帯端末）、ASN（Advance Ship Notice、入荷予定データ）、FEFO（First Expired, First Out、期限の早いものから出す方式）、マテハン（搬送・仕分け・梱包などの物流機器）。
出典は「略号:S番号」（LZ＝ロジザードZERO、CT＝クラウドトーマス、LL＝LOGILESS、AL＝Air Logi、CO＝COOOLa）。URLは products/<slug>/sources.md にある。status は seen／inferred／unknown（README.md の凡例を参照）。

---

## 0. 先に結論：本当の違いは4つ

1. **誰がお金を払い、誰が主役か。** LOGILESS は荷主（EC事業者）が払い、倉庫のシステム利用料は0円（seen LL:S6, LL:S7）。OMSまで一体なので、主役は荷主。Air Logi と COOOLa は3PLが主役で、荷主ごとのルールや荷主横断のまとめ処理、荷主への請求データ作成を持つ（seen AL:S18, AL:S9, CO:S2）。ロジザードZERO とクラウドトーマスはその中間で、荷主と倉庫が同じ画面を共有する作り（seen LZ:S1, CT:S2）。
2. **課金の軸がばらばら。** 端末台数（クラウドトーマス、seen CT:S5）、出荷件数（LOGILESS seen LL:S6、Air Logi seen AL:S3）、荷主数・拠点数・明細行数（COOOLa、seen CO:S4）。ロジザードZERO は非公開（seen LZ:S3）。同じ規模でも、どの製品が安いかは物量と端末数の組み合わせで入れ替わる（inferred）。
3. **モール・カートとどうつなぐか。** OMSを内蔵してモール16・カート18と直接つなぐ LOGILESS（seen LL:S12）と、ネクストエンジンやクロスモールなどのOMSを経由する前提の他4製品（seen AL:S46, LZ:S4, CT:S4, CO:S3）。後者では「在庫が何分でモールに戻るか」は、WMSではなくOMS側の性能で決まる。
4. **現場の思想。** クラウドトーマスは「スマホ＋指輪型スキャナ＋音声で、ピッキングしながら照合」（seen CT:S5, CT:S22）。ロジザードZERO は「専用HTで確実に検品」（seen LZ:S7, LZ:S31）。Air Logi は「似た注文を束ね、決めた時刻に自動で流す」（seen AL:S18, AL:S25）。LOGILESS は「受注から出荷指示までを人が触らずに流す」（自動出荷率90%以上と表明、seen LL:S1）。COOOLa は「AIで束ね方と置き場所を提案し、改修は開発元と直接」（seen CO:S9, CO:S15）。

---

## A. 入荷・検品・格納

5製品とも、入荷予定の取込（CSVまたは画面）→ハンディでの入荷検品→棚のバーコードを読んで格納、という骨格は同じ（seen LZ:S5, CT:S3, LL:S21, AL:S5, CO:S2）。差は細部に出る。

- **入荷と格納を分けるか。** LOGILESS は「入荷」で入庫待ち在庫、「入庫」で保管中在庫になり、保管中になって初めて引当できる2段階（seen LL:S14, LL:S22）。COOOLa は「入荷検品棚入」という一続きの画面名を持つ（seen CO:S2、運用は inferred）。クラウドトーマスは端末でロケを読んだ時点で在庫に反映（seen CT:S5）。
- **予定との過不足。** はっきり書いているのはクラウドトーマスと LOGILESS だけ。クラウドトーマスは超過時に「そのまま確定」か「予定数だけ確定し、超過分を新しい入荷予定にする」を選ばせ、不足分は予定に残す（seen CT:S5）。LOGILESS は不足分を入荷待ちのまま残し、「入荷待ち数量消込」で締める（取消不可、seen LL:S15）。他3製品は unknown。
- **予定なし入荷。** クラウドトーマス（予定外入荷、seen CT:S5）、LOGILESS（seen LL:S19）。ロジザードZERO は検品モード名からの推測（inferred LZ:S25）。
- **格納先の自動提案。** 空き棚を提案する機能は5製品とも公開情報で確認できない（unknown）。近いものは、クラウドトーマスの「過去に置いた棚を表示」（seen CT:S5）と、COOOLa の「出荷頻度からよく出る商品を出荷場の近くに置くAI提案」（2026-01-31提供開始、seen CO:S9, CO:S10）だけ。
- **棚の属性。** COOOLa が最も細かい。5階層の棚番、保管タイプ（混載不可など）、引当禁止、用途（ピック／ストック）、温度帯。温度帯が合わない商品を入れると警告（seen CO:S4, CO:S21）。Air Logi もピック棚／ストック棚と補充リストを持つ（seen AL:S16）。
- **入荷予定（ASN）の自動取込。** LOGILESS は API で作成・取消できる（seen LL:S39）。Air Logi は EC 版では基幹連携の対象外と読め、Pro 版のみ明記（seen AL:S21, AL:S43）。

## B. 在庫管理

- **ロット・期限。** 5製品とも対応（seen）。違いは引当の細かさ。ロジザードZERO は「期限まで残り何日以下なら引当しない」（seen LZ:S2）、Air Logi は FEFO で「1伝票内で期限をそろえる」「取引先別の納品期限条件」（seen AL:S23, AL:S28）、COOOLa は「出庫してよい最終日」を自動計算（seen CO:S4）。
- **シリアル。** ロジザードZERO、クラウドトーマス（ピッキング時に記録）、Air Logi、COOOLa は対応（seen）。LOGILESS は公開API文書にシリアル項目がなく、標準では無いと推測（inferred LL:S37）。
- **棚卸。** 「出荷を止めずに棚卸できる」と言えるのはロジザードZERO（エリアごとに日を分ける事例、seen LZ:S15）と Air Logi（ロケ単位で日々少しずつ、seen AL:S20）。クラウドトーマスは入出荷を止める前提と公式が書く（seen CT:S5）。LOGILESS も棚卸中は在庫操作を止める前提（seen LL:S35）。
- **セット品・同梱物。** セット品は全製品対応（seen）。同梱物の条件の細かさはロジザードZERO（購入回数、日付、金額、ポイント・クーポンなど、seen LZ:S9）と COOOLa（配送方法・支払方法・会員ランク、seen CO:S2）、LOGILESS（マクロで条件付き自動追加、seen LL:S8）が厚い。リピート通販向けに作り込んでいるのはロジザードZERO と COOOLa（inferred）。
- **在庫区分（EC用／卸用など）。** ロジザードZERO は品質区分と BtoB・BtoC 在庫の共有／分離（seen LZ:S2, LZ:S7）。LOGILESS は2026年10月から月1万円のオプション（seen LL:S53）。クラウドトーマス Pro は「理論倉庫」で扱う（seen CT:S7、仕組みは inferred）。
- **複数倉庫。** 全製品対応だが、LOGILESS（倉庫追加は有料見積、seen LL:S6）、ロジザードZERO（倉庫追加オプション、seen LZ:S2）。届け先に近い倉庫から自動で引当するのはクラウドトーマス Pro と Air Logi Pro だけで、Air Logi の EC 版は「拠点分散は未対応・開発中」（seen CT:S7, AL:S43, AL:S8）。

## C. 出荷

ここが最も差が大きい。

- **引当のしかた。** LOGILESS は「論理引当（出荷伝票ができた時点でフリー在庫を減らす）」と「物理引当（作業開始時にどの棚・期限・ロットを使うか確定）」を分ける（seen LL:S28）。Air Logi も仮引当→引当の2段階（seen AL:S17）。クラウドトーマスは仮引当→引当確定で在庫を落とし、優先度は5段階（seen CT:S3）。ロジザードZERO と COOOLa は引当のタイミング自体が unknown（COOOLa は一括処理と読める一文のみ、inferred CO:S30）。
- **欠品時の扱い。** 最も詳しいのはクラウドトーマス。不足行をエラーで出し、優先先を選ぶ、ある分だけ確保、注文分割、未引当一覧の出力ができる（seen CT:S3, CT:S5）。LOGILESS は現物がないと出庫と引当解除を同時に行い、荷主が明細を取消・分割するまで再出荷できない（seen LL:S32）。Air Logi EC 版、ロジザードZERO、COOOLa は手順が unknown。
- **まとめ方（バッチ・ウェーブ）。** Air Logi が最も作り込んでいる。注文を1点注文／定番セット／多品目の3パターンに分け、8種類のまとめ方から選び、配送方法・支払方法で分割、3PLでは荷主をまたいでまとめる（特許、seen AL:S18。8種類の一覧は unknown）。さらに AutoShip で、引当→送り状番号付与→バッチ→帳票印刷を決めた時刻に自動実行する（seen AL:S25）。LOGILESS は「出荷プラン」で同じ商品構成の伝票を見つけて束ねる（seen LL:S31）。COOOLa は人数・技能・注文量・棚位置からAIでバッチを作る（seen CO:S9, CO:S20）。
- **ピッキング方式。** トータル・シングル・種まきは、全製品が何らかの形で持つ（seen／一部 inferred）。種まきは有料オプションのことが多い（Air Logi の TAS は月約5万円目安 seen AL:S14、LOGILESS は Plus[WMS]＋効率化オプションが必要 seen LL:S4）。クラウドトーマスは「同じピッキングリストを複数人で同時に処理できない」と公式が書く（seen CT:S5）。
- **出荷検品。** 全製品がバーコード照合で、間違うと先に進めない（seen）。Air Logi は商品ごとに「数量の手入力禁止」を設定できる（seen AL:S15）。クラウドトーマスはピッキング時の照合で検品を兼ね、梱包台での別検品は記載なし（seen CT:S5／unknown）。録画（検品の様子を出荷データに結び付けて残す）はロジザードZERO（オプション、seen LZ:S35）と LOGILESS（Plus[WMS]、seen LL:S4）。COOOLa は画像検品オプションでバーコードのない品も照合できる（seen CO:S14, CO:S24）。
- **送り状の発行。** 配送会社のAPIで直接発行できるのは、ロジザードZERO（佐川急便のAPI、ヤマト系はスマートCat連携、seen LZ:S20, LZ:S21）、LOGILESS（ヤマト運輸と佐川急便、Plus[WMS]、2025-01-08、seen LL:S58）、Air Logi（発行ソフトを介さず WMS から印刷、seen AL:S27）。クラウドトーマスは各社発行ソフト用のCSVが中心（inferred CT:S3）。COOOLa はオプションまたは外部の送り状システム（seen CO:S30）。「送り状後出し（検品後に発行）」は Air Logi（配送会社の承認に平均約2か月、seen AL:S19）、LOGILESS（seen LL:S4）、ロジザードZERO（スマートCat、seen LZ:S21）。
- **出荷実績の戻し。** LOGILESS が最も具体的。楽天市場へは約5分に1回、送り状番号のない伝票は送らず、失敗するとアクションセンターに出て手動で再連携（2026年9月から、seen LL:S59, LL:S63）。Air Logi は OMS へ自動、基幹へは時刻・間隔指定のバッチ、失敗時の再送・件数照合は Pro 版だけが明記（seen AL:S6, AL:S21, AL:S43）。ロジザードZERO は Shopify に出荷確定日・配送会社・送り状番号を戻す（seen LZ:S13）。クラウドトーマスと COOOLa は戻すタイミングが unknown（COOOLa の外部送り状システム併用事例では1日2回、seen CO:S30）。

## D. EC・OMS連携

| 製品 | つなぎ方 | 主なOMS | モール直接 | Shopify | 在庫を戻す頻度 |
|---|---|---|---|---|---|
| ロジザードZERO | OMS・カートとの連携が中心（公式は100以上） | ネクストエンジン（SFTPオプション要）、クロスモール、TEMPOSTAR、BOSS | 記載なし（OMS経由と推測） | 公式アプリ＋中継サービス ZERO-LINK（別契約、ロケーション1つのみ） | Shopify は差分で最短10分（seen LZ:S13）。他は unknown |
| クラウドトーマス | ネクストエンジンのみAPI標準。他はCSV（EDI設定） | ネクストエンジン、CROSSMALL（Pro） | なし（CSV取込） | 連携一覧に記載なし | unknown |
| LOGILESS | OMSを内蔵し直接つなぐ | 外部OMSとの連携は一覧になし | Amazon、楽天、Yahoo!、TikTok Shop など16 | 対応（カート18の一つ） | 10〜20分に1回、楽天は約5分に1回（seen LL:S9, LL:S59） |
| Air Logi | 主要モール・カートはOMS経由、ネクストエンジン・クロスモールはAPI直結 | ネクストエンジン、クロスモール、自社のコマースロボ | 記載なし（OMS経由） | 記載なし（コマースロボ経由と推測） | Air Logi 単体は unknown。コマースロボは最短5分（seen AL:S49） |
| COOOLa | CSV取込が基本、APIは一部カートのみ | ネクストエンジン、スマレジEC、クラウドK、ecOrigins | 連携先に Amazon・楽天・Yahoo! の名前あり（経路は unknown） | 連携先に掲載 | unknown |

出典：LZ:S4, LZ:S13, LZ:S22／CT:S4, CT:S5／LL:S9, LL:S12, LL:S59／AL:S1, AL:S46, AL:S47, AL:S48, AL:S49／CO:S3, CO:S27。各セルの status は製品ファイルどおり（上表の「推測」「unknown」以外は seen）。

読み取れること（inferred）：OMS経由の4製品を選ぶ荷主は、OMSの月額を別に払い、在庫のずれや出荷通知の失敗をOMSとWMSのどちらが見つけるかがあいまいになる。実際に Air Logi では、ハンディのスキャンとネクストエンジンAPIのタイミングが競合し、入庫品がモールに反映されず販売機会を逃した事例がある（seen AL:S12）。LOGILESS は一体型でこの問題を減らすが、在庫連携が差分送信のため、モール側で手で直した在庫が残りずれやすい（seen LL:S17）。

COOOLa の連携先は定期通販向けカート（たまごリピート、リピスト、サブスクストアなど）が多い（seen CO:S3）。単品リピート通販に寄せていると推測（inferred）。

## E. 返品

5製品で最も弱い領域。返品を元の出荷に結び付けて受け付ける点は共通（納品書のバーコードを読む：LZ:S7, CO:S4／出荷を検索して選ぶ：CT:S3, LL:S29、いずれも seen）。

- **荷主の承認と返金・交換。** LOGILESS だけが、荷主の承認、承認後の返金か再出荷の選択、APIでの返金／交換区分を持つ（seen LL:S29, LL:S42）。
- **返品実績をOMSへ戻す。** Air Logi は返品入荷実績数をOMSに戻すと明記（seen AL:S6）。他4製品は unknown。
- **良品・不良品の判定と戻す棚。** LOGILESS は返品先ロケーションを毎回選び、引当不可の棚なら保留在庫になる（seen LL:S29）。他は unknown（ロジザードZERO は品質区分で戻すと推測、inferred LZ:S2）。
- **返品理由コード。** 5製品とも記載なし（unknown）。

## F. 作業者・自動化

- **端末。** 専用HTが標準なのはロジザードZERO（利用者の9割以上がレンタル、スマホはカスタマイズ、seen LZ:S7）と COOOLa（キーエンス製を推奨、seen CO:S4）。スマホ＋スキャナが標準なのはクラウドトーマス（HTの約3分の1の機器代、SIM通信でWi-Fi工事不要、seen CT:S1, CT:S2）と Air Logi（1台6,500円〜、seen AL:S5）。LOGILESS は両方使えるが、スマホのカメラでの読取は不可（seen LL:S3, LL:S5）。
- **端末の弱点。** スマホ＋Bluetoothスキャナ方式では「接続が切れる」が複数製品で独立に出る（クラウドトーマス2件 seen CT:S19, CT:S20、Air Logi seen AL:S40）。冷凍庫で電池が持たない（seen CT:S19）。
- **生産性。** 作業者別の生産性を出せると書くのは LOGILESS（Plus[WMS]、seen LL:S4）、COOOLa（作業生産性照会、seen CO:S2）、ロジザードZERO（LzTimer、概要のみ seen LZ:S2）。クラウドトーマスと Air Logi は unknown。
- **マテハン連携。** 全製品に実績がある（seen）。COOOLa は AutoStore・AGV・GAS など最も幅広く、追加製品の WES（倉庫運用実行システム）まで持つ（seen CO:S4, CO:S18）。Air Logi はソーターと自動梱包機の連携方式（API／CSV）まで公開（seen AL:S31）。
- **教育期間。** クラウドトーマス「新人が1日〜1週間で覚えた」（事例 seen CT:S12, CT:S15）、Air Logi「数時間〜1日の研修」（seen AL:S1, AL:S15）。いずれも提供元の主張。

## G. 連携・拡張

- **公開API文書。** 一般に読めるAPI文書があるのは LOGILESS だけ（REST、JSON、OAuth 2.0、項目定義と状態値、流量は毎秒約1リクエスト、seen LL:S36）。ロジザードZERO は「一般公開していない」と明言（seen LZ:S7）。クラウドトーマス Pro は「API公開」と書くが仕様書は見つからない（unknown CT:S7）。Air Logi は「API連携にはコマースロボの併用が必要」という注記がある（seen AL:S37）。COOOLa は ITトレンドの仕様欄で「API連携：不可」と公式の説明が矛盾（seen CO:S21）。
- **Webhook（変化を相手に知らせる仕組み）。** 5製品とも記載なし（LOGILESS は無いと推測、inferred LL:S36）。
- **CSVの取込。** 全製品が列の対応付け（マッピング）で取引先の書式のまま取り込める（seen LZ:S4, CT:S3, AL:S22, CO:S4。LOGILESS は CSV 取込の項目が決まっている、seen LL:S21）。
- **カスタマイズ。** 方針が正反対。COOOLa（自社開発で相談可、seen CO:S4）と Air Logi（専門エンジニア10名以上、インド拠点、seen AL:S8）とロジザードZERO（アドオン開発、専用環境プラン、seen LZ:S3）は受ける。LOGILESS は「自社システムとの連携開発はしない」（seen LL:S11）、クラウドトーマス標準版はノンカスタマイズ（seen CT:S1）。
- **帳票の変更。** ロジザードZERO と Air Logi は利用者が自分で変えられず有償（seen LZ:S7, AL:S41）。LOGILESS はピッキングリストの項目と文字サイズを変えられる（seen LL:S2）。クラウドトーマスは納品書テンプレートを自分で作れる（seen CT:S3）。

## H. 提供形態・価格・導入

| 項目 | ロジザードZERO | クラウドトーマス | LOGILESS | Air Logi | COOOLa |
|---|---|---|---|---|---|
| 提供形態 | クラウド（seen LZ:S1） | クラウド（seen CT:S5） | クラウド（inferred LL:S1） | クラウド（seen AL:S37） | クラウド（seen CO:S4） |
| 課金の軸 | 初期＋月額。3PLは従量か固定を選べる（seen LZ:S27, LZ:S29） | 端末台数（seen CT:S5） | 出荷件数の従量（seen LL:S6） | 出荷件数の従量（seen AL:S3） | 荷主数・拠点数・明細行数（seen CO:S4） |
| 公開価格 | 非公開（seen LZ:S3）。第三者比較表の「月9万円〜」は inferred で、クラウドトーマスの公式価格と同額のため取り違えの疑いが強い | 5台まで月9万円、6台目から1台月5,000円、荷主追加月2.5万円（税抜、seen CT:S5） | 月2万円〜（300件込み）、初期0円、倉庫は0円（税抜、seen LL:S6, LL:S7） | 初期3.5万円〜、月1万円〜（seen AL:S46） | 非公開。BOXIL に初期60万円・月10万円（前提不明、seen CO:S25） |
| ハンディ費用 | レンタル（金額 unknown） | 指輪型スキャナのレンタルあり（金額 unknown） | 月7,000〜10,000円、最低6か月（seen LL:S66） | 1台6,500円〜（seen AL:S5） | unknown |
| 導入期間 | 最短1か月（seen LZ:S1） | 1〜2か月、最短1週間の実績（seen CT:S5） | 平均1〜1.5か月（seen LL:S60） | 2〜4週間、口コミで3〜6か月も（seen AL:S1, AL:S38） | 1〜2か月、改修ありで3か月〜（seen CO:S4） |
| 無料試用 | unknown | デモ機2週間（seen CT:S5） | 1か月（seen LL:S6） | 21日間（seen AL:S8） | unknown |
| 主な対象 | 3PLと荷主の両方、1日10〜2万件（seen LZ:S7） | 両方、現場1〜15名（Proは15名以上）（seen CT:S1） | 荷主主導（倉庫は無料）（seen LL:S1） | 3PLが主（seen AL:S32） | 3PL寄り、比較的大きめ（inferred CO:S21, CO:S27） |

価格の読み方（inferred）：月1,000件規模の小さな荷主なら LOGILESS（約2万円＋従量）と Air Logi（1万円〜）が圧倒的に入りやすい。端末を5台以上使う3PLでは、クラウドトーマスの「台数課金・ユーザー数無制限」と COOOLa の「ユーザー課金なし」が効く。ロジザードZERO と COOOLa は公開価格がなく、比較の段階で外れやすい（COOOLa への第三者指摘 seen CO:S27）。ロジザードZERO は2026年10月から新規見積の価格体系を改定（幅は非公開、seen LZ:S26）。

---

## まとめ：製品ごとの「向く相手」（inferred）

- **ロジザードZERO**：連携先が多く、専用HTで確実に回したい中堅の荷主・3PL。価格が見えにくく、帳票や集計は弱い。
- **クラウドトーマス**：小〜中規模の倉庫で、機器代を抑えて新人を早く戦力にしたい現場。ネクストエンジン以外とのAPI連携と、同時並行の作業に制約。
- **LOGILESS**：OMSも一緒に入れたい荷主。倉庫側は無料で使える。帳票・一覧・業務ルールの自由度は低く、個別開発はしない。
- **Air Logi**：多荷主の3PLで、まとめ処理と送り状の自動化を効かせたい現場。EC版は入荷予定、欠品、APIの扱いが不明な点が多い。
- **COOOLa**：要件が独特な通販（リピート通販、医療機器など）や、マテハンを入れる大きめの倉庫。価格非公開、連携はCSV中心。
