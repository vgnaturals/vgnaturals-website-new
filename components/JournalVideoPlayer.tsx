'use client';
import {useState} from 'react';
type Props={videoId:string;title:string;thumbnail:string;thumbnailAlt:string};
export default function JournalVideoPlayer({videoId,title,thumbnail,thumbnailAlt}:Props){
 const [playing,setPlaying]=useState(false);
 return <div className="mt-5 mx-auto w-full max-w-[350px] aspect-[9/16] rounded-2xl overflow-hidden bg-[#f4f6ef] border border-green-100">
 {playing ? <iframe src={'https://www.youtube-nocookie.com/embed/'+encodeURIComponent(videoId)+'?autoplay=1&playsinline=1'} title={title} className="w-full h-full" width={350} height={622} referrerPolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen/> :
 <button type="button" onClick={()=>setPlaying(true)} aria-label={'Play video: '+title} className="relative block w-full h-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-800">
 <img src={thumbnail} alt={thumbnailAlt} loading="lazy" decoding="async" className="w-full h-full object-contain"/>
 <span aria-hidden="true" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white text-green-900 shadow-lg px-6 py-4 text-xl font-bold">▶</span>
 <span className="absolute bottom-0 left-0 right-0 bg-white p-3 text-green-900 font-semibold">Play video · YouTube</span></button>}
 </div>;
}
