# contracts

アプリとpackageの境界契約を置きます。

候補:

- `TaskMandate`
- `ActionIntent`
- 承認／レポート／拒否結果
- セッションイベント
- ツール呼び出し・結果
- usage記録
- 成果物manifestと差分レポート
- DFD要素IDとの対応

契約には `schema_version` を持たせ、未知バージョンと未対応機能は近似せず明示的に拒否します。
