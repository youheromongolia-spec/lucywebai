export default function TermsPage() {
  return (
    <div className="bg-[var(--sand)] text-[var(--ocean)] min-h-screen py-20">
      <div className="max-w-3xl mx-auto px-10">
        <div className="uppercase tracking-[0.2em] text-xs text-[var(--muted)] mb-6">LEGAL</div>
        <h1 className="heading-serif text-6xl tracking-[-0.05em] mb-16">Үйлчилгээний нөхцөл</h1>

        <div className="prose prose-stone max-w-none text-[15px] leading-relaxed">
          <p className="mb-8">Lucy Gray R Creative AI Studio-ийн үйлчилгээг ашигласнаар та доорх нөхцөлүүдийг хүлээн зөвшөөрч байна.</p>

          <h2 className="heading-serif text-3xl mt-16 mb-6">1. Үйлчилгээний ерөнхий нөхцөл</h2>
          <p>Бид AI-г зөвхөн хэрэгсэл болгон ашиглаж, брэндийн мөн чанарыг гүнзгий ойлгож, органик, тансаг визуал шийдэл бүтээдэг. Бүх визуал нь human-directed байдаг.</p>

          <h2 className="heading-serif text-3xl mt-16 mb-6">2. Интеллектуал өмч</h2>
          <p>Таны брэндэд зориулж бүтээсэн visuals-ийн өмч танд харьяалагдана. Гэхдээ бидний бүтээсэн prompt system, methodology-ийн өмч Lucy Gray R-д харьяалагдана.</p>

          <h2 className="heading-serif text-3xl mt-16 mb-6">3. Буцаалт ба төлбөр</h2>
          <p>Workshop эхлэхээс 72 цагийн өмнө бүрэн буцаалт хийгдэнэ. Эхэлсний дараа хэсэгчилсэн буцаалт хийгдэнэ.</p>
        </div>

        <div className="mt-20 text-xs tracking-widest text-[var(--muted)] border-t border-[color:rgba(36,57,73,0.10)] pt-10">
          Сүүлийн шинэчлэлт: 2026 оны 3-р сар
        </div>
      </div>
    </div>
  );
}