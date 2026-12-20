'use strict';
(() => {
const $=id=>document.getElementById(id);
const fields=['athlete','week','sports','testing','outcomes','lifts','core','grit','stretch','dailycore','mainlift','accessory','speed','cooldown','monday','wednesday','friday','otherdays','unassigned'];
const photos={}; const photoSlots=[['cover','Athlete / running cover'],['lifts','Main lift examples'],['core','Core movement examples']];
const strings=()=>Object.fromEntries(fields.map(k=>[k,$(k).value.trim()]));
const example={athlete:'Example athlete',week:'Week 1',sports:'Overall athletic performance • Softball • Volleyball • Basketball • Body flow',testing:'5-10-5 shuttle — time\n20-yard dash — time\nMed ball rotational toss — velocity\nBroad jump — distance',outcomes:'Faster times and improved change of direction\nProgress on main lifts\nBetter body flow and movement efficiency\nGreater stability, balance and control\nMore confident movement',lifts:'Split squat jumps — land softly and stabilize; bodyweight first\nB-stance RDL — hinge with a neutral spine\nLat pulldown — progress clean reps; anchored resistance-band pulldown at home',core:'Hollow body hold — brace and keep low back supported\nSingle-arm plank hold — keep hips level; each side',grit:'Performance testing and progress on main lifts. Understand supportive movements for injury prevention.',stretch:'Dynamic warm-up — movement preparation',dailycore:'Hollow body hold or single-arm plank hold',mainlift:'Coach-assigned main lift — progress with clean technique',accessory:'Single-leg glute bridge; band pulldown alternative',speed:'Lateral bounds with stick, pogo hops or broad jumps; quality landings',cooldown:'Easy cooldown and mobility',monday:'Lower-body strength & power — split squat jumps, single-leg glute bridges and pogo hops',wednesday:'Upper-body strength & core — lat pulldown or anchored band pulldown, lateral bounds',friday:'Posterior chain & speed — B-stance RDL, glute bridge, acceleration or broad jumps',otherdays:'Rest or light mobility between training days',unassigned:''};
function setFields(p){fields.forEach(k=>{$(k).value=typeof p[k]==='string'?p[k].slice(0,k==='athlete'||k==='week'?100:5000):''});requestRender();}
const aliases={
athlete:['athlete name','athlete','name'],week:['week or dates','week of','week','dates'],sports:['sports focus','sport focus','performance focus','sports','sport'],
testing:['performance testing','testing','tests'],outcomes:['movement outcomes','outcomes','movement goals'],lifts:['main lifts and key movements','main lifts','key movements','lifts'],core:['core movements','core exercises','core'],grit:['grit session focus','in session grit focus','in-session grit focus','grit sessions','grit session','kbuilt session','in-session focus','in session focus'],
stretch:['dynamic stretching','dynamic stretch','dynamic warm up','dynamic warm-up','warm-up','warm up','stretch','stretching'],dailycore:['daily core','core stability','core block'],mainlift:['main lift','strength block'],accessory:['supportive movements','support movements','accessory','support','injury prevention'],
speed:['speed agility and change of direction','speed agility change of direction','speed and agility','speed and plyometrics','speed and plyos','speed agility','change of direction','plyometrics','plyos','speed'],cooldown:['cool down','cooldown','recovery stretch','cooldown mobility'],
monday:['monday'],wednesday:['wednesday'],friday:['friday'],otherdays:['other days','home alternatives','at home','home work','home training','tuesday','thursday','saturday','sunday']};
const escaped=s=>s.replace(/[.*+?^$(){}|[\]\\]/g,'\\$&');
const lookup=Object.fromEntries(Object.entries(aliases).flatMap(([k,v])=>v.map(a=>[a,k])));
const head=Object.keys(lookup).sort((a,b)=>b.length-a.length).map(escaped).join('|');
// Explicit headings or spoken headings separated by punctuation, plus "section is/are" phrasing.
const headingRE=new RegExp(String.raw`(?:^|[\n;.!?]+\s*|,\s*)(?:and\s+)?(${head})(?:\s*[:–—-]\s*|\s+(?:is|are|will be|will include|consists of|include|focus on)\s+|\s+)`,'gim');
function parseNotes(raw){
 const hits=[...raw.matchAll(headingRE)], result={}, leftovers=[];
 if(!hits.length)return {result,leftovers:raw.trim()};
 if(raw.slice(0,hits[0].index).trim())leftovers.push(raw.slice(0,hits[0].index).trim());
 hits.forEach((m,i)=>{
   let k=lookup[m[1].toLowerCase()],value=raw.slice(m.index+m[0].length,hits[i+1]?.index??raw.length).trim().replace(/[.;]\s*$/,'');
   if(!value)return;
   if(k==='otherdays'&&!['other days','home alternatives','at home','home work','home training'].includes(m[1].toLowerCase()))value=m[1][0].toUpperCase()+m[1].slice(1)+': '+value;
   result[k]=result[k]?result[k]+'\n'+value:value;
 });
 return {result,leftovers:leftovers.join('\n')};
}
$('parse').onclick=()=>{const raw=$('dictation').value.trim();if(!raw){$('dictStatus').textContent='Dictate or paste your instructions first.';return;}const {result,leftovers}=parseNotes(raw);for(const [k,v] of Object.entries(result))$(k).value=v; $('unassigned').value=leftovers;$('dictStatus').textContent=Object.keys(result).length?Object.keys(result).length+' sections organized. Check every field; the original dictation is retained above.':'No headings recognized. Your text is in Unsorted dictation; copy it into the relevant fields.';requestRender();};
let rec,recording=false;
$('mic').onclick=()=>{const Speech=window.SpeechRecognition||window.webkitSpeechRecognition;if(!Speech){$('dictStatus').textContent='Use the microphone on your device keyboard to dictate into the text box.';$('dictation').focus();return;}
if(recording){rec.stop();return;}try{rec=new Speech();rec.lang='en-US';rec.continuous=true;rec.interimResults=true;const prefix=$('dictation').value.trim();let final='';rec.onresult=e=>{let live='';for(let i=e.resultIndex;i<e.results.length;i++){const t=e.results[i][0].transcript;if(e.results[i].isFinal)final+=' '+t;else live+=' '+t;}$('dictation').value=[prefix,final.trim(),live.trim()].filter(Boolean).join(' ');};rec.onstart=()=>{recording=true;$('mic').textContent='■ Stop dictation';$('dictStatus').textContent='Listening…';};rec.onend=()=>{recording=false;$('mic').textContent='🎙 Start dictation';if($('dictStatus').textContent==='Listening…')$('dictStatus').textContent='Done. Organize the notes, then review.';};rec.onerror=()=>{$('dictStatus').textContent='Microphone unavailable. Use keyboard dictation or type instead.';};rec.start();}catch{$('dictStatus').textContent='Use your keyboard microphone or type into the notes.';}};
photoSlots.forEach(([key,name])=>{const row=document.createElement('div');row.className='photo-row';const box=document.createElement('div');const label=document.createElement('label');label.htmlFor='photo-'+key;label.textContent=name;const file=document.createElement('input');file.id=label.htmlFor;file.type='file';file.accept='image/*';const remove=document.createElement('button');remove.type='button';remove.textContent='Remove';remove.onclick=()=>{delete photos[key];file.value='';requestRender();};file.onchange=()=>{const selected=file.files[0];if(!selected)return;if(selected.size>25*1024*1024){$('exportStatus').textContent='Photo is too large. Choose one under 25 MB.';file.value='';return;}const url=URL.createObjectURL(selected);const img=new Image();img.onload=()=>{URL.revokeObjectURL(url);const max=1800;const scale=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));const copy=document.createElement('canvas');copy.width=Math.max(1,Math.round(img.naturalWidth*scale));copy.height=Math.max(1,Math.round(img.naturalHeight*scale));copy.getContext('2d').drawImage(img,0,0,copy.width,copy.height);photos[key]=copy;requestRender();};img.onerror=()=>{URL.revokeObjectURL(url);$('exportStatus').textContent='That photo could not be opened. Try JPG or PNG.';};img.src=url;};box.append(label,file);row.append(box,remove);$('photos').append(row);});
const canvas=$('poster');const ctx=canvas.getContext('2d');const W=1800,M=32,G=18;const orange='#ff7b16',cream='#f3f5f6',muted='#c3ced7',dark='#0a1119';const font=(size,weight=600,condensed=false)=>weight+' '+size+'px '+(condensed?'"Barlow Condensed",Impact,"Arial Narrow",sans-serif':'Inter,Arial,sans-serif');
function wrap(s,width,f){ctx.font=f;let out=[];for(let line of String(s||'').replace(/\r/g,'').split('\n')){if(!line.trim()){if(out.length)out.push('');continue;}let words=line.trim().split(/\s+/),cur='';for(let word of words){if(ctx.measureText(word).width>width){if(cur){out.push(cur);cur='';}let part='';for(const ch of word){if(part&&ctx.measureText(part+ch).width>width){out.push(part);part=ch;}else part+=ch;}cur=part;continue;}let next=cur?cur+' '+word:word;if(cur&&ctx.measureText(next).width>width){out.push(cur);cur=word;}else cur=next;}out.push(cur);}return out;}
function text(t,x,y,f,color=cream){ctx.font=f;ctx.fillStyle=color;ctx.textBaseline='top';ctx.fillText(t,x,y);}
function textLines(lines,x,y,f,color,lineH){lines.forEach((l,i)=>text(l,x,y+i*lineH,f,color));return y+lines.length*lineH;}
function pathRound(x,y,w,h,r=14){ctx.beginPath();ctx.roundRect(x,y,w,h,r);}
function box(x,y,w,h){pathRound(x,y,w,h);ctx.fillStyle='#101923';ctx.fill();ctx.strokeStyle='#788591';ctx.lineWidth=2;ctx.stroke();}
function stripes(x,y,w,h){ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();for(let i=-h;i<w+h;i+=68){ctx.fillStyle=i%136===0?'#f97814':'#c74c08';ctx.beginPath();ctx.moveTo(x+i,y);ctx.lineTo(x+i+22,y);ctx.lineTo(x+i-h*.57+22,y+h);ctx.lineTo(x+i-h*.57,y+h);ctx.closePath();ctx.fill();}ctx.restore();}
function titleBand(x,y,w,t){ctx.save();pathRound(x,y,w,65,12);ctx.clip();let grad=ctx.createLinearGradient(x,y,x+w,y);grad.addColorStop(0,'#ff9b26');grad.addColorStop(.7,orange);grad.addColorStop(1,'#dc4e0c');ctx.fillStyle=grad;ctx.fillRect(x,y,w,65);ctx.globalAlpha=.25;stripes(x+w-165,y,165,65);ctx.restore();let sz=43;ctx.font=font(sz,900,true);while(ctx.measureText(t).width>w-32&&sz>25){ctx.font=font(--sz,900,true);}text(t,x+17,y+7,font(sz,900,true),'#080e15');}
function drawImageFit(img,x,y,w,h,cover=false){ctx.save();pathRound(x,y,w,h,12);ctx.clip();ctx.fillStyle='#111821';ctx.fillRect(x,y,w,h);const s=cover?Math.max(w/img.width,h/img.height):Math.min(w/img.width,h/img.height),iw=img.width*s,ih=img.height*s;ctx.drawImage(img,x+(w-iw)/2,y+(h-ih)/2,iw,ih);ctx.restore();}
const listFont=font(32,600), lineH=43;
function listRows(value,w){return (value?value.split(/\n+/):['Add details in the editor']).map(s=>wrap(s,w-63,listFont)).filter(v=>v.length);}
function sectionSpec(title,value,w,img){let rows=listRows(value,w);const imgH=img?Math.min(255,(w-24)*img.height/img.width):0;return {title,rows,w,img,imgH,h:65+18+(img?imgH+15:0)+rows.reduce((a,r)=>a+r.length*lineH+17,0)+8};}
function sectionDraw(spec,x,y,h=spec.h){let {title,rows,w,img,imgH}=spec;box(x,y,w,h);titleBand(x,y,w,title);let at=y+80;if(img){drawImageFit(img,x+12,at,w-24,imgH);at+=imgH+15;}rows.forEach((r,i)=>{text('✓',x+18,at,font(31,800),orange);at=textLines(r,x+59,at,listFont,cream,lineH);if(i<rows.length-1){ctx.strokeStyle='#374452';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x+20,at+7);ctx.lineTo(x+w-20,at+7);ctx.stroke();}at+=17;});}
function scheduleSpec(title,rows,w){const labelW=340;const entries=rows.map(([k,v])=>({k,lines:wrap(v||'—',w-labelW-36,font(27,600)),labels:wrap(k,labelW-35,font(34,800,true))}));return {title,w,entries,labelW,h:65+10+entries.reduce((n,e)=>n+Math.max(e.labels.length*36,e.lines.length*36)+30,0)+12};}
function scheduleDraw(s,x,y,h=s.h){box(x,y,s.w,h);titleBand(x,y,s.w,s.title);let yy=y+75;s.entries.forEach(({k,lines,labels})=>{let rh=Math.max(labels.length*36,lines.length*36)+30;ctx.fillStyle='#242e39';ctx.fillRect(x+13,yy+3,s.labelW-14,rh-6);textLines(labels,x+25,yy+12,font(34,800,true),orange,36);textLines(lines,x+s.labelW+8,yy+12,font(27,600),cream,36);ctx.strokeStyle='#384451';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x+12,yy+rh);ctx.lineTo(x+s.w-12,yy+rh);ctx.stroke();yy+=rh;});}
function render(){
 const d=strings();let body=W-2*M,half=Math.floor((body-G)/2),third=Math.floor((body-2*G)/3);
 const fullName=(d.athlete||'ATHLETE NAME').toUpperCase(),week=(d.week||'WEEKLY PLAN').toUpperCase();
 const nameL=wrap(fullName,body-40,font(68,900,true));const focusL=wrap(d.sports||'ATHLETIC PERFORMANCE',body-48,font(32,700));
 let headH=120+nameL.length*75+focusL.length*40+75;
 const topW=photos.cover?third:half;
 const testing=sectionSpec('PERFORMANCE TESTING',d.testing,topW),outcomes=sectionSpec('MOVEMENT OUTCOMES',d.outcomes,photos.cover?body-third*2-2*G:body-half-G);
 const topH=Math.max(testing.h,outcomes.h,photos.cover?420:0);
 const lifts=sectionSpec('MAIN LIFTS & KEY MOVEMENTS',d.lifts,half,photos.lifts),core=sectionSpec('CORE MOVEMENTS',d.core,body-half-G,photos.core);
 const middleH=Math.max(lifts.h,core.h);
 const grit=sectionSpec('IN-SESSION GRIT / KBUILT FOCUS',d.grit,body);
 const day=scheduleSpec('WHAT A TRAINING DAY LOOKS LIKE',[['DYNAMIC WARM-UP',d.stretch],['CORE / STABILITY',d.dailycore],['MAIN LIFT',d.mainlift],['SUPPORT / ACCESSORY',d.accessory],['SPEED / AGILITY / COD',d.speed],['COOLDOWN / MOBILITY',d.cooldown]],half);
 const days=scheduleSpec('WEEKLY SCHEDULE',[['MONDAY',d.monday],['WEDNESDAY',d.wednesday],['FRIDAY',d.friday],...(d.otherdays?[['OTHER / HOME',d.otherdays]]:[])],body-half-G);
 const bottomH=Math.max(day.h,days.h);let H=headH+topH+middleH+grit.h+bottomH+G*4+M+18;
 const scale=Math.min(1,4096/H,Math.sqrt(14600000/(W*H)));canvas.width=Math.round(W*scale);canvas.height=Math.round(H*scale);ctx.setTransform(scale,0,0,scale,0,0);
 let bg=ctx.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#172432');bg.addColorStop(.42,'#0a1119');bg.addColorStop(1,'#13202c');ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
 ctx.save();ctx.globalAlpha=.085;ctx.strokeStyle='#a8b5c3';ctx.lineWidth=1;for(let x=0;x<W;x+=45){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}for(let y=0;y<H;y+=45){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}ctx.restore();
 stripes(0,0,84,120);stripes(W-110,0,110,120);text('GRIT',M+75,8,font(108,900,true),cream);text('TRAINING PROGRAM BLUEPRINT',M+350,28,font(66,900,true),cream);ctx.fillStyle=orange;ctx.fillRect(M+350,104,W-M*2-430,5);
 let y=125;ctx.fillStyle=orange;ctx.fillRect(M,y,body,nameL.length*75+12);textLines(nameL,M+18,y+4,font(68,900,true),'#071018',75);y+=nameL.length*75+23;text(week,M+18,y,font(33,800,true),orange);y+=43;textLines(focusL,M+18,y,font(32,700),cream,40);y=headH;
 let x=M;
 if(photos.cover){box(x,y,third,topH);drawImageFit(photos.cover,x+3,y+3,third-6,topH-6,false);x+=third+G;}
 sectionDraw(testing,x,y,topH);sectionDraw(outcomes,x+topW+G,y,topH);y+=topH+G;
 sectionDraw(lifts,M,y,middleH);sectionDraw(core,M+half+G,y,middleH);y+=middleH+G;
 sectionDraw(grit,M,y);y+=grit.h+G;scheduleDraw(day,M,y,bottomH);scheduleDraw(days,M+half+G,y,bottomH);y+=bottomH+G;
 ctx.fillStyle=orange;ctx.fillRect(M,y+4,body,3);stripes(W-115,y+10,115,34);
}
let raf=0;function requestRender(){cancelAnimationFrame(raf);raf=requestAnimationFrame(render);}
fields.forEach(k=>$(k).addEventListener('input',requestRender));
$('generate').onclick=()=>{render();$('exportStatus').textContent='Preview updated. Review before sharing.';};
$('jumpPreview').onclick=()=>$('preview').scrollIntoView({behavior:'smooth'});
$('sample').onclick=()=>{if(fields.some(k=>$(k).value)&&!confirm('Replace entered text with the example?'))return;setFields(example);$('dictation').value='';};
$('clear').onclick=()=>{if(!confirm('Clear the current blueprint and photos?'))return;setFields({});$('dictation').value='';photoSlots.forEach(([key])=>{delete photos[key];$('photo-'+key).value='';});$('exportStatus').textContent='New blueprint started.';requestRender();};
function download(blob,name){let url=URL.createObjectURL(blob);let a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);}
function filename(){return ['GRIT-blueprint',strings().athlete,strings().week].filter(Boolean).join('-').replace(/[^a-zA-Z0-9_-]+/g,'-').replace(/-+/g,'-').slice(0,130);}
$('saveDraft').onclick=()=>{download(new Blob([JSON.stringify({format:'grit-blueprint-v1',fields:strings(),dictation:$('dictation').value},null,2)],{type:'application/json'}),filename()+'.json');};
$('loadDraft').onchange=async e=>{try{const file=e.target.files[0];if(!file)return;if(file.size>500000)throw Error();const data=JSON.parse(await file.text());if(data.format!=='grit-blueprint-v1'||typeof data.fields!=='object'||!data.fields)throw Error();if(fields.some(k=>$(k).value)&&!confirm('Replace the current text with this draft?'))return;photoSlots.forEach(([k])=>{delete photos[k];$('photo-'+k).value='';});setFields(data.fields);$('dictation').value=typeof data.dictation==='string'?data.dictation.slice(0,30000):'';$('exportStatus').textContent='Draft loaded. Re-add any optional photos.';}catch{$('exportStatus').textContent='Invalid GRIT blueprint draft.';}finally{e.target.value='';}};
function ready(){if(!$('athlete').value.trim()||!$('week').value.trim()){$('exportStatus').textContent='Enter the athlete name and week/dates before exporting.';return false;}if($('unassigned').value.trim()&&!confirm('There is unsorted dictation that is not on the printable. Export anyway?'))return false;const missing=['testing','outcomes','lifts','core','grit','stretch','dailycore','mainlift','accessory','speed','cooldown','monday','wednesday','friday'].filter(k=>!$(k).value.trim());if(missing.length&&!confirm(missing.length+' fields are blank. Export this partial plan?'))return false;render();return true;}
function blobOfCanvas(){return new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('Image unavailable')),'image/png'));}
$('png').onclick=async()=>{if(!ready())return;try{download(await blobOfCanvas(),filename()+'.png');$('exportStatus').textContent='PNG prepared for download.';}catch{$('exportStatus').textContent='Could not export this image. Try removing large photos.';}};
$('share').onclick=async()=>{if(!ready())return;try{const blob=await blobOfCanvas();const file=new File([blob],filename()+'.png',{type:'image/png'});if(navigator.share&&navigator.canShare?.({files:[file]})){await navigator.share({files:[file],title:'GRIT Training Blueprint'});$('exportStatus').textContent='Share sheet completed.';}else{download(blob,file.name);$('exportStatus').textContent='Image downloaded. Attach it to a message or email.';}}catch(e){$('exportStatus').textContent=e.name==='AbortError'?'Sharing canceled.':'Sharing unavailable. Use Download PNG instead.';}};
$('print').onclick=()=>{if(ready())window.print();};
document.fonts?.ready.then(requestRender);render();
})();
