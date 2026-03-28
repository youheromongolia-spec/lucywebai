import Link from 'next/link';

export default function LegalPage() {
  return (
    <div className="bg-[var(--sand)] text-[var(--ocean)] min-h-screen py-20">
      <div className="max-w-3xl mx-auto px-10">
        <div className="uppercase tracking-[0.2em] text-xs text-[var(--muted)] mb-6">LEGAL</div>
        <h1 className="heading-serif text-7xl tracking-[-0.05em] mb-16">Хууль эрх зүйн мэдээлэл</h1>

        <div className="grid gap-12">
          <Link href="/terms" className="group block border border-[color:rgba(36,57,73,0.10)] p-10 hover:border-[var(--moss)] transition-colors">
            <div className="text-3xl heading-serif mb-4 group-hover:text-[var(--moss)]">Үйлчилгээний нөхцөл</div>
            <p className="text-[var(--moss)]">Lucy Gray R-ийн үйлчилгээг ашиглахад хүлээх нөхцөл, intellectual property, буцаалтын бодлого.</p>
          </Link>

          <Link href="/privacy" className="group block border border-[color:rgba(36,57,73,0.10)] p-10 hover:border-[var(--moss)] transition-colors">
            <div className="text-3xl heading-serif mb-4 group-hover:text-[var(--moss)]">Нууцлалын бодлого</div>
            <p className="text-[var(--moss)]">Бид таны хувийн мэдээллийг хэрхэн цуглуулж, ашиглаж, хамгаалж байгаа тухай дэлгэрэнгүй мэдээлэл.</p>
          </Link>

          <Link href="/shipping" className="group block border border-[color:rgba(36,57,73,0.10)] p-10 hover:border-[var(--moss)] transition-colors">
            <div className="text-3xl heading-serif mb-4 group-hover:text-[var(--moss)]">Хүргэлт ба төлбөрийн нөхцөл</div>
            <p className="text-[var(--moss)]">Цахим бүтээгдэхүүний хүргэлт, төлбөрийн арга, QPay болон бусад нөхцөл.</p>
          </Link>
        </div>

        <div className="mt-20 text-xs tracking-widest text-[var(--muted)] text-center">
          © 2026 Lucy Gray R Creative AI Studio • Ulaanbaatar, Mongolia
        </div>
      </div>
    </div>
  );
}