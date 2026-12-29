# ex_Code_Dev_mu

Cloudflare Workersで動作するAIコーディング・エージェントの開発リポジトリです。

## 目的

- Workers側にAIコーディング・エージェントのコアを置く
- OpenRouter相当のゲートウェイで課金とToken総量を把握する
- Tauri／Rustデスクトップと、将来のCLIから利用できる形を目指す
- 生成AI／LLMの手数の速さを活かしつつ、境界、証拠、停止条件をハーネス側で固定する

## 範囲

このリポジトリに含めるもの:

- 1A ゲートウェイ
- 1B Workersコア
- 1C Tauri／Rustデスクトップ
- 将来のCLI
- エージェント固有の契約、ポリシー、ハーネス、DFD、設計記録

このリポジトリに含めないもの:

- OAuth 2.0／OpenID Connect認証・認可基盤の実装（別リポジトリ）
- WebAuthn登録・認証、ID Token発行、UserInfo、認可サーバーの内部実装
- WebRTC／SFU／MoQT
- 秘密情報、Cloudflareアカウント固有値、個人メールアドレス、実運用データ

OAuth／OIDC基盤との接続は、issuer、audience、scope、JWKS等の公開契約と、トークン検証アダプタの境界だけをこのリポジトリに置きます。

## 開発工程

1. コード生成
2. コード・リーディング
3. DFD作成・整合性確認
4. リファクタリング
5. ソフトウェアテスト
6. 形式証明／形式仕様
7. ハーネス計測・評価／レポート作成

詳細は `docs/process/seven-stages.md` を参照してください。

## 状態

最小縦切りを実装済みです。npm workspaces、TypeScript、Wrangler、Vitest、素のDurable Objectを採用し、Agents SDK、D1/KV/R2、実デプロイは未実施です。既定はAPIキー不要のモックプロバイダです。

## ローカル起動

```sh
npm install
npm run dev
```

実プロバイダを使う場合は `MODEL_PROVIDER=openai-compatible`、`MODEL_BASE_URL`、`MODEL_NAME` を設定し、`MODEL_API_KEY` はWorker secretとして登録してください。公開デプロイ前に `DEV_TOKEN` secret等の認証設定が必須です。

## ライセンス

Apache License 2.0です。詳細は `LICENSE` を参照してください。
