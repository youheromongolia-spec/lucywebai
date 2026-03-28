export default function HomeHero() {
  return (
    <section className="min-h-screen bg-ocean flex items-center relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-8">
        <h1 className="font-serif text-[clamp(2.5rem,10vw,92px)] leading-none tracking-[-2px] text-sand">
          Lucy Gray R
        </h1>
        <p className="font-serif text-4xl text-moss-soft mt-4">Creative AI Studio</p>
        <div className="max-w-md mt-16">
          <p className="text-sand text-lg leading-relaxed">
            Бид зүгээр AI зураг үүсгэдэггүй.<br />
            Брэндийнхээ мөн чанарыг ойлгож, түүнд зориулсан өндөр түвшний визуал систем бүтээдэг студи.
          </p>
          <a
            href="/shop"
            className="mt-10 inline-block border border-sand/70 hover:border-sand px-10 py-5 text-sm tracking-widest text-sand transition-colors"
          >
            SHOP VISUAL SYSTEMS
          </a>
        </div>
      </div>
      {/* subtle floating gallery hint */}
      <div className="absolute bottom-12 right-12 text-xs text-moss-soft tracking-widest">
        Scroll to discover
      </div>
    </section>
  );
}
