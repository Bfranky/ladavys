"use client";

import { Home, Images, MessageCircle, Package, PhoneCall } from "lucide-react";
import { waLink } from "@/lib/whatsapp";

export function MobileDock() {
  const orderHref = waLink(
    "Hello La Davys Venture, I would like to place an order."
  );

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="fixed bottom-4 left-1/2 z-40 flex w-[calc(100%-32px)] max-w-md -translate-x-1/2 items-center justify-between rounded-full border border-cream/60 bg-cream/85 px-3 py-2 shadow-float backdrop-blur-md lg:hidden"
    >
      <a
        href="#home"
        aria-label="Home"
        className="flex min-h-[44px] min-w-[44px] flex-col items-center justify-center rounded-full text-forest/80 hover:text-forest"
      >
        <Home className="h-5 w-5" aria-hidden="true" />
        <span className="text-[10px] font-medium">Home</span>
      </a>

      <a
        href="#products"
        aria-label="Products"
        className="flex min-h-[44px] min-w-[44px] flex-col items-center justify-center rounded-full text-forest/80 hover:text-forest"
      >
        <Package className="h-5 w-5" aria-hidden="true" />
        <span className="text-[10px] font-medium">Products</span>
      </a>

      <a
        href={orderHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Order on WhatsApp"
        className="flex min-h-[50px] items-center gap-1.5 rounded-full bg-yolk px-4 font-bold text-forest shadow-float transition-transform active:scale-95"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span className="text-xs">Order</span>
      </a>

      <a
        href="#gallery"
        aria-label="Gallery"
        className="flex min-h-[44px] min-w-[44px] flex-col items-center justify-center rounded-full text-forest/80 hover:text-forest"
      >
        <Images className="h-5 w-5" aria-hidden="true" />
        <span className="text-[10px] font-medium">Gallery</span>
      </a>

      <a
        href="#contact"
        aria-label="Contact"
        className="flex min-h-[44px] min-w-[44px] flex-col items-center justify-center rounded-full text-forest/80 hover:text-forest"
      >
        <PhoneCall className="h-5 w-5" aria-hidden="true" />
        <span className="text-[10px] font-medium">Contact</span>
      </a>
    </nav>
  );
}
