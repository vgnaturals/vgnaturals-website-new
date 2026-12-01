import {buyerGuides} from '@/data/buyer-guides';
import {KnowledgeCards} from '@/components/KnowledgeHub';
type Props = { product?: string; category?: string; botanical?: string; article?: string; exclude?: string; featured?: boolean };
export default function RelatedJournal({product,category,botanical,article,exclude,featured}:Props) {
 const matches=Object.entries(buyerGuides).filter(([slug,post])=>slug!==exclude && (
   (featured && !!post.videoId) ||
   (product && post.productTags?.includes(product)) ||
   (category && post.categoryTags?.includes(category)) ||
   (botanical && post.botanicalTags?.includes(botanical)) ||
   (article && post.links.some(link=>link.href==='/blog/'+article))
 )).sort((a,b)=>(b[1].updated||'').localeCompare(a[1].updated||'')).map(([slug])=>slug);
 // Where a dedicated crop guide does not yet exist, show clearly labelled general sourcing guidance.
 const context=product||category||botanical;
 const fallback=context?.includes('hydrosol')?['what-is-a-hydrosol','lemongrass-hydrosol-bulk-supply-cosmetic-formulators','essential-oil-bulk-buying']:context?.includes('tea')?['herbal-tea-wholesale-cafes-hotels-retailers-india','lemongrass-oil-hydrosol-tea-buying-guide']:['essential-oil-bulk-buying','essential-oil-supplier-lucknow-bulk-buyers','what-is-a-hydrosol'];
 const selected=(matches.length?matches:context?fallback:[]).filter(slug=>slug!==exclude).slice(0,3);
 if(!selected.length)return null;
 return <KnowledgeCards slugs={selected} embedded id={featured?'featured-journal':'related-knowledge-hub'} heading={featured?'Latest Botanical Journal articles':'Knowledge Hub'} subtitle={featured?'Watch and read the latest guides':matches.length?'Relevant reading for this page':'General botanical sourcing guidance'} intro={context&&!matches.length?'These general buying guides explain product identity, evaluation and purchasing questions; they do not establish specifications or availability for this particular crop or item.':undefined}/>;
}
