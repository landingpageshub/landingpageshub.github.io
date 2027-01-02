/* Client PDF. English is real text. Kannada and Hindi are drawn as pages, so that the letters join correctly on every phone. */
window.Pdf=(()=>{
async function make(c,l,share){
  const u=Lang.U[l],p=Lang.plan(c.plan.p,l);if(p.bad)throw Object.assign(Error('words'),{code:'words'});
  const W=595,H=842,M=46,G='#0f5132',MID='#23793f',INK='#12301f',K=2.4,img=l!=='en';
  const d=new jspdf.jsPDF({unit:'pt',format:'a4'}),she=l==='hi'&&c.intake.sex==='Female',clean=s=>{s=Lang.fem(String(s??''),she);return img?s:s.replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d]/g,'"').replace(/[\u2013\u2014]/g,'-').replace(/\u20b9/g,'Rs ').replace(/[^\x20-\x7e\xa0-\xff]/g,'')};
  const fam=l==='kn'?'"Anek Kannada","Anek Latin",sans-serif':'"Anek Devanagari","Anek Latin",sans-serif',pages=[];let cv,x,y=0;
  if(img&&document.fonts)await Promise.race([Promise.all([400,600].flatMap(w=>[document.fonts.load(`${w} 16px ${fam}`,u.title+u.u0+u.end+'1'),document.fonts.load(`${w} 16px "Anek Latin"`,'Abc 123')])).catch(()=>0),new Promise(r=>setTimeout(r,8000))]);
  const page=()=>{if(!img){if(pages.length)d.addPage();pages.push(1);return}cv=document.createElement('canvas');cv.width=Math.round(W*K);cv.height=Math.round(H*K);x=cv.getContext('2d');x.scale(K,K);x.fillStyle='#fff';x.fillRect(0,0,W,H);pages.push(cv)};
  const font=(z,b)=>{if(img)x.font=`${b?600:400} ${z}px ${fam}`;else{d.setFont('helvetica',b?'bold':'normal');d.setFontSize(z)}};
  const wide=s=>img?x.measureText(s).width:d.getTextWidth(s),put=(s,X,Y,col)=>{if(img){x.fillStyle=col;x.fillText(s,X,Y)}else{d.setTextColor(col);d.text(s,X,Y)}};
  const box=(X,Y,w,h,r,col)=>{if(img){x.fillStyle=col;x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.fill()}else{d.setFillColor(col);r?d.roundedRect(X,Y,w,h,r,r,'F'):d.rect(X,Y,w,h,'F')}};
  const dot=(X,Y)=>{if(img){x.fillStyle=MID;x.beginPath();x.arc(X,Y,2.4,0,7);x.fill()}else{d.setFillColor(MID);d.circle(X,Y,2.4,'F')}};
  const room=h=>{if(y+h>H-56){page();y=54}},LH=img?1.55:1.4;
  const wrap=(s,w)=>{const o=[];let a='';for(const q of clean(s).split(/\s+/)){const n=a?a+' '+q:q;if(a&&wide(n)>w){o.push(a);a=q}else a=n}if(a)o.push(a);return o};
  const text=(s,{X=M,w=W-2*M,z=12,b=0,col=INK,g=6}={})=>{font(z,b);const L=wrap(s,w);for(const t of L){room(z*LH);font(z,b);put(t,X,y+z,col);y+=z*LH}y+=g};
  const head=(s,need=70)=>{room(need);y+=12;box(M,y,W-2*M,27,6,G);font(14,1);put(clean(s),M+12,y+18.5,'#ffffff');y+=38};
  const list=(a,num)=>{a.forEach((s,i)=>{room(18);if(num){font(12,1);put(i+1+'.',M+1,y+12,MID)}else dot(M+5,y+8);text(s,{X:M+18,w:W-2*M-18,g:3})});y+=4};
  page();box(0,0,W,112,0,G);font(25,1);put(u.title,M,52,'#ffffff');font(13,0);
  put([clean(c.name).trim(),new Date().toLocaleDateString({en:'en-IN',kn:'kn-IN-u-nu-latn',hi:'hi-IN-u-nu-latn'}[l],{day:'numeric',month:'long',year:'numeric'}),u.by].filter(Boolean).join('   |   '),M,78,'#ffffff');y=126;
  text(p.hello,{z:13});head(u.body);text(p.what);
  head(u.eat);if(p.morning){text(u.morning,{b:1,g:0,z:13,col:MID});text(p.morning,{g:8})}
  p.meals.forEach(m=>{room(66);text(u.slot[m.slot]+(m.time?'  -  '+m.time:''),{b:1,z:13,g:0,col:MID});text(m.eat,{g:2});if(m.options.length)text(u.or+m.options.join(' / '),{z:11,g:2});if(m.why)text(u.why+m.why,{z:11,g:9})});
  for(const [h,k] of[['more','eat_more'],['stop','stop'],['how','how'],['move','move'],['sleep','sleep'],['calm','calm']]){head(u[h]);list(p[k])}
  head(u.weeks);p.weeks.forEach(w=>{room(50);text(w.title,{b:1,z:13,g:1,col:MID});list(w.do)});
  head(u.doc);list(p.doctor);
  if(share){head(u.use,230);text(u.u0);list(u.u,1);text(u.u9)}
  y+=6;text(u.end,{b:1,z:11});
  const n=pages.length;pages.forEach((q,i)=>{if(img){x=q.getContext('2d');font(9,0);put(u.page(i+1,n),M,H-26,'#5a6e62');if(i)d.addPage();d.addImage(q.toDataURL('image/jpeg',.86),'JPEG',0,0,W,H,undefined,'FAST');q.width=1}else{d.setPage(i+1);font(9,0);put(u.page(i+1,n),M,H-26,'#5a6e62')}});
  return d.output('blob')}
return{make}})();
