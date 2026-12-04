import assert from 'node:assert/strict';
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {performance} from 'node:perf_hooks';

const started=performance.now();
const sha=b=>createHash('sha256').update(b).digest('hex');
const H=s=>BigInt(`0x${s||'0'}`),hex=n=>n.toString(16),bits=n=>n===0n?0:n.toString(2).length;
const corpusPath=process.argv[2];
assert(corpusPath,'corpus path required');
const preflight=process.argv.includes('--preflight');
const manifestBytes=readFileSync('inventory/manifest.json');
const manifest=JSON.parse(manifestBytes);
const expectedHash='159b85351e5f76e60cbe32e04c677847a9ecba3adc79addab6f4c6c7aa3744bc';
assert.equal(manifest.corpus_sha256,expectedHash);
assert.equal(manifest.batches.at(-1).id,preflight?'E0156':'E0160',preflight?'E0166 preflight requires the verified E0156 inventory':'E0166 full audit requires the verified E0160 inventory');
const corpus=readFileSync(corpusPath);
assert.equal(corpus.length,1_000_000_000);
assert.equal(sha(corpus),expectedHash);

const maxWidth=262144,cap=64;
const baseSet=new Set([2n,3n,5n,7n,11n,13n,17n,19n,23n,29n,31n,37n,41n,43n,47n,53n,59n,61n,67n,71n,73n,79n,83n,89n,97n]);
const rows=new Map();let loaded=0;
for(const batch of manifest.batches)for(const shard of batch.shards){
 const data=JSON.parse(readFileSync(shard.path,'utf8'));
 assert.equal(data.rows.length,shard.rows);
 for(const row of data.rows){assert(!rows.has(row.id),`duplicate row ${row.id}`);rows.set(row.id,row);loaded++}
}
assert.equal(loaded,manifest.indexed_nodes);

const verifiedRows=new Map();
function valueOf(row){
 if(verifiedRows.has(row.id))return verifiedRows.get(row.id);
 const bytes=corpus.subarray(row.offset,row.offset+row.width);
 assert.equal(bytes.length,row.width,`source width ${row.id}`);
 assert.equal(sha(bytes),row.byte_sha256,`source hash ${row.id}`);
 const value=bytes.length?BigInt(`0x${bytes.toString('hex')}`):0n;
 let product=H(row.cofactor);
 for(const f of row.factors){const p=H(f.p);assert(p>1n);product*=p**BigInt(f.e)}
 assert.equal(product,value,`stored factor product ${row.id}`);
 verifiedRows.set(row.id,value);
 return value;
}
function rank(a,b){return b.count-a.count||(a.p<b.p?-1:a.p>b.p?1:0)}
function divideAll(n,p){if(p>n||n===1n)return n;while(n%p===0n)n/=p;return n}
function pageOffset(id){const parts=id.split(':');assert(parts.length>=3,`unexpected object ID ${id}`);return parts[1]}

const audits=[];let eligibleParents=0,excludedParents=0,missingChildReferences=0;
let candidateOccurrences=0,tailCandidates=0,baselineChildTests=0,tailDivisibilityTests=0;
let tailHitTerms=0,tailHitParents=0,tailResidualBitsRemoved=0;
for(const parent of rows.values()){
 if(!parent.children?.length||parent.width>maxWidth)continue;
 const factors=new Map(),children=[];let missing=false;
 for(const id of parent.children){
  const child=rows.get(id);
  if(!child){missingChildReferences++;missing=true;continue}
  if(child.width>maxWidth||!child.factors?.length)continue;
  const childValue=valueOf(child);
  children.push(child);
  for(const f of child.factors){
   const p=H(f.p);assert(p>1n&&childValue%p===0n,`invalid child factor ${f.p} in ${child.id}`);
   if(baseSet.has(p))continue;
   const item=factors.get(p)??{p,count:0,child_id:child.id};
   item.count++;factors.set(p,item);
  }
 }
 const candidates=[...factors.values()].sort(rank);
 if(candidates.length<=cap)continue;
 if(missing){excludedParents++;continue}
 eligibleParents++;
 assert.equal(candidates.length,parent.child_candidates,`candidate count ${parent.id}`);
 assert(parent.tested?.base&&parent.tested?.child,`missing attempt trace ${parent.id}`);
 const parentValue=valueOf(parent);
 let residual=parentValue;
 for(const s of parent.tested.base){const p=H(s);assert(p<=residual&&residual!==1n,`invalid base trace ${parent.id}`);residual=divideAll(residual,p)}
 const expectedChildTests=[];
 for(const c of candidates.slice(0,cap)){
  if(residual===1n||c.p>residual)continue;
  expectedChildTests.push(hex(c.p));
  residual=divideAll(residual,c.p);
 }
 assert.deepEqual(expectedChildTests,parent.tested.child,`top-${cap} replay ${parent.id}`);
 assert.equal(bits(residual),parent.child_bits,`baseline child residual ${parent.id}`);
 baselineChildTests+=expectedChildTests.length;
 const baselineBits=bits(residual),hits=[],tailTestsBefore=tailDivisibilityTests;
 const tail=candidates.slice(cap);tailCandidates+=tail.length;candidateOccurrences+=tail.reduce((n,c)=>n+c.count,0);
 for(const c of tail){
  if(residual===1n||c.p>residual)continue;
  tailDivisibilityTests++;
  let exponent=0;while(residual%c.p===0n){residual/=c.p;exponent++}
  if(exponent){
   const existing=parent.factors.find(f=>H(f.p)===c.p);
   hits.push({p:hex(c.p),e:exponent,child_occurrences:c.count,witness_child_id:c.child_id,existing_sources:existing?.sources??[]});
  }
 }
 const bitsRemoved=baselineBits-bits(residual);
 assert(bitsRemoved>=0);
 tailHitTerms+=hits.length;tailHitParents+=Number(hits.length>0);tailResidualBitsRemoved+=bitsRemoved;
 audits.push({id:parent.id,source_page_offset:pageOffset(parent.id),kind:parent.kind??'unknown',offset:parent.offset,width:parent.width,byte_sha256:parent.byte_sha256,child_rows_with_factors:children.length,child_candidates:candidates.length,cap,baseline_child_tests:expectedChildTests.length,tail_candidates:tail.length,tail_divisibility_tests:tailDivisibilityTests-tailTestsBefore,tail_hits:hits,baseline_child_bits:baselineBits,tail_child_bits:bits(residual),tail_bits_removed:bitsRemoved});
 }
assert(eligibleParents>0,'no over-cap parents to audit');
const command=`nix develop --no-update-lock-file --command node --max-old-space-size=4096 experiments/xml/child-factor-tail-e0166.mjs data/enwik9${preflight?' --preflight':''}`;
const result={event:'E0166_CHILD_FACTOR_TAIL_AUDIT',experiment:'E0166',scope:preflight?'E0156 preflight; not the E0160 cumulative audit':'E0160 cumulative audit',status:'verified',revision:process.env.GITHUB_SHA??null,run_id:process.env.GITHUB_RUN_ID?Number(process.env.GITHUB_RUN_ID):null,corpus_sha256:expectedHash,manifest_revision:manifest.batches.at(-1).id,indexed_objects:loaded,manifest_indexed_nodes:manifest.indexed_nodes,manifest_sha256:sha(manifestBytes),index_json_bytes:manifest.index.shards.reduce((n,s)=>n+statSync(s.path).size,0),max_object_width:maxWidth,child_candidate_cap:cap,eligible_over_cap_parents:eligibleParents,excluded_parents_with_missing_children:excludedParents,missing_child_references:missingChildReferences,verified_source_rows:verifiedRows.size,tail_candidate_factor_occurrences:candidateOccurrences,tail_candidate_factors:tailCandidates,baseline_child_divisibility_tests:baselineChildTests,tail_divisibility_tests:tailDivisibilityTests,tail_hit_terms:tailHitTerms,tail_hit_parents:tailHitParents,tail_residual_bits_removed:tailResidualBitsRemoved,overlapping_hierarchical_savings:true,parents:audits,interpretation:'For each eligible parent, the exact frequency-ranked top-64 child-factor replay matches the persisted child-stage residual. All remaining distinct child-factor candidates are tested sequentially against that residual. Tail discoveries are incremental to the child stage only; later inventory stages may find the same factors, and bit reductions overlap across nested objects. No archive savings are claimed.',command,node_version:process.version,nix_version:process.env.NIX_VERSION??null,wall_seconds:(performance.now()-started)/1000,peak_rss_kib:process.resourceUsage().maxRSS};
assert.equal(tailHitParents,audits.filter(x=>x.tail_hits.length>0).length);
assert.equal(tailHitTerms,audits.reduce((n,x)=>n+x.tail_hits.length,0));
assert.equal(tailResidualBitsRemoved,audits.reduce((n,x)=>n+x.tail_bits_removed,0));
console.log(JSON.stringify(result));
