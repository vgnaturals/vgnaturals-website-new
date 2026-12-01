import Link from 'next/link';
import { buyerGuides } from '@/data/buyer-guides';

type Props = { product?: string; category?: string; botanical?: string; article?: string; exclude?: string; featured?: boolean };
export default function RelatedJournal({product,category,botanical,article,exclude,featured}:Props) {
 const posts=Object.entries(buyerGuides).filter(([slug,post])=>slug!==exclude && (
   (featured && !!post.videoId) ||
   (product && post.productTags?.includes(product)) ||
   (category && post.categoryTags?.includes(category)) ||
   (botanical && post.botanicalTags?.includes(botanical)) ||
   (article && post.links.some(link=>link.href==='/blog/'+article))
 )).sort((a,b)=>(b[1].updated||'').localeCompare(a[1].updated||'')).slice(0,3);
 if(!posts.length)return null;
 return <section className="mt-10 mb-8" aria-label={featured?'Featured Botanical Journal videos':'Related Botanical Journal articles and videos'}>
   <p className="eyebrow">VG Naturals Botanical Journal</p>
   <h2 className="mt-2">{featured?'Latest video and article':'Learn more: related articles & videos'}</h2>
   <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 mt-5">{posts.map(([slug,post])=><article className="card overflow-hidden" key={slug}>
      <Link href={'/blog/'+slug} className="block">
        <img src={post.thumbnail||'/catalogue-assets/botanical-farm-field-landscape.jpg'} alt={post.thumbnailAlt||'VG Naturals botanical farm'} width={post.thumbnailWidth||960} height={post.thumbnailHeight||540} loading="lazy" decoding="async" className={post.thumbnail?.startsWith("/journal/")?"w-full aspect-[4/5] object-contain bg-[#f1f4ed]":"w-full aspect-video object-cover"}/>
      </Link>
      <div className="p-5"><p className="eyebrow">{post.videoId?'Video + article':'Article'}</p><h3 className="text-xl mt-2"><Link href={'/blog/'+slug}>{post.title}</Link></h3>
      <p className="mt-3 text-sm leading-6">{post.summary}</p><Link className="inline-block mt-4 text-link" href={'/blog/'+slug}>Watch &amp; read the guide →</Link></div>
   </article>)}</div>
 </section>;
}
