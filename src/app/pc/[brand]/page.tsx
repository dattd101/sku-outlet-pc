import {notFound} from 'next/navigation';
import type {Metadata} from 'next';
import {getBrandBySlug} from '@/lib/database';
import PcList from '@/components/PcList';
type Props={params:Promise<{brand:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{const b=await getBrandBySlug((await params).brand);return {title:b?`${b.name} | SKU OUTLET PC`:'Không tìm thấy thương hiệu'}}
export default async function Page({params}:Props){const b=await getBrandBySlug((await params).brand);if(!b)notFound();return <><p className="crumb">{b.country} / {b.name}</p><h1>Linh kiện {b.name}</h1><p className="muted intro">Khám phá {b.total} model, thông số kỹ thuật và giá tham khảo.</p><PcList key={b.slug} products={b.products}/><p className="note">* Giá và tình trạng theo nguồn trong Excel, chưa được xác minh độc lập.</p></>}

export async function generateStaticParams(){
 const {getBrands}=await import('@/lib/database');
 return (await getBrands()).map(b=>({brand:b.slug}));
}
