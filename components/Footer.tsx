import { InstagramIcon } from "./icons/InstagramIcon";
import { YoutubeIcon } from "./icons/YoutubeIcon";

export function Footer() {
  return (
    <footer className="bg-dark text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 md:flex-row md:justify-between">
        <div className="space-y-4">
          <div>
            <span className="font-display text-3xl text-primary">crazzy4</span>
            <p className="mt-2 text-sm text-white/70">
              Exclusive Ladies Bag Store • Shopping & Retail • Premium Collections
            </p>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://www.youtube.com/@crazzyfour6082/shorts"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-primary"
            >
              <YoutubeIcon className="h-5 w-5" />
              <span className="sr-only">YouTube</span>
            </a>
            <a
              href="https://www.instagram.com/crazzy4official"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-primary"
            >
              <InstagramIcon className="h-5 w-5" />
              <span className="sr-only">Instagram</span>
            </a>
          </div>
        </div>
        <div className="space-y-4 text-sm">
          <div>
            <h3 className="font-semibold uppercase tracking-[0.3em] text-xs text-primary">
              Contact
            </h3>
            <p className="mt-2">Call / WhatsApp: +91 8568963936</p>
            <p>Free Home Delivery Across India</p>
            <p>Timings: 10:00 AM - 9:00 PM (Sunday Open)</p>
          </div>
          <div>
            <h3 className="font-semibold uppercase tracking-[0.3em] text-xs text-primary">
              Visit Us
            </h3>
            <p className="mt-2">
              Discover new arrivals, luxe clutches, work-ready totes, and festive exclusives curated for every occasion.
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-white/60">
        © {new Date().getFullYear()} Crazzy4 Exclusive Ladies Bag Store. All rights reserved.
      </div>
    </footer>
  );
}
