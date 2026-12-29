# 7工程レポート（2026-12-29 最小縦切り）

## 1. コード生成
Workers + Durable Objects + Static AssetsのチャットUI、セッション履歴、NDJSONストリーミング、モック／OpenAI互換プロバイダ境界、contracts、policyを実装した。ローカルファイル書き込みとコマンド実行は実装していない。

## 2. コード・リーディング
- 依存方向: agent-worker → policy → contracts。contractsは他packageへ依存しない。
- 副作用境界: Durable Object storageへの履歴保存と、実プロバイダ設定時の外部HTTPS送信のみ。
- 不変条件: `max_sessions`は上限値、状態は`sessions/<session-id>`名前空間、未知schema_versionは拒否、副作用は無条件Allowにしない。
- 観測可能振る舞い: health、session作成/再利用、履歴取得、delta/message/doneイベント、policy判定。

## 3. DFD作成・整合性確認
`docs/architecture/dfd.json`を構造化ソース、`docs/architecture/dfd.md`を生成ビュー相当として記録した。外部送信は実プロバイダ設定時のみ。APIキーはAuthorizationヘッダ内だけに置き、履歴・ブラウザへ返さない。OAuth/OIDCとWebRTCは境界外。

## 4. リファクタリング
予算ちょうど到達時も次アクションを止めるよう、ポリシー判定を`>`から`>=`へ修正した。有限空間を網羅するテストを追加した。

## 5. ソフトウェアテスト
- TypeScript型検査: 成功
- Vitest: 3ファイル、11テスト成功
- ローカルWrangler起動: health、UI、session作成、メッセージのストリーミング、履歴取得、policy評価をHTTPで確認
- 秘密情報スキャン: 個人メール、APIキー様文字列、秘密鍵ヘッダは検出なし（通常の英単語による誤検知を除く）

## 6. 形式証明／形式仕様
`docs/formal/policy-spec.md`にLightweight Formal Methodsとして不変条件を記録し、kind×provenance×executor×budgetの80ケースを網羅検査した。完全証明ではなく、DO永続性、ネットワーク、実プロバイダ、UI、将来executorは対象外。

## 7. ハーネス計測・評価／レポート
- リポジトリ内ファイル: 35件（node_modules除く）
- TypeScript: 実装・テスト合わせて76行（圧縮した行形式のため行数は品質指標にしない）
- 検証済み: モックでの一気通貫、型検査、単体・網羅検査、ローカルHTTP
- 未検証: 実プロバイダ、Cloudflare実デプロイ、OAuth/OIDC接続、Tauri/CLI、local executor、gatewayのusage台帳、負荷・障害時挙動
- 未実施: 実デプロイ、APIキー登録、課金、外部送信、履歴書き換え
- 残課題: 認証基盤接続、executor承認UI、usage永続化、gateway実装、差分検証の拡充、GitHub Actions workflow追加（GitHub Appのworkflow権限不足で今回push対象外）
