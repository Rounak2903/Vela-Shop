import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-hairline">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-4 md:px-10">
        <div>
          <p className="font-display text-2xl tracking-[0.15em] text-ivory">VELA</p>
          <p className="mt-3 max-w-xs font-body text-sm leading-relaxed text-muted">
            Considered pieces, cut to last. Made in small batches, worn for years.
          </p>
        </div>

        <div>
          <p className="font-body text-xs uppercase tracking-widest2 text-gold">Shop</p>
          <ul className="mt-4 space-y-2 font-body text-sm text-muted">
            <li><Link href="/shop?category=Outerwear" className="gold-thread">Outerwear</Link></li>
            <li><Link href="/shop?category=Dresses" className="gold-thread">Dresses</Link></li>
            <li><Link href="/shop?category=Tops" className="gold-thread">Tops</Link></li>
            <li><Link href="/shop?category=Bottoms" className="gold-thread">Bottoms</Link></li>
          </ul>
        </div>

        <div>
          <p className="font-body text-xs uppercase tracking-widest2 text-gold">House</p>
          <ul className="mt-4 space-y-2 font-body text-sm text-muted">
            <li><span className="gold-thread cursor-default">Our Story</span></li>
            <li><span className="gold-thread cursor-default">Materials</span></li>
            <li><span className="gold-thread cursor-default">Care Guide</span></li>
          </ul>
        </div>

        <div>
          <p className="font-body text-xs uppercase tracking-widest2 text-gold">Stay in touch</p>
          <p className="mt-4 font-body text-sm text-muted">
            For early access to new arrivals and private sales.
          </p>
          <div className="mt-3 flex border-b border-hairline pb-2">
            <input
              type="email"
              placeholder="Your email"
              className="w-full bg-transparent font-body text-sm text-ivory placeholder:text-muted/60 focus:outline-none"
            />
            <button className="font-body text-xs uppercase tracking-widest2 text-gold hover:text-gold-light">
              Join
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-hairline px-6 py-6 text-center font-body text-xs uppercase tracking-widest2 text-muted/70 md:px-10">
        © {new Date().getFullYear()} VELA. All rights reserved.
      </div>
    </footer>
  );
}
