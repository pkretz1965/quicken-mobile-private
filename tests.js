import {seal,unseal,derive,random} from './security.js';import {amount} from './import-quicken.js';export async function tests(k){const a=await seal(k,{test:'ALPHA2'},'test'),b=await seal(k,{test:'ALPHA2'},'test');let wrong=false,bad=false;try{await unseal(await derive('wrong test password',random(16)),a,'test')}catch{wrong=true}const c={...a,cipher:a.cipher.slice(0)};new Uint8Array(c.cipher)[0]^=1;try{await unseal(k,c,'test')}catch{bad=true}return [`Kryptotest: ${(await unseal(k,a,'test')).test==='ALPHA2'&&wrong&&bad&&String(a.iv)!==String(b.iv)?'BESTANDEN':'FEHLER'}`,`B04–B06 Beträge: ${amount('-.50')===-50&&amount('.00')===0&&amount('12.34')===1234?'BESTANDEN':'FEHLER'}`].join('\n')}
import {read,commit} from './database.js';
import {hash} from './security.js';
import {merge} from './import-quicken.js';
export async function b18(db,key,active){
 const before=await read(db); if(!before)throw Error('Kein Testbestand');
 const model=await unseal(key,before.model,'model:v1');
 if(!model.importFiles.length||!model.importFiles.every(f=>f.name.startsWith('TEST_')))throw Error('Nur importierte TEST-Dateien zulässig');
 const digest=async v=>hash(new TextEncoder().encode(JSON.stringify(v)));
 const fingerprint=async r=>digest({...r,model:{...r.model,cipher:Array.from(new Uint8Array(r.model.cipher))}});
 const oldHash=await fingerprint(before),plainHash=await digest(model),oldCounts=JSON.stringify(merge(model.importFiles).counts);
 const changed=structuredClone(model);changed.settings.push({b18:'ABORT_TEST'});
 const candidate={...before,revision:before.revision+1,model:await seal(key,changed,'model:v1')};
 if(!active())throw Error('App gesperrt');
 let aborted=false;try{await commit(db,candidate,before.revision,true)}catch(e){if(e.code!=='B18_ABORT')throw e;aborted=true}
 const after=await read(db),same=await fingerprint(after)===oldHash;
 const decoded=await unseal(key,after.model,'model:v1');
 const intact=await digest(decoded)===plainHash&&JSON.stringify(merge(decoded.importFiles).counts)===oldCounts;
 if(!aborted||!same||!intact)throw Error('B18 Rollback FEHLER; keine weitere Speicherung');
 if(!active())throw Error('App gesperrt');
 // Regular commit with unchanged logical content, fresh encryption and next revision.
 const recovery={...after,revision:after.revision+1,model:await seal(key,model,'model:v1')};
 if(!active())throw Error('App gesperrt');
 await commit(db,recovery,after.revision);
 const final=await read(db),ok=await fingerprint(final)===await fingerprint(recovery)&&await digest(await unseal(key,final.model,'model:v1'))===plainHash;
 return ['B18.4 Transaktionsabbruch: BESTANDEN','B18.5 Datenintegrität: BESTANDEN','Prüfsumme unverändert: JA','Datenbestand unverändert: JA','B18.6 Erneute Speicherung: '+(ok?'BESTANDEN':'FEHLER'),'Gesamtergebnis B18: '+(ok?'BESTANDEN':'FEHLER')].join('\n');
}
