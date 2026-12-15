/**
 * 無限動態出題引擎（涵蓋國小銜接～國三會考全部 20 個單元）
 * 每個單元皆由演算法動態生成合理參數與干擾選項，附帶第一步提示與完整白話解析。
 */
window.QuestionEngine = (function () {
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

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

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function makeNumericMCQ(prompt, ans, distractors, hint, explanation, unitId, suffix = "") {
    const set = new Set([String(ans)]);
    const opts = [String(ans)];
    for (const d of distractors) {
      const s = String(d);
      if (!set.has(s)) {
        set.add(s);
        opts.push(s);
      }
      if (opts.length === 4) break;
    }
    let delta = 1;
    while (opts.length < 4) {
      const cand = String(Number(ans) + delta);
      if (!set.has(cand)) {
        set.add(cand);
        opts.push(cand);
      }
      delta = delta > 0 ? -delta : -delta + 1;
    }
    const shuffled = shuffle(opts);
    return {
      unitId,
      prompt,
      options: shuffled.map((x) => `${x}${suffix}`),
      answerIndex: shuffled.indexOf(String(ans)),
      hint,
      explanation
    };
  }

  function makeTextMCQ(prompt, correctText, wrongTexts, hint, explanation, unitId) {
    const uniqueWrong = [...new Set(wrongTexts.filter((w) => w !== correctText))].slice(0, 3);
    const shuffled = shuffle([correctText, ...uniqueWrong]);
    return {
      unitId,
      prompt,
      options: shuffled,
      answerIndex: shuffled.indexOf(correctText),
      hint,
      explanation
    };
  }

  const generators = {
    // 1. 國小：四則運算
    elem_ops() {
      const a = randInt(20, 50);
      const b = randInt(2, 6);
      const c = randInt(3, 9);
      const d = randInt(1, 5);
      const ans = a - b * (c - d);
      const wrong1 = (a - b) * (c - d);
      const wrong2 = a - b * c - d;
      const wrong3 = ans + b * 2;
      return makeNumericMCQ(
        `計算下列算式的值：\n${a} - ${b} × (${c} - ${d})`,
        ans,
        [wrong1, wrong2, wrong3],
        `第一步先算小括號裡面的 (${c} - ${d})，再做乘法，最後才做減法！`,
        `① 先算括號：${c} - ${d} = ${c - d}\n② 再算乘法：${b} × ${c - d} = ${b * (c - d)}\n③ 最後減法：${a} - ${b * (c - d)} = ${ans}`,
        "elem_ops"
      );
    },

    // 2. 國小：分數通分
    elem_fraction() {
      const pairs = [[2, 3], [3, 4], [2, 5], [3, 5], [4, 6], [3, 8]];
      const [d1, d2] = pick(pairs);
      const n1 = randInt(1, d1 - 1);
      const n2 = randInt(1, d2 - 1);
      const cd = lcm(d1, d2);
      const sumN = n1 * (cd / d1) + n2 * (cd / d2);
      const g = gcd(sumN, cd);
      const ans = `${sumN / g}/${cd / g}`;
      const wrong1 = `${n1 + n2}/${d1 + d2}`;
      const wrong2 = `${sumN + 1}/${cd}`;
      const wrong3 = `${Math.max(1, sumN - 1)}/${cd}`;
      return makeTextMCQ(
        `計算異分母分數加法（請化為最簡分數）：\n${n1}/${d1} ＋ ${n2}/${d2} ＝ ？`,
        ans,
        [wrong1, wrong2, wrong3],
        `分母 ${d1} 和 ${d2} 的最小公倍數是 ${cd}，先把兩個分數都通分成分母 ${cd}！`,
        `① 通分：${n1}/${d1} = ${n1 * (cd / d1)}/${cd}，${n2}/${d2} = ${n2 * (cd / d2)}/${cd}\n② 相加：${sumN}/${cd}\n③ 約分得最簡分數：${ans}`,
        "elem_fraction"
      );
    },

    // 3. 國小：因數倍數
    elem_factor() {
      const k = randInt(2, 6);
      const p1 = pick([2, 3, 5]);
      const p2 = pick([4, 5, 7].filter((x) => gcd(x, p1) === 1));
      const a = k * p1;
      const b = k * p2;
      const askLcm = Math.random() > 0.5;
      if (askLcm) {
        const ans = lcm(a, b);
        return makeNumericMCQ(
          `求 ${a} 與 ${b} 的「最小公倍數」是多少？`,
          ans,
          [gcd(a, b), a * b, ans / 2],
          `先找出兩數的最大公因數 ${k}，最小公倍數 ＝ 兩數相乘 ÷ 最大公因數！`,
          `${a} = ${k} × ${p1}，${b} = ${k} × ${p2}\n最小公倍數 = ${k} × ${p1} × ${p2} = ${ans}`,
          "elem_factor"
        );
      }
      const ans = gcd(a, b);
      return makeNumericMCQ(
        `求 ${a} 與 ${b} 的「最大公因數」是多少？`,
        ans,
        [ans * 2, lcm(a, b), Math.max(1, ans - 1)],
        `用短除法找出能同時整除 ${a} 與 ${b} 的最大整數！`,
        `${a} = ${k} × ${p1}，${b} = ${k} × ${p2}（${p1} 與 ${p2} 互質）\n最大公因數 = ${ans}`,
        "elem_factor"
      );
    },

    // 4. 國小：比與百分率
    elem_ratio() {
      const price = pick([400, 500, 800, 1000, 1200, 2000]);
      const discount = pick([60, 70, 75, 80, 85, 90]);
      const ans = (price * discount) / 100;
      const label = discount % 10 === 0 ? `${discount / 10} 折` : `${discount} 折`;
      return makeNumericMCQ(
        `一件定價 ${price} 元的運動外套，週年慶打 ${label}，請問特價多少元？`,
        ans,
        [price - ans, price - discount, ans + 100],
        `打 ${label} 代表要付原價的 ${discount}%（乘以 ${discount / 100}）！`,
        `特價 ＝ 定價 × 折扣 ＝ ${price} × ${discount / 100} ＝ ${ans} 元`,
        "elem_ratio",
        " 元"
      );
    },

    // 5. 國一上：負數與四則
    g7_negative() {
      const type = randInt(0, 1);
      if (type === 0) {
        const a = randInt(-9, -2);
        const b = randInt(2, 6);
        const c = randInt(-8, -2);
        const ans = a * b - c;
        return makeNumericMCQ(
          `計算：(${a}) × ${b} - (${c}) ＝ ？`,
          ans,
          [a * b + c, -ans, a * (b - c)],
          `先算乘法 (${a}) × ${b}，注意後面的「減負數」會變「加正數」！`,
          `① (${a}) × ${b} = ${a * b}\n② 減去 (${c}) 等於加上 ${Math.abs(c)}\n③ ${a * b} + ${Math.abs(c)} = ${ans}`,
          "g7_negative"
        );
      }
      const n = randInt(2, 6);
      const m = randInt(2, 5);
      const ans = n * n - m * m;
      return makeNumericMCQ(
        `計算：(-${n})² + (-${m}²) ＝ ？`,
        ans,
        [n * n + m * m, -n * n - m * m, -n * n + m * m],
        `小心括號！(-${n})² 是負數一起平方變正，但 -${m}² 沒有括號負號留在外面！`,
        `① (-${n})² = +${n * n}\n② -${m}² = -${m * m}\n③ ${n * n} + (-${m * m}) = ${ans}`,
        "g7_negative"
      );
    },

    // 6. 國一上：指數律與科學記號
    g7_exponent() {
      const toSup = (val) =>
        String(val).replace(/[0-9+\-]/g, (ch) => ({ "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "+": "⁺", "-": "⁻" }[ch] || ch));
      const base = pick([2, 3, 5, 10]);
      const m = randInt(4, 9);
      const n = randInt(2, 5);
      const k = randInt(1, 3);
      const ansPow = m + n - k;
      return makeTextMCQ(
        `利用指數律化簡：${base}${toSup(m)} × ${base}${toSup(n)} ÷ ${base}${toSup(k)} ＝ ？`,
        `${base}${toSup(ansPow)}`,
        [`${base}${toSup(m * n - k)}`, `${base}${toSup(m + n + k)}`, `${base}${toSup(Math.max(1, m - n + k))}`],
        `同底數相乘「指數相加」，相除「指數相減」！`,
        `指數部分計算：${m} + ${n} - ${k} = ${ansPow}\n所以結果為 ${base}${toSup(ansPow)}`,
        "g7_exponent"
      );
    },

    // 7. 國一上：一元一次方程式
    g7_linear_eq() {
      const a = randInt(2, 5);
      const c = randInt(1, a - 1);
      const x = randInt(-4, 7);
      const b = randInt(1, 9);
      const d = (a - c) * x + b;
      const dStr = d >= 0 ? `+ ${d}` : `- ${Math.abs(d)}`;
      return makeNumericMCQ(
        `解一元一次方程式：\n${a}x + ${b} ＝ ${c === 1 ? "" : c}x ${dStr}`,
        x,
        [x + 1, -x, x - 2],
        `把右邊的 ${c === 1 ? "" : c}x 移到左邊變減，把左邊的 +${b} 移到右邊變減！`,
        `① 移項：(${a} - ${c})x = ${d} - ${b}\n② 化簡：${a - c}x = ${d - b}\n③ 同除以 ${a - c}：x = ${x}`,
        "g7_linear_eq"
      );
    },

    // 8. 國一下：二元一次聯立方程式
    g7_systems() {
      const x = randInt(1, 7);
      const y = randInt(1, 7);
      const s1 = x + y;
      const s2 = 2 * x - y;
      return makeNumericMCQ(
        `解聯立方程式：\n① x + y = ${s1}\n② 2x - y = ${s2}\n請問 x 的值是多少？`,
        x,
        [y, x + 2, x - 1],
        `觀察兩式的 y 係數分別是 +1 和 -1，把①式與②式直接「相加」就能消掉 y！`,
        `① ＋ ②：(x + 2x) + (y - y) = ${s1} + (${s2})\n3x = ${s1 + s2} ➔ x = ${x}（代回得 y = ${y}）`,
        "g7_systems"
      );
    },

    // 9. 國一下：直角坐標與圖形
    g7_coord() {
      const a = randInt(1, 4);
      const b = randInt(1, 4);
      const k = randInt(1, 3);
      const c = a * b * k;
      const xInt = c / a;
      const yInt = c / b;
      return makeTextMCQ(
        `直線方程式 ${a}x + ${b}y = ${c} 與 x 軸的交點坐標為何？`,
        `(${xInt}, 0)`,
        [`(0, ${yInt})`, `(0, ${xInt})`, `(${yInt}, 0)`],
        `在 x 軸上的點，y 坐標一定是 0！把 y = 0 代入方程式就能解出 x！`,
        `令 y = 0 代入：${a}x + 0 = ${c} ➔ x = ${xInt}\n所以與 x 軸交點為 (${xInt}, 0)`,
        "g7_coord"
      );
    },

    // 10. 國一下：一元一次不等式
    g7_inequality() {
      const a = randInt(2, 5);
      const xBound = randInt(-5, 4);
      const c = randInt(2, 8);
      const rhs = c - a * xBound;
      // c - a*x >= rhs  => -a*x >= rhs - c => x <= xBound
      return makeNumericMCQ(
        `解不等式：${c} - ${a}x ≧ ${rhs}\n請問 x 的「最大整數解」是多少？`,
        xBound,
        [xBound + 1, xBound - 1, -xBound],
        `移項後兩邊要同除以負數 (-${a})，記得不等號開口一定要反轉！`,
        `① 移項：-${a}x ≧ ${rhs - c}\n② 兩邊同除以 -${a}（方向反轉！）：x ≦ ${xBound}\n③ 所以最大整數解為 ${xBound}`,
        "g7_inequality"
      );
    },

    // 11. 國二上：乘法公式
    g8_poly() {
      const base = pick([100, 200, 50]);
      const d = randInt(1, 5);
      const ans = base * base - d * d;
      return makeNumericMCQ(
        `利用平方差公式快速計算：\n${base + d} × ${base - d} ＝ ？`,
        ans,
        [base * base + d * d, base * base - d, ans - 10],
        `把兩個數改寫成 (${base} + ${d})(${base} - ${d})，套用 (a+b)(a-b) = a² - b²！`,
        `${base + d} × ${base - d} = (${base} + ${d})(${base} - ${d}) = ${base}² - ${d}² = ${base * base} - ${d * d} = ${ans}`,
        "g8_poly"
      );
    },

    // 12. 國二上：畢氏定理
    g8_pythagorean() {
      const triples = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [7, 24, 25], [9, 12, 15]];
      const [a, b, c] = pick(triples);
      const askHyp = Math.random() > 0.5;
      if (askHyp) {
        return makeNumericMCQ(
          `一直角三角形的兩股長分別為 ${a} 公分與 ${b} 公分，請問斜邊長為多少公分？`,
          c,
          [a + b, c + 2, Math.abs(b - a)],
          `套用畢氏定理：斜邊² ＝ ${a}² ＋ ${b}²！`,
          `c² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c}\n開根號得 c = ${c} 公分`,
          "g8_pythagorean",
          " 公分"
        );
      }
      return makeNumericMCQ(
        `一直角三角形的斜邊長為 ${c} 公分，其中一股長為 ${a} 公分，請問另一股長多少公分？`,
        b,
        [c - a, c + a, b + 2],
        `注意 ${c} 是最長的斜邊！所以另一股² ＝ 斜邊² － 已知股²！`,
        `b² = ${c}² - ${a}² = ${c * c} - ${a * a} = ${b * b}\n開根號得另一股長為 ${b} 公分`,
        "g8_pythagorean",
        " 公分"
      );
    },

    // 13. 國二上：因式分解與一元二次方程式
    g8_factoring() {
      const r1 = randInt(1, 6);
      const r2 = randInt(r1 + 1, 8);
      const b = -(r1 + r2);
      const c = r1 * r2;
      const sumAns = r1 + r2;
      return makeTextMCQ(
        `解一元二次方程式：x² ${b}x + ${c} = 0\n請問兩根分別為何？`,
        `x = ${r1} 或 ${r2}`,
        [`x = -${r1} 或 -${r2}`, `x = ${r1} 或 -${r2}`, `x = 0 或 ${sumAns}`],
        `用十字交乘法找兩個數：乘起來等於 +${c}，加起來等於 ${b}！`,
        `十字交乘分解為 (x - ${r1})(x - ${r2}) = 0\n因此 x = ${r1} 或 x = ${r2}`,
        "g8_factoring"
      );
    },

    // 14. 國二下：等差數列與級數
    g8_sequence() {
      const a1 = randInt(2, 9);
      const d = randInt(2, 6);
      const n = randInt(6, 12);
      const an = a1 + (n - 1) * d;
      return makeNumericMCQ(
        `已知一等差數列首項 a₁ = ${a1}，公差 d = ${d}，請問第 ${n} 項 a_${n} 是多少？`,
        an,
        [a1 + n * d, a1 + (n - 2) * d, an + d * 2],
        `從第 1 項走到第 ${n} 項總共走了 (${n} - 1) 步公差喔！`,
        `套用公式 aₙ = a₁ + (n - 1)d\na_${n} = ${a1} + (${n} - 1) × ${d} = ${a1} + ${(n - 1) * d} = ${an}`,
        "g8_sequence"
      );
    },

    // 15. 國二下：多邊形內外角與幾何
    g8_geometry() {
      const n = pick([5, 6, 8, 9, 10, 12]);
      const ext = 360 / n;
      const interior = 180 - ext;
      return makeNumericMCQ(
        `請問一個正 ${n} 邊形的每一個「內角」是多少度？`,
        interior,
        [ext, (n - 2) * 180, interior - 15],
        `最快解法：先用外角和 360° ÷ ${n} 算出一個外角，再用 180° 減去外角！`,
        `① 每個外角 = 360° ÷ ${n} = ${ext}°\n② 每個內角 = 180° - ${ext}° = ${interior}°`,
        "g8_geometry",
        "°"
      );
    },

    // 16. 國三上：相似形面積比
    g9_similar() {
      const m = randInt(2, 5);
      const n = randInt(m + 1, 7);
      const area1 = m * m * 2;
      const area2 = n * n * 2;
      return makeNumericMCQ(
        `兩個相似三角形的對應邊長比為 ${m} : ${n}。若較小三角形的面積為 ${area1} 平方公分，請問較大三角形的面積為多少平方公分？`,
        area2,
        [(area1 * n) / m, area2 + 10, m * n * 2],
        `小心陷阱！相似圖形的「面積比」等於「邊長比的平方」（${m}² : ${n}²）！`,
        `邊長比 = ${m} : ${n} ➔ 面積比 = ${m * m} : ${n * n}\n設大三角形面積為 A：${m * m} : ${n * n} = ${area1} : A ➔ A = ${area2}`,
        "g9_similar",
        " 平方公分"
      );
    },

    // 17. 國三上：圓心角與圓周角
    g9_circle() {
      const arc = pick([64, 72, 84, 96, 108, 124, 140]);
      const inscribed = arc / 2;
      return makeNumericMCQ(
        `圓 O 中，已知弧 AB 的度數為 ${arc}°，請問弧 AB 所對的「圓周角」是多少度？`,
        inscribed,
        [arc, 180 - arc, 180 - inscribed],
        `牢記核心定理：圓心角＝所對弧度，圓周角＝所對弧度的一半！`,
        `圓周角 = ½ × 弧 AB 度數 = ½ × ${arc}° = ${inscribed}°`,
        "g9_circle",
        "°"
      );
    },

    // 18. 國三上：二次函數頂點與極值
    g9_quadratic() {
      const a = pick([-3, -2, -1, 1, 2, 3]);
      const h = randInt(-5, 5);
      const k = randInt(-6, 8);
      const hStr = h === 0 ? "x²" : `(x ${h > 0 ? "- " + h : "+ " + Math.abs(h)})²`;
      const kStr = k === 0 ? "" : k > 0 ? ` + ${k}` : ` - ${Math.abs(k)}`;
      const extremeWord = a > 0 ? "最小值" : "最大值";
      const wrongWord = a > 0 ? "最大值" : "最小值";
      return makeTextMCQ(
        `關於二次函數 y = ${a === 1 ? "" : a === -1 ? "-" : a}${hStr}${kStr}，下列敘述何者正確？`,
        `頂點為 (${h}, ${k})，且有${extremeWord} ${k}`,
        [
          `頂點為 (${-h}, ${k})，且有${extremeWord} ${k}`,
          `頂點為 (${h}, ${k})，且有${wrongWord} ${k}`,
          `頂點為 (${h}, ${-k})，且有${extremeWord} ${-k}`
        ],
        `令括號內等於 0 找到頂點 x 坐標 h；a > 0 笑臉開口向上有最小值，a < 0 哭臉向下有最大值！`,
        `① a = ${a} ${a > 0 ? "> 0（開口向上，有最小值）" : "< 0（開口向下，有最大值）"}\n② 頂點為 (${h}, ${k})，極值即為 y = ${k}`,
        "g9_quadratic"
      );
    },

    // 19. 國三下：機率與統計
    g9_prob_stat() {
      const red = randInt(2, 6);
      const blue = randInt(2, 6);
      const total = red + blue;
      const g = gcd(red, total);
      const ans = `${red / g}/${total / g}`;
      return makeTextMCQ(
        `一個不透明袋子裡有 ${red} 顆紅球與 ${blue} 顆藍球（每顆被抽到機會相等）。隨機抽出一顆，抽到「紅球」的機率是多少？`,
        ans,
        [`${red}/${blue}`, `${blue}/${total}`, `1/${red}`],
        `機率 ＝ 紅球顆數 ÷ 袋子裡的總球數（記得把紅球和藍球加起來當分母）！`,
        `總球數 = ${red} + ${blue} = ${total} 顆\n抽到紅球機率 = ${red} / ${total} = ${ans}`,
        "g9_prob_stat"
      );
    },

    // 20. 國三下：立體圖形體積
    g9_solid() {
      const r = randInt(2, 5);
      const h = pick([3, 6, 9, 12]);
      const isCone = Math.random() > 0.5;
      if (isCone) {
        const ans = (r * r * h) / 3;
        return makeTextMCQ(
          `一個圓錐的底面半徑為 ${r} 公分、高為 ${h} 公分，請問它的體積是多少立方公分？`,
          `${ans}π`,
          [`${r * r * h}π`, `${2 * r * h}π`, `${ans * 2}π`],
          `錐體體積 ＝ ⅓ × 底面積 (πr²) × 高！`,
          `圓錐體積 = ⅓ × (π × ${r}²) × ${h} = ⅓ × ${r * r * h}π = ${ans}π 立方公分`,
          "g9_solid"
        );
      }
      const ans = r * r * h;
      return makeTextMCQ(
        `一個圓柱的底面半徑為 ${r} 公分、高為 ${h} 公分，請問它的體積是多少立方公分？`,
        `${ans}π`,
        [`${ans / 3}π`, `${2 * r * h}π`, `${r * h}π`],
        `柱體體積 ＝ 底面積 (πr²) × 柱高！`,
        `圓柱體積 = (π × ${r}²) × ${h} = ${r * r}π × ${h} = ${ans}π 立方公分`,
        "g9_solid"
      );
    }
  };

  return {
    generate(unitId) {
      const fn = generators[unitId] || generators.g7_negative;
      return fn();
    },
    generateByGrade(grade) {
      const pool =
        grade === "all"
          ? window.MATHQUEST_CURRICULUM
          : window.MATHQUEST_CURRICULUM.filter((u) => u.grade === grade);
      const unit = pick(pool);
      return { ...this.generate(unit.id), unitTitle: unit.title };
    },
    generateByUnitIds(unitIds) {
      const pool =
        !unitIds || !unitIds.length
          ? window.MATHQUEST_CURRICULUM
          : window.MATHQUEST_CURRICULUM.filter((u) => unitIds.includes(u.id));
      const unit = pick(pool);
      return { ...this.generate(unit.id), unitTitle: unit.title };
    }
  };
})();
