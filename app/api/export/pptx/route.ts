export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
import { buildPremiumSlidePlan, resolveInputs, TastingMode, buildLayeredSpeakerNotes } from '@/lib/wineData';
import { NextResponse } from 'next/server';

function safe(v?: string) { return v && v.trim() ? v : 'Ej angivet'; }
function isReveal(kind:string){ return kind === 'answer' || kind === 'wine-overview' || kind === 'story' || kind === 'tasting'; }

export async function POST(req: Request) {
  const body = await req.json();
  const inputs = Array.isArray(body.inputs) ? body.inputs : [];
  const mode: TastingMode = body.mode || 'open';
  const resolved = resolveInputs(inputs);
  const wines = Array.isArray(body.wines) && body.wines.length ? body.wines : resolved.wines;
  const plan = buildPremiumSlidePlan(wines, mode);
  const pptxgen = (await import('pptxgenjs')).default;
  const pptx = new pptxgen();
  pptx.layout = 'LAYOUT_WIDE';
  pptx.author = 'Vinprovningsappen / XMPL';
  pptx.subject = 'Vinprovning';
  pptx.title = 'Vinprovning v25';
  pptx.company = 'XMPL';
  pptx.theme = { headFontFace: 'Aptos Display', bodyFontFace: 'Aptos', lang: 'sv-SE' } as any;

  const burg = '2A0711'; const burg2 = '4B1020'; const gold = 'D8B56D'; const cream = 'F7EFE2'; const muted = 'C9BFB3'; const rose = '7A1F36';

  function base(slide:any, title:string, kicker='XMPL SIGNATURE WINE') {
    slide.background = { color: burg };
    slide.addShape(pptx.ShapeType.rect, { x:0, y:0, w:13.333, h:7.5, fill:{ color: burg }});
    slide.addShape(pptx.ShapeType.rect, { x:0.2, y:0.18, w:12.93, h:7.12, line:{ color: gold, transparency: 38, width: 1 }, fill:{ color: burg, transparency: 100 }});
    slide.addText(kicker, { x:0.65, y:0.35, w:5.5, h:0.24, fontSize:7.5, color:gold, bold:true, charSpace:1.2 } as any);
    slide.addText(title, { x:0.65, y:0.72, w:11.9, h:0.62, fontSize:25, color:cream, bold:true, margin:0.02, breakLine:false, fit:'shrink' });
  }

  function addBottlePlaceholder(slide:any, x:number, y:number, label:string) {
    slide.addShape(pptx.ShapeType.roundRect, { x, y, w:1.18, h:3.65, rectRadius:0.08, fill:{ color:'F5E7D3', transparency: 5 }, line:{ color:gold, transparency:20, width:1 }} as any);
    slide.addShape(pptx.ShapeType.rect, { x:x+0.42, y:y-0.32, w:0.34, h:0.42, fill:{ color:'E7D1AA' }, line:{ color:gold, transparency:20 }});
    slide.addShape(pptx.ShapeType.rect, { x:x+0.2, y:y+1.48, w:0.78, h:0.88, fill:{ color:burg2 }, line:{ color:gold, transparency:15 }});
    slide.addText(label, { x:x-0.15, y:y+3.78, w:1.5, h:0.5, fontSize:7, color:cream, align:'center', fit:'shrink' });
  }

  function addMysteryPanel(slide:any, x:number, y:number, label:string) {
    slide.addShape(pptx.ShapeType.roundRect, { x, y, w:2.25, h:3.35, rectRadius:0.15, fill:{ color: rose, transparency: 10 }, line:{ color:gold, transparency:18, width:1.2 }} as any);
    slide.addText('?', { x:x+0.55, y:y+0.45, w:1.1, h:1.2, fontSize:56, color:gold, bold:true, align:'center' });
    slide.addText(label, { x:x+0.2, y:y+2.25, w:1.85, h:0.35, fontSize:18, color:cream, bold:true, align:'center' });
    slide.addText('Ingen flaska visas före facit', { x:x+0.18, y:y+2.76, w:1.9, h:0.36, fontSize:7.8, color:muted, align:'center', fit:'shrink' });
  }

  function addImageSlots(slide:any, wine:any) {
    slide.addShape(pptx.ShapeType.roundRect, { x:8.95, y:1.75, w:3.55, h:4.15, rectRadius:0.12, fill:{ color:'3B0C1A', transparency: 5 }, line:{ color:gold, transparency:35 }} as any);
    slide.addText('BILDYTOR', { x:9.2, y:1.95, w:3.05, h:0.25, fontSize:8, color:gold, bold:true, charSpace:1.1 } as any);
    const slots = [`Flaska: ${safe(wine.imageHint)}`, `Region: ${safe(wine.regionHint)}`, `Druva/råvara: ${safe(wine.grapeHint)}`, `Vineri/producent: ${safe(wine.wineryHint)}`];
    slide.addText(slots.map(s=>({text:s, options:{bullet:{type:'ul'}}})) as any, { x:9.25, y:2.35, w:2.9, h:2.6, fontSize:9.5, color:cream, fit:'shrink', paraSpaceAfter:5 });
  }

  for (const item of plan) {
    const slide = pptx.addSlide();
    const isBlindClue = item.kind === 'blind-start' || item.kind.startsWith('clue');
    base(slide, item.title, isBlindClue ? 'LEDTRÅDSLÄGE — AVSLÖJA INTE FLASKAN' : 'XMPL SIGNATURE WINE');

    if (item.kind === 'title') {
      slide.addText('Skapad av Vinprovningsappen', { x:0.75, y:2.0, w:7.2, h:0.45, fontSize:20, color:cream, bold:true });
      slide.addText(item.bullets.join(' · '), { x:0.75, y:2.58, w:7.2, h:0.35, fontSize:12, color:muted });
      slide.addShape(pptx.ShapeType.arc, { x:8.7, y:1.25, w:3.1, h:3.1, line:{ color:gold, width:1.3, transparency:20 }});
      slide.addText('VIN\nPROVNING', { x:9.0, y:2.05, w:2.55, h:0.9, fontSize:24, color:gold, bold:true, align:'center' });
      slide.addNotes('Starta lugnt. Sätt förväntan: deltagarna ska inte bara få fakta, de ska få en berättelse och några aha-upplevelser.');
    } else if (item.kind === 'lineup' || item.kind === 'final-lineup' || item.kind === 'hidden-lineup') {
      const reveal = item.kind !== 'hidden-lineup';
      const max = Math.min(wines.length, 8); const startX = 0.9; const gap = 1.47;
      wines.slice(0,max).forEach((w,i)=> reveal ? addBottlePlaceholder(slide, startX+i*gap, 2.0, safe(w.name)) : addMysteryPanel(slide, startX+i*gap-0.35, 2.05, `Vin ${i+1}`));
      slide.addText(reveal ? 'Final lineup: här kan flaskor visas samlade och i samma höjd.' : 'Blind/halvblind: flaskor och namn sparas till facitdelen.', { x:0.9, y:6.45, w:11.4, h:0.35, fontSize:10, color:muted, italic:true });
      slide.addNotes(reveal ? 'Här kan du avsluta med hela raden, jämföra favoriter och summera kvällens röda tråd.' : 'Visa inte flaskor före avslöjandet. Låt deltagarna först skapa sina egna hypoteser.');
    } else if (item.wine) {
      const w = item.wine;
      slide.addShape(pptx.ShapeType.roundRect, { x:0.75, y:1.55, w:7.55, h:4.85, fill:{ color:'3B0C1A', transparency: 8 }, line:{ color:gold, transparency:55 }} as any);
      const bullets = item.bullets.map(b => ({ text: b, options: { bullet: { type:'ul' } } }));
      slide.addText(bullets as any, { x:1.05, y:1.85, w:6.9, h:3.85, fontSize:14, color:cream, breakLine:false, fit:'shrink', paraSpaceAfter:8 });

      if (isBlindClue) {
        addMysteryPanel(slide, 9.55, 1.95, `Vin ${wines.indexOf(w)+1}`);
        slide.addText('Flaska och namn visas först efter diskussion.', { x:8.95, y:5.75, w:3.7, h:0.4, fontSize:9, color:gold, align:'center' });
      } else if (item.kind === 'answer') {
        addBottlePlaceholder(slide, 10.05, 1.75, safe(w.name));
        slide.addText('AVSLÖJANDE: nu får flaskan visas', { x:9.1, y:5.92, w:3.7, h:0.32, fontSize:8.5, color:gold, align:'center' });
      } else {
        addBottlePlaceholder(slide, 10.15, 1.75, safe(w.name));
        if (item.kind === 'story') addImageSlots(slide, w);
        else slide.addText('Bildyta: flaska / region / druva', { x:9.35, y:5.92, w:3.0, h:0.32, fontSize:8.5, color:gold, align:'center' });
      }

      const layeredNotes = buildLayeredSpeakerNotes(w, item.kind, mode);
      slide.addNotes(`${layeredNotes}

Bildförslag för just denna slide:
• Flaska: ${item.kind === 'answer' || mode === 'open' ? safe(w.imageHint) : 'Vänta med flaska tills facit/avslöjande.'}
• Region/karta: ${item.kind === 'story' || item.kind === 'answer' || mode === 'open' ? safe(w.regionHint) : 'Använd endast om det inte avslöjar vinet för tidigt.'}
• Druva/råvara: ${item.kind === 'story' || item.kind === 'answer' || mode === 'open' ? safe(w.grapeHint) : 'Vänta med druvbild om druvan är en ledtråd.'}
• Vineri/producent: ${item.kind === 'answer' || mode === 'open' ? safe(w.wineryHint) : 'Vänta med producentbild.'}

Källstatus: ${w.sourceLabel}
Saknade fält: ${w.missing.length ? w.missing.join(', ') : 'Inga kritiska fält saknas.'}`);
    } else {
      slide.addShape(pptx.ShapeType.roundRect, { x:0.85, y:1.65, w:11.2, h:4.65, fill:{ color:'3B0C1A', transparency: 10 }, line:{ color:gold, transparency:55 }} as any);
      slide.addText(item.bullets.map(b=>({ text:b, options:{ bullet:{ type:'ul' }}})) as any, { x:1.2, y:1.95, w:10.4, h:3.8, fontSize:16, color:cream, paraSpaceAfter:10, fit:'shrink' });
      slide.addNotes('Föreläsaranteckningar\n\nAnvänd denna slide som strukturstöd. Håll sliden luftig och låt detaljerna ligga i talet. Lägg gärna till en kort anekdot eller fråga till gruppen innan nästa vin.');
    }
  }

  const buffer = await pptx.write({ outputType: 'nodebuffer' }) as Buffer;
  return new NextResponse(buffer as any, { headers: { 'Content-Type': 'application/vnd.openxmlformats-officedocument.presentationml.presentation', 'Content-Disposition': 'attachment; filename="vinprovning-v25-sharp-mvp.pptx"' }});
}
