(()=>{const deck=window.DECK;let current=0;const $=id=>document.getElementById(id);const fa=n=>String(n).replace(/\d/g,d=>"۰۱۲۳۴۵۶۷۸۹"[d]);const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));function toast(t){const el=$("toast");el.textContent=t;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2600)}function render(){const s=deck[current],stage=$("slideStage");stage.className="slide-stage"+(s.type==="cover"?" cover":"")+(s.type==="references"?" references":"");$("chapterLabel").textContent=s.ch;$("slideCount").textContent=fa(current+1)+" / "+fa(deck.length);$("totalCount").textContent=fa(deck.length);$("progressBar").style.width=((current+1)/deck.length*100)+"%";const points=(s.points||[]).map(x=>"<li>"+esc(x)+"</li>").join("");const chips=(s.visual||[]).map(x=>"<div class='visual-chip'>"+esc(x)+"</div>").join("");stage.innerHTML="<div class='slide-top'><div class='eyebrow'>"+esc(s.ch)+"</div><h1 class='slide-title'>"+esc(s.title)+"</h1><p class='slide-message'>"+esc(s.message)+"</p></div><div class='slide-content'><ul class='point-list'>"+points+"</ul><div class='visual-panel'>"+chips+"</div></div><div class='slide-foot'><span>مبانی سازمان و مدیریت</span><b>"+esc(s.source||"")+"</b><span>"+fa(current+1)+"</span></div>";$("notesText").textContent=s.notes||"برای این اسلاید یادداشتی ثبت نشده است.";$("sourceText").textContent="ارجاع: "+(s.source||"");$("prevBtn").disabled=current===0;$("nextBtn").disabled=current===deck.length-1;document.querySelectorAll(".thumb").forEach((el,i)=>el.classList.toggle("active",i===current));const active=document.querySelector(".thumb.active");if(active&&active.scrollIntoView)active.scrollIntoView({block:"nearest",inline:"nearest"});}function go(n){current=Math.max(0,Math.min(deck.length-1,n));render()}function buildThumbs(){ $("thumbList").innerHTML=deck.map((s,i)=>"<button class='thumb' data-i='"+i+"'><strong>"+fa(i+1)+". "+esc(s.title)+"</strong><small>"+esc(s.ch)+" · "+esc(s.source||"")+"</small></button>").join("");$("thumbList").addEventListener("click",e=>{const b=e.target.closest("[data-i]");if(b)go(+b.dataset.i)})}function toggleNotes(){ $("notesPanel").classList.toggle("hidden")}function togglePresent(){document.body.classList.toggle("present-mode");if(document.fullscreenElement){document.exitFullscreen?.()}else{document.documentElement.requestFullscreen?.().catch(()=>{})}}function key(e){if(["INPUT","TEXTAREA"].includes(document.activeElement.tagName))return;if(e.key==="ArrowLeft"||e.key===" "||e.key==="PageDown"){e.preventDefault();go(current+1)}else if(e.key==="ArrowRight"||e.key==="PageUp"){e.preventDefault();go(current-1)}else if(e.key==="Home")go(0);else if(e.key==="End")go(deck.length-1);else if(e.key.toLowerCase()==="f")togglePresent();else if(e.key==="Escape")document.body.classList.remove("present-mode")}function exportPdf(){
 const pdfLib=window.html2pdf;
 if(typeof pdfLib!=="function"){toast("کتابخانه PDF بارگذاری نشده است. صفحه را با اینترنت پایدار دوباره باز کنید.");return}
 toast("در حال ساخت PDF؛ لطفاً صفحه را باز نگه دارید.");
 const host=document.createElement("div");
 host.dir="rtl";
 host.style.cssText="position:fixed;left:0;top:0;width:1200px;z-index:9999;opacity:1;pointer-events:none;background:#fff;";
 document.body.appendChild(host);
 deck.forEach((s,i)=>{
  const el=document.createElement("section");
  el.className="slide-stage"+(s.type==="cover"?" cover":"")+(s.type==="references"?" references":"");
  el.style.cssText="width:1200px;height:675px;min-height:675px;max-height:675px;margin:0;padding:62px 72px;border-radius:0;box-shadow:none;page-break-after:always;break-after:page;overflow:hidden;";
  el.innerHTML="<div class='slide-top'><div class='eyebrow'>"+esc(s.ch)+"</div><h1 class='slide-title'>"+esc(s.title)+"</h1><p class='slide-message'>"+esc(s.message)+"</p></div><div class='slide-content'><ul class='point-list'>"+(s.points||[]).map(x=>"<li>"+esc(x)+"</li>").join("")+"</ul><div class='visual-panel'>"+(s.visual||[]).map(x=>"<div class='visual-chip'>"+esc(x)+"</div>").join("")+"</div></div><div class='slide-foot'><span>مبانی سازمان و مدیریت</span><b>"+esc(s.source||"")+"</b><span>"+fa(i+1)+"</span></div>";
  host.appendChild(el);
 });
 const options={margin:0,filename:"مبانی-سازمان-و-مدیریت.pdf",image:{type:"jpeg",quality:.98},html2canvas:{scale:1.5,useCORS:true,backgroundColor:null,logging:false,windowWidth:1200},jsPDF:{unit:"mm",format:[297,167.0625],orientation:"landscape"},pagebreak:{mode:["css","legacy"],after:".slide-stage"}};
 pdfLib().set(options).from(host).save().then(()=>{host.remove();toast("PDF با موفقیت ساخته شد.")}).catch(err=>{host.remove();console.error("PDF export failed:",err);toast("ساخت PDF ناموفق بود؛ جزئیات خطا در Console مرورگر ثبت شد.")});
}function exportPptx(){
 const PptxCtor=window.pptxgen||window.PptxGenJS;
 if(typeof PptxCtor!=="function"){toast("کتابخانه PowerPoint بارگذاری نشده است. صفحه را با اینترنت پایدار دوباره باز کنید.");return}
 toast("در حال ساخت فایل PowerPoint...");
 try{
  const pptx=new PptxCtor();
  pptx.layout="LAYOUT_WIDE";pptx.author="OpenAI";pptx.subject="مبانی سازمان و مدیریت";pptx.title="مبانی سازمان و مدیریت";pptx.lang="fa-IR";
  pptx.theme={headFontFace:"Vazirmatn",bodyFontFace:"Vazirmatn",lang:"fa-IR"};
  const C={navy:"14243A",blue:"203B56",paper:"F7F6F2",ink:"252B33",teal:"4E8B88",gold:"C49A53",white:"FFFFFF"};
  deck.forEach((s,i)=>{
   const sl=pptx.addSlide(),dark=s.type==="cover"||s.type==="references";
   sl.background={color:dark?C.navy:C.paper};
   sl.addShape(pptx.ShapeType.rect,{x:0,y:0,w:.11,h:7.5,line:{color:dark?C.gold:C.teal,transparency:100},fill:{color:dark?C.gold:C.teal}});
   sl.addText(s.ch,{x:.65,y:.38,w:11.9,h:.3,fontFace:"Vazirmatn",fontSize:10,bold:true,color:dark?"D8B779":C.teal,align:"right",rtlMode:true,margin:0});
   sl.addText(s.title,{x:.65,y:.82,w:11.8,h:1.05,fontFace:"Vazirmatn",fontSize:dark?29:24,bold:true,color:dark?C.white:C.navy,align:"right",rtlMode:true,fit:"shrink",margin:.03});
   sl.addText(s.message,{x:.65,y:1.92,w:11.8,h:.72,fontFace:"Vazirmatn",fontSize:13,color:dark?"D4DCE4":"586574",align:"right",rtlMode:true,fit:"shrink",margin:.03});
   const pts=s.points||[],startY=2.85,rowH=Math.min(.57,3.55/Math.max(pts.length,1));
   pts.forEach((p,j)=>{
    sl.addShape(pptx.ShapeType.ellipse,{x:7.22,y:startY+j*rowH+.13,w:.085,h:.085,line:{color:C.gold,transparency:100},fill:{color:C.gold}});
    sl.addText(p,{x:3.72,y:startY+j*rowH,w:3.35,h:rowH-.02,fontFace:"Vazirmatn",fontSize:11.5,color:dark?"E4E9EE":C.ink,align:"right",rtlMode:true,fit:"shrink",margin:.04});
   });
   const vs=s.visual||[],bx=.75,by=2.95,bh=Math.min(.76,3.5/Math.max(1,Math.ceil(vs.length/2)));
   vs.forEach((v,j)=>{
    const x=bx+(j%2)*1.36,y=by+Math.floor(j/2)*(bh+.17);
    sl.addShape(pptx.ShapeType.roundRect,{x,y,w:1.22,h:bh,rectRadius:.08,line:{color:dark?"52677B":"DDE4E4",width:1},fill:{color:dark?"29435C":(j%3===0?"EDF3F2":j%3===1?"F4EFE4":"EDF0F4")}});
    sl.addText(v,{x:x+.05,y:y+.07,w:1.12,h:bh-.14,fontFace:"Vazirmatn",fontSize:9.5,bold:true,color:dark?"F0DFBF":C.blue,align:"center",valign:"mid",rtlMode:true,fit:"shrink",margin:.02});
   });
   sl.addShape(pptx.ShapeType.line,{x:.65,y:7.03,w:12,h:0,line:{color:dark?"40546A":"DFE3E3",width:.8}});
   sl.addText("مبانی سازمان و مدیریت",{x:.65,y:7.1,w:4,h:.2,fontFace:"Vazirmatn",fontSize:8,color:dark?"AEB DCA".replace(" ",""):"8A949E",align:"right",rtlMode:true,margin:0});
   sl.addText(s.source||"",{x:5,y:7.1,w:6.8,h:.2,fontFace:"Vazirmatn",fontSize:8,color:dark?"D8B779":C.teal,align:"left",rtlMode:true,margin:0});
   sl.addText(String(i+1),{x:11.95,y:7.1,w:.5,h:.2,fontFace:"Vazirmatn",fontSize:8,color:dark?"AEB DCA".replace(" ",""):"8A949E",align:"left",margin:0});
   if(s.notes&&sl.addNotes)sl.addNotes(s.notes+"\\nمنبع: "+(s.source||""));
  });
  const result=pptx.writeFile({fileName:"مبانی-سازمان-و-مدیریت.pptx"});
  Promise.resolve(result).then(()=>toast("فایل PowerPoint با موفقیت ساخته شد.")).catch(err=>{console.error("PPTX export failed:",err);toast("ساخت PowerPoint ناموفق بود؛ Console مرورگر را بررسی کنید.")});
 }catch(err){console.error("PPTX export failed:",err);toast("خطا در ساخت PowerPoint؛ جزئیات در Console مرورگر ثبت شد.")}
}buildThumbs();render();$("prevBtn").onclick=()=>go(current-1);$("nextBtn").onclick=()=>go(current+1);$("notesToggle").onclick=toggleNotes;$("presentBtn").onclick=togglePresent;$("pptxBtn").onclick=exportPptx;$("pdfBtn").onclick=exportPdf;document.addEventListener("keydown",key);})();