import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {writeFileSync} from 'node:fs';
import {performance} from 'node:perf_hooks';

const inventorySize=58_562;
const topK=32;
const queryCount=1_000;
const equivalenceChecks=100;
const exclusionCount=80;
const inventory=Array.from({length:inventorySize},(_,i)=>({
  p:(1n<<128n)+BigInt(i*2+1),
  count:(i*7_919)%50_000+1,
}));
const q=1n<<512n;
const better=(a,b)=>a.count>b.count||(a.count===b.count&&a.p<b.p);
const rank=(a,b)=>b.count-a.count||(a.p<b.p?-1:a.p>b.p?1:0);

function excludedFor(query){
  return new Set(Array.from({length:exclusionCount},(_,k)=>(1n<<128n)+BigInt(((query*97+k*313)%inventorySize)*2+1)));
}

function heapTopK(items,limit,maximum,excluded){
  const heap=[];
  const worse=(a,b)=>better(b,a);
  function down(i){
    for(;;){
      let worst=i;
      const left=2*i+1,right=left+1;
      if(left<heap.length&&worse(heap[left],heap[worst]))worst=left;
      if(right<heap.length&&worse(heap[right],heap[worst]))worst=right;
      if(worst===i)return;
      [heap[i],heap[worst]]=[heap[worst],heap[i]];
      i=worst;
    }
  }
  for(const item of items){
    if(item.p>maximum||excluded.has(item.p))continue;
    if(heap.length<limit){
      heap.push(item);
      let i=heap.length-1;
      while(i){
        const parent=(i-1)>>1;
        if(!worse(heap[i],heap[parent]))break;
        [heap[i],heap[parent]]=[heap[parent],heap[i]];
        i=parent;
      }
    }else if(better(item,heap[0])){
      heap[0]=item;
      down(0);
    }
  }
  return heap.sort(rank);
}

function referenceTopK(items,limit,maximum,excluded){
  return items.filter(x=>x.p<=maximum&&!excluded.has(x.p)).sort(rank).slice(0,limit);
}

for(let query=0;query<equivalenceChecks;query++){
  const excluded=excludedFor(query);
  const expected=referenceTopK(inventory,topK,q,excluded);
  const actual=heapTopK(inventory,topK,q,excluded);
  assert.deepEqual(actual.map(x=>[x.p,x.count]),expected.map(x=>[x.p,x.count]));
}

const startReference=performance.now();
let referenceSelected=0;
for(let query=0;query<queryCount;query++)
  referenceSelected+=referenceTopK(inventory,topK,q,excludedFor(query)).length;
const referenceMs=performance.now()-startReference;

const startHeap=performance.now();
let heapSelected=0;
for(let query=0;query<queryCount;query++)
  heapSelected+=heapTopK(inventory,topK,q,excludedFor(query)).length;
const heapMs=performance.now()-startHeap;
assert.equal(heapSelected,referenceSelected);

const inventoryDigest=createHash('sha256')
  .update(inventory.map(x=>`${x.p.toString(16)}:${x.count}`).join('\n')+'\n')
  .digest('hex');
const result={
  experiment:'C20 candidate top-K local preflight',
  status:'verified synthetic algorithm preflight',
  source_revision:process.env.IX_SOURCE_REV??null,
  inventory_size:inventorySize,
  inventory_sha256:inventoryDigest,
  factor_bit_width:129,
  count_formula:'(i * 7919) % 50000 + 1',
  prime_formula:'2^128 + 2*i + 1',
  queries:queryCount,
  top_k:topK,
  exclusions_per_query:exclusionCount,
  equivalence_checks:equivalenceChecks,
  selected_candidates:heapSelected,
  reference_sort_ms:referenceMs,
  bounded_heap_ms:heapMs,
  speedup:referenceMs/heapMs,
  node_version:process.version,
  platform:process.platform,
  arch:process.arch,
  peak_rss_kib:process.resourceUsage().maxRSS,
  command:'nix develop --no-update-lock-file --command node experiments/xml/candidate-topk-preflight.mjs experiments/records/c20-candidate-topk-preflight-2026-12-03.json',
  verification:'The bounded max-heap and full filter-sort reference returned identical top-32 factor IDs and counts on 100 deterministic queries. The timed 1,000-query run selected 32,000 candidates with both algorithms.',
  limitations:'Synthetic fixed inventory and counts; no factoring, changing inventory counts, XML parsing, product-tree controls, corpus reads, or hosted-runner effects are represented. This is a selector microbenchmark, not an end-to-end speedup claim.',
};
const output=JSON.stringify(result,null,2)+'\n';
if(process.argv[2])writeFileSync(process.argv[2],output);
process.stdout.write(output);
