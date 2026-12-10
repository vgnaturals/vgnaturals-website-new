import Link from 'next/link';
import {Facebook, Instagram, Mail, MapPin, MessageCircle, Phone, Youtube} from 'lucide-react';
import styles from './Footer.module.css';
import {cities,pinMap} from '@/data/cities';
const explore = [['/products','All products'],['/categories','Categories'],['/botanicals/chamomile','Chamomile range'],['/botanicals/vetiver','Vetiver range'],['/about','About us'],['/blog','Botanical Journal']];
const business = [['/bulk-supply','Bulk supply'],['/contract-farming','Contract farming'],['/industries','Industries'],['/catalogue','Catalogue'],['/coming-soon','Coming soon'],['/contact','Contact us']];
const policies = [['/privacy-policy','Privacy'],['/terms-and-conditions','Terms'],['/shipping-policy','Shipping'],['/refund-policy','Refunds'],['/cancellation-policy','Cancellation']];
const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=VG+Naturals+Pvt+Ltd&query_place_id=ChIJQ63pSTj7mzkRzd9kZjtB4Ic';
const whatsapp = 'https://wa.me/919044210088?text='+encodeURIComponent('Hello VG Naturals, I would like to discuss a product requirement.');
const discover = [
 ['/products/lemongrass-essential-oil','Lemongrass Essential Oil'],
 ['/products/lemongrass-hydrosol','Lemongrass Hydrosol'],
 ['/products/tulsi-essential-oil','Tulsi Essential Oil'],
 ['/products/tulsi-hydrosol','Tulsi Hydrosol'],
 ['/products/basil-essential-oil','Sweet Basil Essential Oil'],
 ['/products/basil-hydrosol','Basil Hydrosol'],
 ['/products/lemongrass-tea-bags','Lemongrass Tea Bags'],
 ['/products/herbal-tulsi-tea-pouch','Tulsi Tea Pouch'],
 ['/products/fresh-tulsi-leaves','Fresh Tulsi Leaves'],
 ['/products/fresh-basil-leaves','Fresh Basil Leaves'],
 ['/products/german-chamomile-oil','German Chamomile Essential Oil'],
 ['/products/chamomile-hydrosol','Chamomile Hydrosol'],
 ['/products/chamomile-flowers','Chamomile Flowers'],
 ['/products/vetiver-oil','Vetiver (Khus) Essential Oil'],
 ['/products/vetiver-hydrosol','Vetiver (Khus) Hydrosol'],
] as const;
export default function Footer(){
 return <footer className={styles.footer}>
  <div className={styles.inner}><div className={styles.grid}>
   <div className={styles.brand}>
    <Link href="/" className={styles.logo} aria-label="VG Naturals home"><img src="/catalogue-assets/vg-naturals-leaf-gold-logo.png" alt="VG Naturals" width={88} height={88} loading="lazy"/></Link>
    <p className={styles.tagline}>Pure • Natural • Organic Care</p><p className={styles.description}><strong>From Our Farm to Your Product.</strong> We cultivate selected crops on our own land and connect farming with extraction, distillation and development of essential oils, hydrosols and natural products in Lucknow, India.</p>
    <div className={styles.socials}>
     <a href="https://www.instagram.com/vgnaturalspvtltd/" target="_blank" rel="noopener noreferrer" aria-label="VG Naturals on Instagram"><Instagram size={19} aria-hidden="true"/></a>
     <a href="https://www.facebook.com/profile.php?id=61593880927070" target="_blank" rel="noopener noreferrer" aria-label="VG Naturals on Facebook"><Facebook size={19} aria-hidden="true"/></a>
     <a href="https://www.youtube.com/@vgnaturals" target="_blank" rel="noopener noreferrer" aria-label="VG Naturals on YouTube"><Youtube size={19} aria-hidden="true"/></a>
     <a href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat with VG Naturals on WhatsApp"><MessageCircle size={19} aria-hidden="true"/></a>
    </div>
   </div>
   <nav className={styles.linkGroup} aria-label="Footer explore"><h3>Explore</h3><ul>{explore.map(([href,label])=><li key={href}><Link href={href}>{label}</Link></li>)}</ul></nav>
   <nav className={styles.linkGroup} aria-label="Footer business"><h3>For business</h3><ul>{business.map(([href,label])=><li key={href}><Link href={href}>{label}</Link></li>)}</ul></nav>
   <div className={styles.contact}><h3>Get in touch</h3>
    <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={`${styles.contactRow} ${styles.whatsappContact}`} aria-label="Chat on WhatsApp with VG Naturals at +91 90442 10088"><MessageCircle size={20} aria-hidden="true"/><span><small>WhatsApp us</small><strong>+91 90442 10088</strong></span><span className={styles.contactArrow} aria-hidden="true">↗</span></a>
    <a href="tel:+919044210088" className={styles.contactRow}><Phone size={18} aria-hidden="true"/><span><small>Prefer a phone call?</small>Call our team</span></a>
    <a href="mailto:vgnaturalspvtltd@gmail.com" className={styles.contactRow}><Mail size={18} aria-hidden="true"/><span><small>Email us</small>vgnaturalspvtltd@gmail.com</span></a>
    <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className={`${styles.contactRow} ${styles.mapContact}`} aria-label="Open VG Naturals business address in Google Maps"><MapPin size={18} aria-hidden="true"/><span><small>Visit our Lucknow location</small><address>1248 Royal City Phase 2, Aurangabad Jagir, B R A University, Lucknow – 226025, Uttar Pradesh, India</address><span className={styles.mapLabel}>View on Google Maps ↗</span></span></a>
   </div>
  </div>
  <nav className={styles.productIndex} aria-label="Browse VG Naturals botanical products">
    <h3>Find agricultural ingredients and products</h3>
    <p>Browse exact product forms before enquiring about manufacturing, wholesale or retail packs. VG Naturals is based in Lucknow and welcomes sourcing enquiries from businesses across India. Delivery feasibility, documentation, stock and final commercial terms are confirmed for each product and destination.</p>
    <ul>{discover.map(([href,label])=><li key={href}><Link href={href}>{label}</Link></li>)}</ul>
    <p className={styles.productIndexCta}><Link href="/sourcing-guide">Compare formats and buying terms</Link> · <Link href="/bulk-supply">Request a product-specific bulk quote</Link></p>
  </nav>
  <div className={styles.bottom}><p>© {new Date().getFullYear()} VG Naturals Private Limited.</p><nav aria-label="Footer policies">{policies.map(([href,label])=><Link key={href} href={href}>{label}</Link>)}</nav></div>
  <p className={styles.note}>Packaging and courier charges are not included. Product availability and commercial terms are subject to confirmation.</p>
  <nav className={styles.cityDirectory} aria-label="Major Indian cities on Google Maps">
    <h3><MapPin size={16} aria-hidden="true"/> Major Indian Cities</h3>
    <p>Select a city to open its reference locality on Google Maps.</p>
    <ul>{cities.map(city=><li key={city.slug}><a href={pinMap(city)} target="_blank" rel="noopener noreferrer" title={city.place+', '+city.state+' · PIN '+city.pin} aria-label={'Open '+city.name+' — '+city.place+' on Google Maps (new tab)'}>{city.name}<span aria-hidden="true">↗</span></a></li>)}</ul>
    <p className={styles.cityDisclaimer}>Location references only, not VG Naturals branch addresses. Delivery feasibility is confirmed on enquiry.</p>
  </nav>
  </div>
 </footer>;
}
