// app/forgot-password/page.tsx
'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import Button from '@/components/ui/Button';


export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email) {
      setError('И-мэйл заавал шаардлагатай.');
      return;
    }
    setLoading(true);

    const { error: supaError } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });

    if (!supaError) {
      setSent(true);
    } else {
      setError('Алдаа гарлаа. Дахин оролдоно уу.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[var(--sand)] flex items-center justify-center px-6">
      <div className="max-w-md w-full border border-[color:rgba(36,57,73,0.10)] p-12">
        <h1 className="heading-serif text-5xl tracking-[-0.04em] mb-10 text-center">Нууц үг сэргээх</h1>

        {sent ? (
          <div className="text-center">
            <p className="text-[var(--moss)]">Таны и-мэйл рүү сэргээх холбоос илгээгдлээ.</p>
            <a href="/login" className="mt-8 inline-flex items-center justify-center tracking-widest font-light border border-[var(--ocean)] text-[var(--ocean)] hover:bg-[var(--ocean)] hover:text-[var(--sand)] px-6 py-3 text-sm transition-colors">Нэвтрэх хуудас руу буцах</a>
          </div>
        ) : (
          <form onSubmit={handleReset} noValidate>
            <div className="mb-8">
              <label htmlFor="forgot-email" className="block text-xs tracking-widest text-[var(--muted)] mb-2">И-мэйл хаяг</label>
              <input
                id="forgot-email"
                name="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border-b border-[color:rgba(36,57,73,0.20)] bg-transparent py-4 text-lg focus:outline-none"
                {...(error ? { 'aria-invalid': 'true' as const } : {})}
                aria-describedby={error ? 'forgot-email-error' : undefined}
                required
              />
              {error && <span id="forgot-email-error" className="text-red-600 text-xs mt-2 block">{error}</span>}
            </div>

            <Button type="submit" variant="primary" size="large" className="w-full" disabled={loading}>
              {loading ? "Илгээж байна..." : "СЭРГЭЭХ ХОЛБООС ИЛГЭЭХ"}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
