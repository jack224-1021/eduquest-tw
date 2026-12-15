/**
 * 補齊三科完整課本章節詳細教學（數學 +6 章、理化 +1 章、英文 +4 章 ＝ 11 章）
 * 加上原有 51 單元，全站共計 62 單元，100% 覆蓋國一～國三所有課本核心章節！
 */
(function () {
  // ==================== 📐 數學補齊 6 大完整章節 ====================
  const EXTRA_MATH = [
    {
      id: "g7_fraction_ops",
      grade: "g7",
      semester: "國一上｜第2章",
      title: "分數的運算、質因數分解與 GCD/LCM",
      tagline: "把正負數觀念帶進分數！短除法找標準分解式，一次搞定最大公因數、最小公倍數與負分數四則！",
      labId: "fraction",
      keyPoints: [
        { title: "標準分解式與質因數", desc: "將合數用短除法拆成質數乘積，由小到大寫成次方形式（如 72 = 2³ × 3²）。注意 1 不是質數，2 是唯一偶數質數。", formula: "72 = 2³ × 3²（質因數為 2, 3）" },
        { title: "最大公因數 (a, b) 與最小公倍數 [a, b]", desc: "最大公因數取「共同質因數的最小次方」；最小公倍數取「所有質因數的最大次方」。互質兩數 (a, b) = 1。", formula: "若 a = 2³×3，b = 2²×3²×5 ➔ (a,b) = 2²×3；[a,b] = 2³×3²×5" },
        { title: "負分數四則運算規則", desc: "先處理正負號（負負得正、異號得負），加減先通分、乘除先將帶分數變假分數、除以分數等於乘以倒數！", formula: "(-a/b) ÷ (-c/d) = +(a/b) × (d/c)" }
      ],
      traps: [
        "將負帶分數拆開時漏掉負號（例如 -2又1/3 是 -2 - 1/3 = -7/3，不是 -2 + 1/3！）。",
        "用標準分解式求 GCD 與 LCM 時，把「取較小次方」跟「取較大次方」搞反！"
      ],
      mnemonic: "標準分解質數排，公因取共小、公倍取全大；負帶分數整塊負，除變乘倒再約分！",
      example: {
        question: "計算：(-3/4) ÷ (9/8) + (-1/6)",
        steps: [
          "步驟 1（先算除法，變乘倒數並判斷負號）：(-3/4) × (8/9) = -2/3。",
          "步驟 2（再通分相加）：-2/3 + (-1/6) = -4/6 - 1/6 = -5/6。"
        ]
      }
    },
    {
      id: "g7_proportion",
      grade: "g7",
      semester: "國一下｜第3章",
      title: "比例式、正比與反比",
      tagline: "看懂 x : y = a : b 設參數 r 的神招！分清正比（商固定 y = kx）與反比（積固定 xy = k）！",
      labId: null,
      keyPoints: [
        { title: "比例式與參數設法（超好用！）", desc: "看到 x : y = 3 : 5，直接設 x = 3r、y = 5r (r ≠ 0)，任何求值題代進去 r 會直接約掉！", formula: "a : b = c : d  ⇔  ad = bc（內項積 ＝ 外項積）" },
        { title: "正比關係 (y = kx)", desc: "兩數「相除為定值 k (k≠0)」叫正比：x 變 3 倍、y 也變 3 倍（例如單價固定時的總價與數量）。", formula: "y / x = k  ⇔  y = kx（過原點直線）" },
        { title: "反比關係 (xy = k)", desc: "兩數「相乘為定值 k (k≠0)」叫反比：x 變 2 倍、y 反而變 1/2 倍（例如距離固定時的速率與時間）。", formula: "x × y = k（相乘定值）" }
      ],
      traps: [
        "以為「x 變大、y 也變大」就一定是正比（錯！例如 y = x + 5 沒有過原點，不是正比！必須滿足 y = kx）。",
        "以為「x 變大、y 變小」就是反比（錯！例如 x + y = 10 是相加定值，不是相乘定值，所以不是反比！）。"
      ],
      mnemonic: "看到比例設3r、5r；正比相除定值y=kx，反比相乘定值xy=k，加減常數都不算！",
      example: {
        question: "已知 y 與 x 成反比，且當 x = 4 時，y = 9。請問當 x = 6 時，y 是多少？",
        steps: [
          "步驟 1（反比設 xy = k）：k = 4 × 9 = 36。",
          "步驟 2（代入 x = 6）：6 × y = 36 ➔ y = 6。"
        ]
      }
    },
    {
      id: "g8_quadratic_eq",
      grade: "g8",
      semester: "國二上｜第4章",
      title: "一元二次方程式（配方法與公式解）",
      tagline: "十字交乘拆不出來怎麼辦？用「配方法」配出完全平方，或直接祭出萬用「公式解」通殺！",
      labId: null,
      keyPoints: [
        { title: "配方法核心步驟", desc: "先讓 x² 係數變 1，常數移到右邊，兩邊同加「(一次項係數一半)²」湊成 (x + p)² = q 再開根號！", formula: "x² + bx + (b/2)² = (x + b/2)²" },
        { title: "萬用公式解（必背！）", desc: "對所有 ax² + bx + c = 0 (a≠0)，只要判別式 b² - 4ac ≧ 0 都能直接套公式求根。", formula: "x = [ -b ± √(b² - 4ac) ] / 2a" },
        { title: "判別式 D = b² - 4ac", desc: "D > 0：兩相異實根；D = 0：重根（兩相等實根）；D < 0：無實數解！", formula: "D > 0 兩解 ｜ D = 0 重根 ｜ D < 0 無解" }
      ],
      traps: [
        "配方法兩邊加 (b/2)² 時，忘記右邊也要一起加，或忘記先把 x² 係數除以 a 變成 1！",
        "套公式解時分母只寫 2 而忘記乘 a（應該是 2a），或是開根號漏寫「±」號！"
      ],
      mnemonic: "配方先讓首項一，加一次半平方湊完全；公式解分母二a別漏掉，判別正兩零重負無解！",
      example: {
        question: "用配方法解方程式：x² - 6x + 5 = 0",
        steps: [
          "步驟 1（常數移右）：x² - 6x = -5。",
          "步驟 2（兩邊同加 (-6/2)² = 9）：x² - 6x + 9 = -5 + 9 ➔ (x - 3)² = 4。",
          "步驟 3（開根號加 ±）：x - 3 = ±2 ➔ x = 5 或 x = 1。"
        ]
      }
    },
    {
      id: "g8_compass",
      grade: "g8",
      semester: "國二下｜第2章",
      title: "幾何圖形與尺規作圖（中垂線與角平分線）",
      tagline: "只靠無刻度直尺與圓規就能精準切半線段與角度！記住「中垂線到兩端等距、角平分線到兩邊等距」！",
      labId: null,
      keyPoints: [
        { title: "尺規作圖的基本規定", desc: "直尺只能畫直線（不能量長度），圓規只能畫圓弧或複製等長線段。常考「將線段分成 2ⁿ 等分」最少作圖次數。", formula: "分 4 等分需作 3 次中垂線；分 1:3 只需作 2 次！" },
        { title: "中垂線（垂直平分線）性質", desc: "中垂線上任一點，到線段「兩端點」的距離永遠相等！作圖時圓規半徑必須「大於線段長的一半」。", formula: "PA = PB（中垂線上任一點到兩端等距）" },
        { title: "角平分線性質", desc: "角平分線上任一點，到角的「兩邊垂直距離」永遠相等！", formula: "PD = PE（垂直距離相等）" }
      ],
      traps: [
        "作線段中垂線時，圓規張開半徑小於線段一半（兩弧根本不會相交！）。",
        "把「分成 1 : 3（共 4 份）」誤以為要做 3 次中垂線（其實切一半 1:1，再切左半的一半就出現 1:3，只要 2 次！）。"
      ],
      mnemonic: "中垂線到兩端點等距，半徑要大於一半；角平分線到兩邊垂直等距，切一比三只要兩次！",
      example: {
        question: "欲用尺規作圖在線段 AB 上找一點 P，使 AP : PB = 1 : 3，最少需作幾次中垂線作圖？",
        steps: [
          "步驟 1（第 1 次中垂線）：找出 AB 的中點 M（此時 AM : MB = 2 : 2）。",
          "步驟 2（第 2 次中垂線）：找出 AM 的中點 P（此時 AP = 1 份，PB = 1 + 2 = 3 份），共只需 2 次！"
        ]
      }
    },
    {
      id: "g8_quadrilateral",
      grade: "g8",
      semester: "國二下｜第4章",
      title: "平行與特殊四邊形（平行四邊形、菱形、梯形）",
      tagline: "記住各類四邊形的「對角線超能力」：誰互相平分？誰互相垂直？誰等長？一張表全部秒殺！",
      labId: null,
      keyPoints: [
        { title: "平行四邊形五大判別", desc: "對邊等長、對角相等、鄰角互補 (180°)、對角線「互相平分」，以及「一組對邊平行且等長」！", formula: "兩對角線把平行四邊形切成 4 塊「面積相等」的三角形！" },
        { title: "菱形、箏形與矩形對角線", desc: "矩形（長方形）：對角線「等長且平分」；菱形：對角線「互相垂直平分」；正方形全都有！", formula: "對角線互相垂直的四邊形（菱形／箏形）面積 = 對角線乘積 ÷ 2" },
        { title: "梯形中線性質（會考最愛！）", desc: "連接梯形兩腰中點的線段叫「中線」，平行於上下底，長度等於上下底的平均！", formula: "梯形中線長 = (上底 + 下底) / 2 ； 面積 = 中線 × 高" }
      ],
      traps: [
        "以為「一組對邊平行、另一組對邊等長」一定是平行四邊形（錯！可能是「等腰梯形」喔！）。",
        "算菱形面積忘記把兩條對角線相乘後「除以 2」！"
      ],
      mnemonic: "平四對角線平分，矩形等長菱垂直；垂直面積乘除二，梯形中線上下平均！",
      example: {
        question: "一菱形的兩條對角線長分別為 10 公分與 24 公分，求此菱形的面積與邊長。",
        steps: [
          "步驟 1（菱形面積）：(10 × 24) ÷ 2 = 120 平方公分。",
          "步驟 2（對角線垂直平分 ➔ 半長為 5 與 12）：用畢氏定理 (5, 12, 13)，故邊長 = 13 公分！"
        ]
      }
    },
    {
      id: "g9_centers",
      grade: "g9",
      semester: "國三上｜第3章",
      title: "幾何證明與三角形的三心（外心、內心、重心）",
      tagline: "國三幾何壓軸大魔王！口訣背起來：「外中垂到頂點、內角平到三邊、重中線 2 比 1」！",
      labId: null,
      keyPoints: [
        { title: "外心 O（外接圓圓心＝三中垂線交點）", desc: "外心到三「頂點」等距 (OA=OB=OC=R)。直角三角形的外心剛好在「斜邊中點」上，外接圓半徑 ＝ 斜邊的一半！", formula: "直角△外接圓半徑 R = 斜邊 / 2" },
        { title: "內心 I（內切圓圓心＝三角平分線交點）", desc: "內心到三「邊」等距 (= r)。面積公式超好用：△ABC 面積 = ½ × 周長 × r；且 ∠BIC = 90° + ½∠A！", formula: "△面積 = ½ (a+b+c) r ； 直角△內切圓半徑 r = (兩股和 - 斜邊) / 2" },
        { title: "重心 G（三中線交點＝物理平衡點）", desc: "重心把每條中線分成「頂點到重心 : 重心到對邊中點 = 2 : 1」，並把三角形切成 6 塊面積完全相等的小三角形！", formula: "AG : GD = 2 : 1 ； 6 塊小△面積皆等於 ⅙ △ABC" }
      ],
      traps: [
        "把直角三角形外接圓半徑 R 與內切圓半徑 r 的公式背反（記住外接圓大用斜邊/2，內切圓小用 (a+b-c)/2）。",
        "算重心線段時把 2:1 搞反（靠「頂點」那段比較長是 2，靠「邊中點」那段比較短是 1！）。"
      ],
      mnemonic: "外中垂到頂點、直角斜邊中點；內角平到三邊、面積半周乘r；重中線二比一、六塊面積均平分！",
      example: {
        question: "直角三角形三邊長為 6、8、10，求外接圓半徑 R 與內切圓半徑 r。",
        steps: [
          "步驟 1（外心在斜邊中點）：R = 斜邊 ÷ 2 = 10 ÷ 2 = 5。",
          "步驟 2（內切圓半徑）：r = (兩股和 - 斜邊) ÷ 2 = (6 + 8 - 10) ÷ 2 = 2。"
        ]
      }
    }
  ];

  // ==================== 🧲 理化補齊 1 大完整章節（國二下第6章） ====================
  const EXTRA_SCIENCE = [
    {
      id: "sci_g8_2_force",
      subject: "science",
      grade: "g8",
      semester: "國二下理化｜第6章",
      title: "力與壓力（摩擦力、浮力與大氣壓力）",
      tagline: "推不動箱子是「靜摩擦力等於推力」，阿基米德在浴缸裡發現「浮力＝排開液體重」，一次全懂！",
      labId: "sci_density",
      keyPoints: [
        { title: "虎克定律與摩擦力", desc: "彈性限度內，彈簧伸長量與外力成正比。物體推不動時，靜摩擦力 ＝ 外力；推動後動摩擦力為定值（與接觸面積無關，只跟正向力與粗糙度有關！）。", formula: "最大靜摩擦力 > 動摩擦力（推動後變輕鬆）" },
        { title: "液體壓力與大氣壓力", desc: "壓力 P = F / A；液體壓力 P = h × D（只看垂直深度 h 與液體密度 D，跟容器形狀無關！）。1 大氣壓 = 76 cmHg ≈ 1033.6 gw/cm²。", formula: "P = F / A ； 液壓 P = h × D" },
        { title: "浮力三大計算公式（會考必殺！）", desc: "① 浮力 ＝ 空氣中重 − 水中重 ② 浮力 ＝ 排開液體重 (V沒入 × D液) ③ 浮體浮力 ＝ 物體總重！", formula: "B = W空氣 - W液 = V下 × D液（浮體 B = W物）" }
      ],
      traps: [
        "以為用 10 gw 的力推靜止不動的箱子，靜摩擦力大於 10 gw（錯！合力為 0，靜摩擦力剛好「等於 10 gw」！）。",
        "以為浮體（木塊）越重浮力就越大，或以為沉體（鐵球）越沉越深浮力會變大（錯！完全沒入後排開水體積不變，浮力固定不變！）。"
      ],
      mnemonic: "推不動靜摩等推力，液壓只看深度乘密度；浮體浮力等物重，阿基米德排開液重！",
      example: {
        question: "一顆體積 50 cm³、重量 120 gw 的石頭完全沉入純水（D = 1 g/cm³）中，請問石頭受到的浮力與在水中秤重各是多少？",
        steps: [
          "步驟 1（阿基米德原理）：完全沉入排開水 50 cm³ ➔ 浮力 B = 50 × 1 = 50 gw。",
          "步驟 2（水中秤重）：120 - 50 = 70 gw。"
        ]
      }
    }
  ];

  // ==================== 🔤 英文補齊 4 大核心文法章節 ====================
  const EXTRA_ENGLISH = [
    {
      id: "eng_g7_cost",
      subject: "english",
      grade: "g7",
      semester: "國一下核心",
      title: "四大花費句型 (spend / cost / take / pay) 與 There is/are",
      tagline: "國一國二最愛考的「花錢花時間」！先看主詞是「人」還是「物 / It」，四個動詞一秒分清！",
      labId: "eng_builder",
      keyPoints: [
        { title: "人當主詞：spend 與 pay", desc: "人 + spend + 時間/金錢 + (on 物 / V-ing)；人 + pay + 金錢 + for + 物。", formula: "I spent 2 hours doing homework. / He paid $100 for the book." },
        { title: "物／It 當主詞：cost 與 take", desc: "物 / It + cost + (人) + 金錢；It + take + (人) + 時間 + to V。", formula: "The bag cost me $500. / It took me 10 minutes to walk home." },
        { title: "There is / There are 存在句型", desc: "表示「某地有某物」，Be 動詞單複數看「後面的名詞」（若有兩個以上，遵循就近原則）！", formula: "There is a pen and two books on the desk." }
      ],
      traps: [
        "寫成 I cost $500 on the shoes.（大錯！人不能當 cost 主詞，要用 spent 或 paid！）。",
        "spend 後面動詞誤用 to V（錯！spend 後接 V-ing；It takes 才接 to V！）。"
      ],
      mnemonic: "人花錢時用spend加ing，人付錢用pay配for；物花錢用cost，It花時間take配to V！",
      example: {
        question: "填入正確動詞：It ___ (took / spent) me 30 minutes to finish the math test, and the dictionary ___ (cost / paid) $400.",
        steps: [
          "步驟 1：第一句主詞是 It 且後面有時間＋to V ➔ 用 took。",
          "步驟 2：第二句主詞是物（the dictionary）配金錢 ➔ 用 cost。"
        ]
      }
    },
    {
      id: "eng_g8_dative",
      subject: "english",
      grade: "g8",
      semester: "國二上核心",
      title: "授予動詞 (give / buy) 與雙字動詞 (turn it on)",
      tagline: "「送你一本書」順序交換要補介系詞 to 還是 for？雙字動詞遇到 it / them 一定要「夾在中間」！",
      labId: "eng_builder",
      keyPoints: [
        { title: "授予動詞兩大陣營（to vs for）", desc: "人放前面不用介系詞 (give me a pen)；物放前面就要加介系詞！大多用 to (give/send/show/write/teach)，「幫買煮做」用 for (buy/make/cook/get)！", formula: "give a book TO me ｜ buy a gift FOR me" },
        { title: "受詞是代名詞 it / them 時的禁令", desc: "當「物」變成代名詞 it / them 時，只能寫「物＋to/for＋人」，絕不可寫 give me it！", formula: "Give it to me.（不可寫 Give me it！）" },
        { title: "可分雙字動詞（turn on / put on / pick up）", desc: "受詞是名詞放中間或後面都行 (turn on the TV / turn the TV on)；受詞是代名詞 (it/them) 只能「夾在中間」！", formula: "turn it on ✅ ｜ turn on it ❌" }
      ],
      traps: [
        "寫成 Mom bought a bike to me.（錯！buy 屬於「為了某人買」，介系詞用 for！）。",
        "寫成 Please turn off it.（大錯！代名詞 it 一定要夾在中間：turn it off！）。"
      ],
      mnemonic: "給寫教借寄用to，買做煮拿用for；遇到代名詞it/them，授予放前、雙字夾中間！",
      example: {
        question: "選出正確句子：(A) Please pick up it. (B) Please pick it up. (C) Dad bought a watch to me.",
        steps: [
          "步驟 1：pick up 是可分雙字動詞，代名詞 it 必須夾在中間 ➔ (B) 正確，(A) 錯。",
          "步驟 2：buy 搭配介系詞 for，故 (C) 錯。"
        ]
      }
    },
    {
      id: "eng_g8_causative",
      subject: "english",
      grade: "g8",
      semester: "國二下核心",
      title: "感官動詞與使役動詞 (make / let / see / hear)",
      tagline: "國中英文段考與會考超級常客！記住誰後面強迫接「原形動詞」、誰可以接「V-ing」或「p.p.」！",
      labId: "eng_builder",
      keyPoints: [
        { title: "三大使役動詞 (make / have / let)", desc: "表示「叫／讓某人做某事」，主動動作後面一律接「原形動詞」（不可加 to！）。", formula: "make / have / let + 人 + 原形動詞 (V)" },
        { title: "特別角色：help（最隨和）", desc: "help + 人 + (to) 原形動詞，加不加 to 都可以！", formula: "He helped me (to) solve the problem." },
        { title: "感官動詞 (see / watch / hear / feel)", desc: "接「原形動詞」強調看到整個過程；接「V-ing」強調看到正在進行的瞬間！若受詞是被動則用 p.p.。", formula: "I heard her singing / sing a song." }
      ],
      traps: [
        "寫成 Mom made me to clean my room.（大錯！主動使役動詞後面絕不能加 to！）。",
        "使役動詞變成「被動語態」時忘記把 to 找回來（I was made TO clean my room. 被動時要還原 to！）。"
      ],
      mnemonic: "使役make/have/let只接原形，help最貼心to可省；感官看聽摸，原形全程、ing正在做！",
      example: {
        question: "The funny movie made everyone ___ (laugh), and I saw a dog ___ (run) across the street.",
        steps: [
          "步驟 1：使役動詞 made 後面接原形動詞 ➔ laugh。",
          "步驟 2：感官動詞 saw 後面接原形 run 或正在進行 running 皆正確！"
        ]
      }
    },
    {
      id: "eng_g9_tag",
      subject: "english",
      grade: "g9",
      semester: "國三上核心",
      title: "附加問句 (Tag Questions) 與虛主詞／虛受詞",
      tagline: "「對不對呀？」的英文神招！口訣「前肯後否、前否後肯、後面一定要用代名詞縮寫」！",
      labId: "eng_builder",
      keyPoints: [
        { title: "附加問句黃金三法則", desc: "① 前肯定後否定、前否定後肯定 ② 動詞呼應（Be 配 Be、助配助、一般配 do/does/did）③ 主詞一定要換成代名詞（不可寫人名！）。", formula: "Tom plays tennis, doesn't he? / She isn't happy, is she?" },
        { title: "五大陷阱特例（會考最愛考！）", desc: "① 句中有 never / seldom / little / few 視為「否定」，後面改用肯定！② Let's..., shall we? ③ 祈使句..., will you? ④ I am..., aren't I?", formula: "He seldom eats fast food, DOES he?（seldom 是否定！）" },
        { title: "虛主詞與虛受詞 It", desc: "虛主詞：It is + 形容詞 + for 人 + to V；虛受詞：find / think / make + it + 形容詞 + to V。", formula: "I find it easy to learn math with games." },
        { title: "too...to... 與 enough to... 必考句型", desc: "too + 形容詞/副詞 + to V 表示「太…而不能…」；形容詞/副詞 + enough + to V 表示「足夠…可以…」（注意 enough 放在形容詞後面！）。", formula: "too young to drive ⇔ not old enough to drive" }
      ],
      traps: [
        "看到 never / seldom 沒發現它是「否定詞」，後面又寫成 doesn't he（錯！前面已經否定，後面要用肯定 does he！）。",
        "附加問句後面直接寫人名或 this/that（錯！必須換成代名詞 he / she / it / they！）。"
      ],
      mnemonic: "前肯後否、前否後肯，否定縮寫代名詞；看到seldom/never當否定，Let's配shall we！",
      example: {
        question: "完成附加問句：Mary has never been to Japan, ___ ___?",
        steps: [
          "步驟 1：看到 never 代表前句為「否定」，所以附加問句用「肯定」。",
          "步驟 2：完成式助動詞用 has，主詞 Mary 換成代名詞 she ➔ has she?"
        ]
      }
    }
  ];

  window.MATHQUEST_CURRICULUM = (window.MATHQUEST_CURRICULUM || []).concat(EXTRA_MATH);
  window.SCIENCE_CURRICULUM = (window.SCIENCE_CURRICULUM || []).concat(EXTRA_SCIENCE);
  window.ENGLISH_CURRICULUM = (window.ENGLISH_CURRICULUM || []).concat(EXTRA_ENGLISH);
})();
