(() => {
  const { PDFDocument, rgb, degrees } = PDFLib;
  pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
  const $ = id => document.getElementById(id);
  const state = { tool:"images", files:[], busy:false, resultUrl:null };
  const info = {
    images:["IMAGE CONVERSION","Images to PDF","Turn multiple images into one PDF.","Choose image files. Each image becomes one page.","Convert to PDF"],
    render:["IMAGE EXPORT","PDF to Images","Export each PDF page as PNG or JPEG.","Pages will be downloaded together in a ZIP file.","Convert to images"],
    merge:["DOCUMENT ORGANIZATION","Merge PDF","Combine multiple PDF files into one document.","Choose at least two PDF files. Their order here determines the merged order.","Merge PDFs"],
    split:["DOCUMENT ORGANIZATION","Split PDF","Save every PDF page as a separate PDF.","The pages will be downloaded together in a ZIP file.","Split PDF"],
    rotate:["PAGE ADJUSTMENT","Rotate PDF","Rotate every page in your document.","Choose a PDF file and rotation angle.","Rotate PDF"],
    compress:["FILE OPTIMIZATION","Optimize PDF","Re-save a PDF using optimized PDF object streams.","This may not reduce every PDF file.","Optimize PDF"]
  };
  const multi = () => ["images","merge"].includes(state.tool);
  const isPdf = f => f.type==="application/pdf" || f.name.toLowerCase().endsWith(".pdf");
  const bytes = n => n<1048576?`${(n/1024).toFixed(0)} KB`:`${(n/1048576).toFixed(1)} MB`;
  const mm = n => n*72/25.4;
  function pageDims(size,orient,w,h,iw,ih){
    const presets={A4:[595.28,841.89],A3:[841.89,1190.55],A5:[419.53,595.28],Letter:[612,792],Legal:[612,1008]};
    let d=size==="Custom"?[mm(w),mm(h)]:size==="Original"?[iw*0.75,ih*0.75]:(presets[size]||presets.A4).slice();
    if(orient==="landscape"||(orient==="auto"&&iw>ih)){if(d[1]>d[0])d.reverse();}
    else if(orient==="portrait"&&d[0]>d[1])d.reverse();
    return d;
  }
  function update(){
    const a=info[state.tool];$("toolEyebrow").textContent=a[0];$("toolTitle").textContent=a[1];$("toolDescription").textContent=a[2];$("toolHint").textContent=a[3];$("processLabel").textContent=a[4];
    $("fileInput").accept=state.tool==="images"?"image/*":".pdf,application/pdf";$("fileInput").multiple=multi();
    $("acceptHint").textContent=state.tool==="images"?"JPG, PNG, WEBP or BMP · Multiple images":"PDF documents · Up to 100 pages for page exports";
    $("imageOptions").classList.toggle("hidden",state.tool!=="images");$("renderOptions").classList.toggle("hidden",state.tool!=="render");$("rotateOptions").classList.toggle("hidden",state.tool!=="rotate");
    $("options").classList.toggle("hidden",["merge","split"].includes(state.tool));
    $("uploadZone").classList.toggle("hidden",state.files.length>0);$("filePanel").classList.toggle("hidden",!state.files.length);
    $("fileCount").textContent=`${state.files.length} file${state.files.length===1?"":"s"} selected`;
    $("processBtn").disabled=state.busy||!state.files.length||(state.tool==="merge"&&state.files.length<2);
    $("processBtn").querySelector("span:last-child").textContent=state.busy?"…":"→";
    $("fileList").innerHTML="";
    state.files.forEach((f,i)=>{const r=document.createElement("div");r.className="file-item";const t=document.createElement("span");t.className="file-type";t.textContent=isPdf(f)?"PDF":"IMG";const n=document.createElement("span");n.className="file-name";n.textContent=f.name;n.title=f.name;const s=document.createElement("span");s.className="file-size";s.textContent=bytes(f.size);const x=document.createElement("button");x.textContent="×";x.setAttribute("aria-label","Remove file");x.onclick=()=>{state.files.splice(i,1);update()};r.append(t,n,s,x);$("fileList").append(r)});
    document.querySelectorAll(".custom-size").forEach(x=>x.classList.toggle("hidden",state.tool!=="images"||$("pageSize").value!=="Custom"));
  }
  function addFiles(list){
    const all=[...list];const valid=all.filter(f=>state.tool==="images"?!isPdf(f):isPdf(f));
    state.files=multi()?[...state.files,...valid]:valid.slice(0,1);
    if(valid.length!==all.length)showError("Some files were skipped because they do not match this tool.");
    $("error").classList.add("hidden");update();
  }
  function showError(m){$("error").textContent=m;$("error").classList.remove("hidden")}
  function saveBlob(blob,name){
    if(state.resultUrl)URL.revokeObjectURL(state.resultUrl);
    state.resultUrl=URL.createObjectURL(blob);
    $("result").innerHTML=`<strong>✓ Your file is ready (${bytes(blob.size)})</strong><button id="downloadBtn">Download file ↓</button>`;
    $("result").classList.remove("hidden");$("downloadBtn").onclick=()=>{const a=document.createElement("a");a.href=state.resultUrl;a.download=name;a.click()};
  }
  async function imageBytes(file,quality){
    const bmp=await createImageBitmap(file);const c=document.createElement("canvas");c.width=bmp.width;c.height=bmp.height;
    const ctx=c.getContext("2d");ctx.drawImage(bmp,0,0);bmp.close();
    const blob=await new Promise(resolve=>c.toBlob(resolve,"image/jpeg",quality/100));
    if(!blob)throw Error(`Cannot read image ${file.name}`);
    return {bytes:await blob.arrayBuffer(),w:c.width,h:c.height};
  }
  async function imagesToPdf(){
    const pdf=await PDFDocument.create(),q=Number($("quality").value)/100,margin=mm(Number($("margin").value)||0);
    for(let i=0;i<state.files.length;i++){
      $("progressText").textContent=`Preparing image ${i+1} of ${state.files.length}…`;
      const im=await imageBytes(state.files[i],Number($("quality").value));
      const jpg=await pdf.embedJpg(im.bytes);const [pw,ph]=pageDims($("pageSize").value,$("orientation").value,Number($("customWidth").value),Number($("customHeight").value),im.w,im.h);
      const page=pdf.addPage([pw,ph]);const bg=$("background").value==="black"?rgb(0,0,0):rgb(1,1,1);page.drawRectangle({x:0,y:0,width:pw,height:ph,color:bg});
      const bw=Math.max(1,pw-2*margin),bh=Math.max(1,ph-2*margin);let w=bw,h=bh;
      if($("fit").value!=="stretch"){const sc=$("fit").value==="fill"?Math.max(bw/jpg.width,bh/jpg.height):Math.min(bw/jpg.width,bh/jpg.height);w=jpg.width*sc;h=jpg.height*sc}
      page.drawImage(jpg,{x:(pw-w)/2,y:(ph-h)/2,width:w,height:h});
    }
    return {blob:new Blob([await pdf.save({useObjectStreams:true})],{type:"application/pdf"}),name:"pdf-studio.pdf"};
  }
  async function pdfToImages(){
    const data=new Uint8Array(await state.files[0].arrayBuffer());const doc=await pdfjsLib.getDocument({data}).promise;
    if(doc.numPages>100)throw Error("This PDF has more than 100 pages. Maximum is 100 pages per conversion.");
    const zip=new JSZip(),scale=Number($("renderScale").value),fmt=$("renderFormat").value,q=Number($("renderQuality").value)/100;
    for(let i=1;i<=doc.numPages;i++){
      $("progressText").textContent=`Rendering page ${i} of ${doc.numPages}…`;
      const page=await doc.getPage(i),vp=page.getViewport({scale}),canvas=document.createElement("canvas");canvas.width=Math.ceil(vp.width);canvas.height=Math.ceil(vp.height);
      await page.render({canvasContext:canvas.getContext("2d"),viewport:vp}).promise;
      const blob=await new Promise(resolve=>canvas.toBlob(resolve,fmt==="jpeg"?"image/jpeg":"image/png",q));
      zip.file(`page-${String(i).padStart(3,"0")}.${fmt==="jpeg"?"jpg":"png"}`,blob);page.cleanup();canvas.width=0;canvas.height=0;
    }
    await doc.destroy();return {blob:await zip.generateAsync({type:"blob"}),name:"pdf-studio-images.zip"};
  }
  async function mergePdfs(){
    const out=await PDFDocument.create();
    for(let i=0;i<state.files.length;i++){ $("progressText").textContent=`Adding PDF ${i+1} of ${state.files.length}…`;const src=await PDFDocument.load(await state.files[i].arrayBuffer());const pages=await out.copyPages(src,src.getPageIndices());pages.forEach(p=>out.addPage(p));}
    return {blob:new Blob([await out.save()],{type:"application/pdf"}),name:"merged.pdf"};
  }
  async function splitPdf(){
    const src=await PDFDocument.load(await state.files[0].arrayBuffer());if(src.getPageCount()>100)throw Error("Maximum 100 pages per split operation.");
    const zip=new JSZip();for(let i=0;i<src.getPageCount();i++){ $("progressText").textContent=`Splitting page ${i+1} of ${src.getPageCount()}…`;const out=await PDFDocument.create();const [p]=await out.copyPages(src,[i]);out.addPage(p);zip.file(`page-${String(i+1).padStart(3,"0")}.pdf`,await out.save());}
    return {blob:await zip.generateAsync({type:"blob"}),name:"split-pdf-pages.zip"};
  }
  async function rotatePdf(){
    const pdf=await PDFDocument.load(await state.files[0].arrayBuffer()),angle=Number($("angle").value);
    pdf.getPages().forEach(p=>p.setRotation(degrees((p.getRotation().angle+angle)%360)));
    return {blob:new Blob([await pdf.save()],{type:"application/pdf"}),name:"rotated.pdf"};
  }
  async function optimizePdf(){
    const pdf=await PDFDocument.load(await state.files[0].arrayBuffer());
    return {blob:new Blob([await pdf.save({useObjectStreams:true,addDefaultPage:false})],{type:"application/pdf"}),name:"optimized.pdf"};
  }
  async function run(){
    if(!state.files.length||state.busy)return;state.busy=true;$("error").classList.add("hidden");$("result").classList.add("hidden");$("progressText").textContent="Working on your device…";update();
    try{
      let out;
      if(state.tool==="images")out=await imagesToPdf();else if(state.tool==="render")out=await pdfToImages();else if(state.tool==="merge")out=await mergePdfs();else if(state.tool==="split")out=await splitPdf();else if(state.tool==="rotate")out=await rotatePdf();else out=await optimizePdf();
      saveBlob(out.blob,out.name);$("progressText").textContent="Done. Your file is ready.";
    }catch(e){showError(e.message||"Could not process this file. Try another PDF or image.");$("progressText").textContent=""}
    finally{state.busy=false;update()}
  }
  document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>{document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x===b));state.tool=b.dataset.tool;state.files=[];$("error").classList.add("hidden");$("result").classList.add("hidden");update()});
  $("fileInput").onchange=e=>addFiles(e.target.files);$("clearFiles").onclick=()=>{state.files=[];update()};$("processBtn").onclick=run;$("pageSize").onchange=update;
  $("themeToggle").onclick=()=>{const next=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=next;localStorage.setItem("pdf-studio-theme",next)};
  document.documentElement.dataset.theme=localStorage.getItem("pdf-studio-theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");
  const z=$("uploadZone");["dragenter","dragover"].forEach(e=>z.addEventListener(e,x=>{x.preventDefault();z.classList.add("drag")}));["dragleave","drop"].forEach(e=>z.addEventListener(e,x=>{x.preventDefault();z.classList.remove("drag")}));z.addEventListener("drop",e=>addFiles(e.dataTransfer.files));
  update();
})();
