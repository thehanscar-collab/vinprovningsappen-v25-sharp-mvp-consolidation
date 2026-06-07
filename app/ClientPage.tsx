'use client';
import { useMemo, useState } from 'react';

type Mode = 'open'|'semiBlind'|'blind';
type Wine = any;
type WorkMode = 'own'|'theme';

const defaultInputs = `793504
7063101
7710701
153301
759801
Château Musar 2016`;

const editFields = [
  ['name','Namn'],['vintage','Årgång'],['producer','Producent'],['country','Land'],['region','Region'],['color','Färg'],['type','Typ'],['grapes','Druvor/råvaror'],['price','Pris'],['volume','Volym'],['alcohol','Alkohol'],['taste','Smakbeskrivning'],['serving','Servering'],['food','Matmatchning']
];

export default function Page(){
  const [workMode,setWorkMode]=useState<WorkMode>('own');
  const [text,setText]=useState(defaultInputs);
  const [theme,setTheme]=useState('3 vita + 3 röda från Österrike');
  const [themeResult,setThemeResult]=useState<any>(null);
  const [mode,setMode]=useState<Mode>('open');
  const [wines,setWines]=useState<Wine[]>([]);
  const [summary,setSummary]=useState<any>(null);
  const [busy,setBusy]=useState(false);
  const [edited,setEdited]=useState<Record<string, boolean>>({});
  const inputs = useMemo(()=>text.split(/\n|,|;/).map(x=>x.trim()).filter(Boolean),[text]);

  async function resolve(){
    setBusy(true);
    try{
      const r=await fetch('/api/resolve',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({inputs})});
      const j=await r.json();
      setWines(mergeExistingEdits(j.wines));
      setSummary(j.verificationSummary);
      setWorkMode('own');
    } finally { setBusy(false); }
  }

  async function interpret(){
    setBusy(true);
    try{
      const r=await fetch('/api/theme',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({theme})});
      const j=await r.json();
      setThemeResult(j);
      setMode(j.tastingMode || mode);
      if(j.status === 'ready'){
        setWines(j.candidates || []);
        setSummary({ readyForExport:true, verifiedCount:0, partialCount:(j.candidates||[]).length, warningCount:(j.candidates||[]).length, notes:['Temaförslag kräver verifiering mot Systembolaget eller extern källa före skarp kundexport.'] });
      } else {
        setWines([]);
        setSummary(null);
      }
      setWorkMode('theme');
    } finally { setBusy(false); }
  }

  function mergeExistingEdits(newWines:Wine[]){
    return newWines.map((w,i)=>{
      const old = wines[i];
      if(!old) return w;
      const keyPrefix = `${i}:`;
      const copy = {...w};
      for(const [field] of editFields){ if(edited[keyPrefix+field]) copy[field] = old[field]; }
      return copy;
    });
  }

  function updateWine(i:number, field:string, value:string){
    setWines(ws=>ws.map((w,idx)=>idx===i?{...w,[field]:value, dataStatus:w.dataStatus==='verified'?'partial':w.dataStatus, warnings:[...(w.warnings||[]), 'Ändrat i aktuell provning.']}:w));
    setEdited(e=>({...e,[`${i}:${field}`]:true}));
  }

  function resetWine(i:number){
    if(workMode==='own') resolve();
    else if(themeResult?.candidates?.[i]) setWines(ws=>ws.map((w,idx)=>idx===i?themeResult.candidates[i]:w));
  }

  async function pptx(){
    const r=await fetch('/api/export/pptx',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({inputs,mode,wines})});
    const b=await r.blob(); const url=URL.createObjectURL(b); const a=document.createElement('a'); a.href=url; a.download='vinprovning-v25-sharp-mvp.pptx'; a.click(); URL.revokeObjectURL(url);
  }
  async function html(type:string){
    const r=await fetch('/api/export/html',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({inputs,mode,wines,type})});
    const b=await r.blob(); const url=URL.createObjectURL(b); const a=document.createElement('a'); a.href=url; a.download=`${type}-v25.html`; a.click(); URL.revokeObjectURL(url);
  }

  const ready = wines.length > 0;
  const warningCount = wines.reduce((a,w)=>a+(w.warnings?.length||0),0);

  return <main className="wrap">
    <section className="hero">
      <div className="kicker">Vinprovningsappen · v25</div>
      <h1 className="title">Sharp MVP Consolidation</h1>
      <p className="lead">Större samlingsversion: egen vinlista, intelligentare temaläge, tydlig kontroll, manuell komplettering, PPTX i tre provningslägen och exportunderlag för infoblad, protokoll och ledarmanus.</p>
      <div className="status"><span className="pill">Egen vinlista</span><span className="pill">Temaläge</span><span className="pill">PPTX</span><span className="pill">Infoblad/protokoll/manus</span><span className="pill">Kontrollgrind</span></div>
    </section>

    <section className="grid">
      <div className="card">
        <h2>1. Välj arbetsläge</h2>
        <div className="row"><button className={workMode==='own'?'btn':'btn secondary'} onClick={()=>setWorkMode('own')}>Jag har egna viner</button><button className={workMode==='theme'?'btn':'btn secondary'} onClick={()=>setWorkMode('theme')}>Skapa från tema</button></div>
        {workMode==='own'? <div style={{marginTop:16}}>
          <p className="muted small">Artikelnummer från Systembolaget eller fria vinnamn, ett per rad.</p>
          <textarea value={text} onChange={e=>setText(e.target.value)} />
          <div className="row" style={{marginTop:12}}><button className="btn" onClick={resolve} disabled={busy}>{busy?'Hämtar...':'Hämta och kontrollera'}</button><button className="btn secondary" onClick={()=>setText(defaultInputs)}>Standardlista</button></div>
        </div> : <div style={{marginTop:16}}>
          <p className="muted small">Beskriv provningen med få ord eller en längre idé. Appen ska fråga om temat är oklart.</p>
          <textarea value={theme} onChange={e=>setTheme(e.target.value)} />
          <div className="row" style={{marginTop:12}}><button className="btn" onClick={interpret} disabled={busy}>{busy?'Tolkar...':'Tolka tema'}</button><button className="btn secondary" onClick={()=>setTheme('Udda gröna druvor från Europa')}>Exempel</button></div>
        </div>}
      </div>

      <div className="card">
        <h2>2. Provningsläge & kvalitetsgrind</h2>
        <select value={mode} onChange={e=>setMode(e.target.value as Mode)}>
          <option value="open">Öppen provning</option>
          <option value="semiBlind">Halvblind provning</option>
          <option value="blind">Helblind provning</option>
        </select>
        <div className="paper" style={{marginTop:16}}>
          <h3>Redo för export</h3>
          {ready ? <p><b>{wines.length}</b> viner · {summary?.verifiedCount||0} verifierade · {summary?.partialCount ?? wines.length} kräver kontroll · {warningCount} varningar</p> : <p>Hämta en vinlista eller skapa ett temaförslag först.</p>}
          <ul className="check"><li>Produktfakta hålls isär från regionfakta.</li><li>Manuella ändringar bevaras i exporten.</li><li>Blind/halvblind avslöjar inte flaskan före facit.</li></ul>
        </div>
        <div className="row" style={{marginTop:12}}>
          <button className="btn" onClick={pptx} disabled={!ready}>Exportera PPTX</button>
          <button className="btn secondary" onClick={()=>html('infoblad')} disabled={!ready}>Infoblad</button>
          <button className="btn secondary" onClick={()=>html('protocol')} disabled={!ready}>Protokoll</button>
          <button className="btn secondary" onClick={()=>html('script')} disabled={!ready}>Ledarmanus</button>
        </div>
      </div>
    </section>

    {themeResult && workMode==='theme' && <section className="card" style={{marginTop:22}}>
      <h2>Tematolkning</h2>
      <div className="agreement"><h3>{themeResult.title}</h3><p>{themeResult.agreementText}</p></div>
      <div className="two"><div><h3>Hårda krav</h3><ul>{(themeResult.hardConstraints||[]).map((x:string,i:number)=><li key={i}>{x}</li>)}</ul></div><div><h3>Strategi</h3><ul>{(themeResult.strategy||[]).map((x:string,i:number)=><li key={i}>{x}</li>)}</ul></div></div>
      {themeResult.status==='needs_clarification' && <div className="warn"><b>Temat behöver förtydligas innan vinförslag:</b><ul>{themeResult.clarifyingQuestions.map((q:string,i:number)=><li key={i}>{q}</li>)}</ul></div>}
    </section>}

    {wines.length>0 && <section className="card" style={{marginTop:22}}>
      <h2>Kvällens viner — preview</h2>
      <div className="preview">{wines.map((w,i)=><div className="mini" key={i}><div className="miniBottle"></div><p>{mode==='open'?w.name:`Vin ${i+1}`}</p></div>)}</div>
    </section>}

    <section style={{marginTop:22}}>{wines.map((w,i)=><article className="wine" key={i}>
      <div className="bottle"><div className="label">{mode==='open'?'BILD':`VIN ${i+1}`}</div></div>
      <div><div className="kicker">{w.dataStatus==='verified'?'Verifierad':'Kontrollera'} · {w.sourceLabel}</div><h3>{mode==='open'?w.name:`Vin ${i+1}`}</h3><p className="muted">{mode==='open'?`${w.producer} · ${w.country} · ${w.region}`:mode==='semiBlind'?`${w.color} · ${w.type} · ledtrådar före facit`:'Helblind: identitet avslöjas i facitdelen'}</p>
      <div className="facts"><div className="fact"><span>Druvor/råvaror</span><b>{w.grapes}</b></div><div className="fact"><span>Volym/alkohol</span><b>{w.volume} · {w.alcohol}</b></div><div className="fact"><span>Bildyta</span><b>{mode==='open'?'Flaska + region':'Flaska först vid facit'}</b></div></div>
      <div className="warn"><b>Fantastisk fakta:</b> {w.amazingFacts?.[0]}</div>
      {w.warnings?.length>0 && <div className="warn"><b>Kontroll:</b> {w.warnings.join(' ')}</div>}
      <details style={{marginTop:10}}><summary>Redigera / komplettera uppgifter</summary><div className="editgrid">{editFields.map(([field,label])=><label key={field}><span>{label}</span><input value={w[field]||''} onChange={e=>updateWine(i,field,e.target.value)} /></label>)}</div><button className="btn secondary" style={{marginTop:12}} onClick={()=>resetWine(i)}>Återställ från källa/förslag</button></details>
      <details style={{marginTop:10}}><summary>Föreläsaranteckningar</summary><pre>{w.speakerNotes}</pre></details></div>
    </article>)}</section>
  </main>;
}
