import Image from "next/image";
import Link from "next/link";

const products = [
  {
    name: "AI Art Print",
    description: "Premium quality print of AI-generated artwork.",
    price: "₮49,000",
    image: "/images/gallery/beauty-0.jpg",
    href: "/products/ai-art-print",
  },
  {
    name: "Brand Identity Kit",
    description: "Custom AI-powered brand identity assets.",
    price: "₮199,000",
    image: "/images/gallery/lux-0.jpg",
    href: "/products/brand-identity-kit",
  },
  {
    name: "Content System",
    description: "AI-generated content system for your brand.",
    price: "₮299,000",
    image: "/images/gallery/beauty-1.jpg",
    href: "/products/content-system",
  },
];

export default function ShopPreview() {
  return (
    <section className="bg-white border-y border-line py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <h2 className="font-serif text-3xl md:text-5xl text-ocean mb-10 text-center">Shop Preview</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product) => (
            <Link
              key={product.name}
              href={product.href}
              className="group block rounded-xl border border-line bg-sand/60 shadow-sm hover:shadow-lg transition overflow-hidden"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-5">
                <h3 className="font-serif text-xl text-ocean mb-2 group-hover:underline">{product.name}</h3>
                <p className="text-sm text-ink/70 mb-3">{product.description}</p>
                <span className="font-semibold text-ink">{product.price}</span>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/shop" className="inline-block rounded-full border border-ocean px-6 py-2 font-medium text-ocean hover:bg-ocean hover:text-white transition">
            Дэлгүүр рүү очих
          </Link>
        </div>
      </div>
    </section>
  );
}
