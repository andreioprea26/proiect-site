import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { atelier } from "../../_components/atelier";
import { AtelierLinks } from "../../_components/atelier-links";

export default async function AtelierPage({ params }: { params: Promise<{ categorie: string }> }) {
  const { categorie } = await params;
  const category = atelier.find((item) => item.slug === categorie);
  if (!category) notFound();
  return <main className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
    <Link href="/shop" className="text-emerald-900 underline">Înapoi la catalog</Link>
    <h1 className="my-5 text-5xl">{category.title}</h1>
    <Link href={`/categories/${categorie}`} className="mb-6 inline-block text-emerald-900 underline">Vezi produsele și prețurile</Link>
    <AtelierLinks />
    {category.groups.map((group) => <section key={group.title} className="mt-12">
      <h2 className="mb-5 text-3xl">{group.title}</h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {group.photos.map((id, i) => <div key={id} className="relative aspect-square rounded-lg bg-[#eee8df]">
          <Image src={`/atelier/${id}.webp`} alt={`${category.title} · ${group.title}, fotografia ${i+1}`} fill sizes="(max-width: 640px) 95vw, (max-width: 1024px) 45vw, 380px" className="object-contain" />
        </div>)}
      </div>
    </section>)}
  </main>;
}
