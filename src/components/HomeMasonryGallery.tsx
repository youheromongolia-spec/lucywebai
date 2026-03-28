import Image from "next/image";
import { galleryItems } from "@/lib/gallery-data";

export default function HomeMasonryGallery() {
  return (
    <section className="w-full min-h-screen bg-[var(--sand)] px-2 md:px-8 py-8">
      <div className="mx-auto max-w-screen-2xl">
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {galleryItems.map((item) => (
            <div
              key={item.src}
              className="relative mb-4 break-inside-avoid group overflow-hidden rounded-xl shadow-sm"
              tabIndex={0}
              aria-label={item.category + ': ' + item.caption}
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={600}
                height={800}
                className="w-full h-auto object-cover transition-transform duration-200 group-hover:scale-[1.035] group-focus:scale-[1.035]"
                sizes="(max-width: 768px) 100vw, 25vw"
                priority
              />
              {/* Overlay on hover/focus */}
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--ocean)]/60 to-transparent opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-opacity duration-200 flex flex-col justify-end">
                <div className="p-4">
                  <span className="inline-block px-3 py-1 rounded-full bg-[var(--sand)]/90 text-[var(--ocean)] text-xs font-medium tracking-widest mb-2">
                    {item.category}
                  </span>
                  <span className="block text-[var(--sand)] text-xs font-serif opacity-80">
                    {item.caption}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
