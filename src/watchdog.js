// Public portfolio reconstruction. All records and scores are synthetic, not company data.
const t=(en,de)=>({en,de});
const day=s=>Date.parse(s+'T00:00:00Z')/86400000;
export const trips=[
 {id:'TR-101',employee:'EMP-001',city:'Berlin',country:'DE',start:'2025-11-13',end:'2025-11-15',type:'Hotel',amount:245,currency:'EUR'},
 {id:'TR-102',employee:'EMP-001',city:'Berlin',country:'DE',start:'2025-11-13',end:'2025-11-15',type:'Hotel',amount:260,currency:'EUR'},
 {id:'TR-103',employee:'EMP-002',city:'Berlin',country:'DE',start:'2025-11-13',end:'2025-11-15',type:'Train',amount:85,currency:'EUR'},
 {id:'TR-104',employee:'EMP-003',city:'Munich',country:'DE',start:'2025-11-20',end:'2025-11-22',type:'Hotel',amount:180,currency:'EUR'}
];
const receipt={id:'DEMO-001',city:'Berlin',country:'DE',date:'2025-11-14',type:'Hotel',amount:245,currency:'EUR',vat:'DEMO-VAT',raw:'EXAMPLE HOTEL | Berlin | 14.11.2025 | EUR 245.00'};
export const samples=[
 {name:t('Consistent receipt','Plausibler Beleg'),receipt},
 {name:t('Amount discrepancy','Betragsabweichung'),receipt:{...receipt,id:'DEMO-002',amount:290,raw:'EXAMPLE HOTEL | Berlin | 14.11.2025 | EUR 290.00'}},
 {name:t('Severe amount discrepancy','Starke Betragsabweichung'),receipt:{...receipt,id:'DEMO-004',amount:450,raw:'EXAMPLE HOTEL | Berlin | 14.11.2025 | EUR 450.00'}},
 {name:t('Invalid document type','Ungültiger Belegtyp'),receipt:{...receipt,id:'DEMO-003',type:'Advertisement',raw:'EXAMPLE ADVERTISEMENT | Berlin | 14.11.2025 | EUR 245.00'}}
];
export const amountPoints=diff=>diff<=5?40:diff<=10?28:diff<=20?16:diff<=35?6:0;
export function evaluate(r){
 const base=[{name:'Receipt type',pass:['Hotel','Train','Flight'].includes(r.type)},{name:'Date (±1 day)',pass:Number.isFinite(day(r.date))&&trips.some(x=>day(r.date)>=day(x.start)-1&&day(r.date)<=day(x.end)+1)},{name:'VAT ID (sample)',pass:r.vat==='DEMO-VAT'}];
 const dates=trips.filter(x=>day(r.date)>=day(x.start)-1&&day(r.date)<=day(x.end)+1);
 const ranked=dates.map(x=>({...x,similarity:Number((0.55+(x.city===r.city?0.24:0)+(x.type===r.type?0.17:0)).toFixed(2)),diff:Math.abs(r.amount-x.amount)/x.amount*100})).sort((a,b)=>b.similarity-a.similarity||a.diff-b.diff).slice(0,3);
 const match=ranked.filter(x=>x.type===r.type&&x.city===r.city&&x.country===r.country).sort((a,b)=>a.diff-b.diff)[0];
 if(!base.every(x=>x.pass))return {base,dates:[],ranked:[],match:null,label:'STOP',score:null,cap:null,points:null};
 if(!match)return {base,dates,ranked,match:null,label:'UNSURE',score:null,cap:null,points:null};
 const currency=r.currency===match.currency;
 const points=currency?amountPoints(match.diff):0;
 // Public demo uses 60 points for matching date/type/destination and 40 for amount.
 // It does not expose or claim to reproduce the confidential full scoring algorithm.
 const pre=60+points,cap=points<=6?49:points===16?59:points===28?69:pre;
 const score=Math.min(pre,cap);
 return {base,dates,ranked,match,points,pre,cap,score,label:score>=70?'REAL':score>=50?'UNSURE':'FAKE',currency};
}
const step=(en,de,tech,input,output,descEN,descDE)=>({name:t(en,de),tech,input,output,description:t(descEN,descDE)});
export const watchdogSteps=[
 step('Database indexing','Datenbankindexierung','PostgreSQL · pgvector','Trip rows','Vector index','On first run, turn travel records into searchable text and embeddings; store vectors linked to trip IDs. Later runs reuse the index.','Beim ersten Lauf Reisedaten in Suchtexte und Embeddings umwandeln; Vektoren mit Reise-IDs speichern. Spätere Läufe nutzen den Index.'),
 step('OCR & extraction','OCR & Extraktion','docTR · LLM','Receipt image','Structured JSON','Preprocess the image, recognize text, visualize bounding boxes and extract structured fields using an LLM prompt.','Bild vorverarbeiten, Text erkennen, Begrenzungsrahmen visualisieren und strukturierte Felder per LLM-Prompt extrahieren.'),
 step('Base check','Basisprüfung','Python · Validation','JSON fields','Pass / stop','Check document type, dates and VAT ID. Invalid checks stop the downstream matching branch.','Belegtyp, Datum und USt-ID prüfen. Ungültige Prüfungen stoppen den nachfolgenden Matching-Pfad.'),
 step('Query indexing','Abfrageindexierung','LangChain · Embeddings','Validated fields','Query vector','Build search text from city, country, dates, expense type and other fields. Embed the query.','Suchtext aus Stadt, Land, Datum, Ausgabenart und weiteren Feldern bilden und einbetten.'),
 step('Retrieval & matching','Retrieval & Abgleich','SQL · kNN · pgvector','Query + date window','Best matching trip','Filter travel dates (±1 day), search only candidate trip IDs, then compare type, date and destination and choose the smallest amount difference.','Reisedaten filtern (±1 Tag), nur Kandidaten-IDs durchsuchen, Typ, Datum und Ziel abgleichen und die kleinste Betragsabweichung wählen.'),
 step('Fraud validation','Betrugsprüfung','RAG · LLM · Rules','Receipt + match','Review signal','Compare date, destination, type, amount and currency. Apply amount bands and score caps before assigning the review signal.','Datum, Ziel, Typ, Betrag und Währung vergleichen. Betragsstufen und Score-Grenzen vor dem Prüfsignal anwenden.'),
 step('Anomaly check','Anomalieprüfung','LLM · Raw text','OCR text','Local anomaly flags','Separate raw-text analysis for unusual content; results are local and not saved in the database.','Separate Rohtextanalyse auf Auffälligkeiten; Ergebnisse bleiben lokal und werden nicht in der Datenbank gespeichert.'),
 step('Save results','Ergebnisse speichern','PostgreSQL','Base + fraud results','Audit records','Store base-check and fraud-validation results separately. The prototype supports a reviewer rather than establishing fraud as a fact.','Basis- und Betrugsprüfergebnisse getrennt speichern. Der Prototyp unterstützt die Prüfung, ohne Betrug als Tatsache festzustellen.')
];
export const watchdogScenarios=samples.map(s=>{
 const r=s.receipt,e=evaluate(r),blocked=e.label==='STOP';
 return {name:s.name,fields:{Document:r.id,City:r.city,Date:r.date,Type:r.type,Amount:r.amount.toFixed(2)+' '+r.currency},active:blocked?[0,1,2,6,7]:[0,1,2,3,4,5,6,7],outputs:[
 'Reusable index: '+trips.length+' fictional trip records',
 JSON.stringify({date:r.date,city:r.city,type:r.type,amount:r.amount,currency:r.currency},null,2),
 e.base.map(x=>x.name+': '+(x.pass?'PASS':'FAIL')).join(' | '),
 blocked?'Skipped — base check failed':r.city+' | '+r.date+' | '+r.type+' → illustrative vector',
 blocked?'Skipped — base check failed':e.dates.length+' date candidates → '+(e.match?.id||'no match'),
 blocked?'Skipped — base check failed':e.label+' | demo score: '+(e.score??'N/A'),
 'Illustrative raw-text flag: '+(blocked?'unexpected document category':'no anomaly flagged'),
 blocked?'Base result recorded; matching branch stopped':'Base and fraud signals recorded in demo only'
 ],result:t(e.label==='STOP'?'STOP — base check failed':e.label+' — simulated review signal',e.label==='STOP'?'STOP — Basisprüfung fehlgeschlagen':e.label+' — simuliertes Prüfsignal'),tone:e.label==='REAL'?'green':e.label==='UNSURE'?'amber':'red'};
});
