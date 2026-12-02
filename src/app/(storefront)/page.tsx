import Image from "next/image";
import { AtelierCategories } from "./_components/atelier-links";
import type { Metadata } from "next";
import Link from "next/link";

import { getPublicHomepageBlocks, type HomepageBlock } from "@/lib/homepage/server";
import { getStorefrontHomeData } from "@/lib/storefront/catalog";

import { ProductGrid } from "./_components/product-grid";
import { TaxonomyGrid } from "./_components/taxonomy-grid";

type HomePageProps = { searchParams: Promise<{ logout?: string | string[] }> };

export const metadata: Metadata = {
  description: "Descoperă produse handmade, unicate și creații realizate la comandă în România.",
  alternates: { canonical: "/" },
};

export default async function Home({ searchParams }: HomePageProps) {
  const [{ logout }, { products, categories, collections }, blocks] = await Promise.all([
    searchParams,
    getStorefrontHomeData(),
    getPublicHomepageBlocks(),
  ]);
  const heroIsActive = blocks.some((block) => block.slot === "hero" && block.isActive);

  return (
    <main>
      {!heroIsActive ? <h1 className="sr-only">Brand Handmade</h1> : null}
      {logout === "error" ? <p className="mx-auto mt-5 max-w-7xl rounded-xl bg-red-50 p-3 text-sm text-red-800" role="alert">Deconectarea nu a putut fi finalizată. Încearcă din nou.</p> : null}
      {blocks.filter((block) => block.isActive).map((block) => {
        if (block.slot === "hero") return <HeroBlock block={block} key={block.slot} />;
        if (block.slot === "categories") return <StandardSection block={block} key={block.slot} sectionId="home-categories"><AtelierCategories /><TaxonomyGrid items={categories.slice(0, 6)} kind="categories" /></StandardSection>;
        if (block.slot === "products") return <StandardSection block={block} key={block.slot} sectionId="home-products" tinted><ProductGrid products={products} /></StandardSection>;
        if (block.slot === "collections" && collections.length === 0) return null;
        if (block.slot === "collections") return <StandardSection block={block} key={block.slot} sectionId="home-collections"><TaxonomyGrid items={collections.slice(0, 6)} kind="collections" /></StandardSection>;
        return <PromoBlock block={block} key={block.slot} />;
      })}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8"><h2 className="text-3xl">Despre atelier</h2><p className="mt-4 max-w-xl leading-7">În atelier pregătim broșe, cercei și seturi. În fotografii poți descoperi detaliile pieselor și felul în care broșele se așază pe rever.</p></section>
    </main>
  );
}

function HeroBlock({ block }: { block: HomepageBlock }) {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-12 sm:px-8 lg:grid-cols-[.9fr_1.1fr] lg:py-20" data-homepage-slot="hero">
      <div>
        <p className="text-sm uppercase tracking-[.2em] text-emerald-900">{block.eyebrow ?? "Din atelier"}</p>
        <h1 className="my-6 max-w-xl text-5xl leading-[1.07] sm:text-6xl">{block.title === "Obiecte handmade pentru gesturi care rămân." ? "Creații handmade, pentru tine și pentru cei dragi" : block.title}</h1>
        {block.isConfigured && block.subtitle ? <p className="mb-6 max-w-lg leading-7">{block.subtitle}</p> : null}
        <Link href="/shop" className="inline-block rounded-full bg-emerald-950 px-7 py-3 font-semibold text-white hover:bg-emerald-800">Explorează catalogul</Link>
        {block.ctaLabel && block.ctaHref && block.ctaHref !== "/shop" ? <Link className="ml-4 underline" href={block.ctaHref}>{block.ctaLabel}</Link> : null}
      </div>
      <div className="relative aspect-video overflow-hidden rounded-xl bg-[#eee8df]">
        <Image src="/atelier/3.webp" alt="Broșă în formă de brad, cu detalii roșii și verzi, pe o creangă" fill preload sizes="(max-width: 1024px) 95vw, 640px" className="object-contain" />
      </div>
    </section>
  );
}

function StandardSection({ block, children, sectionId, tinted = false }: { block: HomepageBlock; children: React.ReactNode; sectionId: string; tinted?: boolean }) {
  const content = <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8" aria-labelledby={sectionId}><div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div>{block.eyebrow ? <p className="text-sm font-semibold text-emerald-800">{block.eyebrow}</p> : null}<h2 className="mt-2 text-3xl font-semibold tracking-tight" id={sectionId}>{block.title}</h2>{block.subtitle ? <p className="mt-3 max-w-2xl text-stone-600">{block.subtitle}</p> : null}</div>{block.ctaLabel && block.ctaHref ? <Link className="font-semibold text-emerald-900 hover:underline" href={block.ctaHref}>{block.ctaLabel} →</Link> : null}</div>{children}</div>;
  return tinted ? <section className="border-y border-stone-200 bg-amber-50/70" data-homepage-slot={block.slot}>{content}</section> : <section data-homepage-slot={block.slot}>{content}</section>;
}

function PromoBlock({ block }: { block: HomepageBlock }) {
  return <section className="border-y border-emerald-900/10 bg-emerald-950 text-white" data-homepage-slot="promo"><div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-14 sm:px-8 lg:flex-row lg:items-center"><div>{block.eyebrow ? <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-300">{block.eyebrow}</p> : null}<h2 className="mt-2 text-3xl font-semibold">{block.title}</h2>{block.subtitle ? <p className="mt-3 max-w-2xl text-emerald-100/80">{block.subtitle}</p> : null}</div>{block.ctaLabel && block.ctaHref ? <Link className="rounded-full bg-white px-6 py-3 font-semibold text-emerald-950" href={block.ctaHref}>{block.ctaLabel}</Link> : null}</div></section>;
}
