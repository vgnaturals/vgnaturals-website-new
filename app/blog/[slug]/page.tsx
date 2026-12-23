import JournalVideoPlayer from '@/components/JournalVideoPlayer';
import RelatedJournal from '@/components/RelatedJournal';
import type {Metadata} from 'next';
import PageHero from '@/components/PageHero';
import {notFound} from 'next/navigation';
import Link from 'next/link';
import {products} from '@/data/products';
import {buyerGuides} from '@/data/buyer-guides';
function renderArticleBlock(block:string,key:number){
 const lines=block.split(/\r?\n/).map(l=>l.trim()).filter(Boolean);
 if(!lines.length)return null;
 // Lightweight markdown table renderer (zero dependencies, zero dangerouslySetInnerHTML)
 if(lines.length>=2 && lines[0].startsWith('|') && lines[1].startsWith('|') && /^\|[\s:-]+\|/.test(lines[1])){
  const parseRow=(row:string)=>row.replace(/^\|/,'').replace(/\|$/,'').split('|').map(c=>c.trim());
  const head=parseRow(lines[0]);
  const rows=lines.slice(2).map(parseRow);
  return <div key={key} className="overflow-x-auto mt-5"><table className="w-full text-left border-collapse"><thead><tr className="bg-green-50">{head.map((h,i)=><th key={i} scope="col" className="p-3 border-b text-sm font-semibold">{h}</th>)}</tr></thead><tbody>{rows.map((r,ri)=><tr key={ri} className="border-b">{r.map((c,ci)=><td key={ci} className="p-3 text-sm leading-6">{c}</td>)}</tr>)}</tbody></table></div>;
 }
 // Bullet list block
 if(lines.every(l=>/^[-*]\s+/.test(l))){
  return <ul key={key} className="mt-4 list-disc pl-6 space-y-2 leading-7">{lines.map((l,i)=><li key={i}>{l.replace(/^[-*]\s+/,'')}</li>)}</ul>;
 }
 // Numbered list block
 if(lines.every(l=>/^\d+\.\s+/.test(l))){
  return <ol key={key} className="mt-4 list-decimal pl-6 space-y-2 leading-7">{lines.map((l,i)=><li key={i}>{l.replace(/^\d+\.\s+/,'')}</li>)}</ol>;
 }
 // Mixed heading/intro line followed by bullets or numbered items
 if(lines.length>1 && (lines.slice(1).every(l=>/^[-*]\s+/.test(l)) || lines.slice(1).every(l=>/^\d+\.\s+/.test(l)))){
  const isNum=/^\d+\.\s+/.test(lines[1]);
  const items=lines.slice(1).map(l=>isNum?l.replace(/^\d+\.\s+/,''):l.replace(/^[-*]\s+/,''));
  return <div key={key} className="mt-4"><p className="leading-8">{lines[0]}</p>{isNum?<ol className="mt-3 list-decimal pl-6 space-y-2 leading-7">{items.map((it,i)=><li key={i}>{it}</li>)}</ol>:<ul className="mt-3 list-disc pl-6 space-y-2 leading-7">{items.map((it,i)=><li key={i}>{it}</li>)}</ul>}</div>;
 }
 return <p key={key} className="mt-4 leading-8">{block}</p>;
}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
 const {slug}=await params;const post=buyerGuides[slug];if(!post)notFound();
 const title=post.seoTitle||post.title, description=post.seoDescription||post.summary;
 const image={url:post.thumbnail||'/catalogue-assets/botanical-farm-field-landscape.jpg',alt:post.thumbnailAlt||'VG Naturals farm',...(post.thumbnailWidth&&post.thumbnailHeight?{width:post.thumbnailWidth,height:post.thumbnailHeight}:{})};
 return {title,description,alternates:{canonical:`/blog/${slug}`},openGraph:{title,description,type:'article',url:`/blog/${slug}`,images:[image]},twitter:{card:'summary_large_image',title,description,images:[image.url]}};
}
export function generateStaticParams(){return Object.keys(buyerGuides).map(slug=>({slug}));}
export default async function Article({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const post=buyerGuides[slug];if(!post)notFound();
 const url=`https://www.vgnaturals.com/blog/${slug}`;
 const schema={'@context':'https://schema.org','@type':'BlogPosting','@id':url+'#article',headline:post.title,description:post.seoDescription||post.summary,mainEntityOfPage:url,author:{'@type':'Organization','@id':'https://www.vgnaturals.com/#organization',name:'VG Naturals',url:'https://www.vgnaturals.com/about'},publisher:{'@id':'https://www.vgnaturals.com/#organization'},inLanguage:'en-IN',...(post.updated?{dateModified:post.updated}:{}),...(post.published?{datePublished:post.published}:{}),image:['https://www.vgnaturals.com'+(post.thumbnail||'/catalogue-assets/botanical-farm-field-landscape.jpg')],...(post.sources?{citation:post.sources.map(s=>s.href)}:{})};
 const breadcrumb={'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:'https://www.vgnaturals.com/'},{'@type':'ListItem',position:2,name:'Botanical Journal',item:'https://www.vgnaturals.com/blog'},{'@type':'ListItem',position:3,name:post.title,item:url}]};
 const related=Object.entries(buyerGuides).filter(([key])=>key!==slug).map(([key,guide])=>({key,guide,score:(guide.links.some(link=>link.href==='/blog/'+slug)?4:0)+(post.links.some(link=>link.href==='/blog/'+key)?4:0)+(key.split('-').filter(word=>word.length>4&&slug.includes(word)).length)})).sort((a,b)=>b.score-a.score).slice(0,3);
 return <><PageHero eyebrow={post.videoId?"Botanical Journal · Video & article":"Buyer guide"} title={post.title} description={post.summary}/><article className="section container article-body">
 <nav aria-label="Breadcrumb" className="text-sm"><Link href="/">Home</Link> / <Link href="/blog">Botanical Journal</Link> / <span>{post.title}</span></nav>
 <p className="mt-6 text-sm text-gray-600">By <Link href="/about" className="underline">VG Naturals</Link> · Product and B2B sourcing guidance{post.updated && <> · Updated <time dateTime={post.updated}>{new Date(post.updated+'T00:00:00Z').toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})}</time></>}</p>
 {post.thumbnail && post.thumbnailWidth && post.thumbnailHeight && !post.videoId && <figure className="mt-8 max-w-[680px] mx-auto"><img src={post.thumbnail} alt={post.thumbnailAlt||post.title} width={post.thumbnailWidth} height={post.thumbnailHeight} loading="lazy" decoding="async" className="w-full h-auto rounded-2xl object-contain"/><figcaption className="mt-2 text-xs text-center text-gray-600">Editorial illustration; product packaging shown is illustrative. Confirm actual product specifications and packaging before purchase.</figcaption></figure>}
 {post.videoId && <section className="mt-8 max-w-4xl" aria-labelledby="journal-video-heading"><h2 id="journal-video-heading">Watch: {post.title}</h2>{slug==='lemongrass-oil-benefits-uses-side-effects' ? <a href={"https://www.youtube.com/shorts/"+post.videoId} target="_blank" rel="noopener noreferrer" aria-label={"Watch on YouTube: "+post.title} className="mt-5 block mx-auto w-full max-w-[350px] rounded-2xl overflow-hidden border border-green-100 text-center bg-white"><img src={post.thumbnail||"/catalogue-assets/botanical-farm-field-landscape.jpg"} alt={post.thumbnailAlt||post.title} loading="lazy" decoding="async" className="w-full aspect-[9/16] object-contain bg-[#f4f6ef]"/><span className="block p-4 font-semibold text-green-900">▶ Watch on YouTube</span></a> : <JournalVideoPlayer videoId={post.videoId} title={post.title} thumbnail={post.thumbnail||'/catalogue-assets/botanical-farm-field-landscape.jpg'} thumbnailAlt={post.thumbnailAlt||post.title} width={post.thumbnailWidth} height={post.thumbnailHeight}/>}<p className="mt-3 text-sm"><a className="underline" href={"https://www.youtube.com/shorts/"+post.videoId} target="_blank" rel="noopener noreferrer">Watch on YouTube</a> · Video loads only when you click play to keep this page fast.</p></section>}
 <nav className="card p-6 mt-8 max-w-4xl" aria-label="On this page"><h2 className="text-xl">{post.videoId?"In this article":"In this buying guide"}</h2><ol className="mt-4 grid gap-2 sm:grid-cols-2">{post.sections.map((section,index)=><li key={section.heading}><a href={'#guide-section-'+(index+1)} className="text-green-900 underline">{section.heading}</a></li>)}</ol></nav>
 {slug==='tulsi-vs-basil' && <div className="overflow-x-auto mt-8"><table className="w-full text-left"><caption className="text-left font-semibold mb-3">VG Naturals product identities</caption><thead><tr className="bg-green-50"><th scope="col" className="p-4">Range</th><th scope="col" className="p-4">Listed botanical name</th><th scope="col" className="p-4">Product forms</th></tr></thead><tbody>{[['Tulsi','Ocimum sanctum'],['Basil','Ocimum basilicum']].map(([name,botanical])=><tr key={name} className="border-b"><th scope="row" className="p-4">{name}</th><td className="p-4 italic">{botanical}</td><td className="p-4">Essential oil, hydrosol, herbal tea and fresh leaves</td></tr>)}</tbody></table></div>}
 {slug==='lemongrass-oil-hydrosol-tea-buying-guide' && <div className="overflow-x-auto mt-8"><table className="w-full text-left"><caption className="text-left mb-3 font-semibold">VG Naturals lemongrass formats and current listed packs</caption><thead><tr className="bg-green-50"><th scope="col" className="p-4">Product</th><th scope="col" className="p-4">Buying requirement</th><th scope="col" className="p-4">Listed packs</th></tr></thead><tbody>{products.filter(p=>p.slug.startsWith('lemongrass-')).map(p=><tr key={p.slug} className="border-b"><th scope="row" className="p-4"><Link className="underline" href={'/products/'+p.slug}>{p.name}</Link></th><td className="p-4">{p.category==='Essential Oils'?'Essential-oil ingredient enquiry':p.category==='Hydrosols'?'Water-based botanical ingredient enquiry':p.category==='Herbal Teas'?'Labelled herbal tea product':'Finished room-fragrance product'}</td><td className="p-4">{p.variants.map(v=>v.label+' — ₹'+v.price).join(' / ')}</td></tr>)}</tbody></table><p className="mt-3 text-sm">Packaging and courier charges are extra. Stock, bulk prices and final quotation are confirmed on enquiry.</p></div>}
 {slug==="essential-oils-hydrosols-cosmetic-soap-manufacturers-india" && <section className="card p-6 my-8" aria-labelledby="procurement-stages"><h2 id="procurement-stages" className="text-2xl">A clear path from enquiry to repeat supply</h2><div className="overflow-x-auto mt-5"><table className="w-full text-left"><caption className="text-left text-sm mb-3">Purchasing checklist for your team</caption><thead><tr className="bg-green-50"><th scope="col" className="p-4">Stage</th><th scope="col" className="p-4">What to confirm</th><th scope="col" className="p-4">Next step</th></tr></thead><tbody>{[['Select','Botanical identity, product form and application','Send your sourcing brief'],['Evaluate','Sample options, specifications and available documents','Record your evaluation result'],['Quote','Quantity, unit, MOQ, packaging, freight and taxes','Review the final commercial terms'],['Reorder','Approved specification, proposed batch and schedule','Reconfirm availability and price']].map(([stage,check,next])=><tr key={stage} className="border-b"><th scope="row" className="p-4">{stage}</th><td className="p-4">{check}</td><td className="p-4">{next}</td></tr>)}</tbody></table></div><Link href="/bulk-supply" className="btn mt-5">Send your manufacturing requirement</Link></section>}
 <div className="my-8 max-w-4xl">{post.sections.map((section,index)=><section id={'guide-section-'+(index+1)} key={section.heading} className="mb-8 scroll-mt-24"><h2 className="text-2xl">{section.heading}</h2>{section.text.split(/\n\n/).map((block,i)=>renderArticleBlock(block,i))}</section>)}</div>
 {post.sources && <aside className="my-8"><h2 className="text-xl">References and further reading</h2><ul className="mt-3 space-y-2">{post.sources.map(source=><li key={source.href}><a className="underline text-green-900" href={source.href}>{source.label}</a></li>)}</ul><p className="mt-3 text-sm">These references concern botanical identity, published research and general safety. They do not certify VG Naturals products, establish clinical effects of our products or guarantee shelf life.</p></aside>}
 <RelatedJournal article={slug} exclude={slug}/>
 <aside className="my-8" aria-labelledby="related-guides"><h2 id="related-guides" className="text-2xl">Continue with related buying guides</h2><div className="grid gap-4 sm:grid-cols-3 mt-4">{related.map(({key,guide})=><article key={key} className="card p-5"><h3 className="text-lg"><Link href={'/blog/'+key} className="underline">{guide.title}</Link></h3><p className="mt-2 text-sm leading-6">{guide.summary}</p></article>)}</div></aside>
 <aside className="card p-6 my-8" aria-labelledby="related-range"><h2 id="related-range" className="text-2xl">Explore the Relevant Products</h2><ul className="mt-4 flex flex-wrap gap-4">{post.links.map(link=><li key={link.href}><Link className="text-green-900 underline" href={link.href}>{link.label}</Link></li>)}</ul></aside>
 <Link className="btn" href="/bulk-supply">Discuss Your Sourcing Requirement</Link>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumb).replace(/</g,'\\u003c')}}/>
 </article></>;
}
