const batches=await Promise.all(['i18n-batch1.json','i18n-batch2.json','i18n-batch3.json','i18n-batch4a.json','i18n-batch4b.json','i18n-batch5.json','i18n-batch6a.json','i18n-batch6b.json'].map(f=>fetch('assets/'+f+'?v=boardwalkclassic1').then(r=>r.json())));
export const EXTRA_LANGS={},EXTRA_PX={},EXTRA_NAMES={},PHRASES={};
for(const d of batches)for(const [k,v] of Object.entries(d)){
 if(v.v)EXTRA_LANGS[k]={name:v.name,native:v.native,code:v.code,dir:v.dir,short:v.short,v:v.v};
 if(v.px)EXTRA_PX[k]=v.px;
 if(v.names)EXTRA_NAMES[k]={...(EXTRA_NAMES[k]||{}),...v.names};
 if(v.phrases)PHRASES[k]={...(PHRASES[k]||{}),...v.phrases};
}
