/**
 * 1. 分學期專屬 Boss 魔王設定（國小基礎、國一上～國三下、全星系混戰，不同魔王不同血量與分數倍率）
 * 2. 教育部國中教育會考歷屆精選考點 ＋ 各校段考精華素養題庫（附「當年級適配・三階互動家教引導」）
 */
window.BOSS_CATALOG = [
  {
    id: "elem",
    name: "史萊姆算術王",
    icon: "🟢",
    semesterLabel: "國小基礎銜接",
    hp: 80,
    basePoints: 15,
    xpMultiplier: 1.0,
    desc: "四則運算、分數通分、因數倍數與百分率暖身戰！",
    unitIds: ["elem_ops", "elem_fraction", "elem_factor", "elem_ratio"]
  },
  {
    id: "g7_1",
    name: "負數冰霜巨人",
    icon: "❄️",
    semesterLabel: "國一上學期",
    hp: 100,
    basePoints: 20,
    xpMultiplier: 1.2,
    desc: "國一上專屬！負數四則、指數律、科學記號與一元一次方程式。",
    unitIds: ["g7_negative", "g7_exponent", "g7_linear_eq"]
  },
  {
    id: "g7_2",
    name: "坐標迷宮領主",
    icon: "🧭",
    semesterLabel: "國一下學期",
    hp: 110,
    basePoints: 22,
    xpMultiplier: 1.3,
    desc: "國一下專屬！二元一次聯立、直角坐標直線與一元一次不等式。",
    unitIds: ["g7_systems", "g7_coord", "g7_inequality"]
  },
  {
    id: "g8_1",
    name: "根號雷電戰神",
    icon: "⚡",
    semesterLabel: "國二上學期",
    hp: 130,
    basePoints: 26,
    xpMultiplier: 1.5,
    desc: "國二上專屬！乘法公式、畢氏定理、因式分解與一元二次方程式。",
    unitIds: ["g8_poly", "g8_pythagorean", "g8_factoring"]
  },
  {
    id: "g8_2",
    name: "幾何鏡像魔導",
    icon: "🔷",
    semesterLabel: "國二下學期",
    hp: 140,
    basePoints: 28,
    xpMultiplier: 1.6,
    desc: "國二下專屬！等差數列級數、多邊形角度與三角形幾何。",
    unitIds: ["g8_sequence", "g8_geometry"]
  },
  {
    id: "g9_1",
    name: "拋物線星際龍",
    icon: "🐉",
    semesterLabel: "國三上學期",
    hp: 160,
    basePoints: 32,
    xpMultiplier: 1.8,
    desc: "國三上專屬！相似形面積比、圓周角性質與二次函數極值。",
    unitIds: ["g9_similar", "g9_circle", "g9_quadratic"]
  },
  {
    id: "g9_2",
    name: "會考終極暗黑帝王",
    icon: "👑",
    semesterLabel: "國三下／會考衝刺",
    hp: 180,
    basePoints: 40,
    xpMultiplier: 2.0,
    desc: "國三會考全範圍整合！機率統計、立體圖形與跨單元高分挑戰。",
    unitIds: ["g9_similar", "g9_circle", "g9_quadratic", "g9_prob_stat", "g9_solid"]
  },
  {
    id: "all",
    name: "銀河數學大帝",
    icon: "🌌",
    semesterLabel: "全星系終極混戰",
    hp: 200,
    basePoints: 45,
    xpMultiplier: 2.2,
    desc: "國小～國三 20 單元隨機出擊！最高分數倍率，挑戰全家紀錄！",
    unitIds: null
  }
];

window.EXAM_BANK = [
  // ==================== 國一上學期 (3題) ====================
  {
    id: "ex_g7_1_01",
    semesterKey: "g7_1",
    semesterLabel: "國一上",
    source: "112年國中教育會考 經典考點",
    topic: "負數次方與整數四則運算",
    difficulty: "★★☆",
    gradeLevelSkill: "國一上技巧：先分清楚「有沒有括號包住負號」，再照先乘除後加減計算。",
    prompt: "計算算式：(-3)² - 3² + (-2)³ 的值是多少？",
    options: ["-8", "8", "-26", "10"],
    answerIndex: 0,
    tutorStages: [
      {
        title: "第 1 步｜先看懂陷阱在哪（生活比喻）",
        content: "括號就像「雨衣」！(-3)² 有穿雨衣，所以負號跟著 3 一起平方：(-3)×(-3)=+9；但第二項 -3² 沒有穿雨衣，負號站在外面，只有 3 自己平方，所以是 -(3×3) = -9！"
      },
      {
        title: "第 2 步｜三個數字分開算再合體",
        content: "① (-3)² = +9\n② -3² = -9（注意前面是減號，合起來就是 9 - 9 = 0！）\n③ (-2)³ = (-2)×(-2)×(-2) = -8（三個負號相乘，奇數個負號得負）。\n最後全部加起來：9 - 9 + (-8) = -8。"
      },
      {
        title: "第 3 步｜觀念釐清小口訣",
        content: "記住「有括號連負號一起乘，沒括號負號站門外」。會考幾乎年年都在第 1～3 題考這招，掌握了直接穩拿分數！"
      }
    ]
  },
  {
    id: "ex_g7_1_02",
    semesterKey: "g7_1",
    semesterLabel: "國一上",
    source: "111年國中教育會考 經典考點",
    topic: "數線與絕對值距離",
    difficulty: "★★☆",
    gradeLevelSkill: "國一上技巧：畫一條簡單數線，把絕對值想成「到原點 0 的距離」。",
    prompt: "數線上有 A、B 兩點，A 點代表 -5，若 B 點到 A 點的距離為 9，且 B 點在原點右邊，則 B 點所代表的數是多少？",
    options: ["4", "-14", "14", "-4"],
    answerIndex: 0,
    tutorStages: [
      {
        title: "第 1 步｜把題目畫成數線小地圖",
        content: "先在腦中畫一條數線，原點 0 在中間，A 點在左邊的 -5。從 A 點走 9 步，可以往左走（越走越負）或往右走（走向正數）。"
      },
      {
        title: "第 2 步｜檢查兩個可能位置",
        content: "① 往左走 9 步：-5 - 9 = -14（在原點左邊，不符合題目說的「在原點右邊」）。\n② 往右走 9 步：-5 + 9 = +4（在原點右邊，完全符合！）。"
      },
      {
        title: "第 3 步｜觀念釐清",
        content: "數線上往右加、往左減；遇到「距離為 k」時永遠先想到有「左、右兩邊」兩種可能，再看題目給的條件篩選唯一答案！"
      }
    ]
  },
  {
    id: "ex_g7_1_03",
    semesterKey: "g7_1",
    semesterLabel: "國一上",
    source: "各校國一上段考 精華素養題",
    topic: "一元一次方程式生活應用",
    difficulty: "★★★",
    gradeLevelSkill: "國一上技巧：設未知數 x，用「總金額相等」列出簡單一元一次方程式。",
    prompt: "超商推出飲料優惠：「原價每瓶 x 元，買 3 瓶送 1 瓶」。阿傑一次帶回 4 瓶飲料，平均下來每瓶比原價便宜了 7 元，請問飲料原價每瓶多少元？",
    options: ["28 元", "21 元", "35 元", "24 元"],
    answerIndex: 0,
    tutorStages: [
      {
        title: "第 1 步｜用買東西的直覺翻譯題目",
        content: "買 3 送 1 ＝ 拿了 4 瓶，但其實只付了 3 瓶的錢（3x 元）！題目又說「平均每瓶比原價便宜 7 元」，代表平均每瓶花了 (x - 7) 元。"
      },
      {
        title: "第 2 步｜兩種算法算出的「總花費」一定一樣多！",
        content: "① 實際付的錢：3x 元。\n② 用平均價算 4 瓶的錢：4(x - 7) 元。\n列式：3x = 4(x - 7) ➔ 3x = 4x - 28 ➔ 移項得 x = 28（元）。"
      },
      {
        title: "第 3 步｜代回去驗算最安心",
        content: "原價 28 元，買 3 瓶花 84 元拿 4 瓶，平均每瓶 84 ÷ 4 = 21 元，真的比 28 元便宜 7 元！完全正確！"
      }
    ]
  },

  // ==================== 國一下學期 (3題) ====================
  {
    id: "ex_g7_2_01",
    semesterKey: "g7_2",
    semesterLabel: "國一下",
    source: "113年國中教育會考 經典考點",
    topic: "二元一次聯立方程式應用",
    difficulty: "★★☆",
    gradeLevelSkill: "國一下技巧：設兩個未知數 x、y，用加減消去法消掉其中一個。",
    prompt: "早餐店裡，2 份蛋餅加 1 杯奶茶共 95 元；1 份蛋餅加 1 杯奶茶共 60 元。請問 1 份蛋餅多少元？",
    options: ["35 元", "25 元", "30 元", "40 元"],
    answerIndex: 0,
    tutorStages: [
      {
        title: "第 1 步｜先別急著背公式，比較兩張點菜單！",
        content: "第一張單：2蛋餅 + 1奶茶 = 95元。\n第二張單：1蛋餅 + 1奶茶 = 60元。\n仔細看！第一張單是不是剛好只比第二張單「多買了 1 份蛋餅」？"
      },
      {
        title: "第 2 步｜兩式相減，直接消掉奶茶！",
        content: "設蛋餅 x 元、奶茶 y 元：\n① 2x + y = 95\n② x + y = 60\n用 ① - ②：(2x - x) + (y - y) = 95 - 60 ➔ x = 35（元）。"
      },
      {
        title: "第 3 步｜觀念釐清",
        content: "「加減消去法」其實就是生活裡的「比對兩張發票差在哪裡」！把一樣的東西抵消掉，剩下的價差就是答案！"
      }
    ]
  },
  {
    id: "ex_g7_2_02",
    semesterKey: "g7_2",
    semesterLabel: "國一下",
    source: "112年國中教育會考 經典考點",
    topic: "直角坐標平面與水平／鉛直線",
    difficulty: "★★☆",
    gradeLevelSkill: "國一下技巧：記住水平線是 y=常數、鉛直線是 x=常數，畫出十字軸立刻秒懂。",
    prompt: "在直角坐標平面上，直線 L 通過 (3, -2) 且與 x 軸平行，則下列哪一個點也在直線 L 上？",
    options: ["(-5, -2)", "(3, 5)", "(-2, 3)", "(0, 3)"],
    answerIndex: 0,
    tutorStages: [
      {
        title: "第 1 步｜想像平行的樣子",
        content: "x 軸是橫的（地平線），所以跟 x 軸平行的直線也是一條「橫的水平線」！走在這條橫線上，左右位置 x 會一直變，但「高度 y 永遠固定不變」！"
      },
      {
        title: "第 2 步｜鎖定不變的那個坐標",
        content: "因為這條水平線通過 (3, -2)，代表它整條線的高度都是 y = -2。\n所以只要看四個選項裡，誰的第二個數字（y 坐標）也是 -2，就中了！\n只有 (-5, -2) 的 y 坐標是 -2。"
      },
      {
        title: "第 3 步｜觀念釐清",
        content: "口訣：平行 x 軸 ➔ 高度不變（y 相同）；平行 y 軸 ➔ 左右不變（x 相同）。不用硬背方程式，畫一條線就看穿！"
      }
    ]
  },
  {
    id: "ex_g7_2_03",
    semesterKey: "g7_2",
    semesterLabel: "國一下",
    source: "各校國一下段考 精華素養題",
    topic: "一元一次不等式與預算規劃",
    difficulty: "★★★",
    gradeLevelSkill: "國一下技巧：把「最多／不超過」翻譯成 ≦，求出整數解。",
    prompt: "班上園遊會要買飲料，每瓶 25 元，另外需付運費 120 元。若班費總預算最多 1000 元，請問最多可以買幾瓶飲料？",
    options: ["35 瓶", "36 瓶", "34 瓶", "40 瓶"],
    answerIndex: 0,
    tutorStages: [
      {
        title: "第 1 步｜把中文「最多 1000 元」變符號",
        content: "設買 x 瓶飲料，總花費是「飲料錢 25x ＋ 運費 120」。總花費不能超過 1000 元，所以寫成：25x + 120 ≦ 1000。"
      },
      {
        title: "第 2 步｜一步步解不等式",
        content: "① 先扣掉運費：25x ≦ 1000 - 120 = 880。\n② 兩邊同除以正數 25（不用變號）：x ≦ 880 ÷ 25 = 35.2。"
      },
      {
        title: "第 3 步｜觀念釐清（小心無條件捨去！）",
        content: "飲料不能買 0.2 瓶！買 36 瓶會變 36×25+120 = 1020 元超過預算，所以小於等於 35.2 的最大整數是 35 瓶！"
      }
    ]
  },

  // ==================== 國二上學期 (3題) ====================
  {
    id: "ex_g8_1_01",
    semesterKey: "g8_1",
    semesterLabel: "國二上",
    source: "112年國中教育會考 經典考點",
    topic: "平方差公式巧算",
    difficulty: "★★☆",
    gradeLevelSkill: "國二上技巧：套用平方差公式 a² - b² = (a+b)(a-b)，絕不硬乘！",
    prompt: "計算 2025² - 2024² 的值是多少？",
    options: ["4049", "1", "4050", "2025"],
    answerIndex: 0,
    tutorStages: [
      {
        title: "第 1 步｜看到「兩個大數平方相減」就亮紅燈！",
        content: "會考絕對不會叫你真的去算 2025×2025！看到 a² - b² 立刻聯想國二上最強公式：(a + b)(a - b)。"
      },
      {
        title: "第 2 步｜代入 a = 2025, b = 2024",
        content: "2025² - 2024² = (2025 + 2024) × (2025 - 2024)\n= 4049 × 1 = 4049！3 秒收工！"
      },
      {
        title: "第 3 步｜觀念釐清",
        content: "連續兩個整數的平方差，永遠等於「兩數相加」！以後看到 100² - 99² 直接心算 100 + 99 = 199！"
      }
    ]
  },
  {
    id: "ex_g8_1_02",
    semesterKey: "g8_1",
    semesterLabel: "國二上",
    source: "111年國中教育會考 經典考點",
    topic: "平方根大小估計",
    difficulty: "★★☆",
    gradeLevelSkill: "國二上技巧：用「完全平方數夾擊法」把根號夾在兩個相鄰整數之間。",
    prompt: "請問 √50 的值最接近下列哪一個整數？",
    options: ["7", "8", "6", "25"],
    answerIndex: 0,
    tutorStages: [
      {
        title: "第 1 步｜把整數也都穿上「根號衣服」來比大小",
        content: "6 = √36、7 = √49、8 = √64。這樣就能直接比較根號裡面的數字！"
      },
      {
        title: "第 2 步｜看看 50 離誰最近",
        content: "因為 49 < 50 < 64，所以 √49 < √50 < √64，也就是 7 < √50 < 8。\n而且 50 只比 49 多 1，離 64 差了 14，所以 √50 超級接近 7（約 7.07）！"
      },
      {
        title: "第 3 步｜觀念釐清",
        content: "千萬別把 √50 誤算成 50 ÷ 2 = 25！開根號是找「誰乘以自己等於 50」，不是除以 2！"
      }
    ]
  },
  {
    id: "ex_g8_1_03",
    semesterKey: "g8_1",
    semesterLabel: "國二上",
    source: "各校國二上段考 精華素養題",
    topic: "畢氏定理與梯子滑落問題",
    difficulty: "★★★",
    gradeLevelSkill: "國二上技巧：畫出直角三角形，記住「梯子長度永遠不變」是斜邊！",
    prompt: "一根長 25 公尺的梯子斜靠在垂直牆壁上，梯腳距離牆底 7 公尺。請問梯頂距離地面幾公尺？",
    options: ["24 公尺", "18 公尺", "20 公尺", "22 公尺"],
    answerIndex: 0,
    tutorStages: [
      {
        title: "第 1 步｜先找誰是最長的斜邊",
        content: "牆壁跟地面垂直（90°），所以「斜靠的梯子」永遠是直角三角形的斜邊 c = 25，梯腳到牆底是底邊 a = 7。"
      },
      {
        title: "第 2 步｜套用畢氏定理（或直接背畢氏數！）",
        content: "設牆高為 b：7² + b² = 25² ➔ 49 + b² = 625 ➔ b² = 576 ➔ b = 24 公尺。\n（如果你背過四大畢氏數 (7, 24, 25)，1 秒就能寫出 24！）"
      },
      {
        title: "第 3 步｜觀念釐清",
        content: "梯子問題是國二段考與會考常客，記得斜邊是梯子本身，求牆高要用「斜邊² － 底邊²」再開根號！"
      }
    ]
  },

  // ==================== 國二下學期 (3題) ====================
  {
    id: "ex_g8_2_01",
    semesterKey: "g8_2",
    semesterLabel: "國二下",
    source: "113年國中教育會考 經典考點",
    topic: "等差數列與圖形規律",
    difficulty: "★★☆",
    gradeLevelSkill: "國二下技巧：先列出前 3 項找首項 a₁ 與公差 d，套用 aₙ = a₁ + (n-1)d。",
    prompt: "用火柴棒排正方形：排 1 個正方形用 4 根、排 2 個用 7 根、排 3 個用 10 根……依此規律，排 20 個正方形總共需要幾根火柴棒？",
    options: ["61 根", "60 根", "64 根", "57 根"],
    answerIndex: 0,
    tutorStages: [
      {
        title: "第 1 步｜觀察每次多排 1 個正方形增加幾根",
        content: "4 ➔ 7 ➔ 10，每次都固定多 3 根！這就是首項 a₁ = 4、公差 d = 3 的等差數列。"
      },
      {
        title: "第 2 步｜代入等差數列第 20 項公式",
        content: "從第 1 個到第 20 個，總共多加了 (20 - 1) = 19 次 3 根：\na₂₀ = 4 + (20 - 1) × 3 = 4 + 57 = 61（根）。"
      },
      {
        title: "第 3 步｜觀念釐清",
        content: "圖形規律題別一個個數到 20！只要寫出前 3 項看出固定公差，用「首項 ＋ (n-1)×公差」又快又不會數錯！"
      }
    ]
  },
  {
    id: "ex_g8_2_02",
    semesterKey: "g8_2",
    semesterLabel: "國二下",
    source: "各校國二下段考 精華考題",
    topic: "三角形邊長不等關係",
    difficulty: "★★☆",
    gradeLevelSkill: "國二下技巧：三角形「任兩邊之和 ＞ 第三邊」，且「任兩邊之差 ＜ 第三邊」。",
    prompt: "下列哪一組長度的三根竹籤，「無法」圍成一個三角形？",
    options: ["4、5、9", "5、6、7", "3、4、5", "6、8、12"],
    answerIndex: 0,
    tutorStages: [
      {
        title: "第 1 步｜想像拉緊兩根短竹籤",
        content: "把最短的兩根竹籤接起來，如果還沒有比最長的那根「長」，那就只能拉成一條直線或根本碰不到，圍不成三角形！"
      },
      {
        title: "第 2 步｜只要檢查「兩短邊相加 ＞ 最長邊」",
        content: "檢查選項 A（4、5、9）：4 + 5 = 9，剛好「等於」最長邊 9，會整個壓扁成一條直線，無法圍成三角形！\n其他三組：5+6>7、3+4>5、6+8>12 全部都可以。"
      },
      {
        title: "第 3 步｜觀念釐清",
        content: "判斷三邊能不能圍成三角形，不用三個都驗，只要驗「兩短邊之和 ＞ 最長邊」這一條就夠了！"
      }
    ]
  },
  {
    id: "ex_g8_2_03",
    semesterKey: "g8_2",
    semesterLabel: "國二下",
    source: "各校國二下段考 精華考題",
    topic: "平行線截角性質",
    difficulty: "★★☆",
    gradeLevelSkill: "國二下技巧：平行線的同側內角相加等於 180°。",
    prompt: "兩平行線 L₁ // L₂ 被一條截線所截，若其中一組「同側內角」分別為 (2x + 10)° 與 (3x + 20)°，請問 x 是多少？",
    options: ["30", "36", "25", "40"],
    answerIndex: 0,
    tutorStages: [
      {
        title: "第 1 步｜複習平行線三兄弟",
        content: "平行線被切一刀：同位角相等、內錯角相等，唯獨「同側內角（在同一個 U 字裡面）」是互補（相加 ＝ 180°）！"
      },
      {
        title: "第 2 步｜列一元一次方程式求解",
        content: "(2x + 10) + (3x + 20) = 180\n5x + 30 = 180 ➔ 5x = 150 ➔ x = 30。"
      },
      {
        title: "第 3 步｜觀念釐清",
        content: "看到幾何圖形裡出現 x，別怕！用幾何性質列出等式，馬上變回國一最拿手的一元一次方程式！"
      }
    ]
  },

  // ==================== 國三上學期 (3題) ====================
  {
    id: "ex_g9_1_01",
    semesterKey: "g9_1",
    semesterLabel: "國三上",
    source: "113年國中教育會考 經典考點",
    topic: "二次函數頂點與開口比較",
    difficulty: "★★☆",
    gradeLevelSkill: "國三上技巧：看頂點式 y = a(x-h)² + k，直接讀出開口方向與最大／最小值。",
    prompt: "二次函數 y = 3(x + 2)² - 5 的圖形，其最低點（頂點）坐標與最小值分別為何？",
    options: ["頂點 (-2, -5)，最小值 -5", "頂點 (2, -5)，最小值 -5", "頂點 (-2, 5)，最大值 5", "頂點 (2, 5)，最小值 5"],
    answerIndex: 0,
    tutorStages: [
      {
        title: "第 1 步｜先看係數 a 決定笑臉還是哭臉",
        content: "最前面的係數 a = 3 > 0，代表拋物線是「笑臉 ◡（開口向上）」，所以頂點在最底部，有「最小值」！"
      },
      {
        title: "第 2 步｜令平方括號裡等於 0 找頂點",
        content: "因為任何實數的平方都 ≧ 0，所以當 x + 2 = 0（即 x = -2）時，3(x+2)² 最小為 0，此時 y = 0 - 5 = -5。\n故頂點為 (-2, -5)，最小值為 -5。"
      },
      {
        title: "第 3 步｜觀念釐清（避開正負號陷阱）",
        content: "看到 (x + 2)² 千萬別寫頂點 x = +2！問自己「x 代多少會讓括號變 0？」答案是 -2，就絕不會錯！"
      }
    ]
  },
  {
    id: "ex_g9_1_02",
    semesterKey: "g9_1",
    semesterLabel: "國三上",
    source: "各校國三上段考 精華考題",
    topic: "相似三角形測高應用",
    difficulty: "★★☆",
    gradeLevelSkill: "國三上技巧：同一時間陽光平行 ➔ 構成 AA 相似三角形 ➔ 身高比＝影長比。",
    prompt: "下午三點時，一根長 2 公尺的垂直旗桿影子長 1.5 公尺；同一時間旁邊大樓的影子長 18 公尺，請問大樓高幾公尺？",
    options: ["24 公尺", "13.5 公尺", "27 公尺", "20 公尺"],
    answerIndex: 0,
    tutorStages: [
      {
        title: "第 1 步｜為什麼旗桿跟大樓會相似？",
        content: "旗桿和大樓都垂直地面（90°），且太陽光線幾乎平行（入射角相同），兩個角相等就是 AA 相似三角形！"
      },
      {
        title: "第 2 步｜列出對應邊比例式",
        content: "旗桿高 : 旗桿影 ＝ 大樓高 : 大樓影\n2 : 1.5 = H : 18 ➔ 1.5 H = 36 ➔ H = 24（公尺）。"
      },
      {
        title: "第 3 步｜觀念釐清",
        content: "算比例式時也可以先看倍率：大樓影子 18 是旗桿影子 1.5 的 12 倍，所以大樓高度也是 2 × 12 = 24 公尺，心算超快！"
      }
    ]
  },
  {
    id: "ex_g9_1_03",
    semesterKey: "g9_1",
    semesterLabel: "國三上",
    source: "各校國三上段考 精華考題",
    topic: "圓內接四邊形與圓周角",
    difficulty: "★★★",
    gradeLevelSkill: "國三上技巧：圓內接四邊形的「對角互補（相加 180°）」。",
    prompt: "四邊形 ABCD 四個頂點都在圓 O 上（圓內接四邊形），已知 ∠A = 78°，請問對角 ∠C 是多少度？",
    options: ["102°", "78°", "156°", "112°"],
    answerIndex: 0,
    tutorStages: [
      {
        title: "第 1 步｜為什麼對角相加一定是 180°？",
        content: "∠A 是圓周角，對到弧 BCD；∠C 也是圓周角，對到弧 BAD。這兩段弧合起來剛好是一整個圓（360°）！"
      },
      {
        title: "第 2 步｜利用圓周角＝弧度一半",
        content: "∠A + ∠C = ½ × 360° = 180°。\n所以 ∠C = 180° - 78° = 102°！"
      },
      {
        title: "第 3 步｜觀念釐清",
        content: "理解原理後根本不用死背！記住「兩對角剛好合吃一整個 360° 圓，圓周角各吃一半，合起來就是 180°」！"
      }
    ]
  },

  // ==================== 國三下／會考衝刺 (3題) ====================
  {
    id: "ex_g9_2_01",
    semesterKey: "g9_2",
    semesterLabel: "國三下會考",
    source: "111年國中教育會考 經典考點",
    topic: "立體圖形與長方體表面積",
    difficulty: "★★☆",
    gradeLevelSkill: "國三下技巧：長方體共有上、下、前、後、左、右 6 個面，兩兩相等。",
    prompt: "一個長方體禮盒的長、寬、高分別為 10 公分、6 公分、4 公分，請問包裝整個禮盒至少需要多少平方公分的包裝紙（不計接縫）？",
    options: ["248 平方公分", "240 平方公分", "124 平方公分", "180 平方公分"],
    answerIndex: 0,
    tutorStages: [
      {
        title: "第 1 步｜分清楚「表面積」跟「體積」",
        content: "包裝紙是貼在「外面 6 個面」上的，所以要算「表面積」，不是把 10×6×4 = 240 乘起來（那是體積！）。"
      },
      {
        title: "第 2 步｜算出三組不同面的面積再乘 2",
        content: "① 上下面：10 × 6 = 60\n② 前後面：10 × 4 = 40\n③ 左右面：6 × 4 = 24\n總表面積 = 2 × (60 + 40 + 24) = 2 × 124 = 248（平方公分）。"
      },
      {
        title: "第 3 步｜觀念釐清",
        content: "長方體表面積最常見錯誤是「忘記乘以 2」或「跟體積 240 搞混」，畫個小盒子標出三組面就萬無一失！"
      }
    ]
  },
  {
    id: "ex_g9_2_02",
    semesterKey: "g9_2",
    semesterLabel: "國三下會考",
    source: "歷屆會考 經典機率素養題",
    topic: "兩顆骰子古典機率",
    difficulty: "★★☆",
    gradeLevelSkill: "國三下技巧：兩顆骰子總共有 6×6 = 36 種等機率結果，把符合條件的組別寫出來數！",
    prompt: "同時投擲甲、乙兩顆公正的六面骰子，請問兩顆骰子點數「相同」的機率是多少？",
    options: ["1/6", "1/36", "1/12", "1/3"],
    answerIndex: 0,
    tutorStages: [
      {
        title: "第 1 步｜先算全部有幾種結果（分母）",
        content: "甲骰子有 6 種點數、乙骰子也有 6 種點數，搭配起來共有 6 × 6 = 36 種可能。"
      },
      {
        title: "第 2 步｜列出兩顆點數相同的組別（分子）",
        content: "分別是 (1,1)、(2,2)、(3,3)、(4,4)、(5,5)、(6,6)，總共 6 種。\n所以機率 = 6 / 36，分子分母同除以 6 約分得 1/6。"
      },
      {
        title: "第 3 步｜超直覺秒懂法",
        content: "不管甲骰子先擲出幾點，乙骰子只要擲出跟它一樣的那 1 個點數就行，6 面中 1 面 ➔ 直接就是 1/6！"
      }
    ]
  },
  {
    id: "ex_g9_2_03",
    semesterKey: "g9_2",
    semesterLabel: "國三下會考",
    source: "歷屆會考 經典統計盒狀圖題",
    topic: "四分位數與中位數判讀",
    difficulty: "★★☆",
    gradeLevelSkill: "國三下技巧：資料先「由小到大排好」，正中間是中位數 Q2，再用全距＝最大－最小。",
    prompt: "某次小考 7 位同學的分數為：85, 60, 92, 74, 80, 68, 95。請問這 7 筆資料的「中位數」與「全距」分別是多少？",
    options: ["中位數 80，全距 35", "中位數 74，全距 35", "中位數 80，全距 10", "中位數 74，全距 30"],
    answerIndex: 0,
    tutorStages: [
      {
        title: "第 1 步｜絕對不能忘記的第一件事：排序！",
        content: "很多人直接拿題目第 4 個數字 74 當答案就中陷阱了！必須先「由小到大」重新排隊：\n60, 68, 74, 80, 85, 92, 95。"
      },
      {
        title: "第 2 步｜找出正中間與頭尾差",
        content: "① 7 個人排隊，正中間是第 4 個人 ➔ 中位數 = 80。\n② 全距 ＝ 最大值 － 最小值 ＝ 95 - 60 = 35。"
      },
      {
        title: "第 3 步｜觀念釐清",
        content: "口訣「統計先排小到大」，只要養成先排序的習慣，中位數、Q1、Q3、全距四種考題一次全部搞定！"
      }
    ]
  }
];


// ==================== 擴充：英文＆理化專屬 Boss 魔王 ====================
window.BOSS_CATALOG.push(
  {
    id: "eng_g7",
    name: "文法迷霧騎士（英文）",
    icon: "🔤",
    semesterLabel: "國一英文精選",
    hp: 100,
    basePoints: 22,
    xpMultiplier: 1.3,
    desc: "國一英文專屬！Be動詞、三單現在簡單式、現在進行式與介系詞挑戰。",
    unitIds: ["eng_elem_be", "eng_elem_noun", "eng_g7_pres_simple", "eng_g7_pres_prog", "eng_g7_prep", "eng_g7_quant"]
  },
  {
    id: "eng_g89",
    name: "會考英語大法師（英文）",
    icon: "📖",
    semesterLabel: "國二～國三英文",
    hp: 150,
    basePoints: 34,
    xpMultiplier: 1.8,
    desc: "過去式、未來式、現在完成式、被動語態與關係代名詞全火力輸出！",
    unitIds: ["eng_g8_past", "eng_g8_future", "eng_g8_inf_gerund", "eng_g8_comp", "eng_g9_perfect", "eng_g9_passive", "eng_g9_relative", "eng_g9_conj"]
  },
  {
    id: "sci_g8",
    name: "煉金酸鹼魔人（理化）",
    icon: "🧪",
    semesterLabel: "國二理化全範圍",
    hp: 130,
    basePoints: 28,
    xpMultiplier: 1.6,
    desc: "國二理化專屬！密度、濃度、聲波、光學、比熱、原子、氧化還原與酸鹼！",
    unitIds: ["sci_g8_1_density", "sci_g8_1_solution", "sci_g8_1_wave", "sci_g8_1_optics", "sci_g8_1_heat", "sci_g8_1_atom", "sci_g8_2_reaction", "sci_g8_2_redox", "sci_g8_2_acid", "sci_g8_2_rate", "sci_g8_2_organic"]
  },
  {
    id: "sci_g9",
    name: "電磁牛頓霸主（理化）",
    icon: "⚡",
    semesterLabel: "國三理化會考",
    hp: 170,
    basePoints: 38,
    xpMultiplier: 2.0,
    desc: "國三理化高難度！v-t 圖、牛頓定律、功與能、歐姆定律、電功率與電磁感應！",
    unitIds: ["sci_g9_1_motion", "sci_g9_1_newton", "sci_g9_1_energy", "sci_g9_1_ohm", "sci_g9_2_power", "sci_g9_2_magnet"]
  }
);

// ==================== 擴充：英文＆理化歷屆會考與各校精華題（附三階家教） ====================
window.EXAM_BANK.push(
  {
    id: "ex_eng_01",
    subject: "english",
    semesterKey: "g7_1",
    semesterLabel: "國一英文",
    source: "各校國一段考 英文必考精華",
    topic: "三單助動詞與時間介系詞",
    difficulty: "★★☆",
    gradeLevelSkill: "國一技巧：看到 Does 動詞打回原形；星期某天用 on、幾點用 at。",
    prompt: "A: ___ your sister ___ piano lessons ___ Saturday afternoon?\nB: Yes, she does.",
    options: ["Does / have / on", "Does / has / on", "Do / have / in", "Is / having / at"],
    answerIndex: 0,
    tutorStages: [
      { title: "第 1 步｜先看答句抓主詞與助動詞", content: "答句是 Yes, she does. 代表問句一定用 Does 開頭！" },
      { title: "第 2 步｜照妖鏡法則＋介系詞金字塔", content: "Does 一出場，後面的動詞必須變回原形 have（絕不是 has！）。Saturday afternoon 指定了「星期六」這一天，所以用 on！" },
      { title: "第 3 步｜觀念釐清", content: "只要記得「Does 後接原形、有星期就用 on」，這題 5 秒穩拿分！" }
    ]
  },
  {
    id: "ex_eng_02",
    subject: "english",
    semesterKey: "g8_1",
    semesterLabel: "國二英文",
    source: "112年國中教育會考 英文經典考點",
    topic: "過去進行式與 when 子句",
    difficulty: "★★☆",
    gradeLevelSkill: "國二技巧：當一個「短動作」發生時，另一個「正在進行的長動作」用 was/were + V-ing。",
    prompt: "When I walked into the living room, my dog ___ happily on the sofa.",
    options: ["was sleeping", "slept", "is sleeping", "sleeps"],
    answerIndex: 0,
    tutorStages: [
      { title: "第 1 步｜先看時間背景是現在還是過去", content: "前面 walked 是過去式，代表整件事發生在「過去」，先把現在式 (is sleeping / sleeps) 刪掉！" },
      { title: "第 2 步｜想像電影畫面", content: "「當我走進客廳的那一瞬間」，狗狗已經「正在沙發上爽睡」，所以要用過去進行式 was sleeping！" },
      { title: "第 3 步｜觀念釐清", content: "看到 When + 過去簡單式，另一邊描述當時正在做的背景動作，幾乎都是考 was/were + V-ing！" }
    ]
  },
  {
    id: "ex_eng_03",
    subject: "english",
    semesterKey: "g9_1",
    semesterLabel: "國三英文會考",
    source: "113年國中教育會考 英文經典考點",
    topic: "現在完成式 since 與被動語態",
    difficulty: "★★★",
    gradeLevelSkill: "國三技巧：since + 過去時間點配現在完成式；主詞是物體時檢查是否為被動語態。",
    prompt: "This museum is very famous. It ___ by millions of visitors since it opened in 2010.",
    options: ["has been visited", "visited", "is visiting", "was visited"],
    answerIndex: 0,
    tutorStages: [
      { title: "第 1 步｜抓兩個關鍵字：by 與 since", content: "看到 by millions of visitors ➔ 博物館是「被參觀」（被動語態）；看到 since 2010 ➔ 從 2010 持續到現在（現在完成式）！" },
      { title: "第 2 步｜把兩個公式合體", content: "現在完成式 (has + p.p.) ＋ 被動語態 (be + p.p.) ➔ has been visited！" },
      { title: "第 3 步｜觀念釐清", content: "會考最愛把「完成式」跟「被動語態」混在一起考！拆成兩步看（時態＋主動/被動）就完全不難！" }
    ]
  },
  {
    id: "ex_sci_01",
    subject: "science",
    semesterKey: "g8_1",
    semesterLabel: "國二上理化",
    source: "112年國中教育會考 理化經典考點",
    topic: "密度與浮沉判斷",
    difficulty: "★★☆",
    gradeLevelSkill: "國二上技巧：用 D = M/V 算出密度，再跟水的密度 1.0 g/cm³ 比大小。",
    prompt: "甲物體質量 40g、體積 50cm³；乙物體質量 60g、體積 40cm³。將兩者同時放入純水中，結果為何？",
    options: ["甲浮在水面、乙沉入水底", "甲乙都浮在水面", "甲沉入水底、乙浮在水面", "甲乙都沉入水底"],
    answerIndex: 0,
    tutorStages: [
      { title: "第 1 步｜別只看誰比較重，要算「密度」才準！", content: "大木頭很重卻會浮，小石頭很輕卻會沉，決定浮沉的唯一裁判是「密度 D = M ÷ V」！" },
      { title: "第 2 步｜分別算出甲與乙的密度", content: "甲：40 ÷ 50 = 0.8 g/cm³（小於水 1.0 ➔ 浮！）\n乙：60 ÷ 40 = 1.5 g/cm³（大於水 1.0 ➔ 沉！）" },
      { title: "第 3 步｜觀念釐清", content: "記住「小浮大沉」：密度比水小就浮、比水大就沉！" }
    ]
  },
  {
    id: "ex_sci_02",
    subject: "science",
    semesterKey: "g8_2",
    semesterLabel: "國二下理化",
    source: "113年國中教育會考 理化經典考點",
    topic: "酸鹼中和與指示劑變色",
    difficulty: "★★☆",
    gradeLevelSkill: "國二下技巧：酸加鹼中和放熱、pH 漸漸往 7 靠近，酚酞在鹼性變桃紅、中性與酸性無色。",
    prompt: "燒杯內裝有加入酚酞指示劑的氫氧化鈉 (NaOH) 溶液（呈桃紅色），持續慢慢滴入稀鹽酸 (HCl) 直到完全中和，溶液顏色與溫度會如何變化？",
    options: ["由桃紅色變無色，溫度上升", "由無色變桃紅色，溫度上升", "由桃紅色變無色，溫度下降", "顏色與溫度皆不變"],
    answerIndex: 0,
    tutorStages: [
      { title: "第 1 步｜看原本是什麼性質", content: "氫氧化鈉是強鹼，所以酚酞原本是桃紅色；加入鹽酸完全中和後變成中性食鹽水 (pH=7)。" },
      { title: "第 2 步｜檢查酚酞變色與熱效應", content: "① 酚酞在中性變回「無色透明」。\n② 所有酸鹼中和反應（H⁺ + OH⁻ ➔ H₂O）都是「放熱反應」，所以溫度會上升！" },
      { title: "第 3 步｜觀念釐清", content: "酸鹼中和三大必考：必生水、必放熱（溫度升）、最後變成鹽類水溶液！" }
    ]
  },
  {
    id: "ex_sci_03",
    subject: "science",
    semesterKey: "g9_1",
    semesterLabel: "國三理化會考",
    source: "111年國中教育會考 理化經典考點",
    topic: "並聯電路與歐姆定律",
    difficulty: "★★★",
    gradeLevelSkill: "國三上技巧：並聯電路「電壓處處相等」，再用 I = V/R 各自算出分路電流相加！",
    prompt: "將一個 3Ω 與一個 6Ω 的電阻「並聯」後，接在 6V 電池兩端，請問電池輸出的總電流是多少安培？",
    options: ["3 安培", "1 安培", "0.67 安培", "9 安培"],
    answerIndex: 0,
    tutorStages: [
      { title: "第 1 步｜並聯最強口訣：電壓大家都一樣！", content: "並聯就像兩條獨立的高速公路直接連到電池，所以 3Ω 和 6Ω 兩端的電壓「都是 6V」！" },
      { title: "第 2 步｜各自用 I = V/R 算電流，再合起來！", content: "① 流過 3Ω 的電流：I₁ = 6 ÷ 3 = 2 A。\n② 流過 6Ω 的電流：I₂ = 6 ÷ 6 = 1 A。\n③ 總電流 I總 = I₁ + I₂ = 2 + 1 = 3 安培！" },
      { title: "第 3 步｜觀念釐清", content: "千萬別傻傻把 3+6=9 當總電阻（那是串聯！）。並聯算總電流最快的方法就是「各算各的 I = V/R 再相加」！" }
    ]
  }
);
