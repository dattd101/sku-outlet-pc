'use client';
import Link from 'next/link';
import {usePathname,useRouter} from 'next/navigation';
import {Cpu,ChevronRight} from 'lucide-react';
import type {Brand} from '@/lib/types';
export default function Sidebar({brands}:{brands:Omit<Brand,'products'>[]}){
 const pathname=usePathname(),router=useRouter();
 const groups=[...new Set(brands.map(b=>b.country))];
 return <><aside className="sidebar"><h2>THƯƠNG HIỆU</h2><nav>{groups.map(country=><section key={country}><h3 className="country">{country}</h3>{brands.filter(b=>b.country===country).map(b=>{const active=pathname==='/pc/'+b.slug;return <Link key={b.slug} href={'/pc/'+b.slug} prefetch={false} aria-current={active?'page':undefined} className={'brand '+(active?'active':'')}><Cpu size={17}/><span>{b.name}</span><small>{b.total}</small>{active&&<ChevronRight size={15}/>}</Link>})}</section>)}</nav></aside><div className="mobile"><label htmlFor="brand">Thương hiệu</label><select id="brand" value={brands.find(b=>pathname==='/pc/'+b.slug)?.slug||''} onChange={e=>router.push('/pc/'+e.target.value)}><option value="" disabled>Chọn thương hiệu</option>{groups.map(g=><optgroup key={g} label={g}>{brands.filter(b=>b.country===g).map(b=><option key={b.slug} value={b.slug}>{b.name} ({b.total})</option>)}</optgroup>)}</select></div></>;
}
