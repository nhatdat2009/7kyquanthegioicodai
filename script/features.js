// Dòng thời gian + So sánh quy mô: hai panel mở từ thanh nav; tên kỳ quan lấy từ wd() (i18n.js) nên đổi ngôn ngữ là đổi theo
// id:[năm xây, năm mất, kiểu, chiều cao ước tính (m)]; năm âm = TCN; số liệu là ước tính, nguồn khác nhau cho số khác nhau
const FD={
  giza:[-2560,null,"stands",146],
  babylon:[-600,null,"unknown",25],
  artemis:[-550,262,"destroyed",18],
  zeus:[-435,450,"destroyed",12],
  mausolus:[-350,1404,"quake",45],
  colossus:[-280,-226,"quake",33],
  alexandria:[-280,1323,"quake",110]
};
const FT={
  vi:{tl:"Dòng thời gian",sz:"So sánh quy mô",x:"Đóng",tls:"Từ lúc xây dựng đến khi không còn tồn tại",szs:"Chiều cao ước tính; mỗi nguồn cho một số liệu khác nhau",per:"Người",stands:"Còn tồn tại đến nay",unknown:"Không rõ số phận",destroyed:"Bị phá hủy",quake:"Động đất",y:n=>n<0?`${-n} TCN`:`${n} SCN`},
  en:{tl:"Timeline",sz:"Size comparison",x:"Close",tls:"From construction to loss",szs:"Estimated height; sources differ",per:"Person",stands:"Still standing",unknown:"Fate unknown",destroyed:"Destroyed",quake:"Earthquake",y:n=>n<0?`${-n} BC`:`${n} AD`},
  de:{tl:"Zeitleiste",sz:"Größenvergleich",x:"Schließen",tls:"Vom Bau bis zum Untergang",szs:"Geschätzte Höhe; die Quellen weichen voneinander ab",per:"Mensch",stands:"Steht noch heute",unknown:"Schicksal unbekannt",destroyed:"Zerstört",quake:"Erdbeben",y:n=>n<0?`${-n} v. Chr.`:`${n} n. Chr.`},
  zh:{tl:"时间线",sz:"规模对比",x:"关闭",tls:"从建成到消失",szs:"高度为估算值，各来源说法不一",per:"人",stands:"留存至今",unknown:"下落不明",destroyed:"被毁",quake:"地震",y:n=>n<0?`公元前${-n}年`:`公元${n}年`},
  es:{tl:"Cronología",sz:"Comparar tamaños",x:"Cerrar",tls:"Desde su construcción hasta su pérdida",szs:"Altura estimada; las fuentes difieren",per:"Persona",stands:"Sigue en pie",unknown:"Destino desconocido",destroyed:"Destrucción",quake:"Terremoto",y:n=>n<0?`${-n} a. C.`:`${n} d. C.`}
};
// So sánh quy mô: SZ = nhãn theo ngôn ngữ; SH = hình bóng vẽ theo mét thật (w, h = rộng, cao; s() trả về SVG, trục y hướng lên, chân ở y=0)
// lớp: l = mảng sáng, k = nét mảnh, d = chỗ tối (cửa, khe), g = vàng, t = cây, iv = ngà
const SZ={
  vi:{h:"Chiều cao",s:"Tồn tại",yr:"năm",ref:"Tượng Nữ thần Tự do (93 m)"},
  en:{h:"Height",s:"Lasted",yr:"years",ref:"Statue of Liberty (93 m)"},
  de:{h:"Höhe",s:"Bestand",yr:"Jahre",ref:"Freiheitsstatue (93 m)"},
  zh:{h:"高度",s:"存续",yr:"年",ref:"自由女神像（93 米）"},
  es:{h:"Altura",s:"Duración",yr:"años",ref:"Estatua de la Libertad (93 m)"}
};
const zc=c=>c?` class="${c}"`:"";
const zr=(x,y,w,h,c)=>`<rect${zc(c)} x="${x}" y="${y}" width="${w}" height="${h}"/>`;
const zp=(p,c)=>`<polygon${zc(c)} points="${p.map(q=>q.map(v=>+v.toFixed(2)).join(",")).join(" ")}"/>`;
const zl=(d,c)=>`<path${zc(c)} d="${d}"/>`;
const zo=(x,y,r,c)=>`<circle${zc(c)} cx="${x}" cy="${y}" r="${r}"/>`;
const ze=(x,y,rx,ry,c)=>`<ellipse${zc(c)} cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/>`;
// kim tự tháp/mái bậc thang: n bậc cao hs, rộng w0 ở chân thu về w1 ở đỉnh; half = chỉ nửa phải (mặt tối)
const zs=(cx,y0,w0,w1,n,hs,half)=>{
  const L=[],R=[];
  for(let i=0;i<n;i++){const h=(w0-(w0-w1)*(n>1?i/(n-1):0))/2,a=y0+i*hs,b=a+hs;L.push([cx-h,a],[cx-h,b]);R.unshift([cx+h,b],[cx+h,a])}
  return half?[[cx,y0]].concat(R.reverse(),[[cx,y0+n*hs]]):L.concat(R);
};
// bụi cây hình vòng cung dọc mép sân thượng
const zb=(x0,x1,y)=>{const m=Math.floor((x1-x0)/2.4);let d=`M${x0},${y}`;for(let i=0;i<m;i++)d+="a1.2,1.2 0 0 0 2.4,0";return d+"Z"};
const SH={
  giza:{w:230,h:146,s:()=>{
    const n=38,hs=146/n;let k="";
    for(let i=1;i<n;i++)k+=`M${(115*i/n).toFixed(1)},${(i*hs).toFixed(1)}H${(230-115*i/n).toFixed(1)}`;
    return zp(zs(115,0,230,2,n,hs))+zp(zs(115,0,230,2,n,hs,1),"l")+zl(k,"k")}},
  alexandria:{w:44,h:110,s:()=>{
    let o=zr(0,0,44,3,"l")+zp([[2,3],[4.5,3],[3.2,7]],"g")+zp([[39.5,3],[42,3],[40.8,7]],"g")+zp([[7,3],[37,3],[34.5,62],[9.5,62]]);
    [12,26,40,52].forEach(y=>[13,20.5,28].forEach(x=>o+=zr(x,y,3,4.5,"d")));
    o+=zr(8.2,62,27.6,2,"l")+zp([[13,64],[31,64],[29.5,90],[14.5,90]])+zr(20.6,71,2.8,6,"d")+zr(20.6,81,2.8,5,"d")+zr(12,90,20,1.8,"l");
    o+=zp([[17,91.8],[27,91.8],[26,102],[18,102]])+zr(16.5,102,11,1.2,"l")+zl("M18.6,103.2V107.4M20.3,103.2V107.4M22,103.2V107.4M23.7,103.2V107.4M25.4,103.2V107.4","k");
    return o+zp([[21,103.4],[23,103.4],[22,106.6]],"g")+zp([[17.5,107.4],[26.5,107.4],[22,109.4]])+zo(22,109.7,.3,"g")}},
  mausolus:{w:40,h:45,s:()=>{
    let o=zr(0,0,40,1.5,"l")+zr(1.5,1.5,37,1.5)+zr(2.5,3,35,16)+zr(2.5,16,35,2.5,"l")+zr(17.5,3,5,6.5,"d")+zl("M2.5,7H17.5M22.5,7H37.5M2.5,11.5H37.5","k");
    o+=zr(4,19.6,32,11.4,"d")+zr(3.5,19,33,.8,"l");
    for(let i=0;i<12;i++)o+=zr(+(5+i*30/11-.55).toFixed(2),19.8,1.1,10.8,"l");
    o+=zr(3,31,34,2)+zr(3,32.2,34,.8,"l")+zp(zs(20,33,32,5,12,.66))+zr(17,40.9,6,.7,"l")+zr(15.5,41.6,9,1.6,"g");
    for(let i=0;i<4;i++){const x=14.8+i*2.4;o+=zp([[x,43.2],[x+2,43.2],[x+2,44.3],[x+1,45],[x,44.3]],"g")}
    return o}},
  colossus:{w:16,h:33,s:()=>{
    let o=zr(1.5,0,13,1.2,"l")+zr(2.5,1.2,11,1.2)+zr(3,2.4,10,7.6)+zl("M3,6H13","k")+zr(2.5,10,11,.8,"l")+zr(5.3,10.8,2.5,9)+zr(8.2,10.8,2.5,9);
    o+=zp([[4.6,19.8],[11.4,19.8],[10.8,24.4],[5.2,24.4]])+zl("M6.6,19.8L6.4,24.2M8,19.8V24.3M9.4,19.8L9.6,24.2","k")+zr(5.1,24.2,5.8,.6,"g");
    o+=zp([[5.2,24.8],[10.8,24.8],[11.2,28.6],[4.8,28.6]])+zr(4.2,28.2,7.6,1.2)+zr(7.2,29.4,1.6,.8)+zo(8,30.9,1.3);
    for(let i=0;i<7;i++){const t=(-20+i*40/3)*Math.PI/180,c=Math.cos(t),s=Math.sin(t);o+=zl(`M${(8+1.7*c).toFixed(2)},${(30.9+1.7*s).toFixed(2)}L${(8+2.1*c).toFixed(2)},${(30.9+2.1*s).toFixed(2)}`,"g")}
    return o+zp([[10.8,28.4],[11.8,27.9],[14.2,30.2],[13.4,31.2]])+zr(13.5,30.6,.8,1.3,"l")+zp([[13.1,31.8],[14.7,31.8],[13.9,33]],"g")+zp([[4.6,28.4],[5.6,28.2],[5,22],[3.8,22.4]])+zp([[4.8,28.4],[3,28],[2.6,21],[4.2,22]],"l")}},
  babylon:{w:120,h:25,s:()=>{
    let o="";
    [120,100,80,60,40].forEach((w,i)=>{
      const y=i*4.4,x0=60-w/2,n=Math.floor((w-6)/5.2);
      o+=zr(x0,y,w,3.8)+zr(x0-.6,y+3.8,w+1.2,.6,"l");
      for(let j=0;j<n;j++)o+=zl(`M${(x0+3+j*5.2).toFixed(1)},${y+.2}V${y+1.8}a1.1,1.1 0 0 0 2.2,0V${y+.2}Z`,"d");
      if(i<4)o+=zl(zb(x0+.4,x0+9.2,y+4.4),"t")+zl(zb(60+w/2-9.2,60+w/2-.4,y+4.4),"t");
      else o+=zl(zb(x0+.4,x0+w-.4,y+4.4),"t");
    });
    [48,60,72].forEach((x,i)=>o+=zr(x-.25,22,.5,2+i%2*.3,"l")+ze(x,24.1+i%2*.2,1.6,.8,"t"));
    return o}},
  artemis:{w:115,h:18,s:()=>{
    let o=zr(0,0,115,.8,"l")+zr(1.5,.8,112,.8,"l")+zr(3,1.6,109,.8,"l")+zr(5,2.4,105,9.6,"d");
    for(let i=0;i<21;i++){const x=5+i*5.25;o+=zr(+(x-.9).toFixed(2),2.4,1.8,.5,"l")+zr(+(x-.6).toFixed(2),2.9,1.2,9.1,"l")+zr(+(x-.95).toFixed(2),12,1.9,.8,"l")}
    return o+zr(3.5,12.8,108,1.4)+zr(3.5,14.2,108,1.2,"l")+zr(2.5,15.4,110,.6)+zp([[4,16],[111,16],[103,18],[12,18]])}},
  zeus:{w:8,h:12,s:()=>
    zr(0,0,8,1.1,"l")+zr(.6,1.1,6.8,.6)+zr(1.2,1.7,5.6,3.9)+zr(.9,4.2,.9,2,"l")+zr(6.2,4.2,.9,2,"l")+zr(1.4,5.6,5.2,5.6,"l")+zr(1.2,11,5.6,.6,"g")+
    zr(2.8,5.6,2.4,3.6,"iv")+zr(2.4,8.4,3.2,.9,"g")+zo(4,10,.85,"iv")+zl("M6.9,1.7V11.2","k")+zo(6.9,11.5,.5,"g")+zr(1.05,7,.5,1.3,"g")}
};
{
  const q=id=>document.getElementById(id);
  const dlg=q("panel"),body=q("panel-b");
  const AX0=-2600,AX1=new Date().getFullYear();
  const px=y=>(y-AX0)/(AX1-AX0)*100;
  const col=id=>{const s=q(id);return(s&&getComputedStyle(s).getPropertyValue("--c").trim())||"#ff7a45"};
  let mode=null;
  let szl={};
  // thanh thông tin của kỳ quan đang chọn/rê chuột ở panel So sánh quy mô
  const szs=id=>{
    const x=szl[id],c=q("sq-i");
    if(!x||!c)return;
    const t=FT[LANG],S=SZ[LANG],[b,e,k,h]=x.f;
    const life=k==="unknown"?t.unknown:`~${((k==="stands"?AX1:e)-b).toLocaleString(LANG)} ${S.yr} (${k==="stands"?t.stands:`${t[k]} ~${t.y(e)}`})`;
    c.style.setProperty("--c",col(id));
    c.innerHTML=`<div class="sq-a"><strong>${x.n}</strong><span>${x.p}</span></div><div class="sq-m"><span>${S.h}: <b>~${h} m</b></span><span>${S.s}: ${life}</span></div>`;
    body.querySelectorAll(".sq-c").forEach(n=>n.classList.toggle("on",n.dataset.id===id));
  };
  const row=(x,v,bar)=>`<li><button class="pr-i" type="button" data-id="${x.id}" style="--c:${col(x.id)}"><span class="pr-t"><span class="pr-n">${x.n}</span><span class="pr-v">${v}</span></span><span class="pr-k">${bar}</span></button></li>`;
  const draw=()=>{
    if(!mode)return;
    const t=FT[LANG];
    q("panel-t").textContent=t[mode];
    q("panel-s").textContent=t[mode+"s"];
    const list=D.map(d=>{const w=wd(d);return{id:d[0],n:w[1],p:w[3],f:FD[d[0]]}}).filter(x=>x.f);
    dlg.dataset.m=mode;
    if(mode==="tl"){
      list.sort((a,b)=>a.f[0]-b.f[0]);
      body.innerHTML=`<ol class="tl">${list.map(x=>{
        const [b,e,k]=x.f;
        const st=k==="stands"||k==="unknown"?t[k]:`${t[k]} ~${t.y(e)}`;
        return `<li class="tl-i" style="--c:${col(x.id)}"><button class="tl-c" type="button" data-id="${x.id}"><span class="tl-h"><span class="tl-p">~${t.y(b)}</span><span class="tl-l">${x.p}</span></span><span class="tl-n">${x.n}</span><span class="tl-s">${st}</span></button></li>`;
      }).join("")}</ol>`;
    }else{
      list.sort((a,b)=>b.f[3]-a.f[3]);
      const S=SZ[LANG],MX=150,SC=1.6;
      szl=Object.fromEntries(list.map(x=>[x.id,x]));
      let tot=44;
      const cs=list.map(x=>{const v=SH[x.id];tot+=Math.max(92,v.w*SC);return `<button class="sq-c" type="button" data-id="${x.id}" style="--c:${col(x.id)};--cw:${v.w}"><span class="sq-t"><span class="sq-v">~${x.f[3]} m</span><svg class="sq-s" style="--sw:${v.w};--sh:${v.h}" viewBox="0 0 ${v.w} ${v.h}" aria-hidden="true"><g transform="matrix(1 0 0 -1 0 ${v.h})">${v.s()}</g></svg></span><span class="sq-n">${x.n}</span><span class="sq-y">~${t.y(x.f[0])}</span></button>`}).join("");
      body.innerHTML=`<div class="sq" style="--s:${SC}px;--ph:calc(var(--s)*${MX})"><div class="sq-i" id="sq-i"></div><div class="sq-w"><div class="sq-p" style="min-width:${Math.ceil(tot)}px"><div class="sq-g">${[0,30,60,90,120,150].map(v=>`<i style="bottom:${v/MX*100}%"><b>${v}</b></i>`).join("")}<i class="sq-r" style="bottom:${93/MX*100}%"><span>${S.ref}</span></i></div><div class="sq-cs">${cs}</div></div></div></div>`;
      szs(list[0].id);
    }
  };
  const lab=()=>{
    const t=FT[LANG];
    ["tl","sz"].forEach(k=>{const b=q("nf-"+k);b.querySelector("span").textContent=t[k];b.setAttribute("aria-label",t[k])});
    q("panel-x").setAttribute("aria-label",t.x);
    draw();
  };
  const open=k=>{mode=k;draw();dlg.showModal();body.scrollTop=0};
  q("nf-tl").addEventListener("click",()=>open("tl"));
  q("nf-sz").addEventListener("click",()=>open("sz"));
  q("panel-x").addEventListener("click",()=>dlg.close());
  dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()}); // bấm vào nền mờ
  dlg.addEventListener("close",()=>{mode=null});
  body.addEventListener("click",e=>{
    const b=e.target.closest("[data-id]");
    if(!b)return;
    dlg.close();
    window.goWonder&&window.goWonder(b.dataset.id)||q(b.dataset.id).scrollIntoView();
  });
  body.addEventListener("pointerover",e=>{const b=mode==="sz"&&e.target.closest(".sq-c");if(b)szs(b.dataset.id)});
  body.addEventListener("focusin",e=>{const b=mode==="sz"&&e.target.closest(".sq-c");if(b)szs(b.dataset.id)});
  addEventListener("langchange",lab);
  lab();
}

// Cỡ chữ A- / A / A+: đặt --fz ở :root (css/style.css nhân vào chữ của thẻ kỳ quan và panel); lựa chọn được nhớ trong localStorage
{
  const box=document.getElementById("nav-fz");
  if(box){
    const FZ={
      vi:["Cỡ chữ","Giảm cỡ chữ","Cỡ chữ mặc định","Tăng cỡ chữ"],
      en:["Text size","Decrease text size","Default text size","Increase text size"],
      de:["Schriftgröße","Schrift verkleinern","Standard-Schriftgröße","Schrift vergrößern"],
      zh:["字号","减小字号","默认字号","增大字号"],
      es:["Tamaño del texto","Reducir texto","Tamaño de texto predeterminado","Aumentar texto"]
    };
    const btns=[...box.querySelectorAll("button[data-z]")];
    let z="1";
    try{const s=localStorage.getItem("fz");if(btns.some(b=>b.dataset.z===s))z=s}catch(e){}
    const apply=(v,save)=>{
      document.documentElement.style.setProperty("--fz",v);
      btns.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.z===v)));
      if(save)try{localStorage.setItem("fz",v)}catch(e){}
      dispatchEvent(new Event("resize")); // chiều cao thay đổi: dựng lại đường hành trình
    };
    const lab=()=>{
      const t=FZ[LANG];
      box.setAttribute("aria-label",t[0]);
      btns.forEach((b,i)=>b.setAttribute("aria-label",t[i+1]));
    };
    box.addEventListener("click",e=>{const b=e.target.closest("button[data-z]");if(b)apply(b.dataset.z,true)});
    addEventListener("langchange",lab);
    lab();
    apply(z,false);
  }
}
// Menu bên trái: bấm biểu tượng 3 gạch ở nav để mở bảng trượt từ mép trái. Gồm: Về đầu trang, 7 kỳ quan, Dòng thời gian / So sánh quy mô, đổi ngôn ngữ, cỡ chữ A- A A+; nhãn đổi theo ngôn ngữ
// Dòng thời gian, So sánh quy mô và cỡ chữ bấm thay cho nút tương ứng trên nav (dùng chung trạng thái); ngôn ngữ gọi setLang() ở i18n.js
{
  const q=id=>document.getElementById(id);
  const btn=q("nav-menu"),dlg=q("drawer"),body=q("drawer-b");
  if(btn&&dlg&&body){
    const MN={
      vi:{t:"Mục lục",s:"7 kỳ quan thế giới cổ đại",top:"Về đầu trang",x:"Đóng",m:"Mở menu",lg:"Ngôn ngữ",fz:"Cỡ chữ"},
      en:{t:"Contents",s:"The 7 Wonders of the Ancient World",top:"Back to top",x:"Close",m:"Open menu",lg:"Language",fz:"Text size"},
      de:{t:"Inhalt",s:"Die 7 Weltwunder der Antike",top:"Zum Seitenanfang",x:"Schließen",m:"Menü öffnen",lg:"Sprache",fz:"Schriftgröße"},
      zh:{t:"目录",s:"古代世界七大奇迹",top:"回到顶部",x:"关闭",m:"打开菜单",lg:"语言",fz:"字号"},
      es:{t:"Índice",s:"Las 7 maravillas del mundo antiguo",top:"Volver al inicio",x:"Cerrar",m:"Abrir menú",lg:"Idioma",fz:"Tamaño del texto"}
    };
    const ic=p=>`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
    const IC={
      home:ic(`<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10"/><path d="M10 20v-5.5h4V20"/>`),
      tl:ic(`<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/><path d="M12 7v5l3 2"/>`),
      sz:ic(`<path d="M3 3v18h18"/><path d="M8 17v-5"/><path d="M13 17V7"/><path d="M18 17v-8"/>`)
    };
    // Icon từng kỳ quan, thay số La Mã trong Mục lục
    const WI={
      giza:ic(`<path d="M2.5 20 12 4l9.5 16Z"/><path d="M7.5 12.5h9"/>`),
      babylon:ic(`<path d="M3 20h18"/><path d="M5.5 20v-4h13v4"/><path d="M8 16v-4h8v4"/><path d="M10.5 12V9h3v3"/><path d="M12 9V5"/><path d="M12 7c0-1.8 1.2-2.8 3-3.2"/>`),
      artemis:ic(`<path d="M3 9.5 12 4l9 5.5Z"/><path d="M5.5 9.5V18M9.8 9.5V18M14.2 9.5V18M18.5 9.5V18"/><path d="M3 20.5h18"/>`),
      zeus:ic(`<path d="M13.5 3 5.5 13.5H11l-1 7.5 8-10.5h-5.5Z"/>`),
      mausolus:ic(`<path d="M3 20.5h18"/><path d="M5.5 20.5V14h13v6.5"/><path d="M8 14l4-8 4 8"/><path d="M12 6V3.5"/>`),
      colossus:ic(`<path d="M7.5 21h9"/><path d="M9.5 21v-2h5v2"/><path d="M10.2 19 11 11.5h2l.8 7.5"/><circle cx="12" cy="8.6" r="1.7"/><path d="M13 11.5l3-3V5.5"/><path d="M16 5.5c-1-.8-1-2 0-3.2 1 1.2 1 2.4 0 3.2Z"/><path d="M11 11.5 9 14"/>`),
      alexandria:ic(`<path d="M6.5 21h11"/><path d="M8 21v-5.5h8V21"/><path d="M9.2 15.5V11h5.6v4.5"/><path d="M10.2 11V8h3.6v3"/><path d="M12 8V6.5"/><path d="M12 6.5c-1.2-.9-1.2-2.3 0-3.5 1.2 1.2 1.2 2.6 0 3.5Z"/><path d="M7 4.5l2 1.2M17 4.5l-2 1.2"/>`)
    };
    const nz=z=>document.querySelector(`#nav-fz [data-z="${z}"]`);
    const pz=z=>{const n=nz(z);return n?n.getAttribute("aria-pressed"):"false"};
    const syncFz=()=>body.querySelectorAll(".dr-zb").forEach(b=>b.setAttribute("aria-pressed",pz(b.dataset.z)));
    const draw=()=>{
      const t=MN[LANG],f=FT[LANG];
      q("drawer-t").textContent=t.t;
      q("drawer-s").textContent=t.s;
      q("drawer-x").setAttribute("aria-label",t.x);
      btn.setAttribute("aria-label",t.m);
      body.innerHTML=
        `<button class="dr-top" type="button" data-top>${IC.home}<span>${t.top}</span></button>`+
        `<ol class="dr">${D.map((d,i)=>{
          const w=wd(d),s=q(d[0]),c=(s&&getComputedStyle(s).getPropertyValue("--c").trim())||"#ff7a45";
          return `<li><button class="dr-i" type="button" data-id="${d[0]}" style="--c:${c}"><span class="dr-r" aria-hidden="true">${WI[d[0]]||""}</span><span class="dr-t"><span class="dr-n">${w[1]}</span><span class="dr-l">${w[3]}</span></span></button></li>`;
        }).join("")}</ol>`+
        `<div class="dr-sec dr-feats"><button class="dr-f" type="button" data-open="tl">${IC.tl}<span>${f.tl}</span></button><button class="dr-f" type="button" data-open="sz">${IC.sz}<span>${f.sz}</span></button></div>`+
        `<div class="dr-sec"><p class="dr-sl">${t.lg}</p><div class="dr-lg" role="group" aria-label="${t.lg}">${LANGS.map(([c,n])=>`<button class="dr-lb" type="button" data-l="${c}" lang="${c}" title="${n}" aria-label="${n}"${c===LANG?' aria-current="true"':""}>${c.toUpperCase()}</button>`).join("")}</div></div>`+
        `<div class="dr-sec"><p class="dr-sl">${t.fz}</p><div class="dr-fz" role="group" aria-label="${t.fz}">${[["0.9","A-"],["1","A"],["1.2","A+"]].map(([z,l])=>{const n=nz(z);return `<button class="dr-zb" type="button" data-z="${z}" aria-pressed="${pz(z)}" aria-label="${n?n.getAttribute("aria-label"):l}">${l}</button>`}).join("")}</div></div>`;
    };
    btn.addEventListener("click",()=>{syncFz();dlg.showModal();btn.setAttribute("aria-expanded","true")});
    q("drawer-x").addEventListener("click",()=>dlg.close());
    dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()}); // bấm vào nền mờ
    dlg.addEventListener("close",()=>btn.setAttribute("aria-expanded","false"));
    body.addEventListener("click",e=>{
      const g=s=>e.target.closest(s);
      const top=g("[data-top]"),op=g("[data-open]"),lg=g("[data-l]"),zb=g("[data-z]"),it=g("[data-id]");
      if(top){dlg.close();q("top").scrollIntoView()}
      else if(op){dlg.close();q("nf-"+op.dataset.open).click()}
      else if(lg){
        setLang(lg.dataset.l);
        const n=body.querySelector(`[data-l="${lg.dataset.l}"]`); // draw() đã dựng lại danh sách: trả tiêu điểm về nút vừa chọn
        if(n)n.focus();
      }else if(zb){
        const n=nz(zb.dataset.z);
        if(n)n.click();
        syncFz();
      }else if(it){dlg.close();window.goWonder&&window.goWonder(it.dataset.id)||q(it.dataset.id).scrollIntoView()}
    });
    addEventListener("langchange",draw);
    draw();
  }
}