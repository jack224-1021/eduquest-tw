/**
 * 台灣 108 課綱：國小銜接～國三會考「英文」完整 14 核心課本單元
 * 融合 Duolingo（微學習＋發音）與 Cool English（對齊台灣課本＆會考）優點
 */
window.ENGLISH_CURRICULUM = [
  // ==================== 🌱 國小英文銜接 (2 單元) ====================
  {
    id: "eng_elem_be",
    subject: "english",
    grade: "elem",
    semester: "國小銜接",
    title: "Be 動詞與人稱代名詞",
    tagline: "英文句子的心臟！分清楚 I am / You are / He is，所有句型都能順利開口！",
    labId: "eng_flashcard",
    keyPoints: [
      { title: "Be 動詞三兄弟搭配規則", desc: "主詞決定 Be 動詞：I 配 am；You 與所有複數配 are；單數第三人稱 (he/she/it) 配 is。", formula: "I am ｜ You/We/They are ｜ He/She/It is" },
      { title: "否定句與疑問句超簡單", desc: "有 Be 動詞的句子，否定直接加 not，問句把 Be 動詞搬到最前面！", formula: "He is a student. ➔ Is he a student? / He isn't a student." },
      { title: "主格、受格與所有格", desc: "放動詞前面用主格 (I/he/she)；放動詞或介系詞後面用受格 (me/him/her)；修飾名詞用所有格 (my/his/her)。", formula: "I love him. / This is my book." }
    ],
    traps: [
      "把 Be 動詞跟一般動詞同時放進肯定句（錯！I am like apples ➔ 正確是 I like apples）。",
      "忘記所有格後面一定要接名詞（This is my. 錯！應為 This is my bag. 或 This is mine.）。"
    ],
    mnemonic: "我用am你用are，單數he she it全用is；否定加not問搬前，別跟一般動詞搶飯碗！",
    example: {
      question: "填入正確代名詞與 Be 動詞：___ (She / Her) ___ (is / are) my sister, and I like ___ (she / her).",
      steps: [
        "步驟 1（句首主詞用主格）：She。",
        "步驟 2（單數主詞配 is）：is。",
        "步驟 3（動詞 like 後面用受格）：her。完整句子：She is my sister, and I like her."
      ]
    }
  },
  {
    id: "eng_elem_noun",
    subject: "english",
    grade: "elem",
    semester: "國小銜接",
    title: "名詞複數與 a / an / the 冠詞",
    tagline: "超過一個就要加 s！母音開頭的字記得用 an，別再把 water 加 s 囉！",
    labId: "eng_flashcard",
    keyPoints: [
      { title: "可數名詞複數變化", desc: "一般加 -s；字尾 s/x/sh/ch 加 -es；子音+y 去 y 加 -ies；不規則要背（man→men, child→children, tooth→teeth）。", formula: "box ➔ boxes ｜ baby ➔ babies ｜ child ➔ children" },
      { title: "a vs an 看「發音」不看拼字", desc: "母音發音 (a, e, i, o, u) 開頭用 an（如 an apple, an hour）；子音發音開頭用 a（如 a book, a university）。", formula: "an hour (h不發音) ｜ a useful book (發/j/音)" },
      { title: "不可數名詞永遠當單數", desc: "液體、粉末、抽象概念（water, milk, money, homework）不能加 a/an，也不能加 s！", formula: "two cups of water（借用量詞數）" }
    ],
    traps: [
      "看到 hour 開頭是 h 就寫 a hour（錯！h 不發音，發母音 /aʊ/，所以是 an hour！）。",
      "把 homework、money、news 加 s（全部都是不可數名詞，動詞永遠用單數 is！）。"
    ],
    mnemonic: "an看母音不看字，不規則複數挑著記；液體金錢功課不可數，動詞永遠單數is！",
    example: {
      question: "選出正確句子：(A) I have many homeworks. (B) There is a lot of water in the bottle.",
      steps: [
        "步驟 1：homework 不可數，不能用 many 也不能加 s，故 (A) 錯。",
        "步驟 2：water 不可數，搭配單數 is 與 a lot of 完全正確，故選 (B)。"
      ]
    }
  },

  // ==================== 🟢 國一英文 (4 單元) ====================
  {
    id: "eng_g7_pres_simple",
    subject: "english",
    grade: "g7",
    semester: "國一上",
    title: "現在簡單式與助動詞 do / does",
    tagline: "講習慣、事實與真理！第三人稱單數動詞一定要加 s，助動詞一出場動詞立刻打回原形！",
    labId: "eng_builder",
    keyPoints: [
      { title: "第三人稱單數（三單）加 s/es", desc: "主詞是 He / She / It 或單人名時，肯定句的一般動詞字尾要加 -s 或 -es（have 變 has）。", formula: "He plays basketball every day." },
      { title: "助動詞 do / does 是照妖鏡", desc: "一般動詞改疑問或否定時，請出 do / does 幫忙；只要 do / does 一出現，後面動詞立刻變回原形！", formula: "Does he play? / He doesn't play.（plays 的 s 被 does 吸走了！）" },
      { title: "常用時間副詞線索", desc: "看到 every day, always, usually, often, on Sundays 就知道要用現在簡單式！", formula: "every day / usually ➔ 現在簡單式" }
    ],
    traps: [
      "寫成 Does he likes music?（大錯！does 已經吸走 s，後面必須用原形 like！）。",
      "忘記三單變化：My brother watch TV every night.（錯！應為 watches）。"
    ],
    mnemonic: "三單肯定動詞加s，助動do/does是照妖鏡；照妖鏡一出場，後面動詞變原形！",
    example: {
      question: "填入正確動詞：Does your sister ___ (like) math? Yes, she ___ (like) it very much.",
      steps: [
        "步驟 1：前面有照妖鏡 Does，所以第一格用原形 like。",
        "步驟 2：後面是肯定句且主詞是三單 she，沒有助動詞，故第二格要加 s 變 likes！"
      ]
    }
  },
  {
    id: "eng_g7_pres_prog",
    subject: "english",
    grade: "g7",
    semester: "國一上",
    title: "現在進行式與祈使句",
    tagline: "「正在做某事」一定要 Be + V-ing 雙人組！祈使句則是把 You 省掉、原形動詞開頭！",
    labId: "eng_builder",
    keyPoints: [
      { title: "現在進行式雙人組", desc: "表示「此時此刻正在進行」，關鍵字：now, right now, Look!, Listen!。絕不能漏掉 Be 動詞！", formula: "主詞 + am/is/are + V-ing" },
      { title: "V-ing 拼字規則", desc: "字尾不發音 e 去 e 加 ing (write→writing)；短母音+單子音重複字尾加 ing (run→running, swim→swimming)。", formula: "run ➔ running ｜ make ➔ making" },
      { title: "祈使句與 Let's 邀請", desc: "命令或請求用原形動詞開頭（否定加 Don't）；加 please 更客氣；Let's 後面也接原形動詞！", formula: "Don't be late! / Let's study together." }
    ],
    traps: [
      "寫成 He running now.（漏掉 Be 動詞！正確是 He is running now.）。",
      "否定祈使句寫成 No run! 或 Don't to run!（正確是 Don't run!）。"
    ],
    mnemonic: "Look/Listen/now 正在做，Be加V-ing缺一不可；祈使原形打頭陣，否定Don't放最前！",
    example: {
      question: "Look! The boys ___ (swim) in the pool right now.",
      steps: [
        "步驟 1：看到 Look! 和 right now，確定是「現在進行式」。",
        "步驟 2：主詞 The boys 是複數配 are，swim 重複字尾 m 加 ing ➔ are swimming。"
      ]
    }
  },
  {
    id: "eng_g7_prep",
    subject: "english",
    grade: "g7",
    semester: "國一下",
    title: "時間與地方介系詞 (in / on / at)",
    tagline: "記住「金字塔法則」：大範圍用 in、特定一天或表面用 on、精準時刻或小點用 at！",
    labId: "eng_flashcard",
    keyPoints: [
      { title: "時間介系詞金字塔", desc: "in（年、月、季節、早上/下午）；on（星期、日期、特定某天）；at（幾點幾分、at night, at noon）。", formula: "in 2026 / in May ｜ on Monday / on May 5 ｜ at 7:30" },
      { title: "地方介系詞金字塔", desc: "in（國家、城市、封閉空間內）；on（街道、樓層、物體表面）；at（精準門牌號碼、特定小地點）。", formula: "in Taiwan ｜ on the desk / on the 2nd floor ｜ at the bus stop" },
      { title: "不加介系詞的例外", desc: "this, that, every, last, next 前面「絕對不加」in / on / at！", formula: "every Monday（不能寫 on every Monday！）" }
    ],
    traps: [
      "看到 morning 就填 in，沒注意到前面有星期（on Monday morning 要用 on，因為指定了特定某天！）。",
      "寫成 I play basketball on every Sunday.（錯！every 前不加介系詞）。"
    ],
    mnemonic: "年月季用in，星期日期用on，幾點幾分用at；遇到this/every/last/next統統不加介系詞！",
    example: {
      question: "We have a math test ___ Friday morning ___ 8:30.",
      steps: [
        "步驟 1：Friday morning 是特定某天的早上，用 on。",
        "步驟 2：8:30 是精準時刻，用 at。答案：on / at。"
      ]
    }
  },
  {
    id: "eng_g7_quant",
    subject: "english",
    grade: "g7",
    semester: "國一下",
    title: "How many / How much 與頻率副詞",
    tagline: "問數量先看能不能數！頻率副詞記得「Be 動詞後、一般動詞前」黃金站位！",
    labId: "eng_builder",
    keyPoints: [
      { title: "How many vs How much", desc: "How many + 複數可數名詞；How much + 不可數名詞（也可直接問「多少錢」）。", formula: "How many apples? ｜ How much milk? / How much is it?" },
      { title: "頻率副詞站位口訣", desc: "always (100%) > usually > often > sometimes > seldom > never (0%)，站位永遠是「Be後、動前」！", formula: "He is always happy. ｜ He always studies hard." },
      { title: "some 與 any 的默契", desc: "肯定句多用 some；否定句與一般疑問句多用 any（但禮貌邀請 Would you like some...? 用 some）。", formula: "Do you have any pens? / I have some." }
    ],
    traps: [
      "把頻率副詞放錯位置：He always is late.（錯！Be 動詞後面 ➔ He is always late.）。",
      "簡答句把頻率副詞放 Be 動詞後面（錯！簡答句例外要放前面：Yes, he always is.）。"
    ],
    mnemonic: "可數many不可數much；頻率副詞Be後動前，簡答記得放前面！",
    example: {
      question: "改錯：She never is late for school, and she drinks many water.",
      steps: [
        "步驟 1：頻率副詞 never 要放 Be 動詞後 ➔ She is never late。",
        "步驟 2：water 不可數，不可用 many，改用 much 或 a lot of water。"
      ]
    }
  },

  // ==================== 🟡 國二英文 (4 單元) ====================
  {
    id: "eng_g8_past",
    subject: "english",
    grade: "g8",
    semester: "國二上",
    title: "過去簡單式與過去進行式",
    tagline: "講昨天、上週發生的事！規則加 -ed，不規則動詞三態熟記，did 一出現一樣變原形！",
    labId: "eng_builder",
    keyPoints: [
      { title: "過去簡單式與助動詞 did", desc: "時間線索：yesterday, last week, two days ago。助動詞 did 不分人稱全部通用，後面一樣接原形動詞！", formula: "Did you go to school yesterday? / I went there." },
      { title: "過去進行式 (was/were + V-ing)", desc: "強調「過去某個特定時間點正在做」，常跟 when / while 搭配描述「當時正在做某事，突然發生另一件事」。", formula: "I was sleeping when the phone rang." },
      { title: "高頻不規則動詞必背", desc: "go-went, eat-ate, see-saw, buy-bought, write-wrote, take-took, bring-brought。", formula: "was/were（Be動詞過去式）" }
    ],
    traps: [
      "寫成 Did you went home?（錯！did 是照妖鏡，後面必須用原形 go！）。",
      "過去式否定用 didn't 配 Be 動詞（錯！Be 動詞自己加 not 變 wasn't / weren't）。"
    ],
    mnemonic: "昨天上週過去式，照妖鏡did接原形；當時正在用was/were加ing，突然發生用過去簡！",
    example: {
      question: "When Mom came home, I ___ (do) my homework.",
      steps: [
        "步驟 1：媽媽回家（came）是過去某一時間點，當時我「正在寫作業」。",
        "步驟 2：主詞 I 配 was + V-ing ➔ was doing。"
      ]
    }
  },
  {
    id: "eng_g8_future",
    subject: "english",
    grade: "g8",
    semester: "國二上",
    title: "未來式 (will / be going to) 與情態助動詞",
    tagline: "講明天、下週的計畫！will 與 be going to 後面全接原形，遇到 There will be 千萬別寫 have！",
    labId: "eng_builder",
    keyPoints: [
      { title: "未來式兩大句型", desc: "will + V原（臨時決定、預測）；be going to + V原（早就計畫好、有明顯跡象）。", formula: "It will rain tomorrow. / I am going to visit Taipei." },
      { title: "「將會有」的黃金句型", desc: "表示某處將有某活動，只能用 There will be 或 There is/are going to be，絕對不能寫 There will have！", formula: "There will be a concert tonight." },
      { title: "情態助動詞 (can/must/should)", desc: "所有情態助動詞後面一律接原形動詞，且不可兩個助動詞連用（will can 錯 ➔ will be able to）。", formula: "must ➔ have to（過去/未來式替代）" }
    ],
    traps: [
      "寫成 There will have a party tomorrow.（超級常錯！正確是 There will be a party tomorrow.）。",
      "寫成 I will can swim.（錯！兩個助動詞不能碰頭，改 I will be able to swim.）。"
    ],
    mnemonic: "will / going to 接原形，將會有是There will be；千萬別寫will have，兩個助動不見面！",
    example: {
      question: "There ___ a big basketball game in our school next Friday.",
      steps: [
        "步驟 1：next Friday 代表未來式，「將會有」不可用 have。",
        "步驟 2：填入 will be（或 is going to be）。"
      ]
    }
  },
  {
    id: "eng_g8_inf_gerund",
    subject: "english",
    grade: "g8",
    semester: "國二上",
    title: "不定詞 (to V) 與動名詞 (V-ing)",
    tagline: "一個句子不能有兩個主角動詞！第二個動詞要戴帽子：to V 或 V-ing，看前面動詞決定！",
    labId: "eng_flashcard",
    keyPoints: [
      { title: "後面只接 to V 的常見動詞", desc: "通常帶「還沒做、想要去做」的未來感：want, need, plan, decide, hope, would like。", formula: "I want to learn English well." },
      { title: "後面只接 V-ing 的常見動詞", desc: "享受、練習、結束、介意與所有介系詞後面！enjoy, practice, finish, mind, keep, give up。", formula: "She enjoys reading comics. / Thank you for helping me." },
      { title: "虛主詞 It 句型（會考常客）", desc: "用 It 代替太長的不定詞主詞：It is + 形容詞 + (for 人) + to V。", formula: "It is fun to play math games." }
    ],
    traps: [
      "在介系詞（for, about, in, of）後面寫原形動詞或 to V（錯！介系詞後遇動詞一律加 -ing！）。",
      "remember / stop 接 to V（去做某事）與 V-ing（做過／停止正在做的事）意思完全不同！"
    ],
    mnemonic: "想計畫決定接to V，享受練習結束接V-ing；介系詞後必V-ing，It is 形容詞 to V！",
    example: {
      question: "He finished ___ (write) the report and decided ___ (take) a rest.",
      steps: [
        "步驟 1：finish 後面接 V-ing ➔ writing。",
        "步驟 2：decide 後面接 to V ➔ to take。"
      ]
    }
  },
  {
    id: "eng_g8_comp",
    subject: "english",
    grade: "g8",
    semester: "國二下",
    title: "形容詞與副詞的比較級＆最高級",
    tagline: "兩者比用比較級 (-er / more ... than)，三者以上用最高級 (the -est / the most)！",
    labId: "eng_flashcard",
    keyPoints: [
      { title: "比較級（2 者相比）", desc: "短字加 -er，長字（多音節）前加 more，後面配 than。修飾比較級程度可用 much / a lot / even（不能用 very！）。", formula: "taller than ｜ more interesting than ｜ much better" },
      { title: "最高級（3 者以上）", desc: "短字加 the -est，長字加 the most，後面常配 in（範圍）或 of（同類群體）。", formula: "the tallest boy in our class / of the three" },
      { title: "必背不規則變化", desc: "good/well → better → best；bad → worse → worst；many/much → more → most；little → less → least。", formula: "as + 原級 + as（和…一樣）" }
    ],
    traps: [
      "寫成 very taller 或 more taller（大錯！比較級只能用 much 修飾，且不能同時加 more 和 -er！）。",
      "最高級忘記加定冠詞 the，或是把兩者比較誤用最高級。"
    ],
    mnemonic: "兩者比較用er/more，三者最高the est/most；加強比較用much不用very，as...as中間放原級！",
    example: {
      question: "Math is ___ (much / very) ___ (easy) for me than before.",
      steps: [
        "步驟 1：看到 than 代表比較級，修飾比較級要用 much（不能用 very）。",
        "步驟 2：easy 去 y 加 ier ➔ much easier。"
      ]
    }
  },

  // ==================== 🔴 國三英文（會考核心）(4 單元) ====================
  {
    id: "eng_g9_perfect",
    subject: "english",
    grade: "g9",
    semester: "國三上",
    title: "現在完成式 (have / has + p.p.)",
    tagline: "國三會考頭號大魔王！連結「過去到現在」的時間橋樑，看到 since / for / already 立刻聯想！",
    labId: "eng_builder",
    keyPoints: [
      { title: "三大使用時機", desc: "① 已經完成 (already / yet / just) ② 人生經驗 (ever / never / twice) ③ 從過去持續到現在 (since + 時間點 / for + 一段時間)。", formula: "主詞 + have / has + 過去分詞 (p.p.)" },
      { title: "since vs for 秒分辨", desc: "since 後面接「起點」（since 2020, since last year, since I was 10）；for 後面接「長度」（for 3 years）。", formula: "I have lived here for 5 years / since 2021." },
      { title: "have been to vs have gone to", desc: "have been to（曾經去過、人回來了）；have gone to（去了還沒回來，主詞不能是 I / You）。", formula: "He has gone to Japan.（人還在東京）" }
    ],
    traps: [
      "現在完成式跟明確過去時間（yesterday, in 2020, ago）連用（錯！明確過去時間只能用過去簡單式！）。",
      "把 since + 過去簡單式子句的動詞誤寫成完成式（since 後接過去式：since he moved here）。"
    ],
    mnemonic: "過去連現在用have/has加p.p.；for接時間長，since接起點；去過回來been，還沒回來gone！",
    example: {
      question: "Mr. Lin ___ (teach) in this junior high school since 2018.",
      steps: [
        "步驟 1：看到 since 2018（從 2018 持續到現在），確定用現在完成式。",
        "步驟 2：主詞 Mr. Lin 是單數配 has，teach 過去分詞為 taught ➔ has taught。"
      ]
    }
  },
  {
    id: "eng_g9_passive",
    subject: "english",
    grade: "g9",
    semester: "國三上",
    title: "被動語態 (be + p.p.)",
    tagline: "主角不是「做動作的人」，而是「被做的東西」！抓住 be + p.p. 就萬變不離其宗！",
    labId: "eng_builder",
    keyPoints: [
      { title: "被動語態核心公式", desc: "不管哪個時態，被動語態永遠離不開「be 動詞 ＋ 過去分詞 (p.p.)」，由 be 動詞負責表現時態！", formula: "現在：is/are + p.p. ｜ 過去：was/were + p.p. ｜ 未來：will be + p.p." },
      { title: "含有助動詞與完成式的被動", desc: "can/must/should + be + p.p.；完成式被動：have/has + been + p.p.。", formula: "The work must be finished today." },
      { title: "沒有被動語態的陷阱動詞", desc: "happen（發生）、take place（舉行）、die、appear 都是不及物動詞，永遠不能寫成 was happened！", formula: "The accident happened last night.（絕無 was happened！）" }
    ],
    traps: [
      "寫成 The bridge built in 1990.（錯！橋不會自己蓋自己，應為 was built）。",
      "寫成 What was happened?（大錯！happen 沒有被動，正確是 What happened?）。"
    ],
    mnemonic: "被動就是be加p.p.，時態全交給be變身；happen發生沒被動，別幫它亂加was！",
    example: {
      question: "The classroom ___ (clean) by the students every afternoon.",
      steps: [
        "步驟 1：教室是「被打掃」，用被動語態；every afternoon 代表現在簡單式。",
        "步驟 2：單數 classroom 配 is + p.p. ➔ is cleaned。"
      ]
    }
  },
  {
    id: "eng_g9_relative",
    subject: "english",
    grade: "g9",
    semester: "國三上",
    title: "關係代名詞與間接問句",
    tagline: "把兩句話合體成帥氣長句！人用 who、物用 which，間接問句記得變回「主詞＋動詞」順序！",
    labId: "eng_flashcard",
    keyPoints: [
      { title: "關係代名詞選字規則", desc: "先行詞是「人」用 who / that；是「事物／動物」用 which / that；先行詞同時有「人＋動物」或含最高級時只能用 that！", formula: "The boy who is running is Tom. / The book which I bought is fun." },
      { title: "關代後面的動詞看先行詞", desc: "關代當主詞時，後面的動詞單複數要跟著前面的「先行詞」走！", formula: "The students who LIKE math...（複數）" },
      { title: "間接問句（直述句語序！）", desc: "把問句放進 Do you know / Tell me 後面時，一定要把「疑問詞 + 主詞 + 動詞」排回正常順序（不可倒裝）！", formula: "Where does he live? ➔ Do you know where he lives?" }
    ],
    traps: [
      "間接問句寫成 Do you know where does he live?（錯！要把 does 拿掉、主詞放動詞前：where he lives）。",
      "在逗點後面（非限定用法）或介系詞後面使用 that（錯！逗點後與介系詞後不可用 that）。"
    ],
    mnemonic: "人who物which都可that，逗點介系禁用that；間接問句要乖巧，疑問詞後主加動！",
    example: {
      question: "合併句子：Do you know? + What time does the train leave?",
      steps: [
        "步驟 1：保留疑問詞 What time。",
        "步驟 2：去掉助動詞 does，讓主詞 the train 在動詞 leaves 前面 ➔ Do you know what time the train leaves?"
      ]
    }
  },
  {
    id: "eng_g9_conj",
    subject: "english",
    grade: "g9",
    semester: "國三下",
    title: "連接詞、使役與感官動詞",
    tagline: "會考閱讀與克漏字必殺技！牢記「雖然／但是不連用」、「因為／所以不連用」與 If 條件句！",
    labId: "eng_builder",
    keyPoints: [
      { title: "中式英文最愛踩的連接詞規則", desc: "英文裡 because 與 so 不能同時出現；although (though) 與 but 也不能同時出現！只選一邊用！", formula: "Although it rained, we still went out.（絕不加 but！）" },
      { title: "If 條件句「現在代未來」", desc: "If 引導的條件子句用「現在簡單式」代替未來，主要子句才用 will！", formula: "If it rains tomorrow, we will stay home." },
      { title: "使役與感官動詞", desc: "使役 (make/have/let) + 受詞 + 原形動詞；感官 (see/hear/watch) + 受詞 + 原形動詞或 V-ing。", formula: "Mom made me clean my room. / I saw him playing basketball." }
    ],
    traps: [
      "寫成 Because he was tired, so he went to bed.（錯！because 跟 so 二選一）。",
      "寫成 If it will rain tomorrow...（錯！If 子句裡用現在式 rains）。"
    ],
    mnemonic: "因不配所、雖不配但；If子句現在代未來；使役接原形，感官原形或ing！",
    example: {
      question: "___ it is very cold today, he still goes swimming.",
      steps: [
        "步驟 1：前後語意轉折（很冷 ↔ 還是去游泳），且後面沒有 but。",
        "步驟 2：填入表示「雖然」的連接詞 Although（或 Though）。"
      ]
    }
  }
];
