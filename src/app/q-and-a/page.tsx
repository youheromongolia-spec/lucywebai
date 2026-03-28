
'use client';
import './q-and-a.css';
import Link from 'next/link';
import { useState } from 'react';

const FAQS = [
  {
    num: '01',
    q: 'Анхан шатны хүн оролцож болох уу?',
    a: 'Тийм, анхан шатнаас дагаж болно. Workflow болон зарчмуудыг суурь ойлголтоос эхлэн заана.'
  },
  {
    num: '02',
    q: 'Хичээлд ямар програм ашиглах вэ?',
    a: 'Midjourney, NanoBanana Pro, Photoshop голчлон ашиглана. Бүртгүүлсний дараа бүрэн жагсаалт болон суулгах заавар ирнэ.'
  },
  {
    num: '03',
    q: 'Оролцогчдын суваг хэрхэн ажиллах вэ?',
    a: 'Суваг нь хугацаатай announcement болон Q&A channel байна. Workshop явагдах хугацаанд идэвхтэй, дууссаны дараа хаагдана.'
  },
  {
    num: '04',
    q: 'Нэг tool гүнзгий заах workshop мөн үү?',
    a: 'Үгүй. Нэг tool биш, бүх workflow заана — persona үүсгэхээс эхлэн commercial delivery хүртэлх бүрэн урсгалыг практикаар дамжуулна.'
  },
  {
    num: '05',
    q: 'Workshop тогтмол явагддаг уу?',
    a: 'Тогтмол биш. Recruitment тусад нь зарлагдана. Мэдэгдэл хүлээн авахын тулд бүртгэлдээ имэйл зөв байгааг шалгаарай.'
  },
];

const REFUNDS = [
  {
    highlight: true,
    text: 'Дэлгэрэнгүй нөхцөлтэй <strong>бүртгэлийн өмнө</strong> танилцуулна.'
  },
  {
    highlight: false,
    text: 'Бүртгэл дүүрвэл <strong>эрт хаагдаж</strong> болно.'
  },
  {
    highlight: true,
    text: 'Хамгийн бага оролцогч бүрдээгүй тохиолдолд workshop цуцлагдаж, <strong>төлбөрийг бүрэн буцаана.</strong>'
  },
  {
    highlight: true,
    text: 'Төлбөр төлснөөс хойш <strong>3 хоногийн дотор</strong> цуцалбал бүрэн буцаалт хийгдэнэ.'
  },
  {
    highlight: true,
    text: 'Workshop <strong>эхлэхээс өмнө 100% буцаалт</strong> боломжтой.'
  },
  {
    highlight: false,
    text: 'Эхэлсний дараа буцаалтын дүн нь үндсэн үнэ биш, <strong>таны бодитоор оролцсон хичээлийн тооноос</strong> шалтгаалж хэсэгчлэн тооцогдоно.'
  },
];

export default function QandAPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      {/* Navigation */}
      <nav>
        <Link href="/" className="nav-logo">Lucy Gray R</Link>
        <ul className="nav-links">
          <li><Link href="/shop">Shop</Link></li>
          <li><Link href="/workshop">AI Workshop</Link></li>
          <li><Link href="/work-with-us">Work With Us</Link></li>
          <li><Link href="/q-and-a" className="active">Q&amp;A</Link></li>
        </ul>
        <Link href="/workshop#register" className="nav-cta">Бүртгүүлэх</Link>
      </nav>

      <div className="page-wrap">
        {/* HERO */}
        <div className="page-hero">
          <p className="page-label">Лавлах мэдээлэл</p>
          <h1 className="page-title">Түгээмэл асуулт<br/><em>&amp; Буцаалтын нөхцөл</em></h1>
        </div>

        {/* TWO COL */}
        <div className="two-col">
          {/* FAQ */}
          <div>
            <p className="col-label">FAQ</p>
            <div className="faq-list" id="faq">
              {FAQS.map((faq, idx) => (
                <div className={`faq-item${openFaq === idx ? ' open' : ''}`} key={faq.num}>
                  <button
                    className="faq-btn"
                    onClick={e => { e.preventDefault(); setOpenFaq(openFaq === idx ? null : idx); }}
                    type="button"
                  >
                    <span className="faq-num">{faq.num}</span>
                    <span className="faq-q-text">{faq.q}</span>
                    <span className="faq-icon">+</span>
                  </button>
                  <div className="faq-body">
                    <p className="faq-answer">{faq.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* REFUND */}
          <div className="refund-col">
            <p className="col-label">Буцаалтын нөхцөл</p>
            <p className="refund-intro">
              Бүртгэл баталгаажсаны дараа суудал таны нэр дээр хадгалагдах тул буцаалтын хүсэлт хугацаанаас хамаарч шийдэгдэнэ.
            </p>
            <div className="refund-items">
              {REFUNDS.map((item, idx) => (
                <div className={`refund-item${item.highlight ? ' highlight' : ''}`} key={idx}>
                  <span className="refund-dot"></span>
                  <p className="refund-text" dangerouslySetInnerHTML={{__html: item.text}} />
                </div>
              ))}
            </div>
            <div className="refund-note">
              <p className="refund-note-label">Анхаарах зүйл</p>
              <p className="refund-note-text">
                <strong>Хувийн шалтгаантай таслалт, хоцролтод</strong> тусгай нөхөн олговор, дахин хичээл, хэсэгчилсэн буцаалт олгохгүй.
              </p>
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="page-bottom">
          <p className="bottom-text">Нэмэлт асуулт байвал <Link href="/work-with-us">бидэнтэй холбогдоно уу</Link>.</p>
          <Link href="/workshop#register" className="btn-outline">Workshop бүртгэл →</Link>
        </div>
      </div>
    </>
  );
}
