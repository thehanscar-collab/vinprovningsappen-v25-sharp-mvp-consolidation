export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
import { NextResponse } from 'next/server';
import { resolveInputs, TastingMode } from '@/lib/wineData';

function esc(s:any){ return String(s ?? 'Ej angivet').replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c] as string)); }
function doc(title:string, body:string){ return `<!doctype html><html lang="sv"><meta charset="utf-8"><title>${esc(title)}</title><style>body{font-family:Arial,sans-serif;background:#fffaf1;color:#25161b;margin:38px;line-height:1.5}.wine{page-break-inside:avoid;border-top:2px solid #7a1f36;padding:18px 0}.muted{color:#6b5a5c}.box{border:1px solid #d8b56d;border-radius:12px;padding:14px;margin:10px 0}.notes{min-height:90px;border-bottom:1px solid #b9a9a0;margin:12px 0}</style><body><h1>${esc(title)}</h1>${body}</body></html>`; }

export async function POST(req: Request) {
  const body = await req.json();
  const mode: TastingMode = body.mode || 'open';
  const type = body.type || 'infoblad';
  const wines = Array.isArray(body.wines) && body.wines.length ? body.wines : resolveInputs(Array.isArray(body.inputs) ? body.inputs : []).wines;
  let html='';
  if(type==='protocol'){
    html += '<p class="muted">Provningsprotokoll — används under provningen.</p>';
    wines.forEach((w:any,i:number)=>{ html += `<div class="wine"><h2>${mode==='open'?esc(w.name):'Vin '+(i+1)}</h2><p class="muted">${mode==='open'?esc(w.country+' · '+w.region): mode==='semiBlind'?esc((w.color||'')+' · '+(w.type||'')):'Helblind — inga fakta före facit'}</p><div class="box"><b>Doft</b><div class="notes"></div><b>Smak / struktur</b><div class="notes"></div><b>Poäng / favorit</b><div class="notes"></div></div></div>`; });
  } else if(type==='script'){
    html += '<p class="muted">Ledarmanus — stöd för provningsledaren.</p>';
    wines.forEach((w:any,i:number)=>{ html += `<div class="wine"><h2>Vin ${i+1}: ${esc(w.name)}</h2><div class="box"><pre style="white-space:pre-wrap;font-family:inherit">${esc(w.speakerNotes || '')}</pre></div><h3>Visste ni att…?</h3><ul>${(w.amazingFacts||[]).map((f:string)=>`<li>${esc(f)}</li>`).join('')}</ul></div>`; });
  } else {
    html += '<p class="muted">Infoblad — färdigt faktablad/facit efter provningen. Inga anteckningsrader.</p>';
    wines.forEach((w:any,i:number)=>{ html += `<div class="wine"><h2>${i+1}. ${esc(w.name)}</h2><p><b>Producent:</b> ${esc(w.producer)}<br><b>Ursprung:</b> ${esc(w.country)} · ${esc(w.region)}<br><b>Druvor/råvaror:</b> ${esc(w.grapes)}<br><b>Volym/alkohol:</b> ${esc(w.volume)} · ${esc(w.alcohol)}</p><p><b>Smak:</b> ${esc(w.taste)}</p><p><b>Servering:</b> ${esc(w.serving)}<br><b>Mat:</b> ${esc(w.food)}</p><h3>Att komma ihåg</h3><ul>${(w.amazingFacts||[]).slice(0,2).map((f:string)=>`<li>${esc(f)}</li>`).join('')}</ul></div>`; });
  }
  return new NextResponse(doc(type==='protocol'?'Provningsprotokoll':type==='script'?'Ledarmanus':'Infoblad', html), { headers: { 'Content-Type':'text/html; charset=utf-8', 'Content-Disposition': `attachment; filename="${type}.html"` }});
}
