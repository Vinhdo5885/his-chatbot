'use strict';
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const ROOT=path.resolve(__dirname,'..');let pass=0,fail=0;
const t=(n,ok)=>{if(ok){pass++;console.log('PASS',n)}else{fail++;console.log('FAIL',n)}};
const states=['idle','thinking','done','error'];
const hashes={};
for(const dir of ['extension','edge','coccoc']){
  const html=fs.readFileSync(path.join(ROOT,dir,'sidepanel.html'),'utf8');
  const man=JSON.parse(fs.readFileSync(path.join(ROOT,dir,'manifest.json'),'utf8'));
  t(dir+' manifest 1.9.65-test',man.version==='1.9.65'&&man.version_name==='1.9.65-test');
  t(dir+' ten His 4.0 Chatbot',man.name==='His 4.0 Chatbot');
  for(const s of states){
    t(dir+' img '+s,html.includes(`mascot-photo-${s}" src="mascot-${s}.webp"`));
    const buf=fs.readFileSync(path.join(ROOT,dir,`mascot-${s}.webp`));
    t(dir+' '+s+' WebP tinh khong ANIM/ANMF',buf.subarray(0,4).toString()==='RIFF'&&!buf.includes('ANIM')&&!buf.includes('ANMF'));
    const h=crypto.createHash('sha256').update(buf).digest('hex');
    if(!hashes[s])hashes[s]=h; t(dir+' '+s+' khop 3 ban',hashes[s]===h);
  }
  t(dir+' typing dung thinking',html.includes('[data-state="typing"] .mascot-photo-thinking'));
  t(dir+' khong animation mascot',!html.includes('@keyframes mascot-')&&!html.includes('animation:mascot-')&&!html.includes('.gif'));
  t(dir+' khong SVG mascot cu',!html.includes('mascot-head')&&!html.includes('mascot-keyboard'));
}
console.log(pass+' PASS, '+fail+' FAIL');process.exit(fail?1:0);
