# 公式：JavaScript API / REST API 仕様（返却項目）
- URL: https://www.docodoco.jp/api/javascript/ ・ https://www.docodoco.jp/api/rest/
- 取得日: 2026-12-24
- 範囲メモ: 位置（国・都道府県・市区町村・緯度経度）は範囲外。項目名だけ末尾に1行で残す。

## 呼び出し方
- JS版: サイト登録後、タグ `//api.docodoco.jp/v6/docodoco?key={APIキー}` を埋め込む。グローバル変数 `SURFPOINT` の関数（例 `SURFPOINT.getOrgName()`）で値を読む。ビーコン送信と出し分けに向くとの説明。
- REST版: `https://api.docodoco.jp/v6/search?key1=&key2=&ipadr=`（ipadr省略時はリクエスト元IP）。format=xml|json（既定xml）、charset=jis/sjis/eucjp/utf8（既定utf8）。利用は営業経由（第三者提供の有無を確認するため）。IPv6は初期無効、IPv4のみ／IPv6のみ／IPv4+IPv6（APIブリッジ）で料金が異なる。

## 組織（企業判定）項目 ※REST名／JSは get+同名
| 項目 | 公式の説明 |
|---|---|
| BCFlag | 企業フラグ。b=当該組織からのアクセス、空文字=当該組織（ISP等）のサービスを使うコンシューマまたは組織 |
| OrgCode | 企業コード（自社採番） |
| OrgOfficeCode | 本支店フラグ |
| OrgIndependentCode | 自営業フラグ |
| OrgName | 企業名 |
| OrgEnglishName | 社名・屋号の英語表記 |
| OrgPrefCode / OrgCityCode | 組織所在地の都道府県・市区町村コード |
| OrgLatitude / OrgLongitude | 組織の緯度経度 |
| OrgZipCode / OrgAddress / OrgEnglishAddress | 郵便番号／住所／住所英語 |
| OrgTel / OrgFax | 電話／FAX |
| OrgIpoType | 上場区分フラグ |
| StockTickerNumber | 証券コード |
| OrgDate | 設立年月日 |
| OrgCapitalCode | 資本金コード（レンジのコード） |
| OrgEmployeesCode | 従業員数コード（レンジのコード） |
| OrgGrossCode | 売上高コード（レンジのコード） |
| OrgPresident | 代表者名 |
| OrgIndustrialCategoryL/M/S/T | 業種 大／中／小／細分類（日本標準産業分類準拠＝ナレッジ記事） |
| OrgUrl | Webサイトアドレス |
| OrgDomainName | ドメイン名（組織データに基づく） |
| DomainType | ドメインタイプ（IPデータに基づく）／JSには getOrgDomainType（組織データに基づく）と getDomainType の両方あり |

- 注記（公式）: v6版ではISPにも組織情報を付けている。当該組織からか、コンシューマ等かは企業フラグ（BCFlag）で判断せよ。

## 法人番号関連（マーケットプレイスで有効化が必要。JS: SURFPOINT.HoujinBangou_3.*）
| 項目 | 説明 |
|---|---|
| OrgCode | 組織コード |
| HoujinBangou | 法人番号ID |
| HoujinName | 商号または名称（法人番号に基づく） |
| HoujinAddress | 本社所在地（法人番号に基づく） |
| HoujinLastUpdate | 法人番号関連データ更新日 |

## 環境・判定値（企業判定に関わるもの）
- IP（IPアドレス）、LineCode / LineJName（回線コード・回線名）、DomainName（IPに基づくドメイン＝逆引き由来と推定・inferred）、TelCode（市外局番、組織データに基づく）、ProxyFlag（プロキシ判定）、EncryptedIP（IPを暗号化した文字列）、TimeZone
- CF値: PrefCF / CityCF / LineCF（判定の確からしさ。組織用の OrgCF は BtoB2 側にあり＝official_surfpoint_btob2.md）

## 範囲外（位置）
ContinentCode, CountryCode/AName/JName, RegionCode, PrefCode/AName/JName/Latitude/Longitude, CityCode/AName/JName/Latitude/Longitude
