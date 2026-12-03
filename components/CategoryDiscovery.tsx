'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useId,useRef,type ReactNode} from 'react';
import {ChevronLeft,ChevronRight,MapPin,ArrowUpRight} from 'lucide-react';
import {cities,pinMap} from '@/data/cities';
import {categorySlug,categoryCityPath,categoryProducts,showCategoryDiscovery,orderedCategories} from '@/data/category-discovery';
import ProductCard from './ProductCard';
import styles from './CategoryDiscovery.module.css';

function SlidingRow({label,kind,children}:{label:string;kind:'product'|'city';children:ReactNode}){
 const track=useRef<HTMLDivElement>(null);
 const id=useId();
 function move(direction:number){
  const el=track.current;if(!el)return;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollBy({left:direction*Math.max(180,el.clientWidth*.85),behavior:reduced?'auto':'smooth'});
 }
 return <div className={styles.slider}><div className={styles.controls}><button type="button" aria-label={'Previous '+label} aria-controls={id} onClick={()=>move(-1)}><ChevronLeft size={20} aria-hidden="true"/></button><button type="button" aria-label={'Next '+label} aria-controls={id} onClick={()=>move(1)}><ChevronRight size={20} aria-hidden="true"/></button></div><div id={id} ref={track} role="region" aria-label={label} tabIndex={0} className={styles.track+' '+(kind==='product'?styles.products:styles.cities)}>{children}</div></div>;
}

export default function CategoryDiscovery(){
 const pathname=usePathname()||'/';
 if(!showCategoryDiscovery(pathname))return null;
 return <section className={'section '+styles.section} aria-labelledby="category-discovery-title"><div className="container"><div className="section-heading"><p className="eyebrow">VG Naturals · Browse by category</p><h2 id="category-discovery-title">Explore Products &amp; Sourcing Locations</h2><p>Browse listed packs or discuss bulk requirements with our Lucknow team. Choose a category and a delivery destination to explore your options.</p></div>{orderedCategories(pathname).map(category=>{
  const slug=categorySlug(category);const items=categoryProducts(category);
  return <section className={styles.group} key={slug} aria-labelledby={'discovery-'+slug}><div className={styles.heading}><h3 id={'discovery-'+slug}>{category}</h3><Link href={'/categories/'+slug} prefetch={false} className={styles.view}>View all {category} →</Link></div><SlidingRow label={category+' products'} kind="product">{items.map(p=><div key={p.slug} className={styles.slide}><ProductCard product={p} discovery/></div>)}</SlidingRow><div className={styles.locationHeading}><h4>{category} across India</h4><p>Choose a city; PIN links open the reference locality in Google Maps.</p></div><SlidingRow label={category+' locations'} kind="city">{cities.map(c=><article className={styles.city} key={c.slug}><Link href={categoryCityPath(c,category)} prefetch={false} className={styles.cityLink}><span className={styles.state}>{c.state}</span><strong>{category} in {c.name}</strong><span>Explore sourcing →</span></Link><a href={pinMap(c)} target="_blank" rel="noopener noreferrer" className={styles.pin} aria-label={'Open '+c.place+', '+c.name+' PIN '+c.pin+' in Google Maps'}><MapPin size={16} aria-hidden="true"/><span>{c.place}<br/>PIN {c.pin}</span><ArrowUpRight size={14} aria-hidden="true"/></a></article>)}</SlidingRow></section>;
 })}<p className="text-xs mt-4">Reference PINs are not branch addresses or delivery guarantees. Actual stock, freight, fresh harvest and delivery feasibility are confirmed individually.</p></div></section>;
}
