export default function HomePillars() {
  const pillars = [
    {
      title: "Brand Identity Visuals",
      desc: "Органик, luxury мэдрэмжтэй AI visual-уудыг брэндийн мөн чанарт нийцүүлэн бүтээдэг.",
    },
    {
      title: "Campaign & Content Systems",
      desc: "Контент, кампанит ажилд зориулсан цогц visual болон системийн шийдэл.",
    },
    {
      title: "AI Prompt Direction",
      desc: "AI-г зөвхөн хэрэгсэл биш, хүний мэдрэмж, брэндийн бодлоготой уялдуулан удирдана.",
    },
  ];
  return (
    <section className="bg-[var(--sand)] py-24 px-4">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {pillars.map((pillar) => (
          <div
            key={pillar.title}
            className="rounded-2xl border border-[var(--line)] bg-[var(--sand-warm)]/80 p-10 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-shadow"
          >
            <h3 className="font-serif text-xl md:text-2xl text-[var(--ocean)] mb-4 tracking-tight">
              {pillar.title}
            </h3>
            <p className="text-[var(--moss)] text-base leading-relaxed">
              {pillar.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
