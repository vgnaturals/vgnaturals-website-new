"use client";
import Link from 'next/link';
import {useId,useState} from 'react';
import {useRouter} from 'next/navigation';
import type {Product} from '@/data/products';
import {useCart} from './CartProvider';
export default function ProductCard({product:p,discovery=false}:{product:Product;discovery?:boolean}){
 const uniqueId=useId();const router=useRouter();const packId=discovery?'discovery-pack-'+uniqueId:'pack-'+p.slug;
 const [index,setIndex]=useState(0);const [added,setAdded]=useState(false);const {add}=useCart();const variant=p.variants[index];
 const purchasable=p.status==='ready'&&!!variant;
 return <article className="card shop-card">
  <Link href={'/products/'+p.slug} className="shop-card-image">{p.image?<img src={p.image} alt={p.name+' — VG Naturals'} loading="lazy" className="product-photo"/>:<div className="product-photo flex flex-col items-center justify-center gap-2 text-center bg-[#f4f6ef] p-4"><span className="text-xs uppercase tracking-widest text-green-900">VG Naturals</span><span className="font-semibold text-green-900">{p.name}</span>{p.slug.startsWith("vetiver-") && <span className="text-xs text-gray-600">Product photography pending</span>}</div>}<span className="product-badge">{p.status==='fresh'?'Check availability':p.status==='coming-soon'?'Coming Soon':p.category}</span></Link>
  <div className="p-4 shop-card-body"><h3><Link href={'/products/'+p.slug}>{p.name}</Link></h3><p className="italic text-sm text-gray-600 mt-2">{p.botanicalName}</p>
   {p.variants.length>0?<><label htmlFor={packId} className="sr-only">{p.name} pack size</label><select id={packId} value={index} onChange={e=>{setIndex(Number(e.target.value));setAdded(false)}} className="field mt-4">{p.variants.map((v,i)=><option key={v.label} value={i}>{v.label} — ₹{v.price}</option>)}</select><p className="product-price">₹{variant?.price}</p></>:<p className="product-price">Price on enquiry</p>}
   {p.variants.length > 0 && <p className="text-xs text-gray-600 mb-3">Packaging and courier charges are not included.</p>}
   {purchasable?<button type="button" className="btn w-full" onClick={()=>{add({slug:p.slug,name:p.name,variant:variant.label,price:variant.price,image:p.image});setAdded(true)}}>{added?'Added · Add Another':'Add to Cart'}</button>:<Link className="btn w-full" href={'/products/'+p.slug}>{p.status==='fresh'?'Check Availability':'Enquire Now'}</Link>}
   {discovery&&purchasable&&<button type="button" className="btn btn-outline w-full mt-2" onClick={()=>{add({slug:p.slug,name:p.name,variant:variant.label,price:variant.price,image:p.image});router.push('/checkout')}}>Buy Now</button>}
   {discovery&&p.b2bAvailable&&<Link href={'/bulk-supply?'+new URLSearchParams({product:p.name}).toString()} prefetch={false} className="text-sm underline mt-2 block">Request Bulk Quote</Link>}
   <p role="status" className="text-xs text-green-900 mt-2">{added?'Added to your cart.':''}</p><Link className="product-details-link" href={'/products/'+p.slug}>View product details →</Link>
  </div>
 </article>;
}
