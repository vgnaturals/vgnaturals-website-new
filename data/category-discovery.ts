import {categories,products} from './products.ts';
import {cities,type City} from './cities.ts';

export const categorySlug=(name:string)=>name.toLowerCase().replaceAll(' ','-');
export const categoryCityPath=(city:City,category:string)=>'/india/'+city.slug+'/category/'+categorySlug(category);
export const findCategory=(slug:string)=>categories.find(c=>categorySlug(c)===slug);
export const categoryProducts=(category:string)=>products.filter(p=>p.category===category);
const menuRoots=new Set(['','products','categories','industries','bulk-supply','coming-soon','contract-farming','about','catalogue','blog','contact','botanicals','sourcing-guide']);
export function showCategoryDiscovery(pathname:string){
 const [root='']=pathname.split('/').filter(Boolean);
 return menuRoots.has(root);
}
export function orderedCategories(pathname:string){
 const [root,slug]=pathname.split('/').filter(Boolean);
 const preferred=root==='categories'?findCategory(slug||''):root==='products'?products.find(p=>p.slug===slug)?.category:undefined;
 return preferred?[preferred,...categories.filter(c=>c!==preferred)]:categories;
}
export function categoryCityParams(){
 return cities.flatMap(city=>categories.map(category=>({city:city.slug,category:categorySlug(category)})));
}
