/**
 * 擴充 11 大課本章節專屬動態出題引擎（數學 6 章 ＋ 理化 1 章 ＋ 英文 4 章）
 * 自動掛載到 window.QuestionEngine.generate(unitId)，支援地圖闖關、魔王戰與每週競賽！
 */
(function () {
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function buildQ(prompt, correct, distractors, hint, explanation) {
    const opts = [String(correct)];
    for (const d of distractors) {
      const s = String(d);
      if (!opts.includes(s)) opts.push(s);
    }
    while (opts.length < 4) opts.push(`${correct} (誤)`);
    const finalOpts = opts.slice(0, 4);
    for (let i = finalOpts.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [finalOpts[i], finalOpts[j]] = [finalOpts[j], finalOpts[i]];
    }
    return {
      prompt,
      options: finalOpts,
      answerIndex: finalOpts.indexOf(String(correct)),
      hint,
      explanation
    };
  }

  const EXTRA_GENERATORS = {
    // ==================== 📐 數學 6 章 ====================
    g7_fraction_ops() {
      const mode = randInt(1, 3);
      if (mode === 1) {
        const pairs = [
          { a: 24, b: 36, gcd: 12, lcm: 72 },
          { a: 18, b: 24, gcd: 6, lcm: 72 },
          { a: 30, b: 45, gcd: 15, lcm: 90 },
          { a: 28, b: 42, gcd: 14, lcm: 84 }
        ];
        const p = pick(pairs);
        return buildQ(
          `求 ${p.a} 與 ${p.b} 的最大公因數與最小公倍數分別為何？`,
          `最大公因數 ${p.gcd}，最小公倍數 ${p.lcm}`,
          [
            `最大公因數 ${p.gcd / 2}，最小公倍數 ${p.lcm}`,
            `最大公因數 ${p.gcd}，最小公倍數 ${p.lcm * 2}`,
            `最大公因數 ${p.lcm}，最小公倍數 ${p.gcd}`
          ],
          "先做質因數分解：公因數取共同質因數的較小次方，公倍數取所有質因數的較大次方。",
          `${p.a} 與 ${p.b} 的最大公因數為 ${p.gcd}，最小公倍數為 ${p.lcm}！`
        );
      }
      if (mode === 2) {
        return buildQ(
          `計算負分數除法：(-3/4) ÷ (9/8) ＝ ？`,
          "-2/3",
          ["2/3", "-27/32", "-3/2"],
          "異號相除結果為負，除法改為乘以倒數 (8/9) 再交叉約分！",
          "(-3/4) × (8/9) = -(24/36) = -2/3。"
        );
      }
      const n = pick([
        { num: 72, ans: "2³ × 3²", w: ["2² × 3³", "2⁴ × 3", "8 × 9"] },
        { num: 60, ans: "2² × 3 × 5", w: ["2 × 3² × 5", "4 × 3 × 5", "2³ × 3 × 5"] },
        { num: 90, ans: "2 × 3² × 5", w: ["2² × 3 × 5", "9 × 10", "2 × 3 × 5²"] }
      ]);
      return buildQ(
        `將整數 ${n.num} 寫成標準分解式（質因數分解），下列何者正確？`,
        n.ans,
        n.w,
        "用短除法一路除以最小質數 2, 3, 5... 直到商為 1，且底數必須全部是質數！",
        `${n.num} = ${n.ans}（注意標準分解式的底數只能是質數，不能寫 4、8、9 等合數）。`
      );
    },

    g7_proportion() {
      const mode = randInt(1, 2);
      if (mode === 1) {
        const k = pick([24, 36, 48, 60]);
        const x1 = pick([3, 4, 6]);
        const y1 = k / x1;
        const x2 = pick([2, 6, 8, 12].filter((v) => v !== x1 && k % v === 0));
        const y2 = k / x2;
        return buildQ(
          `已知 y 與 x 成反比，且當 x = ${x1} 時，y = ${y1}。請問當 x = ${x2} 時，y 是多少？`,
          String(y2),
          [String(Math.round((y1 * x2) / x1)), String(y2 + 2), String(Math.max(1, y2 - 2))],
          "反比代表相乘為定值：x × y = k，先算出 k 再除以新的 x！",
          `因為成反比，k = ${x1} × ${y1} = ${k}。當 x = ${x2} 時，y = ${k} ÷ ${x2} = ${y2}！`
        );
      }
      const a = randInt(2, 5);
      const b = randInt(3, 7);
      const ans = 2 * a + b;
      return buildQ(
        `若 x : y = ${a} : ${b}（且 x, y 均不為 0），則 (2x + y) : y 的比值是多少？`,
        `${ans}/${b}`,
        [`${a + b}/${b}`, `${2 * a}/${b}`, `${ans}/${a}`],
        "設參數法最快！設 x = " + a + "r、y = " + b + "r，直接代入就會把 r 約掉！",
        `設 x = ${a}r、y = ${b}r，則 (2x + y) / y = (${2 * a}r + ${b}r) / ${b}r = ${ans}/${b}！`
      );
    },

    g8_quadratic_eq() {
      const mode = randInt(1, 2);
      if (mode === 1) {
        const half = randInt(2, 6);
        const b = 2 * half;
        return buildQ(
          `用配方法解一元二次方程式 x² - ${b}x + 5 = 0 時，移項後兩邊應同時加上哪一個常數，才能配成完全平方？`,
          String(half * half),
          [String(b), String(half), String(b * b)],
          "口訣：加上「一次項係數一半的平方」，也就是 (b / 2)²！",
          `一次項係數為 -${b}，一半是 -${half}，平方為 (-${half})² = ${half * half}，可配成 (x - ${half})²！`
        );
      }
      const cases = [
        { eq: "x² - 4x + 4 = 0", ans: "重根（兩相等實根）", d: "(-4)² - 4(1)(4) = 0" },
        { eq: "x² - 5x + 3 = 0", ans: "兩相異實根", d: "(-5)² - 4(1)(3) = 13 > 0" },
        { eq: "x² + 2x + 5 = 0", ans: "無實數解", d: "2² - 4(1)(5) = -16 < 0" }
      ];
      const c = pick(cases);
      return buildQ(
        `利用判別式 D = b² - 4ac 判斷，方程式 ${c.eq} 的解的情形為何？`,
        c.ans,
        ["兩相異實根", "重根（兩相等實根）", "無實數解", "無限多組解"].filter((x) => x !== c.ans),
        "套用判別式 D = b² - 4ac：D > 0 兩相異實根、D = 0 重根、D < 0 無實數解！",
        `計算判別式 D = ${c.d} ➔ 因此為「${c.ans}」！`
      );
    },

    g8_compass() {
      const pool = [
        {
          q: "欲用尺規作圖將線段 AB 分成 1 : 3 兩段，最少需要作幾次「中垂線作圖」？",
          a: "2 次",
          w: ["1 次", "3 次", "4 次"],
          h: "第 1 次切一半變成 2:2，第 2 次再把左半邊切一半就出現 1:3 囉！",
          e: "1:3 共 4 份，只要切出中點（第1次），再切左半段中點（第2次），共 2 次即可！"
        },
        {
          q: "已知直線 L 是線段 AB 的中垂線，點 P 在直線 L 上。若 PA = 13 公分，則 PB 長為多少公分？",
          a: "13 公分",
          w: ["6.5 公分", "26 公分", "無法確定"],
          h: "回想中垂線黃金性質：中垂線上任一點到線段「兩端點」等距！",
          e: "中垂線上任一點到兩端點距離相等，故 PB = PA = 13 公分！"
        },
        {
          q: "已知射線 OP 平分 ∠AOB，點 P 到 OA 的垂直距離為 7 公分，則點 P 到 OB 的垂直距離為多少？",
          a: "7 公分",
          w: ["3.5 公分", "14 公分", "10 公分"],
          h: "角平分線上任一點到「角的兩邊垂直距離」相等！",
          e: "由角平分線性質可知，點 P 到兩邊 OA、OB 的垂直距離相等，皆為 7 公分！"
        }
      ];
      const item = pick(pool);
      return buildQ(item.q, item.a, item.w, item.h, item.e);
    },

    g8_quadrilateral() {
      const mode = randInt(1, 2);
      if (mode === 1) {
        const up = randInt(4, 10);
        const down = up + randInt(4, 12) * 2;
        const mid = (up + down) / 2;
        return buildQ(
          `一個梯形的上底長為 ${up} 公分、下底長為 ${down} 公分，請問此梯形的「中線」長是多少公分？`,
          `${mid} 公分`,
          [`${up + down} 公分`, `${down - up} 公分`, `${mid + 2} 公分`],
          "梯形中線長 ＝ (上底 ＋ 下底) ÷ 2！",
          `中線長 = (${up} + ${down}) ÷ 2 = ${mid} 公分！`
        );
      }
      const d1 = pick([6, 8, 10, 12]);
      const d2 = pick([8, 14, 16, 20]);
      const area = (d1 * d2) / 2;
      return buildQ(
        `一個菱形的兩條對角線長分別為 ${d1} 公分與 ${d2} 公分，請問此菱形的面積是多少平方公分？`,
        `${area} 平方公分`,
        [`${d1 * d2} 平方公分`, `${d1 + d2} 平方公分`, `${area / 2} 平方公分`],
        "菱形對角線互相垂直，面積 ＝ 兩條對角線乘積 ÷ 2！",
        `菱形面積 = (${d1} × ${d2}) ÷ 2 = ${area} 平方公分！`
      );
    },

    g9_centers() {
      const mode = randInt(1, 3);
      if (mode === 1) {
        const triples = [
          [6, 8, 10],
          [5, 12, 13],
          [8, 15, 17],
          [9, 12, 15]
        ];
        const [a, b, c] = pick(triples);
        const R = c / 2;
        const r = (a + b - c) / 2;
        return buildQ(
          `直角三角形三邊長為 ${a}、${b}、${c}，請問它的外接圓半徑 R 與內切圓半徑 r 各是多少？`,
          `R = ${R}，r = ${r}`,
          [`R = ${c}，r = ${r}`, `R = ${R}，r = ${r + 1}`, `R = ${r}，r = ${R}`],
          "直角三角形：外接圓半徑 R = 斜邊 ÷ 2；內切圓半徑 r = (兩股和 − 斜邊) ÷ 2！",
          `R = ${c}/2 = ${R}；r = (${a}+${b}-${c})/2 = ${r}！`
        );
      }
      if (mode === 2) {
        const seg = randInt(3, 8);
        return buildQ(
          `已知 G 為 △ABC 的重心，AD 為 BC 邊上的中線。若 GD = ${seg} 公分，則 AG 與 AD 的長度分別為何？`,
          `AG = ${seg * 2}，AD = ${seg * 3}`,
          [`AG = ${seg}，AD = ${seg * 2}`, `AG = ${seg * 3}，AD = ${seg * 4}`, `AG = ${seg * 2}，AD = ${seg * 2}`],
          "重心把中線分成「頂點到重心 : 重心到中點 = 2 : 1」！",
          `因為 AG : GD = 2 : 1，所以 AG = 2 × ${seg} = ${seg * 2}，整條中線 AD = ${seg * 2} + ${seg} = ${seg * 3}！`
        );
      }
      const angA = pick([40, 50, 60, 70, 80]);
      const bic = 90 + angA / 2;
      return buildQ(
        `已知 I 為 △ABC 的內心，且 ∠A = ${angA}°，請問 ∠BIC 是多少度？`,
        `${bic}°`,
        [`${angA * 2}°`, `${180 - angA}°`, `${90 + angA}°`],
        "內心夾角必背公式：∠BIC = 90° + ½∠A！",
        `∠BIC = 90° + (${angA}° ÷ 2) = ${bic}°！（注意：外心才是 2∠A，內心是 90° + ½∠A）。`
      );
    },

    // ==================== 🧲 理化 1 章（國二下第6章） ====================
    sci_g8_2_force() {
      const pool = [
        {
          q: "小明用 15 gw 的水平推力去推放在水平桌面上的大木箱，結果木箱「紋風不動」。請問此時木箱受到的靜摩擦力是多少？",
          a: "15 gw（與推力方向相反）",
          w: ["大於 15 gw", "0 gw", "小於 15 gw"],
          h: "木箱靜止不動代表「合力 ＝ 0」！推力跟摩擦力剛好互相抵消！",
          e: "物體靜止時合力為 0，故靜摩擦力大小永遠「等於」外施推力 ＝ 15 gw！"
        },
        {
          q: "一塊體積 40 cm³、重量 100 gw 的石頭完全沉入純水（密度 1 g/cm³）中，請問石頭受到的浮力是多少 gw？",
          a: "40 gw",
          w: ["100 gw", "60 gw", "140 gw"],
          h: "阿基米德原理：浮力 ＝ 排開液體的重量 ＝ 沒入體積 × 液體密度！",
          e: "完全沉入水中排開 40 cm³ 的水，浮力 B = 40 × 1 = 40 gw（此時水中秤重變為 100 − 40 = 60 gw）。"
        },
        {
          q: "一塊重 80 gw 的木塊浮在純水面上靜止不動，請問此木塊受到的水的浮力是多少 gw？",
          a: "80 gw",
          w: ["40 gw", "大於 80 gw", "0 gw"],
          h: "浮體靜止在水面，向上的浮力與向下的重力剛好平衡！",
          e: "浮體黃金公式：浮力 ＝ 物體總重 ＝ 80 gw！"
        },
        {
          q: "在純水（密度 1 g/cm³）中，水深 20 公分處所受到的液體壓力是多少 gw/cm²？",
          a: "20 gw/cm²",
          w: ["10 gw/cm²", "200 gw/cm²", "2 gw/cm²"],
          h: "液體壓力公式 P = h × D（垂直深度 × 液體密度）！",
          e: "P = 20 cm × 1 g/cm³ = 20 gw/cm²（只與深度和液體密度有關，與容器形狀無關！）。"
        }
      ];
      const item = pick(pool);
      return buildQ(item.q, item.a, item.w, item.h, item.e);
    },

    // ==================== 🔤 英文 4 章 ====================
    eng_g7_cost() {
      const pool = [
        {
          q: "It ______ me two hours to finish the science report yesterday.",
          a: "took",
          w: ["spent", "cost", "paid"],
          h: "主詞是虛主詞 It，後面有時間 (two hours) + to V ➔ 只能用哪個花費動詞？",
          e: "It + take + 人 + 時間 + to V！過去式用 took（spend 主詞必須是人，cost 是花錢）。"
        },
        {
          q: "Kevin ______ 500 dollars buying that cool basketball.",
          a: "spent",
          w: ["cost", "took", "paid"],
          h: "主詞是「人 (Kevin)」，後面動詞是 V-ing (buying) ➔ 鎖定 spend！",
          e: "人 + spend + 金錢/時間 + V-ing！所以用 spent。"
        },
        {
          q: "That new smartphone ______ my brother NT$20,000.",
          a: "cost",
          w: ["spent", "paid", "took"],
          h: "主詞是「物 (smartphone)」，後面是金錢 ➔ 用 cost！",
          e: "物 + cost + (人) + 金錢（注意 cost 三態同形：cost-cost-cost）。"
        }
      ];
      const item = pick(pool);
      return buildQ(item.q, item.a, item.w, item.h, item.e);
    },

    eng_g8_dative() {
      const pool = [
        {
          q: "It is too dark in the room. Could you please ______?",
          a: "turn it on",
          w: ["turn on it", "turn on them", "it turn on"],
          h: "turn on 是可分雙字動詞，遇到代名詞 it 一定要「夾在中間」！",
          e: "可分雙字動詞＋代名詞受詞 (it/them) 必須放中間 ➔ turn it on！"
        },
        {
          q: "Dad bought a new bicycle ______ me on my birthday.",
          a: "for",
          w: ["to", "of", "at"],
          h: "口訣：買、做、煮、拿 (buy / make / cook / get) 是「為了某人」，介系詞用 for！",
          e: "buy + 物 + FOR + 人（只有 give/send/show/write/teach 這類傳遞動作才用 to）。"
        },
        {
          q: "That comic book looks great! Please ______.",
          a: "show it to me",
          w: ["show me it", "show it for me", "show to me it"],
          h: "當「物」是代名詞 it 時，絕不能寫 show me it，且 show 搭配介系詞 to！",
          e: "物為代名詞 it 時只能用「動詞 + it + to/for + 人」，show 配 to ➔ show it to me！"
        }
      ];
      const item = pick(pool);
      return buildQ(item.q, item.a, item.w, item.h, item.e);
    },

    eng_g8_causative() {
      const pool = [
        {
          q: "The strict teacher made all the students ______ their homework again.",
          a: "rewrite",
          w: ["to rewrite", "rewriting", "rewrote"],
          h: "make / have / let 是三大使役動詞，主動語態後面一律接「原形動詞」（絕不加 to）！",
          e: "使役動詞 made + 人 + 原形動詞 rewrite！"
        },
        {
          q: "When I walked past the park, I saw some kids ______ kites happily.",
          a: "flying",
          w: ["to fly", "flew", "flies"],
          h: "感官動詞 (see/watch/hear/feel) 後面可接原形動詞或 V-ing（表正在進行）！",
          e: "saw + 受詞 + flying（看到小孩「正在」放風箏），不可加 to！"
        },
        {
          q: "My sister let me ______ her new tablet to practice math.",
          a: "use",
          w: ["to use", "using", "used"],
          h: "let 是使役動詞，後面直接接原形動詞！",
          e: "let + 人 + 原形動詞 use（絕不可寫 let me to use）。"
        }
      ];
      const item = pick(pool);
      return buildQ(item.q, item.a, item.w, item.h, item.e);
    },

    eng_g9_tag() {
      const pool = [
        {
          q: "Eric seldom eats fast food, ______?",
          a: "does he",
          w: ["doesn't he", "is he", "doesn't Eric"],
          h: "陷阱警報！seldom（很少）是否定詞，所以附加問句要用「肯定」，且人名換代名詞 he！",
          e: "前句含否定意義詞 seldom ➔ 後句用肯定；一般動詞現在式三單配 does，主詞換 he ➔ does he！"
        },
        {
          q: "Let's go to the science museum this Sunday, ______?",
          a: "shall we",
          w: ["will you", "don't we", "aren't we"],
          h: "Let's 開頭的邀請句，附加問句是固定特例！",
          e: "Let's ... 的附加問句一律用「shall we」！（一般祈使句才是 will you）。"
        },
        {
          q: "I find ______ very interesting to do science experiments in the lab.",
          a: "it",
          w: ["that", "this", "one"],
          h: "虛受詞句型：find / think / make + 虛受詞 + 形容詞 + to V，永遠只能用 it！",
          e: "英文的虛主詞與虛受詞唯一指定用字就是「it」！"
        }
      ];
      const item = pick(pool);
      return buildQ(item.q, item.a, item.w, item.h, item.e);
    }
  };

  if (window.QuestionEngine && typeof window.QuestionEngine.generate === "function") {
    const prevGenerate = window.QuestionEngine.generate;
    window.QuestionEngine.generate = function (unitId) {
      if (EXTRA_GENERATORS[unitId]) {
        return EXTRA_GENERATORS[unitId]();
      }
      return prevGenerate(unitId);
    };
  }
})();
