export type TastingMode = 'open' | 'semiBlind' | 'blind';
export type DataStatus = 'verified' | 'partial' | 'external' | 'needs_review';

export type Wine = {
  input: string;
  articleNumber?: string;
  name: string;
  vintage?: string;
  producer?: string;
  country?: string;
  region?: string;
  color?: string;
  type?: string;
  grapes?: string;
  price?: string;
  volume?: string;
  alcohol?: string;
  taste?: string;
  serving?: string;
  food?: string;
  sourceLabel: string;
  sourceUrl?: string;
  dataStatus: DataStatus;
  missing: string[];
  warnings: string[];
  imageHint?: string;
  regionHint?: string;
  grapeHint?: string;
  wineryHint?: string;
  amazingFacts: string[];
  speakerNotes: string;
};

export type ResolveResponse = {
  wines: Wine[];
  verificationSummary: {
    readyForExport: boolean;
    verifiedCount: number;
    partialCount: number;
    warningCount: number;
    notes: string[];
  };
};

const db: Record<string, Partial<Wine>> = {
  '793504': {
    articleNumber: '793504', name: 'Gato Negro Cabernet Sauvignon', vintage: '2025', producer: 'Viña San Pedro', country: 'Chile', region: 'Valle Central', color: 'Rött', type: 'Stillavin', grapes: 'Cabernet sauvignon', price: '37 kr', volume: '250 ml', alcohol: '13 %', taste: 'Fruktig smak med inslag av svarta vinbär, örter och plommon.', serving: 'Serveras vid cirka 16–18°C.', food: 'Passar till enklare kötträtter, grillat eller vegetariska rätter med rostade toner.', sourceLabel: 'Systembolaget, verifierad referens', sourceUrl: 'https://www.systembolaget.se/produkt/vin/gato-negro-793504/', dataStatus: 'verified', imageHint: 'Flaskbild från Systembolaget, liten PET-flaska', regionHint: 'Valle Central med Anderna som klimatpåverkande fond', grapeHint: 'Cabernet sauvignon-klase eller druvdiagram', wineryHint: 'Viña San Pedro / chilenskt vingårdslandskap', amazingFacts: ['Visste ni att Chile är ett av få större vinländer där vinlusen phylloxera aldrig fick samma förödande genomslag som i Europa?', 'Chile är som en naturlig vinö: Stilla havet, Anderna, Atacama och Patagonien skapar tydliga geografiska gränser.', 'Cabernet Sauvignon från Chile får ofta tydlig mörk frukt och örtighet tack vare soliga dagar och svalare nätter.']
  },
  '7063101': {
    articleNumber: '7063101', name: 'Chablis Le Finage La Chablisienne', vintage: '2024', producer: 'La Chablisienne', country: 'Frankrike', region: 'Bourgogne, Chablis', color: 'Vitt', type: 'Stillavin', grapes: 'Chardonnay', price: 'Ej angivet', volume: '750 ml', alcohol: 'Ej angivet', taste: 'Friskt, mineraliskt och citrusdrivet uttryck med tydlig syra.', serving: 'Serveras vid cirka 8–10°C.', food: 'Passar till skaldjur, fisk och friska getostar.', sourceLabel: 'Systembolaget, verifierad referens', sourceUrl: 'https://www.systembolaget.se/produkt/vin/chablis-le-finage-7063101/', dataStatus: 'verified', imageHint: 'Flaskbild från Systembolaget', regionHint: 'Chablis, norra Bourgogne, gärna karta eller kalkstensbild', grapeHint: 'Chardonnay i svalklimat', wineryHint: 'La Chablisienne / kooperativ / vingårdar i Chablis', amazingFacts: ['Visste ni att Chablis görs på Chardonnay men ofta smakar helt annorlunda än ekad Chardonnay från varmare klimat?', 'Chablis ligger så långt norrut att syran ofta blir en av vinets tydligaste signaturer.', 'Regionens berömda kalkrika jordar kopplas ofta till gamla marina fossil och en nästan ostronskal-lik mineralassociation.']
  },
  '7710701': {
    articleNumber: '7710701', name: 'Tr3 Apor Bubbel Hallon & Persika', producer: 'Ej angivet', country: 'EU', region: 'Ej angivet', color: 'Mousserande', type: 'Smaksatt mousserande vin', grapes: 'Ej angivet', price: '79 kr', volume: '750 ml', alcohol: '8,5 %', taste: 'Fruktig, söt och tydligt smaksatt stil med hallon och persika.', serving: 'Serveras väl kyld.', food: 'Passar som lättsam aperitif eller till fruktiga desserter.', sourceLabel: 'Systembolaget, verifierad referens', sourceUrl: 'https://www.systembolaget.se/produkt/vin/tr3-apor-7710701/', dataStatus: 'verified', imageHint: 'Flaskbild från Systembolaget', regionHint: 'Ej regionspecifikt, använd gärna grafisk bubbel-/aperitifbild', grapeHint: 'Ingen druvbild om råvaror inte är verifierade', wineryHint: 'Produkt-/varumärkesbild snarare än vingård', amazingFacts: ['Visste ni att smaksatta mousserande viner bör behandlas som en egen kategori i provningar, eftersom aromerna inte enbart kommer från druvor?', 'Det här vinet är ett bra exempel på varför råvaror och smaksättning inte får blandas ihop med druvsorter i produktfakta.', 'I provningspedagogik kan ett sådant vin användas för att visa skillnaden mellan druvkaraktär och tillsatt/fruktig aromprofil.']
  },
  '153301': {
    articleNumber: '153301', name: 'Quinta do Paral', vintage: '2024', producer: 'Quinta do Paral', country: 'Portugal', region: 'Alentejo', color: 'Vitt', type: 'Stillavin', grapes: 'Antão vaz, Verdelho, Viognier, Vermentino', price: '129 kr', volume: '750 ml', alcohol: '13 %', taste: 'Fruktig och frisk smak med inslag av citrus, päron, stenfrukt och örter.', serving: 'Serveras vid cirka 8–10°C.', food: 'Passar till fisk, skaldjur och ljusare rätter.', sourceLabel: 'Systembolaget, verifierad råvarutolkning', sourceUrl: 'https://www.systembolaget.se/produkt/vin/quinta-do-paral-153301/', dataStatus: 'verified', imageHint: 'Flaskbild från Systembolaget', regionHint: 'Alentejo, Portugal, gärna landskaps-/vingårdsbild', grapeHint: 'Antão Vaz eller portugisiska vita druvor', wineryHint: 'Quinta do Paral / Alentejo-egendom', amazingFacts: ['Visste ni att Alentejo ofta förknippas med röda viner, men regionens vita viner kan få imponerande fräschör när lokala druvor kombineras smart?', 'Antão Vaz är en av Portugals viktiga vita druvor och kan ge både kropp och citrusdriven friskhet.', 'Blandningen av lokala och internationella druvor gör vinet pedagogiskt intressant: det visar hur tradition och modern stil kan mötas.']
  },
  '759801': {
    articleNumber: '759801', name: 'Moët & Chandon Rosé Impérial', producer: 'Moët & Chandon', country: 'Frankrike', region: 'Champagne', color: 'Rosé', type: 'Mousserande', grapes: 'Ej angivet', price: '629 kr', volume: '750 ml', alcohol: '12,5 %', taste: 'Bärig och mycket frisk roséchampagne med röda bär och citrusliknande fräschör.', serving: 'Serveras vid cirka 8–10°C.', food: 'Passar till aperitif, skaldjur, ljust kött eller bäriga desserter.', sourceLabel: 'Systembolaget, verifierad referens', sourceUrl: 'https://www.systembolaget.se/produkt/vin/moet-chandon-759801/', dataStatus: 'verified', imageHint: 'Flaskbild från Systembolaget', regionHint: 'Champagne, Frankrike, gärna karta eller källarbild', grapeHint: 'Champagne-regionfakta, men inte produktdruvor om de saknas', wineryHint: 'Champagnehus/källare i Épernay', amazingFacts: ['Visste ni att roséchampagne ofta skapas genom assemblage, där stilla rött vin kan blandas in i den mousserande basen?', 'Champagne är en av få vinregioner där själva metoden och lagringen på jästfällning är lika central i berättelsen som druvorna.', 'Exakt druvblandning ska inte anges som produktfakta om den inte finns verifierad för just cuvéen. Generell Champagne-kunskap hör hemma i föreläsaranteckningarna.']
  }
};

function externalWine(input: string): Wine {
  return enrich({ input, name: input, sourceLabel: 'Extern vinsökning krävs', sourceUrl: `https://www.google.com/search?q=${encodeURIComponent(input + ' wine producer region grapes')}`, dataStatus: 'external', missing: ['producent', 'land/region', 'druvor/råvaror', 'pris', 'alkohol', 'smakbeskrivning'], warnings: ['Detta vin behöver verifieras via extern källa innan export används skarpt.'], amazingFacts: ['Visste ni att externa viner bör verifieras mot producent eller importör innan produktfakta används i presentationen?', 'För externa viner är producentens egen webbplats normalt den bästa första källan för druvor, årgång och vinmakning.'] });
}

function inferArticle(input: string): Wine {
  const ref = db[input];
  if (!ref) {
    return enrich({ input, articleNumber: input, name: `Systembolaget-artikel ${input}`, sourceLabel: 'Systembolaget-länk skapad, produktdata ej verifierad', sourceUrl: `https://www.systembolaget.se/sok/?text=${input}`, dataStatus: 'needs_review', missing: ['namn', 'producent', 'land/region', 'druvor/råvaror', 'pris', 'volym', 'alkohol'], warnings: ['Artikelnummer identifierat, men produktdata behöver hämtas eller kompletteras manuellt.'], amazingFacts: ['Öppna källan och komplettera produktfakta innan skarp export.', 'Hellre tomma fält än gissade produktfakta. Generell regionkunskap kan däremot användas i föreläsaranteckningar.'] });
  }
  return enrich({ input, ...ref } as Wine);
}

function enrich(w: Partial<Wine> & { input: string; name: string }): Wine {
  const missing: string[] = [];
  const checks: [keyof Wine, string][] = [['producer','producent'],['country','land'],['region','region'],['grapes','druvor/råvaror'],['volume','volym'],['alcohol','alkohol'],['taste','smakbeskrivning']];
  for (const [k,label] of checks) if (!w[k] || w[k] === 'Ej angivet') missing.push(label);
  const facts = (w.amazingFacts && w.amazingFacts.length ? w.amazingFacts : ['Visste ni att vinets sammanhang ofta är minst lika pedagogiskt som själva produktfaktan?']);
  const final: Wine = { input: w.input, articleNumber: w.articleNumber, name: w.name, vintage: w.vintage || '', producer: w.producer || 'Ej angivet', country: w.country || 'Ej angivet', region: w.region || 'Ej angivet', color: w.color || 'Ej angivet', type: w.type || 'Ej angivet', grapes: normalizeGrapes(w.grapes || 'Ej angivet'), price: w.price || 'Ej angivet', volume: w.volume || 'Ej angivet', alcohol: w.alcohol || 'Ej angivet', taste: w.taste || 'Ej angivet', serving: w.serving || 'Ej angivet', food: w.food || 'Ej angivet', sourceLabel: w.sourceLabel || 'Ej angivet', sourceUrl: w.sourceUrl, dataStatus: w.dataStatus || 'partial', missing: w.missing || missing, warnings: w.warnings || [], imageHint: w.imageHint || 'Flaskbild/producentbild placeras här när bildmotorn är kopplad.', regionHint: w.regionHint || 'Region-/karta-/terroirbild placeras här.', grapeHint: w.grapeHint || 'Druv-/råvarubild eller neutral pedagogisk bild.', wineryHint: w.wineryHint || 'Producent-/vineri-/landskapsbild.', amazingFacts: facts, speakerNotes: '' };
  final.speakerNotes = buildSpeakerNotes(final);
  return final;
}

function normalizeGrapes(s: string) { return s.replace(/Pinot Meunier/gi, 'Meunier'); }

function buildSpeakerNotes(w: Wine) {
  const facts = (w.amazingFacts || []).map(f => `• ${f}`).join('\n');
  return `Säg ungefär så här\nPresenterar vi ${w.name === w.input ? 'det här vinet' : w.name}, kan vi först låta deltagarna själva beskriva doft, smak och struktur innan vi fyller på med fakta. Håll produktfakta och generell vinkunskap isär.\n\nVisste ni att…?\n${facts}\n\nOm druvan/råvarorna\n${w.grapes && w.grapes !== 'Ej angivet' ? `${w.grapes} är centralt för hur vinet upplevs. Be deltagarna fundera på om druvkaraktären märks mest i doften, syran, frukten eller eftersmaken.` : 'Druvor/råvaror är inte verifierade i produktfakta. Använd därför inte gissade druvor i presentationen. Prata i stället om stil, ursprung och struktur.'}\n\nOm regionen/landet\n${w.country !== 'Ej angivet' || w.region !== 'Ej angivet' ? `${w.country} · ${w.region}: koppla gärna vinet till klimat, tradition och mat. Om regionen är okänd, håll resonemanget mer generellt.` : 'Regionen behöver verifieras. Undvik geografiska slutsatser tills källan är kontrollerad.'}\n\nFråga till deltagarna\nVad märker ni först: frukt, syra, sötma, tannin, mousse, alkohol eller ursprungskänsla?\n\nKoppling till föregående vin\nJämför struktur snarare än bara smak: känns detta vin lättare, fylligare, friskare, sötare eller mer aromatiskt än det föregående?`;
}


export function buildLayeredSpeakerNotes(w: Wine, kind: string, mode: TastingMode): string {
  const facts = (w.amazingFacts && w.amazingFacts.length ? w.amazingFacts : ['Vinets sammanhang är ofta lika lärorikt som produktfaktan.']);
  const fact1 = facts[0] || 'Vinets struktur kan ge ledtrådar innan identiteten avslöjas.';
  const fact2 = facts[1] || 'Klimat, jordmån och tradition formar ofta vinstilen mer än en enskild doft gör.';
  const fact3 = facts[2] || 'Jämförelse mellan vinerna gör provningen mer pedagogisk än isolerade fakta.';
  const origin = `${w.country || 'Ej angivet'} · ${w.region || 'Ej angivet'}`;
  const fullIdentity = `${w.name}${w.vintage ? ' ' + w.vintage : ''}${w.producer && w.producer !== 'Ej angivet' ? ' · ' + w.producer : ''}`;
  const grapes = w.grapes && w.grapes !== 'Ej angivet' ? w.grapes : 'Ej angivet';

  if (mode === 'open') {
    if (kind === 'wine-overview') return `SÄG UNGEFÄR SÅ HÄR\nBörja med ${fullIdentity}. Håll det kort: deltagarna ska först få en tydlig bild av vad de har i glaset, inte en hel föreläsning direkt.\n\nHUVUDPOÄNG\nLyft vinets stil: ${w.color || 'Ej angivet'} · ${w.type || 'Ej angivet'} · ${w.volume || 'Ej angivet'} · ${w.alcohol || 'Ej angivet'}. Be deltagarna lägga märke till första intrycket: frukt, syra, fyllighet, sötma/tannin/mousse och eftersmak.\n\nVISSTE NI ATT…?\n${fact1}\n\nFRÅGA TILL DELTAGARNA\nVad märker ni först i vinet innan ni börjar analysera detaljerna?`;
    if (kind === 'story') return `SÄG UNGEFÄR SÅ HÄR\nNu byter du från produktfakta till berättelse. Koppla vinet till plats, druva/råvara, klimat och producentens sammanhang.\n\nREGION / LAND\n${origin}. Prata om vad platsen kan bidra med: klimat, jordmån, tradition, matvanor eller historik.\n\nDRUVA / RÅVARA\n${grapes !== 'Ej angivet' ? `${grapes}. Lyft hur råvaran påverkar arom, kropp, syra och eftersmak.` : 'Druvor/råvaror är inte verifierade för detta vin. Använd inte gissade druvor som produktfakta; prata hellre om stil och ursprung.'}\n\nVISSTE NI ATT…?\n${fact2}\n\nBILDIDÉ\nHär passar karta, vingård, druva/råvara, jordmån eller producentmiljö bättre än ännu en faktatabell.`;
    if (kind === 'tasting') return `SÄG UNGEFÄR SÅ HÄR\nNu gör du sliden praktisk. Låt deltagarna jämföra sina intryck och koppla vinet till servering och mat.\n\nSMAK OCH SERVERING\nSmak: ${w.taste || 'Ej angivet'}\nServering: ${w.serving || 'Ej angivet'}\nMat: ${w.food || 'Ej angivet'}\n\nVISSTE NI ATT…?\n${fact3}\n\nFRÅGA TILL DELTAGARNA\nVilken maträtt skulle lyfta det här vinet bäst — och vad i vinet gör att ni tänker så?`;
  }

  if (mode === 'semiBlind') {
    if (kind === 'blind-start') return `SÄG UNGEFÄR SÅ HÄR\nAvslöja inte vinets namn, producent, exakt ursprung eller flaska. Börja med ren sensorik: färg, doftintensitet, syra, fyllighet, eventuell sötma, tannin eller mousse.\n\nTIDIG KURIOSA UTAN FACIT\nVisste ni att en av de bästa vägarna i halvblind provning är att först beskriva struktur, inte gissa etikett? Syra, kropp, alkohol och aromintensitet ger ofta bättre ledtrådar än enskilda doftord.\n\nFRÅGA TILL DELTAGARNA\nKänns vinet lätt eller fylligt? Friskt eller mjukt? Ungt eller mer utvecklat?`;
    if (kind === 'clue-style') return `SÄG UNGEFÄR SÅ HÄR\nNu kan du ge första ledtråden utan att avslöja identiteten. Prata om stilfamilj och struktur.\n\nLEDTRÅD 1 — STIL\nDet här vinet rör sig i riktning: ${w.color || 'Ej angivet'} · ${w.type || 'Ej angivet'}. Be deltagarna fundera över om stilen känns sval, varm, klassisk, modern, lättsam eller gastronomisk.\n\nVISSTE NI ATT…?\nI halvblind provning är stil ofta en säkrare första ledtråd än land. Ett vin kan bära många nationella uttryck, men strukturen avslöjar ofta klimat och vinmakning.\n\nFRÅGA\nVilken typ av mat skulle ni spontant associera till den här stilen?`;
    if (kind === 'clue-context') return `SÄG UNGEFÄR SÅ HÄR\nNu kan du ge en andra ledtråd som leder närmare facit, men fortfarande utan producent eller namn.\n\nLEDTRÅD 2 — KONTEXT\nTänk på klimat, tradition och ursprung. ${w.country !== 'Ej angivet' ? `Vinet har koppling till ${w.country}, men vänta med exakt producent och namn.` : 'Ursprunget är inte verifierat, så håll ledtråden bred.'}\n\nVISSTE NI ATT…?\n${fact1}\n\nFRÅGA\nVilken ledtråd känns starkast nu: struktur, aromatik, ursprungskänsla eller vintyp?`;
    if (kind === 'answer') return `SÄG UNGEFÄR SÅ HÄR\nNu kommer facit: ${fullIdentity}. Knyt ihop deltagarnas hypoteser med fakta och visa flaskan först nu.\n\nFACITFAKTA\nProducent: ${w.producer || 'Ej angivet'}\nUrsprung: ${origin}\nDruvor/råvaror: ${grapes}\nVolym/alkohol: ${w.volume || 'Ej angivet'} · ${w.alcohol || 'Ej angivet'}\n\nVISSTE NI ATT…?\n${fact2}\n\nAVSLUTANDE FRÅGA\nVilken ledtråd pekade mest mot facit när ni nu vet vad vinet är?`;
  }

  if (mode === 'blind') {
    if (kind === 'blind-start') return `SÄG UNGEFÄR SÅ HÄR\nHär ska ingenting avslöjas. Inga namn, inga druvor, inga regioner, inga flaskor. Låt deltagarna bara observera och formulera hypoteser.\n\nFÖRSTA UPPGIFTEN\nBe dem beskriva färg, doftintensitet, fruktmognad, syra, fyllighet, tannin/sötma/mousse och längd.\n\nVISSTE NI ATT…?\nBlindprovning handlar mindre om att ”gissa rätt direkt” och mer om att bygga en logisk kedja av observationer.\n\nFRÅGA\nVilka tre saker i glaset är mest tydliga just nu?`;
    if (kind === 'clue-sensory') return `SÄG UNGEFÄR SÅ HÄR\nGe bara en bred sensorisk ledtråd. Fortfarande inget ursprung, ingen druva och ingen producent.\n\nLEDTRÅD 1 — SENSORIK\nFundera på om vinet känns svalt eller varmt, ungt eller utvecklat, lätt eller fylligt, aromatiskt eller mer återhållet.\n\nVISSTE NI ATT…?\nHög syra kan peka mot svalare klimat eller tidig skörd, medan hög alkohol ofta pekar mot mognare druvor eller varmare växtplats — men inget av detta räcker ensamt som facit.\n\nFRÅGA\nVilken hypotes vågar ni formulera utan att veta land eller druva?`;
    if (kind === 'clue-structure') return `SÄG UNGEFÄR SÅ HÄR\nNu kan du ge en strukturell ledtråd som för gruppen närmare facit men fortfarande håller presentationen blind.\n\nLEDTRÅD 2 — STRUKTUR\nTyp: ${w.type || 'Ej angivet'}. Färg/stil: ${w.color || 'Ej angivet'}. Alkohol: ${w.alcohol || 'Ej angivet'}. Använd detta som pusselbitar, inte som facit.\n\nVISSTE NI ATT…?\n${fact1}\n\nFRÅGA\nÄndrar den här ledtråden er första gissning? Varför?`;
    if (kind === 'answer') return `SÄG UNGEFÄR SÅ HÄR\nNu avslöjar du vinet: ${fullIdentity}. Visa flaskan och koppla direkt tillbaka till gruppens observationer.\n\nFACITFAKTA\nProducent: ${w.producer || 'Ej angivet'}\nUrsprung: ${origin}\nDruvor/råvaror: ${grapes}\nSmak: ${w.taste || 'Ej angivet'}\n\nVISSTE NI ATT…?\n${fact2}\n${fact3 !== fact2 ? '\n' + fact3 : ''}\n\nFRÅGA\nVad i glaset var lättast att tolka — och vad lurade er?`;
  }

  return `SÄG UNGEFÄR SÅ HÄR\nAnvänd denna slide som strukturstöd och undvik att läsa innantill.\n\nVISSTE NI ATT…?\n${facts.map(f => '• ' + f).join('\n')}\n\nFRÅGA\nVad tar ni med er från detta vin jämfört med det föregående?`;
}

export function resolveInputs(inputs: string[]): ResolveResponse {
  const wines = inputs.filter(Boolean).map(x => /^\d+$/.test(x.trim()) ? inferArticle(x.trim()) : externalWine(x.trim()));
  return { wines, verificationSummary: { readyForExport: wines.length > 0, verifiedCount: wines.filter(w=>w.dataStatus==='verified').length, partialCount: wines.filter(w=>w.dataStatus!=='verified').length, warningCount: wines.reduce((a,w)=>a+w.warnings.length,0), notes: ['Kontrollera varningar före skarp kundvisning.', 'Manuella ändringar ska alltid bevaras tills användaren väljer återställning.', 'Produktfakta och generell regionfakta hålls separerade.'] } };
}

export function buildPremiumSlidePlan(wines: Wine[], mode: TastingMode) {
  const plan: {title:string; kind:string; wine?: Wine; bullets:string[]}[] = [];
  plan.push({ title: 'Vinprovning', kind: 'title', bullets: ['XMPL Signature Wine', modeLabel(mode)] });
  plan.push({ title: 'Kvällens upplägg', kind: 'agenda', bullets: ['Tema och syfte', 'Provningsmetodik', 'Vin för vin', 'Jämförelse och samtal'] });
  plan.push({ title: 'Så provar vi', kind: 'method', bullets: ['Titta: färg och klarhet', 'Dofta: frukt, utveckling och ursprung', 'Smaka: syra, fyllighet, balans och längd'] });
  plan.push({ title: 'Kvällens viner', kind: mode === 'open' ? 'lineup' : 'hidden-lineup', bullets: wines.map((w,i)=> mode === 'open' ? `${i+1}. ${w.name}` : `${i+1}. Vin ${i+1}`) });
  wines.forEach((w,i)=>{
    const noIdentity = [`Vin ${i+1}`, 'Bedöm färg, doft, smak och struktur innan facit.', 'Skriv ner första intrycket innan ledtrådarna kommer.'];
    if (mode === 'open') {
      plan.push({ title: `Vin ${i+1} — ${w.name}`, kind: 'wine-overview', wine: w, bullets: [w.producer || 'Producent ej angiven', `${w.country} · ${w.region}`, `${w.grapes}`, `${w.volume} · ${w.alcohol}`] });
      plan.push({ title: `Ursprung & berättelse`, kind: 'story', wine: w, bullets: [`Region: ${w.region}`, `Bildyta: ${w.regionHint}`, ...w.amazingFacts.slice(0,2)] });
      plan.push({ title: `Provning & samtal`, kind: 'tasting', wine: w, bullets: [`Smak: ${w.taste}`, `Servering: ${w.serving}`, `Mat: ${w.food}`] });
    } else if (mode === 'semiBlind') {
      plan.push({ title: `Vin ${i+1} — första intrycket`, kind: 'blind-start', wine: w, bullets: noIdentity });
      plan.push({ title: `Vin ${i+1} — ledtråd 1: stil`, kind: 'clue-style', wine: w, bullets: [`Stil: ${w.color} · ${w.type}`, 'Fokusera på syra, fyllighet, aromatik och eventuell mousse.'] });
      plan.push({ title: `Vin ${i+1} — ledtråd 2: kontext`, kind: 'clue-context', wine: w, bullets: [`Bred kontext: ${w.country !== 'Ej angivet' ? w.country : 'ej avslöjat ännu'}`, 'Vänta med producent och namn tills gruppen har diskuterat.'] });
      plan.push({ title: `Facit — ${w.name}`, kind: 'answer', wine: w, bullets: [`${w.producer}`, `${w.country} · ${w.region}`, `${w.grapes}`, `${w.volume} · ${w.alcohol}`] });
    } else {
      plan.push({ title: `Vin ${i+1}`, kind: 'blind-start', wine: w, bullets: noIdentity });
      plan.push({ title: `Vin ${i+1} — ledtråd 1: sensorik`, kind: 'clue-sensory', wine: w, bullets: ['Titta på färg och intensitet.', 'Gissa ålder, stil och struktur utan att prata ursprung ännu.'] });
      plan.push({ title: `Vin ${i+1} — ledtråd 2: struktur`, kind: 'clue-structure', wine: w, bullets: [`Struktur: ${w.color} · ${w.type}`, `Alkohol: ${w.alcohol}`] });
      plan.push({ title: `Facit — ${w.name}`, kind: 'answer', wine: w, bullets: [`${w.producer}`, `${w.country} · ${w.region}`, `${w.grapes}`, `${w.volume} · ${w.alcohol}`] });
    }
  });
  plan.push({ title: 'Jämförelse', kind: 'compare', bullets: ['Vilket vin hade högst syra?', 'Vilket vin var mest överraskande?', 'Vilket vin var mest matvänligt?'] });
  plan.push({ title: 'Kvällens viner — facit', kind: 'final-lineup', bullets: wines.map((w,i)=>`${i+1}. ${w.name}`) });
  plan.push({ title: 'Tack', kind: 'thanks', bullets: ['Tack för ikväll', 'Presented by XMPL'] });
  return plan;
}
function modeLabel(mode:TastingMode){ return mode === 'open' ? 'Öppen provning' : mode === 'semiBlind' ? 'Halvblind provning' : 'Helblind provning'; }
