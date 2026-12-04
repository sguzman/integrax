import assert from 'node:assert/strict';
import {createReadStream,existsSync,readFileSync,readdirSync,writeFileSync} from 'node:fs';
import {createInterface} from 'node:readline';
import {join} from 'node:path';

const [inputDir,outputPath='data/E0156-pages/summary.json']=process.argv.slice(2);
assert(inputDir&&outputPath,'usage: node merge-factor-inventory-e0156.mjs ARTIFACT_DIR [OUTPUT_JSON]');
const base=JSON.parse(readFileSync('inventory/manifest.json','utf8'));
const factors=new Set();
for(const shard of base.index.shards){
 const data=JSON.parse(readFileSync(shard.path,'utf8'));
 assert.equal(data.factors.length,shard.count);
 for(const f of data.factors)factors.add(f.p);
}
assert.equal(factors.size,base.index.distinct_factors);

const artifacts=readdirSync(inputDir,{withFileTypes:true})
 .filter(x=>x.isDirectory()&&x.name.startsWith('E0156-measurement-'))
 .map(x=>({name:x.name,path:join(inputDir,x.name)})).sort((a,b)=>a.name.localeCompare(b.name));
assert.equal(artifacts.length,3,'expected exactly three successful page artifacts');
const pages=[],pageOffsets=new Set();
let nodes=0,seeded=null,mode=null,selector=null;
const versions={nix:new Set(),node:new Set()};

for(const artifact of artifacts){
 assert(existsSync(join(artifact.path,'E0156.COMPLETE')),`${artifact.name}: measurement did not exit successfully`);
 const jsonl=join(artifact.path,'E0156.jsonl');
 versions.nix.add(readFileSync(join(artifact.path,'E0156.nix-version'),'utf8').trim());
 versions.node.add(readFileSync(join(artifact.path,'E0156.node-version'),'utf8').trim());
 let summary=null,rows=0;const pageEvents=[],snapshotIds=new Set();
 const rl=createInterface({input:createReadStream(jsonl),crlfDelay:Infinity});
 for await(const line of rl){
  if(!line)continue;
  const event=JSON.parse(line);
  if(event.event==='E0156_FACTOR_INVENTORY_SUMMARY'){
   assert.equal(summary,null,`${artifact.name}: duplicate summary`);summary=event;continue;
  }
  if(event.event==='FACTOR_PAGE')pageEvents.push(event);
  if(event.event==='FACTOR_OBJECT'){
   rows++;
   snapshotIds.add(event.snapshot);
   for(const f of event.factors)factors.add(f.p);
  }
  if(event.event==='FACTOR_RESUME')assert.equal(event.distinct_factors,base.index.distinct_factors);
 }
 assert(summary,`${artifact.name}: missing summary`);
 assert.equal(summary.pages.length,1,`${artifact.name}: expected one selected page`);
 assert.equal(summary.nodes,rows,`${artifact.name}: row count mismatch`);
 assert.equal(pageEvents.length,1,`${artifact.name}: expected one page summary`);
 assert.equal(pageEvents[0].stats.nodes,rows,`${artifact.name}: page row count mismatch`);
 assert.equal(summary.global_selector??'sort',pageEvents[0].global_selector??'sort',`${artifact.name}: selector summary mismatch`);
 if((summary.global_selector??'sort')==='heap')assert(Number.isFinite(pageEvents[0].stats.global_selection_ms),`${artifact.name}: missing heap timing`);
 assert.deepEqual(summary.target_page_width_bytes,[131072,163840]);
 assert.equal(pageEvents[0].offset,summary.pages[0].offset);
 assert.equal(pageEvents[0].width,summary.pages[0].width);
 assert(pageEvents[0].width>=131072&&pageEvents[0].width<=163840);
 assert(!pageOffsets.has(pageEvents[0].offset),'duplicate page offset');
 pageOffsets.add(pageEvents[0].offset);
 assert.equal(snapshotIds.size,1,`${artifact.name}: page used multiple inventory snapshots`);
 if(seeded===null)seeded=summary.seeded_sources;else assert.deepEqual(summary.seeded_sources,seeded);
 if(mode===null)mode=summary.frozen_control_mode;else assert.equal(summary.frozen_control_mode,mode);
 if(selector===null)selector=summary.global_selector??'sort';else assert.equal(summary.global_selector??'sort',selector);
 pages.push({summary,page:pageEvents[0],nodes:rows,artifact:artifact.name});
 nodes+=rows;
}
assert.equal(versions.nix.size,1,'Nix versions differ across page jobs');
assert.equal(versions.node.size,1,'Node versions differ across page jobs');
pages.sort((a,b)=>a.page.offset-b.page.offset);
for(let i=0;i<pages.length;i++)for(let j=0;j<i;j++){
 const a=pages[i].page,b=pages[j].page;
 assert(a.offset>=b.offset+b.width||b.offset>=a.offset+a.width,'selected page spans overlap');
}
const summary={
 event:'E0156_FACTOR_INVENTORY_SUMMARY',
 pages:pages.flatMap(x=>x.summary.pages),
 distinct_factors:factors.size,
 nodes,
 candidate_algorithm:'flat-scan',
 frozen_control_mode:mode,
 global_selector:selector,
 fused_control_metrics:null,
 target_page_width_bytes:[131072,163840],
 seeded_sources:seeded,
 page_batch_model:'three independent held-out roots, each seeded from the same verified pre-E0156 inventory; within-page deltas remain hierarchical; factors are unioned only after exact publication'
};
summary.page_artifacts=pages.map(x=>({offset:x.page.offset,name:x.artifact}));
writeFileSync(outputPath,JSON.stringify(summary,null,2)+'\n');
console.log(JSON.stringify({event:'E0156_MERGE',artifacts:artifacts.map(a=>a.name),nodes,pages:summary.pages,distinct_factors:summary.distinct_factors,nix_version:[...versions.nix][0],node_version:[...versions.node][0],output:outputPath}));
