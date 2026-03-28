"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import './footer-cart.css';

interface ShippingInfo {
  name: string;
  phone: string;
  email: string;
}

export default function Cart() {
  const [qty, setQty] = useState(1);
  const [shipping, setShipping] = useState<ShippingInfo>({ name: '', phone: '', email: '' });
  const [cartEmpty] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; phone?: string; email?: string }>({});

  const validate = () => {
    const newErrors: { name?: string; phone?: string; email?: string } = {};
    if (!shipping.name) newErrors.name = 'Нэр заавал шаардлагатай.';
    if (!shipping.phone) newErrors.phone = 'Утас заавал шаардлагатай.';
    if (!shipping.email) newErrors.email = 'Имэйл заавал шаардлагатай.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  if (cartEmpty) {
    return (
      <div className="px-12 pb-20 max-w-[1100px] mx-auto">
        <div className="cart-header"><h2 className="cart-title">Сагс</h2></div>
        <div className="cart-empty">
          <div className="cart-empty-icon">
            <svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
          </div>
          <p className="cart-empty-title">Сагс хоосон байна.</p>
          <p className="cart-empty-sub">Та дэлгүүрт орж бүтээгдэхүүн сонгоно уу.</p>
          <Link href="/shop" className="btn-sm inline-block no-underline">Үргэлжлүүлэн үзэх →</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-12 max-w-[1100px] mx-auto">
      <div className="px-12">
        <div className="cart-header"><h2 className="cart-title">Сагс</h2></div>
      </div>
      <div className="cart-wrap">
        <div>
          <table className="cart-table">
            <thead>
              <tr>
                <th>Бүтээгдэхүүний мэдээлэл</th>
                <th className="w-[120px]">Тоо хэмжээ</th>
                <th className="w-[120px] text-right">Захиалгын дүн</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <div className="cart-product-info">
                    <div className="cart-thumb">
                      <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="1"/><path d="M3 9h18"/></svg>
                    </div>
                    <div>
                      <p className="cart-product-name">Full AI Prompts Bundle</p>
                      <p className="cart-product-sub">Digital download</p>
                    </div>
                  </div>
                </td>
                <td>
                  <div className="qty-control">
                    <button className="qty-btn" type="button" onClick={() => setQty(qty > 1 ? qty - 1 : 1)}>−</button>
                    <span className="qty-num">{qty}</span>
                    <button className="qty-btn" type="button" onClick={() => setQty(qty + 1)}>+</button>
                  </div>
                </td>
                <td><span className="cart-amount">{(285000 * qty).toLocaleString()}₮</span></td>
              </tr>
            </tbody>
          </table>
          <div className="shipping-info">
            <p className="shipping-label">Хүргэлтийн мэдээлэл</p>
            <div className="shipping-row">
              <div className="shipping-field">
                <label htmlFor="shipping-name">Нэр</label>
                <input
                  id="shipping-name"
                  className="shipping-input"
                  type="text"
                  placeholder="Таны нэр"
                  value={shipping.name}
                  onChange={e => setShipping({ ...shipping, name: e.target.value })}
                  {...(errors.name ? { 'aria-invalid': 'true' as const } : {})}
                  aria-describedby={errors.name ? 'shipping-name-error' : undefined}
                  onBlur={validate}
                />
                {errors.name && <span id="shipping-name-error" className="text-red-600 text-xs mt-1 block">{errors.name}</span>}
              </div>
              <div className="shipping-field">
                <label htmlFor="shipping-phone">Утас</label>
                <input
                  id="shipping-phone"
                  className="shipping-input"
                  type="tel"
                  placeholder="+976"
                  value={shipping.phone}
                  onChange={e => setShipping({ ...shipping, phone: e.target.value })}
                  {...(errors.phone ? { 'aria-invalid': 'true' as const } : {})}
                  aria-describedby={errors.phone ? 'shipping-phone-error' : undefined}
                  onBlur={validate}
                />
                {errors.phone && <span id="shipping-phone-error" className="text-red-600 text-xs mt-1 block">{errors.phone}</span>}
              </div>
            </div>
            <div className="shipping-row">
              <div className="shipping-field">
                <label htmlFor="shipping-email">Имэйл</label>
                <input
                  id="shipping-email"
                  className="shipping-input"
                  type="email"
                  placeholder="example@mail.com"
                  value={shipping.email}
                  onChange={e => setShipping({ ...shipping, email: e.target.value })}
                  {...(errors.email ? { 'aria-invalid': 'true' as const } : {})}
                  aria-describedby={errors.email ? 'shipping-email-error' : undefined}
                  onBlur={validate}
                />
                {errors.email && <span id="shipping-email-error" className="text-red-600 text-xs mt-1 block">{errors.email}</span>}
              </div>
            </div>
          </div>
          <div className="cart-secondary">
            <Link href="/shop" className="cart-link">Үргэлжлүүлэн үзэх</Link>
            <Link href="/my-page" className="cart-link">Хүслийн жагсаалт</Link>
            <a href="#" className="cart-link">Дэлгэрэнгүй үзэх</a>
          </div>
        </div>
        <div className="cart-summary">
          <div className="summary-inner">
            <p className="summary-title">Захиалгын дүн</p>
            <div className="summary-line">
              <span className="label">Нийт бүтээгдэхүүний дүн ({qty} бараа)</span>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-total">
              <span className="label">Нийт дүн</span>
              <span className="value">{(285000 * qty).toLocaleString()}₮</span>
            </div>
            <button className="btn-buy" type="button">Худалдан авах</button>
          </div>
        </div>
      </div>
    </div>
  );
}
