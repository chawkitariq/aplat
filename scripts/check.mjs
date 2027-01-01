#!/usr/bin/env node
// Checks the contrasts of aplat.css in both themes, and that no page adds a colour outside its SVGs. 0: all good.
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const R=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),css=fs.readFileSync(path.join(R,'aplat.css'),'utf8');
const vars=s=>Object.fromEntries([...s.matchAll(/--([\w-]+):(#[0-9a-f]{6})(?![0-9a-f])/g)].map(m=>[m[1],m[2]]));
const light=vars(css.slice(css.indexOf(':root{'),css.indexOf('@media')));
const dark={...light,...vars(css.match(/:root\[data-theme=dark\]\{[^}]*\}/)[0])};
const L=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const ratio=(a,b)=>{const [x,y]=[L(a),L(b)].sort((p,q)=>q-p);return (x+.05)/(y+.05)};
const P=[['ink','bg',4.5],['ink','bg-2',4.5],['ink','field',4.5],['on-block','block',4.5],['yellow','block',4.5],['on-action','action',4.5],['bg','ink',4.5],['on-action','violet',4.5],['error','field',4.5],['error','bg',4.5],['error','bg-2',4.5],['marker','bg',3],['marker','bg-2',3],['line','bg',3],['line','bg-2',3],...['yellow','yellow-soft','sky','peach','lilac'].map(c=>['on-pastel',c,4.5])];
let bad=0;
for(const [n,t] of [['light',light],['dark',dark]])for(const [a,b,min] of P){const r=ratio(t[a],t[b]),ok=r>=min;if(!ok)bad++;console.log(`${ok?'ok   ':'FAIL '} ${n} ${a} on ${b}: ${r.toFixed(2)} (min ${min})`)}
for(const f of ['index.html',...fs.readdirSync(path.join(R,'examples')).filter(f=>f.endsWith('.html')).map(f=>'examples/'+f)]){
  const s=fs.readFileSync(path.join(R,f),'utf8'),st=(s.match(/<style>[\s\S]*?<\/style>/g)||[]).join('')+(s.match(/style="[^"]*"/g)||[]).join('');
  const c=st.match(/#[0-9a-f]{3,8}\b/gi);if(c){bad++;console.log(`FAIL  ${f}: colour outside the variables ${[...new Set(c)].join(', ')}`)}
}
process.exit(bad?1:0);
