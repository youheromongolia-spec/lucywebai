import FlowingGallery from "@/components/FlowingGallery";
import { galleryItems } from "@/lib/gallery-data";
import WorkWithUsForm from "@/components/WorkWithUsForm";
import HomeShopPreview from "@/components/HomeShopPreview";
import GalleryCopyBlock from "@/components/GalleryCopyBlock";
import HomeStudioCopyBlock from "@/components/HomeStudioCopyBlock";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--sand)]/80 backdrop-blur-md backdrop-saturate-150 transition-all">
      <div className="relative mx-auto h-20 w-[min(1440px,calc(100%-32px))]">
        {/* Left: menu */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 z-20">
              <button
                aria-label="Open menu"
                type="button"
                className="flex h-10 w-10 appearance-none flex-col items-center justify-center gap-1.5 bg-transparent p-0 border-0 shadow-none outline-none ring-0 rounded-none"
              >
                <span className="block h-[2px] w-5 bg-[var(--ink)]" />
                <span className="block h-[2px] w-5 bg-[var(--ink)]" />
                <span className="block h-[2px] w-5 bg-[var(--ink)]" />
              </button>
            </div>

        {/* Center: logo */}
        <Link
          href="/"
          className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-3 whitespace-nowrap"
        >
          <Image
            src="/images/logo.png"
            alt="Lucy Gray R logo"
            width={128}
            height={128}
            className="h-32 w-auto object-contain"
            priority
          />
          <span className="font-serif text-2xl font-medium tracking-[0.04em] text-[var(--ink)]">
            Lucy Gray R
          </span>
        </Link>

        {/* Right: nav */}
        <nav
          className="absolute right-0 top-1/2 flex -translate-y-1/2 items-center gap-4"
          aria-label="Utility navigation"
        >
          <Link
            href="/login"
            className="text-[0.72rem] uppercase tracking-[0.16em] text-[var(--ink)]/80 transition hover:text-[var(--moss)]"
          >
            Нэвтрэх
          </Link>
          <Link
            href="/my-page"
            className="hidden md:inline-block text-[0.72rem] uppercase tracking-[0.16em] text-[var(--ink)]/80 transition hover:text-[var(--moss)]"
          >
            Профайл
          </Link>
          <Link
            href="/cart"
            className="text-[0.72rem] uppercase tracking-[0.16em] text-[var(--ink)]/80 transition hover:text-[var(--moss)]"
          >
            Сагс
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-sand text-ink">
      <Header />

      {/* Short Hero */}
        <section className="min-h-screen bg-[var(--ocean)] flex items-center relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-8">
            <h1 className="font-serif text-[64px] md:text-[92px] leading-none tracking-[-2px] text-[var(--sand)]">
              Lucy Gray R
            </h1>
            <p className="font-serif text-2xl md:text-4xl text-[var(--moss-soft)] mt-4">Creative AI Studio</p>
            <div className="max-w-md mt-16">
              <p className="text-[var(--sand)] text-lg leading-relaxed">
                Бид зүгээр AI зураг үүсгэдэггүй.<br />
                Брэндийнхээ мөн чанарыг ойлгож, түүнд зориулсан өндөр түвшний визуал систем бүтээдэг студи.
              </p>
              <a
                href="/shop"
                className="mt-10 inline-block border border-[var(--sand)]/70 hover:border-[var(--sand)] px-10 py-5 text-sm tracking-widest text-[var(--sand)] transition-colors"
              >
                SHOP VISUAL SYSTEMS
              </a>
            </div>
          </div>
          {/* subtle floating gallery hint */}
          <div className="absolute bottom-12 right-12 text-xs text-[var(--moss-soft)] tracking-widest">Scroll to discover</div>
        </section>

      {/* AI Disclaimer */}
      <section>
        <div className="mx-auto max-w-7xl px-4 py-2 md:px-6">
          <p className="text-[10px] uppercase tracking-[0.22em] text-ink/55 text-center">
            Энэхүү вэбсайт дахь бүх дүрслэлийг Хиймэл оюун ухаанаар (AI) урлав
          </p>
        </div>
      </section>


      {/* Long Flowing Gallery with Studio Intro Copy Block */}
      <div className="relative">
        <FlowingGallery items={galleryItems} />
        <HomeStudioCopyBlock />
        <GalleryCopyBlock />
      </div>

      {/* Shop Preview Section */}
      <HomeShopPreview />

      {/* Studio Positioning Text Block */}
      <section className="border-y border-line">
        <div className="mx-auto max-w-5xl px-4 py-16 md:px-6 md:py-24 text-center">
          <h2 className="font-serif text-2xl md:text-4xl text-ocean mb-6">Studio Positioning</h2>
          <p className="mx-auto max-w-2xl text-lg text-ocean/90">
          Монгол брэндүүдэд зориулсан органик мэдрэмжтэй AI визуал, identity, content systems боловсруулдаг.
          Энэ бол зөвхөн AI зураг биш. Энэ бол брэндийн хэл, өнгө, мэдрэмжийг дүрслэх дизайн ажил.
          </p>
          <p className="mx-auto mt-6 max-w-xl text-sm text-ink/70">
            Энгийн AI-д төвлөрсөн үйлчилгээ биш, харин брэнд бүрийн мөн чанарыг ойлгож, түүний дагуу AI-г зөвхөн хэрэгсэл болгон ашиглаж, илүү органик, илүү мэдрэмжтэй, оновчтой болгож өгдөг дизайн студи.
          </p>
        </div>
      </section>

      {/*Хамтран ажиллах CTA/Form*/}
      <section>
        <div className="mx-auto max-w-2xl px-4 py-20 md:px-6 md:py-28">
          <h2 className="font-serif text-3xl md:text-5xl text-ocean mb-6">Хамтран ажиллах</h2>
          <p className="mb-8 text-sm text-ink/70 max-w-md">
            Төсөөллөө бодит болгох цаг боллоо. Яг одоо холбогдох.
          </p>
          <WorkWithUsForm />
        </div>
      </section>

      {/* Workshop Teaser Card */}
      <section className="py-16 px-4 flex justify-center">
        <div className="max-w-2xl w-full bg-[#F5F0E8] border border-[#E8D9C4] rounded-2xl shadow-md flex flex-col md:flex-row items-center gap-8 p-8">
          <div className="flex-1">
            <h3 className="font-serif text-2xl md:text-3xl text-ocean mb-2">AI Workshop by Lucy Gray R</h3>
            <p className="text-ink/80 mb-4">AI visual, persona, workflow, and creative techniques — practical, hands-on, and tailored for Mongolian brands and creators. Next session: <span className="font-semibold">2026 оны 4-р сар</span></p>
            <Link href="/workshop" className="inline-block bg-ocean text-white px-6 py-3 rounded-lg font-medium text-base shadow hover:bg-[#2E2D2A] transition">Дэлгэрэнгүй &gt;</Link>
          </div>
          <div className="hidden md:block flex-shrink-0">
            <img src="/images/gallery/mongolian-hee-large.png" alt="Workshop" className="w-40 h-40 object-contain rounded-xl opacity-90" />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
