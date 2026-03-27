import { NextRequest, NextResponse } from 'next/server';
import { createQPayInvoice } from '@/lib/qpay';

export async function POST(req: NextRequest) {
  try {
    const { orderId, amount, description } = await req.json();
    const invoice = await createQPayInvoice(orderId, amount, description);
    return NextResponse.json({ success: true, invoice });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
