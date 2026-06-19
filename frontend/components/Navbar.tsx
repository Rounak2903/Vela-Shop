"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const CATEGORIES = ["Outerwear", "Dresses", "Tops", "Bottoms"];

export default function Navbar() {
  const { user, logout } = useAuth();
  const { itemCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-ink/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        {/* Mobile menu toggle */}
        <button
          className="text-ivory md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M4 6h16M4 12h16M4 18h16" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
        </button>

        <Link href="/" className="font-display text-2xl font-semibold tracking-[0.15em] text-ivory">
          VELA
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat}
              href={`/shop?category=${encodeURIComponent(cat)}`}
              className="gold-thread font-body text-xs uppercase tracking-widest2 text-muted transition-colors hover:text-ivory"
            >
              {cat}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          {user ? (
            <div className="hidden items-center gap-4 md:flex">
              <span className="font-body text-xs uppercase tracking-wide text-muted">
                Hi, {user.name.split(" ")[0]}
              </span>
              <button
                onClick={logout}
                className="gold-thread font-body text-xs uppercase tracking-widest2 text-muted hover:text-ivory"
              >
                Sign out
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="gold-thread hidden font-body text-xs uppercase tracking-widest2 text-muted hover:text-ivory md:inline"
            >
              Account
            </Link>
          )}

          <Link href="/cart" className="relative text-ivory" aria-label="Cart">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path
                d="M6 7h12l-1 12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2L6 7Z"
                strokeWidth="1.3"
                strokeLinejoin="round"
              />
              <path d="M9 7V5a3 3 0 0 1 6 0v2" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
            {itemCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-[10px] font-semibold text-ink">
                {itemCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-1 border-t border-hairline px-6 py-4 md:hidden">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat}
              href={`/shop?category=${encodeURIComponent(cat)}`}
              className="py-2 font-body text-sm uppercase tracking-widest2 text-muted hover:text-ivory"
              onClick={() => setMenuOpen(false)}
            >
              {cat}
            </Link>
          ))}
          <Link
            href={user ? "/" : "/login"}
            className="py-2 font-body text-sm uppercase tracking-widest2 text-muted hover:text-ivory"
            onClick={() => {
              if (user) logout();
              setMenuOpen(false);
            }}
          >
            {user ? "Sign out" : "Account"}
          </Link>
        </nav>
      )}
    </header>
  );
}
