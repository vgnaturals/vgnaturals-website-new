import RelatedJournal from '@/components/RelatedJournal';
import Link from 'next/link';
import { searchBuyerQuestions } from '@/data/search-buyer-questions';
import { products, getProduct } from '@/data/products';
import { productContent, getProductFaqs } from '@/data/product-content';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import BuyOptions from '@/components/BuyOptions';
import ProductCard from '@/components/ProductCard';
import LocalSourcing from '@/components/LocalSourcing';
import LemongrassBuyerChecklist from '@/components/LemongrassBuyerChecklist';
import ProductEvidencePanel from '@/components/ProductEvidencePanel';
import { productPageStructuredData } from '@/lib/product-structured-data';
import { productCategoryPath, productBreadcrumbStructuredData } from '@/lib/product-breadcrumbs';
import { rangeForProduct } from '@/data/botanical-ranges';

export function generateStaticParams() {
  return products.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const content = productContent[p.slug];
  const title = p.slug === 'lemongrass-essential-oil' ? 'Lemongrass Essential Oil Supplier India' : p.slug === 'lemongrass-hydrosol' ? 'Lemongrass Hydrosol | Packs & Bulk Supply India' : p.slug === 'tulsi-hydrosol' ? 'Tulsi Hydrosol (Holy Basil) | Uses, Prices & Bulk India' : p.slug === 'tulsi-essential-oil' ? 'Tulsi Essential Oil Supplier India' : p.slug === 'basil-essential-oil' ? 'Basil Essential Oil Supplier India' : searchBuyerQuestions[p.slug] ? `${p.name} Price & Bulk Supply in India` : p.status === 'coming-soon' ? (content?.seoTitle || `${p.name} in Lucknow | Coming Soon`) : content?.seoTitle || `${p.name} | Retail & Bulk Enquiries in India`;
  const description = p.slug === 'lemongrass-essential-oil' ? 'Lemongrass Essential Oil (Cymbopogon flexuosus) from VG Naturals, Lucknow. Explore listed packs and request bulk sourcing quotations in India.' : p.slug === 'tulsi-essential-oil' ? 'Tulsi Essential Oil (Ocimum sanctum) from VG Naturals, Lucknow. Review listed packs and request B2B sourcing information in India.' : p.slug === 'basil-essential-oil' ? 'Sweet Basil Essential Oil (Ocimum basilicum) from VG Naturals, Lucknow. Compare listed packs and request bulk quotations across India.' : p.slug === 'tulsi-hydrosol' ? 'Tulsi Hydrosol (Holy Basil, Ocimum sanctum) from VG Naturals, Lucknow. Compare 50 ml and 100 ml packs, uses, storage FAQs and bulk enquiries across India.' : p.slug === 'lemongrass-hydrosol' ? 'Buy Lemongrass Hydrosol in 50 ml and 100 ml packs from VG Naturals, Lucknow. For cosmetic formulators: ask about preservation, batch specifications and bulk supply.' : p.slug === 'fresh-tulsi-leaves' ? 'Fresh Tulsi leaves (Holy Basil, Ocimum sanctum) from VG Naturals, Lucknow. Check pack prices, bulk quotes and harvest availability for your delivery PIN code.' : p.slug === 'fresh-basil-leaves' ? 'Fresh sweet basil leaves (Ocimum basilicum) from VG Naturals, Lucknow. Check listed pack prices, restaurant bulk quotes and delivery availability by PIN code.' : p.status === 'coming-soon' ? (content?.summary || `${p.name} from VG Naturals, Lucknow: coming soon. Register interest; availability, specifications and pricing will be confirmed before orders.`) : content?.summary || `${p.name}${p.botanicalName ? ` (${p.botanicalName})` : ''} from VG Naturals, Lucknow. India-wide sourcing enquiries; confirm availability and delivery. Review listed packs and bulk terms.`;
  const fullTitle = title.endsWith(' | VG Naturals') ? title : `${title} | VG Naturals`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: {
      title: fullTitle,
      description,
      url: `/products/${p.slug}`,
      ...(p.image ? { images: [{ url: p.image, alt: `${p.name} — VG Naturals` }] } : {}),
    },
  };
}

export default async function Product({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const content = productContent[p.slug];
  const faqs = content ? getProductFaqs(p, content) : [];
  const summary = content?.summary || p.description;
  const range = rangeForProduct(p.slug);
  const farmExpansion = ["german-chamomile-oil","chamomile-hydrosol","chamomile-flowers","vetiver-oil","vetiver-hydrosol"].includes(p.slug);
  const related = farmExpansion ? products.filter(x => x.slug !== p.slug && (p.slug.includes('chamomile') ? x.slug.includes('chamomile') : x.slug.startsWith('vetiver'))).slice(0,3) : products.filter(x => x.category === p.category && x.slug !== p.slug).slice(0, 3);
  const availability = p.status === 'ready' ? 'Available · Pack prices listed' : p.status === 'fresh' ? 'Fresh — availability confirmation required' : 'Coming Soon — enquiries only';
  const quoteUrl = `/bulk-supply?product=${encodeURIComponent(p.name)}`;
  const details = [
    ['Product', p.name],
    ['Brand / company', 'VG Naturals / VG NATURALS PRIVATE LIMITED'],
    ['Category', p.category],
    ['Scientific name', p.botanicalName || 'Final specification to be confirmed'],
    ['Product form', content?.form || p.category],
    ['Pack sizes and listed prices', p.variants.length ? p.variants.map(v => `${v.label} — ₹${v.price}`).join(' · ') : 'To be confirmed at launch'],
    ['Availability', availability],
    ['Bulk pricing and MOQ', p.status === 'coming-soon' ? 'To be confirmed when available' : 'Confirmed on enquiry'],
    ['Supplier location', 'Lucknow, Uttar Pradesh, India'],
  ];
  const schema = productPageStructuredData(p, summary, content?.form);
  const categoryUrl = productCategoryPath(p);
  const breadcrumb = productBreadcrumbStructuredData(p);

  return (
    <section className="section container product-detail-page">
      <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:underline">Home</Link> / <Link href="/products" className="hover:underline">Products</Link> / <Link href={categoryUrl} className="hover:underline">{p.category}</Link> / <span>{p.name}</span>
      </nav>
      <div className="grid md:grid-cols-2 gap-12">
        <div className="card self-start">
          {p.image ? <img src={p.image} alt={`${p.name} — VG Naturals product catalogue image`} className="w-full max-h-[550px] object-contain bg-[#f4f6ef] p-8" fetchPriority="high" /> : <div className="p-20 bg-[#f4f6ef] text-center text-green-900" aria-label={p.name}><span className="text-sm uppercase tracking-widest">VG Naturals</span><p className="mt-3 text-xl font-semibold">{p.name}</p>{p.slug.startsWith("vetiver-") && <p className="mt-2 text-sm text-gray-600">Product photography pending</p>}</div>}
          {p.image && (p.slug.includes("chamomile")||p.slug.startsWith("vetiver-")) && <p className="px-5 py-3 text-center text-xs text-gray-600">Product illustration · Confirm actual packaging, label and batch specifications before ordering.</p>}
        </div>
        <div>
          <p className="eyebrow">{availability}</p>
          <h1 className="my-4">{p.name}</h1>
          {p.botanicalName && <p className="italic text-gray-600 mb-6">{p.botanicalName}</p>}
          <p className="leading-7 mb-7">{summary}</p>
          <BuyOptions p={p} />
          {p.variants.length > 0 && <p className="mt-4 text-sm text-gray-600">Packaging and courier charges are not included.</p>}
          <div className="mt-8 p-5 bg-[#f1f4ed] rounded-lg">
            <h2 className="text-xl">B2B enquiries</h2>
            <p className="mt-2 text-sm leading-6">{content?.buyingNote || 'Share your required quantity, application and delivery location for a quotation.'}</p>
            <Link href={quoteUrl} className="inline-block mt-3 font-semibold text-green-900 underline">Request a product-specific quote</Link>
          </div>
        </div>
      </div>

      <nav aria-label="Product information sections" className="flex flex-wrap gap-x-6 gap-y-3 border-y border-green-100 py-4 mt-12 text-sm font-semibold text-green-900">
        <a href="#description" className="underline">Description</a>
        <a href="#details" className="underline">Product details</a>
        {content && <a href="#applications" className="underline">Applications & buying guidance</a>}
        {(p.slug === 'lemongrass-essential-oil' || p.slug === 'lemongrass-hydrosol') && <a href="#lemongrass-buyer-checklist" className="underline">Bulk buyer checklist</a>}
        {faqs.length > 0 && <a href="#faqs" className="underline">FAQs</a>}
      </nav>

      {farmExpansion && <aside className="card p-6 mt-8"><h2 className="text-2xl">Agriculture, cultivation and supply</h2><p className="mt-3 leading-7">Learn how our own-land farming connects with future product development and planned farmer partnerships. Product origin, specifications and availability are confirmed individually.</p><Link className="underline text-green-900 font-semibold" href="/contract-farming">Explore our contract farming initiative</Link><p className="mt-3 text-sm">Crop reference: <a className="underline" href={p.slug.includes('chamomile')?'https://epubs.icar.org.in/index.php/IndHort/article/view/114612':'https://www.psa.gov.in/livelihood/9876'}>Indian agricultural research and technology information</a>. This reference describes the crop, not certification or testing of our products.</p></aside>}
      <ProductEvidencePanel product={p} content={content} />
      <LocalSourcing product={p} />
      <LemongrassBuyerChecklist product={p} />
      {p.slug.startsWith("vetiver-") && <p className="mt-4 text-sm">Botanical background: <a className="underline" href="https://bioinfo.cimap.res.in/aromadb/web_plant_detail.php?id=CRPLT9" target="_blank" rel="noopener noreferrer">CSIR-CIMAP Aroma Database — Vetiver</a>. This reference describes the plant, not a certificate or batch analysis of VG Naturals products.</p>}
      {range && <p className="mt-6 leading-7">Explore the <Link className="underline text-green-900 font-semibold" href={'/botanicals/'+range.slug}>full {range.name} range and India-wide sourcing questions</Link>. Share your delivery PIN code to confirm feasibility and freight.</p>}

      <section id="description" aria-labelledby="description-heading" className="mt-12 scroll-mt-40 max-w-4xl">
        <p className="eyebrow">About this product</p>
        <h2 id="description-heading" className="mt-2">{p.name}: detailed description</h2>
        <div className="prose mt-5">{(content?.description || [p.description]).map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
      </section>

      {p.slug === 'lemongrass-hydrosol' && <p className="mt-5 text-sm leading-6 max-w-4xl">Background on hydrosol terminology: <a className="underline" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10669667/">published research on hydrolates and their composition</a>. This explains the product category; it is not a test report or certification for VG Naturals. For a format comparison, read our <Link className="underline" href="/blog/lemongrass-oil-hydrosol-tea-buying-guide">lemongrass oil, hydrosol and tea buying guide</Link>.</p>}


      {p.slug === 'tulsi-hydrosol' && <aside className="mt-6 max-w-4xl text-sm leading-6">
        <h2 className="text-xl">Tulsi identity and product formats</h2>
        <p className="mt-3">Compare <Link className="underline" href="/products/tulsi-essential-oil">Tulsi Essential Oil</Link>, <Link className="underline" href="/products/basil-hydrosol">Sweet Basil Hydrosol</Link> and the <Link className="underline" href="/botanicals/tulsi">Tulsi range and pack prices</Link> before choosing an ingredient.</p>
        <p className="mt-3">Botanical reference: <a className="underline" href="https://powo.science.kew.org/taxon/30252269-2">Kew: Ocimum sanctum and Ocimum tenuiflorum</a>. For general terminology, see <a className="underline" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10669667/">published research on hydrolates</a>. These sources explain identity and the product category; they are not tests or certifications of VG Naturals products.</p>
      </aside>}

      <section id="details" aria-labelledby="details-heading" className="mt-12 scroll-mt-40">
        <h2 id="details-heading" className="mb-6">Product details</h2>
        <dl className="card divide-y divide-green-100">
          {details.map(([label, value]) => <div key={label} className="grid sm:grid-cols-3 gap-2 sm:gap-6 p-4 sm:px-6">
            <dt className="font-semibold">{label}</dt>
            <dd className="sm:col-span-2 leading-6">{value}</dd>
          </div>)}
        </dl>
      </section>

      {content && <section id="applications" aria-labelledby="applications-heading" className="mt-12 scroll-mt-40 grid md:grid-cols-2 gap-6">
        <div className="card p-6 sm:p-8">
          <h2 id="applications-heading" className="text-2xl">{p.status === 'coming-soon' ? 'Potential application enquiries' : 'Applications & buyer requirements'}</h2>
          <ul className="mt-5 list-disc pl-5 space-y-3 leading-7">{content.applications.map(application => <li key={application}>{application}</li>)}</ul>
        </div>
        <div className="card p-6 sm:p-8">
          <h2 className="text-2xl">Before you order</h2>
          <p className="mt-5 leading-7">{content.buyingNote}</p>
          <p className="mt-3 leading-7">For product-specific ingredients, usage directions, storage and available technical information, contact our team and follow the supplied label.</p>
          <Link className="btn mt-5" href={quoteUrl}>{p.status === 'coming-soon' ? 'Register Product Interest' : 'Discuss Your Requirement'}</Link>
        </div>
      </section>}

      {faqs.length > 0 && <section id="faqs" aria-labelledby="faq-heading" className="mt-12 scroll-mt-40">
        <p className="eyebrow">Product questions</p>
        <h2 id="faq-heading" className="mt-2 mb-6">Frequently asked questions</h2>
        <div className="space-y-3">{faqs.map(({ question, answer }) => <details key={question} className="card group">
          <summary className="cursor-pointer p-5 sm:px-6 font-semibold text-green-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-800">{question}</summary>
          <p className="px-5 sm:px-6 pb-5 leading-7 text-gray-700">{answer}</p>
        </details>)}</div>
        <p className="mt-6">Need more product information? <Link href={quoteUrl} className="font-semibold text-green-900 underline">Ask the VG Naturals team</Link>.</p>
      </section>}

      {searchBuyerQuestions[p.slug] && <aside className="card p-6 mt-10"><h2 className="text-2xl">More answers for buyers</h2><Link className="inline-block underline text-green-900 mt-3" href={p.slug==='lemongrass-essential-oil'?'/blog/lemongrass-oil-hydrosol-tea-buying-guide':p.slug==='tulsi-essential-oil'?'/blog/tulsi-essential-oil-price-bulk-buying-guide':p.slug==='fresh-tulsi-leaves'?'/blog/fresh-tulsi-leaves-buying-guide':p.slug==='fresh-basil-leaves'?'/blog/fresh-basil-leaves-buying-storage-guide':'/blog/tulsi-vs-basil'}>Read the {p.name} sourcing guide</Link></aside>}
      {p.status==='ready' && ['Essential Oils','Hydrosols'].includes(p.category) && <aside className="card p-6 mt-10"><h2 className="text-2xl">Buying for soap or personal-care manufacturing?</h2><p className="mt-3 leading-7">Prepare a product specification, evaluate a sample and compare bulk quotations using our purchasing checklist.</p><Link className="inline-block underline text-green-900 mt-3" href="/blog/essential-oils-hydrosols-cosmetic-soap-manufacturers-india">Essential oil and hydrosol sourcing guide for manufacturers</Link></aside>}
      <RelatedJournal product={p.slug}/>
      {related.length > 0 && <section className="mt-14" aria-labelledby="related-heading">
        <h2 id="related-heading" className="mb-6">Related Products</h2>
        <div className="grid-products">{related.map(x => <ProductCard key={x.slug} product={x} />)}</div>
      </section>}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([schema, breadcrumb]).replace(/</g, '\\u003c') }} />
    </section>
  );
}
