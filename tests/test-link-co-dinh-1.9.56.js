'use strict';
const fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'..');
let pass=0,fail=0;
const t=(name,ok)=>{ if(ok){pass++;console.log('PASS',name);}else{fail++;console.log('FAIL',name);} };
const base='https://github.com/Vinhdo5885/his-chatbot/releases/latest/download/';
for(const [dir,file] of [['extension','His-4.0-Chatbot-Chrome.zip'],['edge','His-4.0-Chatbot-Edge.zip'],['coccoc','His-4.0-Chatbot-CocCoc.zip']]){
  const s=fs.readFileSync(path.join(ROOT,dir,'update-check.js'),'utf8');
  const m=JSON.parse(fs.readFileSync(path.join(ROOT,dir,'manifest.json'),'utf8'));
  t(dir+' chi chap nhan link '+file, s.includes("ZIP_ALLOWLIST = '"+base+file+"'"));
  t(dir+' khong chua link cu/trinh duyet khac', !s.includes('HIS-AI-') && ['His-4.0-Chatbot-Chrome.zip','His-4.0-Chatbot-Edge.zip','His-4.0-Chatbot-CocCoc.zip'].filter(f=>f!==file).every(f=>!s.includes(base+f)));
  t(dir+' manifest 1.9.60-test', m.version==='1.9.60'&&m.version_name==='1.9.60-test');
  t(dir+' ten addon His 4.0 Chatbot', m.name==='His 4.0 Chatbot'&&m.short_name==='His 4.0 Chatbot'&&m.action.default_title==='Mở His 4.0 Chatbot');
}
const wf=fs.readFileSync(path.join(ROOT,'.github/workflows/release.yml'),'utf8');
for(const a of ['His-4.0-Chatbot-$VER.zip','His-4.0-Chatbot-Chrome.zip','His-4.0-Chatbot-$VER-Edge.zip','His-4.0-Chatbot-Edge.zip','His-4.0-Chatbot-$VER-CocCoc.zip','His-4.0-Chatbot-CocCoc.zip'])
  t('workflow asset '+a, wf.includes(a));
const v=JSON.parse(fs.readFileSync(path.join(ROOT,'version.json'),'utf8'));
t('version.json 1.9.60', v.version==='1.9.60');
console.log(pass+' PASS, '+fail+' FAIL');
process.exit(fail?1:0);
