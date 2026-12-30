export function rowsFor(model,id,from,to){if(!from||!to||from>to)throw Error('Ungültiger Zeitraum');return model.transactions.filter(t=>t.accountId===id&&t.date>=from&&t.date<=to).sort((a,b)=>b.date.localeCompare(a.date)||a.transactionId.localeCompare(b.transactionId))}
export function partsFor(model,id){return model.splits.filter(s=>s.transactionId===id).sort((a,b)=>a.sequence-b.sequence)}
export const pageRows=(rows,limit=100)=>rows.slice(0,limit);
