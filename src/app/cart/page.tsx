
"use client";
import { useState } from 'react';
import Cart from '@/components/Cart';
import '@/components/footer-cart.css';

export default function CartPage() {
  // QPay logic (optional, can be moved to a modal or below cart summary)
  const [loading, setLoading] = useState(false);
  const [invoice, setInvoice] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  // Example order data
  const orderId = 'ORDER123';
  const amount = 10000; // Replace with real cart total
  const description = 'Lucy Gray R захиалга';

  const handleCheckout = async () => {
    setLoading(true);
    setError(null);
    setInvoice(null);
    try {
      const res = await fetch('/api/qpay/invoice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId, amount, description }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error || 'QPay invoice error');
      setInvoice(data.invoice);
    } catch (err: any) {
      setError(err.message || 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Cart />
      {/* QPay payment section (optional, can be styled or moved as needed) */}
      <div className="max-w-xl mx-auto py-10">
        <button
          className="bg-[#243949] text-white px-8 py-4 rounded hover:bg-[#2C3E50] transition-colors"
          onClick={handleCheckout}
          disabled={loading}
        >
          {loading ? 'Төлбөр үүсгэж байна...' : 'QPay-р төлөх'}
        </button>
        {error && <div className="text-red-500 mt-4">{error}</div>}
        {invoice && (
          <div className="mt-8 p-6 border rounded bg-[#FDFCF8]">
            <h2 className="text-xl font-semibold mb-2">QPay төлбөрийн мэдээлэл</h2>
            {invoice.qPayQrUrl && (
              <img src={invoice.qPayQrUrl} alt="QPay QR" className="mx-auto my-4 w-48 h-48" />
            )}
            {invoice.qPayDeepLink && (
              <a href={invoice.qPayDeepLink} target="_blank" rel="noopener" className="text-blue-600 underline">QPay апп-р төлөх</a>
            )}
            <div className="mt-2 text-sm text-gray-600">Төлбөр төлсний дараа төлөв автоматаар шинэчлэгдэнэ.</div>
          </div>
        )}
      </div>
    </div>
  );
}