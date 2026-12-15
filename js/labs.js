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

  // 12. 理化實驗室：凸透鏡成像光路模擬器
  function renderSciOpticsLab(container) {
    container.innerHTML = `
      <div class="lab-grid">
        <div>
          <h3>🔍 凸透鏡成像光路實驗室（PhET 風格）</h3>
          <p class="muted-text">拖動物距 p 與焦距 f，親眼觀察 2F 外、2F 上、F～2F、F 內 5 種成像變化與生活應用！</p>
          <div class="lab-controls">
            <div class="control-row"><label>物體距離透鏡 p：<strong id="vOptP">35</strong> cm</label><input type="range" id="optP" min="6" max="55" value="35" /></div>
            <div class="control-row"><label>凸透鏡焦距 f：<strong id="vOptF">15</strong> cm</label><input type="range" id="optF" min="10" max="20" step="5" value="15" /></div>
          </div>
          <div class="lab-banner" id="opticsBanner"></div>
          <div style="margin-top:10px;display:flex;flex-wrap:wrap;gap:6px;">
            <button type="button" class="btn btn-ghost btn-sm opt-preset" data-p="42" data-f="15">📷 相機(2F外)</button>
            <button type="button" class="btn btn-ghost btn-sm opt-preset" data-p="30" data-f="15">🖨️ 影印(2F上)</button>
            <button type="button" class="btn btn-ghost btn-sm opt-preset" data-p="22" data-f="15">📽️ 投影機(F~2F)</button>
            <button type="button" class="btn btn-ghost btn-sm opt-preset" data-p="10" data-f="15">🔎 放大鏡(F內)</button>
          </div>
        </div>
        <div class="lab-canvas-wrap">
          <svg id="opticsSvg" viewBox="0 0 560 260" style="width:100%;height:auto;background:#f8fafc;border-radius:12px;"></svg>
        </div>
      </div>
    `;

    function update() {
      const p = +container.querySelector("#optP").value;
      const f = +container.querySelector("#optF").value;
      container.querySelector("#vOptP").textContent = p;
      container.querySelector("#vOptF").textContent = f;

      const cx = 280;
      const cy = 135;
      const scale = 4.2;
      const objH = 44;
      const objX = cx - p * scale;
      const fLeft = cx - f * scale;
      const f2Left = cx - 2 * f * scale;
      const fRight = cx + f * scale;
      const f2Right = cx + 2 * f * scale;

      let status = "";
      let imgSvg = "";
      let raysSvg = "";

      if (Math.abs(p - f) < 0.5) {
        status = `<strong style="color:#dc2626">物體剛好在焦點 F 上（p = f）➔ 折射光互相平行，無法成像！</strong><br/>生活應用：手電筒、探照燈平行光束`;
        raysSvg = `
          <line x1="${objX}" y1="${cy - objH}" x2="${cx}" y2="${cy - objH}" stroke="#f59e0b" stroke-width="2.2"/>
          <line x1="${cx}" y1="${cy - objH}" x2="${fRight + 110}" y2="${cy - objH + (objH / (f * scale)) * (f * scale + 110)}" stroke="#f59e0b" stroke-width="2.2"/>
          <line x1="${objX}" y1="${cy - objH}" x2="${cx + 180}" y2="${cy + (objH / (p * scale)) * 180}" stroke="#16a34a" stroke-width="2.2"/>
        `;
      } else {
        const q = (p * f) / (p - f);
        const mag = -q / p;
        const imgH = Math.max(-95, Math.min(95, objH * mag));
        const rawImgX = cx + q * scale;
        const imgX = Math.max(25, Math.min(535, rawImgX));

        if (p > 2 * f) {
          status = `像距 q = <strong>${q.toFixed(1)} cm</strong>｜<strong style="color:#0369a1">縮小・倒立・實像</strong>（像在 F～2F 之間）<br/>📷 生活應用：照相機、眼睛視網膜`;
        } else if (Math.abs(p - 2 * f) < 0.8) {
          status = `像距 q = <strong>${q.toFixed(1)} cm</strong>｜<strong style="color:#15803d">等大・倒立・實像</strong>（像剛好在 2F 上）<br/>🖨️ 生活應用：1:1 影印機`;
        } else if (p > f) {
          status = `像距 q = <strong>${q.toFixed(1)} cm</strong>｜<strong style="color:#b45309">放大・倒立・實像</strong>（像在 2F 之外）<br/>📽️ 生活應用：投影機、電影放映機`;
        } else {
          status = `虛像位置 |q| = <strong>${Math.abs(q).toFixed(1)} cm</strong>｜<strong style="color:#9d174d">放大・正立・虛像</strong>（與物體同側！）<br/>🔎 生活應用：放大鏡、老花眼鏡`;
        }

        if (q > 0) {
          raysSvg = `
            <polyline points="${objX},${cy - objH} ${cx},${cy - objH} ${imgX},${cy - imgH}" fill="none" stroke="#f59e0b" stroke-width="2.2"/>
            <line x1="${objX}" y1="${cy - objH}" x2="${imgX}" y2="${cy - imgH}" stroke="#16a34a" stroke-width="2.2"/>
          `;
          imgSvg = `
            <line x1="${imgX}" y1="${cy}" x2="${imgX}" y2="${cy - imgH}" stroke="#7c3aed" stroke-width="4"/>
            <circle cx="${imgX}" cy="${cy - imgH}" r="4.5" fill="#7c3aed"/>
            <text x="${imgX}" y="${cy - imgH + 18}" text-anchor="middle" font-size="12" font-weight="900" fill="#6d28d9">實像</text>
          `;
        } else {
          raysSvg = `
            <line x1="${objX}" y1="${cy - objH}" x2="${cx}" y2="${cy - objH}" stroke="#f59e0b" stroke-width="2.2"/>
            <line x1="${cx}" y1="${cy - objH}" x2="${fRight + 90}" y2="${cy - objH + (objH / (f * scale)) * (f * scale + 90)}" stroke="#f59e0b" stroke-width="2.2"/>
            <line x1="${cx}" y1="${cy - objH}" x2="${imgX}" y2="${cy - imgH}" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="5,4"/>
            <line x1="${objX}" y1="${cy - objH}" x2="${cx + 130}" y2="${cy + (objH / (p * scale)) * 130}" stroke="#16a34a" stroke-width="2.2"/>
            <line x1="${objX}" y1="${cy - objH}" x2="${imgX}" y2="${cy - imgH}" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="5,4"/>
          `;
          imgSvg = `
            <line x1="${imgX}" y1="${cy}" x2="${imgX}" y2="${cy - imgH}" stroke="#db2777" stroke-width="4" stroke-dasharray="6,3"/>
            <circle cx="${imgX}" cy="${cy - imgH}" r="4.5" fill="#db2777"/>
            <text x="${imgX}" y="${cy - imgH - 8}" text-anchor="middle" font-size="12" font-weight="900" fill="#be185d">放大正立虛像</text>
          `;
        }
      }

      container.querySelector("#opticsBanner").innerHTML = status;
      container.querySelector("#opticsSvg").innerHTML = `
        <line x1="15" y1="${cy}" x2="545" y2="${cy}" stroke="#64748b" stroke-width="1.8"/>
        <ellipse cx="${cx}" cy="${cy}" rx="10" ry="96" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>
        <circle cx="${fLeft}" cy="${cy}" r="3.5" fill="#0f172a"/><text x="${fLeft}" y="${cy + 16}" text-anchor="middle" font-size="11" font-weight="800">F</text>
        <circle cx="${f2Left}" cy="${cy}" r="3.5" fill="#0f172a"/><text x="${f2Left}" y="${cy + 16}" text-anchor="middle" font-size="11" font-weight="800">2F</text>
        <circle cx="${fRight}" cy="${cy}" r="3.5" fill="#0f172a"/><text x="${fRight}" y="${cy + 16}" text-anchor="middle" font-size="11" font-weight="800">F</text>
        <circle cx="${f2Right}" cy="${cy}" r="3.5" fill="#0f172a"/><text x="${f2Right}" y="${cy + 16}" text-anchor="middle" font-size="11" font-weight="800">2F</text>
        ${raysSvg}
        <line x1="${objX}" y1="${cy}" x2="${objX}" y2="${cy - objH}" stroke="#dc2626" stroke-width="4.5"/>
        <polygon points="${objX},${cy - objH - 8} ${objX - 5},${cy - objH + 2} ${objX + 5},${cy - objH + 2}" fill="#dc2626"/>
        <text x="${objX}" y="${cy - objH - 13}" text-anchor="middle" font-size="12" font-weight="900" fill="#dc2626">物體</text>
        ${imgSvg}
      `;
    }

    container.querySelectorAll("input").forEach((el) => el.addEventListener("input", update));
    container.querySelectorAll(".opt-preset").forEach((btn) => {
      btn.addEventListener("click", () => {
        container.querySelector("#optP").value = btn.dataset.p;
        container.querySelector("#optF").value = btn.dataset.f;
        update();
      });
    });
    update();
  }

  // 13. 理化實驗室：聲波頻率、振幅與波長模擬器（含真實試聽！）
  function renderSciWaveLab(container) {
    container.innerHTML = `
      <div class="lab-grid">
        <div>
          <h3>🌊 聲波頻率、振幅與波長模擬器</h3>
          <p class="muted-text">親手調頻率（高低音）與振幅（大小聲），還能按下「試聽聲波」直接用耳朵聽出差別！</p>
          <div class="lab-controls">
            <div class="control-row"><label>頻率 f（決定音調高低）：<strong id="vWaveF">3</strong> Hz（示範倍頻）</label><input type="range" id="waveF" min="1" max="8" value="3" /></div>
            <div class="control-row"><label>振幅 A（決定響度大小）：<strong id="vWaveA">45</strong></label><input type="range" id="waveA" min="12" max="75" value="45" /></div>
            <div class="control-row"><label>波速 v（由介質決定）：<strong id="vWaveV">340</strong> m/s</label><input type="range" id="waveV" min="200" max="500" step="20" value="340" /></div>
          </div>
          <div class="lab-banner" id="waveBanner"></div>
          <button type="button" class="btn btn-primary" id="playWaveToneBtn" style="margin-top:10px;">🔊 試聽目前頻率與響度（0.6秒）</button>
        </div>
        <div class="lab-canvas-wrap">
          <svg id="waveSvg" viewBox="0 0 520 240" style="width:100%;height:auto;background:#0f172a;border-radius:12px;"></svg>
        </div>
      </div>
    `;

    function update() {
      const f = +container.querySelector("#waveF").value;
      const A = +container.querySelector("#waveA").value;
      const v = +container.querySelector("#waveV").value;
      const lambda = v / (f * 100);
      const T = 1 / (f * 100);
      container.querySelector("#vWaveF").textContent = `${f * 100}`;
      container.querySelector("#vWaveA").textContent = A;
      container.querySelector("#vWaveV").textContent = v;

      container.querySelector("#waveBanner").innerHTML =
        `波長 λ ＝ v ÷ f ＝ ${v} ÷ ${f * 100} ＝ <strong style="color:#0369a1">${lambda.toFixed(2)} m</strong><br/>週期 T ＝ 1 ÷ f ＝ <strong>${(T * 1000).toFixed(2)} ms</strong>｜音調：${f >= 5 ? "高音尖銳" : f <= 2 ? "低沉厚實" : "中音適中"}｜響度：${A >= 55 ? "大聲" : A <= 25 ? "小聲" : "中等"}`;

      let d = "";
      for (let x = 20; x <= 500; x += 2) {
        const t = ((x - 20) / 480) * f * Math.PI * 2;
        const y = 120 - Math.sin(t) * A;
        d += (x === 20 ? "M" : "L") + `${x},${y.toFixed(1)} `;
      }
      const oneWavePx = 480 / f;
      container.querySelector("#waveSvg").innerHTML = `
        <line x1="20" y1="120" x2="500" y2="120" stroke="#475569" stroke-width="1.5" stroke-dasharray="5,4"/>
        <path d="${d}" fill="none" stroke="#38bdf8" stroke-width="3.5"/>
        <line x1="20" y1="26" x2="${20 + oneWavePx}" y2="26" stroke="#fde047" stroke-width="2.5"/>
        <text x="${20 + oneWavePx / 2}" y="20" text-anchor="middle" font-size="12" font-weight="900" fill="#fde047">1 個波長 λ</text>
        <line x1="${20 + oneWavePx * 0.25}" y1="120" x2="${20 + oneWavePx * 0.25}" y2="${120 - A}" stroke="#4ade80" stroke-width="2.5"/>
        <text x="${26 + oneWavePx * 0.25}" y="${120 - A / 2}" font-size="12" font-weight="900" fill="#4ade80">振幅 A</text>
      `;
    }

    container.querySelector("#playWaveToneBtn").addEventListener("click", () => {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const f = +container.querySelector("#waveF").value * 100;
        const A = +container.querySelector("#waveA").value;
        osc.type = "sine";
        osc.frequency.value = f;
        gain.gain.value = (A / 75) * 0.25;
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        setTimeout(() => { osc.stop(); ctx.close(); }, 600);
      } catch (_) {}
    });

    container.querySelectorAll("input").forEach((el) => el.addEventListener("input", update));
    update();
  }

  // 14. 理化實驗室：比熱與升溫速度對比實驗室（H = m·s·ΔT）
  function renderSciHeatLab(container) {
    const MATERIALS = [
      { name: "純水 (s = 1.00)", s: 1.0, color: "#38bdf8" },
      { name: "酒精 (s = 0.60)", s: 0.6, color: "#a78bfa" },
      { name: "鋁塊 (s = 0.22)", s: 0.22, color: "#94a3b8" },
      { name: "鐵塊 (s = 0.11)", s: 0.11, color: "#64748b" },
      { name: "銅塊 (s = 0.09)", s: 0.09, color: "#f97316" }
    ];
    container.innerHTML = `
      <div class="lab-grid">
        <div>
          <h3>🔥 比熱與升溫速度對比實驗室（H = m·s·ΔT）</h3>
          <p class="muted-text">把相同熱量同時加在「自選物質」與「等質量純水」上，一眼看懂為什麼比熱越小、升溫越快！</p>
          <div class="lab-controls">
            <div class="control-row">
              <label>選擇測試物質：</label>
              <select id="heatMat" class="text-input" style="max-width:220px;">
                ${MATERIALS.map((m, i) => `<option value="${i}" ${i === 3 ? "selected" : ""}>${m.name}</option>`).join("")}
              </select>
            </div>
            <div class="control-row"><label>物質質量 m：<strong id="vHeatM">100</strong> g</label><input type="range" id="heatM" min="50" max="300" step="50" value="100" /></div>
            <div class="control-row"><label>加熱提供熱量 H：<strong id="vHeatH">1100</strong> cal</label><input type="range" id="heatH" min="500" max="3000" step="100" value="1100" /></div>
          </div>
          <div class="lab-banner" id="heatBanner"></div>
        </div>
        <div class="lab-canvas-wrap">
          <svg id="heatSvg" viewBox="0 0 460 250" style="width:100%;height:auto;background:#f8fafc;border-radius:12px;"></svg>
        </div>
      </div>
    `;

    function update() {
      const mat = MATERIALS[+container.querySelector("#heatMat").value];
      const m = +container.querySelector("#heatM").value;
      const H = +container.querySelector("#heatH").value;
      container.querySelector("#vHeatM").textContent = m;
      container.querySelector("#vHeatH").textContent = H;

      const dTMat = H / (m * mat.s);
      const dTWater = H / (m * 1.0);
      const tMat = Math.min(180, 25 + dTMat);
      const tWater = Math.min(100, 25 + dTWater);

      container.querySelector("#heatBanner").innerHTML =
        `<strong>${mat.name}</strong>：ΔT ＝ H ÷ (m×s) ＝ <strong style="color:#dc2626">+${dTMat.toFixed(1)} °C</strong>（末溫 ${tMat.toFixed(1)}°C）<br/>對照組 <strong>等質量純水</strong>：ΔT ＝ <strong style="color:#0369a1">+${dTWater.toFixed(1)} °C</strong>（末溫 ${tWater.toFixed(1)}°C）`;

      const barMat = Math.min(140, (tMat / 180) * 140);
      const barWater = Math.min(140, (tWater / 180) * 140);

      container.querySelector("#heatSvg").innerHTML = `
        <text x="120" y="28" text-anchor="middle" font-size="14" font-weight="900" fill="#0f172a">${mat.name.split(" ")[0]}（m=${m}g）</text>
        <rect x="92" y="46" width="56" height="150" rx="28" fill="#e2e8f0" stroke="#475569" stroke-width="2.5"/>
        <rect x="102" y="${188 - barMat}" width="36" height="${barMat}" rx="16" fill="#ef4444"/>
        <text x="120" y="220" text-anchor="middle" font-size="14" font-weight="900" fill="#dc2626">${tMat.toFixed(1)} °C</text>
        <text x="120" y="238" text-anchor="middle" font-size="11.5" font-weight="700" fill="#64748b">初溫 25°C ➔ 升溫 ${dTMat.toFixed(1)}°C</text>

        <text x="340" y="28" text-anchor="middle" font-size="14" font-weight="900" fill="#0369a1">對照組：純水（m=${m}g）</text>
        <rect x="312" y="46" width="56" height="150" rx="28" fill="#e2e8f0" stroke="#0284c7" stroke-width="2.5"/>
        <rect x="322" y="${188 - barWater}" width="36" height="${barWater}" rx="16" fill="#0284c7"/>
        <text x="340" y="220" text-anchor="middle" font-size="14" font-weight="900" fill="#0369a1">${tWater.toFixed(1)} °C</text>
        <text x="340" y="238" text-anchor="middle" font-size="11.5" font-weight="700" fill="#64748b">初溫 25°C ➔ 升溫 ${dTWater.toFixed(1)}°C</text>
      `;
    }

    container.querySelectorAll("input, select").forEach((el) => el.addEventListener("input", update));
    update();
  }

  // 15. 理化實驗室：直線運動 v-t 圖與位移面積實驗室
  function renderSciMotionLab(container) {
    container.innerHTML = `
      <div class="lab-grid">
        <div>
          <h3>🏎️ 直線運動 v-t 圖與位移面積實驗室</h3>
          <p class="muted-text">調整初速度 v₀、加速度 a 與時間 t，直接觀察 v-t 圖的斜率（加速度）與線下黃色面積（總位移）！</p>
          <div class="lab-controls">
            <div class="control-row"><label>初速度 v₀：<strong id="vMotV0">4</strong> m/s</label><input type="range" id="motV0" min="0" max="16" value="4" /></div>
            <div class="control-row"><label>加速度 a：<strong id="vMotA">2</strong> m/s²</label><input type="range" id="motA" min="-2" max="5" step="0.5" value="2" /></div>
            <div class="control-row"><label>經過時間 t：<strong id="vMotT">6</strong> s</label><input type="range" id="motT" min="2" max="10" value="6" /></div>
          </div>
          <div class="lab-banner" id="motionBanner"></div>
        </div>
        <div class="lab-canvas-wrap">
          <svg id="motionSvg" viewBox="0 0 460 250" style="width:100%;height:auto;background:#f8fafc;border-radius:12px;"></svg>
        </div>
      </div>
    `;

    function update() {
      const v0 = +container.querySelector("#motV0").value;
      const a = +container.querySelector("#motA").value;
      const t = +container.querySelector("#motT").value;
      container.querySelector("#vMotV0").textContent = v0;
      container.querySelector("#vMotA").textContent = a;
      container.querySelector("#vMotT").textContent = t;

      const vEnd = v0 + a * t;
      const disp = v0 * t + 0.5 * a * t * t;
      const typeLabel = a === 0 ? "等速度運動（水平線）" : a > 0 ? "等加速度運動（斜向右上方）" : "等減速度運動（斜向右下方）";

      container.querySelector("#motionBanner").innerHTML =
        `運動類型：<strong>${typeLabel}</strong><br/>末速度 v ＝ v₀ + a·t ＝ <strong style="color:#0369a1">${vEnd.toFixed(1)} m/s</strong><br/>總位移 Δx（線下面積）＝ ½(v₀+v)·t ＝ <strong style="color:#d97706">${disp.toFixed(1)} m</strong>`;

      const ox = 55;
      const oy = 185;
      const maxT = 10;
      const maxV = 45;
      const xEnd = ox + (t / maxT) * 360;
      const yStart = Math.max(25, Math.min(225, oy - (v0 / maxV) * 155));
      const yEnd = Math.max(25, Math.min(225, oy - (vEnd / maxV) * 155));

      container.querySelector("#motionSvg").innerHTML = `
        <line x1="${ox}" y1="${oy}" x2="430" y2="${oy}" stroke="#334155" stroke-width="2"/>
        <line x1="${ox}" y1="225" x2="${ox}" y2="20" stroke="#334155" stroke-width="2"/>
        <text x="430" y="${oy + 18}" text-anchor="end" font-size="12" font-weight="800" fill="#334155">時間 t (s)</text>
        <text x="${ox - 8}" y="30" text-anchor="end" font-size="12" font-weight="800" fill="#334155">v (m/s)</text>
        <polygon points="${ox},${oy} ${ox},${yStart} ${xEnd},${yEnd} ${xEnd},${oy}" fill="#fde68a" opacity="0.78"/>
        <line x1="${ox}" y1="${yStart}" x2="${xEnd}" y2="${yEnd}" stroke="#dc2626" stroke-width="3.5"/>
        <circle cx="${ox}" cy="${yStart}" r="5" fill="#0284c7"/>
        <circle cx="${xEnd}" cy="${yEnd}" r="5" fill="#dc2626"/>
        <text x="${(ox + xEnd) / 2}" y="${Math.min(oy - 10, (oy + Math.min(yStart, yEnd)) / 2 + 12)}" text-anchor="middle" font-size="13" font-weight="900" fill="#92400e">位移面積 = ${disp.toFixed(1)} m</text>
        <text x="${xEnd}" y="${oy + 16}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">t = ${t}s</text>
        <text x="${xEnd + 6}" y="${yEnd - 6}" font-size="11.5" font-weight="900" fill="#dc2626">v=${vEnd.toFixed(1)}</text>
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
    sci_ohm: renderSciOhmLab,
    sci_optics: renderSciOpticsLab,
    sci_wave: renderSciWaveLab,
    sci_heat: renderSciHeatLab,
    sci_motion: renderSciMotionLab
  };

  return {
    render(labId, container) {
      const fn = registry[labId] || renderFractionLab;
      fn(container);
    }
  };
})();
