import Image from "next/image";
import { ImageIcon } from "lucide-react";
import type { Product } from "@/data/products";
export function ProductMedia({product,src,sizes,priority,className=""}:{product:Product;src?:string;sizes:string;priority?:boolean;className?:string}) {
  const meta=product.imageMeta.find(m=>m.src===(src??product.images[0])) ?? product.imageMeta[0];
  return <div className={`relative grid place-items-center overflow-hidden bg-white p-3 ${className}`}>
    {meta.lowRes ? <div className="px-4 text-center text-sm text-ink/50"><ImageIcon className="mx-auto mb-2" aria-hidden/>Photo available on product page</div>
      : <Image src={meta.src} alt={product.name} width={meta.width} height={meta.height} sizes={sizes} priority={priority}
          className="object-contain" style={{maxWidth:"100%",maxHeight:"100%",width:"auto",height:"auto"}}/>}
  </div>;
}
