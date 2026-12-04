import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {writeFile} from 'node:fs/promises';
import {performance} from 'node:perf_hooks';
import {selectTopK} from './global-topk.mjs';

const hash=x=>createHash('sha256').update(x).digest('hex');
const manifestBytes=readFileSync('inventory/manifest.json');
const manifest=JSON.parse(manifestBytes);
const corpus=readFileSync('data/enwik9');
assert.equal(corpus.length,1_000_000_000);
assert.equal(hash(corpus),manifest.corpus_sha256);
const bump=(map,p)=>map.set(p,(map.get(p)??0)+1);
const bumpDecimal=(map,p)=>bump(map,BigInt(p).toString(16));
const initialCounts=new Map();
const e95Bytes=readFileSync('experiments/records/E0095.json');
const e95=JSON.parse(e95Bytes);
for(const row of e95.factors)if(row.factors)for(const p of new Set(row.factors))bumpDecimal(initialCounts,p);
const e96Bytes=readFileSync('experiments/records/E0096.json');
const e96=JSON.parse(e96Bytes);
for(const row of e96.rows)for(const t of row.terms)if(t.kind!=='unfactored')bumpDecimal(initialCounts,t.n);
const e99Bytes=readFileSync('experiments/records/E0099.json');
const e99=JSON.parse(e99Bytes);
for(const shard of e99.factor_shards){
  const data=JSON.parse(readFileSync(`experiments/records/${shard.path}`,'utf8'));
  assert.equal(data.rows.length,shard.rows);
  for(const row of data.rows)for(const t of row.terms)if(t.kind!=='unfactored')bumpDecimal(initialCounts,t.n);
}
const priorBatches=manifest.batches.filter(x=>x.id!=='E0152');
for(const batch of priorBatches)for(const shard of batch.shards){
  const data=JSON.parse(readFileSync(shard.path,'utf8'));
  assert.equal(data.rows.length,shard.rows);
  for(const row of data.rows)for(const f of row.factors)bump(initialCounts,f.p);
}
const refinements=(manifest.refinements??[]).filter(x=>x.id!=='E0153');
for(const refinement of refinements){
  const data=JSON.parse(readFileSync(refinement.path,'utf8'));
  assert.equal(data.rows.length,refinement.rows);
  for(const row of data.rows)for(const f of row.factors)bump(initialCounts,f.p);
}
const priorShards=manifest.index.shards.filter(x=>!x.path.startsWith('inventory/index/E0152/'));
const priorDistinct=new Set();
for(const shard of priorShards)for(const f of JSON.parse(readFileSync(shard.path,'utf8')).factors)priorDistinct.add(f.p);
assert.equal(initialCounts.size,priorDistinct.size);
assert.equal(initialCounts.size,47_547,'reconstructed E0152 starting inventory differs from verified E0149');

const e0152=manifest.batches.find(x=>x.id==='E0152');
assert(e0152);
const rows=[],batchDigest=createHash('sha256');
for(const shard of e0152.shards){
  const bytes=readFileSync(shard.path);batchDigest.update(shard.path).update('\0').update(bytes);
  const data=JSON.parse(bytes);assert.equal(data.rows.length,shard.rows);rows.push(...data.rows);
}
const byId=new Map(rows.map(row=>[row.id,row]));
const queryRows=rows.filter(row=>row.global_candidates>0);
const sampleLimit=100,topK=32,childLimit=64;
assert(queryRows.length>sampleLimit);
const sampleRows=Array.from({length:sampleLimit},(_,i)=>queryRows[Math.floor(i*queryRows.length/sampleLimit)]);
const sampleIds=new Set(sampleRows.map(x=>x.id));
const allFactors=new Set(initialCounts.keys());
for(const row of rows)for(const f of row.factors)allFactors.add(f.p);
const inventory=[...allFactors].map((key,index)=>({key,p:BigInt(`0x${key}`),index}));
const inventoryIndex=new Map(inventory.map((x,i)=>[x.key,i]));
const numericPrimes=[];
for(let p=2;p<=97;p++)if(!numericPrimes.some(q=>q*q<=p&&p%q===0))numericPrimes.push(p);
const basePrimes=numericPrimes.map(BigInt),baseKeys=new Set(basePrimes.map(p=>p.toString(16)));
const counts=new Map(initialCounts),sample=[];
function byteInteger(row){const b=corpus.subarray(row.offset,row.offset+row.width);assert.equal(b.length,row.width);return b.length?BigInt(`0x${b.toString('hex')}`):0n}
function rankFor(query){return (a,b)=>query.freq[b.index]-query.freq[a.index]||(a.p<b.p?-1:a.p>b.p?1:0)}
function childRank(a,b){return b.count-a.count||(a.p<b.p?-1:a.p>b.p?1:0)}
for(const row of rows){
  if(sampleIds.has(row.id)){
    const childCounts=new Map();
    for(const id of row.children){
      const child=byId.get(id);assert(child,`missing child row ${id}`);
      for(const f of child.factors)if(!baseKeys.has(f.p))bump(childCounts,f.p);
    }
    const children=[...childCounts].map(([key,count])=>({key,p:BigInt(`0x${key}`),count})).sort(childRank).slice(0,childLimit);
    const excluded=new Set([...basePrimes,...children.map(x=>x.p)]);
    let q=byteInteger(row);
    for(const p of basePrimes)while(q>1n&&q%p===0n)q/=p;
    for(const child of children)while(q>1n&&q%child.p===0n)q/=child.p;
    const freq=new Uint32Array(inventory.length);
    for(const [key,count] of counts){const ix=inventoryIndex.get(key);assert(ix!==undefined);freq[ix]=count;}
    sample.push({id:row.id,q,excluded,freq,expected:row.global_candidates});
  }
  for(const f of row.factors)bump(counts,f.p);
}
assert.equal(sample.length,sampleLimit);

function heapSelect(query){return selectTopK(inventory,topK,query.q,query.excluded,rankFor(query));}
function sortSelect(query){
  return inventory.map(x=>({...x,count:query.freq[x.index]}))
    .filter(x=>x.p<=query.q&&!query.excluded.has(x.p)).sort(rankFor(query)).slice(0,topK);
}
for(const query of sample){
  const heap=heapSelect(query),reference=sortSelect(query);
  assert.deepEqual(heap.map(x=>[x.p,query.freq[x.index]]),reference.map(x=>[x.p,x.count]),`selector mismatch ${query.id}`);
  assert.equal(heap.length,query.expected,`eligible candidate count differs at ${query.id}`);
  if(heap.length)assert(query.freq[heap.at(-1).index]>0,`unseen future factor entered top-K at ${query.id}`);
}
function timed(select){const start=performance.now();let selected=0;
  for(const query of sample)selected+=select(query).length;
  return {ms:performance.now()-start,selected};}
const reference=timed(sortSelect),heap=timed(heapSelect);
assert.equal(heap.selected,reference.selected);
const result={
  experiment:'C20 actual-inventory bounded top-K selector preflight',status:'verified local algorithm preflight',
  source_revision:process.env.IX_SOURCE_REV??null,corpus_bytes:corpus.length,corpus_sha256:hash(corpus),
  input_sha256:{inventory_manifest:hash(manifestBytes),E0095:hash(e95Bytes),E0096:hash(e96Bytes),E0099:hash(e99Bytes),E0152_rows:batchDigest.digest('hex')},
  starting_distinct_factors:initialCounts.size,inventory_factors:inventory.length,starting_factor_occurrences:[...initialCounts.values()].reduce((a,b)=>a+b,0),
  query_population:queryRows.length,sampled_queries:sample.length,sample_rule:'evenly spaced over E0152 factor rows with global_candidates > 0 in row order',
  top_k:topK,child_limit:childLimit,exact_equivalence_checks:sample.length,selected_candidates:heap.selected,
  full_sort_ms:reference.ms,bounded_heap_ms:heap.ms,speedup:reference.ms/heap.ms,
  node_version:process.version,platform:process.platform,arch:process.arch,peak_rss_kib:process.resourceUsage().maxRSS,
  command:'IX_SOURCE_REV=<commit> nix develop --no-update-lock-file --command node experiments/xml/candidate-topk-inventory-preflight.mjs experiments/records/c20-candidate-topk-inventory-preflight-2026-12-03.json',
  verification:'Reconstructed the E0152 starting factor frequencies from E0095, E0096, E0099, all pre-E0152 manifest batches, and all pre-E0153 refinements; the result matches the 47,547-factor E0149 inventory. Replayed rows in publication order so sampled frequency snapshots include only factors learned before each row. Rebuilt exact base-prime and top-64 child exclusions from corpus bytes and prior child rows. Heap and full-sort top-32 IDs/counts matched on every one of the 100 sampled queries.',
  limitations:'Selector-only timing. It does not rerun Pollard rho, frozen controls, or full XML page analysis; no E0156 page-level speedup is claimed. Query distribution comes from the verified E0152 cohort.'
};
const output=JSON.stringify(result,null,2)+'\n';
if(process.argv[2])await writeFile(process.argv[2],output);
process.stdout.write(output);
