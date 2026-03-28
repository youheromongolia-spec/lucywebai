'use client';

import './my-page.css';
import Link from 'next/link';
import { useAuth } from '@/components/context/AuthContext';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';

export default function MyPage() {
  const { user, signOut } = useAuth();
  const router = useRouter();
  const [activePanel, setActivePanel] = useState('orders');
  const [openRule, setOpenRule] = useState<number | null>(null);

  if (!user) {
    router.push('/login');
    return null;
  }

  const purchaseTotal = 0;

  const rules = [
    { num: '01', q: 'Хуучин хүсэлтүүд хэзээ устдаг вэ?', a: '<strong>180 хоног</strong> өнгөрсөн хүсэлтүүд системээс автоматаар устна.' },
    { num: '02', q: 'Холбоо барих мэдээллээ хэрхэн өөрчлөх вэ?', a: '<strong>My Page → Мэдээлэл засах</strong> хэсгээс өөрчилнө.' },
    { num: '03', q: 'Хэдэн хүсэлт илгээж болох вэ?', a: 'Нэг хэрэглэгч нэгэн зэрэг <strong>хамгийн ихдээ 10 хүсэлт</strong> илгээж болно.' },
    { num: '04', q: 'Мэдэгдэл ямар дарааллаар очдог вэ?', a: 'Хүсэлт илгээсэн <strong>цагийн дарааллаар</strong> мэдэгдэл очно.' },
    { num: '05', q: 'Мэдэгдэл дахин очиж болох уу?', a: 'Үгүй. Нэг удаа мэдэгдэл <strong>илгээгдсэний дараа дахин очихгүй</strong>.' },
    { num: '06', q: 'Хүсэлт жагсаалтаас алга болвол яах вэ?', a: '<strong>Admin функц унтраасан эсвэл бүтээгдэхүүн устсан</strong> тохиолдолд автоматаар алга болж болно.' },
  ];

  return (
    <div className="min-h-screen bg-sand text-ink">
      <nav className="border-b border-line bg-sand px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-serif text-2xl text-ocean">Lucy Gray R</Link>
        <ul className="flex gap-6 text-xs text-muted">
          <li><Link href="/shop" className="hover:text-moss transition">Shop</Link></li>
          <li><Link href="/workshop" className="hover:text-moss transition">AI Workshop</Link></li>
          <li><Link href="/work-with-us" className="hover:text-moss transition">Work With Us</Link></li>
          <li><Link href="/q-and-a" className="hover:text-moss transition">Q&amp;A</Link></li>
        </ul>
      </nav>

      <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-12 py-12 px-4">
        {/* SIDEBAR */}
        <aside className="w-full md:w-64 mb-8 md:mb-0">
          <ul className="flex md:flex-col gap-2">
            {[
              { id: 'orders', label: 'Захиалгын түүх' },
              { id: 'wishlist', label: 'Хүслийн жагсаалт' },
              { id: 'restock', label: 'Дахин ирэх мэдэгдэл' },
              { id: 'inquiry', label: '1:1 Лавлагаа' },
              { id: 'edit', label: 'Мэдээлэл засах' },
              { id: 'signout', label: 'Гишүүнчлэлээс гарах' },
            ].map(item => (
              <li key={item.id}>
                <button
                  className={`w-full text-left px-4 py-3 rounded border mb-1 transition ${activePanel === item.id ? 'bg-sand-warm text-moss border-moss' : 'bg-sand border-line hover:border-moss'}`}
                  onClick={() => setActivePanel(item.id)}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        {/* CONTENT */}
        <main className="flex-1">
          {/* Greeting */}
          <div className="mb-8 p-8 rounded border border-line bg-sand">
            <p className="text-xs text-muted mb-2">Миний хуудас</p>
            <h1 className="font-serif text-2xl text-ocean mb-2">Сайн байна уу, <em className="text-moss">{user.email?.split('@')[0]}</em></h1>
            <p className="text-sm text-muted">Нийт худалдан авалт: <span className="text-moss">{purchaseTotal.toLocaleString()}₮</span></p>
          </div>

          {activePanel === 'orders' && (
            <section className="p-8 rounded border border-line bg-sand mb-8">
              <h2 className="font-serif text-xl text-ocean mb-2">Захиалгын түүх</h2>
              <p className="text-xs text-muted mb-6">Таны худалдан авалтын бүртгэл</p>
              <div className="text-center py-12">
                <h3 className="text-lg text-ocean mb-2">Одоогоор захиалга байхгүй</h3>
                <p className="text-muted mb-4">Та худалдан авалт хийснийхээ дараа захиалгын мэдээлэл энд харагдана.</p>
                <Link href="/shop" className="inline-block border border-moss text-moss px-6 py-2 rounded hover:bg-moss hover:text-sand transition">Дэлгүүр үзэх →</Link>
              </div>
            </section>
          )}

          {activePanel === 'wishlist' && (
            <section className="p-8 rounded border border-line bg-sand mb-8">
              <h2 className="font-serif text-xl text-ocean mb-2">Хүслийн жагсаалт</h2>
              <p className="text-xs text-muted mb-6">Хадгалсан бүтээгдэхүүнүүд</p>
              <div className="text-center py-12">
                <h3 className="text-lg text-ocean mb-2">Хүслийн жагсаалт хоосон</h3>
                <p className="text-muted mb-4">Танд таалагдсан бүтээгдэхүүнийг хадгалж, дараа нь авах боломжтой.</p>
                <Link href="/shop" className="inline-block border border-moss text-moss px-6 py-2 rounded hover:bg-moss hover:text-sand transition">Дэлгүүр үзэх →</Link>
              </div>
            </section>
          )}

          {activePanel === 'restock' && (
            <section className="p-8 rounded border border-line bg-sand mb-8">
              <h2 className="font-serif text-xl text-ocean mb-2">Дахин ирэх мэдэгдэл</h2>
              <p className="text-xs text-muted mb-6">Дууссан бүтээгдэхүүн нөхөгдөх үед мэдэгдэл авах</p>
              <p className="text-muted mb-6">Одоогоор хүсэлт байхгүй байна.</p>
              <div className="bg-sand-warm rounded p-4 border border-line">
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-semibold text-ocean">Мэдэгдлийн дүрмүүд</span>
                  <span className="bg-moss/20 text-moss px-2 py-0.5 rounded text-xs">6 дүрэм</span>
                </div>
                <div className="divide-y divide-line">
                  {rules.map((rule, idx) => (
                    <div key={rule.num} className="py-2">
                      <button
                        className="flex items-center w-full text-left text-ocean hover:text-moss"
                        onClick={() => setOpenRule(openRule === idx ? null : idx)}
                        type="button"
                      >
                        <span className="font-mono text-xs text-muted mr-2">{rule.num}</span>
                        <span className="font-medium">{rule.q}</span>
                        <span className="ml-auto">{openRule === idx ? '−' : '+'}</span>
                      </button>
                      {openRule === idx && (
                        <p className="text-xs text-muted mt-1" dangerouslySetInnerHTML={{ __html: rule.a }} />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {activePanel === 'inquiry' && (
            <section className="p-8 rounded border border-line bg-sand mb-8">
              <h2 className="font-serif text-xl text-ocean mb-2">1:1 Лавлагаа</h2>
              <p className="text-xs text-muted mb-6">Шууд холбоо барих</p>
              <p className="text-muted mb-4">Захиалга, бүтээгдэхүүн, workshop болон бусад асуудлаар бидэнтэй шууд холбогдох боломжтой.</p>
              <div className="mb-3">
                <label className="block text-xs text-muted mb-1">Гарчиг</label>
                <input type="text" className="w-full border-b border-line bg-transparent py-2 focus:outline-none" placeholder="Асуултын гарчиг" />
              </div>
              <textarea className="w-full border-b border-line bg-transparent py-2 focus:outline-none" rows={4} placeholder="Асуулт, санал, хүсэлтээ бичнэ үү..." />
              <div className="mt-4">
                <button className="border border-moss text-moss px-6 py-2 rounded hover:bg-moss hover:text-sand transition">Илгээх</button>
              </div>
            </section>
          )}

          {activePanel === 'edit' && (
            <section className="p-8 rounded border border-line bg-sand mb-8">
              <h2 className="font-serif text-xl text-ocean mb-2">Мэдээлэл засах</h2>
              <p className="text-xs text-muted mb-6">Бүртгэлийн мэдээллээ шинэчлэх</p>
              <form onSubmit={e => e.preventDefault()} className="flex flex-col gap-4">
                {[
                  { label: 'Нэр', type: 'text', placeholder: 'Таны нэр' },
                  { label: 'Имэйл', type: 'email', placeholder: 'example@mail.com' },
                  { label: 'Утасны дугаар', type: 'tel', placeholder: '+976 XXXX XXXX' },
                  { label: 'Шинэ нууц үг', type: 'password', placeholder: 'Хоосон үлдээвэл өөрчлөгдөхгүй' },
                  { label: 'Нууц үг давтах', type: 'password', placeholder: 'Шинэ нууц үгээ давтана уу' },
                ].map(field => (
                  <div key={field.label}>
                    <label className="block text-xs text-muted mb-1">{field.label}</label>
                    <input type={field.type} className="w-full border-b border-line bg-transparent py-2 focus:outline-none" placeholder={field.placeholder} />
                  </div>
                ))}
                <div className="flex gap-2 mt-2">
                  <button type="submit" className="border border-moss text-moss px-6 py-2 rounded hover:bg-moss hover:text-sand transition">Хадгалах</button>
                  <button type="button" className="border border-line text-muted px-6 py-2 rounded hover:border-ocean transition" onClick={() => setActivePanel('orders')}>Цуцлах</button>
                </div>
              </form>
            </section>
          )}

          {activePanel === 'signout' && (
            <section className="p-8 rounded border border-line bg-sand mb-8">
              <h2 className="font-serif text-xl text-ocean mb-4">Гишүүнчлэлээс гарах</h2>
              <p className="text-muted mb-6">Та гарахдаа итгэлтэй байна уу? Дараагийн удаа нэвтрэхдээ имэйл болон нууц үгээ ашиглана уу.</p>
              <div className="flex gap-2">
                <button className="border border-ocean text-ocean px-6 py-2 rounded hover:bg-ocean hover:text-sand transition" onClick={signOut}>Гарах</button>
                <button className="border border-line text-muted px-6 py-2 rounded hover:border-moss transition" onClick={() => setActivePanel('orders')}>Цуцлах</button>
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
