"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { api, formatINR } from "../../../lib/api";
import { useCart } from "../../../context/CartContext";
import { useAuth } from "../../../context/AuthContext";

export default function ProductDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { addItem } = useCart();
  const { user } = useAuth();

  const [product, setProduct] = useState<any>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "adding" | "added" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    api.getProduct(id as string).then((p) => {
      setProduct(p);
      const sizes = p.sizes ? p.sizes.split(",") : [];
      if (sizes.length) setSelectedSize(sizes[0]);
    });
  }, [id]);

  async function handleAddToCart() {
    if (!user) {
      router.push("/login");
      return;
    }
    setStatus("adding");
    setErrorMsg("");
    try {
      await addItem(product.id, selectedSize || undefined, 1);
      setStatus("added");
      setTimeout(() => setStatus("idle"), 2000);
    } catch (err: any) {
      setStatus("error");
      setErrorMsg(err.message || "Could not add to bag");
    }
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-24 md:px-10">
        <div className="grid gap-10 md:grid-cols-2">
          <div className="aspect-[4/5] animate-pulse bg-panel" />
          <div className="space-y-4">
            <div className="h-4 w-24 animate-pulse bg-panel" />
            <div className="h-10 w-3/4 animate-pulse bg-panel" />
            <div className="h-4 w-32 animate-pulse bg-panel" />
          </div>
        </div>
      </div>
    );
  }

  const onSale = product.compare_at_price && product.compare_at_price > product.price;
  const sizes: string[] = product.sizes ? product.sizes.split(",") : [];

  return (
    <div className="mx-auto max-w-7xl px-6 py-16 md:px-10">
      <Link href="/shop" className="gold-thread font-body text-xs uppercase tracking-widest2 text-muted">
        ← Back to shop
      </Link>

      <div className="mt-8 grid gap-12 md:grid-cols-2">
        <div className="relative aspect-[4/5] overflow-hidden bg-panel">
          <Image src={product.image_url} alt={product.name} fill className="object-cover" priority />
          {product.is_new === 1 && (
            <span className="absolute left-4 top-4 bg-ink/80 px-3 py-1.5 font-body text-[10px] uppercase tracking-widest2 text-gold">
              New
            </span>
          )}
        </div>

        <div className="md:max-w-md">
          <p className="font-body text-xs uppercase tracking-widest2 text-gold">{product.category}</p>
          <h1 className="mt-2 font-display text-4xl leading-tight text-ivory">{product.name}</h1>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="font-body text-xl text-ivory">{formatINR(product.price)}</span>
            {onSale && (
              <span className="font-body text-sm text-muted line-through">
                {formatINR(product.compare_at_price)}
              </span>
            )}
          </div>

          <p className="mt-6 font-body text-sm leading-relaxed text-muted">{product.description}</p>

          {product.fabric && (
            <p className="mt-4 font-body text-xs uppercase tracking-widest2 text-muted">
              Fabric — <span className="text-ivory">{product.fabric}</span>
            </p>
          )}

          {sizes.length > 0 && (
            <div className="mt-8">
              <p className="font-body text-xs uppercase tracking-widest2 text-muted">Size</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`border px-4 py-2 font-body text-xs uppercase tracking-wide transition-colors ${
                      selectedSize === s
                        ? "border-gold bg-gold text-ink"
                        : "border-hairline text-muted hover:border-gold hover:text-ivory"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={handleAddToCart}
            disabled={status === "adding"}
            className="mt-9 w-full border border-gold py-3.5 font-body text-xs uppercase tracking-widest2 text-gold transition-colors hover:bg-gold hover:text-ink disabled:opacity-60"
          >
            {status === "adding"
              ? "Adding…"
              : status === "added"
              ? "Added to bag ✓"
              : "Add to bag"}
          </button>

          {status === "error" && (
            <p className="mt-3 font-body text-xs text-wine">{errorMsg}</p>
          )}

          <p className="mt-4 font-body text-xs text-muted">
            {product.stock > 0 ? `Only ${product.stock} left in this size run.` : "Currently out of stock."}
          </p>
        </div>
      </div>
    </div>
  );
}
