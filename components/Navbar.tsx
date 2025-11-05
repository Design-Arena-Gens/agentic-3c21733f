const navigation = [
  { name: "Collections", href: "#collections" },
  { name: "Why Crazzy4", href: "#benefits" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "Order Now", href: "#order" }
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <a href="#top" className="font-display text-2xl text-primary">
          crazzy<span className="text-dark">4</span>
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium text-dark/70 md:flex">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="transition hover:text-primary"
            >
              {item.name}
            </a>
          ))}
        </nav>
        <a
          href="https://wa.me/918568963936?text=Hi%20Crazzy4!%20I%20want%20to%20order%20a%20ladies%20bag."
          className="hidden rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white shadow-lg transition hover:shadow-glow md:inline-flex"
        >
          Order on WhatsApp
        </a>
      </div>
    </header>
  );
}
