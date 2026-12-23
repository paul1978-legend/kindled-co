"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();
  const onContact = pathname === "/contact";

  return (
    <footer className="border-t border-surface-line bg-ink">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">

        <p className="font-display font-bold text-parchment flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-ember inline-block" />
          Kindled&nbsp;Co
        </p>

        <div className="text-center">
          <p className="text-sm text-parchment-dim">
            Sunshine Coast, QLD &middot; one developer, real products
          </p>
          <p className="text-xs text-parchment-dim/70 mt-1">
            ABN 11 893 978 849 &middot;{" "}
            <a href="mailto:hello@kindledco.com.au" className="hover:text-parchment transition">
              hello@kindledco.com.au
            </a>
          </p>
        </div>

        <div className="flex items-center gap-6 text-sm">
          <Link href="/privacy" className="text-parchment-dim hover:text-parchment transition">
            Privacy
          </Link>
          {!onContact && (
            <Link href="/contact" className="text-gold hover:text-ember transition">
              Get in touch &rarr;
            </Link>
          )}
        </div>

      </div>
    </footer>
  );
}
