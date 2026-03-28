
import { notFound } from "next/navigation";
import Image from "next/image";
import { galleryItems } from "@/lib/gallery-data";

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = galleryItems.find(
    (item) => item.slug === params.slug
  );

  if (!product) return notFound();

  return (
    <main className="relative min-h-screen bg-[var(--sand)] text-[var(--ink)] overflow-hidden">
      <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center">
        <img
          src="/images/gallery/mongolian-hee-soft.png"
          alt="Mongolian pattern background"
          className="w-full max-w-5xl opacity-15 blur-sm select-none object-contain"
          aria-hidden="true"
        />
      </div>
      <div className="relative z-10 mx-auto max-w-3xl px-4 py-16 flex flex-col md:flex-row gap-12">
        <div className="flex-1 min-w-0">
          <div className="rounded-xl overflow-hidden border border-[var(--line)] bg-[var(--sand-warm)]/80 shadow-sm">
            <Image
              src={product.src}
              alt={product.alt}
              width={600}
              height={800}
              className="object-cover w-full h-auto"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
        <div className="flex-1 min-w-0 flex flex-col justify-center">
          <div className="text-xs text-[var(--muted)] mb-2">{product.category}</div>
          <h1 className="font-serif text-3xl md:text-4xl text-[var(--ocean)] mb-4">{product.caption}</h1>
          <div className="text-base text-[var(--ink)] mb-6">
            {/* Product description placeholder */}
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam euismod, urna eu tincidunt consectetur, nisi nisl aliquam nunc, eget aliquam massa.
          </div>
          <button className="px-6 py-3 rounded-full bg-[var(--ocean)] text-[var(--sand)] font-medium text-lg shadow hover:bg-[var(--moss)] transition-colors w-fit">Add to Cart</button>
        </div>
      </div>
    </main>
  );
}