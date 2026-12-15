/**
 * 英文（14單元）＋理化（17單元）動態出題引擎擴充模組
 * 自動掛載至 window.QuestionEngine，讓三科全部 51 個單元皆可即時無限刷題！
 */
(function () {
  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function mcq(unitId, prompt, correct, wrongs, hint, explanation) {
    const opts = shuffle([correct, ...wrongs.slice(0, 3)]);
    return { unitId, prompt, options: opts, answerIndex: opts.indexOf(correct), hint, explanation };
  }

  const extraGenerators = {
    // ==================== 英文 14 單元 ====================
    eng_elem_be() {
      const bank = [
        ["___ my best friend, and I like ___ very much.", "He is / him", ["He are / him", "He is / he", "Him is / his"], "句首主詞用主格 He 配 is；動詞 like 後面用受格 him！", "He (主格) + is (單數 Be 動詞)，like 後接受格 him。"],
        ["My parents ___ teachers. ___ are very busy.", "are / They", ["is / They", "are / Them", "am / We"], "parents 是複數，配 are；第二句主詞用主格 They！", "複數主詞配 are，句首主詞用主格 They。"]
      ];
      const [p, c, w, h, e] = pick(bank);
      return mcq("eng_elem_be", p, c, w, h, e);
    },
    eng_elem_noun() {
      const bank = [
        ["Wait for me! I need ___ hour to finish my ___.", "an / homework", ["a / homework", "an / homeworks", "a / homeworks"], "hour 的 h 不發音（母音開頭用 an）；homework 不可數絕不加 s！", "an hour（發 /aʊ/ 音），homework 為不可數名詞不加 s。"],
        ["There are three ___ and two ___ in the park.", "children / boxes", ["childs / boxs", "children / boxs", "child / boxes"], "child 的不規則複數是 children；box 字尾是 x 要加 es！", "不規則複數 children，字尾 s/x/sh/ch 加 es ➔ boxes。"]
      ];
      const [p, c, w, h, e] = pick(bank);
      return mcq("eng_elem_noun", p, c, w, h, e);
    },
    eng_g7_pres_simple() {
      const bank = [
        ["___ your brother ___ basketball every weekend?", "Does / play", ["Does / plays", "Do / plays", "Is / play"], "主詞 your brother 是三單用 Does，照妖鏡 Does 出場後動詞用原形！", "三單疑問句用 Does，後面動詞必須打回原形 play。"],
        ["Amy ___ TV after dinner, but she ___ play video games.", "watches / doesn't", ["watch / doesn't", "watches / don't", "watchs / isn't"], "肯定句三單 watch 加 es 變 watches；否定用 doesn't！", "字尾 ch 加 es ➔ watches，三單否定助動詞用 doesn't。"]
      ];
      const [p, c, w, h, e] = pick(bank);
      return mcq("eng_g7_pres_simple", p, c, w, h, e);
    },
    eng_g7_pres_prog() {
      const bank = [
        ["Listen! Someone ___ in the music room right now.", "is singing", ["sings", "singing", "are singing"], "看到 Listen! 和 right now 是現在進行式，需要 Be + V-ing！", "Someone 視為單數，配 is + V-ing ➔ is singing。"],
        ["___ late for the math class again, Kevin!", "Don't be", ["Not be", "Don't", "No be"], "否定祈使句用 Don't 開頭，形容詞 late 前面需要原形 Be 動詞！", "祈使句否定為 Don't + 原形動詞 ➔ Don't be late!"]
      ];
      const [p, c, w, h, e] = pick(bank);
      return mcq("eng_g7_pres_prog", p, c, w, h, e);
    },
    eng_g7_prep() {
      const bank = [
        ["Our school sports day is ___ October 15 ___ 9:00 a.m.", "on / at", ["in / at", "on / in", "at / on"], "特定日期用 on，精準幾點幾分用 at！", "日期 (October 15) 用 on，精準時刻 (9:00 a.m.) 用 at。"],
        ["My cousin lives ___ Taipei, and we meet ___ every Sunday.", "in / (不填)", ["on / on", "in / on", "at / (不填)"], "大城市用 in；看到 every 前面「絕不加」介系詞！", "城市用 in Taipei；every / this / last / next 前面不加介系詞。"]
      ];
      const [p, c, w, h, e] = pick(bank);
      return mcq("eng_g7_prep", p, c, w, h, e);
    },
    eng_g7_quant() {
      const bank = [
        ["___ milk do we need to make the cake?", "How much", ["How many", "How old", "What many"], "milk 是液體（不可數名詞），問量用 How much！", "不可數名詞詢問數量一律用 How much。"],
        ["Jason is a good student. He ___ late for school.", "is never", ["never is", "does never", "never does"], "頻率副詞站位口訣：Be 動詞後、一般動詞前！", "Be 動詞 (is) 後面放頻率副詞 (never) ➔ is never。"]
      ];
      const [p, c, w, h, e] = pick(bank);
      return mcq("eng_g7_quant", p, c, w, h, e);
    },
    eng_g8_past() {
      const bank = [
        ["___ you ___ to the night market last night?", "Did / go", ["Did / went", "Do / went", "Were / go"], "last night 用過去式助動詞 Did，Did 後面接原形動詞！", "過去式疑問句用 Did + 原形動詞 go。"],
        ["When the earthquake happened, we ___ dinner.", "were having", ["had", "are having", "have"], "強調「過去某個時間點正在做」，用過去進行式 was/were + V-ing！", "主詞 we 配 were + V-ing ➔ were having。"]
      ];
      const [p, c, w, h, e] = pick(bank);
      return mcq("eng_g8_past", p, c, w, h, e);
    },
    eng_g8_future() {
      const bank = [
        ["There ___ an exciting robot show at school next week.", "will be", ["will have", "is going to have", "are"], "「將會有」必須用 There will be，絕不能寫 will have！", "There be 句型的未來式是 There will be。"],
        ["We ___ go hiking if the weather is fine tomorrow.", "will", ["will to", "going to", "did"], "tomorrow 表未來式，will 後面直接接原形動詞 go！", "will + 原形動詞 go。"]
      ];
      const [p, c, w, h, e] = pick(bank);
      return mcq("eng_g8_future", p, c, w, h, e);
    },
    eng_g8_inf_gerund() {
      const bank = [
        ["Thank you for ___ me solve this tricky math problem!", "helping", ["help", "to help", "helped"], "for 是介系詞，介系詞後面遇到動詞一律改成 V-ing！", "介系詞 (for) 後接動名詞 V-ing ➔ helping。"],
        ["My sister enjoys ___ novels, and she plans ___ a writer.", "reading / to be", ["to read / being", "reading / being", "read / to be"], "enjoy 後接 V-ing；plan 後接 to V！", "enjoy + V-ing (reading)；plan + to V (to be)。"]
      ];
      const [p, c, w, h, e] = pick(bank);
      return mcq("eng_g8_inf_gerund", p, c, w, h, e);
    },
    eng_g8_comp() {
      const bank = [
        ["This smartphone is ___ more expensive than that one.", "much", ["very", "many", "more"], "修飾比較級的程度要用 much / a lot / even，不能用 very！", "比較級前不可用 very 或重複加 more，要用 much。"],
        ["Mount Jade (玉山) is ___ mountain in Taiwan.", "the highest", ["higher", "highest", "the most high"], "全台灣（三者以上範圍）用最高級，且必須加定冠詞 the！", "單音節形容詞最高級為 the + -est ➔ the highest。"]
      ];
      const [p, c, w, h, e] = pick(bank);
      return mcq("eng_g8_comp", p, c, w, h, e);
    },
    eng_g9_perfect() {
      const bank = [
        ["My family ___ in Kaohsiung since 2019.", "has lived", ["lived", "lives", "will live"], "since 2019 表示從過去持續到現在，用現在完成式 have/has + p.p.！", "family 視為整體單數配 has lived。"],
        ["Mr. Wang isn't in his office. He ___ to Tainan.", "has gone", ["has been", "went to", "is going"], "人不在辦公室代表「去了還沒回來」，用 has gone to！", "has gone to＝去了還沒回；has been to＝曾經去過已回來。"]
      ];
      const [p, c, w, h, e] = pick(bank);
      return mcq("eng_g9_perfect", p, c, w, h, e);
    },
    eng_g9_passive() {
      const bank = [
        ["The old bridge ___ in 1985 and is still very strong today.", "was built", ["built", "is built", "has built"], "橋是被建造（被動），且 in 1985 是過去時間，用 was + p.p.！", "過去簡單式被動語態：was built。"],
        ["What ___ to your bike yesterday?", "happened", ["was happened", "is happened", "happening"], "happen（發生）是不及物動詞，永遠沒有被動語態！", "直接用過去式 happened，不可加 was。"]
      ];
      const [p, c, w, h, e] = pick(bank);
      return mcq("eng_g9_passive", p, c, w, h, e);
    },
    eng_g9_relative() {
      const bank = [
        ["Could you tell me ___?", "where the library is", ["where is the library", "where does the library", "the library where is"], "間接問句語序一定要是「疑問詞 + 主詞 + 動詞」，不可倒裝！", "where (疑問詞) + the library (主詞) + is (動詞)。"],
        ["The girl ___ is wearing a red cap is our class leader.", "who", ["which", "what", "whose"], "先行詞 The girl 是「人」且在子句中當主詞，用關係代名詞 who！", "先行詞為人用 who（或 that），不可用 which。"]
      ];
      const [p, c, w, h, e] = pick(bank);
      return mcq("eng_g9_relative", p, c, w, h, e);
    },
    eng_g9_conj() {
      const bank = [
        ["___ it was raining heavily, they still finished the race.", "Although", ["Because", "But", "So"], "前後語意轉折（下大雨 ↔ 仍完賽），且後面沒有 but，用 Although！", "英文 Although 與 but 不連用，表達「雖然」選 Although。"],
        ["If it ___ sunny tomorrow, we will go to the beach.", "is", ["will be", "was", "be"], "If 條件子句要「以現在簡單式代替未來式」！", "If 子句用現在式 is，主要子句才用 will go。"]
      ];
      const [p, c, w, h, e] = pick(bank);
      return mcq("eng_g9_conj", p, c, w, h, e);
    },

    // ==================== 理化 17 單元 ====================
    sci_g8_1_density() {
      const v = pick([10, 20, 25, 40, 50]);
      const d = pick([2, 3, 4, 5]);
      const m = v * d;
      return mcq(
        "sci_g8_1_density",
        `一塊均勻金屬塊質量為 ${m} 公克，體積為 ${v} 立方公分，請問它的密度是多少 g/cm³？若將它切一半，半塊的密度為何？`,
        `${d} g/cm³，切一半仍為 ${d} g/cm³`,
        [`${d} g/cm³，切一半變 ${d / 2} g/cm³`, `${(v / m).toFixed(2)} g/cm³，切一半不變`, `${m - v} g/cm³，切一半變一半`],
        "套用密度公式 D = M ÷ V，且同種物質切割後密度不變！",
        `D = ${m} ÷ ${v} = ${d} g/cm³；切一半時質量和體積同時減半，密度比值依然是 ${d} g/cm³！`
      );
    },
    sci_g8_1_solution() {
      const solute = pick([10, 20, 25, 30]);
      const total = pick([100, 200]);
      const solvent = total - solute;
      const pct = (solute / total) * 100;
      return mcq(
        "sci_g8_1_solution",
        `將 ${solute} 公克食鹽完全溶於 ${solvent} 公克水中，請問此食鹽水的重量百分濃度是多少？`,
        `${pct}%`,
        [`${Math.round((solute / solvent) * 100)}%`, `${solute}%`, `${pct / 2}%`],
        "小心分母！溶液總質量 ＝ 溶質 ＋ 溶劑（水）！",
        `溶液總重 = ${solute} + ${solvent} = ${total} 克\n濃度 = ${solute} ÷ ${total} × 100% = ${pct}%`
      );
    },
    sci_g8_1_wave() {
      const f = pick([2, 4, 5, 10]);
      const lam = pick([3, 5, 6, 8]);
      const v = f * lam;
      return mcq(
        "sci_g8_1_wave",
        `一列繩波的頻率為 ${f} Hz，波長為 ${lam} 公分，請問它的波速是多少 cm/s？`,
        `${v} cm/s`,
        [`${(lam / f).toFixed(1)} cm/s`, `${f + lam} cm/s`, `${v * 2} cm/s`],
        "牢記波速核心公式：v = 頻率 f × 波長 λ！",
        `波速 v = f × λ = ${f} × ${lam} = ${v} cm/s`
      );
    },
    sci_g8_1_optics() {
      const surf = pick([20, 25, 30, 35, 40]);
      const inc = 90 - surf;
      return mcq(
        "sci_g8_1_optics",
        `一束雷射光與平面鏡「鏡面」成 ${surf}° 夾角射入，請問反射角是多少度？`,
        `${inc}°`,
        [`${surf}°`, `${surf * 2}°`, `${180 - surf}°`],
        "入射角是光線與「法線（垂直鏡面 90°）」的夾角，不是跟鏡面的夾角！",
        `入射角 = 90° - ${surf}° = ${inc}°；由反射定律，反射角 = 入射角 = ${inc}°`
      );
    },
    sci_g8_1_heat() {
      const m = pick([50, 100, 200]);
      const t1 = 20;
      const dt = pick([15, 25, 30, 40]);
      const t2 = t1 + dt;
      const H = m * 1 * dt;
      return mcq(
        "sci_g8_1_heat",
        `將 ${m} 公克、${t1}°C 的純水加熱至 ${t2}°C（水的比熱 s = 1），請問水吸收了多少卡熱量？`,
        `${H} 卡`,
        [`${m * t2} 卡`, `${m * t1} 卡`, `${H / 2} 卡`],
        "套用熱量公式 H = m × s × ΔT，記得 ΔT = 末溫 - 初溫！",
        `ΔT = ${t2} - ${t1} = ${dt}°C\nH = ${m} × 1 × ${dt} = ${H} 卡`
      );
    },
    sci_g8_1_atom() {
      const z = pick([6, 8, 11, 12, 17]);
      const n = z + pick([0, 1, 2]);
      const mass = z + n;
      return mcq(
        "sci_g8_1_atom",
        `某電中性原子的原子序為 ${z}、質量數為 ${mass}，請問此原子的「中子數」與「電子數」分別為何？`,
        `中子 ${n} 個、電子 ${z} 個`,
        [`中子 ${z} 個、電子 ${n} 個`, `中子 ${mass} 個、電子 ${z} 個`, `中子 ${n} 個、電子 ${mass} 個`],
        "電中性原子：質子數 ＝ 電子數 ＝ 原子序；中子數 ＝ 質量數 － 質子數！",
        `電子數 = 質子數 = 原子序 = ${z}；中子數 = ${mass} - ${z} = ${n}`
      );
    },
    sci_g8_2_reaction() {
      const mol = randInt(2, 5);
      const mass = mol * 18;
      return mcq(
        "sci_g8_2_reaction",
        `已知水 (H₂O) 的分子量為 18，請問 ${mass} 公克的水相當於幾莫耳？`,
        `${mol} 莫耳`,
        [`${mol * 2} 莫耳`, `${mass * 18} 莫耳`, `${mol + 1} 莫耳`],
        "莫耳數公式：n = 質量 (g) ÷ 分子量！",
        `n = ${mass} ÷ 18 = ${mol} 莫耳`
      );
    },
    sci_g8_2_redox() {
      return mcq(
        "sci_g8_2_redox",
        "關於氧化還原反應 2Mg + CO₂ ➔ 2MgO + C，下列敘述何者正確？",
        "Mg 活性大於 C，Mg 被氧化且為還原劑",
        ["CO₂ 被氧化，所以是氧化劑", "C 的活性比 Mg 大", "此反應中只有氧化沒有還原"],
        "搶到氧的被氧化（當還原劑），失去氧的被還原（當氧化劑）！",
        "鎂搶走二氧化碳的氧變成氧化鎂，代表活性 Mg > C，Mg 被氧化（還原劑），CO₂ 被還原（氧化劑）。"
      );
    },
    sci_g8_2_acid() {
      return mcq(
        "sci_g8_2_acid",
        "在 25°C 下，甲溶液 pH = 2，乙溶液 pH = 4，下列敘述何者正確？",
        "甲比乙更酸，且甲的氫離子濃度是乙的 100 倍",
        ["乙比甲更酸，是甲的 2 倍", "甲的氫離子濃度是乙的 2 倍", "兩者皆為鹼性溶液"],
        "pH 越小越酸，且 pH 每相差 1，濃度差 10 倍！",
        "pH 2 比 pH 4 小了 2 格 ➔ 10² = 100 倍，且 pH < 7 都是酸性。"
      );
    },
    sci_g8_2_rate() {
      return mcq(
        "sci_g8_2_rate",
        "雙氧水分解製氧氣時加入「二氧化錳」當催化劑，下列何者正確？",
        "能加快氧氣產生速率，但最終產生的氧氣總量不變",
        ["能讓氧氣總產量變成原來的兩倍", "二氧化錳會在反應中被完全消耗掉", "可讓原本不會發生的反應變成會發生"],
        "催化劑只管「快慢」，不管「總產量」，且反應前後自身質量不變！",
        "催化劑能降低活化能加快反應速率，但不增加生成物總量。"
      );
    },
    sci_g8_2_organic() {
      return mcq(
        "sci_g8_2_organic",
        "關於乙醇 (C₂H₅OH) 與乙酸 (CH₃COOH) 的性質，下列何者正確？",
        "乙醇水溶液呈中性且不導電；乙醇與乙酸加濃硫酸可酯化產生香味",
        ["乙醇含有 OH 所以水溶液呈強鹼性", "乙酸是非電解質不能導電", "酯化反應是物理變化"],
        "酒精 (乙醇) 是中性非電解質！有機酸 + 醇 ➔ 酯 + 水！",
        "乙醇分子不解離 OH⁻ 故呈中性不導電；乙酸＋乙醇經濃硫酸催化生成具果香的乙酸乙酯。"
      );
    },
    sci_g9_1_motion() {
      const a = pick([2, 3, 4]);
      const t = pick([4, 5, 6]);
      const v = a * t;
      const s = (v * t) / 2;
      return mcq(
        "sci_g9_1_motion",
        `一物體由靜止開始以 ${a} m/s² 的等加速度直線前進 ${t} 秒，請問這 ${t} 秒內的總位移是多少公尺？`,
        `${s} 公尺`,
        [`${v} 公尺`, `${v * t} 公尺`, `${a + t} 公尺`],
        "先算末速 v = a × t，再用 v-t 圖三角形面積 (底×高÷2) 算位移！",
        `末速度 v = ${a} × ${t} = ${v} m/s\n位移 = (時間 ${t} × 末速 ${v}) ÷ 2 = ${s} 公尺`
      );
    },
    sci_g9_1_newton() {
      const m = pick([2, 3, 4, 5]);
      const a = pick([3, 4, 5, 6]);
      const F = m * a;
      return mcq(
        "sci_g9_1_newton",
        `光滑水平面上有一質量 ${m} 公斤的滑車，受到水平定力作用後產生 ${a} m/s² 的加速度，請問此推力大小為多少牛頓？`,
        `${F} 牛頓`,
        [`${(m / a).toFixed(1)} 牛頓`, `${m + a} 牛頓`, `${F * 2} 牛頓`],
        "直接套用牛頓第二運動定律：F = m × a！",
        `F = m × a = ${m} kg × ${a} m/s² = ${F} 牛頓 (N)`
      );
    },
    sci_g9_1_energy() {
      const F = pick([20, 30, 40, 50]);
      const S = pick([4, 5, 6, 8]);
      const W = F * S;
      return mcq(
        "sci_g9_1_energy",
        `用 ${F} 牛頓的水平力沿地面推動箱子前進 ${S} 公尺，請問此推力對箱子做了多少焦耳的功？`,
        `${W} 焦耳`,
        [`${F + S} 焦耳`, `${W / 2} 焦耳`, `0 焦耳`],
        "推力方向與位移方向相同，直接套用 W = F × S！",
        `W = F × S = ${F} × ${S} = ${W} 焦耳 (J)`
      );
    },
    sci_g9_1_ohm() {
      const I = pick([2, 3, 4, 5]);
      const R = pick([3, 4, 5, 6]);
      const V = I * R;
      return mcq(
        "sci_g9_1_ohm",
        `某電路中，一個 ${R} 歐姆的電阻兩端接上 ${V} 伏特的電源，請問流過電阻的電流是多少安培？`,
        `${I} 安培`,
        [`${V * R} 安培`, `${V - R} 安培`, `${I * 2} 安培`],
        "套用歐姆定律黃金三角：V = I × R ➔ I = V ÷ R！",
        `I = V ÷ R = ${V} ÷ ${R} = ${I} 安培 (A)`
      );
    },
    sci_g9_2_power() {
      const kw = pick([0.5, 1, 1.5, 2]);
      const hrs = pick([2, 4, 6]);
      const deg = kw * hrs;
      return mcq(
        "sci_g9_2_power",
        `一台功率為 ${kw * 1000} 瓦特 (W) 的電器連續使用 ${hrs} 小時，請問共消耗幾度電？`,
        `${deg} 度`,
        [`${deg * 1000} 度`, `${kw + hrs} 度`, `${deg * 60} 度`],
        "1 度電 ＝ 1 千瓦 (1000W) × 1 小時！先把瓦特除以 1000 換成千瓦！",
        `${kw * 1000} W = ${kw} kW\n消耗度數 = ${kw} kW × ${hrs} 小時 = ${deg} 度`
      );
    },
    sci_g9_2_magnet() {
      return mcq(
        "sci_g9_2_magnet",
        "關於「電動機（馬達）」與「發電機」的能量轉換原理，下列何者正確？",
        "電動機是「電能轉動能」，發電機是利用電磁感應「動能轉電能」",
        ["兩者都是電能轉動能", "磁鐵靜止放在線圈中也能讓發電機持續發電", "安培右手定則應該使用左手比劃"],
        "想想電風扇（插電才轉＝電動機）跟水力發電（水流轉動線圈＝發電機）！",
        "電動機利用通電導線在磁場受力（電➔動）；發電機利用磁場變化產生感應電流（動➔電）。"
      );
    }
  };

  // 合併進 window.QuestionEngine
  const origGen = window.QuestionEngine.generate.bind(window.QuestionEngine);
  window.QuestionEngine.generate = function (unitId) {
    if (extraGenerators[unitId]) return extraGenerators[unitId]();
    return origGen(unitId);
  };

  window.QuestionEngine.generateByUnitIds = function (unitIds) {
    const allUnits = [
      ...(window.MATHQUEST_CURRICULUM || []),
      ...(window.ENGLISH_CURRICULUM || []),
      ...(window.SCIENCE_CURRICULUM || [])
    ];
    const pool = !unitIds || !unitIds.length ? allUnits : allUnits.filter((u) => unitIds.includes(u.id));
    const unit = pick(pool);
    return { ...window.QuestionEngine.generate(unit.id), unitTitle: unit.title };
  };
})();
