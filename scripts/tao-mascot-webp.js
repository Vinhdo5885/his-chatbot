// Khôi phục 4 ảnh WebP tĩnh mascot từ assets/mascot-base64.json (Node stdlib).
// Chạy một lần sau khi clone: node scripts/tao-mascot-webp.js
// Lý do: đường đẩy GitHub connector chỉ nhận file text UTF-8, không binary.
const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..');
const data=JSON.parse(fs.readFileSync(path.join(root,'assets','mascot-base64.json'),'utf8'));
const targets=process.argv[2]?[process.argv[2]]:['extension','edge','coccoc'];
for(const dir of targets){
  const out=path.isAbsolute(dir)?dir:path.join(root,dir); fs.mkdirSync(out,{recursive:true});
  for(const [name,b64] of Object.entries(data.files)){
    if(!/^mascot-(idle|thinking|done|error)\.webp$/.test(name)) throw new Error('Tên file lạ: '+name);
    const buf=Buffer.from(b64,'base64');
    if(buf.subarray(0,4).toString()!=='RIFF'||buf.subarray(8,12).toString()!=='WEBP') throw new Error(name+' không phải WebP');
    if(buf.includes('ANIM')||buf.includes('ANMF')) throw new Error(name+' là WebP động, không khôi phục');
    fs.writeFileSync(path.join(out,name),buf); console.log(dir+'/'+name,buf.length,'byte');
  }
}
console.log('Đã tạo đủ 4 WebP tĩnh mascot cho Chrome/Edge/Cốc Cốc.');
