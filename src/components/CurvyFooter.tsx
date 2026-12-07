import { Egg } from "lucide-react";
import { BUSINESS } from "@/lib/data";

export function CurvyFooter() {
  return (
    <footer className="relative overflow-hidden bg-cream pt-4 text-cream lg:pl-[120px]">
      {/* Animated double-layer river wave */}
      <div className="relative w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          className="h-[110px] w-[110%] sm:h-[180px]"
          aria-hidden="true"
        >
          <path
            className="river-drift"
            fill="#F5B83D"
            fillOpacity="0.4"
            d="M0,96 C240,180 480,20 720,90 C960,160 1200,40 1440,110 L1440,220 L0,220 Z"
          />
          <path
            fill="#0B3B2E"
            d="M0,140 C220,70 460,200 720,130 C980,60 1220,190 1440,120 L1440,220 L0,220 Z"
          />
        </svg>
      </div>

      <div className="rounded-t-[48px] bg-forest pb-28 pt-6 sm:rounded-t-none lg:pb-12">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-yolk text-forest">
                  <Egg className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-display text-xl font-bold text-cream">
                  {BUSINESS.name}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-cream/80">
                Farm-direct fresh eggs, day-old chicks, live birds, processed
                chicken and livestock feed in Uyo, Akwa Ibom State.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-yolk">
                Quick Links
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-cream/85">
                <li>
                  <a href="#home" className="hover:underline">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:underline">
                    About
                  </a>
                </li>
                <li>
                  <a href="#products" className="hover:underline">
                    Products
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="hover:underline">
                    Gallery
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:underline">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-yolk">
                Contact
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-cream/85">
                <li>{BUSINESS.contactPerson}</li>
                <li>{BUSINESS.phone}</li>
                <li className="break-all">{BUSINESS.email}</li>
                <li>{BUSINESS.address}</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-yolk">
                Payments
              </h3>
              <p className="mt-3 text-sm text-cream/85">
                {BUSINESS.payments.join(" · ")}
              </p>
              <p className="mt-4 text-xs text-cream/65">
                Social links placeholder — ready for client handles.
              </p>
            </div>
          </div>

          {/* Bottom glass pill */}
          <div className="mt-10 flex flex-col items-center justify-between gap-2 rounded-full border border-cream/25 bg-cream/10 px-6 py-3.5 text-center text-xs text-cream/90 backdrop-blur-md sm:flex-row">
            <span>
              © {new Date().getFullYear()} {BUSINESS.name} · CAC{" "}
              {BUSINESS.cac} · Uyo, Akwa Ibom
            </span>
            <span className="text-yolk font-semibold">
              Website demo by nexus-digital
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
