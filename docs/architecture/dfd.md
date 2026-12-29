# DFD（初期縦切り）

構造化ソースは `dfd.json` です。

```mermaid
flowchart LR
  U[Browser user] --> W[Agent Worker API]
  W --> R[Registry DO / max_sessions]
  W --> S[Session DO sessions/session-id]
  S --> D[(Session history)]
  S --> M[OpenAI-compatible provider or mock]
  W --> P[Policy Allow/Ask/Deny]
```

整合性確認: 外部送信は実プロバイダ設定時のChat Completionsのみ。秘密はAuthorizationヘッダ内だけに置き、履歴・レスポンスへ保存しない。ローカル実行境界は存在せず、write/execute/external_sendはexecutor不在のためDenyになる。
