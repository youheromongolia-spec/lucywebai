import Link from 'next/link';

export default function LegalPage() {
  return (
    <div className="bg-[#FDFCF8] text-[#243949] min-h-screen py-20">
      <div className="max-w-3xl mx-auto px-10">
        <div className="uppercase tracking-[0.2em] text-xs text-[#6F7C72] mb-6">LEGAL</div>
        <h1 className="heading-serif text-7xl tracking-[-0.05em] mb-16">Хууль эрх зүйн мэдээлэл</h1>

        <div className="grid gap-12">
          <Link href="/terms" className="group block border border-[#243949]/10 p-10 hover:border-[#4A5D4E] transition-colors">
            <div className="text-3xl heading-serif mb-4 group-hover:text-[#4A5D4E]">Үйлчилгээний нөхцөл</div>
            <p className="text-[#4A5D4E]">Lucy Gray R-ийн үйлчилгээг ашиглахад хүлээх нөхцөл, intellectual property, буцаалтын бодлого.</p>
          </Link>

          <Link href="/privacy" className="group block border border-[#243949]/10 p-10 hover:border-[#4A5D4E] transition-colors">
            <div className="text-3xl heading-serif mb-4 group-hover:text-[#4A5D4E]">Нууцлалын бодлого</div>
            <p className="text-[#4A5D4E]">Бид таны хувийн мэдээллийг хэрхэн цуглуулж, ашиглаж, хамгаалж байгаа тухай дэлгэрэнгүй мэдээлэл.</p>
          </Link>

          <Link href="/shipping" className="group block border border-[#243949]/10 p-10 hover:border-[#4A5D4E] transition-colors">
            <div className="text-3xl heading-serif mb-4 group-hover:text-[#4A5D4E]">Хүргэлт ба төлбөрийн нөхцөл</div>
            <p className="text-[#4A5D4E]">Цахим бүтээгдэхүүний хүргэлт, төлбөрийн арга, QPay болон бусад нөхцөл.</p>
          </Link>
        </div>

        <div className="mt-20 text-xs tracking-widest text-[#6F7C72] text-center">
          © 2026 Lucy Gray R Creative AI Studio • Ulaanbaatar, Mongolia
        </div>
      </div>
    </div>
  );
}