'use client';

import {useEffect,useRef,useState,type ReactNode} from 'react';
import {ChevronLeft,ChevronRight} from 'lucide-react';

export default function JournalCarousel({id,count,children}:{id:string;count:number;children:ReactNode}){
 const track=useRef<HTMLDivElement>(null);
 const [view,setView]=useState({first:1,last:1,prev:false,next:false});
 useEffect(()=>{
  const el=track.current;if(!el)return;
  const sync=()=>{
   const bounds=el.getBoundingClientRect();
   const visible=Array.from(el.children).map((card,i)=>({i,rect:card.getBoundingClientRect()})).filter(({rect})=>rect.left>=bounds.left-2&&rect.right<=bounds.right+2);
   const first=visible[0]?.i??0,last=visible.at(-1)?.i??first;
   const next={first:first+1,last:last+1,prev:el.scrollLeft>2,next:el.scrollLeft+el.clientWidth<el.scrollWidth-2};
   setView(old=>old.first===next.first&&old.last===next.last&&old.prev===next.prev&&old.next===next.next?old:next);
  };
  sync();el.addEventListener('scroll',sync,{passive:true});
  const ro=typeof ResizeObserver!=='undefined'?new ResizeObserver(sync):null;ro?.observe(el);window.addEventListener('resize',sync);
  return()=>{el.removeEventListener('scroll',sync);ro?.disconnect();window.removeEventListener('resize',sync)};
 },[count]);
 function move(direction:number){
  const el=track.current;if(!el)return;
  const card=el.firstElementChild as HTMLElement|null;if(!card)return;
  const gap=parseFloat(getComputedStyle(el).columnGap)||0;
  const step=card.getBoundingClientRect().width+gap;
  el.scrollBy({left:direction*step,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
 }
 return <div className="journal-carousel mt-6" data-journal-carousel="true" data-article-count={count}>
  <div className="journal-carousel-toolbar">
   <p className="text-sm font-medium text-[#44543d]">{count} {count===1?'article':'articles'} {count>1&&<span className="journal-carousel-hint">· Swipe or use the arrows</span>}</p>
   {count>1&&<div className="journal-carousel-actions">
    <span className="text-xs tabular-nums text-[#44543d]" aria-live="polite">{view.first===view.last?view.first:view.first+'–'+view.last} / {count}</span>
    <button type="button" aria-label="Previous articles" aria-controls={id} disabled={!view.prev} onClick={()=>move(-1)}><ChevronLeft size={20} aria-hidden="true"/></button>
    <button type="button" aria-label="Next articles" aria-controls={id} disabled={!view.next} onClick={()=>move(1)}><ChevronRight size={20} aria-hidden="true"/></button>
   </div>}
  </div>
  <div ref={track} id={id} className="journal-carousel-track" role="region" aria-label="Scrollable botanical articles" tabIndex={0} onKeyDown={e=>{if(e.target!==e.currentTarget)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1);}}}>{children}</div>
 </div>;
}
