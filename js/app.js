(()=>{const deck=window.DECK;let current=0;const $=id=>document.getElementById(id);const fa=n=>String(n).replace(/\d/g,d=>"۰۱۲۳۴۵۶۷۸۹"[d]);const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));function toast(t){const el=$("toast");el.textContent=t;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2600)}function render(){const s=deck[current],stage=$("slideStage");stage.className="slide-stage"+(s.type==="cover"?" cover":"")+(s.type==="references"?" references":"");$("chapterLabel").textContent=s.ch;$("slideCount").textContent=fa(current+1)+" / "+fa(deck.length);$("totalCount").textContent=fa(deck.length);$("progressBar").style.width=((current+1)/deck.length*100)+"%";const points=(s.points||[]).map(x=>"<li>"+esc(x)+"</li>").join("");const chips=(s.visual||[]).map(x=>"<div class='visual-chip'>"+esc(x)+"</div>").join("");stage.innerHTML="<div class='slide-top'><div class='eyebrow'>"+esc(s.ch)+"</div><h1 class='slide-title'>"+esc(s.title)+"</h1><p class='slide-message'>"+esc(s.message)+"</p></div><div class='slide-content'><ul class='point-list'>"+points+"</ul><div class='visual-panel'>"+chips+"</div></div><div class='slide-foot'><span>مبانی سازمان و مدیریت</span><b>"+esc(s.source||"")+"</b><span>"+fa(current+1)+"</span></div>";$("notesText").textContent=s.notes||"برای این اسلاید یادداشتی ثبت نشده است.";$("sourceText").textContent="ارجاع: "+(s.source||"");$("prevBtn").disabled=current===0;$("nextBtn").disabled=current===deck.length-1;document.querySelectorAll(".thumb").forEach((el,i)=>el.classList.toggle("active",i===current));const active=document.querySelector(".thumb.active");if(active&&active.scrollIntoView)active.scrollIntoView({block:"nearest",inline:"nearest"});}function go(n){current=Math.max(0,Math.min(deck.length-1,n));render()}function buildThumbs(){ $("thumbList").innerHTML=deck.map((s,i)=>"<button class='thumb' data-i='"+i+"'><strong>"+fa(i+1)+". "+esc(s.title)+"</strong><small>"+esc(s.ch)+" · "+esc(s.source||"")+"</small></button>").join("");$("thumbList").addEventListener("click",e=>{const b=e.target.closest("[data-i]");if(b)go(+b.dataset.i)})}function toggleNotes(){ $("notesPanel").classList.toggle("hidden")}function togglePresent(){document.body.classList.toggle("present-mode");if(document.fullscreenElement){document.exitFullscreen?.()}else{document.documentElement.requestFullscreen?.().catch(()=>{})}}function key(e){if(["INPUT","TEXTAREA"].includes(document.activeElement.tagName))return;if(e.key==="ArrowLeft"||e.key===" "||e.key==="PageDown"){e.preventDefault();go(current+1)}else if(e.key==="ArrowRight"||e.key==="PageUp"){e.preventDefault();go(current-1)}else if(e.key==="Home")go(0);else if(e.key==="End")go(deck.length-1);else if(e.key.toLowerCase()==="f")togglePresent();else if(e.key==="Escape")document.body.classList.remove("present-mode")}function exportPdf(){
 const html2canvasLib=window.html2canvas;
 const JsPDF=window.jspdf&&window.jspdf.jsPDF;
 if(typeof html2canvasLib!=="function"||typeof JsPDF!=="function"){toast("کتابخانه PDF بارگذاری نشده است؛ صفحه را با اینترنت پایدار دوباره باز کنید.");return}
 toast("در حال آماده‌سازی PDF؛ لطفاً صفحه را باز نگه دارید.");
 const host=document.createElement("div");
 host.dir="rtl";
 host.style.cssText="position:fixed;left:0;top:0;width:1200px;height:675px;z-index:9998;background:#fff;pointer-events:none;";
 document.body.appendChild(host);
 const pdf=new JsPDF({orientation:"landscape",unit:"mm",format:[297,167.0625],compress:true});
 const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
 const makeSlide=s=>{
  const el=document.createElement("section");
  el.className="slide-stage"+(s.type==="cover"?" cover":"")+(s.type==="references"?" references":"");
  el.style.cssText="width:1200px;height:675px;min-height:675px;max-height:675px;aspect-ratio:auto;margin:0;padding:62px 72px;border-radius:0;box-shadow:none;overflow:hidden;direction:rtl;";
  const points=(s.points||[]).map(x=>"<li>"+esc(x)+"</li>").join("");
  const chips=(s.visual||[]).map(x=>"<div class='visual-chip'>"+esc(x)+"</div>").join("");
  el.innerHTML="<div class='slide-top'><div class='eyebrow'>"+esc(s.ch)+"</div><h1 class='slide-title'>"+esc(s.title)+"</h1><p class='slide-message'>"+esc(s.message)+"</p></div><div class='slide-content'><ul class='point-list'>"+points+"</ul><div class='visual-panel'>"+chips+"</div></div><div class='slide-foot'><span>مبانی سازمان و مدیریت</span><b>"+esc(s.source||"")+"</b><span></span></div>";
  return el;
 };
 (async()=>{
  try{
   if(document.fonts&&document.fonts.ready)await document.fonts.ready;
   for(let i=0;i<deck.length;i++){
    host.replaceChildren(makeSlide(deck[i]));
    await wait(100);
    const canvas=await html2canvasLib(host.firstElementChild,{scale:1.6,useCORS:true,allowTaint:false,backgroundColor:"#ffffff",logging:false,width:1200,height:675,windowWidth:1200,windowHeight:800,scrollX:0,scrollY:0});
    if(i>0)pdf.addPage([297,167.0625],"landscape");
    pdf.addImage(canvas.toDataURL("image/jpeg",.96),"JPEG",0,0,297,167.0625,undefined,"FAST");
    canvas.width=1;canvas.height=1;
    toast("ساخت PDF: "+fa(i+1)+" از "+fa(deck.length));
   }
   pdf.save("مبانی-سازمان-و-مدیریت.pdf");
   toast("PDF با موفقیت ساخته شد؛ "+fa(deck.length)+" صفحه.");
  }catch(err){console.error("PDF export failed:",err);toast("ساخت PDF ناموفق بود؛ خطا در Console ثبت شد.")}
  finally{host.remove()}
 })();
}
function exportPptx(){
 const PptxCtor=window.pptxgen||window.PptxGenJS;
 if(typeof PptxCtor!=="function"){toast("کتابخانه PowerPoint بارگذاری نشده است؛ صفحه را با اینترنت پایدار دوباره باز کنید.");return}
 toast("در حال ساخت پاورپوینت حرفه‌ای...");
 try{
  const pptx=new PptxCtor();
  pptx.layout="LAYOUT_WIDE";pptx.author="مبانی سازمان و مدیریت";pptx.subject="ارائه علمی بر اساس جزوه";pptx.title="مبانی سازمان و مدیریت";pptx.lang="fa-IR";
  pptx.theme={headFontFace:"Vazirmatn",bodyFontFace:"Vazirmatn",lang:"fa-IR"};
  pptx.defineSlideMaster({title:"MASTER",background:{color:"F5F3EE"},objects:[
   {rect:{x:0,y:0,w:13.333,h:0.10,line:{color:"14243A",transparency:100},fill:{color:"14243A"}}},
   {line:{x:0.55,y:7.08,w:12.25,h:0,line:{color:"D9DED9",width:0.8}}}
  ],slideNumber:{x:12.25,y:7.16,color:"87919B",fontFace:"Vazirmatn",fontSize:8}});
  const C={navy:"14243A",navy2:"203B56",teal:"147D78",mint:"DCEFEB",gold:"D6A64F",coral:"D9785B",paper:"F5F3EE",white:"FFFFFF",ink:"263442",muted:"687786",line:"DFE4E2",pale:"EAF0F3",sand:"F3E9D5"};
  const shape=pptx.ShapeType;
  const tx=(sl,text,x,y,w,h,opt={})=>sl.addText(String(text||""),{x,y,w,h,fontFace:"Vazirmatn",fontSize:opt.fontSize||14,color:opt.color||C.ink,bold:!!opt.bold,align:opt.align||"right",valign:opt.valign||"mid",rtlMode:true,breakLine:false,fit:"shrink",margin:opt.margin===undefined?0.04:opt.margin,paraSpaceAfterPt:4,transparency:opt.transparency||0,...opt.extra});
  const rect=(sl,x,y,w,h,fill,line=fill,r=.12)=>sl.addShape(r?shape.roundRect:shape.rect,{x,y,w,h,rectRadius:r,line:{color:line,width:0.8},fill:{color:fill}});
  const line=(sl,x1,y1,x2,y2,color=C.line,width=1.5)=>sl.addShape(shape.line,{x:x1,y:y1,w:x2-x1,h:y2-y1,line:{color,width,beginArrowType:"none",endArrowType:"none"}});
  const circle=(sl,x,y,d,fill)=>sl.addShape(shape.ellipse,{x,y,w:d,h:d,line:{color:fill,transparency:100},fill:{color:fill}});
  const addCover=(s,ref=false)=>{
   const sl=pptx.addSlide();sl.background={color:ref?C.navy2:C.navy};
   sl.addShape(shape.rect,{x:0,y:0,w:13.333,h:.13,line:{color:C.gold,transparency:100},fill:{color:C.gold}});
   sl.addShape(shape.ellipse,{x:8.45,y:.8,w:4.7,h:4.7,line:{color:"36536A",width:1.5},fill:{color:C.navy,transparency:100}});
   sl.addShape(shape.ellipse,{x:9.25,y:1.6,w:3.1,h:3.1,line:{color:"42657A",width:1.2},fill:{color:C.navy,transparency:100}});
   sl.addShape(shape.ellipse,{x:10.05,y:2.4,w:1.5,h:1.5,line:{color:C.gold,transparency:100},fill:{color:C.gold}});
   circle(sl,8.15,4.85,.22,C.teal);circle(sl,12.15,5.55,.16,C.coral);circle(sl,9.25,5.7,.12,C.gold);
   tx(sl,ref?"منبع و دامنه ارائه":"ارائه علمی · نسخه ویژه",.78,.65,6.6,.38,{fontSize:12,bold:true,color:C.gold});
   tx(sl,s.title,.78,1.55,7.65,2.0,{fontSize:ref?30:34,bold:true,color:C.white,valign:"mid",margin:0});
   tx(sl,s.message,.82,3.7,7.1,.85,{fontSize:17,color:"D5DFE6",valign:"top",margin:0});
   const items=(s.points||[]).slice(0,3);
   items.forEach((p,i)=>{const x=.82+i*2.35;rect(sl,x,5.05,2.12,.8,"203B56","3B566D",.12);tx(sl,p,x+.12,5.16,1.88,.55,{fontSize:10.5,bold:true,color:"F0E7D6",align:"center"});});
   tx(sl,s.ch||"مبانی سازمان و مدیریت",.82,6.55,6,.28,{fontSize:9,color:"AAB8C5"});
   tx(sl,ref?"مشخصات منبع":"مبانی سازمان و مدیریت",9.15,6.55,3.2,.28,{fontSize:9,color:C.gold,align:"left"});
   if(s.notes&&sl.addNotes)sl.addNotes(s.notes+"\nمنبع: "+(s.source||""));
   return sl;
  };
  const addDiagram=(sl,items,x,y,w,h)=>{
   const vals=items.slice(0,7),n=vals.length;if(!n)return;
   const palette=[C.teal,C.gold,C.coral,C.navy2],pale=[C.mint,C.sand,C.pale,"E9EAF2"];
   const node=(v,i,x0,y0,ww,hh,fs=10)=>{
    rect(sl,x0,y0,ww,hh,pale[i%4],pale[i%4],.13);
    circle(sl,x0+.13,y0+.13,.24,palette[i%4]);
    tx(sl,String(i+1),x0+.13,y0+.135,.24,.22,{fontSize:7.5,bold:true,color:C.white,align:"center"});
    tx(sl,v,x0+.17,y0+.40,ww-.34,hh-.47,{fontSize:fs,bold:true,color:C.navy2,align:"center"});
   };
   const arrow=(x1,y1,x2,y2)=>{
    sl.addShape(shape.line,{x:x1,y:y1,w:x2-x1,h:y2-y1,line:{color:"9AAEAE",width:1.7,endArrowType:"triangle"}});
   };
   if(n===2){
    const gap=.28,cw=(w-gap)/2,ch=Math.min(1.75,h-.3),yy=y+(h-ch)/2;
    node(vals[0],0,x,yy,cw,ch,11);node(vals[1],1,x+cw+gap,yy,cw,ch,11);
    circle(sl,x+w/2-.22,yy+ch/2-.22,.44,C.navy2);
    tx(sl,"↔",x+w/2-.22,yy+ch/2-.22,.44,.44,{fontSize:18,bold:true,color:C.white,align:"center"});
   }else if(n===3){
    const gap=.32,cw=(w-gap*2)/3,ch=1.72,yy=y+(h-ch)/2;
    vals.forEach((v,i)=>node(v,i,x+i*(cw+gap),yy,cw,ch,10.5));
    arrow(x+cw+.03,yy+ch/2,x+cw+gap-.05,yy+ch/2);
    arrow(x+2*cw+gap+.03,yy+ch/2,x+2*cw+2*gap-.05,yy+ch/2);
   }else if(n===4){
    const gap=.2,cw=(w-gap)/2,ch=(h-.22)/2;
    vals.forEach((v,i)=>node(v,i,x+(i%2)*(cw+gap),y+Math.floor(i/2)*(ch+.22),cw,ch,10));
    line(sl,x+w/2,y+.08,x+w/2,y+h-.08,"BCC8C8",1);
    line(sl,x+.08,y+h/2,x+w-.08,y+h/2,"BCC8C8",1);
   }else{
    const rows=Math.ceil(n/2),gapY=.11,ch=Math.min(.70,(h-gapY*(rows-1))/rows),top=y+(h-(rows*ch+(rows-1)*gapY))/2;
    vals.forEach((v,i)=>{
     const row=Math.floor(i/2),col=i%2,ww=(w-.18)/2,xx=x+col*(ww+.18),yy=top+row*(ch+gapY);
     node(v,i,xx,yy,ww,ch,9.2);
     if(i>=2){const prev=vals[i-2];if(prev)arrow(xx+ww/2,yy-.07,xx+ww/2,yy-.01)}
    });
   }
  };
  deck.forEach((s,i)=>{
   if(s.type==="cover"||s.type==="references"){addCover(s,s.type==="references");return}
   const sl=pptx.addSlide("MASTER");sl.background={color:C.paper};
   tx(sl,s.ch,.72,.35,11.85,.3,{fontSize:9.5,bold:true,color:C.teal});
   tx(sl,String(i+1).padStart(2,"0"),.72,.35,.55,.3,{fontSize:9,bold:true,color:C.gold,align:"left"});
   tx(sl,s.title,.72,.82,11.9,.85,{fontSize:25,bold:true,color:C.navy,valign:"mid",margin:0});
   rect(sl,.72,1.78,11.88,.66,C.navy2,C.navy2,.1);
   tx(sl,s.message,.95,1.86,11.4,.48,{fontSize:12.2,color:C.white,align:"right"});
   // Right column: structured explanation cards
   const pts=s.points||[],pointX=6.55,pointW=6.05,pointTop=2.72,pointH=3.92;
   const rowH=Math.min(.86,pointH/Math.max(pts.length,1));
   pts.forEach((p,j)=>{
    const yy=pointTop+j*rowH;
    rect(sl,pointX,yy,pointW,rowH-.10,C.white,C.line,.10);
    circle(sl,pointX+pointW-.48,yy+(rowH-.10-.25)/2,.25,[C.teal,C.gold,C.coral][j%3]);
    tx(sl,String(j+1),pointX+pointW-.475,yy+(rowH-.10-.24)/2,.24,.23,{fontSize:8,bold:true,color:C.white,align:"center"});
    tx(sl,p,pointX+.18,yy+.06,pointW-.78,rowH-.22,{fontSize:pts.length>5?10.3:11.5,color:C.ink,align:"right"});
   });
   // Left column: a diagram, not a list of decorative chips
   rect(sl,.72,2.72,5.48,3.92,C.white,C.line,.16);
   tx(sl,"نقشه مفهومی",.98,2.88,4.95,.28,{fontSize:9.5,bold:true,color:C.teal});
   line(sl,.98,3.27,5.95,3.27,C.line,.8);
   addDiagram(sl,s.visual||[],.98,3.42,4.95,2.98);
   tx(sl,"مبانی سازمان و مدیریت",.72,7.18,4,.16,{fontSize:7.5,color:C.muted});
   tx(sl,s.source||"",7.6,7.18,4.95,.16,{fontSize:7.5,color:C.teal,align:"left"});
   if(s.notes&&sl.addNotes)sl.addNotes(s.notes+"\nمنبع: "+(s.source||""));
  });
  const result=pptx.writeFile({fileName:"مبانی-سازمان-و-مدیریت.pptx"});
  Promise.resolve(result).then(()=>toast("پاورپوینت حرفه‌ای با "+fa(deck.length)+" اسلاید ساخته شد.")).catch(err=>{console.error("PPTX export failed:",err);toast("ساخت پاورپوینت ناموفق بود؛ Console را بررسی کنید.")});
 }catch(err){console.error("PPTX export failed:",err);toast("خطا در ساخت پاورپوینت؛ جزئیات در Console ثبت شد.")}
}
buildThumbs();render();$("prevBtn").onclick=()=>go(current-1);$("nextBtn").onclick=()=>go(current+1);$("notesToggle").onclick=toggleNotes;$("presentBtn").onclick=togglePresent;$("pptxBtn").onclick=exportPptx;$("pdfBtn").onclick=exportPdf;document.addEventListener("keydown",key);})();