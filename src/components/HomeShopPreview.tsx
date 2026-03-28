import Image from "next/image";

const products = [
  {
    title: "Full AI Prompts Bundle",
    desc: "Lucy Gray R-ийн AI visual systems-д зориулсан бүх prompt, reference, workflow багц.",
    img: "/images/gallery/beauty-0.jpg",
    href: "/products/full-ai-prompts-bundle",
  },
  {
    title: "1400 Carousel Bundle",
    desc: "Instagram, Facebook-д зориулсан 1400+ AI visual carousel, editable template.",
    img: "/images/gallery/campaign-grid.jpg",
    href: "/products/1400-carousel-bundle",
  },
  {
    title: "Ready-made AI Images",
    desc: "Брэндийн хэрэгцээнд шууд ашиглах боломжтой, curated AI visuals.",
    img: "/images/gallery/lux-1.jpg",
    href: "/products/ready-made-ai-images",
  },
];

export default function HomeShopPreview() {
  return (
    <section className="bg-[var(--sand)] py-24 px-4">
      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {products.map((product) => (
          <a
            key={product.title}
            href={product.href}
            className="group rounded-2xl border border-[var(--line)] bg-white/80 hover:shadow-lg transition-shadow flex flex-col overflow-hidden"
            tabIndex={0}
            aria-label={product.title}
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src={product.img}
                alt={product.title}
                fill
                className="object-cover w-full h-full group-hover:scale-[1.03] transition-transform duration-200"
                sizes="(max-width: 768px) 100vw, 33vw"
                priority
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <h3 className="font-serif text-lg text-[var(--ocean)] mb-2 group-hover:underline">
                {product.title}
              </h3>
              <p className="text-[var(--moss)] text-sm mb-2 flex-1">
                {product.desc}
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
