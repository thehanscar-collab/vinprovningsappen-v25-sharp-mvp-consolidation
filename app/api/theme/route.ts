export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
import { NextResponse } from 'next/server';
import { interpretTheme } from '@/lib/themeEngine';

export async function POST(req: Request) {
  const body = await req.json();
  const theme = String(body.theme || '');
  return NextResponse.json(interpretTheme(theme));
}
