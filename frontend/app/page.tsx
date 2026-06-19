import Image from "next/image";
import Link from "next/link";
import { api } from "../lib/api";
import ProductCard from "../components/ProductCard";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [newArrivals, outerwear] = await Promise.all([
    api.getProducts({ is_new: 1 }).catch(() => []),
    api.getProducts({ category: "Outerwear" }).catch(() => []),
  ]);

  const [heroFeature, ...rest] = newArrivals;

  return (
    <div>
      {/* Hero */}
      <section className="relative flex h-[88vh] min-h-[560px] items-end overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&q=80"
          alt="VELA autumn collection"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 md:px-10">
          <p className="fade-up font-body text-xs uppercase tracking-widest2 text-gold">
            The Autumn Edit — 01
          </p>
          <h1 className="fade-up mt-3 max-w-2xl font-display text-5xl leading-[1.05] text-ivory md:text-7xl">
            Worn quietly.
            <br />
            Remembered always.
          </h1>
          <p className="fade-up mt-5 max-w-md font-body text-sm leading-relaxed text-muted md:text-base">
            Nine pieces, cut from honest fabric, built to outlast every trend cycle they're sold alongside.
          </p>
          <Link
            href="/shop"
            className="fade-up mt-7 inline-block border border-gold px-7 py-3 font-body text-xs uppercase tracking-widest2 text-gold transition-colors hover:bg-gold hover:text-ink"
          >
            Enter the Shop
          </Link>
        </div>
      </section>

      {/* New Arrivals — asymmetric editorial spread */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="font-body text-xs uppercase tracking-widest2 text-gold">Just Landed</p>
            <h2 className="mt-2 font-display text-3xl text-ivory md:text-4xl">New Arrivals</h2>
          </div>
          <Link href="/shop" className="gold-thread hidden font-body text-xs uppercase tracking-widest2 text-muted md:inline">
            View all
          </Link>
        </div>

        {heroFeature && (
          <div className="grid gap-6 md:grid-cols-3">
            <div className="md:col-span-2">
              <ProductCard product={heroFeature} size="large" />
            </div>
            <div className="grid gap-6 sm:grid-cols-2 md:col-span-1 md:grid-cols-1">
              {rest.slice(0, 2).map((p: any) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

        {rest.length > 2 && (
          <div className="mt-6 grid grid-cols-2 gap-6 md:grid-cols-4">
            {rest.slice(2).map((p: any) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>

      {/* Editorial statement strip */}
      <section className="border-y border-hairline bg-panel">
        <div className="mx-auto max-w-5xl px-6 py-16 text-center md:px-10">
          <p className="font-display text-2xl italic leading-relaxed text-ivory md:text-3xl">
            "We don't chase seasons. We build wardrobes that survive them."
          </p>
          <p className="mt-4 font-body text-xs uppercase tracking-widest2 text-muted">
            — The VELA Atelier
          </p>
        </div>
      </section>

      {/* Outerwear category feature */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="mb-10">
          <p className="font-body text-xs uppercase tracking-widest2 text-gold">The Cold Edit</p>
          <h2 className="mt-2 font-display text-3xl text-ivory md:text-4xl">Outerwear</h2>
        </div>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {outerwear.slice(0, 4).map((p: any) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
