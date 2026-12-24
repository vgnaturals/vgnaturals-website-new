import { buyerGuides } from './buyer-guides.ts';
import { products } from './products.ts';

// Editorial relevance for legacy guides. New guides use their own explicit tags.
// A general guide is reusable for its documented product format, not an unrelated crop.
type Scope = { productTags?: string[]; categoryTags?: string[]; botanicalTags?: string[]; general?: boolean };
const scope: Record<string, Scope> = {
 'why-market-lemongrass-essential-oil-is-often-adulterated-buyer-guide': {productTags:["lemongrass-essential-oil", "lemongrass-hydrosol", "lemongrass-tea-bags", "lemongrass-natural-room-freshener"],categoryTags:["essential-oils", "hydrosols", "herbal-teas", "home-care"],botanicalTags:["lemongrass"]},
 'lemongrass-oil-ko-kis-tarah-se-use-kiye-ja-sakta-hai': {productTags:["lemongrass-essential-oil", "lemongrass-hydrosol", "lemongrass-tea-bags", "lemongrass-natural-room-freshener"],categoryTags:["essential-oils", "hydrosols", "herbal-teas", "home-care"],botanicalTags:["lemongrass"]},
 'lemongrass-tea-vs-tulsi-tea-winter': {productTags:['lemongrass-tea-bags','herbal-tulsi-tea-pouch','fresh-tulsi-leaves'],categoryTags:['herbal-teas','fresh-botanicals'],botanicalTags:['lemongrass','tulsi']},
 'chamomile-uses-benefits-safety': {productTags:['german-chamomile-oil','chamomile-hydrosol','chamomile-flowers'],categoryTags:['essential-oils','hydrosols','agriculture'],botanicalTags:['chamomile']},
 'lemongrass-oil-benefits-uses-side-effects': {productTags:['lemongrass-essential-oil','lemongrass-hydrosol','lemongrass-natural-room-freshener','lemongrass-tea-bags'],categoryTags:['essential-oils','hydrosols','home-care','herbal-teas'],botanicalTags:['lemongrass']},
 'basil-uses-benefits': {productTags:['basil-essential-oil','basil-hydrosol','basil-tea-bags','fresh-basil-leaves'],categoryTags:['essential-oils','hydrosols','herbal-teas','fresh-botanicals'],botanicalTags:['basil']},
 'what-is-tulsi-benefits-uses': {productTags:['tulsi-essential-oil','tulsi-hydrosol','tulsi-air-sanitizing-spray','herbal-tulsi-tea-pouch','fresh-tulsi-leaves'],categoryTags:['essential-oils','hydrosols','herbal-teas','fresh-botanicals','home-care'],botanicalTags:['tulsi']},
 'lemongrass-oil-hydrosol-tea-buying-guide': {productTags:['lemongrass-essential-oil','lemongrass-hydrosol','lemongrass-tea-bags','lemongrass-natural-room-freshener'],categoryTags:['essential-oils','hydrosols','herbal-teas','home-care'],botanicalTags:['lemongrass']},
 'tulsi-vs-basil': {productTags:['tulsi-essential-oil','tulsi-hydrosol','herbal-tulsi-tea-pouch','fresh-tulsi-leaves','basil-essential-oil','basil-hydrosol','basil-tea-bags','fresh-basil-leaves'],categoryTags:['essential-oils','hydrosols','herbal-teas','fresh-botanicals'],botanicalTags:['tulsi','basil']},
 'essential-oil-bulk-buying': {categoryTags:['essential-oils'],general:true},
 'what-is-a-hydrosol': {categoryTags:['hydrosols'],general:true},
 'tulsi-essential-oil-price-bulk-buying-guide': {productTags:['tulsi-essential-oil','fresh-tulsi-leaves'],categoryTags:['essential-oils','fresh-botanicals'],botanicalTags:['tulsi']},
 'fresh-basil-leaves-buying-storage-guide': {productTags:['fresh-basil-leaves'],categoryTags:['fresh-botanicals'],botanicalTags:['basil']},
 'fresh-tulsi-leaves-buying-guide': {productTags:['fresh-tulsi-leaves','herbal-tulsi-tea-pouch'],categoryTags:['fresh-botanicals','herbal-teas'],botanicalTags:['tulsi']},
 'essential-oils-hydrosols-cosmetic-soap-manufacturers-india': {categoryTags:['essential-oils','hydrosols'],general:true},
 'lemongrass-hydrosol-bulk-supply-cosmetic-formulators': {productTags:['lemongrass-hydrosol','lemongrass-essential-oil'],categoryTags:['hydrosols','essential-oils'],botanicalTags:['lemongrass']},
 'essential-oil-supplier-lucknow-bulk-buyers': {categoryTags:['essential-oils'],general:true},
 'herbal-tea-wholesale-cafes-hotels-retailers-india': {categoryTags:['herbal-teas'],general:true},
};
const categorySlug=(category:string)=>category.toLowerCase().replaceAll(' ','-');
export function allJournalSlugs():string[]{
 return Object.keys(buyerGuides).sort((a,b)=>(buyerGuides[b].published||buyerGuides[b].updated||'').localeCompare(buyerGuides[a].published||buyerGuides[a].updated||''));
}
function getScope(slug:string):Scope {
 const p=buyerGuides[slug];
 return scope[slug]||{productTags:p?.productTags||[],categoryTags:p?.categoryTags||[],botanicalTags:p?.botanicalTags||[],general:!p?.botanicalTags?.length&&!p?.productTags?.length};
}
function productScope(slug:string){
 const p=products.find(p=>p.slug===slug);
 return p?categorySlug(p.category):undefined;
}
function productMatch(slug:string,product:string):number{
 const s=getScope(slug);const cat=productScope(product);
 if(s.productTags?.includes(product))return 3;
 if(cat&&s.general&&s.categoryTags?.includes(cat))return 1;
 return 0;
}
export function productJournalSlugs(productSlugs:string[]):string[]{
 return allJournalSlugs().map(slug=>({slug,score:Math.max(0,...productSlugs.map(p=>productMatch(slug,p)))})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).map(x=>x.slug);
}
export function categoryJournalSlugs(category:string):string[]{
 return allJournalSlugs().filter(slug=>{const s=getScope(slug);return s.categoryTags?.includes(category)||s.productTags?.some(p=>productScope(p)===category);});
}
export function botanicalJournalSlugs(botanical:string):string[]{
 const relatedProducts=products.filter(p=>p.slug.includes(botanical)).map(p=>p.slug);
 return allJournalSlugs().map(slug=>({slug,score:getScope(slug).botanicalTags?.includes(botanical)?3:Math.max(0,...relatedProducts.map(p=>productMatch(slug,p)))})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).map(x=>x.slug);
}
export function relatedArticleSlugs(article:string):string[]{
 if(!buyerGuides[article])return [];
 const current=getScope(article);
 return allJournalSlugs().filter(slug=>slug!==article).map(slug=>{
  const s=getScope(slug);const p=buyerGuides[slug];const other=buyerGuides[article];
  const direct=p.links.some(l=>l.href==='/blog/'+article)||other.links.some(l=>l.href==='/blog/'+slug);
  const shared=s.botanicalTags?.some(t=>current.botanicalTags?.includes(t))||s.productTags?.some(t=>current.productTags?.includes(t));
  const general=(s.general||current.general)&&s.categoryTags?.some(t=>current.categoryTags?.includes(t));
  return {slug,score:direct?4:shared?3:general?1:0};
 }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).map(x=>x.slug);
}
