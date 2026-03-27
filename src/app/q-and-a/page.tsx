// app/q-and-a/page.tsx
'use client';


export default function QandAPage() {
  const faqs = [
    {
      q: "Анхан шатны хүн оролцож болох уу?",
      a: "Тийм. Бид анхан шатнаас эхлэн бүх түвшний оролцогчдод зориулсан практик сургалт явуулдаг."
    },
    {
      q: "Workshop-д ямар програм шаардлагатай вэ?",
      a: "Midjourney (paid), ChatGPT, Photoshop (зөвлөмжтэй). NanoBanana Pro болон бусад tool-уудыг заах болно."
    },
    {
      q: "Бүртгүүлсний дараа буцаалт хийх боломжтой юу?",
      a: "Workshop эхлэхээс 72 цагийн өмнө бүрэн буцаалт хийгдэнэ. Эхэлсний дараа хэсэгчилсэн буцаалт хийгдэнэ."
    }
  ];

  return (
    <div className="bg-[#FDFCF8] min-h-screen">
      <div className="max-w-screen-2xl mx-auto px-10 py-28">
        <div className="text-center mb-20">
          <div className="uppercase tracking-[0.2em] text-xs text-[#6F7C72]">FAQ</div>
          <h1 className="heading-serif text-7xl tracking-[-0.05em] mt-6">Түгээмэл асуултууд</h1>
        </div>

        <div className="max-w-3xl mx-auto space-y-12">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-[#243949]/10 pb-12">
              <h3 className="heading-serif text-3xl mb-6 leading-tight">{faq.q}</h3>
              <p className="text-[#4A5D4E] leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-20">
          <p className="text-[#6F7C72] mb-6">Өөр асуулт байна уу?</p>
          <a href="/work-with-us" className="inline-flex items-center justify-center tracking-widest font-light bg-[#243949] text-[#FDFCF8] hover:bg-[#2C3E50] px-8 py-4 text-base transition-colors">
            1:1 ЛАВЛАГАА ИЛГЭЭХ
          </a>
        </div>
      </div>
    </div>
  );
}
