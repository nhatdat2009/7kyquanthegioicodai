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
      const y = milestonePts[idx].y;
      const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
      g.setAttribute("class", "route-stop");
      g.innerHTML = `<path class="route-branch" d="M ${lx.toFixed(1)} ${y.toFixed(1)} H ${ex.toFixed(1)}"></path><polygon class="st" points="0,-8 8,0 0,8 -8,0" transform="translate(${lx.toFixed(1)} ${y.toFixed(1)})"></polygon>`;
      svgEl.insertBefore(g, markerEl);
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

    const scrollRatio = scrollY / maxScroll;
    const eyeLine = scrollY + vh * (0.45 + scrollRatio * 0.48);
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