export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
import { NextResponse } from 'next/server';
import { resolveInputs } from '@/lib/wineData';

export async function POST(req: Request) {
  const body = await req.json();
  const inputs = Array.isArray(body.inputs) ? body.inputs : String(body.text || '').split(/\n|,|;/).map((x:string)=>x.trim()).filter(Boolean);
  return NextResponse.json(resolveInputs(inputs));
}
