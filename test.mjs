import assert from 'node:assert/strict';
import * as api from './src/index.mjs';
const req=new Request('https://demo.example/icon.png'),allowed=new Set([req.url]);
const cache={match:async()=>new Response('old')};
const fail=async()=>{throw Error('offline')};
assert.equal(await (await api.loadAsset(req,allowed,cache,fail)).text(),'old');
await assert.rejects(api.loadAsset(req,new Set(),cache,fail));
