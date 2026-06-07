import type { Wine, TastingMode } from './wineData';

export type ThemeStatus = 'ready' | 'needs_clarification';
export type ThemeInterpretation = {
  rawTheme: string;
  title: string;
  status: ThemeStatus;
  tastingMode: TastingMode;
  totalWines: number;
  hardConstraints: string[];
  softGoals: string[];
  clarifyingQuestions: string[];
  agreementText: string;
  strategy: string[];
  candidates: Wine[];
};

function lc(s: string) { return s.toLowerCase().normalize('NFKD'); }
function hasAny(t: string, words: string[]) { return words.some(w => t.includes(w)); }

function makeThemeWine(n: number, data: Partial<Wine> & { name: string }): Wine {
  const missing: string[] = [];
  for (const [k,label] of [['producer','producent'],['country','land'],['region','region'],['grapes','druvor/råvaror'],['alcohol','alkohol'],['taste','smakbeskrivning']] as const) {
    const v = (data as any)[k];
    if (!v || v === 'Ej angivet') missing.push(label);
  }
  const amazingFacts = data.amazingFacts || [
    'Visste ni att ett temavin ibland fungerar bäst som en roll i provningen innan exakt flaska är verifierad?',
    'Ett bra temaurval bygger på kontrast: klimat, druva, stil, struktur och prisnivå ska gärna bidra med olika lärdomar.',
    'Temaförslag ska alltid verifieras mot faktisk flaska innan skarp export används.'
  ];
  return {
    input: data.input || `temaförslag-${n}`,
    articleNumber: data.articleNumber,
    name: data.name,
    vintage: data.vintage || '',
    producer: data.producer || 'Verifieras senare',
    country: data.country || 'Verifieras senare',
    region: data.region || 'Verifieras senare',
    color: data.color || 'Verifieras senare',
    type: data.type || 'Temaförslag',
    grapes: data.grapes || 'Verifieras senare',
    price: data.price || 'Ej angivet',
    volume: data.volume || '750 ml',
    alcohol: data.alcohol || 'Ej angivet',
    taste: data.taste || 'Ej angivet',
    serving: data.serving || 'Anpassas efter vald flaska',
    food: data.food || 'Matchas efter slutligt vinval',
    sourceLabel: data.sourceLabel || 'AI-kurerat temaförslag · verifiera mot Systembolaget',
    sourceUrl: data.sourceUrl || 'https://www.systembolaget.se/sok/',
    dataStatus: data.dataStatus || 'needs_review',
    missing: data.missing || missing,
    warnings: data.warnings || ['Temaförslag: välj/verifiera faktisk flaska innan skarp kundexport.'],
    imageHint: data.imageHint || 'Flaskbild när verkligt vin är valt',
    regionHint: data.regionHint || 'Regionbild/karta efter verifierat ursprung',
    grapeHint: data.grapeHint || 'Druvbild/råvarubild när råvara är säker',
    wineryHint: data.wineryHint || 'Producent/vineri när faktisk producent är vald',
    amazingFacts,
    speakerNotes: `Temaförslag. Verifiera faktisk flaska, artikelnummer, druva/råvaror och alkoholhalt innan skarp export.\n\nVisste ni att…?\n${amazingFacts.map(f => '• ' + f).join('\n')}`
  };
}

function interpretationBase(rawTheme: string): Omit<ThemeInterpretation, 'candidates'> {
  return {
    rawTheme,
    title: 'Tematolkning',
    status: 'ready',
    tastingMode: 'open',
    totalWines: 6,
    hardConstraints: [],
    softGoals: [],
    clarifyingQuestions: [],
    agreementText: '',
    strategy: []
  };
}

function parseCount(raw: string, base: Omit<ThemeInterpretation, 'candidates'>) {
  const t = lc(raw);
  const mix = t.match(/(\d+)\s*(vita|vit)\s*\+\s*(\d+)\s*(röda|röd)/);
  if (mix) {
    const whites = Number(mix[1]); const reds = Number(mix[3]);
    base.totalWines = whites + reds;
    base.hardConstraints.push(`${whites} vita viner`, `${reds} röda viner`, `${base.totalWines} viner totalt`);
    return { whites, reds };
  }
  const numWord: Record<string, number> = { 'tre':3, 'fyra':4, 'fem':5, 'sex':6, 'sju':7, 'åtta':8, 'nio':9, 'tio':10 };
  for (const [w,n] of Object.entries(numWord)) if (t.includes(w + ' ')) base.totalWines = n;
  const m = t.match(/\b(\d+)\b/); if (m) base.totalWines = Number(m[1]);
  return null;
}

export function interpretTheme(rawTheme: string): ThemeInterpretation {
  const raw = rawTheme.trim() || 'Något kul och lärorikt';
  const t = lc(raw);
  const base = interpretationBase(raw);
  const colorMix = parseCount(raw, base);

  if (hasAny(t, ['halvblind'])) base.tastingMode = 'semiBlind';
  if (hasAny(t, ['blind', 'helblind'])) base.tastingMode = 'blind';

  if (hasAny(t, ['österrike', 'austria'])) base.hardConstraints.push('Ursprung: Österrike');
  if (hasAny(t, ['europa', 'europeiska'])) base.hardConstraints.push('Geografi: Europa');
  if (hasAny(t, ['röda', 'rött', 'röd '])) base.hardConstraints.push('Färg: rött');
  if (hasAny(t, ['vita', 'vitt', 'vit ', 'gröna druvor'])) base.hardConstraints.push('Färg: vitt/gröna druvor');
  if (hasAny(t, ['söta', 'sött', 'dessert'])) base.hardConstraints.push('Sötma/stil: sött dessertvin');
  if (hasAny(t, ['mousserande', 'bubbel', 'champagne'])) base.hardConstraints.push('Vintyp: mousserande');
  if (hasAny(t, ['alkoholstinna', 'kraftiga alkohol'])) base.hardConstraints.push('Alkohol: hög, verifierad alkoholhalt krävs');

  if (t.includes('utan grüner')) base.hardConstraints.push('Exkludera Grüner Veltliner');
  if (t.includes('inte chianti')) base.hardConstraints.push('Exkludera Chianti');

  let candidates: Wine[] = [];

  if (colorMix && hasAny(t, ['österrike', 'austria'])) {
    base.title = 'Blandad Österrikeprovning med fasta färgkrav';
    base.agreementText = `Jag tolkar temat som ${colorMix.whites} vita och ${colorMix.reds} röda viner från Österrike. Det är inte fri tolkning utan ett kravstyrt temauppdrag.`;
    base.strategy = ['Börja med friska vita viner för syra och aromatik.', 'Gå sedan över till röda viner med olika struktur: frukt, krydda och tannin.', 'Verifiera slutliga flaskor mot Systembolaget innan skarp export.'];
    const whites = [
      ['Österrikisk Riesling', 'Wachau / Kamptal / Kremstal', 'Riesling'],
      ['Südsteiermark Sauvignon Blanc', 'Südsteiermark', 'Sauvignon Blanc'],
      ['Österrikisk Weissburgunder eller Chardonnay', 'Burgenland / Niederösterreich', 'Weissburgunder / Chardonnay']
    ];
    const reds = [
      ['Blaufränkisch', 'Burgenland', 'Blaufränkisch'],
      ['Zweigelt', 'Niederösterreich / Burgenland', 'Zweigelt'],
      ['St. Laurent', 'Thermenregion / Burgenland', 'St. Laurent']
    ];
    candidates = [...whites.slice(0,colorMix.whites).map((x,i)=>makeThemeWine(i+1,{ name:x[0], country:'Österrike', region:x[1], color:'Vitt', type:'Stillavin', grapes:x[2], amazingFacts:[`Visste ni att ${x[0]} kan visa en helt annan sida av Österrike än den klassiska bilden av Grüner Veltliner?`, 'Österrikes vita viner är ofta pedagogiskt starka eftersom de kombinerar frisk syra med tydlig ursprungskänsla.', 'Jämför syra, aromatik och kropp innan ni diskuterar druvnamnet.'] })),
      ...reds.slice(0,colorMix.reds).map((x,i)=>makeThemeWine(colorMix.whites+i+1,{ name:x[0], country:'Österrike', region:x[1], color:'Rött', type:'Stillavin', grapes:x[2], amazingFacts:[`Visste ni att ${x[2]} är en viktig nyckel till Österrikes röda identitet?`, 'Österrikiska röda viner är ofta svalare, friskare och mer kryddiga än många förväntar sig.', 'Det här är ett bra steg för att jämföra tannin, frukt och syra efter de vita vinerna.'] }))];
  } else if (hasAny(t, ['vita söta dessertviner', 'söta dessert', 'dessertviner'])) {
    base.title = 'Vita söta dessertviner';
    base.agreementText = 'Jag tolkar temat som vita, söta dessertviner. Färg, sötma och dessertstil är hårda krav.';
    base.strategy = ['Jämför olika söta stilar: ädelröta, sen skörd, isvin och aromatiska dessertviner.', 'Välj bara viner där sötma/stil kan verifieras.', 'Servera små mängder och diskutera balans mellan socker och syra.'];
    const arr = [['Sauternes eller Barsac','Frankrike','Bordeaux','Semillon / Sauvignon Blanc'],['Tokaji Aszú','Ungern','Tokaj','Furmint / Hárslevelü'],['Riesling Beerenauslese','Tyskland/Österrike','Mosel / Rheingau / Burgenland','Riesling'],['Eiswein','Tyskland/Österrike/Kanada','Svalklimat','Riesling eller annan vit druva'],['Söt Muscat','Frankrike/Medelhavet','Muscat-region','Muscat'],['Passito bianco','Italien','Veneto / Sicilien / Toscana','Torkade vita druvor']];
    candidates = arr.map((x,i)=>makeThemeWine(i+1,{ name:x[0], country:x[1], region:x[2], color:'Vitt', type:'Sött dessertvin', grapes:x[3], amazingFacts:[`Visste ni att ${x[0]} visar hur sötma kan balanseras av syra, aromatik och koncentration?`, 'I dessertviner är balansen viktigare än sockermängden i sig.', 'Be deltagarna jämföra hur sötman påverkar eftersmak och matmatchning.'] }));
  } else if (hasAny(t, ['alkoholstinna', 'kraftiga röda'])) {
    base.title = 'Alkoholstinna röda viner';
    base.agreementText = 'Jag tolkar temat som röda viner med hög, verifierbar alkoholhalt. Vita, rosé och viner utan alkoholhalt får inte ingå.';
    base.hardConstraints.push('Endast röda viner', 'Alkoholhalt bör verifieras, normalt minst 14,5 %');
    base.clarifyingQuestions.push('Ska gränsen för “alkoholstinna” vara minst 14,5 %, minst 15 % eller vill du sätta en egen gräns?');
    base.strategy = ['Välj kraftiga röda från varma ursprung eller koncentrerade stilar.', 'Verifiera alkoholhalt innan export.', 'Diskutera om alkohol känns balanserad eller eldig.'];
    const arr = [['Amarone della Valpolicella','Italien','Veneto','Corvina/Rondinella', 'Rött'],['Primitivo di Manduria','Italien','Apulien','Primitivo','Rött'],['Priorat','Spanien','Katalonien','Garnacha/Carignan','Rött'],['Australisk Shiraz','Australien','Barossa/McLaren Vale','Shiraz','Rött'],['Kalifornisk Zinfandel','USA','Kalifornien','Zinfandel','Rött'],['Södra Rhône GSM','Frankrike','Rhône','Grenache/Syrah/Mourvèdre','Rött']];
    candidates = arr.map((x,i)=>makeThemeWine(i+1,{ name:x[0], country:x[1], region:x[2], grapes:x[3], color:x[4], type:'Kraftigt rött vin', alcohol:'Verifieras · mål minst 14,5 %', amazingFacts:[`Visste ni att ${x[0]} kan användas för att diskutera skillnaden mellan hög alkohol och balans?`, 'Hög alkohol behöver inte vara ett fel — men den måste bäras av frukt, syra, tannin eller sötma.', 'Be deltagarna känna efter om värmen kommer i doften, mittpaletten eller eftersmaken.'] }));
  } else if (hasAny(t, ['udda gröna', 'udda vita druvor'])) {
    base.title = 'Udda gröna druvor från Europa';
    base.agreementText = 'Jag tolkar temat som vita viner på mindre vanliga gröna druvor från Europa. Röda viner, blå druvor och teinturier får inte ingå.';
    base.hardConstraints.push('Endast vita viner', 'Gröna druvor', 'Europeiska ursprung');
    base.strategy = ['En druva per vin eller tydlig huvudråvara.', 'Fokusera på upptäckarglädje och kontrast.', 'Verifiera råvaror innan skarp export.'];
    const arr = [['Assyrtiko','Grekland','Santorini','Assyrtiko'],['Carricante','Italien','Etna','Carricante'],['Furmint','Ungern','Tokaj','Furmint'],['Godello','Spanien','Galicien / Bierzo','Godello'],['Ribolla Gialla','Italien/Slovenien','Friuli / Brda','Ribolla Gialla'],['Savagnin','Frankrike','Jura','Savagnin']];
    candidates = arr.map((x,i)=>makeThemeWine(i+1,{ name:x[0], country:x[1], region:x[2], color:'Vitt', type:'Stillavin', grapes:x[3], amazingFacts:[`Visste ni att ${x[0]} ofta öppnar dörren till ett vinland eller en region som många deltagare inte provat tidigare?`, 'Udda druvor fungerar bäst pedagogiskt när varje vin får en tydlig roll i jämförelsen.', 'Be deltagarna fundera på om det är druvan, platsen eller vinmakningen som märks mest.'] }));
  } else if (hasAny(t, ['pinot noir'])) {
    base.title = 'Pinot Noir från olika ursprung';
    base.agreementText = 'Jag tolkar temat som en en-druveprovning: Pinot Noir från flera länder eller regioner.';
    base.hardConstraints.push('Samma druva: Pinot Noir', 'Gärna flera ursprung');
    const arr = [['Bourgogne Pinot Noir','Frankrike','Bourgogne'],['Tysk Spätburgunder','Tyskland','Ahr / Baden / Pfalz'],['Oregon Pinot Noir','USA','Willamette Valley'],['Nya Zeeland Pinot Noir','Nya Zeeland','Central Otago / Marlborough'],['Chile svalklimat Pinot Noir','Chile','Casablanca / Leyda'],['Sydafrika Pinot Noir','Sydafrika','Hemel-en-Aarde']];
    candidates = arr.map((x,i)=>makeThemeWine(i+1,{ name:x[0], country:x[1], region:x[2], color:'Rött', type:'Stillavin', grapes:'Pinot Noir', amazingFacts:[`Visste ni att Pinot Noir är en av världens mest platskänsliga blå druvor?`, 'Samma druva kan ge helt olika uttryck beroende på klimat, jordmån och vinmakning.', 'Låt deltagarna jämföra färgintensitet, röd frukt, krydda och tanninstruktur.'] }));
  } else if (hasAny(t, ['en druva'])) {
    base.title = 'En-druveprovning behöver förtydligas';
    base.status = 'needs_clarification';
    base.agreementText = 'Jag förstår att provningen ska kretsa kring en enda druva, men druvan är inte angiven.';
    base.clarifyingQuestions.push('Vilken druva ska provningen kretsa kring? Exempel: Pinot Noir, Riesling, Chardonnay, Syrah eller Sauvignon Blanc.');
    candidates = [];
  } else if (hasAny(t, ['udda vinländer'])) {
    base.title = 'Udda vinländer behöver avstämning';
    base.status = 'needs_clarification';
    base.agreementText = 'Jag tolkar temat som vinländer som är oväntade för svenska provningsdeltagare, men “udda” är ett relativt begrepp.';
    base.clarifyingQuestions.push('Ska Sverige räknas som udda vinland eller exkluderas?');
    base.clarifyingQuestions.push('Vill du inkludera gränsfall som Georgien/Kaukasus?');
    base.clarifyingQuestions.push('Ska stora men för oss ovanliga vinländer som Kina räknas som udda?');
    candidates = [];
  } else {
    base.title = 'Öppet tema – behöver bättre riktning';
    base.status = 'needs_clarification';
    base.agreementText = 'Temat är för öppet för att skapa ett säkert vinförslag utan risk för felaktiga utfyllnader.';
    base.clarifyingQuestions.push('Vill du att provningen ska styras av land/region, druva, stil, mat, pris eller blindprovning?');
    base.clarifyingQuestions.push('Ska urvalet vara lättsamt, pedagogiskt, exklusivt eller överraskande?');
    candidates = [];
  }

  if (base.status === 'ready' && candidates.length === 0) {
    base.status = 'needs_clarification';
    base.clarifyingQuestions.push('Jag saknar tillräckligt säkra vinroller för temat. Vill du precisera färg, land, druva eller stil?');
  }

  return { ...base, candidates: candidates.slice(0, base.totalWines) };
}
