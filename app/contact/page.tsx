import KnowledgeHub from '@/components/KnowledgeHub';
import type {Metadata} from 'next';
import Link from 'next/link';
import PageHero from '@/components/PageHero';

export const metadata:Metadata={
  title:"Contact Us | Bulk Orders & Farming Lucknow",
  description:"Contact VG Naturals Private Limited in Lucknow for essential oils, hydrosols, chamomile, vetiver, bulk quotations and contract farming enquiries.",
  alternates:{canonical:'/contact'},
  openGraph:{title:'Contact VG Naturals | Bulk Orders & Farming',description:'Reach VG Naturals for agricultural ingredient samples, pack prices, bulk quotations and farming enquiries from Lucknow.',url:'/contact',type:'website'}
};

const businessAddress='1248 Royal City Phase 2, Aurangabad Jagir, B R A University, Lucknow – 226025, Uttar Pradesh, India';
const mapsUrl='https://www.google.com/maps/search/?api=1&query=VG+Naturals+Pvt+Ltd&query_place_id=ChIJQ63pSTj7mzkRzd9kZjtB4Ic';
const buyerQuestions=[
  {q:'Where is VG Naturals based?',a:'VG NATURALS PRIVATE LIMITED is based in Aurangabad Jagir, Lucknow, Uttar Pradesh, India. Please call before visiting; product collection or in-person appointments must be confirmed by the team.'},
  {q:'Can a cosmetic manufacturer request a bulk quotation?',a:'Yes. For Lemongrass, Tulsi or Sweet Basil essential oils and hydrosols, send the product name, botanical identity, intended application, quantity and unit, required documents, preferred packaging and delivery PIN code. Available batches, specifications, MOQ and commercial terms are confirmed separately.'},
  {q:'Does VG Naturals accept enquiries from buyers outside Lucknow?',a:'Yes. Manufacturers, formulators, distributors and wholesalers elsewhere in India can enquire about listed products. Delivery feasibility, freight, dispatch and stock depend on the specific product and destination.'}
];
const schema={'@context':'https://schema.org','@graph':[
  {'@type':'ContactPage','@id':'https://www.vgnaturals.com/contact#page',url:'https://www.vgnaturals.com/contact',name:'Contact VG Naturals Pvt Ltd in Lucknow',inLanguage:'en-IN',about:{'@id':'https://www.vgnaturals.com/#organization'}},
  {'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:'https://www.vgnaturals.com/'},{'@type':'ListItem',position:2,name:'Contact',item:'https://www.vgnaturals.com/contact'}]}
]};

export default function Contact(){
  return <>
    <PageHero eyebrow="Contact VG Naturals" title="Essential Oil & Hydrosol Supplier in Lucknow" description="Contact our Lucknow team about Lemongrass, Tulsi and Sweet Basil products, evaluation packs and B2B ingredient sourcing. We confirm availability and commercial terms for each request."/>
    <section className="section container contact-page">
      <nav aria-label="Breadcrumb" className="text-sm mb-6"><Link href="/">Home</Link> / <span>Contact</span></nav>
      <div className="grid gap-8 md:grid-cols-2 md:items-start">
        <div>
          <p className="eyebrow">Our business</p>
          <h2 className="mt-3">VG NATURALS PRIVATE LIMITED</h2>
          <p className="mt-4 leading-8">VG Naturals grows selected botanicals, including Lemongrass and Tulsi, and works with extraction, distillation and development of essential oils, hydrosols and related products. Our farm-linked range also includes herbal teas and fresh botanical formats. We welcome manufacturers, formulators, soap makers, private-label brands, distributors and other business buyers. Share the exact product, quantity and application for a useful quotation.</p>
          <address className="mt-5 not-italic leading-7"><a className="underline" href={mapsUrl} target="_blank" rel="noopener noreferrer">{businessAddress} ↗</a></address>
          <p className="mt-3 text-sm leading-6">Business buyers and visitors are welcome at our Lucknow location during working hours. Please call ahead to arrange a product discussion or collection; product availability and any farm or processing-site visit must be confirmed separately.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="btn" href="tel:+919044210088">Call +91 90442 10088</a>
            <a className="btn btn-outline" href="https://wa.me/919044210088?text=Hello%20VG%20Naturals%2C%20I%20want%20to%20enquire%20about%20bulk%20essential%20oils%20or%20hydrosols.">WhatsApp our team</a>
            <a className="btn btn-outline" href={mapsUrl} target="_blank" rel="noopener noreferrer">View business location on Google Maps</a>
          </div>
          <p className="mt-4 text-sm">Email: <a className="underline" href="mailto:vgnaturalspvtltd@gmail.com">vgnaturalspvtltd@gmail.com</a></p>
        </div>
        <aside className="card p-6">
          <p className="eyebrow">For B2B buyers</p>
          <h2 className="mt-3">Request an accurate bulk quote</h2>
          <p className="mt-3 leading-7">Include your company name, product and botanical name, required quantity, application, preferred packaging, document requirements, delivery PIN code and target delivery date. Retail-pack prices do not represent bulk quotations.</p>
          <Link href="/bulk-supply" className="btn mt-5">Submit a bulk enquiry</Link>
          <h3 className="text-xl mt-7">Products commonly requested</h3>
          <ul className="mt-3 space-y-3">
            <li><Link href="/products/lemongrass-essential-oil" className="underline">Lemongrass Essential Oil — Cymbopogon flexuosus</Link></li>
            <li><Link href="/products/lemongrass-hydrosol" className="underline">Lemongrass Hydrosol</Link></li>
            <li><Link href="/products/tulsi-essential-oil" className="underline">Tulsi Essential Oil — Ocimum sanctum</Link></li>
            <li><Link href="/products/basil-essential-oil" className="underline">Sweet Basil Essential Oil — Ocimum basilicum</Link></li>
          </ul>
        </aside>
      </div>
      <section className="card p-6 sm:p-8 mt-12" aria-labelledby="contact-farm-process"><p className="eyebrow">From our farm to your product</p><h2 id="contact-farm-process">Explore Our Botanical Journey</h2><p className="mt-3 leading-7">From selected crop cultivation to botanical extraction, distillation and product development, our work connects agriculture with manufacturer sourcing requirements. Explore original photographs and learn what to confirm for each ingredient.</p><Link className="underline inline-block mt-4" href="/about">See our farm and cultivation story</Link></section><section className="mt-12" aria-labelledby="sourcing-questions">
        <h2 id="sourcing-questions">Questions buyers ask before contacting us</h2>
        <div className="grid gap-5 md:grid-cols-3 mt-5">{buyerQuestions.map(item=><article className="card p-6" key={item.q}><h3 className="text-xl">{item.q}</h3><p className="mt-3 leading-7">{item.a}</p></article>)}</div>
      </section>
    </section>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
  <KnowledgeHub page="contact"/></>;
}
