
'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/Button';

export default function ResetPassword() {
	const [password, setPassword] = useState('');
	const [confirmPassword, setConfirmPassword] = useState('');
	const [loading, setLoading] = useState(false);
	const router = useRouter();

	const handleReset = async (e: React.FormEvent) => {
		e.preventDefault();
		if (password !== confirmPassword) return alert('Нууц үг таарахгүй байна.');

		setLoading(true);
		const { error } = await supabase.auth.updateUser({ password });

		if (!error) {
			alert('Нууц үг амжилттай шинэчлэгдлээ.');
			router.push('/login');
		} else {
			alert('Алдаа гарлаа.');
		}
		setLoading(false);
	};

	return (
		<div className="min-h-screen bg-[#FDFCF8] flex items-center justify-center px-6">
			<div className="max-w-md w-full border border-[#243949]/10 p-12">
				<h1 className="heading-serif text-5xl tracking-[-0.04em] mb-10 text-center">Шинэ нууц үг тохируулах</h1>

				<form onSubmit={handleReset} className="space-y-8">
					<div>
						<label htmlFor="password" className="block text-xs tracking-widest text-[#6F7C72] mb-2">Шинэ нууц үг</label>
						<input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Шинэ нууц үг" className="w-full border-b border-[#243949]/20 bg-transparent py-4 text-lg" required />
					</div>
					<div>
						<label htmlFor="confirmPassword" className="block text-xs tracking-widest text-[#6F7C72] mb-2">Шинэ нууц үг давтах</label>
						<input id="confirmPassword" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Шинэ нууц үг давтах" className="w-full border-b border-[#243949]/20 bg-transparent py-4 text-lg" required />
					</div>

					<Button type="submit" variant="primary" size="large" className="w-full" disabled={loading}>
						{loading ? "Шинэчилж байна..." : "ШИНЭЧЛЭХ"}
					</Button>
				</form>
			</div>
		</div>
	);
}
