import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { ContactStrip } from "@/components/ContactStrip";
import { SectionTitle } from "@/components/SectionTitle";
import { ProductCard } from "@/components/ProductCard";
import { Footer } from "@/components/Footer";

const highlightItems = [
  {
    title: "Handpicked Luxury",
    description:
      "Curated collections sourced from premium designers blending elegance, durability, and everyday comfort."
  },
  {
    title: "Style Consultants",
    description:
      "Message our stylists on WhatsApp for personalized recommendations that match your occasion and mood."
  },
  {
    title: "Same Day Dispatch",
    description:
      "Order before 5 PM for express dispatch with real-time tracking updates to your phone."
  }
];

const productCollection = [
  {
    name: "Velvet Royale Tote",
    description:
      "Structured silhouette with gold hardware, ideal for work-to-evening transitions.",
    price: "₹3,499",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80",
    badge: "Bestseller"
  },
  {
    name: "Monochrome Muse Satchel",
    description:
      "Modern geometry meets classic leather. Adjustable straps and multiple compartments.",
    price: "₹2,899",
    image:
      "https://images.unsplash.com/photo-1528838061093-5cb420ad6ab4?auto=format&fit=crop&w=800&q=80",
    badge: "Limited Edition"
  },
  {
    name: "Festive Glow Clutch",
    description:
      "Crystal-studded evening clutch with detachable chain for celebrations that shine.",
    price: "₹2,199",
    image:
      "https://images.unsplash.com/photo-1517451330947-7809dead78d0?auto=format&fit=crop&w=800&q=80"
  }
];

const testimonies = [
  {
    quote:
      "Crazzy4 makes gifting effortless! Their WhatsApp service guided me through colors and sizes. Delivered the same day!",
    name: "Sanya • Jaipur"
  },
  {
    quote:
      "The quality is unmatched. My office tote still looks brand new after months of daily use.",
    name: "Kavya • Delhi"
  },
  {
    quote:
      "Loved the festive clutch. Sparkling, sturdy, and exactly like the photos shared on Instagram.",
    name: "Meera • Mumbai"
  }
];

const steps = [
  {
    title: "Explore Collections",
    description:
      "Browse our curated edits below or ask for live catalog updates on WhatsApp.",
    number: "01"
  },
  {
    title: "Chat & Customize",
    description:
      "Share your preferences, outfit, or occasion. We will shortlist the perfect bag for you.",
    number: "02"
  },
  {
    title: "Order & Relax",
    description:
      "Seamless payments, COD on request, and tracked shipping with free home delivery.",
    number: "03"
  }
];

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen bg-light">
      <ContactStrip />
      <Navbar />
      <main className="mx-auto max-w-6xl px-4">
        <section className="grid gap-12 py-16 md:grid-cols-2 md:items-center">
          <div className="space-y-6">
            <span className="inline-flex items-center rounded-full bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-primary">
              Crazzy4 Exclusive Online 👜 Store
            </span>
            <h1 className="font-display text-4xl leading-tight text-dark md:text-6xl">
              Style That Speaks,
              <span className="text-primary"> Bags That Shine.</span>
            </h1>
            <p className="text-lg text-dark/75">
              Discover statement totes, luxe clutches, and everyday companions designed for the modern woman. Order instantly on WhatsApp and enjoy free home delivery across India.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="https://wa.me/918568963936?text=Hi%20Crazzy4!%20I%20would%20love%20to%20shop%20for%20a%20ladies%20bag.%20Please%20share%20your%20latest%20collection."
                className="inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white shadow-lg transition hover:shadow-glow"
              >
                Order on WhatsApp
              </a>
              <a
                href="tel:+918568963936"
                className="inline-flex items-center gap-2 rounded-full border border-dark/10 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-dark transition hover:border-primary hover:text-primary"
              >
                Call Now
              </a>
            </div>
            <div className="grid gap-6 rounded-3xl bg-white p-6 shadow-glow md:grid-cols-3">
              <div>
                <p className="text-3xl font-semibold text-primary">2500+</p>
                <p className="text-xs uppercase tracking-widest text-dark/60">
                  Happy Shoppers
                </p>
              </div>
              <div>
                <p className="text-3xl font-semibold text-primary">Same Day</p>
                <p className="text-xs uppercase tracking-widest text-dark/60">
                  Dispatch Promise
                </p>
              </div>
              <div>
                <p className="text-3xl font-semibold text-primary">100%</p>
                <p className="text-xs uppercase tracking-widest text-dark/60">
                  Free Delivery
                </p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -left-10 top-10 hidden h-72 w-72 rounded-full bg-accent/30 blur-3xl md:block" />
            <div className="relative overflow-hidden rounded-[40px]">
              <Image
                src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=950&q=80"
                alt="Crazzy4 Ladies Bag Collection"
                width={900}
                height={900}
                className="h-full w-full object-cover"
                priority
              />
            </div>
            <div className="absolute -bottom-12 left-1/2 w-64 -translate-x-1/2 rounded-3xl bg-white p-4 shadow-2xl">
              <p className="text-sm font-semibold text-dark">
                “Every bag tells a story of passion, detail, and effortless charm.”
              </p>
              <p className="mt-2 text-xs uppercase tracking-[0.2em] text-dark/50">
                Crazzy4 Stylists
              </p>
            </div>
          </div>
        </section>

        <section id="collections" className="space-y-10 py-20">
          <SectionTitle
            eyebrow="Curated Picks"
            title="Signature Collections Crafted for Every Mood"
            subtitle="From boardroom essentials to party-perfect clutches, explore the styles that our community loves the most."
          />
          <div className="grid gap-8 md:grid-cols-3">
            {productCollection.map((product) => (
              <ProductCard key={product.name} product={product} />
            ))}
          </div>
        </section>

        <section
          id="benefits"
          className="relative overflow-hidden rounded-[50px] bg-dark px-8 py-20 text-white"
        >
          <div className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-primary/20 to-transparent" />
          <div className="relative space-y-12">
            <SectionTitle
              eyebrow="Why Choose Crazzy4"
              title="Luxury Made Personal"
              subtitle="We celebrate individuality with limited drops, premium craftsmanship, and concierge-style service."
              align="left"
            />
            <div className="grid gap-10 md:grid-cols-3">
              {highlightItems.map((item) => (
                <div key={item.title} className="space-y-3">
                  <h3 className="font-display text-2xl">{item.title}</h3>
                  <p className="text-sm text-white/70">{item.description}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <div className="rounded-full border border-white/20 px-6 py-3 text-xs uppercase tracking-[0.3em]">
                Free Delivery
              </div>
              <div className="rounded-full border border-white/20 px-6 py-3 text-xs uppercase tracking-[0.3em]">
                Sunday Open
              </div>
              <div className="rounded-full border border-white/20 px-6 py-3 text-xs uppercase tracking-[0.3em]">
                10 AM - 9 PM
              </div>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="space-y-12 py-20">
          <SectionTitle
            eyebrow="How to Order"
            title="Shop in Three Effortless Steps"
            subtitle="Experience concierge-style assistance from your first chat to doorstep delivery."
          />
          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className="rounded-3xl border border-dark/10 bg-white p-8 shadow-glow"
              >
                <span className="text-sm font-semibold uppercase tracking-[0.35em] text-primary">
                  Step {step.number}
                </span>
                <h3 className="mt-4 font-display text-2xl text-dark">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm text-dark/70">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="testimonials" className="space-y-12 py-20">
          <SectionTitle
            eyebrow="Loved by Fashionistas"
            title="Voices of the Crazzy4 Community"
            subtitle="Our shoppers trust us for authentic quality, responsive styling advice, and hassle-free delivery."
          />
          <div className="grid gap-8 md:grid-cols-3">
            {testimonies.map((testimonial) => (
              <div
                key={testimonial.name}
                className="rounded-3xl border border-dark/10 bg-white p-8 shadow-glow"
              >
                <p className="text-sm text-dark/75">{testimonial.quote}</p>
                <p className="mt-6 text-xs uppercase tracking-[0.3em] text-primary">
                  {testimonial.name}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="order"
          className="relative overflow-hidden rounded-[50px] bg-gradient-to-br from-light via-white to-primary/10 py-20"
        >
          <div className="mx-auto flex max-w-4xl flex-col gap-10 px-6 text-center">
            <SectionTitle
              eyebrow="Ready to Shine?"
              title="DM “Crazzy4 Exclusive” on WhatsApp for Today’s Offers"
              subtitle="Need styling help? Share your outfit and we’ll craft a matching bag story. Express delivery, cash on delivery, and gift wrapping available."
            />
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="https://wa.me/918568963936?text=Hi%20Crazzy4!%20I%20am%20ready%20to%20order.%20Please%20share%20the%20latest%20offers."
                className="inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 text-sm font-semibold uppercase tracking-[0.3em] text-white shadow-lg transition hover:shadow-glow"
              >
                WhatsApp Us
              </a>
              <a
                href="tel:+918568963936"
                className="inline-flex items-center gap-3 rounded-full border border-dark/10 px-8 py-4 text-sm font-semibold uppercase tracking-[0.3em] text-dark transition hover:border-primary hover:text-primary"
              >
                Call +91 8568963936
              </a>
            </div>
            <p className="text-xs uppercase tracking-[0.3em] text-dark/60">
              Free Home Delivery • Easy Returns • Sunday Open
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
