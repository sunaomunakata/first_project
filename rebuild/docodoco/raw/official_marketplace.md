# 公式：マーケットプレイス（有料／無料オプションデータ）
- 取得日: 2026-12-24

## 法人番号 https://www.docodoco.jp/data/marketplace/corporate-number/
- 国税庁の法人番号公表サイトのデータを利用。IPから「法人番号」「法人番号に対応する商号」「住所」「更新日」の4つを取得。
- 項目: OrgCode, HoujinBangou, HoujinName, HoujinAddress, HoujinLastUpdate
- 価格: 初期0円・月額0円（どこどこJP本体の料金は別途。API新規発行時は本体初期費用がかかる、と記載）。管理画面から申込み。

## タグトラッキングデータ https://www.docodoco.jp/data/marketplace/tagtracking/
- 判定された企業のサイトで使われているWebサービス（GTM、Yahoo!広告、楽天アフィリエイト等）が分かる。
- 項目: ServiceID, CategoryID（カンマ区切りのID）。変換用プラグイン tag_tracking_data_plugin.js で名称化（getServiceNameJa / getCategoryNameJa）。JS名前空間 SURFPOINT.TagTrackingData_44。
- 価格: 初期0円。月額 0〜5万req 1万円、〜10万 2万円、〜30万 3万円、〜50万 5万円、以上見積。無料お試し期間中も有料。

## 匿名ネットワーク https://www.docodoco.jp/data/marketplace/anonymous-network/
- Tor・公開VPN・VPS/クラウド・プロキシのIPに、サービス名・スコア（独自の危険度）・付属情報を付与。
- 項目: Name, Score, Info。マスタ例: Tor 90 / VPN 70 / VPS・Cloud 40 / Proxy(匿名・有料) 30 / Proxy(非匿名) 20
- 価格: 初期0円。月額 0〜200万req 10万円、〜1000万reqまで100万reqごと+2万円（〜1000万で26万円）、以降1000万reqごと+2万円で1億reqまで44万円。14日間の無料お試し対象。

## ほか（未読、リンクのみ確認）
- 気象データ /data/marketplace/weather-data/、Wi-Fiスポット /data/marketplace/wifispot/（範囲外寄り）
