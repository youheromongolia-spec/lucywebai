"use client";
import { useState } from 'react';

export default function JoinPage() {
  const [fields, setFields] = useState({ name: '', email: '', password: '', password2: '' });
  const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string; password2?: string }>({});

  const validate = () => {
    const newErrors: { name?: string; email?: string; password?: string; password2?: string } = {};
    if (!fields.name) newErrors.name = 'Нэр заавал шаардлагатай.';
    if (!fields.email) newErrors.email = 'И-мэйл заавал шаардлагатай.';
    if (!fields.password) newErrors.password = 'Нууц үг заавал шаардлагатай.';
    if (!fields.password2) newErrors.password2 = 'Нууц үг давтах заавал шаардлагатай.';
    if (fields.password && fields.password2 && fields.password !== fields.password2) newErrors.password2 = 'Нууц үг таарахгүй байна.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFields({ ...fields, [e.target.name]: e.target.value });
  };

  const handleBlur = () => {
    validate();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    // Submit logic here
  };

  return (
    <main className="min-h-screen bg-ocean flex items-center justify-center px-4">
      <div className="w-full max-w-sm mx-auto">
        <h1 className="font-serif text-3xl md:text-4xl text-sand mb-8 text-center tracking-tight leading-tight">Бүртгүүлэх</h1>
        <p className="text-moss text-xs mb-8 text-center">Lucy Gray R-ийн shop, workshop, захиалгын үйлчилгээг ашиглахын тулд бүртгэл үүсгэнэ.</p>
        <form className="border border-line rounded-lg bg-sand/60 p-6 flex flex-col gap-5" onSubmit={handleSubmit} noValidate>
          <div className="flex flex-col gap-2">
            <label htmlFor="join-name" className="text-xs text-moss">Нэр</label>
            <input
              id="join-name"
              name="name"
              type="text"
              className="rounded border border-line px-3 py-2 text-sm bg-white focus:border-ocean focus:outline-none"
              placeholder="Таны нэр"
              value={fields.name}
              onChange={handleChange}
              onBlur={handleBlur}
              {...(errors.name ? { 'aria-invalid': 'true' } : {})}
              aria-describedby={errors.name ? 'join-name-error' : undefined}
              required
            />
            {errors.name && <span id="join-name-error" className="text-red-600 text-xs mt-1">{errors.name}</span>}
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="join-email" className="text-xs text-moss">И-мэйл</label>
            <input
              id="join-email"
              name="email"
              type="email"
              className="rounded border border-line px-3 py-2 text-sm bg-white focus:border-ocean focus:outline-none"
              placeholder="you@email.com"
              value={fields.email}
              onChange={handleChange}
              onBlur={handleBlur}
              {...(errors.email ? { 'aria-invalid': 'true' } : {})}
              aria-describedby={errors.email ? 'join-email-error' : undefined}
              required
            />
            {errors.email && <span id="join-email-error" className="text-red-600 text-xs mt-1">{errors.email}</span>}
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="join-password" className="text-xs text-moss">Нууц үг</label>
            <input
              id="join-password"
              name="password"
              type="password"
              className="rounded border border-line px-3 py-2 text-sm bg-white focus:border-ocean focus:outline-none"
              placeholder="••••••••"
              value={fields.password}
              onChange={handleChange}
              onBlur={handleBlur}
              {...(errors.password ? { 'aria-invalid': 'true' } : {})}
              aria-describedby={errors.password ? 'join-password-error' : undefined}
              required
            />
            {errors.password && <span id="join-password-error" className="text-red-600 text-xs mt-1">{errors.password}</span>}
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="join-password2" className="text-xs text-moss">Нууц үг давтах</label>
            <input
              id="join-password2"
              name="password2"
              type="password"
              className="rounded border border-line px-3 py-2 text-sm bg-white focus:border-ocean focus:outline-none"
              placeholder="••••••••"
              value={fields.password2}
              onChange={handleChange}
              onBlur={handleBlur}
              {...(errors.password2 ? { 'aria-invalid': 'true' } : {})}
              aria-describedby={errors.password2 ? 'join-password2-error' : undefined}
              required
            />
            {errors.password2 && <span id="join-password2-error" className="text-red-600 text-xs mt-1">{errors.password2}</span>}
          </div>
          <button type="submit" className="w-full rounded-full bg-ocean text-sand py-3 text-sm font-semibold tracking-widest uppercase hover:bg-moss transition">Бүртгэл үүсгэх</button>
        </form>
        <div className="flex flex-col gap-2 mt-6 text-center">
          <a href="/login" className="text-xs text-moss hover:underline">Бүртгэлтэй юу? Нэвтрэх</a>
        </div>
      </div>
    </main>
  );
}