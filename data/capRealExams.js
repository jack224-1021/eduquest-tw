/**
 * 教育部國中教育會考（113年、114年）官方歷屆真題擴充題庫
 * 資料來源：臺灣師大心測中心歷屆試題本（參照甄戰歷屆會考題庫連結整理）
 * 涵蓋：數學 13 題 ＋ 英文 16 題 ＋ 自然理化 15 題 ＝ 新增 44 題真實會考題（全附三階同年齡家教引導）
 */
(function () {
  window.EXAM_BANK = window.EXAM_BANK || [];

  window.EXAM_BANK.push(
    // ==================== 【數學】113年 & 114年國中教育會考官方真題 (13題) ====================
    {
      id: "cap113_m01",
      subject: "math",
      semesterKey: "g7_1",
      semesterLabel: "國一上數學",
      source: "113年國中教育會考 數學第1題（官方真題）",
      topic: "負分數的加減運算",
      difficulty: "★☆☆",
      gradeLevelSkill: "國一上技巧：看到「減去一個負數」，立刻變成「加上正數」（負負得正），再通分相加！",
      prompt: "算式 3/7 − (−1/4) 之值為何？",
      options: ["19/28", "5/28", "4/11", "2/3"],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜先處理括號前的兩個負號", content: "「減去 −1/4」就是「加上 +1/4」（負負得正），算式立刻變成：3/7 + 1/4。" },
        { title: "第 2 步｜找出 7 和 4 的最小公倍數通分", content: "7 和 4 互質，最小公倍數是 28：\n3/7 = 12/28，1/4 = 7/28。\n相加：12/28 + 7/28 = 19/28！" },
        { title: "第 3 步｜會考防錯提醒", content: "會考第 1 題就是送分暖身題！千萬別把分母直接相加（7+4=11 是經典陷阱選項 C）！" }
      ]
    },
    {
      id: "cap113_m03",
      subject: "math",
      semesterKey: "g7_2",
      semesterLabel: "國一下數學",
      source: "113年國中教育會考 數學第3題（官方真題）",
      topic: "二元一次聯立方程式（代入消去法）",
      difficulty: "★☆☆",
      gradeLevelSkill: "國一下技巧：看到其中一式已經寫好 y = −3x，直接用「代入消去法」最快！",
      prompt: "若二元一次聯立方程式 { 5x − 3y = 28，y = −3x } 的解為 x = a、y = b，則 a + b 之值為何？",
      options: ["−4", "−28", "−14", "14"],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜把 y = −3x 代入第一式", content: "第一式是 5x − 3y = 28，把裡面的 y 換成 (−3x)：\n5x − 3(−3x) = 28。" },
        { title: "第 2 步｜小心負負得正，解出 x 和 y", content: "5x + 9x = 28 ➔ 14x = 28 ➔ x = 2（即 a = 2）。\n再代回 y = −3x：y = −3 × 2 = −6（即 b = −6）。" },
        { title: "第 3 步｜最後別忘了題目問的是 a + b", content: "a + b = 2 + (−6) = −4！寫完 x、y 後一定要回頭看清楚題目最後問什麼。" }
      ]
    },
    {
      id: "cap113_m06",
      subject: "math",
      semesterKey: "g9_2",
      semesterLabel: "國三下數學",
      source: "113年國中教育會考 數學第6題（官方真題）",
      topic: "古典機率與取後放回／不放回",
      difficulty: "★★☆",
      gradeLevelSkill: "國三下技巧：先算清楚「第 31 次抽球前，箱子裡實際剩下幾顆白球、幾顆紅球」！",
      prompt: "箱內原有 50 顆白球和 10 顆紅球。每次抽一球，抽出白球放回、抽出紅球「不放回」。已知前 30 次共抽出紅球 4 次，則第 31 次抽出紅球的機率為何？",
      options: ["3/28", "1/5", "1/6", "5/12"],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜盤點第 31 次抽球前，箱子裡還剩什麼球", content: "• 白球抽到都會放回 ➔ 還是 50 顆！\n• 紅球抽到不放回，前 30 次抽走 4 顆 ➔ 剩下 10 − 4 = 6 顆紅球！" },
        { title: "第 2 步｜算總球數與機率並約分", content: "箱內總球數 = 50 + 6 = 56 顆。\n抽到紅球的機率 = 6 / 56，分子分母同除以 2 = 3/28！" },
        { title: "第 3 步｜觀念釐清", content: "抽球機率題不要被「前 30 次」嚇到，你只需要知道「現在箱子裡剩幾顆」就秒殺了！" }
      ]
    },
    {
      id: "cap113_m08",
      subject: "math",
      semesterKey: "g7_1",
      semesterLabel: "國一上數學",
      source: "113年國中教育會考 數學第8題（官方真題）",
      topic: "科學記號比大小",
      difficulty: "★☆☆",
      gradeLevelSkill: "國一上技巧：先比 10 的次方（次方越大數越大）；次方一樣再比前面的數字！",
      prompt: "若 a = 3.2 × 10⁻⁵，b = 7.5 × 10⁻⁵，c = 6.3 × 10⁻⁶，則 a、b、c 三數的大小關係為何？",
      options: ["c < a < b", "a < b < c", "a < c < b", "c < b < a"],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜先看 10 的負次方誰比較小", content: "負數中 −6 比 −5 小，所以 10⁻⁶ 比 10⁻⁵ 小了整整 10 倍！\n因此 c = 6.3 × 10⁻⁶（等同 0.63 × 10⁻⁵）一定是最小的！" },
        { title: "第 2 步｜再比較次方相同的 a 和 b", content: "a 與 b 都是 10⁻⁵，直接比前面的係數：3.2 < 7.5，所以 a < b。" },
        { title: "第 3 步｜合併大小關係", content: "由小到大排好：c < a < b！記住負次方數字越大（如 −6），代表小數點往左移越多位、數字越小！" }
      ]
    },
    {
      id: "cap113_m10",
      subject: "math",
      semesterKey: "g8_1",
      semesterLabel: "國二上數學",
      source: "113年國中教育會考 數學第10題（官方真題）",
      topic: "多項式提公因式因式分解",
      difficulty: "★★☆",
      gradeLevelSkill: "國二上技巧：千萬不要全部展開！直接把兩項共同擁有的 (5x − 2) 提出來！",
      prompt: "下列何者為多項式 5x(5x − 2) − 4(5x − 2)² 的因式分解？",
      options: ["(5x − 2)(−15x + 8)", "(5x − 2)(25x − 8)", "(5x − 2)(5x − 4)", "(5x − 2)(−20x + 4)"],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜找出兩項的共同公因式", content: "前面是 5x · (5x−2)，後面是 −4 · (5x−2)(5x−2)，兩邊都有 (5x − 2)！" },
        { title: "第 2 步｜把 (5x − 2) 提出去，剩下的放進中括號", content: "= (5x − 2) [ 5x − 4(5x − 2) ]\n小心去括號變號：−4 × 5x = −20x，−4 × (−2) = +8！" },
        { title: "第 3 步｜合併同類項", content: "5x − 20x + 8 = −15x + 8，所以答案是 (5x − 2)(−15x + 8)！" }
      ]
    },
    {
      id: "cap113_m11",
      subject: "math",
      semesterKey: "g8_1",
      semesterLabel: "國二上數學",
      source: "113年國中教育會考 數學第11題（官方真題）",
      topic: "根式分母有理化（平方差公式）",
      difficulty: "★★☆",
      gradeLevelSkill: "國二上技巧：分母是 (4 − √7) 時，上下同乘 (4 + √7)，用 (a−b)(a+b) = a² − b² 消掉根號！",
      prompt: "將 9 / (4 − √7) 化簡為 a + b√7，其中 a、b 為整數，求 a + b 之值為何？",
      options: ["5", "3", "−9", "−15"],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜分子分母同乘以共軛根式 (4 + √7)", content: "分母會變成 (4 − √7)(4 + √7) = 4² − (√7)² = 16 − 7 = 9！" },
        { title: "第 2 步｜跟分子的 9 約分！", content: "9(4 + √7) / 9 = 4 + √7 = 4 + 1√7！" },
        { title: "第 3 步｜對照係數求 a + b", content: "所以 a = 4、b = 1（√7 前面沒寫係數就是 1），a + b = 4 + 1 = 5！" }
      ]
    },
    {
      id: "cap113_m12",
      subject: "math",
      semesterKey: "g9_2",
      semesterLabel: "國三下數學",
      source: "113年國中教育會考 數學第12題（官方真題）",
      topic: "二次函數頂點式與最大／最小值",
      difficulty: "★★☆",
      gradeLevelSkill: "國三下技巧：y = a(x − h)² + k 裡，a > 0 開口向上有「最小值」、a < 0 開口向下有「最大值」，頂點在 x = h！",
      prompt: "甲、乙兩個二次函數分別為 甲：y = (x + 20)² + 60、乙：y = −(x − 30)² + 60，判斷下列敘述何者正確？",
      options: [
        "乙有最大值，且其值為 x = 30 時的 y 值",
        "甲有最大值，且其值為 x = 20 時的 y 值",
        "甲有最小值，且其值為 x = 20 時的 y 值",
        "乙有最小值，且其值為 x = 30 時的 y 值"
      ],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜先看甲：(x + 20)² 前面是正號 (+1)", content: "開口向上 ➔ 甲有「最小值」，而且是讓括號變 0 的 x = −20（不是 +20！所以選項 B、C 都錯）。" },
        { title: "第 2 步｜再看乙：−(x − 30)² 前面是負號 (−1)", content: "開口向下 ➔ 乙有「最大值」，發生在讓 (x − 30) = 0 的時候，也就是 x = 30 時，最大值為 y = 60！" },
        { title: "第 3 步｜觀念釐清", content: "頂點式最常考兩個陷阱：① 開口向上/下對應最小/最大；② 讓括號內為 0 的 x 值要記得「變號」！" }
      ]
    },
    {
      id: "cap113_m13",
      subject: "math",
      semesterKey: "g7_2",
      semesterLabel: "國一下數學",
      source: "113年國中教育會考 數學第13題（官方真題）",
      topic: "生活素養：比與最簡整數比（螢幕解析度）",
      difficulty: "★☆☆",
      gradeLevelSkill: "國一下技巧：把 1920 : 1080 約分到最簡整數比（16 : 9），再找出同樣是 16 : 9 的選項！",
      prompt: "阿成把電腦螢幕解析度從 1920 × 1080 調整成其他解析度，只要「寬與高的比例不變」，畫面就不會出現黑邊。請問調整成下列哪一種解析度時，畫面不會出現黑邊？",
      options: ["1600 × 900", "1680 × 1050", "1440 × 900", "1280 × 1024"],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜把 1920 : 1080 化簡成最簡整數比", content: "先同除以 10 ➔ 192 : 108。\n再同除以 12 ➔ 16 : 9（這就是常見的 16:9 寬螢幕比例！）。" },
        { title: "第 2 步｜檢查哪個選項也是 16 : 9", content: "看 1600 × 900：同除以 100 ➔ 正好就是 16 : 9！\n（其他選項：1680:1050 = 16:10、1440:900 = 16:10、1280:1024 = 5:4）。" },
        { title: "第 3 步｜觀念釐清", content: "這題是超棒的生活數學！以後調電腦或電視解析度，用「最簡整數比」一秒就知道會不會有黑邊！" }
      ]
    },
    {
      id: "cap114_m01",
      subject: "math",
      semesterKey: "g7_1",
      semesterLabel: "國一上數學",
      source: "114年國中教育會考 數學第1題（官方真題）",
      topic: "指數律（同底數乘除）",
      difficulty: "★☆☆",
      gradeLevelSkill: "國一上技巧：底數相同時，「相乘＝次方相加，相除＝次方相減」！",
      prompt: "算式 7¹⁰ × 7² ÷ 7⁴ 之值可用下列何者表示？",
      options: ["7⁸", "7³", "7⁵", "7¹⁶"],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜確認底數都是 7", content: "三項底數都是 7，直接套用指數律：aᵐ × aⁿ ÷ aᵏ = aᵐ⁺ⁿ⁻ᵏ！" },
        { title: "第 2 步｜計算次方", content: "10 + 2 − 4 = 8，所以答案就是 7⁸！" },
        { title: "第 3 步｜避開陷阱", content: "千萬別把次方拿去相乘相除（10×2÷4 = 5 是最常見的粗心選項！）" }
      ]
    },
    {
      id: "cap114_m02",
      subject: "math",
      semesterKey: "g8_1",
      semesterLabel: "國二上數學",
      source: "114年國中教育會考 數學第2題（官方真題）",
      topic: "多項式的減法與去括號",
      difficulty: "★☆☆",
      gradeLevelSkill: "國二上技巧：括號外面是減號「−」，去括號時裡面每一項都要變號！",
      prompt: "計算 (5x² − 2x) − (4 − 3x) 的結果，與下列何者相同？",
      options: ["5x² + x − 4", "5x² − 3x", "5x² − 5x + 4", "5x² − 5x − 4"],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜拆開第二個括號（全部變號！）", content: "−(4 − 3x) 拆開變成 −4 + 3x（特別注意 −(−3x) 要變成 +3x！）。" },
        { title: "第 2 步｜同類項合併", content: "5x² − 2x − 4 + 3x\n= 5x² + (−2 + 3)x − 4\n= 5x² + x − 4！" },
        { title: "第 3 步｜觀念釐清", content: "多項式加減唯一會錯的地方就是「負號沒分配給括號裡的每一項」，養成畫箭頭變號的習慣就零失誤！" }
      ]
    },
    {
      id: "cap114_m04",
      subject: "math",
      semesterKey: "g7_2",
      semesterLabel: "國一下數學",
      source: "114年國中教育會考 數學第4題（官方真題）",
      topic: "二元一次聯立方程式（加減消去法）",
      difficulty: "★★☆",
      gradeLevelSkill: "國一下技巧：看到 +2y 和 −2y 係數互為相反數，直接兩式相加秒消 y！",
      prompt: "若二元一次聯立方程式 { 37x + 2y = 81，23x − 2y = 39 } 的解為 x = a、y = b，則 a + 2b 之值為何？",
      options: ["9", "33", "−3", "−27"],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜兩式直接相加消去 y", content: "(37x + 2y) + (23x − 2y) = 81 + 39\n60x = 120 ➔ x = 2（即 a = 2）！" },
        { title: "第 2 步｜代回第一式直接求 2b（連除以 2 都不用！）", content: "把 x = 2 代入 37x + 2y = 81：\n74 + 2y = 81 ➔ 2y = 7（也就是 2b = 7）！" },
        { title: "第 3 步｜計算 a + 2b", content: "a + 2b = 2 + 7 = 9！看清楚題目求 2b，甚至不用算分數 b = 3.5，超快又不會算錯！" }
      ]
    },
    {
      id: "cap114_m06",
      subject: "math",
      semesterKey: "g7_2",
      semesterLabel: "國一下數學",
      source: "114年國中教育會考 數學第6題（官方真題）",
      topic: "直角坐標平面的點平移",
      difficulty: "★☆☆",
      gradeLevelSkill: "國一下技巧：右加左減改 x 坐標，上加下減改 y 坐標！",
      prompt: "在坐標平面上，若從點 (−1, 2) 出發，「向下移動」再「向右移動」，則可能移動到下列哪一點？",
      options: ["(4, 1)", "(4, 3)", "(−4, 1)", "(−4, 3)"],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜判斷「向下移動」對 y 坐標的影響", content: "原本 y = 2，向下移動代表 y 要「變小」（y < 2），所以 y 只可能是 1（排除 y = 3 的選項）。" },
        { title: "第 2 步｜判斷「向右移動」對 x 坐標的影響", content: "原本 x = −1，向右移動代表 x 要「變大」（x > −1），4 > −1 符合（−4 < −1 往左了）。" },
        { title: "第 3 步｜得出唯一正解", content: "同時滿足 x > −1 且 y < 2 的點就是 (4, 1)！" }
      ]
    },
    {
      id: "cap114_m13",
      subject: "math",
      semesterKey: "g8_1",
      semesterLabel: "國二上數學",
      source: "114年國中教育會考 數學第13題（官方真題）",
      topic: "一元二次方程式解的情形（平方概念）",
      difficulty: "★★☆",
      gradeLevelSkill: "國二上技巧：任何實數的平方都一定 ≧ 0！等於正數有兩相異解，等於負數直接「無解」！",
      prompt: "已知甲方程式為 (x − 4)² = 9，乙方程式為 (x + 9)² = −4。關於甲、乙兩方程式的解的情形，下列敘述何者正確？",
      options: [
        "甲有兩個相異的解，乙無解",
        "甲有兩個相異的解，乙有兩個相異的解",
        "甲有兩個相同的解，乙無解",
        "甲有兩個相同的解，乙有兩個相異的解"
      ],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜解甲方程式 (x − 4)² = 9", content: "兩邊開根號：x − 4 = ±3 ➔ x = 7 或 x = 1，明顯有「兩個相異的解」！" },
        { title: "第 2 步｜看乙方程式 (x + 9)² = −4", content: "在國中實數範圍內，任何數平方後不是正數就是 0，絕對不可能等於負數 −4！所以乙「無解」！" },
        { title: "第 3 步｜觀念釐清", content: "這題不用展開算判別式 b²−4ac！直接看「平方＝正數（兩相異解）、平方＝0（重根）、平方＝負數（無解）」3 秒得分！" }
      ]
    },

    // ==================== 【英文】113年 & 114年國中教育會考官方真題 (16題) ====================
    {
      id: "cap113_e02",
      subject: "english",
      semesterKey: "g7_1",
      semesterLabel: "國一上英文",
      source: "113年國中教育會考 英語第2題（官方真題）",
      topic: "核心單字：身體部位與生活情境",
      difficulty: "★☆☆",
      gradeLevelSkill: "國一技巧：抓出關鍵線索「cannot even turn my head（連轉頭都不行）」！",
      prompt: "My ______ hurts so much that I cannot even turn my head.",
      options: ["neck", "arm", "knee", "stomach"],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜讀懂句尾的生活線索", content: "「cannot even turn my head」意思是「甚至沒辦法轉頭」，哪個身體部位痛會不能轉頭？" },
        { title: "第 2 步｜核對四個身體單字", content: "neck（脖子）、arm（手臂）、knee（膝蓋）、stomach（胃／肚子）。當然是脖子 neck！" },
        { title: "第 3 步｜學霸句型補充", content: "順便記下重要句型「so ... that ...（如此……以至於……）」，會考超愛考！" }
      ]
    },
    {
      id: "cap113_e03",
      subject: "english",
      semesterKey: "g8_1",
      semesterLabel: "國二上英文",
      source: "113年國中教育會考 英語第3題（官方真題）",
      topic: "必背片語：be proud of（以……為榮）",
      difficulty: "★☆☆",
      gradeLevelSkill: "國二技巧：看到「won the national game（贏得全國大賽）」，情緒一定是正向驕傲！",
      prompt: "Our school basketball team won the national game last night. We are so ______ them.",
      options: ["proud of", "popular with", "sorry for", "worried about"],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜判斷句子是開心還是難過", content: "學校籃球隊昨晚贏了全國大賽（won the national game），大家一定非常為他們驕傲！" },
        { title: "第 2 步｜比較四個 be + 形容詞 + 介系詞片語", content: "• proud of：以……為榮 ✅\n• popular with：受……歡迎\n• sorry for：為……感到遺憾\n• worried about：擔心……" },
        { title: "第 3 步｜觀念釐清", content: "這四組片語全部都是國中 1200 字必考組合，連介系詞（of / with / for / about）一起背最穩！" }
      ]
    },
    {
      id: "cap113_e05",
      subject: "english",
      semesterKey: "g7_2",
      semesterLabel: "國一下英文",
      source: "113年國中教育會考 英語第5題（官方真題）",
      topic: "生活字彙：天氣與颱風情境",
      difficulty: "★☆☆",
      gradeLevelSkill: "國一技巧：看到後一句的「typhoon（颱風）」，立刻鎖定天氣單字！",
      prompt: "It’s not a good idea to go mountain climbing in this bad ______. We should wait until the typhoon goes away.",
      options: ["weather", "chance", "dream", "habit"],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜找前後文的超級關鍵字", content: "後句說「wait until the typhoon goes away（等到颱風離開）」，颱風就是壞「天氣」！" },
        { title: "第 2 步｜核對四個選項意思", content: "weather（天氣）、chance（機會）、dream（夢想）、habit（習慣）➔ 秒選 weather！" },
        { title: "第 3 步｜小提醒", content: "weather 是不可數名詞，前面不加 a，也不加 s 喔！" }
      ]
    },
    {
      id: "cap113_e06",
      subject: "english",
      semesterKey: "g7_2",
      semesterLabel: "國一下英文",
      source: "113年國中教育會考 英語第6題（官方真題）",
      topic: "代名詞 it 指代前文「一整件事」",
      difficulty: "★★☆",
      gradeLevelSkill: "國一技巧：代名詞 it 除了指「單數物品」，最常考的是指前面提過的「一件事（動名詞片語）」！",
      prompt: "Chris loves walking with Anna on snowy days, but Anna hates ______ very much.",
      options: ["it", "them", "so", "one"],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜搞清楚 Anna 討厭的是什麼", content: "Chris 喜歡「在下雪天跟 Anna 散步（walking with Anna on snowy days）」這件事，但 Anna 非常討厭「這件事」！" },
        { title: "第 2 步｜指代「前面提過的一整件事」要用哪個代名詞？", content: "一件事視為單數概念，用「it」代替！（不能用 them，因為不是討厭「那些日子」或「複數物品」）。" },
        { title: "第 3 步｜觀念釐清", content: "看到 but 前後對比（loves 動作 vs. hates ___），99% 都是考用 it 指代前面那件事！" }
      ]
    },
    {
      id: "cap113_e07",
      subject: "english",
      semesterKey: "g8_2",
      semesterLabel: "國二下英文",
      source: "113年國中教育會考 英語第7題（官方真題）",
      topic: "附和倒裝句型：so + 助動詞 + 主詞",
      difficulty: "★★☆",
      gradeLevelSkill: "國二技巧：前面是一般動詞 likes（現在簡單式），後面附和「我也是」就要派助動詞 do/does！",
      prompt: "Lora likes to eat bananas that are already a little brown on the outside, and so ______ I.",
      options: ["do", "am", "have", "will"],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜找出前面主要句子的動詞類型", content: "前句主詞是 Lora，動詞是「likes（一般動詞、現在簡單式）」，沒有 be 動詞、也沒有 will 或 have。" },
        { title: "第 2 步｜決定後面附和句的助動詞", content: "一般動詞現在式要找助動詞 do/does 幫忙；因為後面主詞是 I，所以用「so do I」！✅" },
        { title: "第 3 步｜觀念釐清", content: "口訣：「前 be 後 be、前助後助、前一般後 do/does/did」！千萬別看到 I 就反射選 am！" }
      ]
    },
    {
      id: "cap113_e11",
      subject: "english",
      semesterKey: "g8_1",
      semesterLabel: "國二上英文",
      source: "113年國中教育會考 英語第11題（官方真題）",
      topic: "時間副詞子句：用現在簡單式代替未來式",
      difficulty: "★★☆",
      gradeLevelSkill: "國二技巧：看到 until / when / before / after / if 引導的子句表未來時，絕不可用 will，要用現在簡單式！",
      prompt: "John will stay with his sister until he ______ an apartment.",
      options: ["finds", "will find", "would find", "found"],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜看到 until（直到……）警鈴大響！", content: "主句是未來式 will stay，但空格在時間連接詞「until」後面，這就是會考年年必考的「現在代未來」規則！" },
        { title: "第 2 步｜檢查主詞決定動詞變化", content: "不能選 will find！改用現在簡單式，主詞是第三人稱單數 he，所以動詞加 s ➔ finds！" },
        { title: "第 3 步｜學霸必背口訣", content: "「主將從現」：主要子句用將來式 (will)，時間／條件從屬子句（when/until/before/if）一定要用現在式！" }
      ]
    },
    {
      id: "cap113_e12",
      subject: "english",
      semesterKey: "g9_1",
      semesterLabel: "國三上英文",
      source: "113年國中教育會考 英語第12題（官方真題）",
      topic: "關係代名詞子句（主格 who）",
      difficulty: "★★☆",
      gradeLevelSkill: "國三上技巧：先找主句真正動詞 should ask，前面修飾「人 (Students)」的關代用 who，且不能重複主詞 they！",
      prompt: "Students ______ to go on the school trip should ask their parents first.",
      options: ["who want", "want", "who they want", "what they want"],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜抓出整句的主詞與真正動詞", content: "主詞是 Students，動詞是 should ask（應該要先問父母）。中間空格是形容詞子句，用來修飾「想去校外教學的」學生！" },
        { title: "第 2 步｜逐一淘汰錯誤選項", content: "• (B) want：一句不能有兩個無連接詞的動詞 ❌\n• (C) who they want：who 已經當主詞了，多出 they 重複 ❌\n• (D) what：不能修飾人 ❌\n• (A) who want：關代 who 當主詞＋複數動詞 want ✅" },
        { title: "第 3 步｜觀念釐清", content: "關代 who 就像超級變身器，同時當連接詞＋主詞，後面直接接動詞，千萬別再多寫 he/she/they！" }
      ]
    },
    {
      id: "cap113_e15",
      subject: "english",
      semesterKey: "g9_1",
      semesterLabel: "國三上英文",
      source: "113年國中教育會考 英語第15題（官方真題）",
      topic: "現在完成式（迄今尚未做過）",
      difficulty: "★★☆",
      gradeLevelSkill: "國三上技巧：表達「到現在還沒看過這部電影（所以沒辦法評論）」，用現在完成式 haven't + p.p.！",
      prompt: "I can’t tell you what I think of the movie because I ______ it. I’ll probably watch it this Saturday.",
      options: ["haven’t seen", "am not seeing", "don’t see", "won’t see"],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜讀懂時間軸", content: "「我現在沒辦法告訴你對那部電影的想法，因為我（到目前為止）還沒看過它，我這週六大概會去看。」" },
        { title: "第 2 步｜對應正確時態", content: "從過去持續到現在的經驗「還沒看過」，就是現在完成式：have + not + seen（haven't seen）！" },
        { title: "第 3 步｜觀念釐清", content: "don't see 表示習慣、won't see 表示未來不看（和後句週六會去看矛盾），只有 haven't seen 完美符合語意！" }
      ]
    },
    {
      id: "cap113_e19",
      subject: "english",
      semesterKey: "g9_1",
      semesterLabel: "國三上英文",
      source: "113年國中教育會考 英語第19題（官方真題）",
      topic: "被動語態與不可數名詞主詞一致性",
      difficulty: "★★★",
      gradeLevelSkill: "國三上技巧：① housework（家事）是「不可數名詞」當單數；② 家事是「被分擔」，要用 be + p.p.！",
      prompt: "The housework in Mr. and Mrs. Wang’s family ______ between them and their kids. Everyone’s got their own job to do.",
      options: ["is shared", "are shared", "shares", "share"],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜先抓出真正的主詞（別被 family 或 kids 騙了！）", content: "in Mr. and Mrs. Wang's family 是介系詞片語修飾語，真正主詞是最前面的「The housework（家事）」！" },
        { title: "第 2 步｜判斷主動／被動 ＋ 單數／複數", content: "• 家事不會自己分擔別人，是被全家人分擔 ➔ 被動語態 (be + shared)。\n• housework 是不可數名詞（沒有 s）➔ 視為單數，be 動詞用 is！" },
        { title: "第 3 步｜得出正解", content: "合起來就是「is shared」！這題同時考了不可數名詞＋被動語態，是會考經典中高難度題！" }
      ]
    },
    {
      id: "cap113_e20",
      subject: "english",
      semesterKey: "g8_1",
      semesterLabel: "國二上英文",
      source: "113年國中教育會考 英語第20題（官方真題）",
      topic: "所有格代名詞（mine = my + 名詞）",
      difficulty: "★★☆",
      gradeLevelSkill: "國二技巧：為了避免重複「my dentist」，直接用所有格代名詞 mine 當主詞！",
      prompt: "I want to find another dentist because ______ pulled out a good tooth last time I went to him.",
      options: ["mine", "I", "me", "myself"],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜看懂誰拔錯牙齒", content: "「我想找另一位牙醫，因為（我的牙醫）上次拔掉我一顆好牙齒！」絕對不是「我自己」拔的喔！" },
        { title: "第 2 步｜用什麼字代表「my dentist（我的牙醫）」？", content: "所有格代名詞 mine = my + 前面提過的名詞（dentist），可以直接當 because 子句的主詞！" },
        { title: "第 3 步｜觀念釐清", content: "記住公式：所有格代名詞 (mine / yours / his / hers / ours / theirs) ＝ 所有格 ＋ 名詞！" }
      ]
    },
    {
      id: "cap114_e02",
      subject: "english",
      semesterKey: "g7_1",
      semesterLabel: "國一上英文",
      source: "114年國中教育會考 英語第2題（官方真題）",
      topic: "情境推論字彙：性格形容詞",
      difficulty: "★☆☆",
      gradeLevelSkill: "國一技巧：看到轉折詞 But now（但現在比較容易跟人說話），前面一定是相反個性！",
      prompt: "When I was a teenager, I was very ______. But now, it’s easier for me to talk to people.",
      options: ["shy", "happy", "lazy", "popular"],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜抓住轉折字 But now", content: "現在「比較容易跟別人說話」，反推青少年時期一定「不敢跟人說話＝害羞」！" },
        { title: "第 2 步｜核對四個形容詞", content: "shy（害羞的）✅、happy（開心的）、lazy（懶惰的）、popular（受歡迎的）。" },
        { title: "第 3 步｜解題心法", content: "英文單字題看到 but / however，前後語意一定是「正反對比」，抓到對比就能秒選！" }
      ]
    },
    {
      id: "cap114_e04",
      subject: "english",
      semesterKey: "g8_1",
      semesterLabel: "國二上英文",
      source: "114年國中教育會考 英語第4題（官方真題）",
      topic: "動名詞必背動詞：enjoy + V-ing",
      difficulty: "★☆☆",
      gradeLevelSkill: "國二技巧：enjoy / practice / finish / keep / mind 後面動詞一定要加 -ing！",
      prompt: "Cindy enjoys ______ her dad read stories to her before bed.",
      options: ["listening to", "to listen to", "listen to", "listens to"],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜看到動詞 enjoys 立刻反應！", content: "enjoy（享受／喜歡）是國中必背「後面只能接 V-ing」的明星動詞！" },
        { title: "第 2 步｜檢驗選項", content: "只有 (A) listening to 是 V-ing 形式，直接得分！（而且後面接感官動詞受詞 her dad + 原形動詞 read 完全合理）。" },
        { title: "第 3 步｜學霸口訣", content: "口訣「享受練習完成保持介意」：enjoy, practice, finish, keep, mind ➔ 後面通通接 V-ing！" }
      ]
    },
    {
      id: "cap114_e08",
      subject: "english",
      semesterKey: "g8_2",
      semesterLabel: "國二下英文",
      source: "114年國中教育會考 英語第8題（官方真題）",
      topic: "不定代名詞：the other（限定範圍中最後剩下的）",
      difficulty: "★★☆",
      gradeLevelSkill: "國二技巧：總共 3 個女兒，前面提了 2 個（Two），剩下最後「特定的那 1 個」必加 the ➔ the other！",
      prompt: "Mr. and Mrs. Wu have three daughters. Two are in high school, and ______ is in elementary school.",
      options: ["the other", "each", "the one", "the next"],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜算一下還剩幾個人", content: "總數是 3 個（three daughters），減掉前面的 2 個（Two），剛好只剩「最後那 1 個」！" },
        { title: "第 2 步｜選對不定代名詞", content: "特定範圍內「剩下的最後一個（單數）」英文固定叫「the other」！（如果剩下複數個才加 s 變 the others）。" },
        { title: "第 3 步｜觀念釐清", content: "口訣：「有範圍、最後剩的必加 the」：剩 1 個用 the other，剩多個用 the others！" }
      ]
    },
    {
      id: "cap114_e10",
      subject: "english",
      semesterKey: "g7_2",
      semesterLabel: "國一下英文",
      source: "114年國中教育會考 英語第10題（官方真題）",
      topic: "來去動詞進行式表「即將到來」",
      difficulty: "★★☆",
      gradeLevelSkill: "國一技巧：come / go / leave / arrive 用現在進行式 (be + V-ing)，可表示「就快要到了」！",
      prompt: "Christmas ______ and I want to visit my aunt abroad. Do you have any plans yet?",
      options: ["is coming", "came", "comes", "was coming"],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜從後句判斷聖誕節還沒到", content: "「我想出國拜訪阿姨，你有任何計畫了嗎？」代表聖誕節「快要到了」！" },
        { title: "第 2 步｜選出表達「即將來臨」的時態", content: "聖誕節快到了最道地的英文就是「Christmas is coming」（用現在進行式表近期未來）！" },
        { title: "第 3 步｜觀念釐清", content: "came / was coming 都是過去式（不合現在計畫），comes 表每年規律而非「快到了」，故選 is coming！" }
      ]
    },
    {
      id: "cap114_e11",
      subject: "english",
      semesterKey: "g7_1",
      semesterLabel: "國一上英文",
      source: "114年國中教育會考 英語第11題（官方真題）",
      topic: "祈使句用原形動詞（make sure）",
      difficulty: "★☆☆",
      gradeLevelSkill: "國一技巧：連接詞 so 後面沒有主詞，代表這是一個提醒對方的「祈使句」，必須用原形動詞開頭！",
      prompt: "Jo won’t be happy if you’re late for his party tonight, so ______ sure that you arrive on time.",
      options: ["make", "makes", "to make", "is making"],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜觀察 so 後面有沒有主詞", content: "so ___ sure that you arrive on time，so 後面直接接空格，沒有 you 這個主詞 ➔ 是祈使句（叮嚀對方「務必確保準時到」）！" },
        { title: "第 2 步｜祈使句唯一規則", content: "祈使句一律用「原形動詞」開頭，所以選 make（make sure ＝ 確保）！" },
        { title: "第 3 步｜觀念釐清", content: "看到連接詞 and / so / or 後面沒主詞，馬上想到祈使句原形動詞，1 秒拿分！" }
      ]
    },
    {
      id: "cap114_e15",
      subject: "english",
      semesterKey: "g8_2",
      semesterLabel: "國二下英文",
      source: "114年國中教育會考 英語第15題（官方真題）",
      topic: "從屬連接詞：Although（雖然）表轉折",
      difficulty: "★★☆",
      gradeLevelSkill: "國二技巧：比較前後兩句語意——前句「採水果用了很久」、後句「直到幾年前才用在草莓園」➔ 語意相反用 Although！",
      prompt: "______ machines have been used to pick fruits for a long time, they were not used on strawberry farms until several years ago.",
      options: ["Although", "Because", "Before", "If"],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜翻譯前後兩句找邏輯關係", content: "前句：機器用來採摘水果已經「很久」了。\n後句：但它們直到「幾年前」才被用在草莓園。" },
        { title: "第 2 步｜選對連接詞", content: "「很久以前就用」vs.「幾年前才開始用」是明顯的轉折對比，所以填 Although（雖然）！" },
        { title: "第 3 步｜順便複習陷阱", content: "英文裡用了 Although，後面逗號後「絕對不能」再加 but 喔！" }
      ]
    },

    // ==================== 【自然理化】113年 & 114年國中教育會考官方真題 (15題) ====================
    {
      id: "cap113_s02",
      subject: "science",
      semesterKey: "g8_2",
      semesterLabel: "國二下理化",
      source: "113年國中教育會考 自然第2題（官方真題）",
      topic: "有機化合物：醇類與分子結構",
      difficulty: "★★☆",
      gradeLevelSkill: "國二下技巧：判斷有機物屬於哪一類（醇、酸、酯），關鍵看「原子種類與排列方式（結構／官能基）」！",
      prompt: "木糖醇是一種可以代替蔗糖的食品添加物。若要知道木糖醇是否和乙醇一樣都是醇類，應查詢木糖醇的何項資訊？",
      options: [
        "組成的原子種類與排列方式",
        "分子量",
        "組成的原子總數是否超過 1000 個",
        "氫和氧的原子數目比是否為 1：1"
      ],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜想想醇類（如乙醇 C₂H₅OH）的共同特徵", content: "醇類的特徵是碳氫化合物接上「−OH（羥基）」這種特定原子排列方式！不是看分子量大小。" },
        { title: "第 2 步｜為什麼不能只看分子式或總數？", content: "像乙醇和甲醚的原子種類與數目完全一樣（都是 C₂H₆O），但因為「原子排列方式」不同，一個是醇、一個不是醇！" },
        { title: "第 3 步｜觀念釐清", content: "有機化合物的性質取決於「組成的原子種類與排列方式（結構）」，這句話是會考超常考的核心觀念！" }
      ]
    },
    {
      id: "cap113_s04",
      subject: "science",
      semesterKey: "g8_1",
      semesterLabel: "國二上理化",
      source: "113年國中教育會考 自然第4題（官方真題）",
      topic: "元素週期表的判讀資訊",
      difficulty: "★☆☆",
      gradeLevelSkill: "國二上技巧：週期表標有原子序（質子數）、原子量、同族相似性，但「沒有寫自然界含量多寡」！",
      prompt: "觀察標準的元素週期表，我們「無法」從週期表中得知下列何項資訊？",
      options: [
        "氦原子與氪原子在自然界中含量何者比較多",
        "氯原子與氬原子的質子數分別為多少",
        "氖原子與氪原子是否有相似的化學性質",
        "1 莫耳的氯氣 (Cl₂) 與 1 莫耳的溴 (Br₂) 何者質量比較大"
      ],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜檢查週期表上印了哪些資料", content: "① 原子序 ＝ 質子數 ➔ 可知氯和氬質子數。\n② 同一縱行（同族，如 18 族鈍氣氖、氪）化學性質相似。\n③ 原子量 ➔ 可算出 1 莫耳 Cl₂ 與 Br₂ 的分子量（質量）。" },
        { title: "第 2 步｜找出週期表沒寫的事", content: "元素在地球／自然界中「含量誰比較多」是地質／大氣統計資料，週期表上根本沒寫！" },
        { title: "第 3 步｜觀念釐清", content: "記住週期表三大功用：看質子數（原子序）、看同族性質、看原子量！" }
      ]
    },
    {
      id: "cap113_s06",
      subject: "science",
      semesterKey: "g9_1",
      semesterLabel: "國三上理化",
      source: "113年國中教育會考 自然第6題（官方真題）",
      topic: "家庭電路安全與短路危險",
      difficulty: "★☆☆",
      gradeLevelSkill: "國三上技巧：兩條裸露銅線如果沒各自包好、直接碰在一起包起來，電流不經電器直接回流 ➔ 短路起火！",
      prompt: "小健家中電扇插頭處的兩條電線銅線裸露，他直接把兩條裸露銅線「併在一起」用絕緣膠帶纏起來。家人認為這方式不適當，最主要的原因為何？",
      options: [
        "插電後電線會發生短路，可能引發電線走火",
        "插電後電扇雖會轉動，但轉動速率下降",
        "插電後電扇雖會轉動，但耗電量將上升",
        "插電後流過電扇的電流將變大，導致電扇轉太快"
      ],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜畫出電流會走哪條路", content: "電流很懶，永遠走電阻最小的路！兩條銅線直接碰在一起，電阻幾乎是 0，電流根本不會去流電扇，直接從接觸點抄捷徑衝回去！" },
        { title: "第 2 步｜短路會發生什麼事？", content: "根據 I = V / R，電阻 R 趨近 0 ➔ 電流 I 瞬間暴衝到超大，電線急速發燙（P = I²R），極易引發電線走火！" },
        { title: "第 3 步｜生活安全提醒", content: "修補破損電線時，兩條導線一定要「分別獨立」用絕緣膠帶包好，絕對不能讓兩條銅線碰在一起！" }
      ]
    },
    {
      id: "cap113_s07",
      subject: "science",
      semesterKey: "g8_1",
      semesterLabel: "國二上理化",
      source: "113年國中教育會考 自然第7題（官方真題）",
      topic: "放熱反應與溫度對溶解度的影響",
      difficulty: "★★☆",
      gradeLevelSkill: "國二上技巧：生石灰（氧化鈣 CaO）遇水會劇烈「放熱」讓水溫升高，且大多數固體在高溫下溶解度變大！",
      prompt: "虎門銷煙時，將海水引入浸泡池浸泡鴉片，再加入石灰，石灰遇水會改變水溫，此改變也利於將鴉片溶於水中。下列說明何者最合理？",
      options: [
        "石灰溶於水為放熱反應，而高溫使鴉片更易溶於水中",
        "石灰溶於水為吸熱反應，而高溫使鴉片更易溶於水中",
        "鴉片浸泡海水後會使水溫上升，使其與石灰反應速率加快",
        "鴉片浸泡海水後會使水溫下降，使其與石灰反應速率加快"
      ],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜聯想生活中的「自熱火鍋」加熱包！", content: "自熱火鍋加熱包的主要成分就是生石灰（氧化鈣）！它一遇到水就會劇烈「放熱」，讓水滾燙冒泡！" },
        { title: "第 2 步｜水溫變高對固體溶解有什麼幫助？", content: "放熱使水溫升高（高溫），讓固體鴉片更容易溶解在熱水中，等退潮時排入大海銷毀。" },
        { title: "第 3 步｜觀念釐清", content: "選項 B 寫吸熱卻又說高溫，自己就矛盾了！記住「生石灰＋水 ＝ 放熱反應（水溫上升）」！" }
      ]
    },
    {
      id: "cap113_s11",
      subject: "science",
      semesterKey: "g8_2",
      semesterLabel: "國二下理化",
      source: "113年國中教育會考 自然第11題（官方真題）",
      topic: "可逆反應與化學動態平衡",
      difficulty: "★★☆",
      gradeLevelSkill: "國二下技巧：顏色不再改變＝達成「動態平衡」➔ 正反應速率 ＝ 逆反應速率 ≠ 0（反應沒停止！）。",
      prompt: "將紅棕色二氧化氮 (NO₂) 密閉玻璃瓶放入冰水中，會結合產生無色的四氧化二氮 (N₂O₄)：2NO₂ ⇌ N₂O₄。溫度恆定一段時間後，瓶內顏色不再改變。此時反應速率的說明何者正確？",
      options: [
        "正反應速率等於逆反應速率，且速率不為 0",
        "正反應速率等於逆反應速率，且速率為 0",
        "正反應速率不等於逆反應速率，且兩速率均不為 0",
        "正反應速率不等於逆反應速率，且其中一速率為 0"
      ],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜想像捷運站「每分鐘進來 5 人、同時出去 5 人」", content: "站內人數看起來都不變，但人潮有停止流動嗎？沒有！這就是「動態平衡」！" },
        { title: "第 2 步｜對照化學平衡兩大條件", content: "① 正反應速率 ＝ 逆反應速率（所以分子數與顏色不再改變）。\n② 兩邊都還在持續進行，速率「不為 0」！" },
        { title: "第 3 步｜觀念釐清", content: "會考最愛騙你選「速率為 0」，千萬記住化學平衡是「動」態平衡，絕對不是停止不動！" }
      ]
    },
    {
      id: "cap113_s16",
      subject: "science",
      semesterKey: "g8_2",
      semesterLabel: "國二下理化",
      source: "113年國中教育會考 自然第16題（官方真題）",
      topic: "壓力定義與單位判讀（P = F / A）",
      difficulty: "★☆☆",
      gradeLevelSkill: "國二下技巧：壓力＝正向力 ÷ 受力面積（P = F / A），看到「力 ÷ 面積」的單位秒選壓力！",
      prompt: "汽車測量輪胎某項物理量的單位為 psi，已知 1 psi ＝ 1 磅力 / 平方英寸（磅力為力的單位，英寸為長度單位）。此裝置最可能用來量測輪胎的哪項物理量？",
      options: ["胎內的氣體壓力", "每秒轉動次數", "施於地面的推力", "與地面間的摩擦力"],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜拆解題目給的單位公式", content: "磅力是「力 (F)」，平方英寸是「面積 (A)」，所以 磅力 / 平方英寸 就是「F / A」！" },
        { title: "第 2 步｜回想理化哪個公式是 F / A", content: "壓力 P = F / A（單位面積所受的正向力）！所以 psi 就是胎壓（氣體壓力）的單位！" },
        { title: "第 3 步｜會考閱讀素養秘訣", content: "就算沒背過 psi 這個英文單位，只要看題目給的「力 ÷ 面積」就能用課本 P = F/A 輕鬆破解！" }
      ]
    },
    {
      id: "cap113_s17",
      subject: "science",
      semesterKey: "g8_2",
      semesterLabel: "國二下理化",
      source: "113年國中教育會考 自然第17題（官方真題）",
      topic: "酸鹼 pH 值與酸性強弱判斷",
      difficulty: "★☆☆",
      gradeLevelSkill: "國二下技巧：pH 值「越小」代表越酸（H⁺ 濃度越高），酸蝕牙齒越嚴重！",
      prompt: "已知酸性越強，牙齒浸泡後酸蝕重量減少越多。小涵將豬牙齒分別浸泡在 pH 值介於 2～4 的甲、乙、丙三杯飲料中數日，發現牙齒重量減少百分比為 丙＜甲＜乙。則哪杯飲料最酸、pH 值如何？",
      options: [
        "乙杯最酸，其 pH 值最小",
        "乙杯最酸，其 pH 值最大",
        "丙杯最酸，其 pH 值最大",
        "丙杯最酸，其 pH 值最小"
      ],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜先找出哪一杯讓牙齒減少最多", content: "重量減少：丙 ＜ 甲 ＜ 乙 ➔ 乙杯讓牙齒被酸蝕得最嚴重，所以「乙杯最酸」！" },
        { title: "第 2 步｜越酸的溶液，pH 值是大還是小？", content: "中性是 pH = 7，往 0 的方向越酸！所以最酸的乙杯，pH 值「最小」（最接近 2）！" },
        { title: "第 3 步｜避開反直覺陷阱", content: "很多同學會誤以為「越酸＝數字越大」，記得口訣「酸小鹼大（<7酸、>7鹼）」！" }
      ]
    },
    {
      id: "cap113_s18",
      subject: "science",
      semesterKey: "g8_1",
      semesterLabel: "國二上理化",
      source: "113年國中教育會考 自然第18題（官方真題）",
      topic: "力學波與非力學波（電磁波／光波）",
      difficulty: "★☆☆",
      gradeLevelSkill: "國二上技巧：需要介質才能傳播的叫「力學波（水波、聲波）」；不需要介質的叫「非力學波（光波、電磁波）」！",
      prompt: "報導指出：「重力波的傳播不需要介質，其傳播速率與電磁波相同，都以光速傳播。」根據上述資訊，下列有關重力波的敘述何者最合理？",
      options: [
        "與光波一樣都不屬於力學波",
        "與水波一樣都屬於力學波",
        "與電磁波一樣都屬於力學波",
        "與超聲波一樣都不屬於力學波"
      ],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜抓出題幹關鍵句：「不需要介質」", content: "只要「不需要介質」就能在真空中傳播的波，都叫做「非力學波」（不屬於力學波）！" },
        { title: "第 2 步｜分類選項裡的其他波", content: "• 水波、超聲波（聲音）：需要介質 ➔ 力學波。\n• 光波、電磁波、重力波：不需要介質 ➔ 非力學波！" },
        { title: "第 3 步｜觀念釐清", content: "超聲波雖然名字很酷，但本質仍是「聲波」，需要介質才能傳播，屬於力學波（所以 D 錯）！" }
      ]
    },
    {
      id: "cap113_s23",
      subject: "science",
      semesterKey: "g8_2",
      semesterLabel: "國二下理化",
      source: "113年國中教育會考 自然第23題（官方真題）",
      topic: "氧化還原反應（得氧＝氧化、失氧＝還原）",
      difficulty: "★★☆",
      gradeLevelSkill: "國二下技巧：得到氧＝被氧化；失去氧＝被還原。氧化與還原一定同時發生！",
      prompt: "報導說明：「金屬多以氧化物的形式封藏於岩石礦物中，可利用氫將氧從礦物中移除，留下可用的純金屬和水。」關於此反應，下列說明何者最合理？",
      options: [
        "因為氫被氧化，所以是氧化還原反應",
        "因為礦物被氧化，所以是氧化還原反應",
        "因為金屬氧化物溶於水呈酸性，所以是酸鹼中和反應",
        "因為金屬氧化物溶於水呈鹼性，所以是酸鹼中和反應"
      ],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜追蹤「氧 (O)」跑去哪裡了！", content: "原來氧在「金屬氧化物（礦物）」身上，反應後氧被「氫 (H₂)」搶走變成水 (H₂O)，礦物變成純金屬！" },
        { title: "第 2 步｜套用口訣：得氧＝被氧化、失氧＝被還原", content: "• 氫得到氧變成水 ➔ 氫「被氧化」✅\n• 礦物失去氧變成純金屬 ➔ 礦物「被還原」（所以 B 說礦物被氧化是錯的）。" },
        { title: "第 3 步｜觀念釐清", content: "只要反應中有物質「搶氧、丟氧」，就一定是氧化還原反應，不是酸鹼中和！" }
      ]
    },
    {
      id: "cap113_s26",
      subject: "science",
      semesterKey: "g9_1",
      semesterLabel: "國三上理化",
      source: "113年國中教育會考 自然第26題（官方真題）",
      topic: "靜電感應與接地（只有電子能移動！）",
      difficulty: "★★☆",
      gradeLevelSkill: "國三上技巧：鐵則！固體導體中「只有帶負電的電子會移動」，質子（正電）死都不會動！",
      prompt: "將一顆裝在絕緣支架上的帶正電金屬球，以手輕觸金屬球使其接地後，金屬球的帶電情形及其原因最可能為下列何者？",
      options: [
        "不帶電，因地球的電子經由手流向金屬球",
        "不帶電，因金屬球的正電荷經由手流至地球",
        "帶正電，因接地後金屬球的電性不受影響",
        "帶負電，因地球的電子流向金屬球使負電多於正電"
      ],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜接地後帶電體會變怎樣？", content: "地球是超大型電中和倉庫，帶電金屬球單獨接地後，電荷會被中和變成「不帶電（電中性）」！" },
        { title: "第 2 步｜到底是電子跑進來，還是正電跑出去？", content: "金屬球帶正電＝「缺少電子」。接地時，正電荷（質子在原子核裡）絕對不能動，所以是「地球的電子經由手流向金屬球」補齊缺口！" },
        { title: "第 3 步｜會考最高頻陷阱", content: "只要看到選項寫「正電荷流向……（在金屬中）」，直接秒刪！固體金屬中永遠只有電子會移動！" }
      ]
    },
    {
      id: "cap114_s01",
      subject: "science",
      semesterKey: "g8_1",
      semesterLabel: "國二上理化",
      source: "114年國中教育會考 自然第1題（官方真題）",
      topic: "聲音的頻率與超聲波",
      difficulty: "★☆☆",
      gradeLevelSkill: "國二上技巧：人耳只能聽到 20 Hz ～ 20,000 Hz 的聲音；超過 20,000 Hz 就是超聲波，頻率過高聽不見！",
      prompt: "孕婦產檢時常使用超聲波（超音波）來檢查腹中胎兒的生長情形，當醫生使用超聲波進行檢查時，孕婦對超聲波的聽覺感受何者最合理？",
      options: [
        "因頻率過高，故孕婦聽不見超聲波",
        "孕婦會聽見低沉的轟隆聲",
        "孕婦會聽見尖銳刺耳的聲音",
        "因波速過快，故孕婦聽不見超聲波"
      ],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜複習人耳聽覺範圍", content: "人類耳朵能聽見的聲音頻率是 20 Hz ～ 20,000 Hz。超過 20,000 Hz 的聲音稱為超聲波！" },
        { title: "第 2 步｜分辨「頻率」與「波速」", content: "在同一介質（空氣）中，超聲波的波速跟普通聲音一樣快！聽不見是因為「頻率過高」，不是波速太快！" },
        { title: "第 3 步｜觀念釐清", content: "蝙蝠、海豚能聽見超聲波，但人類聽不見，所以做超音波產檢時耳朵是聽不到聲音的！" }
      ]
    },
    {
      id: "cap114_s09",
      subject: "science",
      semesterKey: "g9_1",
      semesterLabel: "國三上理化",
      source: "114年國中教育會考 自然第9題（官方真題）",
      topic: "二力平衡與作用力／反作用力",
      difficulty: "★★☆",
      gradeLevelSkill: "國三上技巧：① 靜止平衡 ➔ 左力 ＝ 右力；② 牛頓第三定律 ➔ 作用力永遠等於反作用力！",
      prompt: "將一支未削尖的鉛筆平放於無摩擦桌面，兩端以手指施水平力 F左、F右 使鉛筆保持靜止平衡，鉛筆施於右端手指的反作用力為 F'右。已知 F左 = 1 N，則下列關係何者正確？",
      options: [
        "F'右 ＝ F右 ＝ 1 N",
        "F'右 ＜ F右 ＜ 1 N",
        "F'右 ＜ F右 ＝ 1 N",
        "F'右 ＝ F右 ＜ 1 N"
      ],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜先用「靜止平衡」求 F右", content: "鉛筆在光滑桌面上靜止不動，代表水平合力 ＝ 0 ➔ 兩端手指推力相等：F右 ＝ F左 ＝ 1 N！" },
        { title: "第 2 步｜再用「牛頓第三運動定律」求 F'右", content: "F右（右手指推鉛筆）與 F'右（鉛筆反推右手指）是一對作用力與反作用力，不論哪端是軟橡皮還是硬木頭，兩者大小永遠相等：F'右 ＝ F右 ＝ 1 N！" },
        { title: "第 3 步｜觀念釐清", content: "別被「軟質橡皮、硬質木頭」干擾！軟硬只會影響凹陷程度（面積），作用力與反作用力永遠大小相等！" }
      ]
    },
    {
      id: "cap114_s10",
      subject: "science",
      semesterKey: "g9_1",
      semesterLabel: "國三上理化",
      source: "114年國中教育會考 自然第10題（官方真題）",
      topic: "庫侖靜電力與距離的關係",
      difficulty: "★☆☆",
      gradeLevelSkill: "國三上技巧：庫侖靜電力 F ∝ q₁q₂ / r²，兩個帶電體「越近力越大、越遠力越小」！",
      prompt: "甲(−)、乙(+)、丙(+) 三個金屬球排成一直線，原本乙距甲 2 m、距丙 1 m。今將乙向左移動 1 m，變成距甲 1 m、距丙 2 m。移動前後，甲乙間靜電力 F甲乙 與 乙丙間靜電力 F乙丙 的大小變化為何？",
      options: [
        "F甲乙 變大，F乙丙 變小",
        "F甲乙 變大，F乙丙 變大",
        "F甲乙 變小，F乙丙 變大",
        "F甲乙 變小，F乙丙 變小"
      ],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜檢查乙球跟甲、丙的距離變化", content: "• 乙跟甲的距離：從 2 m 縮短成 1 m（變近了！）\n• 乙跟丙的距離：從 1 m 拉長成 2 m（變遠了！）" },
        { title: "第 2 步｜套用靜電力與距離平方反比", content: "距離越近靜電力越大 ➔ F甲乙 變大（變成原本 4 倍）！\n距離越遠靜電力越小 ➔ F乙丙 變小（變成原本 1/4 倍）！" },
        { title: "第 3 步｜觀念釐清", content: "不論是相吸（異性電）還是相斥（同性電），靜電力的「大小」都是越近越大、越遠越小！" }
      ]
    },
    {
      id: "cap114_s11",
      subject: "science",
      semesterKey: "g8_1",
      semesterLabel: "國二上理化",
      source: "114年國中教育會考 自然第11題（官方真題）",
      topic: "水溶液濃度：百萬分點濃度 ppm",
      difficulty: "★☆☆",
      gradeLevelSkill: "國二上技巧：超實用公式「1 ppm ＝ 每 1000 g（1 kg）溶液中含有 1 mg 溶質」！",
      prompt: "某電玩公司在遊戲卡塗上超苦物質「苯甲地那銨」防止兒童誤吞，其濃度只要達到 ______，也就是每 1000 g 的溶液中含有 30 mg 的苯甲地那銨，便會苦到難以忍受。空格應填入何者？",
      options: ["30 ppm", "30%", "30 mg", "30 g/cm³"],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜算算 30 mg 佔 1000 g 的幾分之幾", content: "1 g = 1000 mg，所以 1000 g = 1,000,000 mg（剛好是一百萬毫克！）。" },
        { title: "第 2 步｜對照 ppm（百萬分之一）定義", content: "在一百萬毫克（1000 g）的溶液裡含有 30 毫克（30 mg）溶質，剛好就是「30 / 1,000,000 ＝ 30 ppm」！" },
        { title: "第 3 步｜學霸速記公式", content: "背起來超好用：ppm ＝ 溶質毫克數 (mg) ÷ 溶液公斤數 (kg) ＝ 30 ÷ 1 = 30 ppm！" }
      ]
    },
    {
      id: "cap114_s14",
      subject: "science",
      semesterKey: "g8_1",
      semesterLabel: "國二上理化",
      source: "114年國中教育會考 自然第14題（官方真題）",
      topic: "色光三原色與物體顏色判別",
      difficulty: "★★★",
      gradeLevelSkill: "國二上技巧：白球反射所有色光（紅光下顯紅）；紅球只反射紅光（紅光下顯紅）；綠／藍／黑球不反射紅光（紅光下顯黑）！",
      prompt: "有三顆小球，在「紅光」照射下，觀察到小球分別呈現「紅色、紅色、黑色」。關於這三顆小球在「白光」照射下所呈現顏色的推論，下列何者最合理？",
      options: [
        "最多有兩顆白球",
        "至少有一顆紅球",
        "至少有一顆黑球",
        "最多有兩顆綠球"
      ],
      answerIndex: 0,
      tutorStages: [
        { title: "第 1 步｜反推「紅光下顯紅色」的兩顆球原本可能是什麼色", content: "能反射紅光的球有：白球、紅球（還有黃球／洋紅球）。\n所以那兩顆顯紅的球，可能「2 顆都是白球」，不一定有紅球（排除 B）。" },
        { title: "第 2 步｜反推「紅光下顯黑色」的那一顆球", content: "只要不反射紅光就會顯黑，它可能是黑球、綠球或藍球，所以不一定有黑球（排除 C），且最多只有 1 顆綠球（排除 D）。" },
        { title: "第 3 步｜確認唯一必然正確的選項", content: "因為第 3 顆顯黑絕不是白球，前 2 顆最多都為白球 ➔ 「最多有兩顆白球」100% 正確！✅" }
      ]
    }
  );
})();
