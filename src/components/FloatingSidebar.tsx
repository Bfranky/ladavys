"use client";

import { useEffect, useState } from "react";
import {
  Egg,
  Home,
  Images,
  Info,
  Package,
  PhoneCall,
  Sparkles,
} from "lucide-react";
import { PHONE_HREF } from "@/lib/whatsapp";

const NAV_ITEMS = [
  { id: "home", label: "Home", icon: Home },
  { id: "about", label: "About", icon: Info },
  { id: "products", label: "Products", icon: Package },
  { id: "why-us", label: "Why Us", icon: Sparkles },
  { id: "gallery", label: "Gallery", icon: Images },
  { id: "contact", label: "Contact", icon: PhoneCall },
];

export function FloatingSidebar() {
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.05 }
    );

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-label="Section navigation"
      className="group fixed left-6 top-1/2 z-40 hidden w-[72px] -translate-y-1/2 flex-col items-center justify-between gap-4 overflow-hidden rounded-full border border-cream/50 bg-cream/75 p-3 shadow-float backdrop-blur-md transition-[width] duration-300 hover:w-[210px] hover:items-stretch lg:flex"
    >
      {/* Gold egg logo mark */}
      <a
        href="#home"
        className="flex items-center gap-3 px-1.5 py-1 text-forest"
        aria-label="La Davys Venture Home"
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-yolk text-forest">
          <Egg className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="whitespace-nowrap font-display text-sm font-bold opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          La Davys
        </span>
      </a>

      {/* Links */}
      <nav className="flex flex-col gap-1.5">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = activeId === id;
          return (
            <a
              key={id}
              href={`#${id}`}
              aria-label={label}
              className={`flex min-h-[44px] items-center gap-3 rounded-full px-1.5 transition-colors ${
                isActive
                  ? "bg-yolk font-bold text-forest"
                  : "text-forest/80 hover:bg-forest-tint hover:text-forest"
              }`}
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="whitespace-nowrap text-sm opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                {label}
              </span>
            </a>
          );
        })}
      </nav>

      {/* Bottom gold call button */}
      <a
        href={PHONE_HREF}
        aria-label="Call La Davys Venture"
        className="flex min-h-[44px] items-center gap-3 rounded-full bg-forest px-1.5 text-cream transition-transform hover:scale-[1.03]"
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-yolk text-forest">
          <PhoneCall className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="whitespace-nowrap text-sm font-semibold opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          Call Now
        </span>
      </a>
    </aside>
  );
}
