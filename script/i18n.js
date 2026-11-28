// Đa ngôn ngữ: giao diện + nội dung kỳ quan (vi gốc trong data.js); lựa chọn được nhớ trong localStorage
const LANGS=[["vi","Tiếng Việt"],["en","English"],["de","Deutsch"],["zh","中文"],["es","Español"]];
// h1a, h1b: hai dòng tiêu đề (số 7 giữ nguyên ở đầu dòng 1)
const UI={
  vi:{title:"7 kỳ quan thế giới cổ đại",desc:"Bảy kỳ quan thế giới cổ đại, lướt qua từng công trình: vị trí, thời kỳ và tình trạng hiện nay.",skip:"Đến nội dung chính",nav:"Thanh điều hướng",home:"Về đầu trang",ph:"Tìm kỳ quan...",find:"Tìm kỳ quan",res:"Kết quả tìm kiếm",empty:"Không tìm thấy kỳ quan phù hợp",h1a:"KỲ QUAN",h1b:"THẾ GIỚI CỔ ĐẠI",cta:"Bắt đầu lướt ↓",jr:"Hành trình 7 kỳ quan cổ đại",lang:"Đổi ngôn ngữ"},
  en:{title:"The 7 Wonders of the Ancient World",desc:"The seven wonders of the ancient world, one monument at a time: location, era and present-day condition.",skip:"Skip to main content",nav:"Navigation bar",home:"Back to top",ph:"Search wonders...",find:"Search wonders",res:"Search results",empty:"No matching wonder found",h1a:"WONDERS OF",h1b:"THE ANCIENT WORLD",cta:"Start scrolling ↓",jr:"Journey through the 7 ancient wonders",lang:"Change language"},
  de:{title:"Die 7 Weltwunder der Antike",desc:"Die sieben Weltwunder der Antike, Bauwerk für Bauwerk: Lage, Epoche und heutiger Zustand.",skip:"Zum Hauptinhalt springen",nav:"Navigationsleiste",home:"Zum Seitenanfang",ph:"Weltwunder suchen...",find:"Weltwunder suchen",res:"Suchergebnisse",empty:"Kein passendes Weltwunder gefunden",h1a:"WELTWUNDER",h1b:"DER ANTIKE",cta:"Jetzt scrollen ↓",jr:"Reise durch die 7 Weltwunder der Antike",lang:"Sprache ändern"},
  zh:{title:"古代世界七大奇迹",desc:"古代世界七大奇迹，逐一浏览：位置、年代与今日状况。",skip:"跳到主要内容",nav:"导航栏",home:"回到顶部",ph:"搜索奇迹...",find:"搜索奇迹",res:"搜索结果",empty:"未找到匹配的奇迹",h1a:"大奇迹",h1b:"古代世界",cta:"开始浏览 ↓",jr:"古代七大奇迹之旅",lang:"切换语言"},
  es:{title:"Las 7 maravillas del mundo antiguo",desc:"Las siete maravillas del mundo antiguo, una a una: ubicación, época y estado actual.",skip:"Saltar al contenido principal",nav:"Barra de navegación",home:"Volver al inicio",ph:"Buscar maravillas...",find:"Buscar maravillas",res:"Resultados de búsqueda",empty:"No se encontró ninguna maravilla",h1a:"MARAVILLAS",h1b:"DEL MUNDO ANTIGUO",cta:"Empieza a explorar ↓",jr:"Recorrido por las 7 maravillas antiguas",lang:"Cambiar idioma"}
};
// id:[tên, vị trí, thời kỳ, mô tả]; "[...]" trong thời kỳ là ghi chú kiểm chứng, giống data.js
const TR={
  en:{
    giza:["Great Pyramid of Giza","Giza, Egypt","around 2560 BC","Tomb of the pharaoh Khufu, built mainly of limestone. When first completed, the pyramid stood about 146 m tall."],
    babylon:["Hanging Gardens of Babylon","Babylon, in present-day Iraq","around the 6th century BC [unverified]","Lush terraces of greenery said to have been built in the arid land of Mesopotamia, like an oasis in the sky."],
    artemis:["Temple of Artemis at Ephesus","Ephesus, in present-day Turkey","around the 6th century BC, later rebuilt [unverified]","A massive marble temple with a forest of great stone columns, a prominent centre of pilgrimage and religion in Asia Minor."],
    zeus:["Statue of Zeus at Olympia","Olympia, Greece","around 435 BC","A colossal seated statue by the sculptor Phidias, made of ivory, gold and ebony and placed inside the Temple of Zeus."],
    mausolus:["Mausoleum at Halicarnassus","Halicarnassus, now Bodrum, Turkey","around the mid-4th century BC","A grand tomb combining Greek, Egyptian and Persian architecture, built for the satrap Mausolus."],
    colossus:["Colossus of Rhodes","island of Rhodes, Greece","early 3rd century BC","A giant bronze statue honouring the sun god Helios, raised after the people of Rhodes repelled a siege."],
    alexandria:["Lighthouse of Alexandria (Pharos)","Alexandria, Egypt","around the 3rd century BC","A tall guiding tower on the island of Pharos that helped ships reach port safely in the Mediterranean Sea."]
  },
  de:{
    giza:["Cheops-Pyramide von Gizeh","Gizeh, Ägypten","um 2560 v. Chr.","Grabmal des Pharaos Cheops (Chufu), überwiegend aus Kalkstein errichtet. Bei ihrer Fertigstellung war die Pyramide etwa 146 m hoch."],
    babylon:["Hängende Gärten von Babylon","Babylon, im heutigen Irak","um das 6. Jahrhundert v. Chr. [nicht gesichert]","Üppig grüne Terrassen, die der Überlieferung nach im trockenen Mesopotamien angelegt wurden, wie eine Oase in der Höhe."],
    artemis:["Artemistempel von Ephesos","Ephesos, in der heutigen Türkei","um das 6. Jahrhundert v. Chr., später wieder aufgebaut [nicht gesichert]","Ein gewaltiger Marmortempel mit einem Wald aus mächtigen Steinsäulen, ein bedeutendes Pilger- und Religionszentrum Kleinasiens."],
    zeus:["Zeus-Statue von Olympia","Olympia, Griechenland","um 435 v. Chr.","Kolossale Sitzstatue des Bildhauers Phidias aus Elfenbein, Gold und Ebenholz, aufgestellt im Zeustempel."],
    mausolus:["Mausoleum von Halikarnassos","Halikarnassos, heute Bodrum, Türkei","um die Mitte des 4. Jahrhunderts v. Chr.","Monumentales Grabmal, das griechische, ägyptische und persische Baukunst vereint, errichtet für den Satrapen Mausolos."],
    colossus:["Koloss von Rhodos","Insel Rhodos, Griechenland","Anfang des 3. Jahrhunderts v. Chr.","Gewaltige Bronzestatue zu Ehren des Sonnengottes Helios, errichtet, nachdem die Rhodier eine Belagerung abgewehrt hatten."],
    alexandria:["Leuchtturm von Alexandria (Pharos)","Alexandria, Ägypten","um das 3. Jahrhundert v. Chr.","Hoher Leitturm auf der Insel Pharos, der Schiffen im Mittelmeer half, sicher in den Hafen zu gelangen."]
  },
  zh:{
    giza:["吉萨大金字塔","埃及，吉萨","约公元前2560年","法老胡夫的陵墓，主要以石灰岩建成。刚建成时，金字塔高约146米。"],
    babylon:["巴比伦空中花园","巴比伦，今属伊拉克","约公元前6世纪 [待考证]","相传建于干旱的美索不达米亚，层层绿意盎然的梯台宛如高空中的绿洲。"],
    artemis:["以弗所阿尔忒弥斯神庙","以弗所，今属土耳其","约公元前6世纪，后曾重建 [待考证]","宏伟的大理石神庙，矗立着林立的巨大石柱，是小亚细亚地区著名的朝圣与宗教中心。"],
    zeus:["奥林匹亚宙斯神像","奥林匹亚，希腊","约公元前435年","雕刻家菲迪亚斯以象牙、黄金和乌木制成的巨型坐像，安放于宙斯神庙之内。"],
    mausolus:["哈利卡纳苏斯的摩索拉斯陵墓","哈利卡纳苏斯，今土耳其博德鲁姆","约公元前4世纪中叶","融合希腊、埃及与波斯建筑风格的宏伟陵墓，为总督摩索拉斯而建。"],
    colossus:["罗得岛太阳神巨像","罗得岛，希腊","公元前3世纪初","为纪念罗得岛人击退围攻而建的巨型青铜像，用以礼赞太阳神赫利俄斯。"],
    alexandria:["亚历山大灯塔（法罗斯灯塔）","亚历山大，埃及","约公元前3世纪","矗立在法罗斯岛上的高大导航塔，帮助地中海上的船只安全靠港。"]
  },
  es:{
    giza:["Gran Pirámide de Guiza","Guiza, Egipto","hacia 2560 a. C.","Tumba del faraón Keops (Jufu), construida principalmente con piedra caliza. Cuando se terminó, la pirámide medía unos 146 m de altura."],
    babylon:["Jardines Colgantes de Babilonia","Babilonia, en el actual Irak","hacia el siglo VI a. C. [por verificar]","Terrazas de frondosa vegetación que, según la tradición, se levantaron en la árida Mesopotamia como un oasis en las alturas."],
    artemis:["Templo de Artemisa en Éfeso","Éfeso, en la actual Turquía","hacia el siglo VI a. C., reconstruido después [por verificar]","Imponente templo de mármol con un bosque de grandes columnas de piedra, destacado centro de peregrinación y religión de Asia Menor."],
    zeus:["Estatua de Zeus en Olimpia","Olimpia, Grecia","hacia 435 a. C.","Colosal estatua sedente del escultor Fidias, hecha de marfil, oro y ébano, y colocada en el interior del templo de Zeus."],
    mausolus:["Mausoleo de Halicarnaso","Halicarnaso, hoy Bodrum, Turquía","hacia mediados del siglo IV a. C.","Majestuosa tumba que combina arquitectura griega, egipcia y persa, construida para el sátrapa Mausolo."],
    colossus:["Coloso de Rodas","isla de Rodas, Grecia","principios del siglo III a. C.","Gigantesca estatua de bronce en honor al dios del Sol, Helios, erigida tras rechazar los rodios un asedio."],
    alexandria:["Faro de Alejandría (Faros)","Alejandría, Egipto","hacia el siglo III a. C.","Alta torre guía en la isla de Faros que ayudaba a los barcos a llegar a puerto con seguridad en el Mediterráneo."]
  }
};
let LANG="vi";
try{const s=localStorage.getItem("lang");if(UI[s])LANG=s}catch(e){}

// Bản dịch của một kỳ quan, cùng cấu trúc với data.js; tiếng Anh bỏ dòng tên phụ vì đã là tên tiếng Anh
const wd=(d,l=LANG)=>{
  const t=TR[l]&&TR[l][d[0]];
  return t?[d[0],t[0],l==="en"?"":d[2],t[1],t[2],t[3],d[6],d[7]]:d;
};
// Tên + vị trí ở mọi ngôn ngữ, để thanh tìm kiếm khớp bất kể đang chọn ngôn ngữ nào
const wa=d=>LANGS.map(([c])=>wd(d,c).slice(1,4).join(" ")).join(" ");

const setLang=l=>{
  LANG=l;
  try{localStorage.setItem("lang",l)}catch(e){}
  const u=UI[l],q=s=>document.querySelector(s);
  document.documentElement.lang=l;
  document.title=u.title;
  q('meta[name="description"]').content=u.desc;
  q(".skip").textContent=u.skip;
  q("#site-nav").setAttribute("aria-label",u.nav);
  q(".nav-home").setAttribute("aria-label",u.home);
  q("#nav-q").placeholder=u.ph;
  q("#nav-q").setAttribute("aria-label",u.find);
  q("#nav-res").setAttribute("aria-label",u.res);
  q("#h1a").textContent=u.h1a;
  q("#h1b").textContent=u.h1b;
  q("#hero-cta").textContent=u.cta;
  q("#hanh-trinh").setAttribute("aria-label",u.jr);
  q(".nl-cur").textContent=l.toUpperCase();
  q("#nav-lang-btn").setAttribute("aria-label",u.lang+": "+l.toUpperCase());
  document.querySelectorAll("#nav-lang-list button").forEach(b=>b.dataset.l===l?b.setAttribute("aria-current","true"):b.removeAttribute("aria-current"));
  D.forEach(d=>{
    const s=document.getElementById(d[0]),t=wd(d);
    if(!s)return;
    s.querySelector("h3").textContent=t[1];
    const og=s.querySelector(".og");
    og.textContent=t[2];
    og.hidden=!t[2];
    const m=s.querySelectorAll(".meta-bar>span");
    m[0].textContent=t[3];
    m[1].innerHTML=t[4].replace(/\s*\[(.+?)\]/,' <em class="chk">($1)</em>');
    s.querySelector(".desc").textContent=t[5];
    const im=s.querySelector(".scene-bg");
    if(im)im.alt=t[1];
  });
  dispatchEvent(new Event("resize")); // chiều cao thay đổi: dựng lại đường hành trình
  dispatchEvent(new Event("langchange")); // để panel Dòng thời gian / So sánh quy mô vẽ lại
};

// Nút đổi ngôn ngữ: mở/đóng danh sách, chọn ngôn ngữ
{
  const box=document.getElementById("nav-lang");
  const btn=document.getElementById("nav-lang-btn");
  const list=document.getElementById("nav-lang-list");
  if(box&&btn&&list){
    const show=o=>{list.hidden=!o;btn.setAttribute("aria-expanded",o)};
    btn.addEventListener("click",()=>show(list.hidden));
    list.addEventListener("mousedown",e=>e.preventDefault());
    list.addEventListener("click",e=>{
      const b=e.target.closest("button[data-l]");
      if(!b)return;
      setLang(b.dataset.l);
      show(false);
      btn.focus();
    });
    box.addEventListener("keydown",e=>{if(e.key==="Escape"&&!list.hidden){show(false);btn.focus()}});
    box.addEventListener("focusout",e=>{if(!box.contains(e.relatedTarget))show(false)});
    document.addEventListener("pointerdown",e=>{if(!box.contains(e.target))show(false)});
    setLang(LANG);
  }
}
