import assert from 'node:assert/strict';
import {paginatePosts} from '../lib/blog-pagination.mjs';
for(const size of [0,1,12,13,24,25,100]){
 const posts=Array.from({length:size},(_,i)=>({slug:String(i),date:new Date(2026,0,i+1).toISOString()}));
 const before=JSON.stringify(posts);
 const pages=Array.from({length:Math.max(1,Math.ceil(size/12))},(_,i)=>paginatePosts(posts,i+1));
 const combined=pages.flatMap(p=>p.visiblePosts);
 assert.equal(combined.length,size);assert.equal(new Set(combined.map(p=>p.slug)).size,size);
 assert.ok(pages.every(p=>p.visiblePosts.length<=12));assert.equal(JSON.stringify(posts),before);
 assert.equal(paginatePosts(posts,pages.length+1),null);
}
for(const page of ['abc','-1','0','1.5','Infinity'])assert.equal(paginatePosts([],page),null);
console.log('Pagination passed: empty, boundaries, 100 articles, no duplicates, invalid pages, source preservation.');
