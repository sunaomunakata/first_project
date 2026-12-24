# 公式：連携（GA・MA・SFA・ツール・プラグイン）
- 取得日: 2026-12-24

## Google Analytics連携 https://www.docodoco.jp/usage/ga/
- GA4のアクセス解析結果に組織名・組織属性を追加。特定ページを見た企業の一覧、特定企業が見たページ、1社から何名来ているか、流入経路などを分析。
- 用途: 現状把握・効果測定、営業戦略（問い合わせ前の潜在顧客の可視化、ABM）、営業リスト、法人番号でSFAのリードと紐づけ、リマーケ広告・組織指定広告。
- 連携手順書・資料あり（ナレッジ m_ga_alignment / m_ga_corporatenumber、未読）。

## MAツール https://knowledge.docodoco.jp/knowledge/どこどこjpと連携しているmaツール/
- Salesforce Pardot（「MAPlusABMサポート」：PardotのVisitor IPを解析し企業単位のWeb行動を可視化）
- SATORI（アクセス企業レポート、企業詳細ページで行動ログ）
- Marketo（どこどこJP for Marketo：リードに全34種類の企業情報を付与。Webhookでメール開封・サイト訪問をトリガーに付与、取得済みリードは再リクエストしない。REST APIが必要）
- SHANON MARKETING PLATFORM（訪問企業のIPから企業情報を解析）
- MAJIN（ジーニー）
## HubSpot https://knowledge.docodoco.jp/knowledge/hubspot_setup/ （2024-12-03）
- レポート画面からOAuthでアプリをインストールし、同期項目・保存期間・順位を選んでプロパティを作成、同期ON。
## Splunk: ナレッジに「docodoco-for-splunk-advance-how-to-use」記事のリンクあり（未読）。

## 連携ツール https://www.docodoco.jp/docodoco_tools/
- Chrome拡張「DocoDoco」（IPから国・地域を表示、履歴）／DocoDoco for Slack（スラッシュコマンドでIPを照会）／DocoDoco関数（ExcelでREST項目・匿名項目を関数で表示）

## WordPressプラグイン https://www.docodoco.jp/plugin/
- Store Locator／Country Redirection／GeoTargeting（範囲外）／Contact Form 7 Extension（β、IPに基づく組織情報をフォームへ自動入力するEFO）

## ドメイン検索機能 https://www.docodoco.jp/api/searchdomain/
- `https://api.docodoco.jp/v5/search_domain`（key1+key2、サーバー向け）または `/v5/docodoco_domain`（key+リファラ、クライアント向け）。入力はドメイン・ホスト名・メールアドレス。
- FreeMail_6: FreeMailFlag(1/0), FreeMailName, FreeMailOrgName
- ISPMail_7: ISPMailFlag(1/0)
- DomainOrg_8: ドメイン所有組織の属性「全28種類」（OrgCode, OrgOfficeCode, OrgIndependentCode, OrgName, OrgEnglishName … 組織項目と同系）
- 用途: フリーメール登録のブロック、ISPメールへの送信検知、メールアドレスだけのリストに企業情報を付ける。

## 導入事例（関連）
- ハートコア（HeartCore CMS）、グルービーモバイル（TETORI）、FUTUREWOODS（自社サービスに法人特定を組込み）、リコー（GA4×どこどこJP×NotebookLM×Claudeで訪問企業を分析、初回/継続訪問・複数ユーザーで関心度を判断）など。https://www.docodoco.jp/case/
- 販売代理店制度あり（継続手数料）https://www.docodoco.jp/partners/
- Salesforce（Sales Cloud）への直接連携の公式ページは見つからず。Pardot経由の他社サービスのみ。
