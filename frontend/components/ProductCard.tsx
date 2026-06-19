"use client";

import Link from "next/link";
import Image from "next/image";
import { formatINR } from "../lib/api";

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  compare_at_price?: number | null;
  image_url: string;
  is_new: number;
};

export default function ProductCard({
  product,
  size = "default",
}: {
  product: Product;
  size?: "default" | "large";
}) {
  const onSale = product.compare_at_price && product.compare_at_price > product.price;

  return (
    <Link href={`/product/${product.id}`} className="group block">
      <div
        className={`relative overflow-hidden bg-panel ${
          size === "large" ? "aspect-[3/4]" : "aspect-[4/5]"
        }`}
      >
        <Image
          src={product.image_url}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        {product.is_new === 1 && (
          <span className="absolute left-3 top-3 bg-ink/80 px-2 py-1 font-body text-[10px] uppercase tracking-widest2 text-gold">
            New
          </span>
        )}
        {onSale && (
          <span className="absolute right-3 top-3 bg-wine px-2 py-1 font-body text-[10px] uppercase tracking-widest2 text-ivory">
            Sale
          </span>
        )}
        <div className="absolute inset-x-0 bottom-0 translate-y-full bg-ink/90 px-4 py-2.5 text-center font-body text-xs uppercase tracking-widest2 text-ivory transition-transform duration-300 group-hover:translate-y-0">
          View piece
        </div>
      </div>
      <div className="mt-3 flex items-start justify-between gap-2">
        <div>
          <p className="font-body text-[11px] uppercase tracking-widest2 text-muted">{product.category}</p>
          <p className="mt-1 font-display text-lg leading-tight text-ivory">{product.name}</p>
        </div>
        <div className="shrink-0 text-right">
          <p className="font-body text-sm text-ivory">{formatINR(product.price)}</p>
          {onSale && (
            <p className="font-body text-xs text-muted line-through">
              {formatINR(product.compare_at_price as number)}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
