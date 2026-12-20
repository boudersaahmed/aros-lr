// node tools/encrypt.mjs data.json data.enc.json KEY  — encrypts the app data
import {readFileSync,writeFileSync} from 'fs';
import {webcrypto as c} from 'crypto';
const [,,inp,out,pass]=process.argv;
const pt=new TextEncoder().encode(readFileSync(inp,'utf8'));
const salt=c.getRandomValues(new Uint8Array(16)),iv=c.getRandomValues(new Uint8Array(12)),iter=210000;
const base=await c.subtle.importKey('raw',new TextEncoder().encode(pass),'PBKDF2',false,['deriveKey']);
const key=await c.subtle.deriveKey({name:'PBKDF2',salt,iterations:iter,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt']);
const ct=new Uint8Array(await c.subtle.encrypt({name:'AES-GCM',iv},key,pt));
const b=u=>Buffer.from(u).toString('base64');
writeFileSync(out,JSON.stringify({v:1,alg:'AES-GCM-256/PBKDF2-SHA256',iter,salt:b(salt),iv:b(iv),ct:b(ct)}));
