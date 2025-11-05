import Image from "next/image";

type Product = {
  name: string;
  description: string;
  price: string;
  image: string;
  badge?: string;
};

export function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group relative overflow-hidden rounded-3xl bg-white shadow-glow transition hover:-translate-y-2">
      <div className="relative h-72 overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        {product.badge ? (
          <span className="absolute left-4 top-4 rounded-full bg-primary px-4 py-1 text-xs font-semibold uppercase tracking-wider text-white shadow-lg">
            {product.badge}
          </span>
        ) : null}
      </div>
      <div className="space-y-3 p-6">
        <h3 className="font-display text-2xl text-dark">{product.name}</h3>
        <p className="text-sm text-dark/70">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-lg font-semibold text-primary">{product.price}</span>
          <a
            href="https://wa.me/918568963936?text=Hi%20Crazzy4!%20I%27m%20interested%20in%20your%20bags.%20Could%20you%20help%20me%20place%20an%20order%3F"
            className="rounded-full border border-dark/10 bg-dark px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-primary"
          >
            Order on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
