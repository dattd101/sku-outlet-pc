import Link from 'next/link';
import {Cpu} from 'lucide-react';
import Sidebar from '@/components/BrandSidebar';
import {getBrands} from '@/lib/database';
export const dynamic='force-dynamic';
export const runtime='nodejs';
export default async function Layout({children}:{children:React.ReactNode}){const brands=await getBrands();return <><header className="topbar"><Link href="/pc" className="logo"><Cpu size={28}/> SKY OUTLET <span>PC</span></Link><span className="muted">Danh mục linh kiện PC</span></header><div className="shell"><Sidebar brands={brands.map(({products,...brand})=>brand)}/><main className="content">{children}</main></div></>}
