
'use client';
import React, { useState } from 'react';

const tabList = [
  { id: 'detail', label: 'Дэлгэрэнгүй' },
  { id: 'reviews', label: 'Худалдан авалтын сэтгэгдэл (0)' },
  { id: 'qa', label: 'Q&A' },
];

export function ProductTabs() {
  const [activeTab, setActiveTab] = useState('detail');
  return (
    <div className="product-tabs">
      <div className="tab-nav">
        {tabList.map(tab => (
          <button
            key={tab.id}
            className={`tab-btn${activeTab === tab.id ? ' active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
            type="button"
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className={`tab-panel${activeTab === 'detail' ? ' active' : ''}`} id="tab-detail">
        <p className="detail-body">
          Бүтээгдэхүүний дэлгэрэнгүй тайлбар энд орно. Агуулга, хэрэглэх заавар болон бусад мэдээлэл product-аас хамааран динамикаар гарна.
        </p>
      </div>
      <div className={`tab-panel${activeTab === 'reviews' ? ' active' : ''}`} id="tab-reviews">
        <div className="review-actions">
          <button className="btn-sm" type="button">Сэтгэгдэл бичих</button>
          <button className="btn-sm secondary" type="button">Зөвхөн зурагтай сэтгэгдэл харах</button>
        </div>
        <div className="empty-reviews">
          <p className="empty-reviews-title">Сэтгэгдэл алга</p>
          <p className="empty-reviews-sub">Энэ бүтээгдэхүүнийг худалдан авсан хэрэглэгчдийн үлдээсэн сэтгэгдэл энд харагдана.<br/>Одоогоор бүртгэгдсэн сэтгэгдэл алга.</p>
        </div>
      </div>
      <div className={`tab-panel${activeTab === 'qa' ? ' active' : ''}`} id="tab-qa">
        <p className="qa-intro">Худалдан авахыг хүсэж буй бүтээгдэхүүний талаар асуух зүйл байвал эндээс лавлана уу.</p>
        <div className="qa-actions">
          <button className="btn-sm" type="button">Бүтээгдэхүүний лавлагаа</button>
          <button className="btn-sm secondary" type="button">1:1 Лавлагаа</button>
        </div>
        <div className="qa-post-list">
          <div className="qa-post">
            <div>
              <div className="qa-post-meta">
                <span className="qa-badge answered">Хариулсан</span>
              </div>
              <p className="qa-post-text">Энэ bundle-д хэдэн файл багтдаг вэ?</p>
            </div>
            <span className="qa-post-date">2026.03.10</span>
          </div>
          <div className="qa-post">
            <div>
              <div className="qa-post-meta">
                <span className="qa-badge unanswered">Хариулаагүй</span>
                <span className="qa-badge anon">Нэрээ нууцалсан</span>
              </div>
              <p className="qa-post-text">Midjourney-гүйгээр ашиглаж болох уу?</p>
            </div>
            <span className="qa-post-date">2026.03.18</span>
          </div>
          <div className="qa-post">
            <div>
              <div className="qa-post-meta">
                <span className="qa-badge secret">Нууц пост</span>
              </div>
              <div className="qa-secret-block">
                <p className="qa-secret-title">Энэ бол нууц пост юм.</p>
                <p className="qa-secret-sub">Зөвхөн зохиогч болон админ харах боломжтой.</p>
              </div>
            </div>
            <span className="qa-post-date">2026.03.22</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductTabs;
