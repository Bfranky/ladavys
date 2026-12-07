import { Banknote, CreditCard, Landmark } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";

const METHODS = [
  { icon: Banknote, name: "Cash" },
  { icon: CreditCard, name: "POS" },
  { icon: Landmark, name: "Bank Transfer" },
];

export function Payments() {
  return (
    <section className="py-16 sm:py-20 lg:pl-[112px]">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="rounded-[40px] bg-yolk-tint p-8 text-center shadow-float sm:p-12">
          <SectionHeading
            eyebrow="PAYMENT OPTIONS"
            title="Pay the way that suits you."
            centered
          />

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            {METHODS.map(({ icon: Icon, name }) => (
              <div
                key={name}
                className="inline-flex min-h-[54px] items-center gap-3 rounded-full bg-cream px-6 py-3 shadow-float"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-yolk text-forest">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="font-bold text-forest">{name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
