import FlowingGallery from "@/components/FlowingGallery";
import { galleryItems } from "@/lib/gallery-data";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-sand text-ink">
      {/* header */}
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
          <Link
            href="/"
            className="font-serif text-lg tracking-[0.04em] text-ocean md:text-xl"
          >
            Lucy Gray R
          </Link>

          <nav className="flex items-center gap-5 text-[11px] uppercase tracking-[0.2em] text-ocean md:gap-7">
            <Link href="/shop">Shop</Link>
            <Link href="/workshop">AI Workshop</Link>
            <Link href="/work-with-us">Work With Us</Link>
            <Link href="/qa">Q&amp;A</Link>
            <Link href="/login">Login</Link>
          </nav>
        </div>
      </header>

      {/* hero */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
          <p className="mb-4 text-[11px] uppercase tracking-[0.24em] text-moss">
            Creative AI Studio • Ulaanbaatar
          </p>

          <h1 className="max-w-4xl font-serif text-4xl leading-[1.05] text-ocean md:text-7xl">
            High-end AI visuals with
            <br />
            human instinct.
          </h1>

          <p className="mt-6 max-w-2xl text-sm leading-7 text-ink/75 md:text-base">
            We see the soul of the brand. AI is only the tool we use to reveal it.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/work-with-us"
              className="rounded-full border border-ocean bg-ocean px-5 py-3 text-[11px] uppercase tracking-[0.18em] text-sand transition hover:opacity-90"
            >
              Work With Us
            </Link>
            <Link
              href="/shop"
              className="rounded-full border border-line px-5 py-3 text-[11px] uppercase tracking-[0.18em] text-ocean transition hover:border-ocean"
            >
              Shop
            </Link>
          </div>
        </div>
      </section>

      {/* ai disclaimer */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-4 py-4 md:px-6">
          <p className="text-[10px] uppercase tracking-[0.22em] text-ink/55">
            All images on this site were created using AI, directed by human taste.
          </p>
        </div>
      </section>

      {/* image-first long gallery */}
      <FlowingGallery items={galleryItems} />

      {/* positioning copy */}
      <section className="border-y border-line">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 md:grid-cols-12 md:px-6">
          <div className="md:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.22em] text-moss">
              Studio Positioning
            </p>
          </div>

          <div className="md:col-span-8">
            <p className="max-w-3xl text-lg leading-9 text-ocean md:text-2xl">
              Lucy Gray R goes beyond simple AI image generation, delivering visual systems
              that reflect a brand’s identity with precision, mood, and organic elegance.
            </p>

            <p className="mt-8 max-w-2xl text-sm leading-7 text-ink/70 md:text-base">
              Unlike generic AI-first services, we work like a design studio: understanding
              the brand essence first, then shaping AI visuals around that emotional core.
            </p>
          </div>
        </div>
      </section>

      {/* closing cta */}
      <section>
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-6 md:py-28">
          <div className="max-w-3xl">
            <p className="mb-4 text-[11px] uppercase tracking-[0.22em] text-moss">
              Build With Lucy
            </p>

            <h2 className="font-serif text-3xl leading-tight text-ocean md:text-5xl">
              Work with us?
            </h2>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-ink/72 md:text-base">
              Campaign visuals, AI prompt systems, brand worlds, and editorial-grade image
              direction for brands that want more than polished noise.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/work-with-us"
                className="rounded-full border border-ocean bg-ocean px-5 py-3 text-[11px] uppercase tracking-[0.18em] text-sand"
              >
                Start a Project
              </Link>

              <Link
                href="/workshop"
                className="rounded-full border border-line px-5 py-3 text-[11px] uppercase tracking-[0.18em] text-ocean"
              >
                Join Workshop
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
