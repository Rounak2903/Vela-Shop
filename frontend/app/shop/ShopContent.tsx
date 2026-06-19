"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { api } from "../../lib/api";
import ProductCard from "../../components/ProductCard";

const CATEGORIES = ["All", "Outerwear", "Dresses", "Tops", "Bottoms"];

export default function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const activeCategory = searchParams.get("category") || "All";

  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api
      .getProducts(activeCategory !== "All" ? { category: activeCategory } : undefined)
      .then(setProducts)
      .finally(() => setLoading(false));
  }, [activeCategory]);

  function setCategory(cat: string) {
    if (cat === "All") router.push("/shop");
    else router.push(`/shop?category=${encodeURIComponent(cat)}`);
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-16 md:px-10">
      <div className="mb-10">
        <p className="font-body text-xs uppercase tracking-widest2 text-gold">The Collection</p>
        <h1 className="mt-2 font-display text-4xl text-ivory md:text-5xl">Shop All</h1>
      </div>

      <div className="mb-10 flex flex-wrap gap-x-8 gap-y-3 border-b border-hairline pb-6">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`gold-thread font-body text-xs uppercase tracking-widest2 transition-colors ${
              activeCategory === cat ? "active text-ivory" : "text-muted hover:text-ivory"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="aspect-[4/5] animate-pulse bg-panel" />
          ))}
        </div>
      ) : products.length === 0 ? (
        <p className="py-20 text-center font-body text-sm text-muted">
          Nothing here yet — check back soon for new pieces in this edit.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
