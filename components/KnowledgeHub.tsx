import Link from 'next/link';
import type {ReactNode} from 'react';
import {buyerGuides} from '@/data/buyer-guides';
import {allJournalSlugs} from '@/data/journal-relevance';
import JournalCarousel from '@/components/JournalCarousel';

type HubContent = {heading:string; subtitle:string; intro:string; question:string; answer:string; slugs:string[]; links:[string,string][]};
export const knowledgeHubContent: Record<string,HubContent> = {
  "home": {
    "heading": "Knowledge Hub",
    "subtitle": "Botanical science, practical uses & buying guides",
    "intro": "Explore clear, research-informed answers about aromatic plants and their product forms. Discover benefits, safe-use considerations and practical sourcing guidance before choosing a product.",
    "question": "What is the difference between essential oils, hydrosols and herbal teas?",
    "answer": "Essential oils are concentrated aromatic extracts; hydrosols are water-based aromatic distillates. Herbal teas are separate products prepared as beverages according to their labels. Choose the form that matches your intended use; essential oils and hydrosols are not automatically suitable for drinking.",
    "slugs": [
      "lemongrass-tea-vs-tulsi-tea-winter",
      "chamomile-uses-benefits-safety",
      "lemongrass-oil-benefits-uses-side-effects",
      "what-is-tulsi-benefits-uses",
      "basil-uses-benefits",
      "what-is-a-hydrosol",
      "lemongrass-hydrosol-bulk-supply-cosmetic-formulators",
      "essential-oil-supplier-lucknow-bulk-buyers"
    ],
    "links": [
      [
        "Compare oil, hydrosol and tea",
        "/blog/lemongrass-oil-hydrosol-tea-buying-guide"
      ],
      [
        "Explore essential oil sourcing",
        "/categories/essential-oils"
      ],
      [
        "Explore hydrosols",
        "/categories/hydrosols"
      ]
    ]
  },
  "products": {
    "heading": "Knowledge Hub",
    "subtitle": "Choose the right botanical ingredient",
    "intro": "Compare product forms, plant identity, pack options and safe-use considerations before adding a product to your sourcing list.",
    "question": "How do I choose a botanical product for my requirement?",
    "answer": "Start with the exact species, then distinguish the concentrated oil, hydrosol, herbal tea or harvested leaves. Check the product-specific instructions and available specifications, and confirm stock, pack size and intended use before purchasing.",
    "slugs": [
      "lemongrass-oil-hydrosol-tea-buying-guide",
      "tulsi-vs-basil",
      "essential-oil-bulk-buying"
    ],
    "links": [
      [
        "Fresh sweet basil buying guide",
        "/blog/fresh-basil-leaves-buying-storage-guide"
      ],
      [
        "Fresh Tulsi buying guide",
        "/blog/fresh-tulsi-leaves-buying-guide"
      ]
    ]
  },
  "categories": {
    "heading": "Knowledge Hub",
    "subtitle": "Understand essential oils, hydrosols and herbal teas",
    "intro": "Use our comparison guides to identify the right product category instead of treating every botanical format as interchangeable.",
    "question": "Which botanical product category should I explore?",
    "answer": "For concentrated aromatic ingredients explore essential oils; for water-based ingredient enquiries explore hydrosols. For beverage requirements select labelled herbal teas, and for harvested material compare fresh botanicals or agricultural products. Confirm each product’s suitability for your application.",
    "slugs": [
      "what-is-a-hydrosol",
      "lemongrass-oil-hydrosol-tea-buying-guide",
      "herbal-tea-wholesale-cafes-hotels-retailers-india"
    ],
    "links": [
      [
        "Compare Tulsi and Sweet Basil",
        "/blog/tulsi-vs-basil"
      ]
    ]
  },
  "industries": {
    "heading": "Knowledge Hub",
    "subtitle": "Industry-specific sourcing intelligence",
    "intro": "Practical procurement reading for cosmetic, soap, fragrance, hospitality and retail businesses in India.",
    "question": "What should a manufacturer or hospitality buyer confirm before sourcing?",
    "answer": "State the end-use category, exact product form, quantity and any mandatory specification or documentation. Evaluate an appropriate sample when needed. For hospitality or resale, confirm the labelled tea product and pack format; do not substitute essential oils for food or beverage ingredients.",
    "slugs": [
      "essential-oils-hydrosols-cosmetic-soap-manufacturers-india",
      "lemongrass-hydrosol-bulk-supply-cosmetic-formulators",
      "herbal-tea-wholesale-cafes-hotels-retailers-india"
    ],
    "links": [
      [
        "Bulk essential oil checklist",
        "/blog/essential-oil-bulk-buying"
      ]
    ]
  },
  "bulk-supply": {
    "heading": "Knowledge Hub",
    "subtitle": "Bulk purchasing, specifications & quotation preparation",
    "intro": "Prepare a clear sourcing brief, compare like-for-like quotations and reduce avoidable procurement questions.",
    "question": "What makes two botanical bulk quotations comparable?",
    "answer": "Compare the same botanical identity, product form, specification, quantity and unit. Request the price basis, MOQ, packaging, taxes, freight, dispatch timing and available batch information. A listed evaluation-pack price is not a wholesale quotation.",
    "slugs": [
      "essential-oil-bulk-buying",
      "essential-oil-supplier-lucknow-bulk-buyers",
      "tulsi-essential-oil-price-bulk-buying-guide"
    ],
    "links": [
      [
        "Manufacturer evaluation and procurement guide",
        "/blog/essential-oils-hydrosols-cosmetic-soap-manufacturers-india"
      ]
    ]
  },
  "coming-soon": {
    "heading": "Knowledge Hub",
    "subtitle": "Prepare for upcoming botanical product enquiries",
    "intro": "Learn how to evaluate new botanical formats and prepare product requirements before availability is confirmed.",
    "question": "How should buyers evaluate a planned product?",
    "answer": "Define the exact plant identity, required product form, intended application, quantity and acceptance criteria before enquiring. Upcoming Rosemary products remain enquiry-only; no price, launch date, sample availability or supply commitment is implied.",
    "slugs": [
      "essential-oil-bulk-buying",
      "what-is-a-hydrosol",
      "essential-oils-hydrosols-cosmetic-soap-manufacturers-india"
    ],
    "links": [
      [
        "Explore currently listed products",
        "/products"
      ]
    ]
  },
  "contract-farming": {
    "heading": "Knowledge Hub",
    "subtitle": "Aromatic crops, botanical identity & farm-linked sourcing",
    "intro": "Understand how botanical identity and intended product form influence cultivation and procurement discussions.",
    "question": "What should farmers and prospective buyers agree before an aromatic crop partnership?",
    "answer": "Discuss the species or variety, land suitability, expected material, harvest and quality requirements, processing responsibilities, delivery arrangements and proposed commercial terms. Confirm feasibility and any written agreement individually; no guaranteed buyback, yield or income is implied.",
    "slugs": [
      "tulsi-vs-basil",
      "fresh-tulsi-leaves-buying-guide",
      "fresh-basil-leaves-buying-storage-guide"
    ],
    "links": [
      [
        "Read about VG Naturals cultivation",
        "/about"
      ],
      [
        "Prepare a sourcing brief",
        "/blog/essential-oil-bulk-buying"
      ]
    ]
  },
  "about": {
    "heading": "Knowledge Hub",
    "subtitle": "From plants to botanical ingredients",
    "intro": "Learn about the distinct plants and distillation-related formats that connect agriculture with ingredient sourcing.",
    "question": "Why does botanical identity matter in natural product sourcing?",
    "answer": "Lemongrass, Tulsi and Sweet Basil are distinct botanicals. Their listed names and product forms help buyers specify the right material. Confirm origin and processing details for the actual product; not every item is necessarily cultivated or processed on our own land.",
    "slugs": [
      "tulsi-vs-basil",
      "what-is-a-hydrosol",
      "lemongrass-oil-hydrosol-tea-buying-guide"
    ],
    "links": [
      [
        "Explore Lemongrass products",
        "/botanicals/lemongrass"
      ]
    ]
  },
  "catalogue": {
    "heading": "Knowledge Hub",
    "subtitle": "Pack prices, product formats & wholesale buying",
    "intro": "Use the live catalogue alongside these buying guides to compare product forms, quantity units and evaluation packs.",
    "question": "Are catalogue pack prices the same as bulk prices?",
    "answer": "No. Listed pack prices apply to the specified pack; wholesale prices, MOQ, packaging, freight, applicable taxes and availability are confirmed separately for each requirement. Compare the same unit and specification before requesting a quotation.",
    "slugs": [
      "tulsi-essential-oil-price-bulk-buying-guide",
      "lemongrass-oil-hydrosol-tea-buying-guide",
      "essential-oil-bulk-buying"
    ],
    "links": [
      [
        "Explore all current products",
        "/products"
      ]
    ]
  },
  "contact": {
    "heading": "Knowledge Hub",
    "subtitle": "Prepare your enquiry before contacting VG Naturals",
    "intro": "Read the relevant guide to make your product, application and delivery requirements clear when contacting our Lucknow team.",
    "question": "What details help VG Naturals respond to my enquiry?",
    "answer": "Share your company or contact name, product and botanical identity, intended use, quantity and unit, desired packaging, required documents, delivery PIN code and required date. Our team confirms availability and commercial terms individually.",
    "slugs": [
      "essential-oil-supplier-lucknow-bulk-buyers",
      "essential-oil-bulk-buying",
      "lemongrass-hydrosol-bulk-supply-cosmetic-formulators"
    ],
    "links": [
      [
        "Submit a bulk supply enquiry",
        "/bulk-supply"
      ]
    ]
  }
};

type CardProps={slugs:string[]; heading?:string; subtitle?:string; intro?:string; question?:string; answer?:string; links?:[string,string][]; embedded?:boolean; id?:string; extraLinks?:ReactNode;showJournalLink?:boolean; layout?:'carousel'|'grid'};
export function KnowledgeCards({slugs,heading='Knowledge Hub',subtitle='Related botanical reading',intro,question,answer,links=[],embedded=false,id='knowledge-hub',extraLinks,showJournalLink=true,layout='carousel'}:CardProps){
 const articles=[...new Set(slugs)].flatMap(slug=>buyerGuides[slug]?[{slug,post:buyerGuides[slug]}]:[]);
 if(!articles.length)return null;
 const cards=articles.map(({slug,post})=><article key={slug} data-journal-slug={slug} className={`${layout==='grid'?'journal-grid-card':'journal-carousel-card'} card min-w-0 overflow-hidden bg-white`}>
     <Link href={'/blog/'+slug} prefetch={false} className="flex h-full min-w-0 flex-col group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800">
      <div className={`${layout==='grid'?'journal-grid-artwork':'journal-carousel-artwork'} bg-[#edf1e7] overflow-hidden flex items-center justify-center`}>
       <img src={post.thumbnail||'/catalogue-assets/botanical-farm-field-landscape.jpg'} alt={post.thumbnailAlt||post.title} width={post.thumbnailWidth||960} height={post.thumbnailHeight||540} loading="lazy" decoding="async" className="w-full h-full object-contain"/>
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5"><p className="eyebrow">{post.videoId?'Video + article':'Botanical guide'}</p><h3 className="mt-2 text-lg leading-snug group-hover:underline">{post.title}</h3><p className="journal-card-summary mt-2 text-sm leading-6 text-[#44543d]">{post.summary}</p><span className="mt-auto pt-4 text-sm font-semibold text-[#214b36]">{post.videoId?'Watch & read article':'Read the guide'} <span aria-hidden="true">→</span></span></div>
     </Link>
    </article>);
 return <section id={id} aria-labelledby={id+'-heading'} data-knowledge-hub="true" className={embedded?'my-12':'section container'}>
  <div className="rounded-2xl border border-[#dce5d6] bg-[#f5f7f0] p-4 sm:p-7 lg:p-9">
   <div className="flex flex-wrap items-start justify-between gap-4">
    <div className="max-w-3xl"><p className="eyebrow">VG Naturals · Botanical Journal</p><h2 id={id+'-heading'} className="mt-2">{heading}</h2><p className="mt-2 text-lg font-semibold text-[#214b36]">{subtitle}</p>{intro&&<p className="mt-3 leading-7 text-[#44543d]">{intro}</p>}</div>
    {showJournalLink&&<Link href="/blog" className="btn btn-outline shrink-0">Explore Botanical Journal <span aria-hidden="true">→</span></Link>}
   </div>
   {question&&answer&&<div className="mt-6 rounded-xl border border-[#dce5d6] bg-white p-4 sm:p-5"><h3 className="text-lg text-[#214b36]">{question}</h3><p className="mt-2 text-sm leading-7 text-[#44543d]">{answer}</p></div>}
   {layout==='grid'?<div className="journal-library-grid-wrap mt-6"><p className="text-sm text-[#44543d] mb-4">{articles.length} articles</p><div className="journal-library-grid">{cards}</div></div>:<JournalCarousel id={id+'-track'} count={articles.length}>{cards}</JournalCarousel>}

   {(!!links.length||extraLinks)&&<nav aria-label="More knowledge resources" className="mt-5 flex flex-wrap gap-x-5 gap-y-3">{links.map(([label,href])=><Link key={href} href={href} className="text-sm font-medium underline text-[#214b36]">{label} <span aria-hidden="true">→</span></Link>)}{extraLinks}</nav>}
  </div>
 </section>;
}
export default function KnowledgeHub({page,embedded=false,extraLinks}:{page:keyof typeof knowledgeHubContent;embedded?:boolean;extraLinks?:ReactNode}){
 const content=knowledgeHubContent[page];if(!content)return null;
 const all=allJournalSlugs();
 const slugs=page==='home'||page==='products'||page==='categories'?all:[...new Set([...content.slugs,...all])];
 return <KnowledgeCards {...content} slugs={slugs} embedded={embedded} extraLinks={extraLinks}/>;
}
