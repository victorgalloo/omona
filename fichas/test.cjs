// Desde fichas: node -r tsx/cjs test.cjs. No sale a la red.
const assert = require('node:assert/strict');
const {NextRequest}=require('next/server');
const {middleware,config}=require('../apps/dashboard/src/middleware.ts');
const {getMiddlewareMatchers}=require('next/dist/build/analysis/get-page-static-info');
const re=new RegExp(getMiddlewareMatchers(config.matcher,{})[0].regexp);
assert(re.test('/datos/empresa/CPE1212146D6') && re.test('/datos/empresa/R%26A040127DA4') && !re.test('/datos/listas'));
const path='/datos/empresa/CPE1212146D6';
const test=(headers={},method='GET',p=path)=>middleware(new NextRequest('https://omona.tech'+p,{method,headers}));
(async()=>{
 let calls=0;
 global.fetch=async(url,opts)=>{calls++;assert.equal(url,'https://omona-fichas-mx.victor-3aa.workers.dev'+path);assert.deepEqual(opts.headers,{accept:'text/html'});throw Error('offline')};
 for(const h of [{rsc:'1'},{'next-router-state-tree':'[]'},{'next-router-prefetch':'1'},{purpose:'prefetch'},{'sec-purpose':'prefetch'},{authorization:'test'},{accept:'text/x-component'}])assert.equal((await test(h)).headers.get('x-middleware-next'),'1');
 for(const p of [path+'?_rsc=1',path+'X','/datos/empresa/%2Fhost','/datos/listas'])await test({},'GET',p);
 await test({},'POST');assert.equal(calls,0);
 assert.equal((await test({cookie:'control=1'},'GET',path+'?a=1')).headers.get('x-middleware-next'),'1');assert.equal(calls,1);
 global.fetch=async()=>new Response(null,{status:503});assert.equal((await test()).headers.get('x-middleware-next'),'1');
 process.env.FICHAS_NEXT='1';global.fetch=async()=>{calls++;throw Error()};await test();assert.equal(calls,1);
 console.log('OK exclusiones, URL fija, sin cookies, error de red, 503, desactivación');
})().catch(e=>{console.error(e);process.exitCode=1});
