import {KnowledgeCards} from '@/components/KnowledgeHub';
import {allJournalSlugs,productJournalSlugs,categoryJournalSlugs,botanicalJournalSlugs,relatedArticleSlugs} from '@/data/journal-relevance';

type Props={product?:string;products?:string[];category?:string;botanical?:string;article?:string;exclude?:string;featured?:boolean};
export default function RelatedJournal({product,products,category,botanical,article,exclude,featured}:Props){
 const selected=(product?productJournalSlugs([product]):products?productJournalSlugs(products):category?categoryJournalSlugs(category):botanical?botanicalJournalSlugs(botanical):article?relatedArticleSlugs(article):featured?allJournalSlugs():[]).filter(slug=>slug!==exclude);
 if(!selected.length)return null;
 return <KnowledgeCards slugs={selected} embedded id={featured?'featured-journal':'related-knowledge-hub'} heading={featured?'Botanical Journal articles':'Knowledge Hub'} subtitle={featured?'Watch and read all our guides':'Relevant reading for this page'} intro={product||products||botanical?'Explore matching product guides and general guidance for the relevant product format. Confirm the exact product specification before purchase.':undefined}/>;
}
