export function selectTopK(items,limit,maximum,excluded,compare){
  if(!Number.isInteger(limit)||limit<0)throw new RangeError('limit must be a non-negative integer');
  if(limit===0)return [];
  const heap=[];
  const better=(a,b)=>compare(a,b)<0;
  const worse=(a,b)=>better(b,a);
  function down(i){
    for(;;){
      let w=i;const left=2*i+1,right=left+1;
      if(left<heap.length&&worse(heap[left],heap[w]))w=left;
      if(right<heap.length&&worse(heap[right],heap[w]))w=right;
      if(w===i)return;
      [heap[i],heap[w]]=[heap[w],heap[i]];i=w;
    }
  }
  for(const item of items){
    if(item.p>maximum||excluded.has(item.p))continue;
    if(heap.length<limit){
      heap.push(item);let i=heap.length-1;
      while(i){const parent=(i-1)>>1;if(!worse(heap[i],heap[parent]))break;
        [heap[i],heap[parent]]=[heap[parent],heap[i]];i=parent;}
    }else if(better(item,heap[0])){heap[0]=item;down(0);}
  }
  return heap.sort(compare);
}
