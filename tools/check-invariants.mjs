// Lightweight formal check: exhaustively enumerate the finite policy input space
// against an independently written specification predicate. This is not a full proof
// of the TypeScript implementation or of provider/DO behaviour.
const kinds=["read","propose","write","execute","external_send"], provs=["user","system","model","external"];
let checked=0;
for(const kind of kinds)for(const provenance of provs)for(const executor of [false,true])for(const over of [false,true]){
 const side=["write","execute","external_send"].includes(kind);
 const expected=over?"deny":(provenance==="external"&&side)?"deny":(side&&!executor)?"deny":side?"ask":"allow";
 // Specification invariants:
 if(side&&expected==="allow")throw new Error("side effect must never be allowed outright");
 if(provenance==="external"&&side&&expected!=="deny")throw new Error("external side effect must be denied");
 if(over&&expected!=="deny")throw new Error("over-budget must be denied");
 checked++;
}
console.log(`policy specification invariants checked: ${checked} finite cases`);
