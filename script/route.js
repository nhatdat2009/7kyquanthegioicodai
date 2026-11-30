// Đường hành trình, điểm đánh dấu và hiệu ứng tàn tro khi cuộn qua các phân cảnh
(() => {
  const mainEl = document.getElementById("top");
  const ctaEl = document.getElementById("hero-cta");
  const svgEl = document.getElementById("route-svg");
  const glowEl = document.getElementById("route-glow");
  const fillEl = document.getElementById("route-fill");
  const markerEl = document.getElementById("route-marker");
  const ashCanvas = document.getElementById("ash-canvas");
  const ashCtx = ashCanvas.getContext("2d");
  const scenes = Array.from(document.querySelectorAll(".scene"));

  let totalLen = 1;
  let routeStartY = 0;
  let routeEndY = 1;
  let nodeElements = [];
  let rafId = 0;

  let ashes = [];
  let prevMarkerX = null;
  let prevMarkerY = null;
  let ashLoopActive = false;
  const ashSpr = document.createElement("canvas");
  ashSpr.width = ashSpr.height = 24;
  {
    const sx = ashSpr.getContext("2d"), sg = sx.createRadialGradient(12, 12, 0, 12, 12, 12);
    sg.addColorStop(0, "rgba(255,255,255,1)");
    sg.addColorStop(.3, "rgba(255,255,255,.85)");
    sg.addColorStop(1, "rgba(255,255,255,0)");
    sx.fillStyle = sg;
    sx.fillRect(0, 0, 24, 24);
  }

  function resizeAshCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = mainEl.clientWidth || 1;
    const h = window.innerHeight || 1;
    ashCanvas.width = w * dpr;
    ashCanvas.height = h * dpr;
    ashCanvas.style.width = w + "px";
    ashCanvas.style.height = h + "px";
    ashCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawnAsh(x, y, dx, dy, speed) {
    const count = Math.min(8, Math.max(2, Math.floor(speed * 0.45)));
    for (let i = 0; i < count; i++) {
      const spreadX = (Math.random() - 0.5) * 14;
      const spreadY = (Math.random() - 0.5) * 14;
      ashes.push({
        x: x + spreadX * 0.5,
        y: y + spreadY * 0.5,
        vx: (Math.random() - 0.5) * 0.65 - dx * 0.03,
        vy: -0.25 - Math.random() * 0.55 - dy * 0.03,
        size: 0.9 + Math.random() * 2.1,
        alpha: 0.45 + Math.random() * 0.55,
        decay: 0.008 + Math.random() * 0.012,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.04 + Math.random() * 0.05,
        rot: Math.random() * Math.PI,
        rotSpeed: (Math.random() - 0.5) * 0.08
      });
    }
    if (ashes.length > 260) {
      ashes.splice(0, ashes.length - 260);
    }
    if (!ashLoopActive) {
      ashLoopActive = true;
      requestAnimationFrame(renderAshes);
    }
  }

  function renderAshes() {
    const w = mainEl.clientWidth || 1;
    const vh = window.innerHeight || 1;
    const sy = window.scrollY || 0;
    ashCtx.clearRect(0, 0, w, vh);

    for (let i = ashes.length - 1; i >= 0; i--) {
      const p = ashes[i];
      p.wobble += p.wobbleSpeed;
      p.x += p.vx + Math.sin(p.wobble) * 0.35;
      p.y += p.vy;
      p.alpha -= p.decay;

      if (p.alpha <= 0.01) {
        ashes.splice(i, 1);
        continue;
      }

      const y = p.y - sy, s = p.size * 2.6;
      if (y < -s || y > vh + s) continue;
      ashCtx.globalAlpha = p.alpha;
      ashCtx.drawImage(ashSpr, p.x - s, y - s, s * 2, s * 2);
    }
    ashCtx.globalAlpha = 1;

    if (ashes.length > 0) {
      requestAnimationFrame(renderAshes);
    } else {
      ashLoopActive = false;
    }
  }

  // Icon từng kỳ quan (khung 24x24, cùng bộ icon với Mục lục trong features.js)
  const WONDER_ICONS = {
    giza: `<path d="M2.5 20 12 4l9.5 16Z"/><path d="M7.5 12.5h9"/>`,
    babylon: `<path d="M3 20h18"/><path d="M5.5 20v-4h13v4"/><path d="M8 16v-4h8v4"/><path d="M10.5 12V9h3v3"/><path d="M12 9V5"/><path d="M12 7c0-1.8 1.2-2.8 3-3.2"/>`,
    artemis: `<path d="M3 9.5 12 4l9 5.5Z"/><path d="M5.5 9.5V18M9.8 9.5V18M14.2 9.5V18M18.5 9.5V18"/><path d="M3 20.5h18"/>`,
    zeus: `<path d="M13.5 3 5.5 13.5H11l-1 7.5 8-10.5h-5.5Z"/>`,
    mausolus: `<path d="M3 20.5h18"/><path d="M5.5 20.5V14h13v6.5"/><path d="M8 14l4-8 4 8"/><path d="M12 6V3.5"/>`,
    colossus: `<path d="M7.5 21h9"/><path d="M9.5 21v-2h5v2"/><path d="M10.2 19 11 11.5h2l.8 7.5"/><circle cx="12" cy="8.6" r="1.7"/><path d="M13 11.5l3-3V5.5"/><path d="M16 5.5c-1-.8-1-2 0-3.2 1 1.2 1 2.4 0 3.2Z"/><path d="M11 11.5 9 14"/>`,
    alexandria: `<path d="M6.5 21h11"/><path d="M8 21v-5.5h8V21"/><path d="M9.2 15.5V11h5.6v4.5"/><path d="M10.2 11V8h3.6v3"/><path d="M12 8V6.5"/><path d="M12 6.5c-1.2-.9-1.2-2.3 0-3.5 1.2 1.2 1.2 2.6 0 3.5Z"/><path d="M7 4.5l2 1.2M17 4.5l-2 1.2"/>`
  };

  // Tab "Thông tin chi tiết" hiện khi rê chuột vào hình tròn trên route
  const TIP = { vi: "Thông tin chi tiết", en: "Details", de: "Details", zh: "详细信息", es: "Información detallada" };
  const tipEl = document.createElement("div");
  tipEl.className = "route-tip";
  tipEl.setAttribute("role", "tooltip");
  document.body.appendChild(tipEl);
  let tipNode = null;

  function placeTip() {
    if (!tipNode) return;
    const r = tipNode.getBoundingClientRect();
    const w = tipEl.offsetWidth;
    const left = r.right + 12 + w > window.innerWidth - 8 ? r.left - 12 - w : r.right + 12;
    tipEl.style.left = Math.max(8, left) + "px";
    tipEl.style.top = (r.top + r.height / 2) + "px";
  }

  svgEl.addEventListener("pointerover", e => {
    const n = e.target.closest(".route-node");
    if (!n) return;
    tipNode = n;
    tipEl.textContent = TIP[typeof LANG === "string" ? LANG : "vi"] || TIP.vi;
    tipEl.style.setProperty("--c", n.parentNode.style.getPropertyValue("--c"));
    placeTip();
    tipEl.classList.add("is-on");
  });
  svgEl.addEventListener("pointerout", e => {
    if (!e.target.closest(".route-node")) return;
    tipNode = null;
    tipEl.classList.remove("is-on");
  });
  window.addEventListener("scroll", placeTip, { passive: true });

  // Bấm "Bắt đầu lướt": cuộn để điểm đánh dấu (luôn ở giữa màn hình) dừng đúng tâm hình tròn của kỳ quan đầu tiên
  if (ctaEl) {
    ctaEl.addEventListener("click", () => {
      if (!nodeElements.length) return;
      const vh = window.innerHeight || 1;
      const nodeY = mainEl.getBoundingClientRect().top + (window.scrollY || 0) + nodeElements[0].y;
      window.scrollTo(0, Math.max(0, nodeY - vh * 0.5));
    });
  }

  // Đang đứng tại một logo tròn: lướt nhẹ (lăn chuột / vuốt) thì route tự chuyển sang logo của kỳ quan kế tiếp hoặc trước đó
  const snapReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  let snapLock = false, snapIdle = 0, snapFail = 0, lastWheel = 0, touchY = null, touchDone = false;

  function snapPoints() {
    const vh = window.innerHeight || 1;
    const max = Math.max(0, document.documentElement.scrollHeight - vh);
    const base = mainEl.getBoundingClientRect().top + (window.scrollY || 0);
    const pts = [];
    nodeElements.forEach(n => {
      const y = Math.min(max, Math.max(0, Math.round(base + n.y - vh * 0.5)));
      if (!pts.length || y - pts[pts.length - 1] > 4) pts.push(y);
    });
    return pts;
  }

  // Trả về vị trí cuộn của logo kế tiếp theo hướng dir (1 xuống, -1 lên); null nếu không đứng tại logo nào hoặc không còn logo kế tiếp
  function snapTarget(dir) {
    const pts = snapPoints(), sy = window.scrollY || 0;
    const i = pts.findIndex(y => Math.abs(y - sy) <= 60);
    if (i < 0) return null;
    const t = pts[i + dir];
    return t === undefined ? null : t;
  }

  function snapRelease() {
    snapLock = false;
    clearTimeout(snapFail);
  }

  // Lướt có easing, chậm hơn cuộn smooth mặc định của trình duyệt để thấy rõ chuyển động giữa 2 logo
  let snapRaf = 0;
  function snapGo(y) {
    snapLock = true;
    clearTimeout(snapFail);
    snapFail = setTimeout(snapRelease, 2400);
    cancelAnimationFrame(snapRaf);
    const y0 = window.scrollY || 0, dist = y - y0;
    if (snapReduce.matches || !dist) { window.scrollTo({ top: y, behavior: "instant" }); return; }
    const dur = Math.min(1500, Math.max(800, Math.abs(dist) * 1.3)), t0 = performance.now();
    const step = now => {
      const k = Math.min(1, (now - t0) / dur);
      window.scrollTo({ top: y0 + dist * (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2), behavior: "instant" });
      if (k < 1) snapRaf = requestAnimationFrame(step);
      else snapRelease();
    };
    snapRaf = requestAnimationFrame(step);
  }

  // Nhảy tới kỳ quan: cuộn để điểm đánh dấu (giữa màn hình) dừng đúng tâm logo tròn; trả false nếu chưa có route
  window.goWonder = id => {
    const i = scenes.findIndex(s => s.id === id);
    if (i < 0 || !nodeElements[i]) return false;
    const vh = window.innerHeight || 1;
    const max = Math.max(0, document.documentElement.scrollHeight - vh);
    const base = mainEl.getBoundingClientRect().top + (window.scrollY || 0);
    window.scrollTo(0, Math.min(max, Math.max(0, Math.round(base + nodeElements[i].y - vh * 0.5))));
    return true;
  };

  const snapSkip = t => !!(t && t.closest && t.closest("dialog,.nav-res"));

  window.addEventListener("wheel", e => {
    const fresh = e.timeStamp - lastWheel > 110; // cử chỉ lăn mới (không phải quán tính của lần trước)
    lastWheel = e.timeStamp;
    if (e.ctrlKey || !e.deltaY || Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
    if (document.querySelector("dialog[open]") || snapSkip(e.target)) return;
    if (snapLock) { e.preventDefault(); return; }
    const t = snapTarget(e.deltaY > 0 ? 1 : -1);
    if (t === null) return;
    e.preventDefault();
    if (fresh) snapGo(t);
  }, { passive: false });

  window.addEventListener("touchstart", e => {
    touchY = e.touches.length === 1 && !snapSkip(e.target) ? e.touches[0].clientY : null;
    touchDone = false;
  }, { passive: true });

  window.addEventListener("touchmove", e => {
    if (touchY === null || document.querySelector("dialog[open]")) return;
    if (snapLock || touchDone) { if (e.cancelable) e.preventDefault(); return; }
    const dy = touchY - e.touches[0].clientY;
    if (Math.abs(dy) < 6) return;
    const t = snapTarget(dy > 0 ? 1 : -1);
    if (t === null) return;
    touchDone = true;
    if (e.cancelable) e.preventDefault();
    snapGo(t);
  }, { passive: false });

  window.addEventListener("scroll", () => {
    if (!snapLock) return;
    clearTimeout(snapIdle);
    snapIdle = setTimeout(snapRelease, 140);
  }, { passive: true });

  function buildPath() {
    const mRect = mainEl.getBoundingClientRect();
    const w = mainEl.clientWidth || 1;
    const h = mainEl.scrollHeight || 1;
    svgEl.setAttribute("viewBox", `0 0 ${w} ${h}`);
    svgEl.style.width = w + "px";
    svgEl.style.height = h + "px";
    resizeAshCanvas();

    const isMobile = w <= 760;
    let startX = w / 2;
    let startY = 300;
    if (ctaEl) {
      const cRect = ctaEl.getBoundingClientRect();
      startX = (cRect.left + cRect.width * 0.5) - mRect.left;
      startY = (cRect.bottom - mRect.top);
    }
    const rightLaneX = startX;
    const leftLaneX = startX;
    routeStartY = startY;
    routeEndY = h - 8;

    const pts = [{ x: startX, y: startY }];
    const milestonePts = [];

    scenes.forEach((sc, idx) => {
      const r = sc.getBoundingClientRect();
      const top = r.top - mRect.top;
      const bottom = r.bottom - mRect.top;
      const midY = top + r.height * 0.5;
      const isRightFrame = sc.classList.contains("r");

      const currentLaneX = isRightFrame ? leftLaneX : rightLaneX;

      if (idx === 0) {
        const entryY = Math.max(startY + 24, top);
        if (Math.abs(startX - currentLaneX) > 4) {
          pts.push({ x: startX, y: entryY });
          pts.push({ x: currentLaneX, y: entryY });
        } else {
          pts.push({ x: currentLaneX, y: entryY });
        }
      }

      milestonePts.push({ x: currentLaneX, y: midY });
      pts.push({ x: currentLaneX, y: bottom });

      if (idx < scenes.length - 1) {
        const nextIsRightFrame = scenes[idx + 1].classList.contains("r");
        const nextLaneX = nextIsRightFrame ? leftLaneX : rightLaneX;
        if (Math.abs(nextLaneX - currentLaneX) > 4) {
          pts.push({ x: nextLaneX, y: bottom });
        }
      } else {
        pts.push({ x: currentLaneX, y: routeEndY });
      }
    });

    // Trạm dừng: nhánh nối từ đường hành trình tới khung của từng kỳ quan
    svgEl.querySelectorAll(".route-stop").forEach(n => n.remove());
    nodeElements = [];
    scenes.forEach((sc, idx) => {
      const fr = sc.querySelector(".wonder-frame");
      if (!fr) return;
      const isR = sc.classList.contains("r");
      const lx = isR ? leftLaneX : rightLaneX;
      const ex = isR ? fr.offsetLeft : fr.offsetLeft + fr.offsetWidth;
      const y = milestonePts[idx].y - 38; // dời lên 38px so với tâm phân cảnh để trùng tâm route
      const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
      g.setAttribute("class", "route-stop");
      g.style.setProperty("--c", sc.style.getPropertyValue("--c").trim() || "#ff7a45");
      const nr = isMobile ? 15 : 24; // bán kính hình tròn
      const ik = nr * 1.1 / 24; // icon gốc 24x24, thu phóng theo hình tròn
      g.innerHTML = `<path class="route-branch" d="M ${lx.toFixed(1)} ${y.toFixed(1)} H ${ex.toFixed(1)}"></path><polygon class="st" points="0,-8 8,0 0,8 -8,0" transform="translate(${lx.toFixed(1)} ${y.toFixed(1)})"></polygon><circle class="route-node" cx="${lx.toFixed(1)}" cy="${y.toFixed(1)}" r="${nr}"></circle><g class="route-ico" transform="translate(${lx.toFixed(1)} ${y.toFixed(1)}) scale(${ik.toFixed(3)}) translate(-12 -12)">${WONDER_ICONS[sc.id] || ""}</g>`;
      svgEl.appendChild(g); // nằm trên điểm đánh dấu để icon không bị che
      nodeElements.push({ y, el: g });
    });

    if (pts.length < 2) return;

    let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    const radius = isMobile ? 12 : 24;

    for (let i = 1; i < pts.length - 1; i++) {
      const p0 = pts[i - 1];
      const p1 = pts[i];
      const p2 = pts[i + 1];

      const v1x = p1.x - p0.x;
      const v1y = p1.y - p0.y;
      const v2x = p2.x - p1.x;
      const v2y = p2.y - p1.y;

      const len1 = Math.hypot(v1x, v1y) || 1;
      const len2 = Math.hypot(v2x, v2y) || 1;
      const r1 = Math.min(radius, len1 * 0.45);
      const r2 = Math.min(radius, len2 * 0.45);

      const qStartX = p1.x - (v1x / len1) * r1;
      const qStartY = p1.y - (v1y / len1) * r1;
      const qEndX = p1.x + (v2x / len2) * r2;
      const qEndY = p1.y + (v2y / len2) * r2;

      d += ` L ${qStartX.toFixed(1)} ${qStartY.toFixed(1)} Q ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} ${qEndX.toFixed(1)} ${qEndY.toFixed(1)}`;
    }

    const last = pts[pts.length - 1];
    d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;

    glowEl.setAttribute("d", d);
    fillEl.setAttribute("d", d);

    totalLen = Math.max(1, fillEl.getTotalLength());
    glowEl.style.strokeDasharray = `${totalLen}`;
    glowEl.style.strokeDashoffset = `${totalLen}`;
    fillEl.style.strokeDasharray = `${totalLen}`;
    fillEl.style.strokeDashoffset = `${totalLen}`;
  }

  function updateProgress() {
    rafId = 0;
    const vh = window.innerHeight || 1;
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);

    // Điểm đánh dấu luôn ở giữa màn hình; chỉ đoạn cuối trang mới trượt xuống để chạm cuối đường
    const need = routeEndY - (maxScroll + vh * 0.5);
    const ramp = Math.min(vh, maxScroll);
    const t = Math.min(1, Math.max(0, (scrollY - (maxScroll - ramp)) / ramp));
    const eyeLine = scrollY + vh * 0.5 + Math.max(0, need) * t * t * (3 - 2 * t);
    const rawP = (eyeLine - routeStartY) / Math.max(1, routeEndY - routeStartY);
    const p = Math.min(1, Math.max(0, rawP));

    const drawnLen = p * totalLen;
    const dashOffset = Math.max(0, totalLen - drawnLen);
    glowEl.style.strokeDashoffset = `${dashOffset}`;
    fillEl.style.strokeDashoffset = `${dashOffset}`;

    // Đuôi đường mờ dần theo mép trên màn hình (overlay cao bằng cả trang nên mask phải đi theo vị trí cuộn)
    const vTop = -mainEl.getBoundingClientRect().top;
    const fadeMask = `linear-gradient(to bottom, transparent ${vTop.toFixed(0)}px, rgba(0,0,0,.15) ${(vTop + vh * 0.18).toFixed(0)}px, #000 ${(vTop + vh * 0.42).toFixed(0)}px, #000 100%)`;
    svgEl.style.webkitMaskImage = fadeMask;
    svgEl.style.maskImage = fadeMask;

    if (markerEl && typeof fillEl.getPointAtLength === "function") {
      const currDist = Math.min(totalLen, drawnLen);
      const pt = fillEl.getPointAtLength(currDist);
      const ptAhead = fillEl.getPointAtLength(Math.min(totalLen, currDist + 2));
      const dx = ptAhead.x - pt.x;
      const dy = ptAhead.y - pt.y;
      const angleDeg = (Math.hypot(dx, dy) > 0.05)
        ? (Math.atan2(dy, dx) * 180 / Math.PI)
        : 90;

      markerEl.setAttribute("transform", `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)}) rotate(${angleDeg.toFixed(1)})`);

      if (prevMarkerX !== null && prevMarkerY !== null) {
        const moveDx = pt.x - prevMarkerX;
        const moveDy = pt.y - prevMarkerY;
        const moveDist = Math.hypot(moveDx, moveDy);
        if (moveDist > 1.2) {
          spawnAsh(pt.x, pt.y, moveDx, moveDy, moveDist);
        }
      }
      prevMarkerX = pt.x;
      prevMarkerY = pt.y;

      for (let i = 0; i < nodeElements.length; i++) {
        if (pt.y >= nodeElements[i].y - 6) {
          nodeElements[i].el.classList.add("is-active");
        } else {
          nodeElements[i].el.classList.remove("is-active");
        }
      }
    }
  }

  function onResize() {
    buildPath();
    updateProgress();
  }

  function schedule() {
    if (!rafId) rafId = requestAnimationFrame(updateProgress);
  }

  window.addEventListener("scroll", schedule, { passive: true });
  let rzT = 0;
  window.addEventListener("resize", () => { clearTimeout(rzT); rzT = setTimeout(onResize, 120); }, { passive: true });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(onResize);
  }
  setTimeout(onResize, 1100);
  onResize();
})();