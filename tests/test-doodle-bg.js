// Nen chat doodle HIS: asset + CSS panel 3 ban trinh duyet.
// Chay: node tests/test-doodle-bg.js  (tu thu muc goc addon)
const assert=require('assert');const fs=require('fs');const path=require('path');
const ROOT=path.join(__dirname,'..');
const EXPECTED='1.9.56';const ADMIN=true;
const variants=['extension','edge','coccoc'];
const panels=variants.map(d=>fs.readFileSync(path.join(ROOT,d,'sidepanel.html'),'utf8'));
assert(panels[0]===panels[1]&&panels[1]===panels[2],'sidepanel 3 ban khop nhau');
for(const name of ['his-doodle-pattern-light.svg','his-doodle-pattern-dark.svg']){
  const svgs=variants.map(d=>fs.readFileSync(path.join(ROOT,d,name),'utf8'));
  assert(svgs[0]===svgs[1]&&svgs[1]===svgs[2],name+' 3 ban khop nhau');
  const svg=svgs[0];
  assert(svg.startsWith('<svg')&&svg.includes('viewBox="0 0 480 480"'),name+' tile 480');
  // Goc xoay lop ngoai: du -25..25, co ca hai cuc, khong vuot.
  const rots=[...svg.matchAll(/translate\([-\d.]+ [-\d.]+\) rotate\(([-\d.]+)\)/g)].map(m=>+m[1]);
  assert(rots.length>=40,name+' du bieu tuong: '+rots.length);
  assert(Math.min(...rots)<=-20&&Math.max(...rots)>=20,name+' xoay hai cuc: '+Math.min(...rots)+'..'+Math.max(...rots));
  assert(rots.every(r=>r>=-25&&r<=25),name+' xoay trong -25..25');
  assert(new Set(rots.map(Math.round)).size>=15,name+' nhieu goc xoay khac nhau');
  // Kich thuoc to nho ro ret.
  const scales=[...svg.matchAll(/scale\(([-\d.]+)\)/g)].map(m=>+m[1]);
  assert(Math.max(...scales)/Math.min(...scales)>1.8,name+' scale to nho: '+Math.min(...scales)+'..'+Math.max(...scales));
  // Vi tri lech tu nhien: khong nam deu tren luoi 96px.
  const pts=[...svg.matchAll(/translate\(([-\d.]+) ([-\d.]+)\)/g)].map(m=>[+m[1],+m[2]]);
  const offGrid=pts.filter(([x,y])=>Math.abs(((x%96)+96)%96-48)>12||Math.abs(((y%96)+96)%96-48)>12);
  assert(offGrid.length>=pts.length*0.5,name+' vi tri lech khoi luoi deu');
  // Mo nhe: opacity thap.
  const op=+svg.match(/opacity="([\d.]+)"/)[1];
  assert(op>0&&op<=0.45,name+' opacity mo nhe '+op);
}
const light=fs.readFileSync(path.join(ROOT,'extension','his-doodle-pattern-light.svg'),'utf8');
const dark=fs.readFileSync(path.join(ROOT,'extension','his-doodle-pattern-dark.svg'),'utf8');
assert(light!==dark,'light khac dark');
for(const d of variants){
  const html=fs.readFileSync(path.join(ROOT,d,'sidepanel.html'),'utf8');
  const man=JSON.parse(fs.readFileSync(path.join(ROOT,d,'manifest.json'),'utf8'));
  assert.strictEqual(man.version,EXPECTED,d+' manifest version');
  assert.strictEqual(man.version_name,EXPECTED+'-test',d+' manifest version_name');
  // Nen chi o vung cuon chat, sang kem + light, lap tile.
  assert(/#chat-log\{[^}]*background-color:#f8f3ea;[^}]*background-image:url\("his-doodle-pattern-light\.svg"\);[^}]*background-repeat:repeat;background-size:340px 340px;/.test(html),d+' chat-log doodle light');
  // Toi theo prefers-color-scheme (+ Admin o His 4.0).
  assert(/@media \(prefers-color-scheme:dark\)\{\s*#chat-log\{background-color:#141a22;background-image:url\("his-doodle-pattern-dark\.svg"\)\}/.test(html),d+' chat-log doodle dark');
  if(ADMIN) assert(html.includes('body.admin-mode #chat-log{background-color:#141a22;background-image:url("his-doodle-pattern-dark.svg")}'),d+' Admin doodle dark');
  // Bong bong van dac, chip/nut dac, khong doodle tren bong bong/header.
  assert(/\.chat-msg\{[^}]*background:var\(--card\)/.test(html),d+' bong bong dac');
  assert(html.includes('.chat-msg.user{background:var(--blue)'),d+' bong bong user dac');
  assert(/\.chat-msg \.read-error-hint\{[^}]*background:#fff/.test(html),d+' chip dac');
  assert(!/\.chat-msg\{[^}]*doodle/.test(html)&&!/header\{[^}]*doodle/.test(html),d+' khong doodle tren bong bong/header');
  // Mascot + Highlight khong doi boi nen.
  assert(html.includes('id="his-mascot"'),d+' mascot con nguyen');
  const hl=fs.readFileSync(path.join(ROOT,d,'highlight.js'),'utf8');
  assert(!hl.includes('doodle'),d+' Highlight khong chua doodle');
}
const vj=JSON.parse(fs.readFileSync(path.join(ROOT,'version.json'),'utf8'));
assert.strictEqual(vj.version,EXPECTED,'version.json khop manifest');
console.log('doodle-bg '+EXPECTED+'-test PASS (3 ban, xoay -25..25, scale/vi tri lech, sang/toi, bong bong dac)');
