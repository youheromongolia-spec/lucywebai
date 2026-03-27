"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type GalleryItem = {
  src: string;
  alt: string;
};

type FlowingGalleryProps = {
  items: GalleryItem[];
};

function chunkArray<T>(arr: T[], chunkCount: number) {
  const chunks: T[][] = Array.from({ length: chunkCount }, () => []);
  arr.forEach((item, index) => {
    chunks[index % chunkCount].push(item);
  });
  return chunks;
}

function FlowColumn({
  items,
  reverse = false,
  duration = 26,
}: {
  items: GalleryItem[];
  reverse?: boolean;
  duration?: number;
}) {
  const loopItems = [...items, ...items];

  return (
    <div className="relative h-[520px] overflow-hidden md:h-[720px]">
      <motion.div
        initial={{ y: reverse ? "-50%" : 0 }}
        animate={{ y: reverse ? 0 : "-50%" }}
        transition={{
          duration,
          repeat: Infinity,
          ease: "linear",
        }}
        className="flex flex-col gap-4"
      >
        {loopItems.map((item, index) => (
          <div
            key={`${item.src}-${index}`}
            className="relative overflow-hidden rounded-[24px] border border-line bg-white/40"
          >
            <div className="relative aspect-[3/4] w-full">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>
          </div>
        ))}
      </motion.div>

      <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-sand to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-sand to-transparent" />
    </div>
  );
}

export default function FlowingGallery({ items }: FlowingGalleryProps) {
  const desktopColumns = chunkArray(items, 4);
  const mobileColumns = chunkArray(items, 2);

  return (
    <section className="bg-sand">
      <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-16">
        <div className="mb-8 max-w-2xl">
          <p className="mb-3 text-xs uppercase tracking-[0.22em] text-moss">
            Selected Visual Worlds
          </p>
          <h2 className="font-serif text-3xl leading-tight text-ocean md:text-5xl">
            Зурагнууд амьсгалж байгаа юм шиг,
            <br />
            зөөлөн урсдаг байх ёстой.
          </h2>
        </div>

        {/* mobile */}
        <div className="grid grid-cols-2 gap-4 md:hidden">
          {mobileColumns.map((column, index) => (
            <FlowColumn
              key={`mobile-${index}`}
              items={column}
              reverse={index % 2 === 1}
              duration={22 + index * 4}
            />
          ))}
        </div>

        {/* desktop */}
        <div className="hidden grid-cols-4 gap-5 md:grid">
          {desktopColumns.map((column, index) => (
            <FlowColumn
              key={`desktop-${index}`}
              items={column}
              reverse={index % 2 === 1}
              duration={24 + index * 3}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
