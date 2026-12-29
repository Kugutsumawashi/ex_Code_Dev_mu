# 形式仕様（Lightweight Formal Methods）

対象は `packages/policy` の有限な判定空間と `packages/contracts` の版・種別拒否である。

不変条件:
1. 副作用（write/execute/external_send）は無条件Allowにならない。
2. external provenanceの副作用は常にDeny。
3. 予算超過は常にDenyかつReport-and-pause。
4. executor不在では副作用はDeny。
5. 未知のschema_versionと未対応action kindは明示的に拒否する。

`tools/check-invariants.mjs` は kind×provenance×executor×budget の80ケースを網羅検査する。単体テストは実装関数の代表ケースを検証する。

限界: これは完全証明ではない。Durable Objectsの永続性、プロバイダ応答、ネットワーク、ブラウザUI、将来のexecutorは対象外であり、差分・結合テストで別途検証する。
