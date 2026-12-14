export type Product = {id:string; category:string; line:string; model:string; specs:string; price:number|null; status:string; source:string; date:string};
export type Brand = {slug:string; name:string; country:string; total:number; products:Product[]};
