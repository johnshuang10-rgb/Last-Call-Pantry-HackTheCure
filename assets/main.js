const THREE=await (async()=>{const parts=await Promise.all(Array.from({length:24},(_,i)=>fetch('assets/three/'+String(i).padStart(2,'0')+'.txt').then(r=>r.text())));
const bin=atob(parts.join(''));const bytes=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
return import(URL.createObjectURL(new Blob([bytes],{type:'text/javascript'})));})();
import {ITEMS,FILTERS,MORE_FILTERS,FILTER_ICONS,WHO,LKEYS,LANGS,REGIONS,EQUIV,PX,ING,ING_GAPS,RECIPES,MENUS} from '__ORIGIN__/assets/data.js?v=rubric1';
import {initAudio} from '__ORIGIN__/assets/audio.js?v=anan1';
import {EXTRA_LANGS,EXTRA_PX,EXTRA_NAMES,PHRASES} from '__ORIGIN__/assets/i18n.js?v=finalaudit1';
Object.assign(LANGS,EXTRA_LANGS);Object.assign(PX,EXTRA_PX);

let whoKey=localStorage.getItem('lcp-who');if(!WHO[whoKey])whoKey='family';
const gapRank=g=>{const i=WHO[whoKey].gaps.indexOf(g);return i<0?9:i;};
const sortedGaps=list=>[...new Set(list||[])].sort((a,b)=>gapRank(a)-gapRank(b));
const gapText=list=>sortedGaps(list).slice(0,3).join(' + ');
let active=new Set(JSON.parse(localStorage.getItem('lcp-filters-v2')||'[]').filter(id=>FILTERS.some(f=>f[0]===id)));
const CLAIM_LIMIT=2;
const claimDay=()=>new Date().toISOString().slice(0,10);
const claimState=()=>{try{const st=JSON.parse(localStorage.getItem('lcp-claims')||'{}');const n=Number.isFinite(+st.n)?Math.max(0,Math.floor(+st.n)):0;const strikes=Number.isFinite(+st.strikes)?Math.max(0,Math.floor(+st.strikes)):0;return st.day===claimDay()?{day:st.day,n,strikes}:{day:claimDay(),n:0,strikes};}catch(e){return{day:claimDay(),n:0,strikes:0};}};
let claimed=claimState().n;
const claimAllowed=()=>claimState().n<CLAIM_LIMIT;
const recordClaim=()=>{const st=claimState();st.n++;try{localStorage.setItem('lcp-claims',JSON.stringify(st));}catch(e){}claimed=st.n;const b=document.getElementById('bagN');if(b)b.textContent=claimed;};
const claimLimitMsg=()=>'Daily limit reached: '+CLAIM_LIMIT+' boxes per person per day, so one person cannot claim everything. Cancel a claim before pickup to release it, no strike. No-show = 1 strike, 2 strikes pauses claims 7 days in a pilot.';
const safe=it=>[...active].every(t=>it.tags.includes(t));
const missing=it=>FILTERS.filter(([id])=>active.has(id)&&!it.tags.includes(id)).map(([,l])=>l);
const equivOf=it=>EQUIV[it.name]||(ITEMS.find(x=>x.available!==false&&safe(x))||ITEMS[0]).name;
function applyFilters(changed){
 localStorage.setItem('lcp-filters-v2',JSON.stringify([...active]));
 document.querySelectorAll('[data-filter]').forEach(b=>{const on=active.has(b.dataset.filter);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);});
 const n=ITEMS.filter(safe).length, names=FILTERS.filter(([id])=>active.has(id)).map(([,l])=>l);
 const R=REGIONS[regionKey];document.getElementById('filterCount').innerHTML='<strong>'+(regionKey==='markham'?t('plaque'):'Free closing-time food in '+R.label+', only if it fits your health needs.')+'</strong><span>'+(regionKey==='markham'?t('samplePick').split('·')[0].trim():R.label+' sample drops for this demo')+' · '+(active.size?n+' / '+ITEMS.length+' '+t('safe')+' · '+(ITEMS.length-n)+' '+t('blocked')+' · '+names.map(x=>{const id=FILTERS.find(f=>f[1]===x)[0];return t('f_'+id).startsWith('f_')?x:t('f_'+id);}).join(' + '):t('samplePick').split('·').slice(1).join('·'))+'</span>';
 try{paint();}catch(e){}try{renderList();}catch(e){}if(typeof renderHunger==='function')try{renderHunger();renderMoreNeeds();}catch(e){}if(document.getElementById('mapView')?.classList.contains('open')&&typeof renderMap==='function')try{renderMap();}catch(e){}
 if(changed&&typeof cur!=='undefined'&&cur&&document.getElementById('builder').classList.contains('open')){renderTray();renderBox();flagBlocked();}
}
function toggleFilter(id){const turningOn=!active.has(id);turningOn?active.add(id):active.delete(id);applyFilters(true);
 const label=FILTERS.find(f=>f[0]===id)[1],n=ITEMS.filter(safe).length;
 sfx(turningOn?'filterOn':'filterOff');
 guide(t('f_'+id)+(turningOn?' ✓. ':' ✕. ')+n+' / '+ITEMS.length);}
function syncWho(){const n=document.getElementById('whoNote');if(n)n.textContent=window.__lcpT?window.__lcpT('note_'+whoKey):WHO[whoKey].note;document.body.classList.toggle('senior',whoKey==='senior');const p=document.getElementById('profileName');if(p&&window.__lcpAge)p.textContent=window.__lcpAge;}
syncWho();
document.getElementById('goalToggle').onclick=()=>{const bar=document.getElementById('goalBar'),open=bar.classList.toggle('collapsed')===false;document.body.classList.toggle('goal-open',open);document.getElementById('goalToggle').setAttribute('aria-expanded',open);document.querySelector('#goalToggle span').textContent=open?'\u2212':'+';};
document.getElementById('communityBtn').onclick=()=>{document.getElementById('community').classList.add('open');document.body.classList.add('community-open');guide('Community pilot. Bakery and cafe surplus, library or school pickup, community fridge and seniors centre. Sample counter only.');};
document.getElementById('communityClose').onclick=()=>{document.getElementById('community').classList.remove('open');document.body.classList.remove('community-open');};
['filters','bFilters'].forEach(navId=>{const nav=document.getElementById(navId);
 FILTERS.slice(0,5).forEach(([id,label])=>{const b=document.createElement('button');b.innerHTML=(FILTER_ICONS[id]||'')+'<span>'+label+'</span>';b.dataset.filter=id;b.setAttribute('aria-pressed',active.has(id));b.title='Only show food that passes: '+label;b.onclick=()=>toggleFilter(id);nav.appendChild(b);});if(navId==='filters'){const mb=document.getElementById('moreNeedsBtn');if(mb)nav.appendChild(mb);}});

// ---- languages, coach, help, map: core UI in 10 languages ----
let langKey=localStorage.getItem('lcp-lang');if(!LANGS[langKey])langKey='en';
function t(key,vars){const i=LKEYS.indexOf(key);let str=(LANGS[langKey].v[i]??LANGS.en.v[i]??key);if(vars)for(const k in vars)str=str.replace('{'+k+'}',vars[k]);return str;}
window.__lcpT=t;window.__lcpLang=()=>LANGS[langKey];
const px=i=>(PX[langKey]||PX.en)[i];
const $id=id=>document.getElementById(id);
function applyLang(){if(typeof restoreOriginals==='function')restoreOriginals();
 const L=LANGS[langKey];document.documentElement.lang=L.code;
 ['filterCount','whoBar','communityCard','helpView','coach','mapView','langSheet','startSheet','locSheet'].forEach(id=>{const el=$id(id);if(el)el.dir=L.dir;});
 $id('langName').textContent=L.short||langKey.toUpperCase();$id('langBtn').title=L.native;$id('langTitle').textContent=t('language');
 $id('communityBtn').textContent=ph('Pilot');$id('profileName').dataset.ageLabel=ph('Age');document.getElementById('goalToggle').dataset.goalLabel=ph('Goal');$id('communityBtn').title=t('community');$id('mapBtn').textContent=t('map');$id('helpBtn').textContent=t('help');
 $id('listBtn').textContent=t('list');$id('bagBtn').firstChild.textContent=t('claimed')+' ';
 $id('goalToggle').firstChild.textContent=t('goal')+' ';
 $id('goalSeniorNote').textContent=t('seniorGoal');
 document.querySelectorAll('[data-goal]').forEach(b=>{b.textContent=b.dataset.goal==='balanced'?t('balanced'):b.dataset.goal==='strict'?t('strict'):b.dataset.goal==='lowsugar'?t('f_diabetic'):t('f_lowsod');});
 document.querySelectorAll('.glab span').forEach((el,i)=>el.textContent=i?t('sodiumLimit'):t('sugarLimit'));
 document.querySelectorAll('[data-filter]').forEach(b=>{const sp=b.querySelector('span');if(sp)sp.textContent=t('f_'+b.dataset.filter);});
 $id('hint').innerHTML=t('hint');$id('touchHint').textContent=t('touch');
 $id('helpTitle').textContent=t('helpTitle');$id('helpIntro').textContent=t('helpIntro');
 $id('helpInput').placeholder=t('ask');$id('helpSend').textContent=t('send');$id('restartGuide').textContent=t('restart');
 $id('mapTitle').textContent=t('mapTitle');$id('mapSample').textContent=t('mapSample');
 document.querySelectorAll('.sheetClose').forEach(b=>b.textContent=t('back'));
 $id('communityClose').textContent=t('back');
 $id('bTrayLabel').textContent=t('tray');$id('shopBtn').textContent=t('shopTicket');
 const sb=$id('soundBtn'),vb=$id('voiceBtn');
 if(sb)sb.textContent='♪ '+(sb.getAttribute('aria-pressed')==='true'?t('jazzOn'):t('jazzOff'));
 if(vb)vb.textContent=vb.getAttribute('aria-pressed')==='true'?t('voiceOn'):t('voiceOff');
 syncWho();renderHelpChips();applyRegion();setTimeout(translateNames,50);if(typeof syncProofBadge==='function')syncProofBadge();
 if(document.getElementById('builder').classList.contains('open')){renderTray();renderBox();}
}

const NAME_I18N={
zhHans:{'Boardwalk Classic Burger':'Boardwalk Classic Burger','Smashed Chickpea Salad Wrap':'鹰嘴豆卷','Red Split Lentil Dahl Bowl':'扁豆沙拉碗','Mediterranean-Spiced Chicken Bowl':'地中海藜麦碗','Spinach, Feta and Cage Free Egg White Wrap':'菠菜扁面包','Parfait Rise & Shine Dairy':'浆果酸奶杯','Fruit Bowl':'水果碗','Garden Salad (Mixed Green Salad)':'花园蔬菜碗',Bakery:'面包房',Cafe:'咖啡馆',Burger:'汉堡',Wrap:'卷饼',Bowl:'碗',sample:'示例','pickup by':'取餐截止',Quinoa:'藜麦',Lentils:'扁豆',Cucumber:'黄瓜',Tomato:'番茄',Carrot:'胡萝卜','Salad greens':'沙拉菜','Lemon dressing':'柠檬酱',Strawberries:'草莓',Blueberries:'蓝莓',Grapes:'葡萄',Melon:'甜瓜','Yogurt sauce':'酸奶酱',Chickpeas:'鹰嘴豆',Spinach:'菠菜',Feta:'菲达奶酪','Egg white':'蛋白',Cheese:'奶酪',Lettuce:'生菜',Hummus:'鹰嘴豆泥',Rice:'米饭',Chicken:'鸡肉',Beans:'豆子',FREE:'免费','Portion weight':'份量重量','Portion size':'份量大小',Soup:'汤',Salad:'沙拉',Chicken:'鸡肉',Tofu:'豆腐',Egg:'鸡蛋',Fruit:'水果',Curry:'咖喱',Noodles:'面条',Vegetable:'蔬菜',Veggie:'蔬菜',Bean:'豆',Yogurt:'酸奶',Salmon:'三文鱼',Mango:'芒果',Pumpkin:'南瓜',Mushroom:'蘑菇'},
zhHant:{'Boardwalk Classic Burger':'Boardwalk Classic Burger','Smashed Chickpea Salad Wrap':'鷹嘴豆卷','Red Split Lentil Dahl Bowl':'扁豆沙拉碗','Mediterranean-Spiced Chicken Bowl':'地中海藜麥碗','Spinach, Feta and Cage Free Egg White Wrap':'菠菜扁麵包','Parfait Rise & Shine Dairy':'漿果酸奶杯','Fruit Bowl':'水果碗','Garden Salad (Mixed Green Salad)':'花園蔬菜碗',Bakery:'麵包房',Cafe:'咖啡館',Burger:'漢堡',Wrap:'捲餅',Bowl:'碗',sample:'示例',Quinoa:'藜麥',Lentils:'扁豆',Cucumber:'黃瓜',Tomato:'番茄',Carrot:'胡蘿蔔',Strawberries:'草莓',Blueberries:'藍莓',Grapes:'葡萄',Melon:'甜瓜',FREE:'免費'},
ko:{'Boardwalk Classic Burger':'Boardwalk Classic Burger','Smashed Chickpea Salad Wrap':'병아리콩 랩','Red Split Lentil Dahl Bowl':'렌틸 샐러드 볼','Mediterranean-Spiced Chicken Bowl':'지중해 퀴노아 볼','Spinach, Feta and Cage Free Egg White Wrap':'시금치 플랫브레드','Parfait Rise & Shine Dairy':'베리 요거트 파르페','Fruit Bowl':'과일 볼','Garden Salad (Mixed Green Salad)':'채소 볼',Bakery:'베이커리',Cafe:'카페',Burger:'버거',Wrap:'랩',Bowl:'볼',sample:'샘플',Quinoa:'퀴노아',Lentils:'렌틸',Cucumber:'오이',Tomato:'토마토',Carrot:'당근',Strawberries:'딸기',Blueberries:'블루베리',Grapes:'포도',Melon:'멜론',FREE:'무료'},
hi:{'Boardwalk Classic Burger':'Boardwalk Classic Burger','Smashed Chickpea Salad Wrap':'छोले रैप','Red Split Lentil Dahl Bowl':'दाल सलाद कटोरा','Mediterranean-Spiced Chicken Bowl':'क्विनोआ कटोरा','Spinach, Feta and Cage Free Egg White Wrap':'पालक फ्लैटब्रेड','Parfait Rise & Shine Dairy':'बेरी दही','Fruit Bowl':'फल कटोरा','Garden Salad (Mixed Green Salad)':'सब्ज़ी कटोरा',Bakery:'बेकरी',Cafe:'कैफ़े',Burger:'बर्गर',Wrap:'रैप',Bowl:'कटोरा',sample:'नमूना',Quinoa:'क्विनोआ',Lentils:'दाल',Cucumber:'खीरा',Tomato:'टमाटर',Carrot:'गाजर',FREE:'मुफ़्त'},
ar:{'Boardwalk Classic Burger':'Boardwalk Classic Burger','Smashed Chickpea Salad Wrap':'لفافة حمص','Red Split Lentil Dahl Bowl':'وعاء سلطة عدس','Mediterranean-Spiced Chicken Bowl':'وعاء كينوا','Spinach, Feta and Cage Free Egg White Wrap':'خبز سبانخ','Parfait Rise & Shine Dairy':'زبادي بالتوت','Fruit Bowl':'وعاء فواكه','Garden Salad (Mixed Green Salad)':'وعاء خضار',Bakery:'مخبز',Cafe:'مقهى',Burger:'برجر',Wrap:'لفافة',Bowl:'وعاء',sample:'تجريبي',FREE:'مجاني'}};
Object.entries(EXTRA_NAMES).forEach(([k,v])=>{NAME_I18N[k]={...(NAME_I18N[k]||{}),...v};});
function ph(key){return (PHRASES[langKey]||{})[key]||key;}
window.__lcpPhrase=ph;
const __origText=new WeakMap(),__origAttr=new WeakMap();
function restoreOriginals(){const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
 while(n=walker.nextNode()){const r=__origText.get(n);if(r&&n.nodeValue===r.last){n.nodeValue=r.orig;__origText.delete(n);}}
 document.querySelectorAll('[placeholder],[title],[aria-label]').forEach(el=>{const m=__origAttr.get(el);if(!m)return;
  for(const a in m){if(el.getAttribute(a)===m[a].last)el.setAttribute(a,m[a].orig);}__origAttr.delete(el);});}
function translateNames(){if(langKey==='en'){restoreOriginals();return;}
 const d={...(NAME_I18N[langKey]||{}),...(PHRASES[langKey]||{}),'SAFE FOR YOU':t('safe'),'BLOCKED FOR YOU':t('blocked')};
 const keys=Object.keys(d).sort((a,b)=>b.length-a.length);
 const tr=v=>{for(const k of keys){v=v.replace(new RegExp('(?<![\\p{L}])'+k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![\\p{L}])','gu'),d[k]);}return v;};
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>['SCRIPT','STYLE'].includes(n.parentElement?.tagName)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});let n;
 while(n=walker.nextNode()){let r=__origText.get(n);
  if(!r||n.nodeValue!==r.last)r={orig:n.nodeValue,last:n.nodeValue};
  const v=tr(r.orig);r.last=v;__origText.set(n,r);if(v!==n.nodeValue)n.nodeValue=v;}
 document.querySelectorAll('[placeholder],[title],[aria-label]').forEach(el=>{let m=__origAttr.get(el)||{};
  ['placeholder','title','aria-label'].forEach(a=>{const cur=el.getAttribute(a);if(!cur)return;
   let r=m[a];if(!r||cur!==r.last)r={orig:cur,last:cur};const v=tr(r.orig);r.last=v;m[a]=r;el.setAttribute(a,v);});
  __origAttr.set(el,m);});}
let nameTimer;new MutationObserver(()=>{clearTimeout(nameTimer);nameTimer=setTimeout(translateNames,60);}).observe(document.body,{childList:true,subtree:true});
function renderLangGrid(){
 $id('langGrid').innerHTML=Object.entries(LANGS).map(([k,L])=>'<button type="button" data-lang="'+k+'" class="'+(k===langKey?'on':'')+'"><b>'+L.native+'</b><span>'+L.name+'</span></button>').join('');
 document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>{langKey=b.dataset.lang;localStorage.setItem('lcp-lang',langKey);$id('langSheet').classList.remove('open');applyLang();guide(t('c2'));});
}
$id('langBtn').onclick=()=>{renderLangGrid();$id('langSheet').classList.add('open');};
document.querySelectorAll('.sheetClose').forEach(b=>b.onclick=()=>$(b.dataset.close).classList.remove('open'));
// Coach
const COACH=[['whoBar','c1t','c1','assets/salad.webp'],['filters','c2t','c2','assets/lentil-bowl.webp'],['freeTonight','c3t','c3','assets/wrap.webp'],['caption','c4t','c4','assets/burger.webp']];
let coachStep=0;
function showCoach(step){
 coachStep=step;document.querySelectorAll('.coach-target').forEach(e=>e.classList.remove('coach-target'));
 if(step>=COACH.length){$id('coach').classList.remove('open');localStorage.setItem('lcp-coach-done','1');return;}
 const [target,title,text,img]=COACH[step];
 $id('coach').classList.add('open');$id('coachImg').src=img;
 $id('coachStep').textContent=(step+1)+' / '+COACH.length;
 $id('coachTitle').textContent=t(title);$id('coachText').textContent=t(text);
 $id('coachSkip').textContent=t('skip');$id('coachNext').textContent=step===COACH.length-1?t('done'):t('next');
 const el=$id(target);if(el)el.classList.add('coach-target');
 guide(t(text));
}
$id('coachNext').onclick=()=>showCoach(coachStep+1);
$id('coachSkip').onclick=()=>showCoach(COACH.length);
$id('restartGuide').onclick=()=>{$id('helpView').classList.remove('open');showCoach(0);};
// Help assistant, deterministic FAQ only
function renderHelpChips(){
 $id('helpChips').innerHTML=[1,2,3,4,5,6].map(i=>'<button type="button" data-q="'+i+'">'+t('q'+i)+'</button>').join('');
 document.querySelectorAll('#helpChips [data-q]').forEach(b=>b.onclick=()=>answerHelp(+b.dataset.q));
}
function answerHelp(i){if(!Number.isInteger(i)||i<1||i>6)return;$id('helpAnswer').textContent=t('a'+i);guide(t('a'+i));}
if(new URLSearchParams(location.search).get('help')==='1')setTimeout(()=>{document.getElementById('startSheet')?.classList.remove('open');document.getElementById('coach')?.classList.remove('open');renderHelpChips();syncHelpSenior();$id('helpView').classList.add('open');},700);
$id('helpBtn').onclick=()=>{renderHelpChips();syncHelpSenior();$id('helpView').classList.add('open');guide('Help. Tap a picture and it opens the thing for you.');};
function syncHelpSenior(){const b=document.querySelector('[data-help-action="senior"]');if(b){const on=document.body.classList.contains('senior');b.classList.toggle('on',on);b.querySelector('small').textContent=on?'On now · tap to turn off':'Bigger buttons, no sliders';}}
function closestSafe(){return ITEMS.filter(it=>it.available!==false&&safe(it)).sort((a,b)=>a.km-b.km)[0]||ITEMS[0];}
function helpAction(a){const close=()=>{$id('helpView').classList.remove('open');};
 if(a==='guide'||a==='restart'){close();localStorage.removeItem('lcp-coach-done');showCoach(0);return;}
 if(a==='why'){close();openProof(closestSafe());return;}
 if(a==='free'){close();openHowFree();return;}
 if(a==='closest'){close();renderMap();$id('mapView').classList.add('open');requestAnimationFrame(()=>mountRealMap());guide('Closest safe pickup. Tap the map where you are, coarse only. Route draws to it.');return;}
 if(a==='language'){close();renderLangGrid();$id('langSheet').classList.add('open');return;}
 if(a==='senior'){const on=!document.body.classList.contains('senior');whoKey=on?'senior':'family';syncWho();syncHelpSenior();guide(on?'Senior big text on. Bigger buttons, no sliders.':'Senior big text off.');return;}
 if(a==='claim'){close();renderHunger();$id('hungerView').classList.add('open');guide('Claim help. Tap Claim on a safe meal, portion is reserved, you get QR and PIN. Show it at pickup before expiry. If food does not match the photo or label, do not take it.');return;}}
document.querySelectorAll('[data-help-action]').forEach(b=>b.onclick=()=>helpAction(b.dataset.helpAction));
$id('helpForm').onsubmit=e=>{e.preventDefault();const q=$id('helpInput').value.toLowerCase();
 if(/closest|near|where|map|route|walk|distance/.test(q))return helpAction('closest');
 if(/free|pay|money|price|cost|charity|fake|real/.test(q))return helpAction('free');
 if(/safe|sugar|sodium|salt|allerg|diabet|why/.test(q))return helpAction('why');
 if(/language|chinese|spanish|french|translate|english/.test(q))return helpAction('language');
 if(/senior|big|small|text|read|old/.test(q))return helpAction('senior');
 if(/claim|qr|pin|pick ?up|reserve/.test(q))return helpAction('claim');
 if(/stuck|guide|tour|start|how do i|help/.test(q))return helpAction('guide');
 const i=/dark|block|grey|gray/.test(q)?2:/drag|ingredient|plop/.test(q)?3:/doctor|medical|advice|health/.test(q)?6:1;
 answerHelp(i);};
// Map: real streets, coarse sample pins, click-to-place route. No GPS stored.
const PIN_POS={'Boardwalk Classic Burger':[56,44],'Cheeseburger':[56,44],'Smashed Chickpea Salad Wrap':[70,30],'Red Split Lentil Dahl Bowl':[26,30],'Mediterranean-Spiced Chicken Bowl':[82,66],'Spinach, Feta and Cage Free Egg White Wrap':[38,58],'Parfait Rise & Shine Dairy':[64,72],'Fruit Bowl':[20,66],'Garden Salad (Mixed Green Salad)':[86,38]};
let mapOrigin=null,mapDest=null,mapPlaces=[],mapAvail=[],mapCenter=null,mapZoom=14,mapSatellite=false,mapTileErrors=0;
const escHtml=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pickupText=it=>{const m=String(it.dist||'').match(/pickup[^·]*/i);return m?m[0]:String(it.dist||'');};
const pinCoord=(it,i)=>{if(regionKey==='markham'&&it.storeLat)return{lat:it.storeLat,lng:it.storeLng};const R=REGIONS[regionKey],bear=[35,80,145,205,260,315,15,115][i%8]*Math.PI/180,km=Math.max(.18,it.km||.5);
 return {lat:R.lat+(km*Math.cos(bear))/111.32,lng:R.lon+(km*Math.sin(bear))/(111.32*Math.cos(R.lat*Math.PI/180))};};
const havKm=(a,b)=>{const r=Math.PI/180,dLa=(b.lat-a.lat)*r,dLo=(b.lng-a.lng)*r,h=Math.sin(dLa/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin(dLo/2)**2;return 6371*2*Math.asin(Math.sqrt(h));};
function closestSafeFrom(origin){let best=null;mapAvail.forEach((it,i)=>{if(!safe(it))return;const c=mapPlaces[i+1],km=havKm(origin,c);if(!best||km<best.km)best={it,i,coord:c,km};});return best;}
function routeBanner(){const el=$id('mapRoute');if(!el)return;
 if(!mapOrigin||!mapDest){el.textContent='Tap the map where you are. Coarse area only, no GPS stored.';return;}
 const km=havKm(mapOrigin,mapDest.coord),mins=Math.max(1,Math.round(km*12));
 const cl=closestSafeFrom(mapOrigin);el.innerHTML='<b>'+(cl&&cl.it===mapDest.it?'Closest safe route':'Route')+': '+escHtml(mapDest.it.name)+'</b><span>'+km.toFixed(1)+' km · '+mins+' min walk · '+escHtml(mapDest.it.shop)+(mapDest.it.storeAddress?' · '+escHtml(mapDest.it.storeAddress)+' · public store pin':' · sample pin')+'</span>';}
const merc=(lat,lng)=>{const z=256*Math.pow(2,mapZoom),x=(lng+180)/360*z,y=(1-Math.log(Math.tan(lat*Math.PI/180)+1/Math.cos(lat*Math.PI/180))/Math.PI)/2*z;return{x,y};};
const unmerc=(x,y)=>{const z=256*Math.pow(2,mapZoom),lng=x/z*360-180,lat=Math.atan(Math.sinh(Math.PI*(1-2*y/z)))*180/Math.PI;return{lat,lng};};
function projectCoord(c){const box=$id('mapCanvas').getBoundingClientRect(),w=merc(c.lat,c.lng),cen=merc(mapCenter.lat,mapCenter.lng);
 return{x:box.width/2+(w.x-cen.x),y:box.height/2+(w.y-cen.y)};}
function unprojectPoint(x,y){const box=$id('mapCanvas').getBoundingClientRect(),cen=merc(mapCenter.lat,mapCenter.lng);
 return unmerc(cen.x+(x-box.width/2),cen.y+(y-box.height/2));}
function drawRoute(){routeBanner();const svg=$id('routeSvg');if(!svg||!mapOrigin||!mapDest||!mapCenter)return;
 const box=$id('mapCanvas').getBoundingClientRect();svg.setAttribute('viewBox','0 0 '+box.width+' '+box.height);
 const a=projectCoord(mapOrigin),b=projectCoord(mapDest.coord);
 ['routeCase','routeLine'].forEach(id=>{const l=$id(id);l.setAttribute('x1',a.x);l.setAttribute('y1',a.y);l.setAttribute('x2',b.x);l.setAttribute('y2',b.y);});}
function setMapOrigin(lat,lng,dest){mapOrigin={lat:Math.round(lat/.0025)*.0025,lng:Math.round(lng/.0025)*.0025};
 mapDest=dest||closestSafeFrom(mapOrigin);renderMapCanvas();renderMapList();}

function renderTiles(){const layer=$id('tileLayer');if(!layer||!mapCenter)return;const box=$id('mapCanvas').getBoundingClientRect();
 const z=Math.round(mapZoom),scale=Math.pow(2,mapZoom-z),cen=merc(mapCenter.lat,mapCenter.lng);
 const cx=cen.x/Math.pow(2,mapZoom-z),cy=cen.y/Math.pow(2,mapZoom-z);
 const tx=Math.floor(cx/256),ty=Math.floor(cy/256),needX=Math.ceil(box.width/512)+2,needY=Math.ceil(box.height/512)+2;
 let html='';mapTileErrors=0;
 for(let j=-needY;j<=needY;j++)for(let i=-needX;i<=needX;i++){const x=tx+i,y=ty+j,max=Math.pow(2,z);if(y<0||y>=max)continue;const xx=((x%max)+max)%max;
  const left=box.width/2+(x*256-cx)*scale,top=box.height/2+(y*256-cy)*scale;
  const local={markham:[4581,4587,5963,5969],tokyo:[14546,14552,6448,6454],paris:[8295,8301,5634,5640]}[regionKey];
  const local12=regionKey==='markham'&&z===12&&xx>=1140&&xx<=1149&&y>=1487&&y<=1495;
  const src=!mapSatellite&&local12?'assets/map-tiles/markham/12/'+xx+'/'+y+'.png'
   :!mapSatellite&&z===14&&local&&xx>=local[0]&&xx<=local[1]&&y>=local[2]&&y<=local[3]
   ?'assets/map-tiles/'+regionKey+'/14/'+xx+'/'+y+'.png'
   :mapSatellite?'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/'+z+'/'+y+'/'+xx
   :'https://tile.openstreetmap.org/'+z+'/'+xx+'/'+y+'.png';
  html+='<img alt="" draggable="false" src="'+src+'" style="left:'+left+'px;top:'+top+'px;width:'+(256*scale+1)+'px;height:'+(256*scale+1)+'px">';}
 layer.innerHTML=html;let loaded=0;$id('mapCanvas').classList.remove('tilesFailed');setTimeout(()=>{if(loaded<4)$id('mapCanvas').classList.add('tilesFailed');},2600);layer.querySelectorAll('img').forEach(img=>{img.onload=()=>{loaded++;$id('mapCanvas').classList.remove('fallback');};img.onerror=()=>{mapTileErrors++;if(mapTileErrors>18&&loaded<4)$id('mapCanvas').classList.add('fallback');};});
 $id('mapAttribution').textContent=mapSatellite?'Esri, Maxar, Earthstar Geographics':'© OpenStreetMap contributors';}
function renderMarkers(){const box=$id('mapMarkers');if(!box)return;const closest=mapOrigin?closestSafeFrom(mapOrigin):null;let html='';
 if(mapOrigin){const p=projectCoord(mapOrigin);html+='<div class="originMarker" style="left:'+p.x+'px;top:'+p.y+'px"><i></i><span>You, coarse</span></div>';}
 mapAvail.forEach((it,i)=>{const p=projectCoord(mapPlaces[i+1]),km=mapOrigin?havKm(mapOrigin,mapPlaces[i+1]):it.km;html+='<button type="button" class="realPin'+(closest&&closest.i===i?' closest':'')+(safe(it)?'':' blockedPin')+'" data-map-pin="'+i+'" style="left:'+p.x+'px;top:'+p.y+'px" aria-label="'+escHtml(it.name)+(it.storeAddress?' '+escHtml(it.storeAddress):'')+'"><b>'+(closest&&closest.i===i?'★ ':'')+km.toFixed(1)+' km</b><span>'+Math.max(1,Math.round(km*12))+' min</span><i></i></button>';});
 box.innerHTML=html;box.querySelectorAll('[data-map-pin]').forEach(b=>{const pick=e=>{e.stopPropagation();const i=+b.dataset.mapPin,it=mapAvail[i];
  setMapOrigin(mapOrigin.lat,mapOrigin.lng,{it,i,coord:mapPlaces[i+1],km:havKm(mapOrigin,mapPlaces[i+1])});
  guide(it.name+'. Route redrawn. Tap its card below to open the builder.');};b.onclick=pick;b.onpointerup=pick;});}


function renderMapCanvas(){if(!mapCenter||!$id('mapView').classList.contains('open'))return;
 $id('tileLayer').style.transform='none';
 renderTiles();renderMarkers();drawRoute();}
let mapPointers=new Map(),mapDrag=null,mapPinch=0;
function bindMapGestures(){const el=$id('realMap');if(!el||el.dataset.bound)return;el.dataset.bound='1';
 el.addEventListener('pointerdown',e=>{if(e.target.closest('[data-map-pin]'))return;el.setPointerCapture(e.pointerId);mapPointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  mapDrag={x:e.clientX,y:e.clientY,t:Date.now(),moved:false,pin:!!e.target.closest('[data-map-pin]'),center:{...mapCenter}};if(mapPointers.size===2){const p=[...mapPointers.values()];mapPinch=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);}});
 el.addEventListener('pointermove',e=>{if(!mapPointers.has(e.pointerId))return;mapPointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(mapPointers.size===2){const p=[...mapPointers.values()],d=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);
   if(mapPinch)mapZoom=Math.max(11,Math.min(17,mapZoom+Math.log2(d/mapPinch)));mapPinch=d;if(mapDrag)mapDrag.moved=true;renderMapCanvas();return;}
  if(!mapDrag)return;const dx=e.clientX-mapDrag.x,dy=e.clientY-mapDrag.y;if(Math.hypot(dx,dy)>5)mapDrag.moved=true;
  if(mapDrag.moved){const box=$id('mapCanvas').getBoundingClientRect(),a=unprojectPoint(box.width/2-dx,box.height/2-dy);
   // pan from drag start center, using current projection delta
   const start=merc(mapDrag.center.lat,mapDrag.center.lng);
   mapCenter=unmerc(start.x-dx,start.y-dy);renderMapCanvas();}});
 const end=e=>{const wasDrag=mapDrag&&mapDrag.moved;mapPointers.delete(e.pointerId);
  if(!wasDrag&&mapDrag&&!mapDrag.pin&&Date.now()-mapDrag.t<600&&!e.target.closest('[data-map-pin]')){
   const r=$id('mapCanvas').getBoundingClientRect(),c=unprojectPoint(e.clientX-r.left,e.clientY-r.top);setMapOrigin(c.lat,c.lng);}
  if(mapPointers.size===0)mapDrag=null;};
 el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);
 el.addEventListener('wheel',e=>{e.preventDefault();mapZoom=Math.max(11,Math.min(17,mapZoom+(e.deltaY<0?.35:-.35)));renderMapCanvas();},{passive:false});
 el.addEventListener('dblclick',e=>{e.preventDefault();mapZoom=Math.min(17,mapZoom+1);renderMapCanvas();});}
window.addEventListener('resize',()=>{if($id('mapView').classList.contains('open'))requestAnimationFrame(()=>renderMapCanvas());});
function mountRealMap(){const R=REGIONS[regionKey];if(!mapCenter){const store=mapAvail.find(it=>it.storeLat);mapCenter=regionKey==='markham'&&store?{lat:(R.lat+store.storeLat)/2,lng:(R.lon+store.storeLng)/2}:{lat:R.lat,lng:R.lon};if(regionKey==='markham')mapZoom=12.3;}
 if(!mapOrigin)mapOrigin={lat:R.lat,lng:R.lon};mapDest=closestSafeFrom(mapOrigin)||(mapAvail[0]?{it:mapAvail[0],i:0,coord:mapPlaces[1],km:mapAvail[0].km}:null);
 $id('mapCanvas').classList.remove('fallback');bindMapGestures();renderMapCanvas();}
function renderMapList(){const avail=mapAvail,unavail=ITEMS.filter(it=>it.available===false),closest=mapOrigin?closestSafeFrom(mapOrigin):null;
 $id('mapList').innerHTML=avail.map(it=>{const i=avail.indexOf(it),coord=mapPlaces[i+1]||pinCoord(it,i),km=mapOrigin?havKm(mapOrigin,coord):it.km,mins=Math.max(1,Math.round(km*12));
  return '<button type="button" class="mapCard'+(closest&&closest.it===it?' closestCard':'')+(safe(it)?'':' blockedCard')+'" data-dish="'+escHtml(it.name)+'"><img src="'+it.img+'" alt=""><span><b>'+(closest&&closest.it===it?'★ Closest safe · ':'')+escHtml(it.name)+'</b><small>'+escHtml(it.shop)+(it.storeAddress?' · '+escHtml(it.storeAddress)+' · public store pin':'')+' · '+km.toFixed(1)+' km · '+mins+' min walk · '+escHtml(pickupText(it))+'</small><small class="gapBadge">'+t('helps')+' '+gapText(it.gaps)+'</small></span></button>';}).join('')
  +unavail.map(it=>'<div class="mapCard unavailable"><img src="'+it.img+'" alt=""><span><b>'+escHtml(it.name)+'</b><small>✕ '+px(8)+' · '+px(10)+': '+equivOf(it)+'</small><button type="button" class="requestDrop">'+px(9)+'</button></span></div>').join('');
 document.querySelectorAll('#mapList [data-dish]').forEach(b=>b.onclick=()=>{const it=ITEMS.find(x=>x.name===b.dataset.dish);$id('mapView').classList.remove('open');openSheet(it);});
 document.querySelectorAll('.requestDrop').forEach(b=>b.onclick=()=>{b.textContent='✓ '+px(11);b.disabled=true;guide(px(11));});}
function renderMap(){mapAvail=ITEMS.filter(it=>it.available!==false).sort((a,b)=>(safe(b)-safe(a))||a.km-b.km);
 const R=REGIONS[regionKey];mapPlaces=[{label:R.area,lat:R.lat,lng:R.lon},...mapAvail.map((it,i)=>({label:it.name,...pinCoord(it,i)}))];
 if(!mapOrigin)mapOrigin={lat:R.lat,lng:R.lon};
 $id('mapPins').innerHTML=mapAvail.map((it,i)=>{const p=PIN_POS[it.name]||[18+(i%4)*21,26+Math.floor(i/4)*38];return '<button type="button" class="mapPin" data-fallback-dish="'+escHtml(it.name)+'" style="left:'+p[0]+'%;top:'+p[1]+'%" aria-label="'+escHtml(it.shop)+' '+it.km+' km"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.6"/></svg><span>'+it.km+' km</span></button>';}).join('');
 document.querySelectorAll('[data-fallback-dish]').forEach(b=>b.onclick=()=>{const it=ITEMS.find(x=>x.name===b.dataset.fallbackDish);$id('mapView').classList.remove('open');openSheet(it);});
 renderMapList();routeBanner();if($id('mapView').classList.contains('open'))mountRealMap();}
$id('mapZoomIn').onclick=()=>{mapZoom=Math.min(17,mapZoom+1);renderMapCanvas();};
$id('mapZoomOut').onclick=()=>{mapZoom=Math.max(11,mapZoom-1);renderMapCanvas();};
$id('mapReset').onclick=()=>{const R=REGIONS[regionKey],store=mapAvail.find(it=>it.storeLat);mapOrigin={lat:R.lat,lng:R.lon};mapCenter=regionKey==='markham'&&store?{lat:(R.lat+store.storeLat)/2,lng:(R.lon+store.storeLng)/2}:{lat:R.lat,lng:R.lon};mapZoom=regionKey==='markham'?12.3:14;mapDest=closestSafeFrom(mapOrigin);renderMapCanvas();renderMapList();};
$id('mapLayers').onclick=()=>{mapSatellite=!mapSatellite;$id('mapLayers').classList.toggle('on',mapSatellite);renderMapCanvas();guide(mapSatellite?'Satellite view. Sample pins stay coarse.':'Street view.');};
$id('mapBtn').onclick=()=>{renderMap();$id('mapView').classList.add('open');requestAnimationFrame(()=>mountRealMap());guide('Real streets. public store pins plus sample pins. Tap where you are, coarse only. Route goes to closest safe pickup.');};
if(new URLSearchParams(location.search).get('map')==='1'){setTimeout(()=>{$id('startSheet').classList.remove('open');renderMap();$id('mapView').classList.add('open');mountRealMap();},600);}
if(new URLSearchParams(location.search).get('goal')==='1'){setTimeout(()=>{$id('startSheet').classList.remove('open');$id('goalBar').classList.remove('collapsed');document.body.classList.add('goal-open');},700);}
const walkMin=it=>Math.max(1,Math.round((it.km||0)*12));
const travelText=it=>(it.km||0)>3?Math.max(5,Math.round(it.km*4))+' min transit/drive':walkMin(it)+' min walk';
const drawQr=(cv,text)=>{try{const q=qrcode(0,'M');q.addData(text);q.make();const n=q.getModuleCount(),c=cv.getContext('2d');cv.width=n+8;cv.height=n+8;c.fillStyle='#fff';c.fillRect(0,0,n+8,n+8);c.fillStyle='#111';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))c.fillRect(x+4,y+4,1,1);}catch(e){}};
const priceStrip=it=>{const pr=(it.regularPrice||11.99).toFixed(2);return '<span class="priceStrip">Menu $'+pr+' · Discount -$'+pr+' · <b>You pay $0.00 tonight</b> sample'+(it.priceNote?'<br><small>'+it.priceNote+'</small>':'')+'</span>';};
const portionsText=it=>(it.portionsLeft||5)+' portions left';
const postedAt=it=>{if(!it._postedAt){let h=0;for(const c of it.name)h=(h*31+c.charCodeAt(0))%997;it._postedAt=Date.now()-(9+h%30)*60000;}return it._postedAt;};
const expiryAt=it=>{const m=/pickup by (\d+):(\d+)\s*(AM|PM)/i.exec(it.dist||'');const d=new Date();
 if(m){let hh=+m[1]%12;if(/pm/i.test(m[3]))hh+=12;d.setHours(hh,+m[2],0,0);if(d<Date.now()-30*60000)d.setDate(d.getDate()+1);return d.getTime();}
 const n=/pickup in (\d+) min/i.exec(it.dist||'');return Date.now()+((n?+n[1]:95)*60000);};
const fmtTime=ts=>new Date(ts).toLocaleTimeString([], {hour:'numeric',minute:'2-digit'});
const countdownText=it=>{const ms=expiryAt(it)-Date.now();if(ms<=0)return 'expired, blocked';const m=Math.floor(ms/60000);return m>=60?Math.floor(m/60)+'h '+(m%60)+'m left to pickup':m+' min left to pickup';};
const proofStrip=it=>'<span class="proofStrip">✓ Staff-confirmed sample (estimate first, claims opened after confirm) · posted '+fmtTime(postedAt(it))+' · tray + label photo ✓<br>⏳ <span class="expiryCountdown" data-dish="'+it.name+'">'+countdownText(it)+'</span> · '+(it.portionsLeft??5)+' portions left · claim reserves yours</span>';
setInterval(()=>{document.querySelectorAll('.expiryCountdown').forEach(el=>{const it=ITEMS.find(x=>x.name===el.dataset.dish);if(it)el.textContent=countdownText(it);});},30000);
const openHowFree=()=>{$id('howFree').classList.add('open');guide('How is this free? Closing surplus would be wasted. Shop posts photo and time, you claim, portion reserved, QR PIN pickup, no card. Sample demo drops.');};
$id('howFreeBtn').onclick=openHowFree;
document.querySelectorAll('.howFreeInline').forEach(b=>b.onclick=openHowFree);
document.querySelector('[data-close="howFree"]').onclick=()=>{$id('howFree').classList.remove('open');};

const NEED_PICS={allergy:'assets/ingredients/cheese.webp',vegetarian:'assets/ingredients/spinach.webp',vegan:'assets/ingredients/greens.webp',kosher:'assets/ingredients/greens.webp',soft:'assets/ingredients/yogurt-sauce.webp',lowpot:'assets/ingredients/rice.webp',pregnancy:'assets/ingredients/strawberries.webp',nopork:'assets/ingredients/chicken.webp',nospicy:'assets/ingredients/peppers.webp'};
function renderMoreNeeds(){
 $id('moreNeedsGrid').innerHTML=MORE_FILTERS.map(([id,label])=>'<button type="button" class="needTile'+(active.has(id)?' on':'')+'" data-more-filter="'+id+'" aria-pressed="'+active.has(id)+'"><img src="'+(NEED_PICS[id]||'assets/salad.webp')+'" alt="" onerror="this.src=\'assets/salad.webp\'"><b>'+label+'</b><span>'+(active.has(id)?'On · tap to turn off':'Tap to add')+'</span></button>').join('');
 document.querySelectorAll('[data-more-filter]').forEach(b=>b.onclick=()=>{toggleFilter(b.dataset.moreFilter);renderMoreNeeds();});
 const n=MORE_FILTERS.filter(([id])=>active.has(id)).length;
 $id('moreNeedsBtn').querySelector('b').textContent='+ More needs'+(n?' · '+n+' on':'');
}
function renderHunger(){
 const safeNear=ITEMS.filter(it=>it.available!==false&&safe(it)&&(it.portionsLeft??5)>0).sort((a,b)=>a.km-b.km);
 const blockedNear=ITEMS.filter(it=>it.available!==false&&!safe(it)).sort((a,b)=>a.km-b.km);
 $id('freeTonightSub').textContent=safeNear.length?safeNear.length+' safe · '+walkMin(safeNear[0])+' min':'No safe match · request drop';
 $id('hungerList').innerHTML=safeNear.map(it=>'<article class="hungerRow"><img src="'+it.img+'" alt="'+it.name+'"><div><b>'+it.name+'</b><span>'+it.shop+' · '+it.km+' km · '+travelText(it)+' · '+pickupText(it)+'</span>'+priceStrip(it)+proofStrip(it)+'<span class="gapBadge">'+portionsText(it)+' · '+t('helps')+' '+gapText(it.gaps)+'</span><span class="matchPassport" aria-label="Three stamp match"><i>✓ 1 Safe for you</i><i>✓ 2 Gap: '+gapText(it.gaps)+'</i><i>✓ 3 Near: '+it.km+' km</i></span></div><div class="hungerBtns"><button type="button" data-hunger-claim="'+it.name+'">Claim $0</button><button type="button" class="whyBtn" data-hunger-inside="'+it.name+'">What is inside?</button><button type="button" class="whyBtn" data-hunger-why="'+it.name+'">Why safe?</button></div></article>').join('');
 $id('hungerEmpty').innerHTML=(safeNear.length?'':'<p class="hungerNo"><b>No safe food near you in this sample.</b><br>We will not force unsafe food.</p>')
  +'<button type="button" id="hungerRequest" class="requestDropBig">Request a drop here</button>'
  +(blockedNear.length?'<p class="blockedReceipt"><b>Blocked receipt.</b> Closest blocked: '+blockedNear[0].name+', blocked for '+(missing(blockedNear[0]).join(', ')||'your needs')+'. '+(safeNear.length?('Closest safe instead: '+safeNear[0].name+', '+(blockedNear[0].sugar-safeNear[0].sugar)+'g sugar difference and '+(blockedNear[0].sod-safeNear[0].sod)+'mg sodium difference versus the blocked dish, sample estimates, shop label wins.'):'No safe swap in this sample, so nothing unsafe is offered.')+' '+blockedNear.length+' nearby dish'+(blockedNear.length>1?'es are':' is')+' blocked in total.</p>':'');
 document.querySelectorAll('[data-hunger-inside]').forEach(b=>b.onclick=()=>{const it=ITEMS.find(x=>x.name===b.dataset.hungerInside);$id('hungerView').classList.remove('open');openClaim(it);});
 document.querySelectorAll('[data-hunger-claim]').forEach(b=>b.onclick=()=>{const it=ITEMS.find(x=>x.name===b.dataset.hungerClaim);$id('hungerView').classList.remove('open');openClaim(it);});
 document.querySelectorAll('[data-hunger-why]').forEach(b=>b.onclick=()=>openProof(ITEMS.find(x=>x.name===b.dataset.hungerWhy)));
 const rq=$id('hungerRequest');if(rq)rq.onclick=()=>{rq.textContent='✓ Drop requested · sample';rq.disabled=true;guide('Drop requested. Sample only.');};
}
$id('moreNeedsBtn').onclick=()=>{renderMoreNeeds();$id('moreNeeds').classList.add('open');guide('More needs. Tap a picture. Unsafe dishes go dark.');};
$id('freeTonight').onclick=()=>{renderHunger();$id('hungerView').classList.add('open');guide('Free food tonight near you. Closest safe meals first.');};
document.querySelectorAll('[data-close="moreNeeds"],[data-close="hungerView"]').forEach(b=>b.onclick=()=>{document.getElementById(b.dataset.close).classList.remove('open');});
renderMoreNeeds();renderHunger();

// Visible dish cards if WebGL cannot start or its context is lost.
let galleryFallback=false;
function renderGalleryFallback(){
 const box=$id('galleryFallback');if(!box)return;
 box.hidden=!galleryFallback;
 if(!galleryFallback){box.innerHTML='';return;}
 box.innerHTML='<div class="fallbackHead"><b>Gallery view unavailable</b><span>Your dishes are still here. Tap one to open it.</span></div>'
  +ITEMS.map((it,i)=>'<button type="button" class="fallbackCard'+(safe(it)&&it.available!==false?'':' blocked')+'" data-fallback-dish="'+i+'"><img src="'+it.img+'" alt="'+it.name+'"><span><b>'+it.name+'</b><small>'+it.shop+' · '+it.dist+'</small><small class="safeBadge '+(proofOK(it)?'proofSafe':'proofBlocked')+'">'+(proofOK(it)?'✓ ':'✕ ')+(it.available===false?px(8):safe(it)?t('safe'):t('blocked'))+'</small><small>'+priceStrip(it)+'</small></span></button>').join('');
 box.querySelectorAll('[data-fallback-dish]').forEach(b=>b.onclick=()=>openSheet(ITEMS[+b.dataset.fallbackDish]));
}
function setGalleryFallback(on){galleryFallback=!!on;renderGalleryFallback();}



// ---- regions: recipe templates, local shops post equivalent surplus ----
let regionKey=new URLSearchParams(location.search).get('region')||localStorage.getItem('lcp-region');if(!REGIONS[regionKey])regionKey='markham';
const CANADA_ITEMS=ITEMS.map(it=>({...it}));
function applyRegion(){
 const R=REGIONS[regionKey];
 const menu=MENUS[R.menu]||null;
 const shops=[...new Set(Object.values(R.dishes).map(d=>d[0]).filter(Boolean))].map(x=>x==='Burger shop sample'?(R.short||R.label)+' kitchen sample':x);
 const kms=[.3,.6,.9,1.2,.5,.8,1.1,.7],times=['pickup in 10 min','pickup by 8:30 PM','pickup by 8:45 PM','pickup by 9:00 PM','pickup by 8:15 PM','pickup by 8:30 PM','pickup by 8:45 PM','pickup by 8:15 PM'];
 const missIdx=menu?(regionKey.length*3)%8:-1;
 const next=(menu?menu.map((d,i)=>({...d,shop:shops[i%shops.length]||R.label+' sample shop',km:kms[i],available:i!==missIdx,dist:i===missIdx?'not near you in this sample':kms[i]+' km · '+times[i]}))
  :CANADA_ITEMS.map(it=>{const d=R.dishes[it.name]||['',0,'',0],out={...it,shop:d[0]||'Not posted near you',km:d[1],available:!!d[3],dist:d[3]?(it.demo?d[2]:d[1]+' km · '+d[2]):'not near you in this sample'};if(regionKey!=='markham'){delete out.storeAddress;delete out.storeLat;delete out.storeLng;delete out.priceNote;delete out.menuDesc;delete out.regularPrice;delete out.demo;out.name={'Boardwalk Classic Burger':'Cheeseburger','Smashed Chickpea Salad Wrap':'Chickpea wrap','Red Split Lentil Dahl Bowl':'Lentil salad bowl','Mediterranean-Spiced Chicken Bowl':'Mediterranean quinoa bowl','Spinach, Feta and Cage Free Egg White Wrap':'Spinach flatbread','Parfait Rise & Shine Dairy':'Berry yogurt parfait','Fruit Bowl':'Fruit bowl','Garden Salad (Mixed Green Salad)':'Garden veggie bowl'}[out.name]||out.name;}return out;}));
 ITEMS.splice(0,ITEMS.length,...next);
 if(window.__refreshGallery)window.__refreshGallery();
 if(typeof renderGalleryFallback==='function')renderGalleryFallback();
 document.querySelectorAll('[data-region]').forEach(b=>{const on=b.dataset.region===regionKey;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);});const wn=document.getElementById('worldName');if(wn)wn.textContent=R.short||R.label;if(window.__locReady)renderLoc();
 const mt=document.getElementById('mapTitle');if(mt)mt.textContent=t('mapTitle').replace('your area',R.area);
 const sp=document.getElementById('schoolPin');if(sp)sp.querySelector('span').textContent=R.area;
 const lead=document.querySelector('.communityLead');
 if(lead)lead.textContent=regionKey==='markham'?'York Region, which includes Markham: 22.1% of households faced food insecurity in 2024. York Region Public Health.':R.label+' sample pilot. Local shops would post their own equivalent surplus. No partners claimed yet.';
 if(typeof paint==='function')try{paint()}catch(e){}
 mapOrigin=null;mapDest=null;mapCenter=null;mapZoom=regionKey==='markham'?12.3:14;renderMap();applyFilters(false);
}
document.querySelectorAll('[data-region]').forEach(b=>b.onclick=()=>{regionKey=b.dataset.region;localStorage.setItem('lcp-region',regionKey);applyRegion();
 guide(REGIONS[regionKey].label+'. Sample shops and dishes updated. Local shops post their own equivalent surplus.');});
applyRegion();
// ---- safe proof, huge and plain ----
const proofOK=it=>it.available!==false&&safe(it);
function openProof(it){
 const ok=proofOK(it);
 const badge=document.getElementById('proofBadge');
 badge.className=ok?'proofSafe':'proofBlocked';
 badge.innerHTML=(ok?'✓ ':'✕ ')+(it.available===false?px(8):ok?t('safe'):t('blocked'));
 document.getElementById('proofImg').src=it.img;
 document.getElementById('proofName').textContent=it.name;
 document.getElementById('proofShop').textContent=it.shop.includes('sample demo')?it.shop+' · not a partnership':it.shop+' · '+REGIONS[regionKey].label+' sample';
 document.getElementById('proofPickup').textContent=px(3)+': '+it.dist;
 const cubes=Math.max(1,Math.round(it.sugar/4)),spoons=Math.round(it.sod/2300*10)/10;
 const needRows=(active.size?FILTERS.filter(([id])=>active.has(id)):FILTERS.slice(0,5)).map(([id])=>{const picked=active.has(id),pass=it.tags.includes(id);
  return '<div class="proofRow"><span class="proofIcon '+(pass?'pass':'fail')+'">'+(pass?'✓':'✕')+'</span><b>'+t('f_'+id)+(picked?' ★':'')+'</b><span>'+(pass?t('safe'):t('blocked'))+'</span></div>';}).join('');
 document.getElementById('proofRows').innerHTML=
  '<div class="proofRow"><span class="proofIcon idle">▦</span><b>'+px(1)+' '+it.sugar+'g</b><span class="cubes" aria-label="'+cubes+' sugar cubes">'+('<img class="sugarCube" src="assets/sugar-cube.webp" alt="">'.repeat(Math.min(10,cubes)))+' <b>'+cubes+'</b></span></div>'+
  '<div class="proofRow"><span class="proofIcon idle">◍</span><b>'+px(2)+' '+it.sod+'mg</b><span>'+spoons+' tsp</span></div>'+needRows+
  '<div class="proofRow"><span class="proofIcon pass">✓</span><b>'+px(5)+'</b><span></span></div>'+
  '<div class="proofRow"><span class="proofIcon fail">?</span><b>'+px(6)+'</b><span></span></div>'+
  proofStrip(it)+'<div class="proofRow"><span class="proofIcon pass">✓</span><b>Claim reserves 1 portion</b><span>QR + PIN at pickup</span></div><div class="proofRow"><span class="proofIcon idle">i</span><b>Sample demo drop</b><span>Not real inventory yet</span></div><p class="proofPhotoNote">Real pilot check: shop posts tray + label photo, confirms portions and expiry, claim locks portion, staff checks QR/PIN, mismatch means do not take it. '+px(4)+'</p>';
 document.getElementById('proofNote').textContent=px(7);
 document.getElementById('proofView').classList.add('open');
 guide(badge.textContent+'. '+it.name+'. '+px(1)+' '+it.sugar+'g. '+px(2)+' '+it.sod+'mg.');
}
function syncProofBadge(){
 if(!cur)return;const ok=proofOK(cur);
 const b=document.getElementById('bProof'),r=document.getElementById('bProofReceipt');
 const txt=(ok?'✓ ':'✕ ')+(cur.available===false?px(8):ok?t('safe'):t('blocked'))+' · '+px(0);
 [b,r].forEach(el=>{if(el){el.textContent=txt;el.className=ok?'proofSafe':'proofBlocked';el.onclick=()=>openProof(cur);}});
}

// original ring hall
const el=document.getElementById('gl');
let renderer=null;
try{
 renderer=new THREE.WebGLRenderer({antialias:true});
 renderer.setPixelRatio(Math.min(devicePixelRatio,innerWidth<820?1.75:2));renderer.setSize(innerWidth,innerHeight);
 renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.14;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;el.appendChild(renderer.domElement);
 renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();setGalleryFallback(true);});
 renderer.domElement.addEventListener('webglcontextrestored',()=>{setGalleryFallback(false);if(window.__refreshGallery)window.__refreshGallery();paint();fitCamera();});
}catch(e){renderer=null;setGalleryFallback(true);}
const scene=new THREE.Scene();scene.background=new THREE.Color(0x171008);scene.fog=new THREE.Fog(0x120b05,3.5,13.5);
const camera=new THREE.PerspectiveCamera(62,innerWidth/innerHeight,.05,60);
function fitCamera(){const a=innerWidth/innerHeight;camera.aspect=a;camera.fov=a<0.62?78:a<1?70:a<1.35?66:62;camera.updateProjectionMatrix();if(renderer)renderer.setSize(innerWidth,innerHeight);}fitCamera();

scene.add(new THREE.AmbientLight(0xffe2b8,.11));
scene.add(new THREE.HemisphereLight(0xffe8c8,0x241207,.2));
const RI=4.6,RO=7.4,H=3.6,EYE=1.62;
// ---- procedural gallery textures (original, canvas) ----
function ctex(w,h,fn,rx=1,ry=1){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
let seed=7;const rnd=()=>((seed=(seed*9301+49297)%233280)/233280);
// limewash plaster: warm sage-cream, mottled clouds, fine grain, faint vertical trowel sweeps
function plaster(base,deep,hi){return ctex(1024,512,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);
 for(let i=0;i<260;i++){const x=rnd()*w,y=rnd()*h,r=40+rnd()*190,gr=g.createRadialGradient(x,y,0,x,y,r);const col=rnd()<.5?deep:hi;gr.addColorStop(0,col+'55');gr.addColorStop(1,col+'00');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
 for(let i=0;i<90;i++){g.strokeStyle=(rnd()<.5?deep:hi)+'22';g.lineWidth=6+rnd()*22;g.beginPath();const x=rnd()*w;g.moveTo(x,-20);g.bezierCurveTo(x+30-rnd()*60,h*.35,x+40-rnd()*80,h*.7,x+20-rnd()*40,h+20);g.stroke();}
 for(let i=0;i<26000;i++){g.fillStyle=rnd()<.5?'rgba(0,0,0,.07)':'rgba(255,255,255,.06)';g.fillRect(rnd()*w,rnd()*h,1.4,1.4);}
 const vg=g.createLinearGradient(0,0,0,h);vg.addColorStop(0,'rgba(0,0,0,.34)');vg.addColorStop(.22,'rgba(0,0,0,0)');vg.addColorStop(.82,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.42)');g.fillStyle=vg;g.fillRect(0,0,w,h);},10,1.3);}
const wallOut=plaster('#8a7a5c','#5d4c33','#c9b98f'),wallIn=plaster('#77664c','#4c3c28','#b3a07c');
function wall(r,side,map){const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,H,128,1,true),new THREE.MeshStandardMaterial({map,side,roughness:.96,bumpMap:map,bumpScale:.07}));m.position.y=H/2;m.receiveShadow=true;scene.add(m);return m;}
wall(RO,THREE.BackSide,wallOut);wall(RI,THREE.FrontSide,wallIn);
// herringbone oak floor, planar UVs, plank grain + gaps, polished sheen
const floorTex=ctex(1024,1024,(g,w,h)=>{g.fillStyle='#4a2f18';g.fillRect(0,0,w,h);const L=256,Wd=64;
 for(let row=-2;row<10;row++)for(let col=-2;col<10;col++){const horiz=(row+col)%2===0;const x=col*128,y=row*128;
  g.save();g.translate(x+64,y+64);g.rotate(horiz?Math.PI/4:-Math.PI/4);
  const tone=38+rnd()*26;g.fillStyle=`hsl(${26+rnd()*8},${42+rnd()*18}%,${tone*.62}%)`;g.fillRect(-L/2,-Wd/2,L,Wd);
  for(let i=0;i<26;i++){g.strokeStyle=`rgba(30,16,6,${.08+rnd()*.16})`;g.lineWidth=1+rnd()*1.6;g.beginPath();const yy=-Wd/2+rnd()*Wd;g.moveTo(-L/2,yy);g.bezierCurveTo(-L/6,yy+3-rnd()*6,L/6,yy+3-rnd()*6,L/2,yy);g.stroke();}
  g.strokeStyle='rgba(12,6,2,.85)';g.lineWidth=3;g.strokeRect(-L/2,-Wd/2,L,Wd);g.restore();}
 for(let i=0;i<9000;i++){g.fillStyle=rnd()<.5?'rgba(0,0,0,.06)':'rgba(255,220,170,.05)';g.fillRect(rnd()*w,rnd()*h,1.5,1.5);}},1,1);
const floorGeo=new THREE.RingGeometry(RI,RO,160,4);
{const pos=floorGeo.attributes.position,uv=floorGeo.attributes.uv;for(let i=0;i<pos.count;i++)uv.setXY(i,pos.getX(i)/2.2,pos.getY(i)/2.2);}
const floor=new THREE.Mesh(floorGeo,new THREE.MeshStandardMaterial({map:floorTex,roughness:.38,metalness:.05,bumpMap:floorTex,bumpScale:.035}));
floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
// coffered dark ceiling
const ceilTex=ctex(512,512,(g,w,h)=>{g.fillStyle='#241407';g.fillRect(0,0,w,h);g.strokeStyle='#3d2413';g.lineWidth=14;g.strokeRect(20,20,w-40,h-40);g.strokeStyle='#170c04';g.lineWidth=6;g.strokeRect(52,52,w-104,h-104);for(let i=0;i<5000;i++){g.fillStyle='rgba(255,210,150,.04)';g.fillRect(rnd()*w,rnd()*h,1.4,1.4);}},10,10);
const ceil=new THREE.Mesh(new THREE.RingGeometry(RI,RO,128),new THREE.MeshStandardMaterial({map:ceilTex,roughness:.9,side:THREE.DoubleSide}));
ceil.rotation.x=Math.PI/2;ceil.position.y=H;ceil.receiveShadow=true;scene.add(ceil);
// skirting, picture rail, crown moulding
const trimMat=new THREE.MeshStandardMaterial({color:0xe8dcc2,roughness:.55});
function trim(r,h,y){const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,128,1,true),trimMat);m.material=trimMat;m.position.y=y;m.material.side=THREE.DoubleSide;scene.add(m);}
trim(RO-.02,.15,.075);trim(RI+.02,.15,.075);trim(RO-.015,.04,3.06);trim(RI+.015,.04,3.06);trim(RO-.03,.18,H-.09);trim(RI+.03,.18,H-.09);
// drifting dust in the lamplight
const dustGeo=new THREE.BufferGeometry();{const n=700,arr=new Float32Array(n*3);for(let i=0;i<n;i++){const a=rnd()*Math.PI*2,r=RI+.3+rnd()*(RO-RI-.6);arr[i*3]=Math.cos(a)*r;arr[i*3+1]=.2+rnd()*3.1;arr[i*3+2]=Math.sin(a)*r;}dustGeo.setAttribute('position',new THREE.BufferAttribute(arr,3));}
const dust=new THREE.Points(dustGeo,new THREE.PointsMaterial({color:0xffd9a0,size:.014,transparent:true,opacity:.5,depthWrite:false,blending:THREE.AdditiveBlending}));
scene.add(dust);



const woodTex=ctex(512,128,(g,w,h)=>{g.fillStyle='#8a5a2b';g.fillRect(0,0,w,h);for(let i=0;i<70;i++){g.strokeStyle=`rgba(40,20,6,${.1+rnd()*.25})`;g.lineWidth=1+rnd()*2.4;g.beginPath();const y=rnd()*h;g.moveTo(0,y);g.bezierCurveTo(w*.3,y+4-rnd()*8,w*.7,y+4-rnd()*8,w,y);g.stroke();}for(let i=0;i<24;i++){g.strokeStyle='rgba(255,205,140,.16)';g.beginPath();const y=rnd()*h;g.moveTo(0,y);g.lineTo(w,y+3-rnd()*6);g.stroke();}},2,1);
const oakMat=new THREE.MeshStandardMaterial({map:woodTex,roughness:.42,metalness:.08,bumpMap:woodTex,bumpScale:.025});
const inkMat=new THREE.MeshStandardMaterial({color:0x1c1712,roughness:.34,metalness:.2});
const matMat=new THREE.MeshStandardMaterial({color:0xf3ead6,roughness:.92});
const shadowTexC=ctex(256,340,(g,w,h)=>{g.clearRect(0,0,w,h);g.save();g.translate(w/2,h/2+12);g.scale(.72,1);const gr=g.createRadialGradient(0,0,8,0,0,158);gr.addColorStop(0,'rgba(0,0,0,.52)');gr.addColorStop(.48,'rgba(0,0,0,.34)');gr.addColorStop(.76,'rgba(0,0,0,.13)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(-w,-h,w*2,h*2);g.restore();});
const shadowMat=new THREE.MeshBasicMaterial({map:shadowTexC,transparent:true,opacity:.42,depthWrite:false});
function coneMaterial(strength){return new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.FrontSide,blending:THREE.AdditiveBlending,
 uniforms:{uOn:{value:0},uStrength:{value:strength},uColor:{value:new THREE.Color(0xffc98a)}},
 vertexShader:`varying vec2 vUv;varying vec3 vN;varying vec3 vW;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:`uniform float uOn;uniform float uStrength;uniform vec3 uColor;varying vec2 vUv;varying vec3 vN;varying vec3 vW;
 void main(){float along=smoothstep(0.,.5,vUv.y);float nearLamp=1.-.62*smoothstep(.8,1.,vUv.y);
 float ndv=abs(dot(normalize(vN),normalize(cameraPosition-vW)));
 float edge=pow(smoothstep(0.,.72,ndv),1.7);
 float a=uOn*uStrength*along*nearLamp*edge;
 gl_FragColor=vec4(uColor,a);}`});}
function labelTex(it){return ctex(480,300,(g,w,h)=>{g.fillStyle='#f6efdf';g.fillRect(0,0,w,h);g.fillStyle='#241407';g.font='italic '+(it.name.length>20?34:44)+'px Georgia';g.fillText(it.name.slice(0,26),32,92);g.font='24px monospace';g.globalAlpha=.72;g.fillText(it.shop.toUpperCase().slice(0,26),32,136);g.fillText(it.sugar+'G SUGAR · '+it.sod+'MG SODIUM',32,178);g.globalAlpha=1;g.font='bold 23px monospace';g.fillStyle='#7a4a12';g.fillText(('$'+(it.regularPrice||11.99).toFixed(2)+' -> $0 · '+walkMin(it)+' MIN WALK'),32,220);const badge=(proofOK(it)?'✓ ':'✕ ')+(it.available===false?px(8):safe(it)?t('safe'):t('blocked'));
 g.fillStyle=proofOK(it)?'#16713d':'#c9341d';g.beginPath();g.roundRect(24,226,w-48,52,26);g.fill();
 g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';let fs=30;g.font='bold '+fs+'px system-ui';while(g.measureText(badge).width>w-90&&fs>17){fs-=2;g.font='bold '+fs+'px system-ui';}g.fillText(badge,w/2,253);g.textAlign='left';g.textBaseline='alphabetic';});}
const loader=new THREE.TextureLoader();const panels=[];
const frameGeo=new THREE.BoxGeometry(1.24,1.74,.07),artGeo=new THREE.PlaneGeometry(1.02,1.52);
const lampGeo=new THREE.CylinderGeometry(.035,.035,.7,12),armGeo=new THREE.CylinderGeometry(.008,.008,.34,6);
function glowTex(){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');const gr=g.createRadialGradient(64,64,2,64,64,64);gr.addColorStop(0,'rgba(255,224,170,.82)');gr.addColorStop(.28,'rgba(255,205,130,.34)');gr.addColorStop(.62,'rgba(255,190,100,.10)');gr.addColorStop(1,'rgba(255,190,90,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);return new THREE.CanvasTexture(c);}
const glow=glowTex();
for(let k=0;k<ITEMS.length*2;k++){
 const it=ITEMS[k%ITEMS.length],outer=k%2===0,phi=-(Math.floor(k/2)/ITEMS.length)*Math.PI*2+(outer?0:-Math.PI/ITEMS.length);
 const r=outer?RO-.06:RI+.06,grp=new THREE.Group();
 grp.position.set(Math.cos(phi)*r,0,Math.sin(phi)*r);
 grp.lookAt(Math.cos(phi)*(outer?0:20),0,Math.sin(phi)*(outer?0:20));

 const frame=new THREE.Mesh(frameGeo,(k%3===1?inkMat:oakMat).clone());
 frame.position.y=1.72;frame.castShadow=true;frame.receiveShadow=true;grp.add(frame);
 const mat=new THREE.Mesh(new THREE.PlaneGeometry(1.14,1.64),matMat);mat.position.set(0,1.72,.04);mat.receiveShadow=true;grp.add(mat);
 const sh=new THREE.Mesh(new THREE.PlaneGeometry(1.55,2.05),shadowMat);sh.position.set(0,1.62,.012);grp.add(sh);
 const lab=new THREE.Mesh(new THREE.PlaneGeometry(.36,.225),new THREE.MeshStandardMaterial({map:labelTex(it),roughness:.9}));
 lab.position.set(.86,1.34,.02);lab.castShadow=true;lab.receiveShadow=true;grp.add(lab);
 const cone=new THREE.Group();
 const coneOuter=new THREE.Mesh(new THREE.ConeGeometry(.66,1.22,48,1,true),coneMaterial(.2));
 const coneInner=new THREE.Mesh(new THREE.ConeGeometry(.42,1.14,48,1,true),coneMaterial(.14));
 coneInner.position.y=.035;cone.add(coneOuter,coneInner);
 cone.position.set(0,2.14,.38);cone.rotation.x=.17;grp.add(cone);
 const tex=loader.load(it.img);tex.colorSpace=THREE.SRGBColorSpace;
 const art=new THREE.Mesh(artGeo,new THREE.MeshStandardMaterial({map:tex,roughness:.85,emissive:0xffffff,emissiveMap:tex,emissiveIntensity:.06}));
 art.position.set(0,1.72,.048);art.receiveShadow=true;art.userData={it,phi,outer};grp.add(art);
 const lamp=new THREE.Mesh(lampGeo,new THREE.MeshStandardMaterial({color:0xb08a4e,metalness:.8,roughness:.3}));
 lamp.rotation.z=Math.PI/2;lamp.position.set(0,2.78,.3);lamp.castShadow=true;grp.add(lamp);
 [-.22,.22].forEach(x=>{const a=new THREE.Mesh(armGeo,lamp.material);a.rotation.x=Math.PI/2;a.position.set(x,2.82,.15);grp.add(a);});
 const spr=new THREE.Sprite(new THREE.SpriteMaterial({map:glow,transparent:true,opacity:0,depthWrite:false}));
 spr.scale.set(1.05,.48,1);spr.position.set(0,2.7,.32);grp.add(spr);
 const light=new THREE.SpotLight(0xffc98a,0,7.5,.84,1,1.45);light.position.set(0,2.7,.62);
 light.target.position.set(0,1.58,0);light.shadow.mapSize.set(512,512);light.shadow.bias=-.0004;light.shadow.normalBias=.025;light.shadow.camera.near=.25;light.shadow.camera.far=6.5;
 grp.add(light,light.target);
 scene.add(grp);panels.push({art,light,spr,cone,on:0,phi,it,lab,frame});
}
const __texCache={};
function cachedTex(src,cb){if(__texCache[src]){cb(__texCache[src]);return;}
 const tex=loader.load(src,t=>{t.colorSpace=THREE.SRGBColorSpace;t.needsUpdate=true;__texCache[src]=t;cb(t);},undefined,()=>{const f=loader.load('assets/salad.webp',t=>{t.colorSpace=THREE.SRGBColorSpace;cb(t);});});
 tex.colorSpace=THREE.SRGBColorSpace;}
window.__refreshGallery=()=>{panels.forEach((p,k)=>{p.it=ITEMS[k%ITEMS.length];p.art.userData.it=p.it;const src=p.it.img;
 cachedTex(src,tex=>{if(p.it.img!==src)return;p.art.material.map=tex;p.art.material.emissiveMap=tex;p.art.material.needsUpdate=true;});});
 ITEMS.forEach(it=>{const im=new Image();im.src=it.img;});try{sectorWord=''}catch(e){}renderGalleryFallback();paint();};
function paint(){panels.forEach(p=>{const s=safe(p.it);p.dim=s?1:.16;
 p.art.material.color.set(s?0xffffff:0x2e2a26);p.art.material.emissiveIntensity=s?.12:.005;
 p.frame.material.color.set(s?0xffffff:0x4a4238);
 const old=p.lab.material.map;p.lab.material.map=labelTex(p.it);p.lab.material.needsUpdate=true;if(old)old.dispose();});renderGalleryFallback();}
paint();
ITEMS.forEach(it=>{const im=new Image();im.src=it.img;});
document.addEventListener('error',e=>{const t=e.target;if(t&&t.tagName==='IMG'&&!t.dataset.fb){t.dataset.fb='1';t.src='assets/salad.webp';}},true);
let theta=.2,target=.2,focus=null,fp=0;
const ray=new THREE.Raycaster(),ndc=new THREE.Vector2();let downX=0,moved=0,drag=false,lastX=0,lastY=0;
function pick(x,y){ndc.set(x/innerWidth*2-1,-(y/innerHeight)*2+1);ray.setFromCamera(ndc,camera);const h=ray.intersectObjects(panels.map(p=>p.art))[0];return h?h.object:null;}
el.addEventListener('wheel',e=>{e.preventDefault();focus=null;target-=(e.deltaY+e.deltaX)*.0011;},{passive:false});
el.addEventListener('pointerdown',e=>{drag=true;downX=lastX=e.clientX;lastY=e.clientY;moved=0;});
addEventListener('pointermove',e=>{
 if(drag){const dx=e.clientX-lastX,dy=e.clientY-lastY;lastX=e.clientX;lastY=e.clientY;moved+=Math.abs(dx)+Math.abs(dy);if(moved>6){focus=null;target+=dx*.0032+dy*.0022;}}
 const m=e.pointerType==='mouse'?pick(e.clientX,e.clientY):null,tip=document.getElementById('tip');
 if(m){tip.style.display='block';tip.style.left=e.clientX+'px';tip.style.top=e.clientY+'px';tip.textContent=(focus&&focus.art===m?'Open ':'Step closer · ')+m.userData.it.name+(safe(m.userData.it)?' · SAFE':' · BLOCKED');el.style.cursor='pointer';}
 else{tip.style.display='none';el.style.cursor='grab';}
});
addEventListener('pointerup',e=>{const wasDrag=drag;drag=false;if(!wasDrag||moved>6||!renderer||e.target!==renderer.domElement)return;const m=pick(e.clientX,e.clientY);if(!m){focus=null;return;}
 const p=panels.find(x=>x.art===m);
 if(focus===p)openSheet(p.it);else{focus=p;target=p.phi+.25;sfx('step');
  guide(p.it.name+(safe(p.it)?' passes your needs. Tap it again to open the builder.':' is blocked for your needs. Tap it again to see safe swaps.'));}});
const keys=new Set();let lookOff=0,lookAngle=0;
const typing=()=>/INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName||'');
const uiOpen=()=>['builder','list','startSheet','locSheet','langSheet','helpView','mapView','proofView','community','moreNeeds','hungerView','howFree'].some(id=>document.getElementById(id)?.classList.contains('open'));
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(e.key==='Escape'){if(document.getElementById('proofView').classList.contains('open')){document.getElementById('proofView').classList.remove('open');return;}if(document.getElementById('howFree').classList.contains('open')){document.getElementById('howFree').classList.remove('open');return;}focus=null;closeSheet();document.getElementById('builder').classList.remove('open');document.getElementById('bVeil').classList.remove('open');document.getElementById('list').classList.remove('open');document.body.classList.remove('builder-open','list-open','community-open');document.getElementById('community').classList.remove('open');['proofView','howFree','mapView','helpView','langSheet','locSheet','moreNeeds','hungerView','howFree'].forEach(i=>document.getElementById(i).classList.remove('open'));}
 if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(k)&&!typing()&&!uiOpen()){e.preventDefault();keys.add(k);focus=null;}});
addEventListener('keyup',e=>{keys.delete(e.key.toLowerCase());});
addEventListener('blur',()=>keys.clear());
addEventListener('resize',()=>{fitCamera();try{if(cur&&document.getElementById('builder').classList.contains('open'))renderBox();}catch(_){}});


// Big sector word follows the nearest shop sector ahead of the camera.
const SECTOR_WORDS={'Boardwalk Markham · sample demo':'Burger','Burger shop sample':'Burger','Unionville bakery':'Bakery','Markham Centre cafe':'Cafe','Kennedy cafe':'Cafe','Main Street bakehouse':'Bakehouse'};
let sectorWord='',sectorTimer=0;
function updateSector(){
 let best=focus,bestDist=Infinity;
 if(!best){
  const cx=Math.cos(theta)*6,cz=Math.sin(theta)*6;
  for(const panel of panels){
   const r=panel.art.userData.outer?RO-.06:RI+.06;
   const dx=Math.cos(panel.phi)*r-cx,dz=Math.sin(panel.phi)*r-cz;
   const diff=Math.abs(Math.atan2(Math.sin(Math.atan2(dz,dx)-lookAngle),Math.cos(Math.atan2(dz,dx)-lookAngle)));
   const d=diff+Math.hypot(dx,dz)*.035;
   if(d<bestDist){bestDist=d;best=panel;}
  }
 }
 if(!best)return;
 const word=SECTOR_WORDS[best.it.shop]||best.it.shop.replace(/ sample$/,'').split(' ').slice(-2).join(' ');
 const meta='Room 01 · '+best.it.shop+' · '+(safe(best.it)?'safe for you':'blocked')+' · '+t('helps')+' '+gapText(best.it.gaps);
 const metaEl=document.getElementById('roomMeta');
 if(metaEl.textContent!==meta)metaEl.textContent=meta;
 if(word===sectorWord)return;
 sectorWord=word;
 const el=document.getElementById('roomName');
 el.classList.add('changing');
 clearTimeout(sectorTimer);
 sectorTimer=setTimeout(()=>{el.textContent=word;el.classList.remove('changing');},180);
}

const clock=new THREE.Clock();
function tick(){requestAnimationFrame(tick);const dt=Math.min(.05,clock.getDelta()),t=clock.elapsedTime;
 if(uiOpen())return; // builder/list covers the hall: do not burn frames rendering it
 const spd=(keys.has('shift')?.85:.48);
 if(keys.has('w')||keys.has('arrowup'))target-=dt*spd;
 if(keys.has('s')||keys.has('arrowdown'))target+=dt*spd;
 if(keys.has('a')||keys.has('arrowleft'))lookOff=Math.max(-1.35,lookOff-dt*2.4); // A: full look left
 if(keys.has('d')||keys.has('arrowright'))lookOff=Math.min(1.35,lookOff+dt*2.4); // D: full look right
 if(!keys.has('a')&&!keys.has('d')&&!keys.has('arrowleft')&&!keys.has('arrowright'))lookOff+=(0-lookOff)*Math.min(1,dt*3);
 if(!drag&&!focus&&!keys.size)target-=dt*.02;
 theta+=(target-theta)*(1-Math.pow(.0015,dt));fp+=(((focus)?1:0)-fp)*(1-Math.pow(.004,dt));
 const rc=6,walk=new THREE.Vector3(Math.cos(theta)*rc,EYE,Math.sin(theta)*rc);
 // Forward is the tangent in the W direction. Rotate that direction itself,
 // so A/D sweep a full head turn instead of sliding a point around the ring.
 lookAngle=theta-Math.PI/2-.15+lookOff;
 const look=new THREE.Vector3(walk.x+Math.cos(lookAngle)*6,EYE-.03,walk.z+Math.sin(lookAngle)*6);
 if(focus){const r=focus.art.userData.outer?RO-2.3:RI+2.3,wr=focus.art.userData.outer?RO:RI;
  walk.lerp(new THREE.Vector3(Math.cos(focus.phi)*r,EYE,Math.sin(focus.phi)*r),fp);
  look.lerp(new THREE.Vector3(Math.cos(focus.phi)*wr,1.66,Math.sin(focus.phi)*wr),fp);}
 camera.position.copy(walk);camera.lookAt(look);updateSector();
 const ranked=panels.map((p,i)=>({p,i,d:camera.position.distanceTo(p.art.getWorldPosition(new THREE.Vector3()))})).sort((a,b)=>a.d-b.d);
 ranked.forEach(({p,i,d},rank)=>{const want=d<6.5?1:0;p.on+=(want-p.on)*Math.min(1,dt*3);
  const flick=p.on<.98?.82+.18*Math.abs(Math.sin(t*31+i*7)):1;
  p.light.castShadow=rank<3&&p.on>.03;
  const dim=p.dim??1;p.light.intensity=p.on*flick*42*dim;p.spr.material.opacity=p.on*flick*.5*dim;
  p.cone.children.forEach(m=>m.material.uniforms.uOn.value=p.on*flick*dim);});
 dust.rotation.y=t*.006;dust.position.y=Math.sin(t*.25)*.05;if(renderer&&!galleryFallback)renderer.render(scene,camera);audioWalk(dt,keys);}
// tick() starts at the end, after AudioGuide exists (starting it here crashed before first render)

// sheet, claim, list
Object.assign(RECIPES,{'Chickpea wrap':RECIPES['Smashed Chickpea Salad Wrap'],'Lentil salad bowl':RECIPES['Red Split Lentil Dahl Bowl'],'Mediterranean quinoa bowl':RECIPES['Mediterranean-Spiced Chicken Bowl'],'Spinach flatbread':RECIPES['Spinach, Feta and Cage Free Egg White Wrap'],'Berry yogurt parfait':RECIPES['Parfait Rise & Shine Dairy'],'Fruit bowl':RECIPES['Fruit Bowl'],'Garden veggie bowl':RECIPES['Garden Salad (Mixed Green Salad)']});
const $=id=>document.getElementById(id);let cur=null;
function openClaim(it){cur=it;$('sheet').classList.add('open');$('sImg').src=it.img;$('sShop').textContent=it.shop+' · staff-confirmed sample drop';
 $('sName').textContent=it.name;const s=safe(it);$('sTag').textContent=s?'SAFE FOR YOU':'BLOCKED FOR YOU';$('sTag').className='tag '+(s?'safe':'blocked');
 $('sWhy').textContent=s?'Safe match, already made. Claim it as-is, no building needed. Customize only to remove or swap an ingredient. Limit '+CLAIM_LIMIT+' boxes per person per day.':'Does not pass your needs. It cannot be claimed, with the reason shown.';
 $('sSugar').textContent=it.sugar+'g';$('mSugar').style.width=Math.min(100,it.sugar/40*100)+'%';
 $('cubes').textContent='That is about '+(it.sugar/4).toFixed(1)+' sugar cubes.';
 $('sSod').textContent=it.sod+'mg';$('mSod').style.width=Math.min(100,it.sod/1000*100)+'%';
 $('spoons').textContent='That is about '+(it.sod/2300*100).toFixed(0)+'% of a full day sodium limit.';
 $('sMeta').innerHTML=it.km+' km · '+travelText(it)+' · '+pickupText(it)+'<br>'+priceStrip(it)+'<br>'+proofStrip(it);
 {const ids=RECIPES[it.name]||[],names=ids.map(id=>ING[id]?ING[id].name:id),needs=FILTERS.filter(([id])=>active.has(id)).map(([,l])=>l);
  $('sInside').innerHTML='<b>What is inside this box</b><br>'+(names.length?names.join(' · '):'Ingredients on the shop label photo')+'<br><b>Why safe:</b> '+(s?('passes '+(needs.join(', ')||'no needs picked yet')+', unknown ingredients are blocked, not guessed'):'blocked for '+(missing(it).join(', ')||'your needs'))+' · '+it.sugar+'g sugar, about '+(it.sugar/4).toFixed(1)+' sugar cubes · '+it.sod+'mg sodium, about '+(it.sod/2300).toFixed(2)+' teaspoons salt. Sugar and sodium are sample estimates, the shop label wins at pickup. Not a medical guarantee.';}
 $('claim').disabled=!s||!claimAllowed();$('claim').textContent=!s?'Blocked, cannot claim':claimAllowed()?'Claim this box · you pay $0.00':'Daily limit reached ('+CLAIM_LIMIT+'/day)';$('pass').style.display='none';
 guide(s?'Safe match. Tap Claim to reserve it as-is for $0. Remove or swap is optional.':'Blocked. This dish does not pass your needs.');}
function openSheet(it){openClaim(it);return;cur=it;$('sheet').classList.add('open');$('sImg').src=it.img;$('sShop').textContent=it.shop+' · example tray photo';
 $('sName').textContent=it.name;const s=safe(it);$('sTag').textContent=s?'SAFE FOR YOU':'BLOCKED FOR YOU';$('sTag').className='tag '+(s?'safe':'blocked');
 $('sWhy').textContent=s?'Passes every need you picked. Contents are known before you claim, not a mystery bag.':'Does not pass your needs. It stays out of your bag, with the reason shown.';
 $('sSugar').textContent=it.sugar+'g';$('mSugar').style.width=Math.min(100,it.sugar/40*100)+'%';
 $('cubes').textContent='That is about '+(it.sugar/4).toFixed(1)+' sugar cubes.';
 $('sSod').textContent=it.sod+'mg';$('mSod').style.width=Math.min(100,it.sod/1000*100)+'%';
 $('spoons').textContent='That is about '+(it.sod/2300*100).toFixed(0)+'% of a full day sodium limit.';
 $('sMeta').innerHTML=it.km+' km · '+travelText(it)+' · '+pickupText(it)+'<br>'+priceStrip(it)+'<br>'+proofStrip(it);$('claim').disabled=!s;$('claim').textContent=s?'Claim this box':'Blocked, cannot claim';$('pass').style.display='none';}
function closeSheet(){$('sheet').classList.remove('open');}
$('close').onclick=closeSheet;
$('claim').onclick=()=>{if(!claimAllowed()){guide(claimLimitMsg());$('claim').disabled=true;$('claim').textContent='Daily limit reached ('+CLAIM_LIMIT+'/day)';return;}if(cur.portionsLeft>0)cur.portionsLeft--;recordClaim();try{renderHunger();renderList();}catch(e){}$('pass').style.display='block';$('claim').disabled=true;$('claim').textContent='Claimed · you pay $0.00 · '+claimed+' of '+CLAIM_LIMIT+' today';
 let seed=cur.name.length*997+claimed*131;const pinN=1000+(seed%9000);drawQr($('qr'),'LASTCALLPANTRY|'+cur.name+'|PIN '+pinN+'|'+cur.dist);
 $('pin').textContent='Pickup PIN '+pinN+' · '+cur.dist+' · one-time pass, expires at pickup';guide('Claimed for $0.00. Show QR and PIN at pickup. Cancel before pickup to release it with no strike.');};
$('sCustomize').onclick=()=>{if(!cur)return;$('sheet').classList.remove('open');openBuilder(cur);guide('Optional remove or swap. Safety locked: unsafe ingredients cannot be added, Finish stays locked while a blocked ingredient is inside.');};

// ---- box builder: per dish ingredients, literal layer stack ----
const safeIng=g=>!g.bad.some(t=>active.has(t));
let pieces=[],pkey=0,crowned=false,lastOrder=null,building=false,builtCount=0,demoPaid=false;
const cc=$('cancelClaim');if(cc)cc.onclick=()=>{if(!cur||claimed<=0)return;cur.portionsLeft=(cur.portionsLeft??0)+1;const st=claimState();st.n=Math.max(0,st.n-1);try{localStorage.setItem('lcp-claims',JSON.stringify(st));}catch(e){}claimed=st.n;const b=document.getElementById('bagN');if(b)b.textContent=claimed;$('pass').style.display='none';$('claim').disabled=false;$('claim').textContent='Claim this box · you pay $0.00';try{renderHunger();renderList();}catch(e){}guide('Claim cancelled. Portion released for someone else, no strike.');};
const money=n=>'$'+n.toFixed(2);const orderTotal=live=>{if(!(cur&&cur.demo&&regionKey==='markham'&&cur.regularPrice))return live.reduce((a,x)=>a+(x.it.price||0),0);const base=RECIPES[cur.name]||[],seen={};let extra=0;live.forEach(x=>{seen[x.it.id]=(seen[x.it.id]||0)+1;if(!base.includes(x.it.id)||seen[x.it.id]>1)extra+=x.it.price||0;});return cur.regularPrice+extra;};
const GOALS={balanced:{label:'Balanced',sugar:25,sod:1000},lowsugar:{label:'Low sugar',sugar:15,sod:800},lowsod:{label:'Low sodium',sugar:25,sod:600},strict:{label:'Strict',sugar:10,sod:500}};
let goalKey=localStorage.getItem('lcp-goal')||'balanced';
let goal;
if(goalKey==='custom'){
 try{const saved=JSON.parse(localStorage.getItem('lcp-goal-custom')||'{}');
  goal={label:'Custom',sugar:Math.min(40,Math.max(5,+saved.sugar||25)),sod:Math.min(1500,Math.max(300,+saved.sod||1000))};
 }catch{goal={...GOALS.balanced};goalKey='balanced';}
}else{goal={...(GOALS[goalKey]||GOALS.balanced)};if(!GOALS[goalKey])goalKey='balanced';}
let currentSugar=0,currentSod=0;
function goalText(sugar,sod){const near=sugar>=goal.sugar*.8||sod>=goal.sod*.8,over=sugar>goal.sugar||sod>goal.sod;
 return over?`Over your ${goal.label} goal (${goal.sugar}g sugar / ${goal.sod}mg sodium). Remove one ingredient. Finish is locked.`:near?`Careful, close to your ${goal.label} goal: ${sugar}g of ${goal.sugar}g sugar, ${sod}mg of ${goal.sod}mg sodium.`:`Inside your ${goal.label} goal: ${sugar}g of ${goal.sugar}g sugar, ${sod}mg of ${goal.sod}mg sodium.`;}
function syncGoalUI(sugar=currentSugar,sod=currentSod){
 currentSugar=sugar;currentSod=sod;
 const sugarInput=$('goalSugar'),sodInput=$('goalSod');
 sugarInput.value=goal.sugar;sodInput.value=goal.sod;
 sugarInput.style.setProperty('--p',((goal.sugar-5)/35*100)+'%');
 sodInput.style.setProperty('--p',((goal.sod-300)/1200*100)+'%');
 $('gSugarN').innerHTML=sugar+'g used <small>/ '+goal.sugar+'g</small>';
 $('gSodN').innerHTML=sod+'mg used <small>/ '+goal.sod+'mg</small>';
 for(const [id,v,lim] of [['gSugarB',sugar,goal.sugar],['gSodB',sod,goal.sod]]){
  const el=$(id);el.querySelector('i').style.width=Math.min(100,v/lim*100)+'%';
  el.className='gbar'+(v>lim?' over':v>=lim*.8?' warn':'');
 }
 const over=sugar>goal.sugar||sod>goal.sod,near=!over&&(sugar>=goal.sugar*.8||sod>=goal.sod*.8);
 const state=$('goalState');state.textContent=over?'Over goal':near?'Close':'Inside goal';
 state.className=over?'over':near?'warn':'';
 document.querySelectorAll('[data-goal]').forEach(b=>{
  const on=b.dataset.goal===goalKey;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);
 });
 $('goalMsg').textContent=over?'Over the limit. Remove one ingredient to unlock Finish.':near?'Close to the limit. The next layer may be stopped.':goal.label+' goal. Ingredients stop before they push you over.';
}
function setGoal(next,key){
 goal={...next};goalKey=key;
 localStorage.setItem('lcp-goal',key);
 if(key==='custom')localStorage.setItem('lcp-goal-custom',JSON.stringify({sugar:goal.sugar,sod:goal.sod}));
 syncGoalUI();
 if(cur&&document.getElementById('builder').classList.contains('open'))renderBox();
}
document.querySelectorAll('[data-goal]').forEach(b=>b.onclick=()=>setGoal(GOALS[b.dataset.goal],b.dataset.goal));
$('goalSugar').oninput=e=>setGoal({label:'Custom',sugar:+e.target.value,sod:goal.sod},'custom');
$('goalSod').oninput=e=>setGoal({label:'Custom',sugar:goal.sugar,sod:+e.target.value},'custom');
syncGoalUI(0,0);
function setGuide(html){$('bGuide').innerHTML=html;}
function setStep(n){[1,2,3].forEach(i=>{const el=$('step'+i);el.classList.toggle('on',i===n);el.classList.toggle('done',i<n);});}
const PIECE_H=30,MAXP=12;const RISE={'bun-bottom':54,'beef-patty':50,'burger-cheese':24,'burger-lettuce':36,'burger-tomato':32,'burger-onion':28,'burger-pickles':26,'burger-sauce':28};const PW={'bun-bottom':292,'beef-patty':296,'burger-cheese':310,'burger-lettuce':302,'burger-tomato':278,'burger-onion':272,'burger-pickles':268,'burger-sauce':304};
function recipe(){return (RECIPES[cur.name]||[]).map(id=>ING[id]);}
const BOWL_DISHES=new Set(['Fruit Bowl','Red Split Lentil Dahl Bowl','Mediterranean-Spiced Chicken Bowl','Parfait Rise & Shine Dairy','Garden Salad (Mixed Green Salad)']);
const formOf=it=>it?(it.form||(BOWL_DISHES.has(it.name)?'bowl':it.name==='Smashed Chickpea Salad Wrap'?'roll':it.name==='Spinach, Feta and Cage Free Egg White Wrap'?'flat':'box')):'box';
const isBowl=()=>formOf(cur)==='bowl';
const isParfait=()=>!!cur&&/parfait|yogurt cup|muesli cup|lassi cup/i.test(cur.name);
const isRoll=()=>formOf(cur)==='roll';
const isFlat=()=>formOf(cur)==='flat';
const isMix=()=>false;
const isSideDish=()=>isBowl()||isRoll()||isFlat()||isMix();
const bowlKind=()=>!cur?'':cur.name==='Fruit Bowl'?'fruit-bowl':cur.name==='Red Split Lentil Dahl Bowl'?'lentil-bowl':cur.name==='Mediterranean-Spiced Chicken Bowl'?'rice-bowl':cur.name==='Parfait Rise & Shine Dairy'?'fruit-bowl':'chilli-bowl';
let revealIdx=0;
function dots(){const rec=recipe();$('bDots').innerHTML=rec.map((g,i)=>`<i class="${i<revealIdx?'done':i===revealIdx?'on':''}"></i>`).join('');}
function focusCard(img,step,title,txt,main,alt,altLabel){
 $('bFocusImg').src=img;$('bFocusStep').textContent=step;$('bFocusTitle').textContent=title;$('bFocusTxt').textContent=txt;
 const m=$('bFocusMain');m.textContent=main;m.disabled=false;m.onclick=main.fn||null;
 const a=$('bFocusAlt');a.style.display=alt?'block':'none';a.textContent=altLabel||'';a.onclick=alt||null;
}
function openBuilder(it){cur=it;crowned=false;pieces=[];lastOrder=null;building=false;builtCount=0;revealIdx=0;demoPaid=false;
 const isBurger=it.name==='Boardwalk Classic Burger'||it.name==='Cheeseburger',bowl=formOf(it)==='bowl',roll=formOf(it)==='roll',flat=formOf(it)==='flat',mix=false;
 $('builder').classList.remove('crowned','simple','fruit-bowl','lentil-bowl','rice-bowl','chilli-bowl');$('builder').classList.toggle('burger',isBurger);$('builder').classList.toggle('bowl',bowl);$('builder').classList.toggle('parfait',/parfait|yogurt cup|muesli cup|lassi cup/i.test(it.name));$('builder').classList.toggle('roll',roll);$('builder').classList.toggle('flat',flat);$('builder').classList.toggle('mix',mix);$('builder').classList.remove('no-flat');if(bowl)$('builder').classList.add(it.name==='Fruit Bowl'?'fruit-bowl':it.name==='Red Split Lentil Dahl Bowl'?'lentil-bowl':'chilli-bowl');$('builder').classList.add('open');
 $('bMode').textContent='REMOVE OR SWAP · SAFETY LOCKED';document.body.classList.add('builder-open');document.body.classList.remove('list-open');$('builder').scrollTop=0;
 $('bShop').textContent=it.shop+(it.storeAddress?' · '+it.storeAddress:'')+' · '+it.dist;
 $('bMeta').innerHTML=(it.menuDesc&&regionKey==='markham'?'Sample demo, not a partnership · ':isBurger?'Demo order · ':'Free pickup · ')+(it.menuDesc?it.menuDesc+'<br>':'')+it.km+' km · '+travelText(it)+' · '+pickupText(it)+'<br>'+priceStrip(it)+'<br>'+proofStrip(it);
 const words=it.name.split(' ');$('bDish').innerHTML=(words.length>1?words.slice(0,-1).join(' ')+' ':'')+'<em>'+words[words.length-1]+'</em>';
 $('bSub').textContent='Surplus is already made. Remove or swap only. Safety locked: unsafe cannot be added.';
 $('bLast').innerHTML=/parfait|yogurt cup|muesli cup|lassi cup/i.test(it.name)?'<b>Layers, birds-eye.</b><br>Yogurt on the bottom, granola and fruit stacked on top. Drag or tap. Tap a layer to remove it.':/fruit/i.test(it.name)&&bowl?'<b>Mixed up in the bowl.</b><br>Drag fruit in, or tap it. Pieces tumble together in the middle. Tap a piece to remove it.':bowl?'<b>Side by side in one long bowl.</b><br>Drag an ingredient into the bowl, or tap it. Tap an ingredient to remove it.':roll?'<b>Flat round tortilla first.</b><br>Filling goes down the centre, matching the menu ingredients.':flat?'<b>Whole-wheat wrap first.</b><br>Spinach, feta, egg white and tomato stack in the middle.':mix?'<b>Fold it in the mixing bowl.</b><br>Tap tray to add batter or blueberries. Tap an ingredient to remove it.':'<b>Drag ingredients onto the burger, or tap.</b><br>Tap stack to remove.';
 $('bBillTitle').innerHTML=regionKey==='markham'&&it.shop?escHtml(it.shop.split(' · ')[0]):'Last Call <em>Pantry</em>';
 const start=mix?['flour','eggwhite','blueberries']:isBurger?['bun-bottom','beef-patty','burger-cheese']:recipe().map(g=>safeIng(g)?g.id:g.swap);
 pieces=start.map((id,i)=>({key:++pkey,it:ING[id],delay:250+i*170,locked:(isBurger||flat||roll)&&i===0}));
 renderTray();renderBox();flagBlocked();syncProofBadge();sfx('open');
 const bad=pieces.filter(x=>!safeIng(x.it)).map(x=>x.it.name);
 guide(it.name+' opened. '+(bad.length?bad[0]+' is blocked. Use the safe swap, or remove it. ':/parfait|yogurt cup|muesli cup|lassi cup/i.test(it.name)?'Yogurt sits on the bottom. Granola and fruit stack on top, birds-eye. Tap the tray to add a layer.':bowl&&/fruit/i.test(it.name)?'Fruit is mixed together in the middle of the bowl. Tap the tray to add more pieces, they tumble in with the rest.':bowl?'Ingredients sit side by side. Tap the tray to add a section. The bowl gets longer.':roll?'Start with the flat round tortilla. Menu filling sits down the centre. Tap the tray to add filling. It wraps up when you finish.':flat?'Menu ingredients stack in the middle of the wrap. Tap the tray to add a topping.':mix?'Flour, egg white and blueberries are in the mixing bowl. Add fruit or a topping, then Finish to bake your muffin.':'Drag ingredients from the tray onto the burger and let go to plop them down. Tapping works too. Tap the stack to remove one.'));
}
function flagBlocked(){const bad=pieces.filter(x=>!x.leaving&&!safeIng(x.it));
 if(!bad.length){$('bLast').innerHTML=isSideDish()?'<b>Passes your needs.</b><br>Drag onto the dish, or tap. Tap an ingredient to remove it.':'<b>Passes your needs.</b><br>Drag onto the burger, or tap. Tap stack to remove.';return;}
 const g=bad[0].it,alt=ING[g.swap],why=FILTERS.filter(([id])=>active.has(id)&&g.bad.includes(id)).map(([,l])=>l).join(', ');
 $('bLast').innerHTML='<b>'+g.name+' is blocked: '+why+'</b><br>Remove it or swap it before you finish. <button id="swapBtn" style="margin-top:8px;background:#16713d;color:#fff;border:0">Swap to '+alt.name+'</button>';
 $('swapBtn').onclick=()=>{bad[0].it=alt;bad[0].locked=false;renderTray();renderBox();flagBlocked();sfx('swap');guide('Swapped to '+alt.name+'. It passes your needs.');};}
function closeBuilder(){$('builder').classList.remove('open','simple');$('bVeil').classList.remove('open');document.body.classList.remove('builder-open');}
function offerSwap(g){const alt=ING[g.swap];building=false;setStep(2);sfx('blocked');guide(g.name+' is blocked. Safe swap: '+alt.name+'. Tap add instead if you want it.');
 
 $('bLast').innerHTML='<b>'+g.name+' is blocked for you</b><br>Safe swap from '+cur.shop+': '+alt.name+', '+alt.sugar+'g sugar, '+alt.sod+'mg sodium. <button id="swapBtn" style="margin-top:8px;background:#16713d;color:#fff;border:0">Add '+alt.name+' instead</button>';
 $('swapBtn').onclick=()=>addPiece(alt);}
function addPiece(g,silent,plop){if(crowned||pieces.filter(x=>!x.leaving).length>=MAXP)return false;
 if(!safeIng(g)){offerSwap(g);return false;}
 if(!silent){const live=pieces.filter(x=>!x.leaving),ns=live.reduce((a,x)=>a+x.it.sugar,0)+g.sugar,nd=live.reduce((a,x)=>a+x.it.sod,0)+g.sod;
  if(ns>goal.sugar||nd>goal.sod){$('bLast').innerHTML='<b>Stopped by your goal</b><br>'+g.name+' would push you over. Remove one ingredient first.';
   $('bLast').innerHTML='<b>Stopped by your goal</b><br>'+goalText(ns,nd);const lim=$('bLimit');lim.style.display='block';lim.textContent=goalText(ns,nd);sfx('goal');guide('Stopped by your goal. '+g.name+' would push you over. Remove one ingredient first.');return false;}}
 pieces.push({key:++pkey,it:g});
 if(!silent){setStep(2);$('bLast').innerHTML='<b>Just added · '+g.name+'</b><br>'+g.sugar+'g sugar, '+g.sod+'mg sodium. Still passes your needs.';
  sfx(plop?'plop':'add');guide(g.name+(isParfait()?' added as a layer on top. ':isBowl()?' added to the bowl. ':isRoll()?(g.id==='yogurt-sauce'?' added in the middle, under the filling. ':' added down the centre. '):isFlat()?' added on top. ':isMix()?' folded into the bowl. ':' added. ')+g.sugar+' grams sugar, '+g.sod+' milligrams sodium.');}
 renderTray();renderBox();return true;}
function removePiece(key){if(crowned)return;const pc=pieces.find(x=>x.key===key);if(!pc||(pc.locked&&safeIng(pc.it)))return;pc.leaving=true;sfx('remove');guide(pc.it.name+' removed.');setStep(2);$('bLast').innerHTML='<b>Removed · '+pc.it.name+'</b><br>Tap + Add below if you want it back.';renderTray();renderBox();
 setTimeout(()=>{pieces=pieces.filter(x=>x.key!==key);renderTray();renderBox();},340);}
// Reuse existing layer nodes by key. Rebuilding innerHTML on every add/remove
// recreated every image and replayed the drop animation for the whole stack,
// which read as the burger resetting itself and lagging.
function syncStack(items){const host=$('bStack'),seen=new Set();
 for(const d of items){seen.add(String(d.key));
  let el=host.querySelector(':scope > [data-k="'+d.key+'"]');
  if(!el){el=document.createElement('button');el.dataset.k=d.key;el.className=d.cls+' entering';
   el.style.cssText=d.style;el.dataset.style=d.style;
   const im=document.createElement('img');im.alt='';im.decoding='async';im.src=d.img;el.appendChild(im);
   el.onclick=()=>removePiece(d.removeKey??d.key);host.appendChild(el);
   const done=()=>el.classList.remove('entering');el.querySelector('img').addEventListener('animationend',done,{once:true});setTimeout(done,700+(d.delay||0));}
  else{const entering=el.classList.contains('entering');
   el.className=d.cls+(entering?' entering':'');
   if(el.dataset.style!==d.style){el.style.cssText=d.style;el.dataset.style=d.style;}
   const im=el.querySelector('img');
   if(im.getAttribute('src')!==d.img){im.src=d.img;el.classList.remove('entering');void el.offsetWidth;el.classList.add('entering');setTimeout(()=>el.classList.remove('entering'),700);}}
  el.title=d.title;el.setAttribute('aria-label',d.aria);
  let lab=el.querySelector('.secLabel');
  if(d.label){if(!lab){lab=document.createElement('span');lab.className='secLabel';el.appendChild(lab);}if(lab.textContent!==d.label)lab.textContent=d.label;}
  else if(lab)lab.remove();}
 [...host.children].forEach(el=>{if(!seen.has(el.dataset.k))el.remove();});}

// Drag an ingredient from the tray and plop it onto the dish.
// Tap still adds, keyboard still works. Pointer capture keeps the drag
// alive outside the tile; the ghost follows with a velocity tilt, the
// dish ring lights up over a valid drop, and on release the real layer
// FLIPs from the release point into its stack slot with a squash.
let suppressTileClickUntil=0;
const dragReduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function dropState(g){
 const live=pieces.filter(x=>!x.leaving);
 if(!safeIng(g))return 'blocked';
 if(live.length>=MAXP)return 'full';
 const ns=live.reduce((a,x)=>a+x.it.sugar,0)+g.sugar,nd=live.reduce((a,x)=>a+x.it.sod,0)+g.sod;
 if(ns>goal.sugar||nd>goal.sod)return 'goal';
 return 'ok';
}
function overDish(x,y){
 const bill=$('bBill').getBoundingClientRect();
 if(x>bill.left&&x<bill.right&&y>bill.top&&y<bill.bottom)return false;
 const tray=$('bTray').getBoundingClientRect();
 if(x>tray.left&&x<tray.right&&y>tray.top&&y<tray.bottom)return false;
 // Ellipse around the dish itself, matching the dashed ring.
 const pieces=[...$('bStack').children].map(el=>el.getBoundingClientRect()).filter(r=>r.width>8);
 let cx,cy,rx,ry;
 if(pieces.length){const l=Math.min(...pieces.map(r=>r.left)),r=Math.max(...pieces.map(r=>r.right));
  const t=Math.min(...pieces.map(r=>r.top)),b=Math.max(...pieces.map(r=>r.bottom));
  cx=(l+r)/2;cy=(t+b)/2;rx=Math.max(190,(r-l)/2+105);ry=Math.max(170,(b-t)/2+105);}
 else{const st=$('bStage').getBoundingClientRect();cx=st.left+st.width/2;cy=st.top+st.height/2;rx=240;ry=200;}
 const dx=(x-cx)/rx,dy=(y-cy)/ry;
 return dx*dx+dy*dy<=1;
}
function bindTileDrag(tile){
 const g=ING[tile.dataset.id];if(!g)return;
 tile.querySelector('img').draggable=false;
 tile.addEventListener('contextmenu',e=>e.preventDefault());
 tile.addEventListener('pointerdown',e=>{
  if(crowned||tile.disabled||(e.pointerType==='mouse'&&e.button!==0))return;
  const startX=e.clientX,startY=e.clientY,pid=e.pointerId;
  let dragging=false,ghost=null,lastX=startX,lastY=startY,tilt=0,raf=0,px=startX,py=startY,scrollTimer=0;
  const state=dropState(g);
  const ghostW=Math.round(Math.max(118,Math.min(innerWidth*.24,cur&&cur.demo?232:196)));
  const moveGhost=()=>{raf=0;if(!ghost)return;
   ghost.style.transform='translate('+px+'px,'+py+'px) translate(-50%,-58%) rotate('+tilt.toFixed(1)+'deg)';
   const over=overDish(px,py);
   $('builder').classList.toggle('drag-over',over);
   ghost.classList.toggle('over',over);};
  const cleanup=()=>{clearInterval(scrollTimer);document.removeEventListener('pointermove',onMove);document.removeEventListener('pointerup',onUp);document.removeEventListener('pointercancel',onCancel);
   $('builder').classList.remove('dragging','drag-over','drag-blocked');tile.classList.remove('drag-src');};
  const flyBack=()=>{if(!ghost)return;const r=tile.querySelector('img').getBoundingClientRect();
   const target='translate('+(r.left+r.width/2)+'px,'+(r.top+r.height/2)+'px) translate(-50%,-50%) rotate(0deg) scale(.55)';
   if(dragReduced()){ghost.remove();return;}
   const anim=ghost.animate([{transform:ghost.style.transform,opacity:1},{transform:target,opacity:.25}],{duration:300,easing:'cubic-bezier(.22,1,.36,1)'});
   anim.onfinish=()=>ghost.remove();setTimeout(()=>ghost.remove(),380);};
  const onMove=ev=>{if(ev.pointerId!==pid)return;px=ev.clientX;py=ev.clientY;
   if(!dragging){if(Math.hypot(px-startX,py-startY)<9)return;
    dragging=true;suppressTileClickUntil=Date.now()+450;
    try{tile.setPointerCapture(pid);}catch(_){}
    ghost=document.createElement('div');ghost.className='dragGhost'+(state==='ok'?'':' bad');
    ghost.style.width=ghostW+'px';
    ghost.innerHTML='<img src="'+g.img+'" alt="" draggable="false"><span>'+g.name+(state==='blocked'?' · blocked':state==='goal'?' · over goal':state==='full'?' · full':'')+'</span>';
    document.body.appendChild(ghost);
    tile.classList.add('drag-src');
    $('builder').classList.add('dragging');if(state!=='ok')$('builder').classList.add('drag-blocked');
    sfx('pickup');
    // On a phone the tray sits below the dish. Glide the dish into
    // view while the ingredient is held, then edge-scroll if needed.
    if(innerWidth<=820){const b=$('builder'),st=$('bStage').getBoundingClientRect();
     b.scrollTo({top:Math.max(0,b.scrollTop+st.top-118),behavior:dragReduced()?'auto':'smooth'});
     scrollTimer=setInterval(()=>{if(py<120)b.scrollTop-=16;else if(py>innerHeight-90)b.scrollTop+=16;},40);}}
   const vx=px-lastX;lastX=px;lastY=py;
   tilt=Math.max(-13,Math.min(13,tilt*.72+vx*.55));
   if(!raf)raf=requestAnimationFrame(moveGhost);
   ev.preventDefault();};
  const onUp=ev=>{if(ev.pointerId!==pid)return;cleanup();
   if(!dragging)return;
   suppressTileClickUntil=Date.now()+450;
   px=ev.clientX;py=ev.clientY;
   const dropped=overDish(px,py);
   if(!dropped){flyBack();return;}
   const ghostRect=ghost.getBoundingClientRect();
   const before=pieces.length;
   const added=addPiece(g,false,true);
   if(!added||pieces.length===before){ghost.classList.add('shake');setTimeout(flyBack,190);return;}
   ghost.remove();
   // Plop: animate the real new layer from the release point into place.
   const key=pieces[pieces.length-1].key;
   const el=$('bStack').querySelector(':scope > [data-k="'+key+'"]');
   if(el&&!dragReduced()){
    el.classList.remove('entering');
    const img=el.querySelector('img'),r=img.getBoundingClientRect();
    if(r.width>4){const dx=(ghostRect.left+ghostRect.width/2)-(r.left+r.width/2);
     const dy=(ghostRect.top+ghostRect.height/2)-(r.top+r.height/2);
     const sc=Math.max(.38,Math.min(1.35,ghostRect.width/r.width));
     const endT=getComputedStyle(img).transform;
     img.animate([
      {transform:'translate('+dx.toFixed(1)+'px,'+dy.toFixed(1)+'px) rotate('+tilt.toFixed(1)+'deg) scale('+sc.toFixed(3)+')',opacity:.96},
      {transform:'translate(0,0) rotate(0deg) scale(1.07,.84)',opacity:1,offset:.58},
      {transform:'translate(0,-3%) rotate(0deg) scale(.985,1.045)',offset:.8},
      {transform:endT==='none'?'none':endT}
     ],{duration:430,easing:'cubic-bezier(.22,1,.36,1)'});
     $('bStack').animate([{transform:'scale(1,1)'},{transform:'scale(1.012,.988)',offset:.55},{transform:'scale(1,1)'}],{duration:430,easing:'ease-out'});}}
  };
  const onCancel=ev=>{if(ev.pointerId!==pid)return;cleanup();if(dragging)flyBack();};
  document.addEventListener('pointermove',onMove,{passive:false});
  document.addEventListener('pointerup',onUp);
  document.addEventListener('pointercancel',onCancel);
 });
}
function renderTray(){const rec=recipe();let seen=[...new Set(rec.map(g=>g.id))].map(id=>ING[id]);
 if(cur&&(cur.name==='Boardwalk Classic Burger'||cur.name==='Cheeseburger'))seen=seen.filter(g=>g.id!=='bun-bottom'&&g.id!=='bun-top');
 if(isFlat())seen=seen.filter(g=>g.id!=='flatbread');
 if(isRoll())seen=seen.filter(g=>g.id!=='tortilla');
 const traySig=cur.name+'|'+[...active].sort().join(',')+'|'+crowned+'|'+seen.map(g=>g.id).join(',');
 const trayHost=$('bTrayIn');
 if(trayHost.dataset.sig===traySig){trayHost.querySelectorAll('.tile').forEach(t=>{const n=pieces.filter(x=>x.it.id===t.dataset.id&&!x.leaving).length;let c=t.querySelector('.cnt');
   if(n){if(!c){c=document.createElement('span');c.className='cnt';t.appendChild(c);}if(c.textContent!=n)c.textContent=n;}else if(c)c.remove();});return;}
 trayHost.dataset.sig=traySig;
 $('bTrayIn').innerHTML=seen.map(g=>{const n=pieces.filter(x=>x.it===g&&!x.leaving).length;const ok=safeIng(g);
 const price=g.price?money(g.price):'FREE';
 return `<button class="tile ${ok?'':'blockedTile'}" data-id="${g.id}" ${crowned?'disabled':''} aria-label="${ok?'Drag onto the dish or tap to add':'Blocked, drag or tap for a safe swap for'} ${g.name}" title="${ok?'Drag it onto the dish and let go, or tap to add':'Blocked for your needs. Drag or tap for a safe swap'}">
 <img src="${g.img}" alt=""><b>${g.name}</b><span class="${ok?'':'bad'}">${price}${ok?'':' · blocked: '+FILTERS.filter(([id])=>active.has(id)&&g.bad.includes(id)).map(([,l])=>l).join(', ')}</span>${n?`<span class="cnt">${n}</span>`:''}</button>`;}).join('');
 document.querySelectorAll('.tile').forEach(t=>{t.onclick=()=>{if(Date.now()<suppressTileClickUntil)return;addPiece(ING[t.dataset.id]);};bindTileDrag(t);});}
function renderBox(){const live=pieces.filter(x=>!x.leaving),bowl=isBowl(),roll=isRoll(),flat=isFlat(),mix=isMix(),side=bowl||roll||flat||mix;const stageH=$('bStage').clientHeight||420,stageW=$('bStage').clientWidth||innerWidth;
 let shrink=1,stackH=0,bowlW=0,bowlShift=0;
 if(side){
  const vw=innerWidth;let avail;
  if(vw>820){const left=Math.min(350,vw*.29),right=Math.min(350,vw*.26+76);avail=Math.max(320,vw-left-right);bowlShift=((left+(vw-right))/2)-vw/2;}
  else{avail=Math.max(260,Math.min(stageW,vw)-92);bowlShift=-16;}
  const liveN=flat?live.filter(x=>x.it.id!=='flatbread').length:roll?live.filter(x=>x.it.id!=='tortilla').length:live.length,desired=liveN?(mix?390:roll||flat?360:cur.name==='Fruit Bowl'?380:460)+Math.max(0,liveN-1)*(mix?92:roll?82:flat?82:cur.name==='Fruit Bowl'?94:72):300;
  bowlW=Math.min(avail,desired);if(isParfait())bowlW=Math.min(bowlW,innerWidth<=820?330:450);
  if(roll||flat)bowlW=Math.max(280,Math.min(avail,stageH-18,500));
  let visual=flat?pieces.filter(x=>x.it.id!=='flatbread'):roll?pieces.filter(x=>x.it.id!=='tortilla'):pieces;const basePiece=flat?pieces.find(x=>x.it.id==='flatbread'||id==='spinach'||id==='eggwhite'||id==='feta'):null;
  const mixedFruit=bowl&&!isParfait()&&/fruit/i.test(cur.name);
  if(bowl&&!mixedFruit){const grouped=[];visual.forEach(pc=>{const g=grouped.find(x=>x.it.id===pc.it.id&&!x.leaving);if(g&&!pc.leaving)g.qty=(g.qty||1)+1;else grouped.push({...pc,qty:1});});visual=grouped;if(isParfait()){const rank={'yogurt-sauce':0,granola:1,melon:2,strawberries:3,blueberries:4,raspberries:5,grapes:6};visual.sort((a,b)=>(rank[a.it.id]??6)-(rank[b.it.id]??6));}}
  $('builder').classList.toggle('no-flat',flat&&!basePiece);
  const n=Math.max(1,visual.length),spacing=(bowlW-Math.min(118,bowlW*.16))/n;
  let baseW=Math.max(88,Math.min(mix?224:roll||flat?190:cur.name==='Fruit Bowl'?214:196,spacing*(mix?1.55:roll||flat?1.12:1.52)));
  if(vw<=820)baseW=Math.max(76,Math.min(168,spacing*1.58));
  if(roll)baseW=Math.max(104,Math.min(146,bowlW*.3));
  if(flat)baseW=Math.max(104,Math.min(168,bowlW*.34));
  const rollFill=roll?visual.filter(x=>x.it.id!=='yogurt-sauce'):[];
  const rollStep=rollFill.length>1?Math.min(60,bowlW*.54/(rollFill.length-1)):0;
  const seen=new Set();
  $('bStack').style.setProperty('--shrink','1');
  const stackItems=[];
  if(basePiece)stackItems.push({key:basePiece.key,cls:'piece flatBasePiece '+(basePiece.leaving?'leaving':''),img:basePiece.it.img,delay:0,
   style:'left:calc(50% + '+bowlShift.toFixed(1)+'px);bottom:10px;width:'+bowlW.toFixed(0)+'px;z-index:2;--tilt:0deg;--delay:0ms',
   title:safeIng(basePiece.it)?'Flatbread base':'Flatbread is blocked. Tap to remove it',aria:'Flatbread base'+(safeIng(basePiece.it)?'':' blocked, tap to remove')});
  visual.forEach((pc,i)=>{

   const sauce=['lemon-dressing','yogurt-sauce','chilli-sauce'].includes(pc.it.id);
   const leaf=['greens','herbs','spinach','lettuce'].includes(pc.it.id);
   const yogurt=roll&&pc.it.id==='yogurt-sauce';
   const fillI=roll?Math.max(0,rollFill.indexOf(pc)):i;
   let w=baseW*(sauce?.74:leaf?1.08:1);
   let x=bowlShift+(i-(n-1)/2)*spacing;
   const mound=Math.max(0,20-Math.abs(i-(n-1)/2)*5)+(i%2?5:0);
   let y=(flat?104:mix?96:118)+mound+(sauce?24:leaf?8:0);
   let z=sauce?42:12+i;
   if(roll){
    if(yogurt){w=bowlW*.92;x=bowlShift;y=10+bowlW*.04;z=4;}
    else{w=baseW*(leaf?1.08:pc.it.id==='hummus'?1.05:1)*(['chickpeas','greens','tomato'].includes(pc.it.id)?1.12:1);x=bowlShift+(fillI%2?16:-16)*(bowlW/500);y=10+bowlW*.1+fillI*rollStep;z=12+fillI;}
   }
   if(flat){
    const layerScale=Math.max(.42,.8-i*.085)*(n>6?6/n:1);
    w=bowlW*layerScale;x=bowlShift+(i%2?18:-18)*(bowlW/500);y=10+bowlW*(.13+i*.018);z=12+i;
   }
   let tilt=yogurt?0:((pc.key*37)%5)-2;
   if(mixedFruit){
    // Mixed fruit bowl: every piece (duplicates too) tumbles in as four
    // small handfuls scattered on a golden-angle spiral through the
    // centre, overlapping neighbours, so melon, grapes, strawberries and
    // blueberries intermingle instead of sitting in separate sections.
    // Add/remove reflows the spiral; tapping any handful removes the piece.
    const total=Math.max(1,visual.filter(v=>!v.leaving).length);
    const liveI=Math.max(0,visual.slice(0,i).filter(v=>!v.leaving).length);
    const clusters=4,totalC=total*clusters;
    const plateD=Math.min(bowlW,innerWidth<=820?Math.min(330,innerHeight*.44):Math.min(430,innerHeight*.52));
    for(let c=0;c<clusters;c++){
     const seq=c*total+liveI;
     const ang=seq*2.39996+((pc.key*29)%11)*.07;
     const rad=totalC===1?0:plateD*(.03+.20*Math.sqrt(seq/Math.max(1,totalC-1)));
     const cx=bowlShift+Math.cos(ang)*rad;
     // Anchor to the plate's true centre (plate bottom 6px desktop / 2px
     // phone, diameter plateD), not bowlW, so the mix sits balanced
     // top/bottom instead of leaning to the bottom of the bowl. The extra
     // .045 lift offsets fruit art sitting low inside its image frame.
     const cy=(innerWidth<=820?2:6)+plateD*.545+Math.sin(ang)*rad*.74;
     const cw=plateD*(total<=4?.44:total<=7?.39:total<=10?.34:.29)*({melon:1.02,grapes:.94,strawberries:1,blueberries:.86,mango:.96}[pc.it.id]||1);
     const cz=24-Math.round(Math.sin(ang)*9)+(seq%3);
     const ct=((pc.key*53+c*41)%43)-21;
     stackItems.push({key:pc.key+'m'+c,removeKey:pc.key,cls:'piece bowlPiece mixedFruit '+(pc.leaving?'leaving':''),img:pc.it.img,delay:pc.delay||0,
      style:'left:calc(50% + '+cx.toFixed(1)+'px);bottom:'+cy.toFixed(1)+'px;width:'+cw.toFixed(0)+'px;z-index:'+cz+';--tilt:'+ct+'deg;--delay:'+(pc.delay||0)+'ms',
      title:'Tap to remove '+pc.it.name,aria:pc.it.name+' tap to remove',label:''});
    }
    return;
   }
   else if(bowl&&isParfait()){const qty=pc.qty||1,scale={'yogurt-sauce':.88,granola:.76,melon:.64,strawberries:.58,blueberries:.46,raspberries:.40,grapes:.38}[pc.it.id]||Math.max(.34,.72-i*.07);w=bowlW*scale*Math.min(1.14,.92+.08*Math.sqrt(qty));x=bowlShift;const plateH=innerWidth<=820?Math.min(330,innerHeight*.44):Math.min(430,innerHeight*.52);y=(innerWidth<=820?plateH*.94+2:plateH-11)-w/2;z=12+i*4;}
   else if(bowl){const qty=pc.qty||1,ang=n===1?0:(-Math.PI/2+i*2*Math.PI/n),rad=n===1?0:bowlW*(n<=4?.18:n<=6?.20:.21);x=bowlShift+Math.cos(ang)*rad;y=24+bowlW*.36+Math.sin(ang)*bowlW*.20;w=bowlW*(n<=3?.42:n<=5?.39:n<=7?.34:.30)*(pc.it.id==='hummus'?.72:1)*Math.min(1.28,.88+.16*Math.sqrt(qty));z=12+i+(qty>1?6:0);} const first=!seen.has(pc.it.id);seen.add(pc.it.id);
   stackItems.push({key:pc.key,cls:'piece bowlPiece '+(mixedFruit?'mixedFruit ':'')+(isParfait()?'parfaitLayer layer-'+pc.it.id+' ':'')+(yogurt?'yogurtUnder ':'')+(pc.leaving?'leaving':''),img:pc.it.img,delay:pc.delay||0,
    style:'left:calc(50% + '+x.toFixed(1)+'px);bottom:'+y.toFixed(1)+'px;width:'+w.toFixed(0)+'px;z-index:'+z+';--tilt:'+tilt+'deg;--delay:'+(pc.delay||0)+'ms',
    title:'Tap to remove '+pc.it.name,aria:pc.it.name+' tap to remove',label:(first&&n<=8&&!isParfait()&&!mixedFruit)?pc.it.name:''});
  });
  syncStack(stackItems);
  if(bowl){for(const id of ['bBowlBack','bBowlFront']){const el=$(id);el.style.width=bowlW+'px';el.style.left='calc(50% + '+bowlShift.toFixed(1)+'px)';}$('bBowlName').textContent=cur.name.toUpperCase();}
  if(roll){const el=$('bRollBase');el.style.width=bowlW+'px';el.style.height=bowlW+'px';el.style.left='calc(50% + '+bowlShift.toFixed(1)+'px)';
   $('bRollEndL').style.left='calc(50% + '+(bowlShift-bowlW/2+34).toFixed(1)+'px)';
   $('bRollEndR').style.left='calc(50% + '+(bowlShift+bowlW/2-34).toFixed(1)+'px)';
   $('bRollName').textContent='CHICKPEA WRAP';}
  if(flat){for(const id of ['bFlatBase','bFlatFront']){const el=$(id);el.style.width=bowlW+'px';el.style.left='calc(50% + '+bowlShift.toFixed(1)+'px)';}
   $('bFlatName').textContent=basePiece?'SPINACH FLATBREAD':'GREENS BASE, NO FLATBREAD';}
  if(mix){for(const id of ['bMixBack','bMixFront']){const el=$(id);el.style.width=bowlW+'px';el.style.left='calc(50% + '+bowlShift.toFixed(1)+'px)';}
   $('bMixSpoon').style.left='calc(50% + '+(bowlShift+bowlW*.30).toFixed(1)+'px)';
   $('bMixName').textContent='BLUEBERRY MUFFIN MIX';}
 }else{
  const rawH=live.reduce((a,x)=>a+(RISE[x.it.id]||PIECE_H),0),lidH=138,need=rawH+lidH;
  shrink=need?Math.min(innerWidth<=820?.52:1,Math.max(150,stageH-16)/need,564/need):1;
  $('bStack').style.setProperty('--shrink',shrink.toFixed(3));
  let acc=0;const bottoms=pieces.map(pc=>{const b=acc;if(!pc.leaving)acc+=(RISE[pc.it.id]||PIECE_H)*shrink;return b;});stackH=acc;
  syncStack(pieces.map((pc,i)=>({key:pc.key,cls:'piece '+(pc.leaving?'leaving ':'')+(pc.locked?'locked':''),img:pc.it.img,delay:pc.delay||0,
   style:'bottom:'+bottoms[i].toFixed(1)+'px;width:'+((PW[pc.it.id]||300)*shrink).toFixed(0)+'px;z-index:'+(i+1)+';--tilt:'+(((pc.key*37)%7)-3)+'deg;--delay:'+(pc.delay||0)+'ms',
   title:pc.locked?pc.it.name:'Tap to remove '+pc.it.name,aria:pc.it.name+(pc.locked?'':' tap to remove')})));
 }
 const sugar=live.reduce((a,x)=>a+x.it.sugar,0),sod=live.reduce((a,x)=>a+x.it.sod,0);
 const cm=roll||flat?'25.0':side?(live.length?(17+live.length*1.55).toFixed(1):'0.0'):(live.length*1.9).toFixed(1);
 const groups=[];live.forEach(x=>{const g=groups.find(y=>y.it===x.it);if(g)g.qty++;else groups.push({it:x.it,qty:1,locked:x.locked});});
 $('bLines').innerHTML=groups.map(g=>{const ok=safeIng(g.it);return `<li class="${ok?'':'blockedLine'}"><span>${g.it.name}${g.qty>1?' <em>×'+g.qty+'</em>':''}${ok?'':' · BLOCKED'}</span>${g.locked&&ok?'<span></span>':`<button data-id="${g.it.id}" aria-label="Take off one ${g.it.name}">−</button>`}<b>${g.it.price?money(g.it.price*g.qty):'FREE'}</b></li>`;}).join('')||`<li><span>${bowl?'Empty bowl. Pick an ingredient below.':roll?'Flat tortilla ready. Pick a filling below.':flat?'Just the flatbread. Pick a topping below.':mix?'Empty mixing bowl. Pick batter or blueberries below.':'Empty box. Pick a layer below.'}</span></li>`;
 if(cur&&cur.demo&&regionKey==='markham'){const rem=orderTotal(live)-live.reduce((a,x)=>a+(x.it.price||0),0);if(rem>0.005)$('bLines').innerHTML+='<li><span>Rest of menu item included in menu price</span><span></span><b>'+money(rem)+'</b></li>';}
 {const menuTotal=orderTotal(live);if(menuTotal>0)$('bLines').innerHTML+='<li class="discountLine"><span>Closing surplus discount</span><span></span><b>-'+money(menuTotal)+'</b></li><li class="discountLine"><span>You pay tonight</span><span></span><b>$0.00</b></li>';}
 document.querySelectorAll('#bLines button').forEach(b=>b.onclick=()=>{const hit=[...pieces].reverse().find(x=>x.it.id===b.dataset.id&&!x.leaving&&!(x.locked&&safeIng(x.it)));if(hit)removePiece(hit.key);});
 $('bSugar').textContent=sugar+'g';$('bCubes').innerHTML=('<img class="sugarCube" src="assets/sugar-cube.webp" alt="">'.repeat(Math.max(0,Math.min(10,Math.round(sugar/4)))))+' '+(sugar/4).toFixed(1)+' cubes';
 $('bSod').textContent=sod+'mg';$('bDay').textContent=Math.round(sod/2300*100)+'%';
 syncProofBadge();const filled=sortedGaps(live.flatMap(x=>x.it.gaps||[]));$('bGap').textContent=filled.length?t('gap')+' · '+t(whoKey)+': '+filled.slice(0,3).join(' + '):t('gap')+': chickpeas · lentils · yogurt · feta';
 const GRAMS={'bun-bottom':45,'beef-patty':113,cheese:20,'burger-cheese':20,lettuce:15,tomato:30,'burger-tomato':30,'burger-lettuce':15,'burger-onion':10,'burger-pickles':15,'burger-sauce':15,chickpeas:120,greens:40,spinach:40,quinoa:140,lentils:150,rice:150,chicken:110,beans:130,cucumber:50,carrot:50,peppers:50,feta:30,eggwhite:60,blueberries:60,strawberries:60,grapes:70,melon:90,granola:45,hummus:60,'yogurt-sauce':40,tortilla:60,flatbread:70};
 const grams=live.reduce((a,x)=>a+(GRAMS[x.it.id]||45),0),portion=grams<220?'Small':grams<430?'Regular':'Large';
 if($('bWeight')){$('bWeight').textContent=grams+' g';$('bPortion').textContent=portion;$('portionWeight').textContent=grams+' g';$('portionLabel').textContent=portion+' portion';const fs=Math.max(24,Math.min(62,22+grams/11));$('portionFood').style.width=fs+'px';$('portionFood').style.height=fs+'px';}
 $('bHLabel').textContent=bowl?'Bowl width':roll?'Tortilla width':flat?'Flatbread width':mix?'Mixing bowl width':'Height';$('bH').textContent=cm+' cm';$('bCm').textContent=cm+' cm / '+(cm/2.54).toFixed(1)+' in';
 const widthCm=(roll||flat?25:side?22:12)+Math.max(0,live.length-3)*.6;
 const phoneR=innerWidth<=820,dishW=side?bowlW:(cur&&cur.demo?320:300)*shrink,dishCx=innerWidth/2+(side?bowlShift:0);
 const rw=$('bRulerW');if(rw){const hw=Math.max(210,Math.min(dishW,phoneR?240:470));rw.style.width=hw+'px';rw.style.left=(dishCx-hw/2-(phoneR?12:0))+'px';rw.style.right='auto';rw.style.translate='none';$('bCmW').textContent=widthCm.toFixed(1)+' cm wide / '+(widthCm/2.54).toFixed(1)+' in';}
 const vr=$('bRuler');if(vr){const vh=Math.max(phoneR?170:220,Math.min(phoneR?205:292,side?bowlW*.68:stackH+(cur&&cur.demo?170*shrink:130)));const vw2=vh*.118;vr.style.display='';vr.style.height=vh+'px';vr.style.width=vw2+'px';let vx=dishCx+dishW/2+(phoneR?10:16);const billR=$('bBill').getBoundingClientRect();const maxX=(phoneR?innerWidth-8:Math.min(innerWidth-8,billR.left-18))-vw2;vr.style.left=Math.min(vx,maxX)+'px';vr.style.right='auto';}
 $('bTotal').textContent='$0.00';
 const lid=$('bLid');lid.style.width=((cur&&cur.demo?302:250)*shrink)+'px';lid.style.transition='bottom .55s cubic-bezier(.5,0,.8,.6),width .5s';lid.style.bottom=((cur&&cur.demo)?((innerWidth<=820?62:92)+(crowned?stackH-16*shrink:stackH+40)):(crowned?92+stackH-16*shrink:150+stackH))+'px';
 const blockedIn=live.some(x=>!safeIng(x.it));const overSod=sod>goal.sod,overSugar=sugar>goal.sugar,over=overSod||overSugar,near=!over&&(sugar>=goal.sugar*.8||sod>=goal.sod*.8);
 const lim=$('bLimit');lim.style.display=(over||near)?'block':'none';lim.style.background=over?'#c9341d':'#b96a00';
 if(over||near)lim.textContent=goalText(sugar,sod);
 syncGoalUI(sugar,sod);
 $('crown').disabled=live.length<=((cur&&cur.demo)||flat?1:0)||crowned||over||blockedIn;$('crown').textContent=crowned?'Finished':blockedIn?'Blocked inside, remove or swap':over?'Over goal, remove one':t('finish');
 $('bNote').textContent=live.length>=MAXP?(bowl?'That bowl is full.':roll?'That tortilla is full.':flat?'That flatbread is loaded.':mix?'That mixing bowl is full.':'That is as tall as we go.'):(bowl?'Drag into the bowl, or tap · tap an ingredient to remove':roll?'Drag filling onto the tortilla, or tap · tap to remove':flat?'Drag toppings on, or tap · tap a topping to remove':mix?'Drag into the bowl, or tap · tap to remove':'Drag onto the burger, or tap · tap the stack to remove');}
$('bBack').onclick=()=>{sfx('click');guide(matchMedia('(pointer:coarse)').matches?'Back in the hall. Swipe to walk, or tap another dish.':'Back in the hall. Hold W to walk, or click another dish.');closeBuilder();};
$('bReset').onclick=()=>{crowned=false;building=false;lastOrder=null;$('builder').classList.remove('crowned');
 $('bLast').innerHTML=isBowl()?'<b>Start over</b><br>Tap the tray to refill the bowl, section by section.':isRoll()?'<b>Start over</b><br>Tap the tray to refill the flat roll.':isFlat()?'<b>Start over</b><br>Tap the tray to put the toppings back on.':isMix()?'<b>Start over</b><br>Tap the tray to refill the mixing bowl.':'<b>Start over</b><br>Tap a layer below to drop it on.';
 pieces.forEach(x=>{if(!x.locked)x.leaving=true;});renderBox();sfx('reset');guide(isBowl()?'Starting over. Tap the tray to refill the bowl.':isRoll()?'Starting over. Tap the tray to refill the roll.':isFlat()?'Starting over. Tap the tray to put the toppings back on.':isMix()?'Starting over. Tap the tray to refill the mixing bowl.':'Starting over. Tap the tray to build it your way.');
 setTimeout(()=>{pieces=pieces.filter(x=>x.locked);renderTray();renderBox();},340);};
$('crown').onclick=()=>{const live=pieces.filter(x=>!x.leaving);const sg=live.reduce((a,x)=>a+x.it.sugar,0),sd2=live.reduce((a,x)=>a+x.it.sod,0);if(live.length<=((cur.demo||isFlat())?1:0)||crowned||sd2>goal.sod||sg>goal.sugar||live.some(x=>!safeIng(x.it)))return;if(!claimAllowed()){guide(claimLimitMsg());$('bLast').innerHTML='<b>Daily limit reached</b><br>'+claimLimitMsg();return;}crowned=true;if(cur.portionsLeft>0)cur.portionsLeft--;try{renderHunger();renderList();}catch(e){}const bm=$('bMeta');if(bm)bm.innerHTML=(cur.demo&&regionKey==='markham'?'Sample demo, not a partnership · ':cur.demo?'Demo order · ':'Free pickup · ')+cur.km+' km · '+travelText(cur)+' · '+pickupText(cur)+'<br>'+priceStrip(cur)+'<br>'+proofStrip(cur);
 $('builder').classList.add('crowned');renderTray();renderBox();recordClaim();sfx('crown');setTimeout(()=>guide('Finished. Claimed for $0.00, '+claimed+' of '+CLAIM_LIMIT+' today. Your pickup pass is ready.'),900);
 setTimeout(()=>{let sd=live.reduce((a,x)=>a+x.it.name.length*97,claimed*131);const pin=1000+(sd%9000);drawQr($('bQr'),'LASTCALLPANTRY|'+cur.name+'|PIN '+pin+'|'+cur.dist);const sugar=live.reduce((a,x)=>a+x.it.sugar,0),sod=live.reduce((a,x)=>a+x.it.sod,0);
  $('bPin').textContent='Pickup PIN '+pin+' · '+cur.dist;
  lastOrder={dish:cur,items:live.map(x=>x.it),pin,sugar,sod,total:orderTotal(live),paid:false};
  $('bCardTxt').textContent=cur.name+' checked, remove or swap only: '+live.length+(isBowl()?' ingredients side by side, ':isRoll()?' fillings down the centre of the flat tortilla, ':isFlat()?' toppings across the flatbread, ':isMix()?' folded in the mixing bowl, ':' layers, ')+sugar+'g sugar, '+sod+'mg sodium. Portion reserved in this sample, '+(cur.portionsLeft??0)+' portions left. Show QR/PIN before expiry. Demo pass only, no real order has been sent to '+cur.shop+' yet.';
  const tk=$('bTicket'),pay=$('bPay'),note=$('bPayNote');
  if(cur.demo){tk.style.display='block';pay.style.display='block';note.style.display='block';
   tk.innerHTML='<b>PICKUP TICKET · SAMPLE</b><br>'+live.map(x=>x.it.name+'<span style="float:right">'+money(x.it.price||0)+'</span>').join('<br>')+'<br>Menu total<span style="float:right">'+money(lastOrder.total)+'</span><br>Closing surplus discount<span style="float:right">-'+money(lastOrder.total)+'</span><br><b>You pay tonight<span style="float:right">$0.00</span></b><br>Status: <b id="payStatus">claimed, show QR/PIN at pickup</b>';
   pay.disabled=false;pay.textContent='Confirm $0.00 pickup';
  }else{tk.style.display='none';pay.style.display='none';note.style.display='none';}
  const baseIds=(RECIPES[cur.name]||[]),liveIds=live.map(x=>x.it.id),removed=[...new Set(baseIds.filter(id=>!liveIds.includes(id)))].map(id=>ING[id]?.name||id),added=[...new Set(liveIds.filter(id=>!baseIds.includes(id)))].map(id=>ING[id]?.name||id);
  const grams=$('bWeight')?$('bWeight').textContent:'',portion=$('bPortion')?$('bPortion').textContent:'';
  const needs=FILTERS.filter(([id])=>active.has(id)).map(([,label])=>label);const pattyN=liveIds.filter(id=>id==='beef-patty').length;const pattyLine=(cur.name==='Boardwalk Classic Burger'&&regionKey==='markham')?('Patty: '+(pattyN>=2?'Double (+$3.50, item $16.62 before fees/tax)':pattyN===1?'Single (item $13.12 before fees/tax)':'none, remove patty if Uber allows')+' · Menu: gourmet brioche bun, 5oz beef, green leaf lettuce, tomatoes, cheddar, secret sauce'):'';
  const uber=uberTarget(cur);
  window.__lcpUberChecklist=[cur.name+' at '+cur.shop+' - customization checklist','Sample demo, not a partnership.','Restrictions: '+(needs.join(', ')||'none picked'),...(pattyLine?[pattyLine]:[]),'Keep: '+live.map(x=>x.it.name).join(', '),'Remove / do not add: '+(removed.join(', ')||'none'),'Swapped/added: '+(added.join(', ')||'none'),'SAFE proof: '+sugar+'g sugar, '+sod+'mg sodium, matches picked needs. Not a medical guarantee.','Portion: '+portion+', '+grams,'Pickup PIN: '+pin,'Uber public item URL cannot preset modifiers/cart/customization. Apply this checklist manually in Uber and check ingredients before buying.'].join('\n');
  $('handoffSummary').innerHTML='<b>Uber customization checklist</b><br>'+cur.name+' at '+cur.shop+'<br>Restrictions: '+(needs.join(', ')||'none picked')+(pattyLine?'<br>'+pattyLine:'')+'<br>Keep: '+live.map(x=>x.it.name).join(', ')+'<br>Remove / do not add: '+(removed.join(', ')||'none')+'<br>Swapped/added: '+(added.join(', ')||'none')+'<br>✓ SAFE proof: '+sugar+'g sugar, '+sod+'mg sodium, matches picked needs. Not a medical guarantee.<br>Portion: '+portion+', '+grams+'<br>Pickup PIN: <b>'+pin+'</b><br><b>Opens:</b> '+uber.openLabel+'<br>'+uber.instruction;
  const copyBtn=$id('copyUberChecklist');if(copyBtn)copyBtn.textContent='Copy customization checklist';
  $('buyUber').textContent=uber.buttonLabel;
  $('uberNote').textContent=uber.note;
  setCourier(true);$('bVeil').classList.add('open');},1150);};
$('bPay').onclick=()=>{if(!lastOrder||demoPaid)return;demoPaid=true;lastOrder.paid=true;sfx('pay');guide('Confirmed. You pay $0.00. No card, no money moved. Show QR and PIN at pickup.');
 $('bPay').disabled=true;$('bPay').textContent='Confirmed $0.00 pickup';
 const st=$('payStatus');if(st)st.textContent='confirmed $0.00, show PIN at counter';
 $('bPayNote').textContent='Confirmed $0.00 pickup. No card was used, no money moved, and no real shop received anything.';};
$('shopBtn').onclick=()=>{sfx('click');guide('This is the shop ticket. It is already built and checked, so the shop only packs it.');const live=lastOrder?lastOrder.items:pieces.filter(x=>!x.leaving).map(x=>x.it);
 $('shopTitle').textContent=live.length?(lastOrder?'Demo ticket ready':'Demo preview, still building'):'No order yet';
 $('shopBody').innerHTML='<p><b>Honest demo:</b> this is not connected to a real restaurant yet, and nothing has been sent. In the real version, finishing sends this exact ticket to the shop screen, already built and checked, so the shop just packs and hands it over.</p>'+
  (live.length?('<p><b>'+cur.shop+'</b> would see:</p><ul style="padding-left:18px">'+
  live.map(g=>'<li>'+g.name+' · '+g.sugar+'g sugar · '+g.sod+'mg sodium'+(g.price?' · '+money(g.price):'')+'</li>').join('')+'</ul><p>'+
  (lastOrder?('Dish: <b>'+lastOrder.dish.name+'</b><br>Pickup PIN <b>'+lastOrder.pin+'</b> · '+cur.dist+(lastOrder.dish.demo?'<br>Demo total <b>'+money(lastOrder.total)+'</b> · Payment: <b>'+(lastOrder.paid?'demo paid':'not paid yet')+'</b>':'')+'<br>Status: <b>demo ticket, not sent to any real shop</b>'):'Status: customer still building. The ticket lands here the second they finish.')+'</p>')
  :'<p>When a customer finishes a box, the finished ticket appears here with its PIN.</p>');
 $('shopView').style.display='grid';};
$('shopClose').onclick=()=>$('shopView').style.display='none';
$('bCloseCard').onclick=()=>$('bVeil').classList.remove('open');
$('bAgain').onclick=()=>{$('bVeil').classList.remove('open');openBuilder(cur);};

function renderList(){const score=it=>sortedGaps(it.gaps).reduce((n,g)=>n+(3-gapRank(g)),0);const order=ITEMS.map((it,i)=>[it,i]).sort((a,b)=>((b[0].available!==false)-(a[0].available!==false))||(safe(b[0])-safe(a[0]))||(whoKey==='senior'?(a[0].km-b[0].km)||(score(b[0])-score(a[0])):(score(b[0])-score(a[0]))||(a[0].km-b[0].km)));
 $('grid').innerHTML=order.map(([it,i])=>`<button class="card ${safe(it)?'':'blockedCard'}" data-i="${i}"><img src="${it.img}"><b>${it.name}</b><span>${it.shop} · ${it.km} km · ${walkMin(it)} min walk · ${it.dist}</span>${priceStrip(it)}${proofStrip(it)}<span class="gapBadge">${portionsText(it)} · ${t('helps')} ${gapText(it.gaps)}</span><span class="proofMini ${proofOK(it)?'proofSafe':'proofBlocked'}">${proofOK(it)?'✓ '+t('safe'):it.available===false?'✕ '+px(8)+' · '+px(10)+': '+equivOf(it):'✕ '+t('blocked')+' · '+missing(it).join(', ')}</span></button>`).join('');
 if(typeof translateNames==='function')setTimeout(translateNames,30);document.querySelectorAll('.card').forEach(c=>c.onclick=()=>{const it=ITEMS[c.dataset.i];
  if(it.available===false){const eq=ITEMS.find(x=>x.name===equivOf(it));guide(px(8)+'. '+px(10)+': '+(eq?eq.name:''));if(eq&&eq.available!==false){$('list').classList.remove('open');document.body.classList.remove('list-open');openSheet(eq);}return;}
  $('list').classList.remove('open');document.body.classList.remove('list-open');openSheet(it);});}

const AudioGuide=initAudio($,()=>goal);
function sfx(name){return AudioGuide.sfx(name);}
function guide(text){return AudioGuide.guide(text);}
function audioWalk(dt,keys){try{return AudioGuide.walk(dt,keys);}catch(e){}}
applyLang();
tick();

// ---- start profile: human figure transforms with age slider, optional sex, derives Senior/Family/Student ----
// Swap-ready: drop Johnson-supplied female / prefer-not-say videos in here when supplied.
const AGE_ASSETS={
 male:{chunks:'assets/age-male/',count:7,poster:'assets/age-male-poster.webp'},
 female:{chunks:'assets/age-female/',count:8,poster:'assets/age-female-poster.webp'},
 na:null      // TODO supplied asset: {video:'assets/age-neutral.mp4',poster:'assets/age-neutral-poster.webp'}
};
let ageYears=+localStorage.getItem('lcp-age')||35; if(ageYears<4||ageYears>90)ageYears=35;
let sexKey=localStorage.getItem('lcp-sex')||'na';
const calAim=()=>{const base=ageYears<=12?1600:ageYears<=18?(sexKey==='male'?2600:sexKey==='female'?2000:2300):ageYears>=65?(sexKey==='male'?2200:sexKey==='female'?1800:2000):(sexKey==='male'?2500:sexKey==='female'?2000:2250);return base;};
const ageWord=()=>ageYears<=12?'Child':ageYears<=18?'Teen':ageYears>=65?'Senior':'Adult';
let ageVideoTarget=null,ageRaf=0;
function scrubAgeVideo(){
 const v=$id('ageVideo');if(!v)return;
 const dur=(v.duration&&isFinite(v.duration))?v.duration:10;
 const stops=[[4,.15],[8,.9],[12,1.8],[16,2.7],[25,3.9],[35,4.7],[50,6.2],[65,7.8],[72,8.6],[90,9.85]];
 let vt=stops[stops.length-1][1];
 for(let i=1;i<stops.length;i++){if(ageYears<=stops[i][0]){const[a,ta]=stops[i-1],[b,tb]=stops[i];vt=ta+(tb-ta)*(ageYears-a)/(b-a);break;}}
 ageVideoTarget=Math.min(vt,dur-.12);
 const badge=$id('ageBadgeN'),word=$id('ageBadgeWord');
 if(badge)badge.textContent=ageYears;if(word)word.textContent=ageWord();
 // Height/posture feel: child shorter, adult full height, senior settles slightly.
 const scale=ageYears<=12?.84+ (ageYears-4)/8*.08:ageYears<=18?.92+(ageYears-12)/6*.08:ageYears>=65?1-Math.min(.07,(ageYears-65)/25*.07):1;
 v.style.transform='scale('+scale.toFixed(3)+')';
 if(ageRaf)return;
 const step=()=>{ageRaf=0;if(ageVideoTarget==null)return;
  const diff=ageVideoTarget-v.currentTime,now=performance.now();
  if(Math.abs(diff)>.03){if(!v.seeking||now-(v.__seekAt||0)>900){v.__seekAt=now;try{v.currentTime=ageVideoTarget;}catch(e){}}
   ageRaf=requestAnimationFrame(step);}};
 ageRaf=requestAnimationFrame(step);
}
const ageBlobCache={};
async function ageAssetUrl(key,asset){
 if(ageBlobCache[key])return ageBlobCache[key];
 const parts=await Promise.all(Array.from({length:asset.count},(_,i)=>fetch(asset.chunks+String(i).padStart(2,'0')+'.txt').then(r=>r.text())));
 const bin=atob(parts.join(''));const bytes=new Uint8Array(bin.length);
 for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
 return ageBlobCache[key]=URL.createObjectURL(new Blob([bytes],{type:'video/mp4'}));
}
function swapAgeAsset(){
 const v=$id('ageVideo');if(!v)return;
 const key=AGE_ASSETS[sexKey]?sexKey:'male',asset=AGE_ASSETS[key];
 if(v.dataset.asset===key){scrubAgeVideo();return;}
 v.dataset.asset=key;v.classList.add('fading');v.poster=asset.poster;
 ageAssetUrl(key,asset).then(url=>{
  if(v.dataset.asset!==key)return;
  const done=()=>{v.classList.remove('fading');scrubAgeVideo();};
  v.addEventListener('loadedmetadata',done,{once:true});
  v.src=url;v.load();v.pause();setTimeout(done,900);
 }).catch(()=>{v.classList.remove('fading');});
}
function syncProfile(){
 whoKey=ageYears>=65?'senior':ageYears>=13&&ageYears<=18?'student':'family';
 localStorage.setItem('lcp-age',ageYears);localStorage.setItem('lcp-sex',sexKey);localStorage.setItem('lcp-who',whoKey);
 document.querySelectorAll('[data-age]').forEach(b=>{const a=+b.dataset.age;const on=ageYears>=65?a===72:ageYears>=19?a===35:ageYears>=13?a===16:a===8;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);});
 document.querySelectorAll('[data-sex]').forEach(b=>{const on=b.dataset.sex===sexKey;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);});
 const r=$id('ageRange');if(r){r.value=ageYears;r.style.setProperty('--agep',((ageYears-4)/86*100)+'%');}const o=$id('ageOut');if(o)o.textContent=ageYears;
 const c=$id('calNote');if(c)c.textContent='About '+calAim().toLocaleString()+' kcal a day aim for age '+ageYears+(sexKey==='na'?'':', '+sexKey)+'. '+WHO[whoKey].note;
 window.__lcpAge=ageYears;syncWho();scrubAgeVideo();
}
let ageTween=0;
function tweenAge(to){cancelAnimationFrame(ageTween);const from=ageYears,t0=performance.now(),ms=900;
 const step=now=>{const k=Math.min(1,(now-t0)/ms),e=1-Math.pow(1-k,3);
  ageYears=Math.round(from+(to-from)*e);syncProfile();applyFilters(false);
  if(k<1)ageTween=requestAnimationFrame(step);};
 ageTween=requestAnimationFrame(step);}
document.querySelectorAll('[data-age]').forEach(b=>b.onclick=()=>tweenAge(+b.dataset.age));
document.querySelectorAll('[data-sex]').forEach(b=>b.onclick=()=>{sexKey=b.dataset.sex;syncProfile();swapAgeAsset();});
$id('ageRange').oninput=e=>{cancelAnimationFrame(ageTween);ageYears=+e.target.value;syncProfile();applyFilters(false);};
$id('ageVideo').addEventListener('loadedmetadata',scrubAgeVideo);$id('ageVideo').addEventListener('seeked',scrubAgeVideo);$id('ageVideo').addEventListener('canplay',scrubAgeVideo);
$id('startBtn').onclick=()=>{$id('startSheet').classList.remove('open');guide('Age '+ageYears+'. About '+calAim()+' calories a day aim. Pick a health need above.');if(!localStorage.getItem('lcp-coach-done'))setTimeout(()=>showCoach(0),350);};
$id('profileBtn').onclick=()=>{syncProfile();swapAgeAsset();$id('startSheet').classList.add('open');};
window.__lcpAgeState=()=>({ageYears,sexKey,whoKey,videoTime:$id('ageVideo').currentTime,duration:$id('ageVideo').duration,src:$id('ageVideo').currentSrc});
syncProfile();swapAgeAsset();
// ---- location: actual spinning Earth globe, drag rotate, tap pinpoint, worldwide sample areas ----
let continentFilter='';
const CONTINENT_CENTERS={'North America':[42,-100],'South America':[-15,-62],Europe:[50,12],Africa:[6,20],Asia:[32,92],Oceania:[-27,140]};
const GLOBE_LAND=[
 // North America, Greenland, South America
 [[-168,66],[-140,70],[-125,71],[-110,68],[-95,69],[-85,66],[-80,62],[-78,58],[-65,50],[-56,47],[-65,44],[-70,42],[-74,39],[-76,35],[-80,32],[-81,26],[-84,30],[-89,29],[-94,29],[-97,26],[-97,22],[-94,18],[-90,21],[-87,21],[-88,16],[-83,9],[-79,9],[-83,15],[-90,14],[-97,16],[-105,20],[-110,24],[-114,29],[-117,33],[-122,37],[-124,46],[-130,54],[-145,60],[-160,58],[-168,66]],
 [[-58,64],[-52,60],[-44,60],[-40,63],[-32,68],[-22,70],[-20,76],[-30,82],[-50,80],[-58,76],[-55,70],[-58,64]],
 [[-79,9],[-72,12],[-64,10],[-52,5],[-44,-3],[-35,-8],[-39,-15],[-40,-22],[-48,-28],[-52,-33],[-58,-39],[-65,-41],[-65,-45],[-67,-50],[-69,-54],[-71,-54],[-74,-50],[-73,-44],[-73,-37],[-71,-30],[-70,-20],[-70,-15],[-75,-15],[-77,-12],[-80,-5],[-80,1],[-79,9]],
 // Europe and Asia as one landmass outline, plus Britain, Japan, SE Asia islands
 [[-9,37],[-9,43],[-2,44],[0,46],[-5,48],[0,50],[5,53],[8,55],[10,57],[18,56],[21,60],[25,60],[30,62],[32,70],[45,68],[40,55],[35,48],[30,46],[28,41],[23,36],[19,40],[15,38],[12,44],[8,44],[3,43],[0,39],[-2,37],[-6,36],[-9,37]],
 [[28,41],[30,46],[30,60],[32,70],[45,68],[60,69],[75,72],[95,76],[110,74],[130,72],[150,70],[170,66],[178,65],[170,60],[160,55],[156,51],[145,48],[142,42],[140,38],[135,35],[129,33],[122,31],[121,25],[114,22],[108,15],[109,9],[104,8],[100,6],[98,10],[94,17],[91,22],[88,22],[85,20],[80,15],[77,8],[72,20],[66,25],[61,25],[57,27],[52,29],[50,26],[55,24],[59,22],[55,17],[45,12],[43,12],[40,15],[38,21],[35,28],[34,31],[36,36],[30,36],[28,41]],
 [[-5,50],[-3,53],[-5,56],[-3,58],[0,54],[1,51],[-5,50]],
 [[130,31],[133,34],[137,35],[140,36],[141,40],[142,44],[140,45],[139,40],[136,35],[132,33],[130,31]],
 [[95,5],[100,0],[104,-3],[109,-6],[114,-7],[119,-9],[114,-8],[106,-6],[100,2],[95,5]],
 [[109,1],[113,4],[117,6],[119,1],[116,-3],[110,-2],[109,1]],
 // Africa, Madagascar
 [[-6,35],[3,37],[10,37],[11,34],[20,32],[30,31],[32,31],[34,28],[35,24],[38,20],[40,15],[43,12],[48,11],[51,12],[48,5],[42,-2],[40,-10],[38,-18],[35,-24],[32,-29],[26,-34],[19,-35],[17,-32],[14,-22],[12,-15],[13,-10],[9,-1],[9,4],[4,6],[-3,5],[-8,5],[-13,8],[-17,15],[-16,21],[-15,27],[-10,31],[-6,35]],
 [[44,-16],[49,-14],[50,-18],[47,-24],[45,-25],[44,-20],[44,-16]],
 // Australia, New Zealand, Antarctica hint
 [[113,-22],[114,-28],[115,-34],[118,-35],[124,-33],[130,-32],[136,-35],[140,-38],[145,-38],[150,-37],[153,-30],[153,-25],[150,-22],[146,-19],[143,-15],[142,-11],[140,-17],[136,-15],[136,-12],[132,-11],[130,-13],[126,-14],[122,-17],[118,-20],[113,-22]],
 [[167,-45],[170,-43],[173,-41],[175,-37],[178,-38],[176,-40],[174,-41],[172,-43],[169,-46],[167,-45]],
 [[-180,-72],[-120,-74],[-60,-70],[0,-72],[60,-69],[120,-71],[180,-72],[180,-90],[-180,-90],[-180,-72]]
];
function earthTex(file,srgb=true){const t=new THREE.Texture();t.colorSpace=srgb?THREE.SRGBColorSpace:THREE.NoColorSpace;t.anisotropy=8;
 const name=file.replace('.webp',''),counts={'earth-day':9,'earth-clouds':7};
 if(counts[name]){Promise.all(Array.from({length:counts[name]},(_,i)=>fetch('assets/'+name+'/'+String(i).padStart(2,'0')+'.txt').then(r=>r.text()))).then(parts=>{const bin=atob(parts.join('')),bytes=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);const img=new Image();img.onload=()=>{t.image=img;t.needsUpdate=true;};img.src=URL.createObjectURL(new Blob([bytes],{type:'image/webp'}));});}
 else new THREE.TextureLoader().load('assets/'+file,tx=>{t.image=tx.image;t.needsUpdate=true;});
 return t;}
Promise.all(Array.from({length:4},(_,i)=>fetch('assets/wooden-plate/'+String(i).padStart(2,'0')+'.txt').then(r=>r.text()))).then(parts=>{const bin=atob(parts.join('')),bytes=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);document.documentElement.style.setProperty('--plateImg','url('+URL.createObjectURL(new Blob([bytes],{type:'image/webp'}))+')');}).catch(()=>{});
const latLonVec=(lat,lon,r=1)=>{const phi=(lon+180)*Math.PI/180,theta=(90-lat)*Math.PI/180;
 return new THREE.Vector3(-r*Math.cos(phi)*Math.sin(theta),r*Math.cos(theta),r*Math.sin(phi)*Math.sin(theta));};
const haversine=(a,b,c,d)=>{const R=6371,t=x=>x*Math.PI/180,h=Math.sin(t(c-a)/2)**2+Math.cos(t(a))*Math.cos(t(c))*Math.sin(t(d-b)/2)**2;return 2*R*Math.asin(Math.sqrt(h));};
const Globe={ready:false,spinning:true,locked:false,rotX:.32,rotY:0,zoom:3.25,target:null,velY:0,pins:{}};
function initGlobe(){
 if(Globe.ready)return;Globe.ready=true;
 const wrap=$id('globeWrap'),canvas=$id('globeCanvas');
 try{
  Globe.renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});
 }catch(e){$id('globeHint').textContent='Globe unavailable. Pick from the list.';return;}
 Globe.renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));
 Globe.scene=new THREE.Scene();
 Globe.camera=new THREE.PerspectiveCamera(42,1,.1,50);Globe.camera.position.z=Globe.zoom;
 Globe.group=new THREE.Group();Globe.group.rotation.order='XYZ';Globe.scene.add(Globe.group);
 Globe.earth=new THREE.Mesh(new THREE.SphereGeometry(1,96,64),new THREE.MeshPhongMaterial({map:earthTex('earth-day.webp'),bumpMap:earthTex('earth-bump.webp',false),bumpScale:.012,specularMap:earthTex('earth-spec.webp',false),specular:new THREE.Color(0x88bbcc),shininess:22}));
 Globe.clouds=new THREE.Mesh(new THREE.SphereGeometry(1.012,72,48),new THREE.MeshLambertMaterial({map:earthTex('earth-clouds.webp'),transparent:true,opacity:.30,depthWrite:false}));Globe.group.add(Globe.clouds);
 Globe.group.add(Globe.earth);
 const atmo=new THREE.Mesh(new THREE.SphereGeometry(1.07,64,40),new THREE.ShaderMaterial({transparent:true,side:THREE.BackSide,blending:THREE.AdditiveBlending,depthWrite:false,vertexShader:'varying vec3 vN;void main(){vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 vN;void main(){float i=pow(.72-dot(vN,vec3(0,0,1.)),3.);gl_FragColor=vec4(.35,.65,1.,1.)*i*1.4;}'}));
 const starGeo=new THREE.BufferGeometry(),starPos=[];for(let i=0;i<700;i++){const v=new THREE.Vector3().randomDirection().multiplyScalar(18);starPos.push(v.x,v.y,v.z);}starGeo.setAttribute('position',new THREE.Float32BufferAttribute(starPos,3));Globe.scene.add(new THREE.Points(starGeo,new THREE.PointsMaterial({color:0xffffff,size:.035,transparent:true,opacity:.75})));
 Globe.scene.add(atmo);
 Globe.scene.add(new THREE.AmbientLight(0xbfd4ff,.68));
 const sun=new THREE.DirectionalLight(0xfff2d8,2.5);sun.position.set(-4,1.6,3);Globe.scene.add(sun);
 Object.entries(REGIONS).forEach(([k,R])=>{
  const pin=new THREE.Mesh(new THREE.SphereGeometry(.018,14,10),new THREE.MeshBasicMaterial({color:0xf5b82e}));
  pin.position.copy(latLonVec(R.lat,R.lon,1.018));Globe.group.add(pin);Globe.pins[k]=pin;});
 const R=REGIONS[regionKey];Globe.rotX=R.lat*Math.PI/180;Globe.rotY=(-90-R.lon)*Math.PI/180;
 let drag=null;
 const pos=e=>{const r=wrap.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top,w:r.width,h:r.height};};
 wrap.addEventListener('pointerdown',e=>{if(e.target.closest('#globeBtns'))return;wrap.setPointerCapture(e.pointerId);
  drag={...pos(e),sx:pos(e).x,sy:pos(e).y,moved:0,t:Date.now()};Globe.target=null;});
 wrap.addEventListener('pointermove',e=>{if(!drag)return;const p=pos(e),dx=p.x-drag.x,dy=p.y-drag.y;
  drag.moved+=Math.abs(dx)+Math.abs(dy);Globe.rotY+=dx*.006;Globe.velY=dx*.006;
  Globe.rotX=Math.max(-1.15,Math.min(1.15,Globe.rotX+dy*.005));drag.x=p.x;drag.y=p.y;
  if(drag.moved>8)setSpin(false);});
 wrap.addEventListener('pointerup',e=>{if(!drag)return;const wasTap=drag.moved<9&&Date.now()-drag.t<600;drag=null;
  if(wasTap&&!e.target.closest('#globeBtns'))tapGlobe(e);});
 wrap.addEventListener('wheel',e=>{e.preventDefault();setZoom(Globe.zoom+(e.deltaY>0?.22:-.22));},{passive:false});
 $id('globeSpin').onclick=()=>setSpin(!Globe.spinning);
 $id('globeZoomIn').onclick=()=>setZoom(Globe.zoom-.35);
 $id('globeZoomOut').onclick=()=>setZoom(Globe.zoom+.35);
 Globe.last=performance.now();
 const loop=now=>{requestAnimationFrame(loop);if(!$id('locSheet').classList.contains('open')){Globe.last=now;return;}
  const dt=Math.min(.05,(now-Globe.last)/1000);Globe.last=now;
  const w=wrap.clientWidth,h=wrap.clientHeight;
  if(w&&h&&(canvas.width!==Math.round(w*Globe.renderer.getPixelRatio())||canvas.height!==Math.round(h*Globe.renderer.getPixelRatio()))){
   Globe.renderer.setSize(w,h,false);Globe.camera.aspect=w/h;Globe.camera.updateProjectionMatrix();}
  if(Globe.target){const t=Globe.target,k=1-Math.pow(.0015,dt);
   let dy=t.rotY-Globe.rotY;dy=((dy+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;
   Globe.rotY+=dy*k;Globe.rotX+=(t.rotX-Globe.rotX)*k;Globe.zoom+=(t.zoom-Globe.zoom)*k;
   if(Math.abs(dy)<.002&&Math.abs(t.rotX-Globe.rotX)<.002)Globe.target=null;}
  else if(Globe.spinning)Globe.rotY+=dt*.14;
  else if(Math.abs(Globe.velY)>.0004){Globe.rotY+=Globe.velY;Globe.velY*=.94;}
  Globe.group.rotation.y=Globe.rotY;Globe.group.rotation.x=Globe.rotX;if(Globe.clouds)Globe.clouds.rotation.y+=dt*.006;
  Globe.camera.position.z=Globe.zoom;
  Globe.renderer.render(Globe.scene,Globe.camera);
  placeGlobeLabel(w,h);};
 requestAnimationFrame(loop);
}
function setSpin(on){Globe.spinning=on;Globe.locked=!on;const b=$id('globeSpin');if(b){b.textContent=on?'Pause spin':'Spin Earth';b.setAttribute('aria-pressed',on);}}
function setZoom(z){Globe.zoom=Math.max(2.15,Math.min(4.1,z));if(Globe.target)Globe.target.zoom=Globe.zoom;}
function flyTo(lat,lon,zoom=2.45){Globe.velY=0;Globe.target={rotY:(-90-lon)*Math.PI/180,rotX:Math.max(-1.05,Math.min(1.05,lat*Math.PI/180)),zoom};setSpin(false);}
function placeGlobeLabel(w,h){
 const lab=$id('globeLabel'),pin=Globe.pins[regionKey];if(!lab||!pin||!w)return;
 const v=new THREE.Vector3();pin.getWorldPosition(v);
 if(v.z<.28){lab.style.opacity='0';return;}
 const p=v.clone().project(Globe.camera);
 lab.style.opacity='1';lab.style.left=((p.x*.5+.5)*w)+'px';lab.style.top=((-p.y*.5+.5)*h)+'px';
 lab.textContent='📍 '+REGIONS[regionKey].label;
}
function tapGlobe(e){
 if(!Globe.earth)return;
 const wrap=$id('globeWrap'),r=wrap.getBoundingClientRect();
 let pinBest=null,pinDist=36;
 Object.entries(Globe.pins).forEach(([k,pin])=>{const v=new THREE.Vector3();pin.getWorldPosition(v);if(v.z<.15)return;
  const pr=v.clone().project(Globe.camera),x=(pr.x*.5+.5)*r.width,y=(-pr.y*.5+.5)*r.height;
  const d=Math.hypot(x-(e.clientX-r.left),y-(e.clientY-r.top));if(d<pinDist){pinDist=d;pinBest=k;}});
 if(pinBest){selectRegion(pinBest,true);return;}
 const ndc=new THREE.Vector2(((e.clientX-r.left)/r.width)*2-1,-((e.clientY-r.top)/r.height)*2+1);
 const ray=new THREE.Raycaster();ray.setFromCamera(ndc,Globe.camera);
 const hit=ray.intersectObject(Globe.earth)[0];if(!hit)return;
 const local=Globe.group.worldToLocal(hit.point.clone()).normalize();
 const lat=90-Math.acos(Math.max(-1,Math.min(1,local.y)))*180/Math.PI;
 let lon=Math.atan2(local.z,-local.x)*180/Math.PI-180;lon=((lon+540)%360)-180;
 let best=null,bd=1e18;Object.entries(REGIONS).forEach(([k,R])=>{const d=haversine(lat,lon,R.lat,R.lon);if(d<bd){bd=d;best=k;}});
 selectRegion(best,true);
}
function selectRegion(key,fly=true){
 if(!REGIONS[key])return;regionKey=key;localStorage.setItem('lcp-region',regionKey);
 continentFilter=REGIONS[key].continent;
 document.querySelectorAll('#continentChips [data-continent]').forEach(b=>b.classList.toggle('on',b.dataset.continent===continentFilter));
 applyRegion();
 if(fly)flyTo(REGIONS[key].lat,REGIONS[key].lon);
 guide(REGIONS[key].label+'. Closest sample shops updated. Local shops post their own equivalent surplus.');
}
function renderLoc(){window.__locReady=true;initGlobe();
 const q=($id('locSearch').value||'').toLowerCase();
 const entries=Object.entries(REGIONS).filter(([k,R])=>(q||!continentFilter||R.continent===continentFilter)&&
  (!q||(R.label+' '+R.area+' '+R.continent+' '+R.country+' '+k).toLowerCase().includes(q)));
 $id('locList').innerHTML=entries.length?entries.map(([k,R])=>'<button type="button" class="locRow'+(k===regionKey?' on':'')+'" data-region="'+k+'"><b>'+R.label+'</b><span>'+R.continent+' · sample</span></button>').join('')
  :'<p class="startFine">No sample area matches. Try Tokyo, Paris, Lagos or Sydney. Or tap the Earth.</p>';
 document.querySelectorAll('#locSheet [data-region]').forEach(b=>b.onclick=e=>{e.stopPropagation();selectRegion(b.dataset.region,true);});
 const R=REGIONS[regionKey];
 $id('locSelected').innerHTML='<b>📍 '+R.label+'</b><span>'+R.area+' · '+R.continent+' · sample shops, coarse area only</span>';
 Object.entries(Globe.pins).forEach(([k,pin])=>{const on=k===regionKey;pin.material.color.set(on?0xc9341d:0xf5b82e);pin.scale.setScalar(on?1.9:1);});
 const near=ITEMS.filter(it=>it.available!==false).sort((a,b)=>a.km-b.km).slice(0,3);
 $id('locNear').textContent='Closest sample pickup in '+R.label+': '+near.map(it=>it.name+' at '+it.shop+', '+it.km+' km').join(' · ');
}
document.querySelectorAll('#continentChips [data-continent]').forEach(b=>b.onclick=()=>{
 continentFilter=b.dataset.continent;
 document.querySelectorAll('#continentChips [data-continent]').forEach(x=>x.classList.toggle('on',x===b));
 if(continentFilter&&CONTINENT_CENTERS[continentFilter])flyTo(...CONTINENT_CENTERS[continentFilter],3.0);
 else{Globe.target=null;setSpin(true);}
 renderLoc();});
$id('worldBtn').onclick=()=>{renderLoc();$id('locSheet').classList.add('open');setSpin(true);Globe.target=null;};
$id('locUse').onclick=()=>{$id('locSheet').classList.remove('open');guide(REGIONS[regionKey].label+'. Closest sample shops updated.');};
$id('locSearch').oninput=renderLoc;
window.__lcpGlobe={select:k=>selectRegion(k,true),state:()=>({regionKey,continent:REGIONS[regionKey].continent,spinning:Globe.spinning,target:!!Globe.target,rotX:Globe.rotX,rotY:Globe.rotY,zoom:Globe.zoom,regions:Object.keys(REGIONS).length}),
 projectRegion:k=>{const pin=Globe.pins[k],wrap=$id('globeWrap');if(!pin)return null;const v=new THREE.Vector3();pin.getWorldPosition(v);
  const p=v.clone().project(Globe.camera);return{x:(p.x*.5+.5)*wrap.clientWidth,y:(-p.y*.5+.5)*wrap.clientHeight,z:v.z};}};
const setCourier=delivery=>{$id('pickupFree').classList.toggle('on',!delivery);$id('courierDemo').classList.toggle('on',delivery);$id('courierTrack').hidden=!delivery;
 $id('courierInfo').innerHTML=delivery?'Checked sample example Dec 28 in York Region. Uber Courier <b>CAD 6.53</b>, pickup ETA about <b>4.5 min</b>, route <b>0.87 km</b>. Courier Saver <b>CAD 5.14</b>. Prices change. No booking made.':'Pickup is free. Show your PIN at the shop.';};
$id('pickupFree').onclick=()=>setCourier(false);$id('courierDemo').onclick=()=>setCourier(true);
function uberTarget(dish){
 const isBurger=dish&&(dish.name==='Boardwalk Classic Burger'||dish.name==='Cheeseburger');
 if(isBurger&&regionKey==='markham')return{
  url:'https://www.ubereats.com/ca/store/boardwalk-fries-burgers-and-shakes-markham/y-PjqkJdXZ2sJQnFFYNrRQ?diningMode=PICKUP&mod=quickView&modctx=%7B%22storeUuid%22%3A%22cbe3e3aa-425d-5d9d-ac25-09c515836b45%22%2C%22sectionUuid%22%3A%22650839bf-9428-527b-96a0-e74f343d5afe%22%2C%22subsectionUuid%22%3A%227e12b8f3-6c48-5cfe-ae58-885256865ad6%22%2C%22itemUuid%22%3A%221e7f734e-580e-5c78-b674-69036efadd84%22%2C%22showSeeDetailsCTA%22%3Atrue%7D',
  buttonLabel:'Open Boardwalk Classic Burger on Uber · demo',
  openLabel:'Boardwalk Markham actual Uber Eats <b>Boardwalk Classic Burger</b> item (quick view), $13.12 checked Dec 29, 2026.',
  instruction:'Copy the checklist, then apply kept/removed/restrictions manually in Uber. Public item URL cannot preset modifiers, cart or customization.',
  note:'Sample demo, not a partnership. Real public Uber Eats item page. No preset cart, booking or payment here. Prices/availability can change. Check ingredients before buying.'};
 if(dish&&dish.name==='Fruit Bowl'&&regionKey==='markham')return{
  url:'https://www.ubereats.com/ca/store/starving-artist-markham/WH4CsCv-TOmCWCfgEib5RA?diningMode=PICKUP&mod=quickView&modctx=%7B%22storeUuid%22%3A%22587e02b0-2bfe-4ce9-8258-27e01226f944%22%2C%22sectionUuid%22%3A%22f60aac52-6483-43be-95f4-07403eae0ce7%22%2C%22subsectionUuid%22%3A%22c25d40a2-0105-4526-90c5-c1cf019bc5f2%22%2C%22itemUuid%22%3A%222f3ada4a-4214-4da3-9217-88874d627674%22%2C%22showSeeDetailsCTA%22%3Atrue%7D',
  buttonLabel:'Open Fruit Bowl on Uber · demo',
  openLabel:'Starving Artist Markham actual Uber Eats <b>Fruit Bowl</b> item (quick view), $6.00 checked Dec 30, 2026. Fresh seasonal fruits served in a bowl.',
  instruction:'Copy the checklist, then apply kept/removed/restrictions manually in Uber. Public item URL cannot preset modifiers, cart or customization.',
  note:'Sample demo, not a partnership. Real public Uber Eats item page. No preset cart, booking or payment here. Prices/availability can change. Check ingredients before buying.'};
 const EXACT={
 'Smashed Chickpea Salad Wrap':['https://www.ubereats.com/ca/store/healthy-planet-kitchen-markham-west/V2E_ia0cU3GuMut-twQi9A?diningMode=PICKUP','Healthy Planet Kitchen Markham','9.99','Vegan smashed chickpeas, peppers, green onions, olives, tahini and herbs in a tortilla wrap. Gluten-free version is $10.99.'],
 'Red Split Lentil Dahl Bowl':['https://www.ubereats.com/ca/store/healthy-planet-kitchen-markham-west/V2E_ia0cU3GuMut-twQi9A?diningMode=PICKUP','Healthy Planet Kitchen Markham','12.99','Red lentils in coconut milk and vegetable stock with warming spices over basmati rice, soft boiled egg, chili and lime. Gluten free.'],
 'Mediterranean-Spiced Chicken Bowl':['https://www.ubereats.com/ca/store/aroma-espresso-bar-179-enterprise-blvd/V3r3I06jQ925N4awGu43rg/9348a770-4db0-5c76-86ab-56e629f1e4ec/5b51ed5d-a126-44d8-960e-eca5e9ba458c?diningMode=PICKUP','Aroma Espresso Bar Markham','24.15','540 Cal. Zaatar grilled chicken, roasted pepper and onion, brown rice and quinoa, lentils, tomato, cucumber, pickle, parsley, tzatziki and lemon.'],
 'Spinach, Feta and Cage Free Egg White Wrap':['https://www.ubereats.com/ca/store/starbucks-unionville/CGFX52CMQQSrBFc8mMpdwg?diningMode=PICKUP&mod=quickView&modctx=%7B%22storeUuid%22%3A%22086157e7-608c-4104-ab04-573c98ca5dc2%22%2C%22sectionUuid%22%3A%22857a49d8-ea69-5f04-acb9-2575b69ba524%22%2C%22subsectionUuid%22%3A%220379a62a-1156-4ddb-a09a-7e1dc45d5dfb%22%2C%22itemUuid%22%3A%222d09d0f7-cdd6-5b73-bb26-8dc11bfae9e9%22%2C%22showSeeDetailsCTA%22%3Atrue%7D','Starbucks Unionville','7.15','290 Cal. Egg whites, spinach, feta and sun-dried tomato cream cheese in a whole-wheat wrap.'],
 'Parfait Rise & Shine Dairy':['https://www.ubereats.com/ca/store/healthy-planet-kitchen-markham-west/V2E_ia0cU3GuMut-twQi9A?diningMode=PICKUP','Healthy Planet Kitchen Markham','7.99','Organic yoghurt, in-house granola, strawberries, blueberries and raspberries. Gluten free, contains nuts.'],
 'Garden Salad (Mixed Green Salad)':['https://www.ubereats.com/ca/store/mu-deli-cafe/ZWQIiQLMXcuwEjWGEpx5Aw/24c69dc0-e175-451f-a296-c9d9db60f606/446e3dda-04de-4d51-ad2f-c7eeb00840c0?diningMode=PICKUP','MU Deli Cafe Markham','10.00','Mixed leaves, radicchio, julienne peppers, onion, tomato and cucumber with balsamic dressing.']};
 if(dish&&regionKey==='markham'&&EXACT[dish.name]){const e=EXACT[dish.name];return{url:e[0],buttonLabel:'Open '+dish.name+' on Uber · demo',openLabel:e[1]+' actual Uber Eats <b>'+dish.name+'</b>, $'+e[2]+' checked Dec 30, 2026. '+e[3],instruction:'Copy the checklist, open the store, tap '+dish.name+', then apply kept/removed/restrictions manually in Uber. Public URL cannot preset modifiers, cart or customization.',note:'Sample demo, not a partnership. Real public Uber Eats store/item page. No preset cart, booking or payment here. Prices/availability can change. Check ingredients before buying.'};}
 const q=encodeURIComponent(((dish?dish.name+' ':'')+REGIONS[regionKey].label).trim());
 return{url:'https://www.ubereats.com/search?q='+q,
  buttonLabel:'Find closest on Uber · demo',
  openLabel:'Uber Eats search for '+(dish?dish.name:'food')+' near '+REGIONS[regionKey].label+'. Pick the closest store and matching menu item.',
  instruction:'Copy the checklist, then apply kept/removed/restrictions manually in Uber. Public URL cannot preset modifiers, cart or customization.',
  note:'Demo only. No preset cart, booking or payment. Courier cannot buy food. Check ingredients before buying.'};
}
function copyUberChecklist(){const text=window.__lcpUberChecklist||$id('handoffSummary')?.innerText||'';const btn=$id('copyUberChecklist');
 const done=ok=>{if(btn)btn.textContent=ok?'✓ Checklist copied':'Copy failed, use summary above';guide(ok?'Customization checklist copied. Apply it manually in Uber. Options cannot be preset by the public item URL.':'Copy failed. Use the checklist summary above in Uber.');};
 if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(text).then(()=>done(true)).catch(()=>done(false));return;}
 try{const ta=document.createElement('textarea');ta.value=text;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();const ok=document.execCommand('copy');ta.remove();done(ok);}catch(e){done(false);}}
$id('copyUberChecklist').onclick=copyUberChecklist;
$id('buyUber').onclick=()=>{copyUberChecklist();setCourier(true);const target=uberTarget(lastOrder?lastOrder.dish:cur);window.open(target.url,'_blank','noopener');const steps=[...document.querySelectorAll('#courierTrack span')];steps.forEach((s,i)=>setTimeout(()=>{steps.forEach(x=>x.classList.remove('on'));s.classList.add('on');},i*900));guide('Opening Uber Eats. Demo handoff, check the item and ingredients there. No booking or payment made here.');};
window.__lcpCourier={set:setCourier,readyToConnect:true,booked:false};
renderLoc();
$id('startSheet').classList.add('open');

// coach starts after profile Start
$('listBtn').onclick=()=>{const opening=!$('list').classList.contains('open');$('list').classList.toggle('open');document.body.classList.toggle('list-open',opening);sfx('click');guide(opening?'All dishes. Safe dishes are first. Tap one to open it.':'Back in the hall.');};
$('listBack').onclick=()=>{$('list').classList.remove('open');document.body.classList.remove('list-open');sfx('click');guide(matchMedia('(pointer:coarse)').matches?'Back in the hall. Swipe to walk.':'Back in the hall. Hold W to walk.');};
$('bagBtn').onclick=()=>alert(claimed?claimed+' of '+CLAIM_LIMIT+' boxes claimed today. Show the one-time QR/PIN pass at pickup. Cancel before pickup to release a portion with no strike.':'Nothing claimed yet. Tap Free food tonight, then Claim on a safe match. Limit '+CLAIM_LIMIT+' per person per day.');

// deep link: ?region=tokyo&open=0 opens that dish builder (lcp-open)
try{document.getElementById('bagN').textContent=claimed;}catch(e){}
(()=>{const q=new URLSearchParams(location.search);if(q.has('open'))setTimeout(()=>{document.getElementById('startSheet')?.classList.remove('open');document.getElementById('coach')?.classList.remove('open');const it=ITEMS[+q.get('open')]||ITEMS[0];if(it){openSheet(it);if(q.get('full')==='1')setTimeout(()=>{['burger-lettuce','burger-tomato','burger-sauce'].forEach(id=>document.querySelector('.tile[data-id="'+id+'"]')?.click());if(q.get('finish')==='1')setTimeout(()=>document.getElementById('crown')?.click(),700);},500);}},600);})();
