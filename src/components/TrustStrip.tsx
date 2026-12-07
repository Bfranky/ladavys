"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Building2, Calendar, MapPin, Wallet } from "lucide-react";

const TRUST_ITEMS = [
  { icon: Building2, title: "CAC Registered", sub: "Reg. No. 6918072" },
  { icon: Calendar, title: "Founded 2023", sub: "Steady farm supply" },
  { icon: MapPin, title: "Located in Uyo", sub: "Akwa Ibom State" },
  { icon: Wallet, title: "Flexible Payment", sub: "Cash, POS or Transfer" },
];

export function TrustStrip() {
  const shouldReduce = useReducedMotion();

  return (
    <div className="relative z-20 -mt-12 lg:pl-[112px]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="grid grid-cols-1 gap-4 rounded-card border border-yolk/40 bg-yolk-tint p-5 shadow-float sm:grid-cols-2 sm:p-7 lg:grid-cols-4"
        >
          {TRUST_ITEMS.map(({ icon: Icon, title, sub }) => (
            <div key={title} className="flex items-center gap-3.5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-yolk text-forest">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-bold text-forest">{title}</p>
                <p className="text-xs text-forest/80">{sub}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
