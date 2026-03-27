import Link from 'next/link';
import PatternOverlay from '@/components/ui/PatternOverlay';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#FDFCF8] flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0">
        <PatternOverlay />
      </div>

      <div className="text-center relative z-10 px-6 max-w-md">
        <div className="text-[180px] font-light tracking-[-0.08em] text-[#243949]/10 mb-8">404</div>

        <h1 className="heading-serif text-6xl tracking-[-0.05em] mb-6">Хуудас олдсонгүй</h1>
        
        <p className="text-[#4A5D4E] text-lg mb-12">
          Уучлаарай, таны хайсан хуудас байхгүй байна.<br />
          Магадгүй холбоос буруу байж магадгүй.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Link href="/" passHref legacyBehavior>
            <a className="inline-flex items-center justify-center tracking-widest transition-colors font-light bg-[#243949] text-[#FDFCF8] hover:bg-[#2C3E50] px-8 py-4 text-base">
              НҮҮР ХУУДАС РУУ БУЦАХ
            </a>
          </Link>
          <Link href="/shop" passHref legacyBehavior>
            <a className="inline-flex items-center justify-center tracking-widest transition-colors font-light border border-[#243949] text-[#243949] hover:bg-[#243949] hover:text-[#FDFCF8] px-8 py-4 text-base">
              SHOP РУУ ОЧИХ
            </a>
          </Link>
        </div>
      </div>
    </div>
  );
}
