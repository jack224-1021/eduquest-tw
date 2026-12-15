/**
 * 6 大互動數學視覺實驗室（融合 Mathigon 與 Brilliant 動手探索理念）
 * 全純 SVG/JS 零依賴，支援即時拖曳滑桿與互動按鈕操作
 */
window.MathLabs = (function () {
  function gcd(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b) {
      const t = b;
      b = a % b;
      a = t;
    }
    return a || 1;
  }

  function lcm(a, b) {
    return (a * b) / gcd(a, b);
  }

  function buildPizzaSVG(num, den, color, cx, cy, r) {
    let parts = "";
    for (let i = 0; i < den; i++) {
      const a1 = (i / den) * Math.PI * 2 - Math.PI / 2;
      const a2 = ((i + 1) / den) * Math.PI * 2 - Math.PI / 2;
      const x1 = cx + r * Math.cos(a1);
      const y1 = cy + r * Math.sin(a1);
      const x2 = cx + r * Math.cos(a2);
      const y2 = cy + r * Math.sin(a2);
      const largeArc = 1 / den > 0.5 ? 1 : 0;
      const fill = i < num ? color : "#f1f5f9";
      if (den === 1) {
        parts += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="#1e293b" stroke-width="2" />`;
      } else {
        parts += `<path d="M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${fill}" stroke="#1e293b" stroke-width="2" />`;
      }
    }
    return parts;
  }

  // 1. 國小：分數披薩與通分
  function renderFractionLab(container) {
    let n1 = 1, d1 = 2, n2 = 1, d2 = 3;
    container.innerHTML = `
      <div class="lab-grid">
        <div class="lab-controls">
          <h3>🍕 分數披薩與通分實驗室（國小銜接）</h3>
          <div class="lab-formula-banner" id="fracBanner"></div>
          <div class="control-group">
            <label><span>藍莓披薩 A：分子 <strong id="vN1">1</strong> / 分母 <strong id="vD1">2</strong></span></label>
            <input type="range" id="rN1" min="1" max="8" value="1" />
            <input type="range" id="rD1" min="2" max="8" value="2" />
          </div>
          <div class="control-group">
            <label><span>起司披薩 B：分子 <strong id="vN2">1</strong> / 分母 <strong id="vD2">3</strong></span></label>
            <input type="range" id="rN2" min="1" max="8" value="1" />
            <input type="range" id="rD2" min="2" max="8" value="3" />
          </div>
          <p class="muted-text">💡 觀察：分母不同時切塊大小不同，通分就是把兩塊披薩都切成相同等份，再相加！</p>
        </div>
        <div class="lab-canvas-wrap">
          <svg id="fracSvg" viewBox="0 0 460 260" width="460" height="260"></svg>
        </div>
      </div>
    `;

    function update() {
      d1 = +container.querySelector("#rD1").value;
      n1 = Math.min(+container.querySelector("#rN1").value, d1);
      container.querySelector("#rN1").max = d1;
      container.querySelector("#rN1").value = n1;

      d2 = +container.querySelector("#rD2").value;
      n2 = Math.min(+container.querySelector("#rN2").value, d2);
      container.querySelector("#rN2").max = d2;
      container.querySelector("#rN2").value = n2;

      container.querySelector("#vN1").textContent = n1;
      container.querySelector("#vD1").textContent = d1;
      container.querySelector("#vN2").textContent = n2;
      container.querySelector("#vD2").textContent = d2;

      const commonD = lcm(d1, d2);
      const cn1 = n1 * (commonD / d1);
      const cn2 = n2 * (commonD / d2);
      const sumN = cn1 + cn2;
      const g = gcd(sumN, commonD);
      const simpN = sumN / g;
      const simpD = commonD / g;

      container.querySelector("#fracBanner").innerHTML =
        `通分計算：${n1}/${d1} ＋ ${n2}/${d2} ＝ ${cn1}/${commonD} ＋ ${cn2}/${commonD} ＝ <span style="color:#0d9488">${simpN}/${simpD}</span>（約 ${(sumN / commonD).toFixed(2)} 個披薩）`;

      const svg = container.querySelector("#fracSvg");
      svg.innerHTML = `
        ${buildPizzaSVG(n1, d1, "#60a5fa", 115, 118, 78)}
        <text x="115" y="226" text-anchor="middle" font-size="16" font-weight="bold" fill="#1e3a8a">${n1}/${d1} ＝ ${cn1}/${commonD}</text>
        <text x="230" y="128" text-anchor="middle" font-size="30" font-weight="bold" fill="#0f172a">＋</text>
        ${buildPizzaSVG(n2, d2, "#fbbf24", 345, 118, 78)}
        <text x="345" y="226" text-anchor="middle" font-size="16" font-weight="bold" fill="#92400e">${n2}/${d2} ＝ ${cn2}/${commonD}</text>
      `;
    }

    container.querySelectorAll("input").forEach((el) => el.addEventListener("input", update));
    update();
  }

  // 2. 國一：數線正負數太空船
  function renderNumberLineLab(container) {
    container.innerHTML = `
      <div class="lab-grid">
        <div class="lab-controls">
          <h3>🚀 數線與正負數太空船（國一上）</h3>
          <div class="lab-formula-banner" id="nlBanner"></div>
          <div class="control-group">
            <label><span>太空船起點 A</span><strong id="vStart">-3</strong></label>
            <input type="range" id="rStart" min="-8" max="8" value="-3" />
          </div>
          <div class="control-group">
            <label><span>移動量（正往右 ➔、負往左 ⬅）</span><strong id="vMove">+5</strong></label>
            <input type="range" id="rMove" min="-8" max="8" value="5" />
          </div>
          <p class="muted-text">💡 記住：加上負數＝往左飛；減去負數（負負得正）＝反轉往右飛！</p>
        </div>
        <div class="lab-canvas-wrap">
          <svg id="nlSvg" viewBox="0 0 500 240" width="500" height="240"></svg>
        </div>
      </div>
    `;

    function update() {
      const start = +container.querySelector("#rStart").value;
      const move = +container.querySelector("#rMove").value;
      const end = start + move;
      container.querySelector("#vStart").textContent = start;
      container.querySelector("#vMove").textContent = (move >= 0 ? "+" : "") + move;

      const moveStr = move >= 0 ? `+ ${move}` : `+ (${move})`;
      container.querySelector("#nlBanner").innerHTML =
        `算式：(${start}) ${moveStr} ＝ <span style="color:#dc2626">${end}</span><br/>起點到終點距離 |${end} - (${start})| ＝ ${Math.abs(move)}，終點絕對值 |${end}| ＝ ${Math.abs(end)}`;

      const xOf = (val) => 250 + val * 14;
      let ticks = "";
      for (let v = -16; v <= 16; v += 2) {
        const x = xOf(v);
        ticks += `<line x1="${x}" y1="138" x2="${x}" y2="152" stroke="#334155" stroke-width="${v === 0 ? 3 : 1.5}" />`;
        ticks += `<text x="${x}" y="172" text-anchor="middle" font-size="11" fill="${v === 0 ? "#dc2626" : "#334155"}" font-weight="${v === 0 ? "bold" : "normal"}">${v}</text>`;
      }

      const sx = xOf(start);
      const ex = xOf(end);
      const midX = (sx + ex) / 2;
      const arcY = move === 0 ? 120 : 62;
      const color = move >= 0 ? "#16a34a" : "#dc2626";

      container.querySelector("#nlSvg").innerHTML = `
        <line x1="14" y1="145" x2="486" y2="145" stroke="#0f172a" stroke-width="2.5" />
        <polygon points="488,145 478,139 478,151" fill="#0f172a" />
        ${ticks}
        <path d="M ${sx} 135 Q ${midX} ${arcY} ${ex} 135" fill="none" stroke="${color}" stroke-width="3" stroke-dasharray="6,4" />
        <circle cx="${sx}" cy="145" r="7" fill="#2563eb" />
        <text x="${sx}" y="202" text-anchor="middle" font-size="13" font-weight="bold" fill="#2563eb">起點 ${start}</text>
        <circle cx="${ex}" cy="145" r="8" fill="${color}" />
        <text x="${ex}" y="116" text-anchor="middle" font-size="22">🚀</text>
        <text x="${midX}" y="${arcY + 12}" text-anchor="middle" font-size="14" font-weight="bold" fill="${color}">${move >= 0 ? "往右 +" + move : "往左 " + move}</text>
        <text x="${ex}" y="222" text-anchor="middle" font-size="13" font-weight="bold" fill="${color}">終點 ${end}</text>
      `;
    }

    container.querySelectorAll("input").forEach((el) => el.addEventListener("input", update));
    update();
  }

  // 3. 國一：一元一次方程式天平 (Brilliant 風格)
  function renderBalanceLab(container) {
    let a = 2, b = 3, xVal = 4;
    let curA = a, curB = b, curR = a * xVal + b;

    function newPuzzle() {
      a = [2, 3, 4][Math.floor(Math.random() * 3)];
      xVal = Math.floor(Math.random() * 6) + 2;
      b = Math.floor(Math.random() * 6) + 1;
      curA = a;
      curB = b;
      curR = a * xVal + b;
      draw();
    }

    container.innerHTML = `
      <div class="lab-grid">
        <div class="lab-controls">
          <h3>⚖️ 一元一次方程式天平（國一上）</h3>
          <div class="lab-formula-banner" id="balBanner"></div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <button class="btn btn-primary" id="balSub1">兩邊同減 1</button>
            <button class="btn btn-secondary" id="balSubAllB">兩邊同減常數</button>
            <button class="btn btn-accent" id="balDivA">兩邊同除以 x 係數</button>
            <button class="btn btn-ghost" id="balNew">🔄 換新題目</button>
          </div>
          <p class="muted-text" id="balHint">💡 目標：把左盤只留下 1 個 x 神秘箱，看看右盤剩下多少砝碼！</p>
        </div>
        <div class="lab-canvas-wrap">
          <svg id="balSvg" viewBox="0 0 460 260" width="460" height="260"></svg>
        </div>
      </div>
    `;

    function draw() {
      const leftStr = `${curA === 1 ? "" : curA}x${curB > 0 ? " + " + curB : ""}`;
      const solved = curA === 1 && curB === 0;
      container.querySelector("#balBanner").innerHTML = solved
        ? `🎉 解出來了！<span style="color:#16a34a">x ＝ ${curR}</span>（天平完美平衡！）`
        : `目前天平方程式：<strong>${leftStr} ＝ ${curR}</strong>`;

      let leftBoxes = "";
      for (let i = 0; i < curA; i++) {
        const bx = 46 + i * 38;
        leftBoxes += `<rect x="${bx}" y="96" width="32" height="32" rx="6" fill="#2563eb" /><text x="${bx + 16}" y="117" text-anchor="middle" fill="#fff" font-weight="bold" font-size="15">x</text>`;
      }
      let leftWeights = "";
      for (let i = 0; i < Math.min(curB, 8); i++) {
        const cx = 56 + (i % 4) * 26;
        const cy = 78 - Math.floor(i / 4) * 22;
        leftWeights += `<circle cx="${cx}" cy="${cy}" r="10" fill="#f59e0b" /><text x="${cx}" y="${cy + 4}" text-anchor="middle" fill="#fff" font-size="11" font-weight="bold">1</text>`;
      }

      container.querySelector("#balSvg").innerHTML = `
        <polygon points="230,145 200,235 260,235" fill="#64748b" />
        <line x1="70" y1="145" x2="390" y2="145" stroke="#0f172a" stroke-width="6" stroke-linecap="round" />
        <rect x="36" y="130" width="160" height="12" rx="6" fill="#334155" />
        <rect x="264" y="130" width="160" height="12" rx="6" fill="#334155" />
        ${leftBoxes}
        ${leftWeights}
        <rect x="304" y="72" width="80" height="56" rx="10" fill="#0d9488" />
        <text x="344" y="108" text-anchor="middle" fill="#fff" font-size="24" font-weight="bold">${curR}</text>
        <text x="116" y="168" text-anchor="middle" font-size="15" font-weight="bold" fill="#1e3a8a">左盤：${leftStr}</text>
        <text x="344" y="168" text-anchor="middle" font-size="15" font-weight="bold" fill="#0f766e">右盤：${curR}</text>
      `;
    }

    container.querySelector("#balSub1").addEventListener("click", () => {
      if (curB > 0) {
        curB -= 1;
        curR -= 1;
        draw();
      }
    });
    container.querySelector("#balSubAllB").addEventListener("click", () => {
      if (curB > 0) {
        curR -= curB;
        curB = 0;
        draw();
      }
    });
    container.querySelector("#balDivA").addEventListener("click", () => {
      if (curB === 0 && curA > 1) {
        curR = curR / curA;
        curA = 1;
        draw();
      } else if (curB > 0) {
        container.querySelector("#balHint").textContent = "⚠️ 先把左盤多餘的常數砝碼減掉，再除以 x 的個數會更整齊喔！";
      }
    });
    container.querySelector("#balNew").addEventListener("click", newPuzzle);
    draw();
  }

  // 4. 國一：直角坐標直線雷達 y = ax + b
  function renderLinearLab(container) {
    container.innerHTML = `
      <div class="lab-grid">
        <div class="lab-controls">
          <h3>📡 直角坐標與直線雷達（國一下）</h3>
          <div class="lab-formula-banner" id="linBanner"></div>
          <div class="control-group">
            <label><span>斜率 a（控制傾斜方向與陡峭度）</span><strong id="vLinA">1</strong></label>
            <input type="range" id="rLinA" min="-3" max="3" step="0.5" value="1" />
          </div>
          <div class="control-group">
            <label><span>截距 b（與 y 軸的交點高度）</span><strong id="vLinB">2</strong></label>
            <input type="range" id="rLinB" min="-5" max="5" step="1" value="2" />
          </div>
          <p class="muted-text">💡 觀察：a > 0 直線往右上爬、a < 0 往右下掉；b 就是直線穿過 y 軸的位置！</p>
        </div>
        <div class="lab-canvas-wrap">
          <svg id="linSvg" viewBox="0 0 360 360" width="360" height="360"></svg>
        </div>
      </div>
    `;

    function update() {
      const a = +container.querySelector("#rLinA").value;
      const b = +container.querySelector("#rLinB").value;
      container.querySelector("#vLinA").textContent = a;
      container.querySelector("#vLinB").textContent = b;

      const xInt = a !== 0 ? (-b / a).toFixed(1) : "無（水平線）";
      container.querySelector("#linBanner").innerHTML =
        `直線方程式：<strong>y ＝ ${a}x ${b >= 0 ? "+ " + b : "- " + Math.abs(b)}</strong><br/>y軸交點：(0, ${b})　｜　x軸交點：${a !== 0 ? "(" + xInt + ", 0)" : xInt}`;

      const toX = (x) => 180 + x * 24;
      const toY = (y) => 180 - y * 24;
      let grid = "";
      for (let i = -6; i <= 6; i++) {
        grid += `<line x1="${toX(i)}" y1="20" x2="${toX(i)}" y2="340" stroke="#e2e8f0" stroke-width="1" />`;
        grid += `<line x1="20" y1="${toY(i)}" x2="340" y2="${toY(i)}" stroke="#e2e8f0" stroke-width="1" />`;
      }

      const x1 = -7, y1 = a * x1 + b;
      const x2 = 7, y2 = a * x2 + b;

      container.querySelector("#linSvg").innerHTML = `
        ${grid}
        <line x1="20" y1="180" x2="340" y2="180" stroke="#0f172a" stroke-width="2" />
        <line x1="180" y1="20" x2="180" y2="340" stroke="#0f172a" stroke-width="2" />
        <text x="328" y="172" font-size="13" font-weight="bold">x</text>
        <text x="188" y="34" font-size="13" font-weight="bold">y</text>
        <text x="290" y="55" font-size="12" fill="#94a3b8">第一象限</text>
        <text x="45" y="55" font-size="12" fill="#94a3b8">第二象限</text>
        <text x="45" y="320" font-size="12" fill="#94a3b8">第三象限</text>
        <text x="290" y="320" font-size="12" fill="#94a3b8">第四象限</text>
        <line x1="${toX(x1)}" y1="${toY(y1)}" x2="${toX(x2)}" y2="${toY(y2)}" stroke="#2563eb" stroke-width="3.5" />
        <circle cx="${toX(0)}" cy="${toY(b)}" r="6" fill="#dc2626" />
        <text x="${toX(0) + 10}" y="${toY(b) - 8}" font-size="12" font-weight="bold" fill="#dc2626">(0, ${b})</text>
      `;
    }

    container.querySelectorAll("input").forEach((el) => el.addEventListener("input", update));
    update();
  }

  // 5. 國二：畢氏定理動態面積驗證
  function renderPythagoreanLab(container) {
    container.innerHTML = `
      <div class="lab-grid">
        <div class="lab-controls">
          <h3>📐 畢氏定理面積驗證（國二上）</h3>
          <div class="lab-formula-banner" id="pyBanner"></div>
          <div class="control-group">
            <label><span>底邊股長 a</span><strong id="vPyA">3</strong></label>
            <input type="range" id="rPyA" min="2" max="8" value="3" />
          </div>
          <div class="control-group">
            <label><span>直邊股長 b</span><strong id="vPyB">4</strong></label>
            <input type="range" id="rPyB" min="2" max="8" value="4" />
          </div>
          <p class="muted-text">💡 試試調成 (3, 4) 或 (6, 8)，看看斜邊 c 是不是剛好變整數！</p>
        </div>
        <div class="lab-canvas-wrap">
          <svg id="pySvg" viewBox="0 0 420 340" width="420" height="340"></svg>
        </div>
      </div>
    `;

    function update() {
      const a = +container.querySelector("#rPyA").value;
      const b = +container.querySelector("#rPyB").value;
      const c2 = a * a + b * b;
      const c = Math.sqrt(c2);
      const cDisp = Number.isInteger(c) ? c : `√${c2} ≈ ${c.toFixed(2)}`;

      container.querySelector("#vPyA").textContent = a;
      container.querySelector("#vPyB").textContent = b;
      container.querySelector("#pyBanner").innerHTML =
        `a² ＋ b² ＝ ${a * a} ＋ ${b * b} ＝ <strong>${c2}</strong> ＝ c²<br/>斜邊長 c ＝ <span style="color:#dc2626">${cDisp}</span>`;

      const s = 18;
      const ox = 155, oy = 210;
      const ax = ox + a * s, ay = oy;
      const bx = ox, by = oy - b * s;

      // Square on hypotenuse
      const dx = ax - bx, dy = ay - by;
      const nx = dy, ny = -dx;
      const p1 = `${bx},${by}`;
      const p2 = `${ax},${ay}`;
      const p3 = `${ax + nx},${ay + ny}`;
      const p4 = `${bx + nx},${by + ny}`;
      const cxMid = (bx + ax + ax + nx + bx + nx) / 4;
      const cyMid = (by + ay + ay + ny + by + ny) / 4;

      container.querySelector("#pySvg").innerHTML = `
        <rect x="${ox}" y="${oy}" width="${a * s}" height="${a * s}" fill="#dbeafe" stroke="#2563eb" stroke-width="2" />
        <text x="${ox + (a * s) / 2}" y="${oy + (a * s) / 2 + 5}" text-anchor="middle" font-size="14" font-weight="bold" fill="#1e40af">a²=${a * a}</text>
        <rect x="${ox - b * s}" y="${by}" width="${b * s}" height="${b * s}" fill="#dcfce7" stroke="#16a34a" stroke-width="2" />
        <text x="${ox - (b * s) / 2}" y="${by + (b * s) / 2 + 5}" text-anchor="middle" font-size="14" font-weight="bold" fill="#166534">b²=${b * b}</text>
        <polygon points="${p1} ${p2} ${p3} ${p4}" fill="#fee2e2" stroke="#dc2626" stroke-width="2" />
        <text x="${cxMid}" y="${cyMid + 5}" text-anchor="middle" font-size="14" font-weight="bold" fill="#991b1b">c²=${c2}</text>
        <polygon points="${ox},${oy} ${ax},${ay} ${bx},${by}" fill="#fef3c7" stroke="#0f172a" stroke-width="2.5" />
        <rect x="${ox}" y="${oy - 12}" width="12" height="12" fill="none" stroke="#0f172a" stroke-width="1.5" />
      `;
    }

    container.querySelectorAll("input").forEach((el) => el.addEventListener("input", update));
    update();
  }

  // 6. 國三：二次函數拋物線彈道 y = a(x-h)^2 + k
  function renderParabolaLab(container) {
    container.innerHTML = `
      <div class="lab-grid">
        <div class="lab-controls">
          <h3>🎯 二次函數拋物線彈道（國三上）</h3>
          <div class="lab-formula-banner" id="paraBanner"></div>
          <div class="control-group">
            <label><span>開口係數 a（正向上、負向下）</span><strong id="vPA">-0.5</strong></label>
            <input type="range" id="rPA" min="-2" max="2" step="0.25" value="-0.5" />
          </div>
          <div class="control-group">
            <label><span>頂點水平位置 h</span><strong id="vPH">1</strong></label>
            <input type="range" id="rPH" min="-4" max="4" step="1" value="1" />
          </div>
          <div class="control-group">
            <label><span>頂點高度 k</span><strong id="vPK">4</strong></label>
            <input type="range" id="rPK" min="-4" max="5" step="1" value="4" />
          </div>
          <p class="muted-text">💡 拉動 a 從正變負，看拋物線如何瞬間從「笑臉（最小值）」翻成「籃球弧線（最大值）」！</p>
        </div>
        <div class="lab-canvas-wrap">
          <svg id="paraSvg" viewBox="0 0 360 360" width="360" height="360"></svg>
        </div>
      </div>
    `;

    function update() {
      let a = +container.querySelector("#rPA").value;
      if (a === 0) a = 0.25;
      const h = +container.querySelector("#rPH").value;
      const k = +container.querySelector("#rPK").value;

      container.querySelector("#vPA").textContent = a;
      container.querySelector("#vPH").textContent = h;
      container.querySelector("#vPK").textContent = k;

      const hPart = h === 0 ? "x²" : `(x ${h > 0 ? "- " + h : "+ " + Math.abs(h)})²`;
      const kPart = k === 0 ? "" : k > 0 ? ` + ${k}` : ` - ${Math.abs(k)}`;
      const extreme = a > 0 ? `最小值 ${k}` : `最大值 ${k}`;

      container.querySelector("#paraBanner").innerHTML =
        `y ＝ ${a}${hPart}${kPart}<br/>頂點：(${h}, ${k})　｜　對稱軸：x ＝ ${h}　｜　${extreme}`;

      const toX = (x) => 180 + x * 24;
      const toY = (y) => 180 - y * 24;
      let grid = "";
      for (let i = -6; i <= 6; i++) {
        grid += `<line x1="${toX(i)}" y1="20" x2="${toX(i)}" y2="340" stroke="#e2e8f0" stroke-width="1" />`;
        grid += `<line x1="20" y1="${toY(i)}" x2="340" y2="${toY(i)}" stroke="#e2e8f0" stroke-width="1" />`;
      }

      const pts = [];
      for (let x = -7; x <= 7; x += 0.2) {
        const y = a * (x - h) * (x - h) + k;
        if (y >= -8 && y <= 8) {
          pts.push(`${toX(x).toFixed(1)},${toY(y).toFixed(1)}`);
        }
      }

      container.querySelector("#paraSvg").innerHTML = `
        ${grid}
        <line x1="20" y1="180" x2="340" y2="180" stroke="#0f172a" stroke-width="2" />
        <line x1="180" y1="20" x2="180" y2="340" stroke="#0f172a" stroke-width="2" />
        <line x1="${toX(h)}" y1="20" x2="${toX(h)}" y2="340" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5,5" />
        <polyline points="${pts.join(" ")}" fill="none" stroke="#2563eb" stroke-width="3.5" />
        <circle cx="${toX(h)}" cy="${toY(k)}" r="6.5" fill="#dc2626" />
        <text x="${toX(h) + 10}" y="${toY(k) - 8}" font-size="13" font-weight="bold" fill="#dc2626">頂點(${h}, ${k})</text>
      `;
    }

    container.querySelectorAll("input").forEach((el) => el.addEventListener("input", update));
    update();
  }

  // 7. 英文：發音單字閃卡機 (Duolingo / Quizlet 風格)
  function speakEnglish(text) {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      u.rate = 0.92;
      window.speechSynthesis.speak(u);
    }
  }

  function renderEngFlashcardLab(container) {
    const cards = [
      { word: "practice", pos: "v./n.", zh: "練習（後面接 V-ing！）", ex: "I practice speaking English every day." },
      { word: "although", pos: "conj.", zh: "雖然（絕不與 but 連用！）", ex: "Although it rained, we still played basketball." },
      { word: "experience", pos: "n.", zh: "經驗（常搭配現在完成式）", ex: "It was a great experience for me." },
      { word: "environment", pos: "n.", zh: "環境（會考超高頻必背字）", ex: "We should protect our environment." },
      { word: "convenient", pos: "adj.", zh: "方便的", ex: "Taking the MRT is very convenient." },
      { word: "participate", pos: "v.", zh: "參加（participate in）", ex: "Many students participate in the math contest." },
      { word: "necessary", pos: "adj.", zh: "必要的（It is necessary to...）", ex: "It is necessary to review mistakes." },
      { word: "disappear", pos: "v.", zh: "消失（無被動語態！）", ex: "The rainbow disappeared after ten minutes." }
    ];
    let idx = 0;
    let flipped = false;

    container.innerHTML = `
      <div class="lab-grid">
        <div class="lab-controls">
          <h3>🔊 英文發音閃卡機（Duolingo × Cool English 風格）</h3>
          <div class="lab-formula-banner">點擊大卡片翻面看中文與文法地雷，點 🔊 直接聽真人美式發音！</div>
          <div style="display:flex;flex-wrap:wrap;gap:10px;">
            <button class="btn btn-primary" id="fcSpeakWord">🔊 念單字</button>
            <button class="btn btn-secondary" id="fcSpeakEx">🔊 念例句</button>
            <button class="btn btn-accent" id="fcFlip">🔄 翻面看解析</button>
            <button class="btn btn-ghost" id="fcNext">下一張 ➔</button>
          </div>
          <p class="muted-text" id="fcCounter"></p>
        </div>
        <div class="lab-canvas-wrap" style="min-height:260px;cursor:pointer;" id="fcCardBox"></div>
      </div>
    `;

    function draw() {
      const c = cards[idx];
      container.querySelector("#fcCounter").textContent = `目前進度：第 ${idx + 1} / ${cards.length} 張會考高頻字卡`;
      container.querySelector("#fcCardBox").innerHTML = flipped
        ? `<div style="text-align:center;padding:24px;">
             <div style="font-size:14px;color:#0d9488;font-weight:800;">${c.pos}</div>
             <div style="font-size:28px;font-weight:900;color:#0f172a;margin:8px 0;">${c.zh}</div>
             <div style="font-size:16px;color:#1e3a8a;background:#eff6ff;padding:12px 16px;border-radius:12px;margin-top:12px;">${c.ex}</div>
           </div>`
        : `<div style="text-align:center;padding:24px;">
             <div style="font-size:13px;color:#64748b;margin-bottom:6px;">點擊卡片翻面查看意思與例句</div>
             <div style="font-size:44px;font-weight:900;color:#2563eb;letter-spacing:1px;">${c.word}</div>
             <div style="font-size:15px;color:#475569;margin-top:8px;">(${c.pos})</div>
           </div>`;
    }

    container.querySelector("#fcCardBox").addEventListener("click", () => { flipped = !flipped; draw(); });
    container.querySelector("#fcFlip").addEventListener("click", () => { flipped = !flipped; draw(); });
    container.querySelector("#fcNext").addEventListener("click", () => { idx = (idx + 1) % cards.length; flipped = false; draw(); });
    container.querySelector("#fcSpeakWord").addEventListener("click", () => speakEnglish(cards[idx].word));
    container.querySelector("#fcSpeakEx").addEventListener("click", () => speakEnglish(cards[idx].ex));
    draw();
  }

  // 8. 英文：時態句型組裝工坊
  function renderEngBuilderLab(container) {
    const verbs = {
      study: { base: "study", s: "studies", ing: "studying", past: "studied", pp: "studied", obj: "math" },
      play: { base: "play", s: "plays", ing: "playing", past: "played", pp: "played", obj: "basketball" },
      write: { base: "write", s: "writes", ing: "writing", past: "wrote", pp: "written", obj: "a letter" }
    };

    container.innerHTML = `
      <div class="lab-grid">
        <div class="lab-controls">
          <h3>🧩 英文時態句型組裝工坊（國一～國三文法）</h3>
          <div class="control-group">
            <label>1. 選擇主詞</label>
            <select id="ebSubj" class="text-input" style="width:100%">
              <option value="I">I（第一人稱單數）</option>
              <option value="He" selected>He（第三人稱單數）</option>
              <option value="They">They（複數）</option>
            </select>
          </div>
          <div class="control-group">
            <label>2. 選擇時態／語態</label>
            <select id="ebTense" class="text-input" style="width:100%">
              <option value="pres_simple">國一｜現在簡單式（習慣）</option>
              <option value="pres_prog">國一｜現在進行式（正在做）</option>
              <option value="past_simple">國二｜過去簡單式（昨天）</option>
              <option value="future">國二｜未來式（明天）</option>
              <option value="pres_perf">國三｜現在完成式（已經）</option>
            </select>
          </div>
          <div class="control-group">
            <label>3. 選擇動詞</label>
            <select id="ebVerb" class="text-input" style="width:100%">
              <option value="study">study math（讀數學）</option>
              <option value="play">play basketball（打籃球）</option>
              <option value="write">write a letter（寫信）</option>
            </select>
          </div>
          <button class="btn btn-primary" id="ebSpeakBtn">🔊 朗讀組裝完成的句子</button>
        </div>
        <div class="lab-canvas-wrap" style="flex-direction:column;gap:14px;padding:24px;text-align:center;" id="ebResultBox"></div>
      </div>
    `;

    let latestSentence = "";
    function update() {
      const subj = container.querySelector("#ebSubj").value;
      const tense = container.querySelector("#ebTense").value;
      const v = verbs[container.querySelector("#ebVerb").value];
      const isThird = subj === "He";
      const bePres = subj === "I" ? "am" : isThird ? "is" : "are";
      let sent = "", rule = "";

      if (tense === "pres_simple") {
        sent = `${subj} ${isThird ? v.s : v.base} ${v.obj} every day.`;
        rule = isThird ? "⭐ 主詞是第三人稱單數 (He)，動詞字尾要變身！" : "⭐ 主詞非三單，動詞保持原形即可。";
      } else if (tense === "pres_prog") {
        sent = `${subj} ${bePres} ${v.ing} ${v.obj} now.`;
        rule = `⭐ 現在進行式＝Be 動詞 (${bePres}) ＋ V-ing (${v.ing})！`;
      } else if (tense === "past_simple") {
        sent = `${subj} ${v.past} ${v.obj} yesterday.`;
        rule = `⭐ 過去簡單式不看單複數，一律用過去式 (${v.past})！`;
      } else if (tense === "future") {
        sent = `${subj} will ${v.base} ${v.obj} tomorrow.`;
        rule = `⭐ 未來式 will 後面一定要接「原形動詞 (${v.base})」！`;
      } else {
        const hv = isThird ? "has" : "have";
        sent = `${subj} ${hv} already ${v.pp} ${v.obj}.`;
        rule = `⭐ 現在完成式＝${hv} ＋ 過去分詞 p.p. (${v.pp})！`;
      }

      latestSentence = sent;
      container.querySelector("#ebResultBox").innerHTML = `
        <div style="font-size:13px;color:#64748b;font-weight:700;">即時文法組裝結果</div>
        <div style="font-size:26px;font-weight:900;color:#1e3a8a;line-height:1.4;">${sent}</div>
        <div class="lab-formula-banner" style="width:100%">${rule}</div>
      `;
    }

    container.querySelectorAll("select").forEach((s) => s.addEventListener("change", update));
    container.querySelector("#ebSpeakBtn").addEventListener("click", () => speakEnglish(latestSentence));
    update();
  }

  // 9. 理化：密度與浮沉實驗室 (PhET 風格)
  function renderSciDensityLab(container) {
    container.innerHTML = `
      <div class="lab-grid">
        <div class="lab-controls">
          <h3>⚖️ 理化｜密度與浮沉實驗室（國二上）</h3>
          <div class="lab-formula-banner" id="denBanner"></div>
          <div class="control-group">
            <label><span>物體質量 M (克 g)</span><strong id="vDenM">80</strong></label>
            <input type="range" id="rDenM" min="20" max="200" step="10" value="80" />
          </div>
          <div class="control-group">
            <label><span>物體體積 V (立方公分 cm³)</span><strong id="vDenV">100</strong></label>
            <input type="range" id="rDenV" min="20" max="200" step="10" value="100" />
          </div>
          <p class="muted-text">💡 純水密度 = 1.0 g/cm³。試著讓 D 小於 1（浮起來）和大於 1（沉下去）！</p>
        </div>
        <div class="lab-canvas-wrap">
          <svg id="denSvg" viewBox="0 0 360 280" width="360" height="280"></svg>
        </div>
      </div>
    `;

    function update() {
      const m = +container.querySelector("#rDenM").value;
      const v = +container.querySelector("#rDenV").value;
      const d = m / v;
      container.querySelector("#vDenM").textContent = m;
      container.querySelector("#vDenV").textContent = v;

      const stateText = d < 1 ? "⬆️ 上浮（浮體，D < 1）" : d > 1 ? "⬇️ 下沉（沉體，D > 1）" : "⏸️ 懸浮於水中（D = 1）";
      container.querySelector("#denBanner").innerHTML =
        `密度 D ＝ M / V ＝ ${m} ÷ ${v} ＝ <strong style="color:#dc2626">${d.toFixed(2)} g/cm³</strong><br/>狀態：${stateText}`;

      const boxSize = Math.min(84, Math.max(40, Math.sqrt(v) * 6));
      const boxY = d < 1 ? 82 - boxSize * (1 - d) * 0.7 : d === 1 ? 130 : 244 - boxSize;
      const boxColor = d < 1 ? "#f59e0b" : d === 1 ? "#10b981" : "#64748b";

      container.querySelector("#denSvg").innerHTML = `
        <rect x="60" y="30" width="240" height="220" rx="8" fill="#ffffff" stroke="#334155" stroke-width="3" />
        <rect x="62" y="85" width="236" height="163" fill="#bae6fd" opacity="0.75" />
        <line x1="62" y1="85" x2="298" y2="85" stroke="#0284c7" stroke-width="2.5" stroke-dasharray="6,4" />
        <text x="72" y="104" font-size="12" fill="#0369a1" font-weight="bold">純水 (D = 1.0 g/cm³)</text>
        <rect x="${180 - boxSize / 2}" y="${boxY}" width="${boxSize}" height="${boxSize}" rx="6" fill="${boxColor}" stroke="#0f172a" stroke-width="2" />
        <text x="180" y="${boxY + boxSize / 2 + 5}" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold">D=${d.toFixed(2)}</text>
      `;
    }

    container.querySelectorAll("input").forEach((el) => el.addEventListener("input", update));
    update();
  }

  // 10. 理化：酸鹼 pH 指示劑變色實驗室 (PhET 風格)
  function renderSciPhLab(container) {
    const examples = [
      "強酸：濃縮鹽酸 / 電池酸",
      "強酸：胃酸 (pH≈1)",
      "強酸：檸檬汁 (pH≈2)",
      "弱酸：食用醋 / 可樂 (pH≈3)",
      "弱酸：番茄汁 / 酸雨 (pH≈4)",
      "弱酸：黑咖啡 (pH≈5)",
      "微酸：鮮奶 (pH≈6)",
      "中性：純水 / 食鹽水 (pH=7)",
      "微鹼：海水 / 雞蛋清 (pH≈8)",
      "弱鹼：小蘇打水 (pH≈9)",
      "弱鹼：胃藥（制酸劑）(pH≈10)",
      "鹼性：氨水（阿摩尼亞）(pH≈11)",
      "強鹼：肥皂水 (pH≈12)",
      "強鹼：漂白水 (pH≈13)",
      "強鹼：氫氧化鈉通樂 (pH≈14)"
    ];
    const universalColors = [
      "#dc2626", "#ef4444", "#f97316", "#fb923c", "#facc15", "#eab308", "#a3e635",
      "#22c55e",
      "#14b8a6", "#06b6d4", "#3b82f6", "#2563eb", "#4f46e5", "#7c3aed", "#6b21a8"
    ];

    container.innerHTML = `
      <div class="lab-grid">
        <div class="lab-controls">
          <h3>🧪 理化｜酸鹼 pH 指示劑變色實驗室（國二下）</h3>
          <div class="lab-formula-banner" id="phBanner"></div>
          <div class="control-group">
            <label><span>調整溶液 pH 值 (0 強酸 ➔ 7 中性 ➔ 14 強鹼)</span><strong id="vPh">7</strong></label>
            <input type="range" id="rPh" min="0" max="14" step="1" value="7" />
          </div>
          <p class="muted-text">💡 記憶法：石蕊「酸紅鹼藍」、酚酞「遇鹼變桃紅」，pH 每差 1 酸鹼度差 10 倍！</p>
        </div>
        <div class="lab-canvas-wrap" style="flex-direction:column;gap:14px;padding:20px;" id="phVisual"></div>
      </div>
    `;

    function update() {
      const ph = +container.querySelector("#rPh").value;
      container.querySelector("#vPh").textContent = ph;
      const kind = ph < 7 ? "酸性 ([H⁺] > [OH⁻])" : ph === 7 ? "中性 ([H⁺] = [OH⁻])" : "鹼性 ([OH⁻] > [H⁺])";
      container.querySelector("#phBanner").innerHTML =
        `pH ＝ <strong>${ph}</strong> ｜ ${kind}<br/>生活代表：${examples[ph]}`;

      const litmusColor = ph < 7 ? "#ef4444" : ph === 7 ? "#a855f7" : "#3b82f6";
      const litmusTxt = ph < 7 ? "紅色（酸性）" : ph === 7 ? "不變色（中性）" : "藍色（鹼性）";
      const phenColor = ph > 8 ? "#ec4899" : "#f1f5f9";
      const phenTxt = ph > 8 ? "桃紅色（鹼性）" : "無色透明";
      const uniColor = universalColors[ph];

      container.querySelector("#phVisual").innerHTML = `
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;width:100%;text-align:center;">
          <div style="background:#fff;border:1px solid #cbd5e1;border-radius:12px;padding:14px;">
            <div style="font-weight:800;margin-bottom:8px;">石蕊試紙</div>
            <div style="height:56px;border-radius:10px;background:${litmusColor};margin-bottom:8px;"></div>
            <div style="font-size:13px;font-weight:700;">${litmusTxt}</div>
          </div>
          <div style="background:#fff;border:1px solid #cbd5e1;border-radius:12px;padding:14px;">
            <div style="font-weight:800;margin-bottom:8px;">酚酞指示劑</div>
            <div style="height:56px;border-radius:10px;background:${phenColor};border:1px solid #cbd5e1;margin-bottom:8px;"></div>
            <div style="font-size:13px;font-weight:700;">${phenTxt}</div>
          </div>
          <div style="background:#fff;border:1px solid #cbd5e1;border-radius:12px;padding:14px;">
            <div style="font-weight:800;margin-bottom:8px;">廣用試紙</div>
            <div style="height:56px;border-radius:10px;background:${uniColor};margin-bottom:8px;"></div>
            <div style="font-size:13px;font-weight:700;">pH ${ph} 專屬色</div>
          </div>
        </div>
      `;
    }

    container.querySelector("#rPh").addEventListener("input", update);
    update();
  }

  // 11. 理化：歐姆定律電路實驗室 (PhET 風格)
  function renderSciOhmLab(container) {
    container.innerHTML = `
      <div class="lab-grid">
        <div class="lab-controls">
          <h3>⚡ 理化｜歐姆定律電路實驗室（國三上）</h3>
          <div class="lab-formula-banner" id="ohmBanner"></div>
          <div class="control-group">
            <label><span>電池電壓 V (伏特 V)</span><strong id="vOhmV">12</strong></label>
            <input type="range" id="rOhmV" min="3" max="24" step="3" value="12" />
          </div>
          <div class="control-group">
            <label><span>燈泡電阻 R (歐姆 Ω)</span><strong id="vOhmR">6</strong></label>
            <input type="range" id="rOhmR" min="2" max="12" step="2" value="6" />
          </div>
          <p class="muted-text">💡 觀察：電壓 V 越大、電阻 R 越小，電流 I 就越大，燈泡發出的電功率 P 也越亮！</p>
        </div>
        <div class="lab-canvas-wrap">
          <svg id="ohmSvg" viewBox="0 0 380 260" width="380" height="260"></svg>
        </div>
      </div>
    `;

    function update() {
      const V = +container.querySelector("#rOhmV").value;
      const R = +container.querySelector("#rOhmR").value;
      const I = V / R;
      const P = I * V;
      container.querySelector("#vOhmV").textContent = V;
      container.querySelector("#vOhmR").textContent = R;

      container.querySelector("#ohmBanner").innerHTML =
        `電流 I ＝ V / R ＝ ${V} ÷ ${R} ＝ <strong style="color:#dc2626">${I.toFixed(2)} A</strong><br/>電功率 P ＝ I × V ＝ <strong style="color:#d97706">${P.toFixed(1)} W</strong>`;

      const glow = Math.min(1, P / 120);
      const glowR = 26 + glow * 34;

      container.querySelector("#ohmSvg").innerHTML = `
        <rect x="65" y="55" width="250" height="150" rx="14" fill="none" stroke="#1e293b" stroke-width="4" />
        <rect x="35" y="100" width="60" height="60" rx="10" fill="#2563eb" />
        <text x="65" y="135" text-anchor="middle" fill="#fff" font-size="16" font-weight="bold">${V}V</text>
        <circle cx="315" cy="130" r="${glowR}" fill="#facc15" opacity="${0.18 + glow * 0.55}" />
        <circle cx="315" cy="130" r="24" fill="#fef08a" stroke="#b45309" stroke-width="3" />
        <text x="315" y="135" text-anchor="middle" fill="#92400e" font-size="13" font-weight="bold">${R}Ω</text>
        <rect x="145" y="38" width="90" height="32" rx="8" fill="#0f172a" />
        <text x="190" y="59" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="bold">I = ${I.toFixed(1)} A</text>
        <text x="190" y="226" text-anchor="middle" fill="#334155" font-size="14" font-weight="bold">💡 燈泡消耗功率：${P.toFixed(1)} 瓦特 (W)</text>
      `;
    }

    container.querySelectorAll("input").forEach((el) => el.addEventListener("input", update));
    update();
  }

  const registry = {
    fraction: renderFractionLab,
    numberline: renderNumberLineLab,
    balance: renderBalanceLab,
    linear: renderLinearLab,
    pythagorean: renderPythagoreanLab,
    parabola: renderParabolaLab,
    eng_flashcard: renderEngFlashcardLab,
    eng_builder: renderEngBuilderLab,
    sci_density: renderSciDensityLab,
    sci_ph: renderSciPhLab,
    sci_ohm: renderSciOhmLab
  };

  return {
    render(labId, container) {
      const fn = registry[labId] || renderFractionLab;
      fn(container);
    }
  };
})();
