import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {getCity,cityPath,pinMap,quotePath} from '@/data/cities';
import {findCategory,categoryProducts,categorySlug} from '@/data/category-discovery';
import {categoryGuides} from '@/data/category-guides';
import ProductCard from '@/components/ProductCard';

type Params=Promise<{city:string;category:string}>;
async function resolve(params:Params){
 const {city,category}=await params;
 const c=getCity(city),name=findCategory(category);
 if(!c||!name)notFound();
 return {c,name,slug:categorySlug(name),items:categoryProducts(name)};
}
export async function generateMetadata({params}:{params:Params}):Promise<Metadata>{
 const {c,name,slug}=await resolve(params);
 return {title:name+' in '+c.name+' | Packs & Bulk Enquiries',description:'Explore '+name.toLowerCase()+' for buyers in '+c.name+'. Confirm available packs, quantity, freight and delivery PIN with VG Naturals in Lucknow.',alternates:{canonical:'/categories/'+slug},robots:{index:true,follow:true}};
}
export default async function CategoryCityPage({params}:{params:Params}){
 const {c,name,slug,items}=await resolve(params);
 const guide=categoryGuides[slug];
 return <section className="section container"><nav aria-label="Breadcrumb" className="text-sm mb-6"><Link href="/">Home</Link> / <Link href={cityPath(c)}>{c.name}</Link> / <span>{name}</span></nav><p className="eyebrow">{c.state} · India-wide buyer enquiries</p><h1>{name} in {c.name}</h1><p className="mt-4 max-w-3xl leading-7">Explore VG Naturals {name.toLowerCase()} for retail and business enquiries in {c.name}. Our team operates from Lucknow, not a branch in this city. Confirm actual stock, quantity, packaging, freight and destination PIN before ordering.</p><div className="flex flex-wrap gap-3 mt-6"><Link href={quotePath(c)} className="btn">Request Bulk Quote for {c.name}</Link><a href={pinMap(c)} target="_blank" rel="noopener noreferrer" className="btn btn-outline">Reference PIN {c.pin} · Google Maps ↗</a></div><h2 className="mt-10 mb-5">Explore {name}</h2><div className="grid-products">{items.map(p=><ProductCard key={p.slug} product={p} discovery/>)}</div><section className="card p-6 mt-10"><h2>Buying &amp; delivery guidance</h2><p className="mt-3 leading-7">{guide?.intro||'Share your product requirements, intended use, quantity and destination PIN.'}</p><p className="mt-3">Listed pack prices are national catalogue prices; packaging and courier charges are additional. Confirm your actual delivery PIN and requested date. Fresh products require harvest and transit confirmation; coming-soon products are enquiries only.</p>{guide&&<Link href={guide.guide} className="underline inline-block mt-4">Read the category buying guide</Link>}<div className="flex flex-wrap gap-4 mt-5"><Link href={'/categories/'+slug} className="btn btn-outline">National {name} catalogue</Link><Link href={cityPath(c)} className="btn btn-outline">All products in {c.name}</Link></div></section></section>;
}
