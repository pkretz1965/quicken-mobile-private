const excluded=new Set();
// Explicit mappings only; no substring exclusions. Mapping list requires reference reconciliation.
export const economic=(a,v)=>a.accountType==='CC'?-v:v;
export function add(a,b){const n=a+b;if(!Number.isSafeInteger(n))throw Error('Betrag ausserhalb sicherer Ganzzahlgrenze');return n}
export function today(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
export function money(v,c){if(v===null)return 'Kein Saldo verfügbar';return c+' '+(v<0?'−':'')+String(Math.floor(Math.abs(v)/100)).replace(/\B(?=(\d{3})+(?!\d))/g,'’')+'.'+String(Math.abs(v)%100).padStart(2,'0')}
export function accounts(model,mappings=[]){const explicit=new Set(mappings.filter(m=>m.source==='PP').map(m=>m.accountId));return model.accounts.filter(a=>a.accountType!=='INV'&&!explicit.has(a.accountId)&&!excluded.has(a.originalAccountName)).sort((a,b)=>a.originalAccountName.localeCompare(b.originalAccountName,'de-CH')||a.accountId.localeCompare(b.accountId))}
export function balance(a,rows,date){let n=0,known=false;for(const t of rows)if(t.accountId===a.accountId&&t.date<=date){known=true;n=add(n,economic(a,t.amountMinor))}return known?n:null}
