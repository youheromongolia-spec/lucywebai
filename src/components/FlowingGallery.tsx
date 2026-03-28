"use client";

import Image from "next/image";
import { motion, useAnimation } from "framer-motion";
import { useRef } from "react";
import type { GalleryItem } from "@/lib/gallery-data";

type FlowingGalleryProps = {
  items: GalleryItem[];
};

function GalleryCard({ item, index }: { item: GalleryItem; index: number }) {
  return (
    <div className="group relative overflow-hidden rounded-[22px] border border-line bg-white/60 flex items-end aspect-[3/4] w-[172px] md:w-[280px] shrink-0">
      <Image
        src={item.src}
        alt={item.alt}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
        sizes="(max-width: 768px) 50vw, 25vw"
        priority={index < 8}
      />
      <div className="absolute inset-0 bg-ocean/0 group-hover:bg-ocean/30 transition-all duration-300" />
      <div className="absolute left-0 bottom-0 w-full px-4 py-3 flex flex-col items-start pointer-events-none">
        <span className="text-xs font-medium text-sand bg-ocean/80 rounded px-2 py-0.5 mb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {item.category}
        </span>
        <span className="text-[11px] text-sand/90 bg-ocean/60 rounded px-2 py-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {item.caption}
        </span>
      </div>
    </div>
  );
}

export default function FlowingGallery({ items }: FlowingGalleryProps) {
  const columns = [[], [], [], []] as GalleryItem[][];
  // Distribute images evenly, no repeats, no dublicates
  const colCount = 4;
  const colLens = Array(colCount).fill(0);
  items.forEach((item) => {
    // Find the column with the least images so far
    const minCol = colLens.indexOf(Math.min(...colLens));
    columns[minCol].push(item);
    colLens[minCol]++;
  });

  const controlsArr = [useAnimation(), useAnimation(), useAnimation(), useAnimation()];
  const colRefs = [useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null)];

  return (
    <section className="bg-sand min-h-[100vh] flex flex-col justify-center">
      <div className="mx-auto w-full max-w-[1180px] px-2 md:px-8 py-8 md:py-16">
        <div className="mb-8 max-w-2xl">
          <p className="mb-3 text-xs uppercase tracking-[0.22em] text-moss">
            Selected Visual Worlds
          </p>
        </div>
        <div className="flex w-full gap-[14px] md:gap-[20px] overflow-x-auto min-h-[413px]">
          {columns.map((col, colIdx) => (
            <motion.div
              key={colIdx}
              ref={colRefs[colIdx]}
              animate={controlsArr[colIdx]}
              initial={{ x: 0 }}
              whileHover={{ x: 0 }}
              onMouseEnter={() => controlsArr[colIdx].stop()}
              onMouseLeave={() => controlsArr[colIdx].start({ x: [0, -(col.length * 300)] }, { duration: 40 + colIdx * 6, repeat: Infinity, ease: "linear" })}
              className="flex flex-row gap-[14px] md:gap-[20px] min-w-[172px] md:min-w-[280px]"
            >
              {col.map((item, i) => (
                <GalleryCard key={item.src + '-' + i} item={item} index={i} />
              ))}
            </motion.div>
          ))}
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="text-center">
            <div className="font-serif text-xl text-ocean mb-2">Brand Identity Visuals</div>
            <div className="text-sm text-ocean/70">Орчин үеийн брэндийн өнгө төрх, AI-д суурилсан дизайн систем.</div>
          </div>
          <div className="text-center">
            <div className="font-serif text-xl text-ocean mb-2">Campaign & Content Systems</div>
            <div className="text-sm text-ocean/70">Контент, кампанит ажлын AI визуал шийдэл, системчилсэн хандлага.</div>
          </div>
          <div className="text-center">
            <div className="font-serif text-xl text-ocean mb-2">AI Prompt Direction</div>
            <div className="text-sm text-ocean/70">AI prompt-ыг брэндийн зорилгод нийцүүлэн, бүтээлчээр удирдах.</div>
          </div>
        </div>
      </div>
    </section>
  );
}
