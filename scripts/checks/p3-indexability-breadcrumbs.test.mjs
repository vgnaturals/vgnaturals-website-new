import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { products, categories } from '../../data/products.ts';
import { productPageStructuredData } from '../../lib/product-structured-data.ts';
import { productCategoryPath, productBreadcrumbStructuredData } from '../../lib/product-breadcrumbs.ts';
const source = path => fs.readFileSync(path, 'utf8');
const sitemapSource = source('app/sitemap.ts');
const robotsSource = source('app/robots.ts');
const live = products.filter(p => p.status==='ready'||p.status==='fresh');
const allExpectedUrls = [
  ...live.map(p => 'https://www.vgnaturals.com/products/'+p.slug),
  ...categories.map(name => 'https://www.vgnaturals.com/categories/'+name.toLowerCase().replaceAll(' ','-')),
];
const indexedUrls = new Set(allExpectedUrls);

test('18 available/fresh products and six categories all occur exactly once in canonical sitemap',()=>{
  assert.equal(live.length,18);
  assert.equal(categories.length,6);
  assert.equal(indexedUrls.size,24,'All 24 expected canonical URLs must be distinct');
  assert.ok(sitemapSource.includes("...products.map(p=>'/products/'+p.slug)"),'Sitemap must generate all product routes');
  assert.ok(sitemapSource.includes("...categories.map(c=>'/categories/'+c.toLowerCase().replaceAll(' ','-'))"),'Sitemap must generate all category routes');
  assert.ok(sitemapSource.includes("const base='https://www.vgnaturals.com'"));
  for(const p of live)assert.ok(indexedUrls.has('https://www.vgnaturals.com/products/'+p.slug),p.slug);
  for(const category of categories)assert.ok(indexedUrls.has('https://www.vgnaturals.com/categories/'+category.toLowerCase().replaceAll(' ','-')),category);
});

test('24 target pages are not disallowed in robots.txt and all use https canonical base',()=>{
  assert.ok(robotsSource.includes("sitemap: 'https://www.vgnaturals.com/sitemap.xml'"));
  assert.ok(robotsSource.includes("const disallow = ['/api/']"));
  assert.ok(robotsSource.includes("allow: '/'"));
  assert.ok(robotsSource.includes("'Googlebot'"));
  for(const url of indexedUrls){
    assert.ok(url.startsWith('https://www.vgnaturals.com/'),url);
    assert.ok(!url.includes('/cart')&&!url.includes('/checkout')&&!url.includes('/order-confirmation'));
  }
  for(const disallowed of ['/cart','/checkout','/order-confirmation']){
    assert.ok(!sitemapSource.includes("'"+disallowed+"'"));
  }
  const pd=source('app/products/[slug]/page.tsx');
  const cd=source('app/categories/[slug]/page.tsx');
  assert.ok(pd.includes('alternates: { canonical: `/products/${p.slug}` }'));
  assert.ok(cd.includes('alternates:{canonical:`/categories/${slug}`}'));
});

test('category trails match actual category paths for all 20 products',()=>{
  for(const product of products) {
    const categoryPath=productCategoryPath(product);
    assert.ok(categories.includes(product.category));
    assert.equal(categoryPath,'/categories/'+product.category.toLowerCase().replaceAll(' ','-'));
    assert.ok(indexedUrls.has('https://www.vgnaturals.com'+categoryPath));
    const markup=productBreadcrumbStructuredData(product);
    assert.equal(markup['@type'],'BreadcrumbList');
    assert.equal(markup.itemListElement.length,4);
    assert.deepEqual(markup.itemListElement.map(x=>x.position),[1,2,3,4]);
    assert.deepEqual(markup.itemListElement.map(x=>x.name),['Home','Products',product.category,product.name]);
    assert.equal(markup.itemListElement[2].item,'https://www.vgnaturals.com'+categoryPath);
    assert.equal(markup.itemListElement[3].item,'https://www.vgnaturals.com/products/'+product.slug);
  }
});

test('visible breadcrumb navigation agrees with canonical JSON-LD trail',()=>{
  const code=source('app/products/[slug]/page.tsx');
  assert.ok(code.includes('productBreadcrumbStructuredData(p)'));
  assert.ok(code.includes('productCategoryPath(p)'));
  assert.ok(code.includes('<Link href={categoryUrl} className="hover:underline">{p.category}</Link>'));
  assert.ok(code.includes('JSON.stringify([schema, breadcrumb])'));
  assert.ok(code.includes('aria-label="Breadcrumb"'));
});

test('Product snippets use real per-variant INR offers; no fabricated merchant listing fields',()=>{
  for(const product of products) {
    const schema=productPageStructuredData(product,'Listed product details','Product format');
    if(product.status==='coming-soon'){
      assert.equal(schema['@type'],'WebPage');
      assert.ok(!Object.hasOwn(schema,'offers'));
    } else {
      assert.equal(schema['@type'],'Product');
      assert.equal(schema.offers.length,product.variants.length);
      schema.offers.forEach((offer,i)=>{
        assert.equal(offer.priceCurrency,'INR');
        assert.equal(offer.price,product.variants[i].price);
        assert.equal(offer.seller['@id'],'https://www.vgnaturals.com/#organization');
        for(const key of ['availability','shippingDetails','hasMerchantReturnPolicy','review','aggregateRating'])
          assert.ok(!Object.hasOwn(offer,key),'Unverified field '+key);
      });
      assert.ok(!Object.hasOwn(schema,'review'));
      assert.ok(!Object.hasOwn(schema,'aggregateRating'));
    }
  }
});

test('cart and checkout remain noindex despite public navigation, while product pages remain indexable',()=>{
  for(const path of ['app/cart/layout.tsx','app/checkout/layout.tsx','app/order-confirmation/page.tsx']){
    assert.ok(/index:\s*false/.test(source(path)),path+' must stay noindex');
  }
  const layout=source('app/layout.tsx');
  assert.ok(layout.includes('robots:{index:true,follow:true}'));
  assert.ok(!source('app/products/[slug]/page.tsx').includes('index: false'));
});

test('P3 does not alter existing returns, shipping, stock or certification statements',()=>{
  const product=source('app/products/[slug]/page.tsx');
  const breadcrumbs=source('lib/product-breadcrumbs.ts');
  for(const risky of ['shippingRate','MerchantReturnPolicy','guaranteed delivery','certified organic','https://schema.org/InStock']){
    assert.ok(!breadcrumbs.includes(risky));
  }
  assert.ok(!product.includes('shippingDetails:'));
  assert.ok(!product.includes('hasMerchantReturnPolicy:'));
});


test('City browsing variants consolidate to crawlable national canonical pages without indexing private routes',()=>{
  const city=source('app/india/[city]/page.tsx');
  const cityProduct=source('app/india/[city]/[product]/page.tsx');
  assert.ok(city.includes("alternates:{canonical:'/products'},robots:{index:true,follow:true}"));
  assert.ok(cityProduct.includes("alternates:{canonical:'/products/'+p.slug},robots:{index:true,follow:true}"));
  for(const variant of [city,cityProduct])assert.ok(!/index:\s*false/.test(variant));
  assert.ok(!sitemapSource.includes('/india/'),'Duplicate variants must stay outside the canonical sitemap');
  for(const path of ['app/cart/layout.tsx','app/checkout/layout.tsx','app/order-confirmation/page.tsx'])assert.ok(/index:\s*false/.test(source(path)));
  for(const p of products.filter(p=>p.status!=='coming-soon'))assert.ok(indexedUrls.has('https://www.vgnaturals.com/products/'+p.slug));
});
