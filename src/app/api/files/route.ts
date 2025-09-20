import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const amount = searchParams.get('amount');

  if (!amount) {
    return NextResponse.json({ error: 'Amount parameter is required' }, { status: 400 });
  }

  const amountNum = parseInt(amount, 10);
  
  if (isNaN(amountNum) || amountNum <= 0) {
    return NextResponse.json({ error: 'Amount must be a positive integer' }, { status: 400 });
  }

  const baseUrl = request.nextUrl.origin;
  const fileUrl = `${baseUrl}/placeholder.png`;
  
  const files = Array.from({ length: amountNum }, () => fileUrl);

  return NextResponse.json({ files });
}