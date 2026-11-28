// Dựng các phân cảnh kỳ quan từ data.js; ánh sáng theo con trỏ
const RN=["I","II","III","IV","V","VI","VII"];
// id:[trời trên, trời giữa, chân trời, mặt trời x, y, r, màu, đất, nhấn, có sao]
const P={
  babylon:["#0b2227","#2b6a5c","#ecc66b",1020,330,90,"#fff1c2","#08140f","#7fd6a0",1],
  artemis:["#241c4a","#b8527a","#ffd8a0",1000,420,80,"#fff3d6","#120c1c","#ff9bb0",0],
  zeus:["#150b05","#5e3410","#f0b84a",1170,300,170,"#ffd57a","#0d0703","#f5c451",0],
  mausolus:["#0a2a55","#2f7fc1","#c3e6f6",1040,200,70,"#ffffff","#0c1a2c","#6cc4ff",0],
  colossus:["#25091a","#cf4326","#ffb347",1170,420,170,"#ffd27a","#12060a","#ff8a3d",0],
  alexandria:["#040a1c","#10305c","#3f72ab",980,170,45,"#f4f1e4","#050913","#ffd36b",1]
};
const stop=(d,i)=>{
  const side=i%2?"r":"l";
  const loadAttr=i===0?`loading="eager" fetchpriority="high"`:`loading="lazy"`;
  const bgImg=d[6]
    ? `<img class="scene-bg" src="${d[6]}" alt="${d[1]}" ${loadAttr} decoding="async">`
    : "";
  const hasFg=!!d[7];
  const fgImg=hasFg
    ? `<img class="scene-fg" src="${d[7]}" alt="" loading="eager" decoding="async">`
    : "";
  const era=d[4].replace(/\s*\[(.+?)\]/,' <em class="chk">($1)</em>');
  const acc=P[d[0]]?P[d[0]][8]:"#ff7a45";
  return `<section class="scene ${side}" id="${d[0]}" tabindex="-1" aria-labelledby="h-${d[0]}" style="--c:${acc}">
    <div class="wonder-frame${hasFg?" has-fg":""}">
      ${bgImg}
      <span class="rn" aria-hidden="true">${RN[i]}</span>
      <article class="stop">
        <h3 id="h-${d[0]}">${d[1]}</h3>
        <p class="og">${d[2]}</p>
        <p class="meta-bar"><span>${d[3]}</span><span>${era}</span></p>
        <p class="desc">${d[5]}</p>
      </article>
      ${fgImg}
    </div>
  </section>`;
};

document.getElementById("stops").insertAdjacentHTML("beforeend",D.map(stop).join(""));

let ptrCard=null,ptrEv=null,ptrRaf=0;
document.addEventListener("pointermove",e=>{
  const card=e.target.closest(".stop");
  if(!card)return;
  ptrCard=card;ptrEv=e;
  if(!ptrRaf){
    ptrRaf=requestAnimationFrame(()=>{
      ptrRaf=0;
      const r=ptrCard.getBoundingClientRect();
      ptrCard.style.setProperty("--mx",((ptrEv.clientX-r.left)/r.width*100).toFixed(1)+"%");
      ptrCard.style.setProperty("--my",((ptrEv.clientY-r.top)/r.height*100).toFixed(1)+"%");
    });
  }
},{passive:true});

// Chiều sâu khi cuộn: nền phóng nhẹ theo vị trí, tiền cảnh Giza phóng nhanh hơn; khung Giza đáp xuống khi vào màn hình
if(!matchMedia("(prefers-reduced-motion:reduce)").matches){
  const frames=[...document.querySelectorAll(".wonder-frame")];
  const cl=(v,a,b)=>Math.min(b,Math.max(a,v));
  let raf=0;
  const tick=()=>{
    raf=0;
    const vh=innerHeight;
    frames.forEach(f=>{
      const r=f.getBoundingClientRect();
      if(r.bottom<-120||r.top>vh+120)return;
      const g=cl((vh-r.top)/(vh+r.height),0,1)*.1;
      f.style.setProperty("--gz",(1+g).toFixed(4));
      if(f.parentElement.id==="giza"){
        const eb=cl((vh-r.top)/(vh*.55),0,1);
        const ef=cl((vh-r.top)/(vh*.85),0,1);
        f.style.setProperty("--g-op",(.35+.65*eb).toFixed(3));
        f.style.setProperty("--g-ty",((1-eb)*48).toFixed(1)+"px");
        const nx=document.getElementById("babylon");
        const nt=nx?nx.getBoundingClientRect().top:vh;
        const xb=cl((vh-nt)/(vh*.65),0,1);
        const xf=cl((vh-nt)/(vh*.45),0,1);
        f.style.setProperty("--g-bs",((1+g)*(.85+.15*eb)*(1-.2*xb)).toFixed(4));
        f.style.setProperty("--g-fs",((1+g*1.35)*(.55+.45*ef)*(1-.4*xf)).toFixed(4));
      }
    });
  };
  const go=()=>{if(!raf)raf=requestAnimationFrame(tick)};
  addEventListener("scroll",go,{passive:true});
  addEventListener("resize",go,{passive:true});
  tick();
}

// Thanh tìm kiếm: lọc kỳ quan theo tên (không phân biệt dấu), Enter hoặc chọn kết quả để cuộn tới phân cảnh
{
  const box=document.querySelector(".nav-search");
  const inp=document.getElementById("nav-q");
  const list=document.getElementById("nav-res");
  if(box&&inp&&list){
    const fold=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d");
    const idx=D.map(d=>({id:d[0],d}));
    let shown=[],cur=-1;
    const setCur=i=>{
      cur=i;
      [...list.children].forEach((li,k)=>li.classList.toggle("is-cur",k===i));
      if(i>=0&&list.children[i]){
        const li=list.children[i];
        inp.setAttribute("aria-activedescendant",li.id);
        if(li.offsetTop<list.scrollTop)list.scrollTop=li.offsetTop;
        else if(li.offsetTop+li.offsetHeight>list.scrollTop+list.clientHeight)list.scrollTop=li.offsetTop+li.offsetHeight-list.clientHeight;
      }else inp.removeAttribute("aria-activedescendant");
    };
    const open=()=>{list.hidden=false;inp.setAttribute("aria-expanded","true")};
    const close=()=>{list.hidden=true;inp.setAttribute("aria-expanded","false");setCur(-1)};
    const draw=()=>{
      const q=fold(inp.value.trim());
      shown=idx.filter(x=>!q||fold(wa(x.d)).includes(q));
      list.innerHTML=shown.length
        ?shown.map((x,k)=>{const t=wd(x.d);return `<li role="option" id="nav-opt-${k}" data-id="${x.id}"><span>${t[1]}</span>${t[2]?`<small>${t[2]}</small>`:""}</li>`}).join("")
        :`<li class="is-empty" role="presentation">${UI[LANG].empty}</li>`;
      open();
      setCur(shown.length&&q?0:-1);
    };
    const go=id=>{
      const el=document.getElementById(id);
      if(!el)return;
      inp.value="";
      close();
      inp.blur();
      el.scrollIntoView();
    };
    inp.addEventListener("focus",draw);
    inp.addEventListener("input",draw);
    inp.addEventListener("keydown",e=>{
      if(e.key==="ArrowDown"||e.key==="ArrowUp"){
        e.preventDefault();
        if(list.hidden)draw();
        const n=shown.length;
        if(!n)return;
        setCur(e.key==="ArrowDown"?(cur+1)%n:(cur<=0?n-1:cur-1));
      }else if(e.key==="Enter"){
        if(cur>=0&&shown[cur])go(shown[cur].id);
      }else if(e.key==="Escape"){
        close();
      }
    });
    list.addEventListener("mousedown",e=>e.preventDefault());
    list.addEventListener("click",e=>{
      const li=e.target.closest("li[data-id]");
      if(li)go(li.dataset.id);
    });
    box.addEventListener("focusout",e=>{if(!box.contains(e.relatedTarget))close()});
  }
}