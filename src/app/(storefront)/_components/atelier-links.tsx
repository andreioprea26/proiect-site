import Image from "next/image";
import Link from "next/link";
import { atelier } from "./atelier";

export function AtelierLinks() {
  return <nav aria-label="Gama atelierului" className="flex flex-wrap gap-3">
    {atelier.map(({ slug, title }) => <Link key={slug} href={`/categories/${slug}`} className="rounded-full border border-stone-400 px-5 py-2 text-emerald-950 hover:bg-white">{title}</Link>)}
  </nav>;
}

export function AtelierCategories() {
  return <div className="mb-8 grid grid-cols-3 gap-3 sm:gap-6">
    {atelier.map(({ slug, title, cover }) => <Link key={slug} href={`/categories/${slug}`} className="group">
      <div className="relative aspect-square bg-[#eee8df]"><Image src={`/atelier/${cover}.webp`} fill sizes="(max-width: 700px) 30vw, 360px" className="object-contain" alt="" /></div>
      <span className="mt-3 block font-serif text-xl text-emerald-950 group-hover:underline sm:text-3xl">{title} ↗</span>
    </Link>)}
  </div>;
}
