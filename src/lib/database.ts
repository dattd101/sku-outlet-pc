import 'server-only';
import data from '../generated/brands.json';
import type {Brand} from './types';
const brands: Brand[] = data;
export async function getBrands(): Promise<Brand[]> { return brands; }
export async function getBrandBySlug(slug:string) { return brands.find(b=>b.slug===slug); }
