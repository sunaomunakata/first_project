# 機能1：IPから企業を判定するAPI（見本）

## A. どこどこJPではどうなっているか

| # | 観察 | ラベル | 出典 |
|---|---|---|---|
| A1 | REST（`/v6/search`、xml/json）と、ページに埋め込むJSタグの2つの方式がある | seen | docodoco.jp/api/rest/ , /api/javascript/ |
| A2 | `BCFlag` は、その組織からのアクセスなら `b`、ISP回線の一般利用者などなら空。IPv6ではISPにも組織名が付くので、BCFlagで見分ける | seen | /api/rest/ |
| A3 | 組織の項目：OrgCode（自社採番）、OrgName、本支店フラグ、上場区分、証券コード、設立日、代表者名、資本金・従業員数・売上高の区分コード、業種4階層（日本標準産業分類に準拠）、OrgUrl、OrgDomainName | seen | /api/rest/ |
| A4 | 法人番号（HoujinBangou ほか）は無料のオプション | seen | /data/marketplace/corporate-number/ |
| A5 | 匿名ネットワークの判定（Tor・VPN・VPS・Proxyをスコア化）は有料のオプション（月10万円〜） | seen | /price/ |
| A6 | 企業情報の項目数は資料によって29・34・28と食い違っている | seen | 複数ページ |
| A7 | 判定データの作り方：IPを逆引きしてドメインを得る→企業サイトを見る→調査員が目視で企業情報を集める。Whoisと協力企業からのフィードバックも使う。毎日更新 | seen | ナレッジ「企業情報の調査方法」、@IT 2026-02 インタビュー |
| A8 | BtoB2（2025-10〜）：アクセス地点の緯度経度と法人施設の位置を照合する（20m未満）。収集・照合はAI、最終判断は人。合計80万組織 | seen | surfpoint.jp/database_btob2/ |
| A9 | 正解率・カバー率の数値は公開されていない | unknown | — |
| A10 | ユーザーの声：「GA4だけでは分からなかった訪問企業のうち約3割の企業名が分かった」 | seen（検索結果の抜粋で、全文は未確認） | itreview.jp/products/dokojp/reviews |
| A11 | 料金：REST API は初期36万円＋月12万円〜（200万リクエストまで）。2027-01からは初期45万円＋月15万円〜 | seen | /price/ , price_20270101.pdf |
| A12 | 企業DBの大半は中小企業で占められている | inferred（80万組織という規模から） | — |

**示唆**：どこどこJPの強みは、調査員による目視の確認と、位置情報を使って中小企業まで拾える点にある（A7・A8）。大企業だけなら、自前のIPを持つ企業が多く、公開データで判定できる割合が高い。そこにはこの強みはほとんど要らない。

## B. 簡易版の仕様

### 目的
自社や客先のサイトへのアクセスを、**重点企業リスト（上場企業＋手動で登録した数百社）** の企業名に変換する。それ以外は「企業不明」とし、回線の種類だけを返す。

### 入力と出力
- `GET /api/lookup?ip=<IPv4|IPv6>`、ヘッダー `Authorization: Bearer <APIキー>`
- 出力（JSON）:
  - `ip`
  - `network_type`：`enterprise`／`isp`／`mobile`／`cloud`／`security_proxy`／`private`／`unknown`
  - `company`：判定できなければ `null`。判定できれば次の項目を持つ
    - `houjin_bangou`、`name`、`listed`（上場区分）、`securities_code`、`industry`、`employee_band`、`domain`、`parent_houjin_bangou`
  - `match`：`{ source, confidence, matched_range, updated_at }`
    - source：`manual`／`form`／`jpnic`／`ptr`／`asn`
    - confidence：`high`／`medium`／`low`
  - `reason`：company が null のときの理由。`not_target`（重点リスト外）／`no_match`／`shared_network`

### 判定データの作り方（Pythonバッチ、週1回）
1. JPNICのWHOIS（正式な契約の範囲で）：割り当て先の組織名 → 法人番号APIで名寄せ → 重点リストと照合
2. 経路データ（RouteViews）：IP範囲→AS番号。AS番号の組織名で企業を判定する
3. 逆引きDNS：ホスト名に重点企業のドメインが含まれる範囲を拾う
4. 除外リスト：AWS・GCP・Azureの公開IP範囲は `cloud`。Zscaler・Netskope などは `security_proxy`。携帯キャリアは `mobile`。主要ISPは `isp`
5. フォームの正解データ：同じIPの範囲から会社ドメインのメールで3件以上の送信があれば、その企業に割り当てる。フリーメール・ISPメールは数えない
6. 手動の上書き：管理画面で登録したもの

**優先順位**：手動 ＞ フォーム ＞ JPNIC ＞ AS番号 ＞ 逆引き。除外リストに入る範囲は、どの情報源よりも優先して company を null にする。

### 保存先
Supabase（Postgres）の `ip_ranges(range cidr, network_type, houjin_bangou, source, confidence, updated_at)`。GiSTインデックスを張り、`WHERE range >>= $ip` で範囲を引く。

## C. 受け入れ条件（入力→期待結果）

テスト用の範囲（RFC 5737 / 3849 の文書用アドレス）にフィクスチャを入れて検証する。

| # | 前提 | 入力 | 期待結果 |
|---|---|---|---|
| C1 | `203.0.113.0/24` を JPNIC 由来で重点企業A（法人番号 1234567890123）に割り当て | `203.0.113.10` | `network_type=enterprise`、`company.houjin_bangou=1234567890123`、`match.source=jpnic` |
| C2 | `198.51.100.0/24` を cloud として登録 | `198.51.100.5` | `network_type=cloud`、`company=null`、`reason=shared_network` |
| C3 | `192.0.2.0/24` を security_proxy として登録し、同じ範囲に JPNIC 由来の企業Bも登録 | `192.0.2.1` | `network_type=security_proxy`、`company=null`（除外リストが優先） |
| C4 | `203.0.113.0/24` に JPNIC で企業A、`203.0.113.0/26` にフォーム由来で企業Cを登録 | `203.0.113.20` | 企業C、`source=form`（より狭い範囲かつ優先度が上） |
| C5 | 組織名は判定できたが、重点リストにない会社（中小企業） | 該当IP | `company=null`、`reason=not_target` |
| C6 | どの範囲にも入らない | `203.0.114.1` | `network_type=unknown`、`company=null`、`reason=no_match` |
| C7 | `2001:db8:1::/48` を企業Aに割り当て | `2001:db8:1::abcd` | 企業A |
| C8 | — | `10.0.0.1` | `network_type=private`、`company=null` |
| C9 | — | `abc` | HTTP 400 |
| C10 | APIキーなし | `203.0.113.10` | HTTP 401 |
| C11 | 10万件の範囲を投入 | 1万回の連続照会 | p95が50ms未満（ローカルのPostgres） |
| C12 | フォームで同じ /24 から会社ドメインのメールが2件だけ送信された | バッチ実行後に照会 | 割り当てない（3件未満） |
| C13 | フォームで gmail.com のメールが5件送信された | バッチ実行後に照会 | 割り当てない（フリーメールは数えない） |

## D. 範囲外・後回し
- 位置情報の項目
- 本支店の区別（A3 にはあるが、営業の用途では親会社が分かれば足りる）
- 匿名ネットワークのスコア（security_proxy と cloud の判定で代える）
- 精度の目安：大企業からのアクセスの約半分で企業名が出る（inferred。セキュリティ用の中継サービスと在宅勤務の分が欠けるため）。本番前に、フォームの正解データで実際の率を測る
