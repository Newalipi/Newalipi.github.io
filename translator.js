// Newa Lipi Page Translator — Created by Pratyaksha
// English webpage -> Nepali Devanagari (Nepali jha) or Nepali in Newa script
(function(){
if(window.__newaLipiLoadedV8) return; window.__newaLipiLoadedV8=true;
const DEV_TO_NEWA={"अ":"𑐀","आ":"𑐁","इ":"𑐂","ई":"𑐃","उ":"𑐄","ऊ":"𑐅","ऋ":"𑐆","ॠ":"𑐇","ऌ":"𑐈","ॡ":"𑐉","ए":"𑐊","ऐ":"𑐋","ओ":"𑐌","औ":"𑐍","क":"𑐎","ख":"𑐏","ग":"𑐐","घ":"𑐑","ङ":"𑐒","च":"𑐔","छ":"𑐕","ज":"𑐖","झ":"𑐗","ञ":"𑐘","ट":"𑐚","ठ":"𑐛","ड":"𑐜","ढ":"𑐝","ण":"𑐞","त":"𑐟","थ":"𑐠","द":"𑐡","ध":"𑐢","न":"𑐣","प":"𑐥","फ":"𑐦","ब":"𑐧","भ":"𑐨","म":"𑐩","य":"𑐫","र":"𑐬","ल":"𑐮","व":"𑐰","श":"𑐱","ष":"𑐲","स":"𑐳","ह":"𑐴","ा":"𑐵","ि":"𑐶","ी":"𑐷","ु":"𑐸","ू":"𑐹","ृ":"𑐺","ॄ":"𑐻","ॢ":"𑐼","ॣ":"𑐽","े":"𑐾","ै":"𑐿","ो":"𑑀","ौ":"𑑁","्":"𑑂","ँ":"𑑃","ं":"𑑄","ः":"𑑅","़":"𑑆","ऽ":"𑑇","ॐ":"𑑉","।":"𑑋","॥":"𑑌","०":"𑑐","१":"𑑑","२":"𑑒","३":"𑑓","४":"𑑔","५":"𑑕","६":"𑑖","७":"𑑗","८":"𑑘","९":"𑑙"};
const toNewa=t=>[...t].map(c=>DEV_TO_NEWA[c]||c).join('');
const NEWA_TO_DEV={}; Object.entries(DEV_TO_NEWA).forEach(([d,n])=>NEWA_TO_DEV[n]=d);
const toDev=t=>[...t].map(c=>NEWA_TO_DEV[c]||c).join('');
const FIX=[[/कालिम्पोङ|कालिम्पुङ/g,'कालेबुङ'],[/सिलिगुडी|सिलगुडी|सिलिगुरी/g,'सिलगढी'],[/दार्जीलिङ|दार्जिलिंग/g,'दार्जिलिङ'],[/खर्साङ्ग/g,'खर्साङ'],[/गंगटोक|गङटोक/g,'गान्तोक']];
const fix=t=>FIX.reduce((s,[r,v])=>s.replace(r,v),t);
let originals=null, devanagariText='';
let cache=new Map();
try{const saved=JSON.parse(localStorage.getItem('newalipi-cache')||'{}');Object.entries(saved).forEach(([k,v])=>cache.set(k,v));}catch(e){}
function saveCache(){try{const o={};let i=0;for(const [k,v] of cache){if(i++>800)break;o[k]=v;}localStorage.setItem('newalipi-cache',JSON.stringify(o));}catch(e){}}
function collect(){
  const nodes=[], walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(n){
    const p=n.parentElement; if(!p) return NodeFilter.FILTER_REJECT;
    if(/SCRIPT|STYLE|NOSCRIPT|TEXTAREA|INPUT|CODE|PRE/.test(p.tagName)) return NodeFilter.FILTER_REJECT;
    if(p.closest('[data-newalipi-ui]')) return NodeFilter.FILTER_REJECT;
    return /[A-Za-z]{2,}/.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT;
  }});
  while(walker.nextNode()) nodes.push(walker.currentNode);
  return nodes;
}
const COMMON={'Home':'गृहपृष्ठ','Search':'खोज्नुहोस्','Images':'तस्बिरहरू','Videos':'भिडियोहरू','News':'समाचार','Maps':'नक्सा','Sign in':'साइन इन गर्नुहोस्','Settings':'सेटिङ','About':'बारेमा','Contact':'सम्पर्क','Read more':'थप पढ्नुहोस्','Learn more':'थप जान्नुहोस्','Next':'अर्को','Previous':'अघिल्लो','Back':'पछाडि','Menu':'मेनु','Close':'बन्द गर्नुहोस्','Listen':'सुन्नुहोस्','Share':'साझा गर्नुहोस्','Download':'डाउनलोड','Free':'निःशुल्क','Welcome':'स्वागत छ','Thank you':'धन्यवाद'};
async function translateOne(text){
  if(COMMON[text]) return COMMON[text];
  if(cache.has(text)) return cache.get(text);
  let out='';
  try{
    const url='https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ne&dt=t&q='+encodeURIComponent(text);
    const r=await fetch(url); const j=await r.json();
    out=fix((j[0]||[]).map(x=>x[0]).join(''));
  }catch(e){}
  if(!out){
    const r2=await fetch('https://api.mymemory.translated.net/get?q='+encodeURIComponent(text.slice(0,480))+'&langpair=en|ne');
    const j2=await r2.json(); out=fix(j2.responseData.translatedText||text);
  }
  cache.set(text,out); saveCache(); return out;
}
function banner(msg){
  let b=document.querySelector('[data-newalipi-ui]');
  if(!b){b=document.createElement('div');b.dataset.newalipiUi='1';
    b.style.cssText='position:fixed;bottom:16px;right:16px;z-index:2147483647;background:#191c2e;color:#f7ecd2;padding:10px 14px;border-radius:12px;border-bottom:3px solid #c9971c;font:14px -apple-system,sans-serif;box-shadow:0 4px 18px rgba(0,0,0,.35)';
    document.body.appendChild(b);}
  b.textContent=msg; clearTimeout(b._t); b._t=setTimeout(()=>b.remove(),3500);
}
function fonts(mode){
  if(document.getElementById('newalipi-fonts')) return;
  let dev='',newa='';
  try{dev=chrome.runtime.getURL('fonts/NepaliJhaAlways-Regular.ttf');newa=chrome.runtime.getURL('fonts/NotoSansNewa-Regular.ttf');}catch(e){}
  const s=document.createElement('style');s.id='newalipi-fonts';
  s.textContent=(dev?`@font-face{font-family:'NepaliJhaAlways';src:url('${dev}')}`:'')+(newa?`@font-face{font-family:'NotoSansNewa';src:url('${newa}')}`:'')+
  `body.newalipi-dev,body.newalipi-dev *{font-family:'NepaliJhaAlways',sans-serif!important}body.newalipi-newa,body.newalipi-newa *{font-family:'NotoSansNewa','NepaliJhaAlways',sans-serif!important}`;
  document.head.appendChild(s);
}

// Listen button: Nepali voice (not English)
function nepaliVoice(){
  const vs=speechSynthesis.getVoices();
  return vs.find(v=>/^ne([-_]|$)/i.test(v.lang)) || vs.find(v=>/nepali/i.test(v.name)) || null;
}
function speakNepali(text){
  speechSynthesis.cancel();
  const clean=text.replace(/\s+/g,' ').trim().slice(0,1200);
  if(!clean) return;
  // split into sentences for better voice
  const parts=clean.match(/[^।.!?]+[।.!?]?/g)||[clean];
  parts.forEach(part=>{
    const u=new SpeechSynthesisUtterance(part.trim());
    u.lang='ne-NP'; u.rate=0.92;
    const v=nepaliVoice(); if(v) u.voice=v;
    speechSynthesis.speak(u);
  });
  banner(nepaliVoice()?'🔊 Nepali voice':'🔊 Reading in Nepali (Mac has no Nepali voice installed, using closest voice)');
}
function listenButton(mode){
  let b=document.getElementById('newalipi-listen');
  if(b) b.remove();
  b=document.createElement('button'); b.id='newalipi-listen'; b.dataset.newalipiUi='1';
  b.textContent='🔊 Listen नेपाली';
  b.style.cssText='position:fixed;bottom:64px;right:16px;z-index:2147483647;background:#7f1d2d;color:#fff;padding:11px 16px;border-radius:999px;border:2px solid #c9971c;font:600 15px -apple-system,sans-serif;box-shadow:0 4px 18px rgba(0,0,0,.35);cursor:pointer';
  b.onclick=()=>{
    const sel=String(window.getSelection()||'').trim();
    if(sel){ speakNepali(toDev(sel)); return; }
    // read visible translated headings + paragraphs first
    if(devanagariText.trim()){ speakNepali(devanagariText); return; }
    const els=[...document.querySelectorAll('h1,h2,h3,p,li')].filter(e=>e.offsetParent!==null);
    speakNepali(els.map(e=>e.innerText).join(' । '));
  };
  document.body.appendChild(b);
  const stop=document.createElement('button'); stop.dataset.newalipiUi='1'; stop.textContent='⏹';
  stop.style.cssText='position:fixed;bottom:64px;right:170px;z-index:2147483647;background:#191c2e;color:#fff;padding:11px 13px;border-radius:999px;border:2px solid #c9971c;font-size:15px;cursor:pointer';
  stop.onclick=()=>speechSynthesis.cancel();
  document.body.appendChild(stop);
}
if(speechSynthesis.onvoiceschanged!==undefined) speechSynthesis.onvoiceschanged=()=>{};

window.__newaLipiTranslate=async function(mode){
  if(mode==='en'){
    if(window.__newaObserver) window.__newaObserver.disconnect();
    if(originals) originals.forEach(([n,t])=>n.nodeValue=t);
    document.body.classList.remove('newalipi-dev','newalipi-newa');
    banner('English restored · Newa Lipi'); return;
  }
  fonts(mode);
  const nodes=collect();
  if(!originals) originals=nodes.map(n=>[n,n.nodeValue]);
  banner('Translating page to Nepali…');
  let done=0;
  // FAST: batch many text pieces into big chunks, translate chunk together (better context = better result)
  const items=nodes.map(n=>{const src=(originals.find(([o])=>o===n)||[null,n.nodeValue])[1];
    let top=99999; try{top=n.parentElement.getBoundingClientRect().top;}catch(e){}
    return {n,src,trimmed:src.trim(),top};}).filter(x=>x.trimmed)
    .sort((a,b)=>(Math.abs(a.top)-Math.abs(b.top))); // visible screen first
  const chunks=[]; let cur=[], curLen=0;
  for(const it of items){
    if(curLen+it.trimmed.length>2400 && cur.length){chunks.push(cur);cur=[];curLen=0;}
    cur.push(it); curLen+=it.trimmed.length+8;
  }
  if(cur.length) chunks.push(cur);
  const SEP='\n@@@\n';
  async function doChunk(chunk){
    const joined=chunk.map(x=>x.trimmed).join(SEP);
    let parts=null;
    try{
      const out=await translateOne(joined.slice(0,4500));
      parts=out.split(/\s*@@@\s*/);
      if(parts.length!==chunk.length) parts=null;
    }catch(e){parts=null;}
    for(let i=0;i<chunk.length;i++){
      const it=chunk[i];
      let out=parts?parts[i]:null;
      if(!out){ try{out=await translateOne(it.trimmed.slice(0,4500));}catch(e){out=it.trimmed;} }
      devanagariText+=out+' । ';
      if(mode==='newa') out=toNewa(out);
      it.n.nodeValue=it.src.replace(it.trimmed,out);
      if(++done%25===0) banner('Translating fast… '+done+'/'+items.length);
    }
  }
  const cq=chunks.slice();
  await Promise.all(Array.from({length:4},async()=>{while(cq.length) await doChunk(cq.shift());}));
  // second pass: catch text Google loads late (search results)
  await new Promise(r=>setTimeout(r,1200));
  const late=collect().filter(n=>!originals.some(([o])=>o===n));
  if(late.length){
    late.forEach(n=>originals.push([n,n.nodeValue]));
    for(const n of late){
      const src=n.nodeValue, trimmed=src.trim(); if(!trimmed) continue;
      try{ let out=await translateOne(trimmed.slice(0,4500)); if(mode==='newa') out=toNewa(out); n.nodeValue=src.replace(trimmed,out);}catch(e){}
    }
  }
  document.body.classList.toggle('newalipi-dev',mode==='dev');
  document.body.classList.toggle('newalipi-newa',mode==='newa');
  document.documentElement.lang=mode==='newa'?'ne-Newa':'ne';
  // REALTIME: watch page, auto-translate new text (Google Translate jasto)
  if(window.__newaObserver) window.__newaObserver.disconnect();
  let rtTimer=null;
  window.__newaObserver=new MutationObserver(()=>{
    clearTimeout(rtTimer);
    rtTimer=setTimeout(async()=>{
      const fresh=collect().filter(n=>!originals.some(([o])=>o===n));
      if(!fresh.length) return;
      fresh.forEach(n=>originals.push([n,n.nodeValue]));
      for(const n of fresh){
        const src=n.nodeValue, trimmed=src.trim(); if(!trimmed) continue;
        try{let out=await translateOne(trimmed.slice(0,4500)); if(mode==='newa') out=toNewa(out); n.nodeValue=src.replace(trimmed,out);}catch(e){}
      }
    },600);
  });
  window.__newaObserver.observe(document.body,{childList:true,subtree:true,characterData:false});
  banner(mode==='newa'?'𑐥𑐵𑐮𑐷 Nepali in Newa script · Created by Pratyaksha':'नेपाली Devanagari · Created by Pratyaksha');
};
})();
// auto-run when loaded by bookmarklet
(function(){var m=prompt('Newa Lipi Realtime Translate\n1 = Nepali Devanagari\n2 = Nepali Newa script\n0 = English','2');window.__newaLipiTranslate(m==='2'?'newa':m==='0'?'en':'dev');})();
