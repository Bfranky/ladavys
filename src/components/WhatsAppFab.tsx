"use client";

import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/whatsapp";

export function WhatsAppFab() {
  const href = waLink(
    "Hello La Davys Venture, I would like to place an order."
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order on WhatsApp"
      className="wa-pulse fixed bottom-24 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-yolk text-forest shadow-float transition-transform hover:scale-105 active:scale-95 lg:bottom-7 lg:right-7"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
    </a>
  );
}
