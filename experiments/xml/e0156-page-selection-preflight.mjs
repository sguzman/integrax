import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync} from 'node:fs';
import {performance} from 'node:perf_hooks';

const [corpusPath,manifestPath,outputPath]=process.argv.slice(2);
if(!corpusPath||!manifestPath||!outputPath)throw new Error('usage: node e0156-page-selection-preflight.mjs CORPUS MANIFEST OUTPUT');
const sha256=b=>createHash('sha256').update(b).digest('hex');
const started=performance.now();
const corpus=readFileSync(corpusPath);
const manifestBytes=readFileSync(manifestPath);
const scriptBytes=readFileSync(new URL(import.meta.url));
const manifest=JSON.parse(manifestBytes);
const corpusHash=sha256(corpus),manifestHash=sha256(manifestBytes),scriptHash=sha256(scriptBytes);
if(corpus.length!==1_000_000_000)throw new Error(`wrong corpus length ${corpus.length}`);
if(corpusHash!=='159b85351e5f76e60cbe32e04c677847a9ecba3adc79addab6f4c6c7aa3744bc')throw new Error('corpus SHA-256 mismatch');
if(manifest.corpus_sha256!==corpusHash)throw new Error('manifest corpus SHA-256 mismatch');
const oldOffsets=new Set(manifest.batches.flatMap(batch=>batch.shards.map(shard=>shard.offset)));
const min=131_072,max=163_840,starts=[200_000_000,600_000_000,850_000_000,900_000_000];
const selections=[];
for(const requestedStart of starts){
  let at=corpus.indexOf('<page>',requestedStart),scannedPages=0,selected=null;
  while(at>=0){
    scannedPages++;
    const close=corpus.indexOf('</page>',at);
    if(close<0)break;
    const end=close+7,width=end-at;
    if(width>=min&&width<=max&&!oldOffsets.has(at)){
      selected={offset:at,width};
      break;
    }
    at=corpus.indexOf('<page>',end);
  }
  selections.push({requested_start:requestedStart,scanned_pages:scannedPages,selected});
}
const result={
  experiment:'E0156 page-start selection preflight',
  status:'verified local page-selection preflight',
  factorer_source_revision:process.env.IX_FACTORER_REV??'unknown',
  preflight_script_sha256:scriptHash,
  corpus_bytes:corpus.length,
  corpus_sha256:corpusHash,
  inventory_manifest_sha256:manifestHash,
  indexed_page_offsets:oldOffsets.size,
  requested_width_bytes:[min,max],
  selections,
  node_version:process.version,
  platform:process.platform,
  arch:process.arch,
  elapsed_ms:performance.now()-started,
  command:`IX_FACTORER_REV=${process.env.IX_FACTORER_REV??'<commit>'} nix develop --no-update-lock-file --command node experiments/xml/e0156-page-selection-preflight.mjs ${corpusPath} ${manifestPath} ${outputPath}`,
  verification:'Replayed the E0156 byte-exact <page> boundary and target-width search over the SHA-256-pinned local corpus, excluding indexed page offsets from inventory/manifest.json.',
  limitations:'This checks page selection only; it does not run E0156 factoring or independently retrieve the failed hosted page-900 log.'
};
writeFileSync(outputPath,JSON.stringify(result,null,2)+'\n');
process.stdout.write(JSON.stringify({selections,corpus_sha256:corpusHash,inventory_manifest_sha256:manifestHash,elapsed_ms:result.elapsed_ms})+'\n');
