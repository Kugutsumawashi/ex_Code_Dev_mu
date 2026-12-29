# リポジトリ構成

## 基本方針

`ex_Code_Dev_mu` には、AIコーディング・エージェント本体だけを置きます。OAuth 2.0／OpenID Connect認証・認可基盤は別リポジトリとし、このリポジトリには公開契約とトークン検証境界だけを置きます。

## 推奨構成

```text
ex_Code_Dev_mu/
├─ apps/
│  ├─ gateway-worker/    # 1A ゲートウェイ
│  ├─ agent-worker/      # 1B Workersコア
│  ├─ desktop/           # 1C Tauri／Rust、着手時に作成
│  └─ cli/               # 将来のCLI、着手時に作成
├─ packages/
│  ├─ contracts/         # TaskMandate、ActionIntent、イベント、usage
│  ├─ policy/            # Allow／Ask／Deny等の決定的判定
│  ├─ auth-client/       # 外部OAuth／OIDC基盤のトークン検証境界
│  ├─ provider-adapters/ # モデルプロバイダ差異の吸収
│  ├─ harness/           # 計測、評価、証拠束、品質ゲート
│  └─ memory/            # Memory Subsystemの境界と実装
├─ docs/
│  ├─ architecture/
│  ├─ decisions/
│  ├─ process/
│  └─ security/
├─ tests/
└─ tools/
```

空ディレクトリを先に大量作成しません。各アプリとpackageは、着手する段階で追加します。

## 境界

- `apps/gateway-worker` は、サービス発行トークン認証、プロバイダ中継、usage正規化、課金・Token総量の台帳を担当します。
- `apps/agent-worker` は、セッション、エージェントループ、承認／レポート、ツール実行意図、文脈管理を担当します。
- 両者が共有するのは `packages/contracts` の型とスキーマだけにし、内部実装を直接importしません。
- `packages/policy` は、モデルから独立した決定的判定を担当します。
- `packages/auth-client` は、別リポジトリのOAuth／OIDC基盤を利用する側の境界です。WebAuthn秘密情報、ID Token署名鍵、認可コードやリフレッシュトークンの発行・保管実装、ユーザーアカウント台帳は置きません。

## 将来の並列実行

当面は単一エージェント実装とします。ただし、後から並列・並行実行へ改変できるよう、次を守ります。

- 「単一」は構造ではなく上限値として実装する。例: `max_sessions = 1`
- 状態は `sessions/<session-id>/` のように名前空間分離する
- ブリッジプロトコルに `session_id` を最初から入れる
- 保存層に並行安全性と `schema_version` を持たせる

## 未決定事項

- パッケージマネージャとワークスペース管理方式
- TypeScriptツールチェーン
- Agents SDKの利用範囲
- ゲートウェイとWorkersコアを別Workerにするか、同一Worker内の境界にするか
- Tauri／Rustデスクトップの構成
- CLIの着手時期と構成
- DFD構造化ソースのスキーマと作図形式
- JSONC／TOML二重出力の採用範囲
- CIで実行する検査
