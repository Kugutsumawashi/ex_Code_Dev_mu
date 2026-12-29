# 未実装・実装上確認が必要な項目（2026-12-29）

この文書は、最小縦切りの実装後に残っている未実装項目と、従前から指摘されている実装上の確認項目を、後で確認できるように一覧化したものである。ここに挙げた項目は、採用決定ではない。

## 1. 実装済みだが暫定のもの

- npm workspaces、TypeScript、Wrangler、Vitest
- Agents SDKを使わない素のDurable Object
- モック既定のOpenAI互換モデル境界
- `max_sessions = 1` を上限値とする単一セッション
- NDJSONストリーミング
- 開発用トークン、またはlocalhost限定の認証境界
- DFD構造化ソースはJSON、生成ビューはMarkdown
- 形式仕様はLightweight Formal Methodsとしての有限空間網羅検査

これらは動作する最小縦切りを優先した暫定構成であり、恒久的な採用決定として固定しない。

## 2. 未実装

### ゲートウェイ

- `apps/gateway-worker` の実コード
- サービス発行トークン認証
- 無効トークンを中継前に拒否する不変条件P1
- プロバイダキーをレスポンス、ログ、デスクトップへ出さない不変条件P2
- usageを1件だけ記録し合計と一致させる不変条件P3
- usage正規化、D1台帳、`GET /v1/usage`
- BYOKのAES-GCM暗号文保存とWorkerメモリ内だけでの復号
- 課金計算、通貨、料金表の版管理、上限、支出アラート
- プロバイダ障害時の再試行、フォールバック、冪等性

### Workersコア

- 実プロバイダ接続の検証
- ツール呼び出しの実行ループ
- ローカルファイル読み書き
- コマンド実行
- diffの適用、競合検出、ロールバック
- 承認UI、Report-and-continue、Report-and-pauseの実運用画面
- セッション削除、エクスポート、保持期間
- 文脈圧縮、要約、再接続、途中再開
- WebSocket化の要否
- 並列・並行セッション
- 負荷、障害、タイムアウト、レート制限時の挙動

### デスクトップ／CLI

- Tauri／Rustデスクトップ
- Windows／Linux配布、署名、更新
- local executor
- CLI
- Vimキーバインド対応エディタ
- デスクトップとWorkersコアのブリッジプロトコル実装

### 認証・認可

- OAuth／OIDC基盤の別リポジトリ作成
- `packages/auth-client` の実コード
- issuer、audience、scope、JWKS、トークン検証
- WebAuthn、復旧、attestation、セッション寿命
- Tauri／CLI／MCPクライアントの認可フロー
- 公開デプロイ前の認証必須化

### Memory Subsystem

- 記憶の取り込み
- L0／L1／L2階層
- 明示的書き込みと非同期抽出の2経路
- BM25＋ベクトル検索、RRF
- Dreaming
- 双時制、supersedes、Decay、Tombstone
- User／Agent／Project／Teamスコープ分離
- 手続き的記憶とSKILL.md抽出
- SQLite正本とWorkers側D1／Vectorizeとの同期境界
- 記憶管理UI

### 品質・安全・計測

- 成果物manifest、ledger、quarantine、canary、差分レポートの実運用
- claim／oracle／evidence／gate／adjudicationの証拠連鎖
- 正本台帳
- 検証結果の格付け
- 反例の資産化と回帰テスト固定
- プロンプト・インジェクション安全弁の実コード
- provenance／taint ledger
- TaskMandate／ActionIntentの承認ハッシュ、有効期限、使用回数
- Ask異常増加時のReport-and-pause閾値
- ハーネス計測の永続化と評価課題集
- Agents SDKトレーシングを使う場合の本文記録範囲
- `cf` による評価・監査

### CI／運用

- GitHub Actions workflow
  - GitHub Appのworkflow権限不足で未push
- 秘密情報スキャンのCI組み込み
- 依存関係、脆弱性、ライセンス検査
- Cloudflare実デプロイ
- Cloudflareアカウント、プラン、ドメイン、secret登録
- ログ、メトリクス、アラート、バックアップ、ロールバック

## 3. 実装前に確認が必要な判断

- Agents SDKの三択
  - Agentプリセット
  - 素のDurable Object＋Lifecycle＋必要能力のみ
  - SDK無しの手書き
- SessionStoreを切り出すか
- 最初の実プロバイダ系統
- ゲートウェイとWorkersコアを別Workerにするか、同一Worker内の境界にするか
- D1、KV、R2、Vectorizeの役割分担と正本
- 公開範囲と認証方式
- Tauriの構成、配布、署名、更新方式
- CLIの着手時期と構成
- DFD構造化ソースのスキーマと作図形式
- JSONC／TOML二重出力の採用範囲と正本
- CIで実行する検査と失敗条件
- OAuth／OIDC基盤側リポジトリの名称と公開範囲
- OIDC properを初期実装に含めるか
- OAuth scope、claim、トークン寿命、失効方針
- FreeHandとguidedの既定プロファイル、切替条件、サンドボックス
- 予算、権限、停止条件の具体値
- 承認とレポートの閾値、UI、保持期間
- Memory Subsystemの正本と同期境界
- 形式検証の対象、道具、目標格
- 差分検証のoracleと許容誤差
- 評価課題集、非劣性マージン、反復回数

## 4. 未検証

- 実プロバイダのストリーミング、usage、エラー形式
- Cloudflare本番環境でのDurable Object永続性と再接続
- 長時間生成、タイムアウト、途中切断
- 同時アクセスと競合
- 大きな文脈、大きなdiff、大きなファイル
- 悪意ある外部コンテンツによるプロンプト・インジェクション
- 秘密情報がログ、履歴、ブラウザ、成果物へ漏れないこと
- 課金計算とusage台帳の一致
- 障害時の再試行で二重課金、二重実行が起きないこと
- Windows／Linux実機でのデスクトップ挙動

## 5. 後で確認する順序の候補

1. 実プロバイダを1系統だけ接続して検証するか
2. ゲートウェイG1を実装するか
3. local executorと承認UIを実装するか
4. OAuth／OIDC基盤の別リポジトリを作るか
5. Cloudflareへ実デプロイするか
6. GitHub Actions workflow権限をどうするか
7. Agents SDK三択をいつ確定するか
8. Memory Subsystemをどの範囲から実装するか
