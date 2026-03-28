"use client";
import './login.css';
import { useState } from 'react';

export default function LoginPage() {
  const [fields, setFields] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [lang, setLang] = useState<'MN' | 'EN' | 'KR'>('MN');

  const t = {
    MN: {
      title: 'Нэвтрэх',
      desc: 'Lucy Gray R studio-ийн захиалга, худалдан авалт, лавлагаагаа удирдахын тулд нэвтэрнэ үү.',
      email: 'И-мэйл',
      password: 'Нууц үг',
      remember: 'Нэвтрэх төлөв хадгалах',
      login: 'Нэвтрэх',
      forgot: 'Нууц үг сэргээх',
      join: 'Бүртгүүлэх',
      emailReq: 'И-мэйл заавал шаардлагатай.',
      passReq: 'Нууц үг заавал шаардлагатай.',
    },
    EN: {
      title: 'Login',
      desc: 'Sign in to manage your orders, purchases, and inquiries at Lucy Gray R studio.',
      email: 'Email',
      password: 'Password',
      remember: 'Remember me',
      login: 'Login',
      forgot: 'Forgot password',
      join: 'Sign up',
      emailReq: 'Email is required.',
      passReq: 'Password is required.',
    },
    KR: {
      title: '로그인',
      desc: 'Lucy Gray R studio에서 주문, 구매, 문의를 관리하려면 로그인하세요.',
      email: '이메일',
      password: '비밀번호',
      remember: '로그인 상태 유지',
      login: '로그인',
      forgot: '비밀번호 찾기',
      join: '회원가입',
      emailReq: '이메일은 필수입니다.',
      passReq: '비밀번호는 필수입니다.',
    },
  };

  const validate = () => {
    const newErrors: { email?: string; password?: string } = {};
    if (!fields.email) newErrors.email = t[lang].emailReq;
    if (!fields.password) newErrors.password = t[lang].passReq;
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
    <main className="login-page min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-sm mx-auto">
        <div className="flex justify-end mb-4">
          <div className="login-lang-switch">
            {(['MN', 'EN', 'KR'] as const).map(code => (
              <button
                key={code}
                onClick={() => setLang(code)}
                className={`login-lang-button ${
                  lang === code ? 'login-lang-button--active' : ''
                }`}
                aria-current={lang === code ? 'true' : undefined}
              >
                {code}
              </button>
            ))}
          </div>
        </div>
        <h1 className="font-serif text-3xl md:text-4xl mb-8 text-center tracking-tight leading-tight login-title">
          {t[lang].title}
        </h1>
        <p className="text-xs mb-8 text-center login-description">{t[lang].desc}</p>
        <form className="login-form p-6 flex flex-col gap-5" onSubmit={handleSubmit} noValidate>
          <div className="flex flex-col gap-2">
            <label htmlFor="login-email" className="text-xs login-label">
              {t[lang].email}
            </label>
            <input
              id="login-email"
              name="email"
              type="email"
              className="login-input"
              placeholder={t[lang].email}
              value={fields.email}
              onChange={handleChange}
              onBlur={handleBlur}
              {...(errors.email ? { 'aria-invalid': 'true' } : {})}
              aria-describedby={errors.email ? 'login-email-error' : undefined}
              required
            />
            {errors.email && (
              <span id="login-email-error" className="login-error">
                {errors.email}
              </span>
            )}
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="login-password" className="text-xs login-label">
              {t[lang].password}
            </label>
            <input
              id="login-password"
              name="password"
              type="password"
              className="login-input"
              placeholder={t[lang].password}
              value={fields.password}
              onChange={handleChange}
              onBlur={handleBlur}
              {...(errors.password ? { 'aria-invalid': 'true' } : {})}
              aria-describedby={errors.password ? 'login-password-error' : undefined}
              required
            />
            {errors.password && (
              <span id="login-password-error" className="login-error">
                {errors.password}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <input id="remember" type="checkbox" className="login-checkbox" />
            <label htmlFor="remember" className="text-xs login-label">
              {t[lang].remember}
            </label>
          </div>
          <button type="submit" className="w-full uppercase login-submit">
            {t[lang].login}
          </button>
        </form>
        <div className="flex flex-col gap-2 mt-6 text-center">
          <a href="/reset-password" className="text-xs login-link">
            {t[lang].forgot}
          </a>
          <a href="/join" className="text-xs login-link">
            {t[lang].join}
          </a>
        </div>
      </div>
    </main>
  );
}
