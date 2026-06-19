"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { formatINR } from "../../lib/api";

export default function CartPage() {
  const { user, loading } = useAuth();
  const { items, subtotal, updateItem, removeItem, refreshing } = useCart();

  if (loading) return null;

  if (!user) {
    return (
      <div className="mx-auto max-w-md px-6 py-32 text-center md:px-10">
        <p className="font-display text-3xl text-ivory">Your bag is waiting.</p>
        <p className="mt-3 font-body text-sm text-muted">
          Sign in to view your bag and continue checkout.
        </p>
        <Link
          href="/login"
          className="mt-7 inline-block border border-gold px-7 py-3 font-body text-xs uppercase tracking-widest2 text-gold hover:bg-gold hover:text-ink"
        >
          Sign in
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-16 md:px-10">
      <h1 className="font-display text-4xl text-ivory">Your Bag</h1>

      {items.length === 0 && !refreshing ? (
        <div className="py-20 text-center">
          <p className="font-body text-sm text-muted">Your bag is empty.</p>
          <Link href="/shop" className="gold-thread mt-3 inline-block font-body text-xs uppercase tracking-widest2 text-gold">
            Continue shopping
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-12 md:grid-cols-3">
          <div className="space-y-6 md:col-span-2">
            {items.map((item) => (
              <div key={item.id} className="flex gap-4 border-b border-hairline pb-6">
                <Link href={`/product/${item.product.id}`} className="relative h-28 w-24 shrink-0 overflow-hidden bg-panel">
                  <Image src={item.product.image_url} alt={item.product.name} fill className="object-cover" />
                </Link>
                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex justify-between gap-3">
                    <div>
                      <Link href={`/product/${item.product.id}`} className="font-display text-lg text-ivory hover:text-gold">
                        {item.product.name}
                      </Link>
                      {item.size && (
                        <p className="font-body text-xs uppercase tracking-wide text-muted">Size {item.size}</p>
                      )}
                    </div>
                    <p className="shrink-0 font-body text-sm text-ivory">{formatINR(item.product.price * item.quantity)}</p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center border border-hairline">
                      <button
                        onClick={() => updateItem(item.id, item.quantity - 1)}
                        className="px-3 py-1 font-body text-sm text-muted hover:text-ivory"
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="px-3 font-body text-sm text-ivory">{item.quantity}</span>
                      <button
                        onClick={() => updateItem(item.id, item.quantity + 1)}
                        className="px-3 py-1 font-body text-sm text-muted hover:text-ivory"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="font-body text-xs uppercase tracking-widest2 text-muted hover:text-wine"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="h-fit border border-hairline p-6">
            <p className="font-body text-xs uppercase tracking-widest2 text-gold">Order Summary</p>
            <div className="mt-5 flex justify-between font-body text-sm text-muted">
              <span>Subtotal</span>
              <span className="text-ivory">{formatINR(subtotal)}</span>
            </div>
            <div className="mt-2 flex justify-between font-body text-sm text-muted">
              <span>Shipping</span>
              <span className="text-ivory">Complimentary</span>
            </div>
            <div className="mt-4 flex justify-between border-t border-hairline pt-4 font-body text-base text-ivory">
              <span>Total</span>
              <span>{formatINR(subtotal)}</span>
            </div>
            <button className="mt-6 w-full bg-gold py-3.5 font-body text-xs uppercase tracking-widest2 text-ink transition-colors hover:bg-gold-light">
              Checkout
            </button>
            <p className="mt-3 text-center font-body text-[11px] text-muted">
              Checkout is a demo flow — no payment will be taken.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
