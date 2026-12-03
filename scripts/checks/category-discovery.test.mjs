import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {categories,products} from '../../data/products.ts';
import {cities,pinMap} from '../../data/cities.ts';
import {categorySlug,categoryCityPath,categoryProducts,showCategoryDiscovery,orderedCategories,categoryCityParams} from '../../data/category-discovery.ts';
test('catalogue and all 120 city-category destinations use shared data',()=>{
 const paths=categoryCityParams().map(p=>'/india/'+p.city+'/category/'+p.category);
 assert.equal(paths.length,cities.length*categories.length);
 assert.equal(new Set(paths).size,paths.length);
 for(const c of categories){assert.deepEqual(categoryProducts(c),products.filter(p=>p.category===c));for(const city of cities){assert.ok(paths.includes(categoryCityPath(city,c)));assert.ok(pinMap(city).includes(city.pin));}}
});
test('main menu routes include discovery while sensitive and city routes exclude it',()=>{
 for(const p of ['/','/products','/categories','/industries','/bulk-supply','/coming-soon','/contract-farming','/about','/catalogue','/blog','/contact'])assert.ok(showCategoryDiscovery(p),p);
 for(const p of ['/cart','/checkout','/order-confirmation','/crm','/api','/privacy-policy','/india/gurgaon/category/hydrosols'])assert.ok(!showCategoryDiscovery(p),p);
 assert.equal(orderedCategories('/categories/hydrosols')[0],'Hydrosols');
 assert.equal(orderedCategories('/products/lemongrass-hydrosol')[0],'Hydrosols');
});
test('new category location navigation and purchase controls preserve existing route and inventory boundaries',()=>{
 const component=fs.readFileSync('components/CategoryDiscovery.tsx','utf8');
 const card=fs.readFileSync('components/ProductCard.tsx','utf8');
 const route=fs.readFileSync('app/india/[city]/category/[category]/page.tsx','utf8');
 assert.ok(component.includes('href={categoryCityPath(c,category)}'));
 assert.ok(component.includes('href={pinMap(c)}'));
 assert.ok(card.includes('discovery&&purchasable'));
 assert.ok(card.includes("p.status==='ready'&&!!variant"));
 assert.ok(card.includes("router.push('/checkout')"));
 assert.ok(route.includes("canonical:'/categories/'+slug"));
 assert.ok(!fs.readFileSync('app/sitemap.ts','utf8').includes('/india/'));
});
