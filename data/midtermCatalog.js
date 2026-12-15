/**
 * 台灣 108 課綱國中三年（國一上～國三下）第 1、2、3 次段考標準範圍對照表
 * 參照康軒／翰林／南一主流進度，完整對應全站 62 章節與名校段考題庫。
 */
window.MIDTERM_CATALOG = {
  g7_1: {
    label: "國一上（七上）",
    grade: "g7",
    exams: {
      1: {
        name: "第一次段考",
        period: "約 10 月中下旬",
        math: {
          scopeText: "整數的運算（正負數、數線、絕對值、整數四則運算、指數記法）",
          unitIds: ["g7_negative", "g7_exponent"]
        },
        english: {
          scopeText: "Be 動詞、人稱代名詞主格、指示代名詞、基礎問句",
          unitIds: ["eng_elem_be", "eng_elem_noun"]
        },
        science: null
      },
      2: {
        name: "第二次段考",
        period: "約 12 月中旬",
        math: {
          scopeText: "分數的運算（因數倍數、質因數分解、GCD/LCM、分數四則、科學記號）",
          unitIds: ["g7_fraction_ops", "g7_exponent"]
        },
        english: {
          scopeText: "名詞複數、祈使句、地方介系詞與 There is / There are 句型",
          unitIds: ["eng_elem_noun", "eng_g7_pres_prog", "eng_g7_prep"]
        },
        science: null
      },
      3: {
        name: "第三次段考（期末考）",
        period: "約 1 月中旬",
        math: {
          scopeText: "一元一次方程式（代數式化簡、移項求解、生活應用問題）",
          unitIds: ["g7_linear_eq", "g7_fraction_ops"]
        },
        english: {
          scopeText: "現在進行式、時間與日期介系詞 (in/on/at)、現在簡單式基礎",
          unitIds: ["eng_g7_pres_prog", "eng_g7_prep", "eng_g7_pres_simple"]
        },
        science: null
      }
    }
  },
  g7_2: {
    label: "國一下（七下）",
    grade: "g7",
    exams: {
      1: {
        name: "第一次段考",
        period: "約 4 月中旬",
        math: {
          scopeText: "二元一次聯立方程式（代入消去法、加減消去法、應用題）",
          unitIds: ["g7_systems"]
        },
        english: {
          scopeText: "一般動詞現在簡單式、助動詞 do/does、第三人稱單數變化",
          unitIds: ["eng_g7_pres_simple"]
        },
        science: null
      },
      2: {
        name: "第二次段考",
        period: "約 5 月中下旬",
        math: {
          scopeText: "直角坐標平面、二元一次方程式圖形、比例式、正比與反比",
          unitIds: ["g7_coord", "g7_proportion"]
        },
        english: {
          scopeText: "頻率副詞、How many / How much 數量詞、花費句型與 There be",
          unitIds: ["eng_g7_quant", "eng_g7_cost"]
        },
        science: null
      },
      3: {
        name: "第三次段考（期末考）",
        period: "約 6 月底",
        math: {
          scopeText: "一元一次不等式（列式、求解、負數變號、應用題）",
          unitIds: ["g7_inequality", "g7_proportion"]
        },
        english: {
          scopeText: "七下綜合複習（現在簡單式、頻率副詞、花費句型、過去式入門）",
          unitIds: ["eng_g7_quant", "eng_g7_cost", "eng_g8_past"]
        },
        science: null
      }
    }
  },
  g8_1: {
    label: "國二上（八上）",
    grade: "g8",
    exams: {
      1: {
        name: "第一次段考",
        period: "約 10 月中下旬",
        math: {
          scopeText: "乘法公式與多項式、平方根意義與近似值",
          unitIds: ["g8_poly", "g8_pythagorean"]
        },
        english: {
          scopeText: "過去簡單式、過去進行式與 when / while 子句",
          unitIds: ["eng_g8_past"]
        },
        science: {
          scopeText: "基本測量與密度 (D = M/V)、物質分類、水溶液濃度與溶解度",
          unitIds: ["sci_g8_1_density", "sci_g8_1_solution"]
        }
      },
      2: {
        name: "第二次段考",
        period: "約 12 月中旬",
        math: {
          scopeText: "方根運算、畢氏定理、因式分解（提公因式、乘法公式、十字交乘）",
          unitIds: ["g8_pythagorean", "g8_factoring"]
        },
        english: {
          scopeText: "未來式 (will / be going to)、情態助動詞、形容詞與副詞比較級／最高級",
          unitIds: ["eng_g8_future", "eng_g8_comp"]
        },
        science: {
          scopeText: "波動與聲音（波速・回聲・樂音）、光的反射折射與凸透鏡成像",
          unitIds: ["sci_g8_1_wave", "sci_g8_1_optics"]
        }
      },
      3: {
        name: "第三次段考（期末考）",
        period: "約 1 月中旬",
        math: {
          scopeText: "一元二次方程式（因式分解法、配方法、公式解、判別式與應用題）",
          unitIds: ["g8_factoring", "g8_quadratic_eq"]
        },
        english: {
          scopeText: "授予動詞 (give/buy)、雙字動詞、不定詞與動名詞入門",
          unitIds: ["eng_g8_dative", "eng_g8_inf_gerund"]
        },
        science: {
          scopeText: "溫度、熱量與比熱 (H = msΔT)、元素週期表與原子結構",
          unitIds: ["sci_g8_1_heat", "sci_g8_1_atom"]
        }
      }
    }
  },
  g8_2: {
    label: "國二下（八下）",
    grade: "g8",
    exams: {
      1: {
        name: "第一次段考",
        period: "約 4 月中旬",
        math: {
          scopeText: "等差數列、等差中項與等差級數求和公式",
          unitIds: ["g8_sequence"]
        },
        english: {
          scopeText: "不定詞 (to V) 與動名詞 (V-ing) 完整比較、虛主詞 It 句型",
          unitIds: ["eng_g8_inf_gerund", "eng_g8_comp"]
        },
        science: {
          scopeText: "質量守恆、莫耳 (mol) 與化學反應式、金屬活性與氧化還原反應",
          unitIds: ["sci_g8_2_reaction", "sci_g8_2_redox"]
        }
      },
      2: {
        name: "第二次段考",
        period: "約 5 月中下旬",
        math: {
          scopeText: "幾何圖形與尺規作圖（中垂線、角平分線）、三角形全等與邊角關係",
          unitIds: ["g8_compass", "g8_geometry"]
        },
        english: {
          scopeText: "感官動詞與使役動詞 (make/let/see/hear)、形容詞與副詞比較級／最高級",
          unitIds: ["eng_g8_causative", "eng_g8_comp"]
        },
        science: {
          scopeText: "電解質、酸鹼鹽與 pH 值、化學反應速率與化學平衡（勒沙特列原理）",
          unitIds: ["sci_g8_2_acid", "sci_g8_2_rate"]
        }
      },
      3: {
        name: "第三次段考（期末考）",
        period: "約 6 月底",
        math: {
          scopeText: "平行線截角性質、平行四邊形與特殊四邊形（矩形、菱形、正方形、梯形）",
          unitIds: ["g8_geometry", "g8_quadrilateral"]
        },
        english: {
          scopeText: "八下總結：感官／使役動詞、附加問句、連接詞與條件句",
          unitIds: ["eng_g8_causative", "eng_g9_tag", "eng_g9_conj"]
        },
        science: {
          scopeText: "有機化合物（酯化・聚合物）、力與壓力（虎克定律、摩擦力、液壓、浮力）",
          unitIds: ["sci_g8_2_organic", "sci_g8_2_force"]
        }
      }
    }
  },
  g9_1: {
    label: "國三上（九上）",
    grade: "g9",
    exams: {
      1: {
        name: "第一次段考",
        period: "約 10 月中下旬",
        math: {
          scopeText: "連比例、平行線截比例線段、相似三角形判別 (AA/SAS/SSS) 與面積比",
          unitIds: ["g9_similar"]
        },
        english: {
          scopeText: "現在完成式 (have/has + p.p.)、被動語態 (be + p.p.)",
          unitIds: ["eng_g9_perfect", "eng_g9_passive"]
        },
        science: {
          scopeText: "直線運動（x-t / v-t 圖）、牛頓三大運動定律與圓周運動向心力",
          unitIds: ["sci_g9_1_motion", "sci_g9_1_newton"]
        }
      },
      2: {
        name: "第二次段考",
        period: "約 12 月中旬",
        math: {
          scopeText: "點線圓位置關係、切線與弦心距、圓心角・圓周角・弦切角與圓內接四邊形",
          unitIds: ["g9_circle"]
        },
        english: {
          scopeText: "被動語態進階、附加問句、虛主詞／虛受詞與 too...to / enough to",
          unitIds: ["eng_g9_passive", "eng_g9_tag"]
        },
        science: {
          scopeText: "功與功率 (W = F·S)、動能與位能、力學能守恆、槓桿原理與簡單機械",
          unitIds: ["sci_g9_1_energy"]
        }
      },
      3: {
        name: "第三次段考（期末考）",
        period: "約 1 月中旬",
        math: {
          scopeText: "幾何推理證明、三角形的三心（外心 O、內心 I、重心 G）與內切／外接圓半徑",
          unitIds: ["g9_centers", "g9_circle"]
        },
        english: {
          scopeText: "關係代名詞（形容詞子句）、間接問句（名詞子句）",
          unitIds: ["eng_g9_relative"]
        },
        science: {
          scopeText: "靜電與庫倫定律、電路串聯與並聯、歐姆定律 (V = I·R)",
          unitIds: ["sci_g9_1_ohm"]
        }
      }
    }
  },
  g9_2: {
    label: "國三下（九下會考）",
    grade: "g9",
    exams: {
      1: {
        name: "第一次段考",
        period: "約 3 月下旬",
        math: {
          scopeText: "二次函數與拋物線（頂點、開口、平移與最大最小值應用）",
          unitIds: ["g9_quadratic"]
        },
        english: {
          scopeText: "間接問句、關係代名詞綜合、連接詞與條件副詞子句",
          unitIds: ["eng_g9_relative", "eng_g9_conj"]
        },
        science: {
          scopeText: "電流熱效應、電功率 (P = IV)、家庭用電度數計算與保險絲安全",
          unitIds: ["sci_g9_2_power"]
        }
      },
      2: {
        name: "第二次段考（會考前）",
        period: "約 4 月底～5 月初",
        math: {
          scopeText: "統計（百分位數、四分位數、盒狀圖）、古典機率、立體圖形與三視圖",
          unitIds: ["g9_prob_stat", "g9_solid"]
        },
        english: {
          scopeText: "國三文法總統合（完成式、被動語態、關代、間接問句、連接詞）",
          unitIds: ["eng_g9_perfect", "eng_g9_passive", "eng_g9_relative", "eng_g9_conj"]
        },
        science: {
          scopeText: "電流磁效應（右手定則）、電動機受力、法拉第電磁感應與冷次定律",
          unitIds: ["sci_g9_2_magnet", "sci_g9_2_power"]
        }
      },
      3: {
        name: "第三次段考（會考全範圍總複習）",
        period: "會考衝刺／畢業總評",
        math: {
          scopeText: "國中三年數學會考全範圍整合模擬（國一～國三核心必考題）",
          unitIds: ["g7_negative", "g7_linear_eq", "g7_systems", "g8_poly", "g8_pythagorean", "g8_quadratic_eq", "g9_similar", "g9_circle", "g9_centers", "g9_quadratic", "g9_prob_stat"]
        },
        english: {
          scopeText: "國中三年英文會考全範圍總複習（時態、被動、關代、使役感官、子句）",
          unitIds: ["eng_g7_pres_simple", "eng_g8_past", "eng_g8_inf_gerund", "eng_g8_comp", "eng_g8_causative", "eng_g9_perfect", "eng_g9_passive", "eng_g9_relative", "eng_g9_conj", "eng_g9_tag"]
        },
        science: {
          scopeText: "國中二年理化會考全範圍總複習（密度、光學、熱學、化學反應、酸鹼、力與運動、電與磁）",
          unitIds: ["sci_g8_1_density", "sci_g8_1_optics", "sci_g8_1_heat", "sci_g8_2_reaction", "sci_g8_2_acid", "sci_g8_2_force", "sci_g9_1_motion", "sci_g9_1_newton", "sci_g9_1_energy", "sci_g9_1_ohm", "sci_g9_2_power", "sci_g9_2_magnet"]
        }
      }
    }
  }
};
