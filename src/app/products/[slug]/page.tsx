import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { getCategory } from "@/data/categories";
import { getProduct, products, relatedProducts } from "@/data/products";
import { ProductGallery } from "@/components/ProductGallery";
import { AddToEnquiry } from "@/components/AddToEnquiry";
import { ProductCard } from "@/components/ProductCard";
import { equipmentLabels, muscleLabels } from "@/data/gym-classification";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  return p ? { title: p.name, description: p.short, openGraph: { images: p.lowRes ? [] : [p.images[0]] } } : {};
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const cat = getCategory(p.category);
  const related = relatedProducts(p);

  return (
    <>
      <div className="container-x pt-28 sm:pt-32">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-ink/60">
          <Link href="/catalog" className="hover:text-brand">Catalog</Link>
          <ChevronRight size={14} />
          <Link href={`/catalog/${p.category}`} className="hover:text-brand">{cat?.name}</Link>
          <ChevronRight size={14} />
          <span className="text-ink">{p.name}</span>
        </nav>

        <div className="mt-6 grid gap-10 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ProductGallery product={p} />
          </div>
          <div className="lg:col-span-5">
            <span className="eyebrow text-brand">{cat?.name}</span>
            <h1 className="display-md mt-2">{p.name}</h1>
            <p className="mt-4 text-lg text-ink/75">{p.description}</p>

            {p.gym?.status === "classified" && <dl className="mt-5 space-y-2 text-sm">
              <div className="flex flex-wrap gap-x-3">
                <dt className="font-semibold">Equipment type</dt>
                <dd><Link href={`/catalog/gym-equipment?equipment=${p.gym.equipmentType}`}
                  className="text-brand underline underline-offset-4">{equipmentLabels[p.gym.equipmentType]}</Link></dd>
              </div>
              {p.gym.muscleGroups.length > 0 && <div className="flex flex-wrap gap-x-3">
                <dt className="font-semibold">Training focus</dt>
                <dd>{p.gym.muscleGroups.map(group => muscleLabels[group]).join(", ")}</dd>
              </div>}
            </dl>}

            <dl className="mt-8 divide-y divide-ink/10 rounded-2xl bg-white ring-1 ring-ink/5">
              {(p.specs?.length
                ? p.specs
                : [
                    { label: "Specifications", value: "Provided with quotation" },
                    { label: "Dimensions", value: "Provided with quotation" },
                    { label: "Materials", value: "Provided with quotation" },
                    { label: "Variations", value: "Ask us about available options" },
                  ]
              ).map((s) => (
                <div key={s.label} className="flex justify-between gap-4 px-5 py-3">
                  <dt className="font-semibold">{s.label}</dt>
                  <dd className="text-right text-ink/70">{s.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <AddToEnquiry slug={p.slug} variant="solid" className="!min-h-[52px] !px-6 !text-lg" />
              <Link href="/enquiry" className="btn btn-dark">
                View Enquiry List
              </Link>
            </div>
          </div>
        </div>
      </div>

      <section className="bg-white py-16">
        <div className="container-x">
          <h2 className="display-md">You may also like</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => (
              <ProductCard key={r.slug} product={r} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
