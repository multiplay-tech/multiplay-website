"use client";
import Image from "next/image";
import { useState } from "react";
import type { Product } from "@/data/products";
export function ProductGallery({product}:{product:Product}) {
  const [i,setI]=useState(0); const meta=product.imageMeta[i];
  return <div>
    <div className="grid min-h-[260px] place-items-center overflow-hidden rounded-[2rem] bg-white p-4 sm:min-h-[420px]">
      <Image src={meta.src} alt={product.name} width={meta.width} height={meta.height} priority sizes="(min-width:1024px) 55vw, 100vw"
        className="object-contain" style={{maxWidth:"100%",maxHeight:"620px",width:"auto",height:"auto"}}/>
    </div>
    {meta.lowRes && <p className="mt-2 text-sm text-ink/60">A small reference photo is available. Ask us for a clearer view.</p>}
    {product.imageMeta.length>1 && <div className="mt-3 flex flex-wrap gap-3">
      {product.imageMeta.map((m,idx)=><button key={m.src} type="button" onClick={()=>setI(idx)} aria-label={`Show image ${idx+1}`} aria-current={idx===i}
        className={`grid h-20 w-24 place-items-center overflow-hidden rounded-xl border-2 bg-white p-1 ${idx===i?"border-brand":"border-transparent opacity-70 hover:opacity-100"}`}>
        <Image src={m.src} alt="" width={m.width} height={m.height} sizes="96px" className="max-h-full max-w-full object-contain" style={{width:"auto",height:"auto"}}/>
      </button>)}
    </div>}
  </div>;
}
