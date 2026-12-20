// node tools/decrypt.mjs data.enc.json out.json KEY  — writes the plaintext data (never commit it)
import {readFileSync,writeFileSync} from 'fs';
import {webcrypto as c} from 'crypto';
const [,,inp,out,pass]=process.argv;
const env=JSON.parse(readFileSync(inp,'utf8'));const b=s=>Buffer.from(s,'base64');
const base=await c.subtle.importKey('raw',new TextEncoder().encode(pass),'PBKDF2',false,['deriveKey']);
const key=await c.subtle.deriveKey({name:'PBKDF2',salt:b(env.salt),iterations:env.iter,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['decrypt']);
writeFileSync(out,new TextDecoder().decode(await c.subtle.decrypt({name:'AES-GCM',iv:b(env.iv)},key,b(env.ct))));
