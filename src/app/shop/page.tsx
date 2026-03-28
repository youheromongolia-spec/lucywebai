
import Image from "next/image";
import { useState } from "react";
import { galleryItems } from "@/lib/gallery-data";

const categories = [
  "All",
  ...Array.from(new Set(galleryItems.map((item) => item.category)))
];


export default function ShopPage() {
  const [selected, setSelected] = useState("All");
  const filtered = selected === "All"
    ? galleryItems
    : galleryItems.filter((item) => item.category === selected);

  return (
    <main className="relative min-h-screen bg-[var(--sand)] text-[var(--ink)] overflow-hidden">
      {/* Background pattern */}
      <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center">
        <img
          src="/images/gallery/mongolian-hee-soft.png"
          alt="Mongolian pattern background"
          className="w-full max-w-5xl opacity-15 blur-sm select-none object-contain"
          aria-hidden="true"
        />
      </div>
      <div className="relative z-10 mx-auto max-w-6xl px-4 py-16">
        <h1 className="font-serif text-3xl md:text-5xl text-[var(--ocean)] mb-10">Shop</h1>
        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`px-4 py-2 rounded-full border border-[var(--line)] text-xs font-medium transition-all ${selected === cat ? 'bg-[var(--moss)] text-[var(--sand)] border-[var(--moss)]' : 'bg-[var(--sand-warm)] text-[var(--moss)] hover:border-[var(--moss)]'}`}
              onClick={() => setSelected(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {filtered.map(item => (
            <div key={item.src} className="rounded-xl overflow-hidden border border-[var(--line)] bg-[var(--sand-warm)]/80 shadow-sm hover:shadow-lg transition-shadow group">
              <Image
                src={item.src}
                alt={item.alt}
                width={400}
                height={540}
                className="object-cover w-full h-auto group-hover:scale-[1.03] transition-transform duration-200"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="p-4">
                <div className="text-xs text-[var(--muted)] mb-1">{item.category}</div>
                <div className="font-serif text-lg text-[var(--ocean)]">{item.caption}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}