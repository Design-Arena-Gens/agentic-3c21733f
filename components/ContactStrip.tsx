import { PhoneIcon } from "./icons/PhoneIcon";
import { WhatsappIcon } from "./icons/WhatsappIcon";
import { ClockIcon } from "./icons/ClockIcon";
import { TruckIcon } from "./icons/TruckIcon";

export function ContactStrip() {
  return (
    <div className="w-full bg-dark text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 text-sm md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <PhoneIcon className="h-5 w-5 text-primary" />
          <span className="font-semibold">Call / WhatsApp: +91 8568963936</span>
        </div>
        <div className="flex flex-wrap items-center gap-6 text-white/80">
          <div className="flex items-center gap-2">
            <WhatsappIcon className="h-4 w-4 text-accent" />
            <span>Instant Order Support</span>
          </div>
          <div className="flex items-center gap-2">
            <TruckIcon className="h-4 w-4 text-accent" />
            <span>Free Home Delivery</span>
          </div>
          <div className="flex items-center gap-2">
            <ClockIcon className="h-4 w-4 text-accent" />
            <span>Store Timing: 10 AM - 9 PM (Sunday Open)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
