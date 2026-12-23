'use client';
import {useState} from 'react';
type Props={videoId:string;title:string;thumbnail:string;thumbnailAlt:string;width?:number;height?:number};
export default function JournalVideoPlayer({videoId,title,thumbnail,thumbnailAlt,width,height}:Props){
 const [playing,setPlaying]=useState(false);
 const isLandscape=Boolean(width && height && width>height);
 const frameClass=isLandscape
  ? 'mt-5 mx-auto w-full max-w-[720px] aspect-video rounded-2xl overflow-hidden bg-[#f4f6ef] border border-green-100 shadow-sm'
  : 'mt-5 mx-auto w-full max-w-[350px] aspect-[9/16] rounded-2xl overflow-hidden bg-[#f4f6ef] border border-green-100 shadow-sm';
 const iw=isLandscape?(width||1200):350;
 const ih=isLandscape?(height||675):622;
 return <div className={frameClass}>
 {playing ? <iframe src={'https://www.youtube-nocookie.com/embed/'+encodeURIComponent(videoId)+'?autoplay=1&playsinline=1&rel=0'} title={title} className="w-full h-full" width={iw} height={ih} referrerPolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen/> :
 <button type="button" onClick={()=>setPlaying(true)} aria-label={'Play video: '+title} className="relative block w-full h-full cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-800">
 <img src={thumbnail} alt={thumbnailAlt} width={iw} height={ih} loading="lazy" decoding="async" className={isLandscape?'w-full h-full object-cover':'w-full h-full object-contain'}/>
 <span aria-hidden="true" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/95 text-green-900 shadow-lg px-6 py-4 text-xl font-bold">▶</span>
 <span className="absolute bottom-0 left-0 right-0 bg-white/95 p-2.5 text-sm text-green-900 font-semibold">Play video · YouTube (loads on click)</span></button>}
 </div>;
}
