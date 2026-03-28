
import WorkWithUsForm from "@/components/WorkWithUsForm";

export default function WorkWithUsPage() {
  return (
    <main className="relative min-h-screen bg-ocean text-sand flex items-center justify-center px-4 py-16 overflow-hidden">
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <img
          src="/images/gallery/mongolian-hee-soft.png"
          alt="Mongolian pattern background"
          className="w-full max-w-5xl opacity-15 blur-sm select-none object-contain"
          aria-hidden="true"
        />
      </div>
      <div className="relative z-10 w-full max-w-md mx-auto">
        <h1 className="font-serif text-3xl md:text-5xl text-sand mb-8 text-center">Work With Us</h1>
        <div className="mb-8 rounded-xl bg-sand/90 text-ocean border border-line p-5 text-center font-medium">
          <div className="mb-1 text-base font-semibold">3-р сарын захиалга дүүрсэн.</div>
          4-р сарын захиалгын хүсэлт одоо авч байна.
        </div>
        <div className="bg-sand/80 rounded-xl border border-line p-6 shadow-lg">
          <WorkWithUsForm />
        </div>
      </div>
    </main>
  );
}