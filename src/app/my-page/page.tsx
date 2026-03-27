// app/my-page/page.tsx
'use client';

import { useAuth } from '@/components/context/AuthContext';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/Button';
import Link from 'next/link';

export default function MyPage() {
  const { user, signOut } = useAuth();
  const router = useRouter();

  if (!user) {
    router.push('/login');
    return null;
  }

  return (
    <div className="bg-[#FDFCF8] min-h-screen">
      <div className="max-w-screen-2xl mx-auto px-10 py-20">
        <div className="flex justify-between items-end border-b border-[#243949]/10 pb-12">
          <div>
            <div className="uppercase tracking-[0.2em] text-xs text-[#6F7C72]">Миний хуудас</div>
            <h1 className="heading-serif text-6xl tracking-[-0.05em] mt-3">
              Сайн байна уу, {user.email?.split('@')[0]}
            </h1>
          </div>
          <Button variant="secondary" onClick={signOut}>Гарах</Button>
        </div>

        <div className="mt-20 grid md:grid-cols-12 gap-20">
          <div className="md:col-span-3 space-y-6 text-sm">
            <a href="#" className="block py-4 border-l-2 border-[#4A5D4E] pl-6 font-medium">Захиалгын түүх</a>
            <a href="#" className="block py-4 pl-6 text-[#6F7C72] hover:text-[#243949]">Хүслийн жагсаалт</a>
            <a href="#" className="block py-4 pl-6 text-[#6F7C72] hover:text-[#243949]">1:1 Лавлагаа</a>
            <a href="#" className="block py-4 pl-6 text-[#6F7C72] hover:text-[#243949]">Мэдээлэл засах</a>
          </div>

          <div className="md:col-span-9">
            <div className="border border-[#243949]/10 p-16 text-center">
              <p className="text-2xl text-[#4A5D4E]">Одоогоор захиалга байхгүй байна.</p>
              <Link href="/shop" passHref legacyBehavior>
                <a className="inline-flex items-center justify-center tracking-widest transition-colors font-light bg-[#243949] text-[#FDFCF8] hover:bg-[#2C3E50] px-8 py-4 text-base mt-10">
                  SHOP РУУ ОЧИХ
                </a>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}