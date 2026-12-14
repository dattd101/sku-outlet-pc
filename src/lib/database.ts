import 'server-only';
import ExcelJS from 'exceljs';
import {readdir} from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {cache} from 'react';
import type {Brand,Product} from './types';
const root=path.join(process.cwd(),'database');
const hash=(s:string)=>createHash('sha256').update(s).digest('hex').slice(0,16);
export const getBrands=cache(async ():Promise<Brand[]>=>{
 const brands:Brand[]=[];
 for(const dir of await readdir(root,{withFileTypes:true})){
  if(!dir.isDirectory())continue;
  for(const file of await readdir(path.join(root,dir.name))){
   if(!file.endsWith('.xlsx')||file.startsWith('~$'))continue;
   const wb=new ExcelJS.Workbook();
   try { await wb.xlsx.readFile(path.join(root,dir.name,file)); } catch (error) {
    console.error(`[database] Cannot read ${dir.name}/${file}`, error);
    continue;
   }
   const slug=hash(dir.name+'/'+file); const products:Product[]=[]; let name=file.slice(0,-5);
   for(const sheet of wb.worksheets){
    sheet.eachRow((row,i)=>{if(i===1)return; const t=(n:number)=>row.getCell(n).text.trim(); if(!t(3)&&!t(5))return;
     if(t(2))name=t(2); const raw=row.getCell(7).value; const price=typeof raw==='number'&&Number.isFinite(raw)?raw:null;
     products.push({id:hash(slug+'/'+sheet.name+'/'+i),category:t(3)||sheet.name,line:t(4),model:t(5),specs:t(6),price,status:t(8),source:t(9),date:t(10)});
    });
   }
   brands.push({slug,name,country:dir.name,total:products.filter(x=>x.model).length,products});
  }
 }
 return brands.sort((a,b)=>a.country.localeCompare(b.country,'vi')||a.name.localeCompare(b.name,'vi'));
});
export async function getBrandBySlug(slug:string){return (await getBrands()).find(b=>b.slug===slug)}
