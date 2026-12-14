const ExcelJS = require('exceljs');
const fs = require('node:fs/promises');
const path = require('node:path');
const {createHash} = require('node:crypto');
const root = path.join(__dirname,'../database');
const hash = s => createHash('sha256').update(s).digest('hex').slice(0,16);
async function main(){
 const brands=[];
 for(const dir of await fs.readdir(root,{withFileTypes:true})){
  if(!dir.isDirectory())continue;
  for(const file of await fs.readdir(path.join(root,dir.name))){
   if(!file.endsWith('.xlsx')||file.startsWith('~$'))continue;
   const wb=new ExcelJS.Workbook();
   try {await wb.xlsx.readFile(path.join(root,dir.name,file));} catch(e){throw new Error(`Cannot read ${dir.name}/${file}`,{cause:e});}
   const slug=hash(dir.name+'/'+file), products=[]; let name=file.slice(0,-5);
   for(const sheet of wb.worksheets)sheet.eachRow((row,i)=>{
    if(i===1)return; const t=n=>row.getCell(n).text.trim(); if(!t(3)&&!t(5))return;
    if(t(2))name=t(2); const raw=row.getCell(7).value;
    products.push({id:hash(slug+'/'+sheet.name+'/'+i),category:t(3)||sheet.name,line:t(4),model:t(5),specs:t(6),price:typeof raw==='number'&&Number.isFinite(raw)?raw:null,status:t(8),source:'',date:t(10)});
   });
   brands.push({slug,name,country:dir.name,total:products.filter(x=>x.model).length,products});
  }
 }
 if(!brands.length)throw new Error('Database is empty');
 brands.sort((a,b)=>a.country.localeCompare(b.country,'vi')||a.name.localeCompare(b.name,'vi'));
 const out=path.join(__dirname,'../src/generated'); await fs.mkdir(out,{recursive:true}); await fs.writeFile(path.join(out,'brands.json'),JSON.stringify(brands));
 console.log(`[database] ${brands.length} brands, ${brands.reduce((n,b)=>n+b.total,0)} models`);
}
main().catch(e=>{console.error(e);process.exitCode=1});
