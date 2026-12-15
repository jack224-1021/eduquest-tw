/**
 * 星際學霸冒險 EduQuest TW（三科完整競賽版 v3）
 * - 三科全課本 51 單元（數學 20 ＋ 英文 14 ＋ 理化 17）
 * - 通用登入區（可檢視所有已登入成員、開放同學用 Gmail 加入參戰、支援 Google OAuth）
 * - 每週自動更新「全站大神榜」（每週一重置本週賽季積分，保留歷史總分）
 * - 後台詳細學習分析一鍵寄送至管理者 Gmail (vanns123@gmail.com)
 */
(function () {
  const STORAGE_KEY = "eduquest_tw_v3_store";
  const GOOGLE_CLIENT_STORAGE = "eduquest_google_client_id";
  const ADMIN_EMAIL = "vanns123@gmail.com";
  let adminUnlocked = false;

  function isAdminAuthorized() {
    const cur = activeProfile();
    return adminUnlocked || (cur && cur.email && cur.email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase());
  }

  const RANKS = [
    "學霸新手", "星際見習生", "數理飛行員", "文法獵人", "實驗偵察兵",
    "幾何築夢師", "多項式騎士", "電路指揮官", "會考準戰神", "銀河全能大神"
  ];

  // 同齡陪跑挑戰者（本週三科綜合競賽最高分 0~100 分制，不累加）
  const WEEKLY_RIVALS = [
    { id: "npc_1", name: "星際小智 (挑戰者)", avatar: "🤖", email: "系統陪跑學霸", weeklyBestScore: 85, weeklyAttempts: [{ score: 85 }], xp: 520, onlineSeconds: 2400, totalCorrect: 28, totalAttempted: 32, isNpc: true },
    { id: "npc_2", name: "理化達人阿明 (挑戰者)", avatar: "🦊", email: "系統陪跑學霸", weeklyBestScore: 75, weeklyAttempts: [{ score: 75 }], xp: 340, onlineSeconds: 1620, totalCorrect: 19, totalAttempted: 23, isNpc: true },
    { id: "npc_3", name: "英文快手小宇 (挑戰者)", avatar: "🦁", email: "系統陪跑學霸", weeklyBestScore: 65, weeklyAttempts: [{ score: 65 }], xp: 210, onlineSeconds: 1080, totalCorrect: 12, totalAttempted: 15, isNpc: true }
  ];

  // 將所有 ^ 指數語法（例如 a^m、a^(m+n)、10^4）與 Unicode 上標數字，統一轉成清晰課本數學上標 <sup>
  function formatMathHTML(raw) {
    if (raw === null || raw === undefined) return "";
    let s = String(raw)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    // 支援括號指數如 a^(m+n)、10^(4+3)、10^(-4)
    s = s.replace(/\^\(([^()]+)\)/g, '<sup class="math-sup">$1</sup>');
    // 支援單一字元或數字指數如 a^m、10^n、2^5、x^2
    s = s.replace(/\^([A-Za-z0-9\-+]+)/g, '<sup class="math-sup">$1</sup>');
    // 同步將 Unicode 上標字元（⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻）轉成統一清晰的 HTML <sup>，避免不同系統字型大小不一
    const supMap = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁺": "+", "⁻": "-" };
    s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+/g, (seq) => {
      const normal = seq.split("").map((ch) => supMap[ch] || ch).join("");
      return `<sup class="math-sup">${normal}</sup>`;
    });
    return s;
  }

  // 嚴格依台灣 108 課綱「年級 ➔ 學期 ➔ 第 1 章～最後一章」順序編排三科 62 章節
  const CHAPTER_CATALOG = {
    // 📐 數學（26 章）
    elem_ops:          { semKey: "elem_0", semLabel: "🌱 國小基礎銜接", semOrder: 1, ch: 1 },
    elem_fraction:     { semKey: "elem_0", semLabel: "🌱 國小基礎銜接", semOrder: 1, ch: 2 },
    elem_factor:       { semKey: "elem_0", semLabel: "🌱 國小基礎銜接", semOrder: 1, ch: 3 },
    elem_ratio:        { semKey: "elem_0", semLabel: "🌱 國小基礎銜接", semOrder: 1, ch: 4 },

    g7_negative:       { semKey: "g7_1", semLabel: "📘 國一上學期（七上）", semOrder: 2, ch: 1 },
    g7_exponent:       { semKey: "g7_1", semLabel: "📘 國一上學期（七上）", semOrder: 2, ch: 2 },
    g7_fraction_ops:   { semKey: "g7_1", semLabel: "📘 國一上學期（七上）", semOrder: 2, ch: 3 },
    g7_linear_eq:      { semKey: "g7_1", semLabel: "📘 國一上學期（七上）", semOrder: 2, ch: 4 },

    g7_systems:        { semKey: "g7_2", semLabel: "📗 國一下學期（七下）", semOrder: 3, ch: 1 },
    g7_coord:          { semKey: "g7_2", semLabel: "📗 國一下學期（七下）", semOrder: 3, ch: 2 },
    g7_proportion:     { semKey: "g7_2", semLabel: "📗 國一下學期（七下）", semOrder: 3, ch: 3 },
    g7_inequality:     { semKey: "g7_2", semLabel: "📗 國一下學期（七下）", semOrder: 3, ch: 4 },

    g8_poly:           { semKey: "g8_1", semLabel: "📙 國二上學期（八上）", semOrder: 4, ch: 1 },
    g8_pythagorean:    { semKey: "g8_1", semLabel: "📙 國二上學期（八上）", semOrder: 4, ch: 2 },
    g8_factoring:      { semKey: "g8_1", semLabel: "📙 國二上學期（八上）", semOrder: 4, ch: 3 },
    g8_quadratic_eq:   { semKey: "g8_1", semLabel: "📙 國二上學期（八上）", semOrder: 4, ch: 4 },

    g8_sequence:       { semKey: "g8_2", semLabel: "📒 國二下學期（八下）", semOrder: 5, ch: 1 },
    g8_compass:        { semKey: "g8_2", semLabel: "📒 國二下學期（八下）", semOrder: 5, ch: 2 },
    g8_geometry:       { semKey: "g8_2", semLabel: "📒 國二下學期（八下）", semOrder: 5, ch: 3 },
    g8_quadrilateral:  { semKey: "g8_2", semLabel: "📒 國二下學期（八下）", semOrder: 5, ch: 4 },

    g9_similar:        { semKey: "g9_1", semLabel: "📕 國三上學期（九上）", semOrder: 6, ch: 1 },
    g9_circle:         { semKey: "g9_1", semLabel: "📕 國三上學期（九上）", semOrder: 6, ch: 2 },
    g9_centers:        { semKey: "g9_1", semLabel: "📕 國三上學期（九上）", semOrder: 6, ch: 3 },

    g9_quadratic:      { semKey: "g9_2", semLabel: "🏆 國三下學期（九下會考）", semOrder: 7, ch: 1 },
    g9_prob_stat:      { semKey: "g9_2", semLabel: "🏆 國三下學期（九下會考）", semOrder: 7, ch: 2 },
    g9_solid:          { semKey: "g9_2", semLabel: "🏆 國三下學期（九下會考）", semOrder: 7, ch: 3 },

    // 🔤 英文（18 章）
    eng_elem_be:        { semKey: "elem_0", semLabel: "🌱 國小基礎銜接", semOrder: 1, ch: 1 },
    eng_elem_noun:      { semKey: "elem_0", semLabel: "🌱 國小基礎銜接", semOrder: 1, ch: 2 },

    eng_g7_pres_simple: { semKey: "g7_1", semLabel: "📘 國一上學期（七上）", semOrder: 2, ch: 1 },
    eng_g7_pres_prog:   { semKey: "g7_1", semLabel: "📘 國一上學期（七上）", semOrder: 2, ch: 2 },
    eng_g7_prep:        { semKey: "g7_1", semLabel: "📘 國一上學期（七上）", semOrder: 2, ch: 3 },

    eng_g7_quant:       { semKey: "g7_2", semLabel: "📗 國一下學期（七下）", semOrder: 3, ch: 1 },
    eng_g7_cost:        { semKey: "g7_2", semLabel: "📗 國一下學期（七下）", semOrder: 3, ch: 2 },

    eng_g8_past:        { semKey: "g8_1", semLabel: "📙 國二上學期（八上）", semOrder: 4, ch: 1 },
    eng_g8_future:      { semKey: "g8_1", semLabel: "📙 國二上學期（八上）", semOrder: 4, ch: 2 },
    eng_g8_dative:      { semKey: "g8_1", semLabel: "📙 國二上學期（八上）", semOrder: 4, ch: 3 },

    eng_g8_inf_gerund:  { semKey: "g8_2", semLabel: "📒 國二下學期（八下）", semOrder: 5, ch: 1 },
    eng_g8_comp:        { semKey: "g8_2", semLabel: "📒 國二下學期（八下）", semOrder: 5, ch: 2 },
    eng_g8_causative:   { semKey: "g8_2", semLabel: "📒 國二下學期（八下）", semOrder: 5, ch: 3 },

    eng_g9_perfect:     { semKey: "g9_1", semLabel: "📕 國三上學期（九上）", semOrder: 6, ch: 1 },
    eng_g9_passive:     { semKey: "g9_1", semLabel: "📕 國三上學期（九上）", semOrder: 6, ch: 2 },
    eng_g9_tag:         { semKey: "g9_1", semLabel: "📕 國三上學期（九上）", semOrder: 6, ch: 3 },

    eng_g9_relative:    { semKey: "g9_2", semLabel: "🏆 國三下學期（九下會考）", semOrder: 7, ch: 1 },
    eng_g9_conj:        { semKey: "g9_2", semLabel: "🏆 國三下學期（九下會考）", semOrder: 7, ch: 2 },

    // 🧪 理化（18 章）
    sci_g8_1_density:   { semKey: "g8_1", semLabel: "📙 國二上學期（八上）", semOrder: 4, ch: 1 },
    sci_g8_1_solution:  { semKey: "g8_1", semLabel: "📙 國二上學期（八上）", semOrder: 4, ch: 2 },
    sci_g8_1_wave:      { semKey: "g8_1", semLabel: "📙 國二上學期（八上）", semOrder: 4, ch: 3 },
    sci_g8_1_optics:    { semKey: "g8_1", semLabel: "📙 國二上學期（八上）", semOrder: 4, ch: 4 },
    sci_g8_1_heat:      { semKey: "g8_1", semLabel: "📙 國二上學期（八上）", semOrder: 4, ch: 5 },
    sci_g8_1_atom:      { semKey: "g8_1", semLabel: "📙 國二上學期（八上）", semOrder: 4, ch: 6 },

    sci_g8_2_reaction:  { semKey: "g8_2", semLabel: "📒 國二下學期（八下）", semOrder: 5, ch: 1 },
    sci_g8_2_redox:     { semKey: "g8_2", semLabel: "📒 國二下學期（八下）", semOrder: 5, ch: 2 },
    sci_g8_2_acid:      { semKey: "g8_2", semLabel: "📒 國二下學期（八下）", semOrder: 5, ch: 3 },
    sci_g8_2_rate:      { semKey: "g8_2", semLabel: "📒 國二下學期（八下）", semOrder: 5, ch: 4 },
    sci_g8_2_organic:   { semKey: "g8_2", semLabel: "📒 國二下學期（八下）", semOrder: 5, ch: 5 },
    sci_g8_2_force:     { semKey: "g8_2", semLabel: "📒 國二下學期（八下）", semOrder: 5, ch: 6 },

    sci_g9_1_motion:    { semKey: "g9_1", semLabel: "📕 國三上學期（九上）", semOrder: 6, ch: 1 },
    sci_g9_1_newton:    { semKey: "g9_1", semLabel: "📕 國三上學期（九上）", semOrder: 6, ch: 2 },
    sci_g9_1_energy:    { semKey: "g9_1", semLabel: "📕 國三上學期（九上）", semOrder: 6, ch: 3 },
    sci_g9_1_ohm:       { semKey: "g9_1", semLabel: "📕 國三上學期（九上）", semOrder: 6, ch: 4 },

    sci_g9_2_power:     { semKey: "g9_2", semLabel: "🏆 國三下學期（九下會考）", semOrder: 7, ch: 1 },
    sci_g9_2_magnet:    { semKey: "g9_2", semLabel: "🏆 國三下學期（九下會考）", semOrder: 7, ch: 2 }
  };

  function enrichUnit(u, subjectFallback) {
    const meta = CHAPTER_CATALOG[u.id] || {
      semKey: `${u.grade || "other"}_9`,
      semLabel: u.semester || "其他章節",
      semOrder: 99,
      ch: 99
    };
    return {
      ...u,
      subject: u.subject || subjectFallback,
      semKey: meta.semKey,
      semLabel: meta.semLabel,
      semOrder: meta.semOrder,
      chapterNum: meta.ch,
      chapterLabel: meta.ch < 99 ? `第 ${meta.ch} 章` : "進階單元"
    };
  }

  function allUnits() {
    const math = (window.MATHQUEST_CURRICULUM || []).map((u) => enrichUnit(u, "math"));
    const eng = (window.ENGLISH_CURRICULUM || []).map((u) => enrichUnit(u, "english"));
    const sci = (window.SCIENCE_CURRICULUM || []).map((u) => enrichUnit(u, "science"));
    return [...math, ...eng, ...sci].sort((a, b) => {
      if (a.semOrder !== b.semOrder) return a.semOrder - b.semOrder;
      return a.chapterNum - b.chapterNum;
    });
  }

  function todayStr() {
    return new Date().toISOString().slice(0, 10);
  }

  // 取得 ISO 週次字串（每週一自動換新週次！）
  function getWeekKey(date = new Date()) {
    const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    const dayNum = d.getUTCDay() || 7;
    d.setUTCDate(d.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    const weekNo = Math.ceil(((d - yearStart) / 86400000 + 1) / 7);
    return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, "0")}`;
  }

  const AVATAR_CHOICES = ["🧑‍🚀", "🦊", "🦁", "🐱", "🐶", "🦄", "🐉", "🤖", "🐼", "🦉"];
  let selectedHomeAvatar = "🧑‍🚀";
  let selectedEditAvatar = "🧑‍🚀";
  let selectedNewAvatar = "🦊";

  function createProfile(id, name, avatar, email = "", isCustomized = false) {
    return {
      id,
      name,
      avatar,
      email,
      isCustomized,
      xp: 0,
      weeklyBestScore: 0,
      weeklyAttempts: [],
      weekKey: getWeekKey(),
      totalCorrect: 0,
      totalAttempted: 0,
      subjectStats: {
        math: { correct: 0, attempted: 0 },
        english: { correct: 0, attempted: 0 },
        science: { correct: 0, attempted: 0 }
      },
      combo: 0,
      maxCombo: 0,
      streak: 1,
      lastVisitDate: todayStr(),
      onlineSeconds: 0,
      todaySeconds: 0,
      unitCorrect: {},
      visitedLabs: [],
      mistakes: [],
      mistakesFixed: 0,
      bossBestScore: 0,
      bossRecords: {},
      solvedExams: [],
      badges: []
    };
  }

  function defaultStore() {
    return {
      activeId: "player_1",
      profiles: {
        player_1: createProfile("player_1", "訪客玩家", "🧑‍🚀", "", false)
      }
    };
  }

  let store = loadStore();
  let currentSubject = "math";
  let currentGradeFilter = "all";
  let currentExamSub = "all";
  let currentExamFilter = "all";
  let currentUnit = null;
  let currentQuestion = null;
  let quizSessionCorrect = 0;
  let quizSessionTotal = 0;
  let bossTimerId = null;
  let bossState = null;

  // 持久化儲存：優先 localStorage，若同網域(github.io)其他網站佔滿 5MB 空間則自動改存 sessionStorage ＋ IndexedDB（永不爆空間！）
  const IDB_NAME = "eduquest_tw_idb_v1";
  const IDB_STORE = "kv";

  function idbWrite(val) {
    try {
      if (!window.indexedDB) return;
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(IDB_STORE)) {
          req.result.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => {
        try {
          const tx = req.result.transaction(IDB_STORE, "readwrite");
          tx.objectStore(IDB_STORE).put(val, STORAGE_KEY);
        } catch (_) {}
      };
    } catch (_) {}
  }

  function idbHydrate(onLoaded) {
    try {
      if (!window.indexedDB) return;
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(IDB_STORE)) {
          req.result.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => {
        try {
          const tx = req.result.transaction(IDB_STORE, "readonly");
          const getReq = tx.objectStore(IDB_STORE).get(STORAGE_KEY);
          getReq.onsuccess = () => {
            if (getReq.result) onLoaded(getReq.result);
          };
        } catch (_) {}
      };
    } catch (_) {}
  }

  function persistStoreSilently() {
    // 防止錯題本無限成長佔空間，最多保留最新 80 題
    Object.values(store.profiles || {}).forEach((pr) => {
      if (Array.isArray(pr.mistakes) && pr.mistakes.length > 80) {
        pr.mistakes = pr.mistakes.slice(0, 80);
      }
    });
    const serialized = JSON.stringify(store);
    idbWrite(serialized);
    try {
      localStorage.setItem(STORAGE_KEY, serialized);
      return;
    } catch (_) {
      // 同網域 localStorage 空間已滿時，自動切換至 sessionStorage + IndexedDB，絕不中斷登入！
      try {
        sessionStorage.setItem(STORAGE_KEY, serialized);
      } catch (_) {}
    }
  }

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultStore();
      return normalizeParsedStore(JSON.parse(raw));
    } catch {
      return defaultStore();
    }
  }

  function normalizeParsedStore(parsed) {
    if (!parsed || !parsed.profiles || !Object.keys(parsed.profiles).length) return defaultStore();
    const today = todayStr();
    const wk = getWeekKey();
    Object.values(parsed.profiles).forEach((p) => {
      if (p.lastVisitDate !== today) {
        const diffDays = Math.round((new Date(today) - new Date(p.lastVisitDate)) / 86400000);
        p.streak = diffDays === 1 ? (p.streak || 1) + 1 : 1;
        p.todaySeconds = 0;
        p.lastVisitDate = today;
      }
      if (p.weekKey !== wk) {
        p.weeklyBestScore = 0;
        p.weeklyAttempts = [];
        p.weekKey = wk;
      }
      if (typeof p.weeklyBestScore !== "number") p.weeklyBestScore = 0;
      if (!Array.isArray(p.weeklyAttempts)) p.weeklyAttempts = [];
      p.subjectStats = p.subjectStats || {
        math: { correct: 0, attempted: 0 },
        english: { correct: 0, attempted: 0 },
        science: { correct: 0, attempted: 0 }
      };
      p.bossRecords = p.bossRecords || {};
      p.solvedExams = p.solvedExams || [];
      if (p.email || (p.name && p.name !== "訪客玩家")) {
        p.isCustomized = true;
      }
    });
    return parsed;
  }

  function activeProfile() {
    return store.profiles[store.activeId] || Object.values(store.profiles)[0];
  }

  function saveStore() {
    persistStoreSilently();
    renderHUD();
  }

  // ==================== 自動回報使用與登入紀錄至管理者 Gmail (vanns123@gmail.com) ====================
  const sessionTelemetry = {
    startedAt: new Date().toLocaleString("zh-TW", { hour12: false }),
    actions: [],
    lastSentAt: 0,
    dirty: false,
    sentFirstTrial: false,
    sentFirstLab: false
  };

  function detectDeviceInfo() {
    const ua = navigator.userAgent || "";
    const w = window.innerWidth || 0;
    let dev = "電腦";
    if (/iPad|Macintosh/i.test(ua) && "ontouchend" in document) dev = "iPad";
    else if (/iPhone/i.test(ua)) dev = "iPhone";
    else if (/Android/i.test(ua)) dev = w >= 768 ? "Android 平板" : "Android 手機";
    else if (w > 0 && w < 768) dev = "手機";
    return `${dev} (${w}×${window.innerHeight || 0})`;
  }

  function recordAction(label) {
    if (!label) return;
    const t = new Date().toLocaleTimeString("zh-TW", { hour12: false });
    sessionTelemetry.actions.push(`[${t}] ${label}`);
    if (sessionTelemetry.actions.length > 30) sessionTelemetry.actions.shift();
    sessionTelemetry.dirty = true;
  }

  function notifyAdminActivity(eventTitle, extraSummary = "", force = false) {
    if (!/^https?:/i.test(window.location.protocol)) return;
    const now = Date.now();
    if (!force && now - sessionTelemetry.lastSentAt < 60000) return;
    sessionTelemetry.lastSentAt = now;
    sessionTelemetry.dirty = false;

    const p = activeProfile();
    const acc = p.totalAttempted ? Math.round((p.totalCorrect / p.totalAttempted) * 100) : 0;
    const payload = {
      _subject: `【星際學霸冒險｜自動回報】${eventTitle} - ${p.name}`,
      _template: "table",
      _captcha: "false",
      事件類型: eventTitle,
      玩家暱稱: `${p.avatar} ${p.name}`,
      帳號或Gmail: p.email || "未登入訪客（直接試玩）",
      使用裝置: detectDeviceInfo(),
      觸發時間: new Date().toLocaleString("zh-TW", { hour12: false }),
      個人累計統計: `上線 ${formatDuration(p.onlineSeconds)}｜答對 ${p.totalCorrect}/${p.totalAttempted} 題 (${acc}%)｜本週競賽最高 ${p.weeklyBestScore || 0} 分｜${p.xp} XP`,
      本次關鍵內容: extraSummary || "一般瀏覽與體驗",
      本次操作軌跡: sessionTelemetry.actions.slice(-15).join("\n") || "剛進入網站"
    };

    try {
      fetch(`https://formsubmit.co/ajax/${ADMIN_EMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
        keepalive: true
      }).catch(() => {});
    } catch (_) {}
  }

  // 使用者離開分頁或關閉網頁前，若本次有新試玩行為尚未寄出，自動背景補送一次體驗總結
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden" && sessionTelemetry.dirty && sessionTelemetry.actions.length > 0) {
      notifyAdminActivity("體驗結束自動總結", `本次共進行 ${sessionTelemetry.actions.length} 項互動操作`, true);
    }
  });

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function formatDuration(sec) {
    const mins = Math.floor((sec || 0) / 60);
    if (mins < 60) return `${mins}分`;
    return `${Math.floor(mins / 60)}時${mins % 60}分`;
  }

  function getLevelInfo(xp) {
    const level = Math.min(10, Math.floor(xp / 100) + 1);
    return { level, rank: `LV.${level} ${RANKS[level - 1]}`, pct: level >= 10 ? 100 : xp % 100 };
  }

  function checkBadges(p) {
    const units = allUnits();
    const gradeCorrect = (g) =>
      units.filter((u) => u.grade === g).reduce((acc, u) => acc + (p.unitCorrect[u.id] || 0), 0);
    const rules = [
      ["first_win", p.totalCorrect >= 1],
      ["combo_5", p.maxCombo >= 5],
      ["combo_10", p.maxCombo >= 10],
      ["elem_clear", gradeCorrect("elem") >= 12],
      ["g7_explorer", gradeCorrect("g7") >= 15],
      ["g8_knight", gradeCorrect("g8") >= 15],
      ["g9_master", gradeCorrect("g9") >= 15],
      ["lab_scientist", p.visitedLabs.length >= 3],
      ["boss_slayer", p.bossBestScore >= 100],
      ["mistake_fixer", p.mistakesFixed >= 3]
    ];
    for (const [id, ok] of rules) {
      if (ok && !p.badges.includes(id)) {
        p.badges.push(id);
        const b = window.MATHQUEST_BADGES.find((x) => x.id === id);
        if (b) showToast(`🏆 ${p.name} 解鎖勳章：${b.icon} ${b.name}！`);
      }
    }
  }

  // 個人升級 XP（僅供升級頭銜與勳章，不計入每週大神榜！）
  function awardXP(amount) {
    const p = activeProfile();
    const wk = getWeekKey();
    if (p.weekKey !== wk) {
      p.weeklyBestScore = 0;
      p.weeklyAttempts = [];
      p.weekKey = wk;
    }
    p.xp += amount;
    checkBadges(p);
    saveStore();
  }

  function renderAvatarPicker(containerId, selectedVal, onPick) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = AVATAR_CHOICES.map(
      (av) => `<button type="button" class="avatar-chip ${av === selectedVal ? "selected" : ""}" data-av="${av}">${av}</button>`
    ).join("");
    el.querySelectorAll(".avatar-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        onPick(btn.dataset.av);
        renderAvatarPicker(containerId, btn.dataset.av, onPick);
      });
    });
  }

  function renderHomeLoginZone() {
    const p = activeProfile();
    const formWrap = document.getElementById("homeLoginFormWrap");
    const loggedBar = document.getElementById("homeLoggedInBar");
    if (!formWrap || !loggedBar) return;

    const isLogged = Boolean(p.isCustomized || p.email || (p.name && p.name !== "訪客玩家"));
    formWrap.style.display = isLogged ? "none" : "block";
    loggedBar.style.display = isLogged ? "flex" : "none";

    if (!isLogged) {
      renderAvatarPicker("homeAvatarPicker", selectedHomeAvatar, (av) => {
        selectedHomeAvatar = av;
      });
    } else {
      document.getElementById("homeLoggedAvatar").textContent = p.avatar;
      document.getElementById("homeLoggedName").textContent = p.name;
      document.getElementById("homeLoggedAccount").textContent = p.email || "個人本機帳號";
      document.getElementById("homeLoggedSub").textContent = `本週大神榜最高 ${p.weeklyBestScore || 0} 分（不累加）｜累計上線 ${formatDuration(p.onlineSeconds)}`;
    }
  }

  function renderHUD() {
    const p = activeProfile();
    const info = getLevelInfo(p.xp);
    document.getElementById("hudOnlineTime").textContent = formatDuration(p.todaySeconds);
    document.getElementById("hudWeeklyXp").textContent = `${p.weeklyBestScore || 0}分`;
    document.getElementById("hudRank").textContent = info.rank;
    document.getElementById("hudXpText").textContent = `${p.xp} XP`;
    document.getElementById("hudXpFill").style.width = `${info.pct}%`;
    document.getElementById("mistakeCountBadge").textContent = p.mistakes.length;

    const tagEl = document.getElementById("hudLoginTag");
    const pillBtn = document.getElementById("accountPillBtn");
    const isLogged = Boolean(p.isCustomized || p.email || (p.name && p.name !== "訪客玩家"));
    if (isLogged) {
      document.getElementById("hudAvatar").textContent = p.avatar || "🧑‍🚀";
      document.getElementById("hudUserName").textContent = p.name;
      document.getElementById("hudUserEmail").textContent = p.email || "已登入";
      if (tagEl) tagEl.textContent = "已登入";
      if (pillBtn) pillBtn.classList.remove("account-pill-highlight");
    } else {
      document.getElementById("hudAvatar").textContent = "🔐";
      document.getElementById("hudUserName").textContent = "登入區";
      document.getElementById("hudUserEmail").textContent = "點此登入帳號／設暱稱";
      if (tagEl) tagEl.textContent = "登入";
      if (pillBtn) pillBtn.classList.add("account-pill-highlight");
    }
    renderHomeLoginZone();
  }

  // 每 5 秒累計在線時間
  setInterval(() => {
    if (document.visibilityState === "visible") {
      const p = activeProfile();
      p.onlineSeconds = (p.onlineSeconds || 0) + 5;
      p.todaySeconds = (p.todaySeconds || 0) + 5;
      persistStoreSilently();
      document.getElementById("hudOnlineTime").textContent = formatDuration(p.todaySeconds);
    }
  }, 5000);

  function switchView(viewName) {
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    document.getElementById(`view-${viewName}`).classList.add("active");
    document.querySelectorAll(".nav-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.view === viewName);
    });
    if (viewName === "map") renderMap();
    if (viewName === "exams") renderExams();
    if (viewName === "mock") renderMockLobby();
    if (viewName === "contest") renderContestLobby();
    if (viewName === "boss") renderBossCatalog();
    if (viewName === "mistakes") renderMistakes();
    if (viewName === "profile") renderProfile();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ==================== 視圖 1：三科全課本星際地圖 ====================
  function getStars(count) {
    if (count >= 10) return "★★★";
    if (count >= 5) return "★★☆";
    if (count >= 2) return "★☆☆";
    return "☆☆☆";
  }

  function renderMap() {
    const p = activeProfile();
    const units = allUnits();

    const subMeta = [
      { key: "math", label: "📐 數學（國小～國三）", color: "#3b82f6" },
      { key: "english", label: "🔤 英文（國小～國三）", color: "#10b981" },
      { key: "science", label: "🧪 理化（國二～國三）", color: "#f59e0b" }
    ];
    document.getElementById("galaxySummaryStats").innerHTML = subMeta
      .map((s) => {
        const list = units.filter((u) => u.subject === s.key);
        const mastered = list.filter((u) => (p.unitCorrect[u.id] || 0) >= 3).length;
        const pct = Math.round((mastered / list.length) * 100);
        return `
          <div class="galaxy-row">
            <div class="galaxy-row-top">
              <span>${s.label}</span>
              <span>${mastered} / ${list.length} 單元</span>
            </div>
            <div class="mini-bar"><div class="mini-bar-fill" style="width:${pct}%;background:${s.color}"></div></div>
          </div>
        `;
      })
      .join("");

    const filtered = units
      .filter((u) => u.subject === currentSubject && (currentGradeFilter === "all" || u.grade === currentGradeFilter))
      .sort((a, b) => (a.semOrder - b.semOrder) || (a.chapterNum - b.chapterNum));

    const grid = document.getElementById("unitsGrid");
    if (!filtered.length) {
      grid.innerHTML = `<div class="card"><p style="margin:0;">此科目在此年級無獨立單元（例如理化從國二上開始正式授課），請切換其他年級檢視！</p></div>`;
      return;
    }

    // 依「學期」分組，每組嚴格由 第 1 章 排到 最後一章
    const groupMap = new Map();
    filtered.forEach((u) => {
      if (!groupMap.has(u.semKey)) {
        groupMap.set(u.semKey, {
          semKey: u.semKey,
          semLabel: u.semLabel,
          semOrder: u.semOrder,
          grade: u.grade,
          items: []
        });
      }
      groupMap.get(u.semKey).items.push(u);
    });
    const groups = Array.from(groupMap.values()).sort((a, b) => a.semOrder - b.semOrder);

    grid.innerHTML = groups
      .map((grp) => {
        const masteredCnt = grp.items.filter((u) => (p.unitCorrect[u.id] || 0) >= 3).length;
        const firstCh = grp.items[0].chapterLabel;
        const lastCh = grp.items[grp.items.length - 1].chapterLabel;

        const quickNavHtml = grp.items
          .map(
            (u) =>
              `<button type="button" class="chapter-jump-pill" data-jump-unit="${u.id}"><strong>${u.chapterLabel}</strong> ${u.title}</button>`
          )
          .join("");

        const cardsHtml = grp.items
          .map((u) => {
            const count = p.unitCorrect[u.id] || 0;
            const previewPoints = (u.keyPoints || [])
              .map(
                (kp) =>
                  `<li><span class="kp-preview-title">${formatMathHTML(kp.title)}</span><code class="kp-preview-formula">${formatMathHTML(kp.formula)}</code></li>`
              )
              .join("");

            const diagram = window.VisualDiagrams ? window.VisualDiagrams.get(u) : null;
            const drawerDiagramHtml = diagram
              ? `
                <div class="visual-diagram-box compact">
                  <div class="visual-diagram-title">🖼️ 圖解觀念：${formatMathHTML(diagram.title)}</div>
                  <div class="visual-svg-wrap">${diagram.svg}</div>
                  <div class="visual-diagram-caption">💡 <strong>看圖解說：</strong>${formatMathHTML(diagram.caption)}</div>
                </div>
              `
              : "";

            const fullSummaryHtml = `
              <div class="chapter-summary-drawer" id="summary-${u.id}" style="display:none;">
                <div class="summary-drawer-head">
                  <span>📑 ${u.chapterLabel} 完整重點整理（含圖解）</span>
                  <span class="summary-drawer-sub">${u.semLabel}</span>
                </div>
                ${drawerDiagramHtml}
                <div class="summary-kp-grid">
                  ${(u.keyPoints || [])
                    .map(
                      (kp, idx) => `
                    <div class="summary-kp-box">
                      <div class="summary-kp-title">重點 ${idx + 1}：${formatMathHTML(kp.title)}</div>
                      <div class="summary-kp-desc">${formatMathHTML(kp.desc)}</div>
                      <div class="summary-kp-formula">${formatMathHTML(kp.formula)}</div>
                    </div>
                  `
                    )
                    .join("")}
                </div>
                <div class="summary-bottom-two">
                  <div class="summary-trap-box">
                    <strong>⚠️ 必考避坑提醒</strong>
                    <ul>${(u.traps || []).map((t) => `<li>${formatMathHTML(t)}</li>`).join("")}</ul>
                  </div>
                  <div class="summary-mnemonic-box">
                    <strong>🧠 學霸記憶口訣</strong>
                    <p>${formatMathHTML(u.mnemonic || "")}</p>
                    ${
                      u.example
                        ? `<div class="summary-ex-mini">
                            <strong>💡 經典例題：</strong>${formatMathHTML(u.example.question)}
                            <div class="summary-ex-steps">${(u.example.steps || []).map((s) => `<div>• ${formatMathHTML(s)}</div>`).join("")}</div>
                          </div>`
                        : ""
                    }
                  </div>
                </div>
                <div class="summary-drawer-takeaway">
                  <strong>🎯 本章核心重點總結：</strong>${formatMathHTML(u.tagline)} ── 必背 ${(u.keyPoints || []).map((kp) => `「${formatMathHTML(kp.title)}」`).join("、")}。
                </div>
              </div>
            `;

            return `
              <article class="unit-card chapter-card" id="card-${u.id}" data-unit-id="${u.id}">
                <div class="unit-card-top">
                  <div class="chapter-badges-left">
                    <span class="chapter-num-badge grade-${u.grade}">${u.chapterLabel}</span>
                    <span class="grade-pill grade-${u.grade}">${u.semLabel.replace(/^[^\u4e00-\u9fa5]+/, "")}</span>
                  </div>
                  <span class="unit-stars" title="已答對 ${count} 題">${getStars(count)}</span>
                </div>

                <h3 class="chapter-card-title">${u.title}</h3>
                <p class="chapter-card-tagline">${u.tagline}</p>

                <div class="chapter-kp-preview">
                  <div class="kp-preview-label">📌 本章核心重點整理（共 ${(u.keyPoints || []).length} 大考點）</div>
                  <ul class="kp-preview-list">${previewPoints}</ul>
                </div>

                ${fullSummaryHtml}

                <div class="chapter-card-actions">
                  <button type="button" class="btn btn-summary-toggle" data-toggle-summary="${u.id}">📖 展開重點整理</button>
                  <button type="button" class="btn btn-primary btn-sm" data-open-study="${u.id}">📘 完整教學</button>
                  <button type="button" class="btn btn-secondary btn-sm" data-open-practice="${u.id}">🎮 馬上刷題</button>
                  ${u.labId ? `<button type="button" class="btn btn-lab-mini" data-open-lab="${u.labId}">🔬 實驗室</button>` : ""}
                  <span class="chapter-progress-tag">已答對 ${count} 題</span>
                </div>
              </article>
            `;
          })
          .join("");

        return `
          <section class="semester-section" data-sem-key="${grp.semKey}">
            <div class="semester-header">
              <div class="semester-header-left">
                <h2 class="semester-title">${grp.semLabel}</h2>
                <span class="semester-range-badge">${firstCh} ～ ${lastCh}（共 ${grp.items.length} 章）</span>
                <span class="semester-progress-pill">已精熟 ${masteredCnt} / ${grp.items.length} 章</span>
              </div>
              <button type="button" class="btn btn-expand-sem" data-expand-sem="${grp.semKey}" data-expanded="0">📂 展開本學期全部重點整理</button>
            </div>
            <div class="chapter-jump-bar">${quickNavHtml}</div>
            <div class="chapter-cards-grid">${cardsHtml}</div>
          </section>
        `;
      })
      .join("");

    // 綁定：章節快速跳轉列
    grid.querySelectorAll("[data-jump-unit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = document.getElementById(`card-${btn.dataset.jumpUnit}`);
        if (card) {
          card.scrollIntoView({ behavior: "smooth", block: "center" });
          card.classList.add("chapter-highlight");
          setTimeout(() => card.classList.remove("chapter-highlight"), 1400);
        }
      });
    });

    // 綁定：單章展開／收合重點整理
    grid.querySelectorAll("[data-toggle-summary]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const uid = btn.dataset.toggleSummary;
        const drawer = document.getElementById(`summary-${uid}`);
        if (!drawer) return;
        const isOpen = drawer.style.display !== "none";
        drawer.style.display = isOpen ? "none" : "block";
        btn.textContent = isOpen ? "📖 展開重點整理" : "🔼 收合重點整理";
        btn.classList.toggle("active", !isOpen);
      });
    });

    // 綁定：整學期一鍵展開／收合所有重點整理
    grid.querySelectorAll("[data-expand-sem]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const semSection = btn.closest(".semester-section");
        const nextExpand = btn.dataset.expanded !== "1";
        btn.dataset.expanded = nextExpand ? "1" : "0";
        btn.textContent = nextExpand ? "🔼 收合本學期全部重點整理" : "📂 展開本學期全部重點整理";
        semSection.querySelectorAll(".chapter-summary-drawer").forEach((d) => {
          d.style.display = nextExpand ? "block" : "none";
        });
        semSection.querySelectorAll("[data-toggle-summary]").forEach((b) => {
          b.textContent = nextExpand ? "🔼 收合重點整理" : "📖 展開重點整理";
          b.classList.toggle("active", nextExpand);
        });
      });
    });

    // 綁定：進入完整教學／馬上刷題／實驗室
    grid.querySelectorAll("[data-open-study]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openUnit(btn.dataset.openStudy, "study");
      });
    });
    grid.querySelectorAll("[data-open-practice]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openUnit(btn.dataset.openPractice, "practice");
      });
    });
    grid.querySelectorAll("[data-open-lab]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openLab(btn.dataset.openLab);
      });
    });
    grid.querySelectorAll(".chapter-card-title").forEach((h3) => {
      h3.style.cursor = "pointer";
      h3.addEventListener("click", () => {
        const card = h3.closest(".chapter-card");
        if (card) openUnit(card.dataset.unitId, "study");
      });
    });
  }

  // ==================== 視圖 2：單元學習與闖關 ====================
  // 產出不重複的實戰例題與完整解法（供各章重點整理使用）
  function buildWorkedExamples(unitId, count = 2) {
    const picked = [];
    const seen = new Set();
    if (!window.QuestionEngine || typeof window.QuestionEngine.generate !== "function") return picked;
    for (let tries = 0; tries < 18 && picked.length < count; tries++) {
      try {
        const q = window.QuestionEngine.generate(unitId);
        if (!q || !q.prompt || seen.has(q.prompt)) continue;
        seen.add(q.prompt);
        const ans = Array.isArray(q.options) && typeof q.answerIndex === "number" ? q.options[q.answerIndex] : "";
        picked.push({
          prompt: q.prompt,
          answer: ans,
          hint: q.hint || "",
          explanation: q.explanation || ""
        });
      } catch (_) {
        break;
      }
    }
    return picked;
  }

  function renderStudyQuickSheet(unit) {
    const quickSheetEl = document.getElementById("studyQuickSheet");
    if (!quickSheetEl || !unit) return;

    const kps = unit.keyPoints || [];
    const traps = unit.traps || [];
    const ex = unit.example || null;
    const extraExamples = buildWorkedExamples(unit.id, 2);

    const conceptsHtml = kps
      .map(
        (kp, idx) => `
        <div class="qs-concept-row">
          <div class="qs-concept-title">重點 ${idx + 1}：${formatMathHTML(kp.title)}</div>
          <div class="qs-concept-desc">${formatMathHTML(kp.desc)}</div>
          <div class="qs-concept-formula">公式／規則：<code>${formatMathHTML(kp.formula)}</code></div>
        </div>
      `
      )
      .join("");

    const classicExHtml = ex
      ? `
        <div class="qs-example-card classic">
          <div class="qs-ex-badge">📘 經典必考例題 1（課本標準解法）</div>
          <div class="qs-ex-q"><strong>題目：</strong>${formatMathHTML(ex.question)}</div>
          <div class="qs-ex-steps">
            ${(ex.steps || []).map((s, i) => `<div class="qs-ex-step"><span class="step-dot">${i + 1}</span><span>${formatMathHTML(s)}</span></div>`).join("")}
          </div>
        </div>
      `
      : "";

    const extraExHtml = extraExamples
      .map(
        (q, i) => `
        <div class="qs-example-card">
          <div class="qs-ex-badge">⚡ 實戰演練例題 ${i + 2}（附完整破題解法）</div>
          <div class="qs-ex-q"><strong>題目：</strong>${formatMathHTML(q.prompt)}</div>
          ${q.hint ? `<div class="qs-ex-hint"><strong>💡 破題思路：</strong>${formatMathHTML(q.hint)}</div>` : ""}
          <div class="qs-ex-ans"><strong>✅ 標準答案：</strong><span>${formatMathHTML(q.answer)}</span></div>
          <div class="qs-ex-sol"><strong>📝 詳細解法：</strong>${formatMathHTML(q.explanation).replace(/\n/g, "<br/>")}</div>
        </div>
      `
      )
      .join("");

    const keyChecklistHtml = kps
      .map((kp) => `<li><strong>${formatMathHTML(kp.title)}</strong> ➔ <code>${formatMathHTML(kp.formula)}</code></li>`)
      .join("");

    const diagram = window.VisualDiagrams ? window.VisualDiagrams.get(unit) : null;
    const diagramHtml = diagram
      ? `
        <div class="qs-section visual-diagram-section">
          <div class="qs-section-title">🖼️ 圖解觀念：${formatMathHTML(diagram.title)}</div>
          <div class="visual-svg-wrap">${diagram.svg}</div>
          <div class="visual-diagram-caption">💡 <strong>看圖 10 秒懂原理：</strong>${formatMathHTML(diagram.caption)}</div>
        </div>
      `
      : "";

    quickSheetEl.innerHTML = `
      <!-- 0. 圖解觀念（不再只背公式，看圖立刻釐清原理！） -->
      ${diagramHtml}

      <!-- 1. 核心觀念與公式詳解 -->
      <div class="qs-section">
        <div class="qs-section-title">① 本章核心觀念與必背公式詳解</div>
        <div class="qs-concepts-list">${conceptsHtml}</div>
      </div>

      <!-- 2. 經典例題與完整逐步解法 -->
      <div class="qs-section">
        <div class="qs-section-title">② 必考例題與完整解法（一步步看懂怎麼算／怎麼答）</div>
        <div class="qs-examples-list">
          ${classicExHtml}
          ${extraExHtml}
        </div>
      </div>

      <!-- 3. 避坑提醒與記憶口訣 -->
      <div class="qs-section qs-two-col">
        <div class="qs-mini-box trap">
          <div class="qs-mini-head">③ 必考避坑提醒（最容易扣分的地方）</div>
          <ul>${traps.map((t) => `<li>${t}</li>`).join("")}</ul>
        </div>
        <div class="qs-mini-box tip">
          <div class="qs-mini-head">🧠 學霸秒殺口訣</div>
          <div class="quick-sheet-mnemonic">${unit.mnemonic || ""}</div>
        </div>
      </div>

      <!-- 4. 本章最終重點整理（知道該章節的重點是什麼） -->
      <div class="qs-final-summary">
        <div class="qs-final-head">🎯 本章最終重點整理：讀完「${unit.chapterLabel}｜${unit.title}」一定要知道的核心重點！</div>
        <div class="qs-final-goal">
          <strong>📌 這一章到底在學什麼？</strong>
          <p>${unit.tagline}</p>
        </div>
        <div class="qs-final-checklist">
          <strong>🔑 考前必背 ${kps.length} 大重點總結（全部看懂就穩拿分）：</strong>
          <ul>${keyChecklistHtml}</ul>
        </div>
        <div class="qs-final-strategy">
          <strong>🏆 考場解題總策略：</strong>
          先套用口訣「<em>${unit.mnemonic || ""}</em>」快速判斷題型，再依序檢查是否有踩到「${traps[0] || "計算與正負號錯誤"}」，最後驗算單位或代回檢查！
        </div>
      </div>
    `;
  }

  function openUnit(unitId, mode = "study") {
    currentUnit = allUnits().find((u) => u.id === unitId);
    if (!currentUnit) return;
    quizSessionCorrect = 0;
    quizSessionTotal = 0;

    document.getElementById("unitBreadcrumb").textContent = `${currentUnit.semLabel} ▸ ${currentUnit.chapterLabel}｜${currentUnit.title}`;
    document.getElementById("studyTags").innerHTML = `
      <span class="chapter-num-badge grade-${currentUnit.grade}">${currentUnit.chapterLabel}</span>
      <span class="grade-pill grade-${currentUnit.grade}">${currentUnit.semLabel}</span>
    `;
    document.getElementById("studyTitle").textContent = `${currentUnit.chapterLabel}：${currentUnit.title}`;
    document.getElementById("studyTagline").textContent = currentUnit.tagline;

    // 考前速讀重點整理（含詳細觀念、3題例題與解法、最終本章重點總結）
    renderStudyQuickSheet(currentUnit);
    const refreshBtn = document.getElementById("refreshSheetExamplesBtn");
    if (refreshBtn) {
      refreshBtn.onclick = () => renderStudyQuickSheet(currentUnit);
    }

    // 同科上一章／下一章導覽
    const sameSubjectUnits = allUnits().filter((u) => u.subject === currentUnit.subject);
    const curIdx = sameSubjectUnits.findIndex((u) => u.id === currentUnit.id);
    const prevBtn = document.getElementById("prevChapterBtn");
    const nextBtn = document.getElementById("nextChapterBtn");
    if (prevBtn) {
      if (curIdx > 0) {
        const prevU = sameSubjectUnits[curIdx - 1];
        prevBtn.style.display = "inline-flex";
        prevBtn.textContent = `← ${prevU.chapterLabel} ${prevU.title}`;
        prevBtn.onclick = () => openUnit(prevU.id, "study");
      } else {
        prevBtn.style.display = "none";
      }
    }
    if (nextBtn) {
      if (curIdx >= 0 && curIdx < sameSubjectUnits.length - 1) {
        const nextU = sameSubjectUnits[curIdx + 1];
        nextBtn.style.display = "inline-flex";
        nextBtn.textContent = `${nextU.chapterLabel} ${nextU.title} →`;
        nextBtn.onclick = () => openUnit(nextU.id, "study");
      } else {
        nextBtn.style.display = "none";
      }
    }

    const labBtn = document.getElementById("openLinkedLabBtn");
    if (currentUnit.labId) {
      labBtn.style.display = "inline-flex";
      labBtn.onclick = () => openLab(currentUnit.labId);
    } else {
      labBtn.style.display = "none";
    }

    document.getElementById("studyKeyPoints").innerHTML = currentUnit.keyPoints
      .map(
        (kp) => `
        <div class="kp-item">
          <strong>${formatMathHTML(kp.title)}</strong>
          <div>${formatMathHTML(kp.desc)}</div>
          <span class="kp-formula">${formatMathHTML(kp.formula)}</span>
        </div>
      `
      )
      .join("");

    document.getElementById("studyTraps").innerHTML = currentUnit.traps.map((t) => `<li>${formatMathHTML(t)}</li>`).join("");
    document.getElementById("studyMnemonic").innerHTML = formatMathHTML(currentUnit.mnemonic);
    document.getElementById("studyExampleBox").innerHTML = `
      <div class="example-q">題目：${formatMathHTML(currentUnit.example.question)}</div>
      ${currentUnit.example.steps.map((s) => `<div class="example-step">${formatMathHTML(s)}</div>`).join("")}
    `;

    updateUnitMasteryCard();
    switchView("unit");
    setUnitMode(mode);
  }

  function updateUnitMasteryCard() {
    if (!currentUnit) return;
    const c = activeProfile().unitCorrect[currentUnit.id] || 0;
    document.getElementById("unitMasteryStars").textContent = getStars(c);
    document.getElementById("unitMasteryText").textContent = `已累積答對 ${c} 題（答對 2 / 5 / 10 題可解鎖 1～3 顆星）`;
  }

  function setUnitMode(mode) {
    document.querySelectorAll(".mode-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.umode === mode);
    });
    document.getElementById("unitStudyPanel").style.display = mode === "study" ? "grid" : "none";
    document.getElementById("unitPracticePanel").style.display = mode === "practice" ? "block" : "none";
    if (mode === "practice") loadNextQuestion();
  }

  function loadNextQuestion() {
    if (!currentUnit) return;
    const p = activeProfile();
    currentQuestion = window.QuestionEngine.generate(currentUnit.id);
    document.getElementById("quizUnitName").textContent = `${currentUnit.semester}｜${currentUnit.title}`;
    document.getElementById("quizComboBanner").textContent = p.combo >= 2 ? `🔥 ${p.combo} 連擊中！` : "";
    document.getElementById("quizSessionCorrect").textContent = quizSessionCorrect;
    document.getElementById("quizSessionTotal").textContent = quizSessionTotal;
    document.getElementById("quizPrompt").innerHTML = formatMathHTML(currentQuestion.prompt).replace(/\n/g, "<br/>");

    document.getElementById("quizHintBox").style.display = "none";
    document.getElementById("quizFeedbackBox").style.display = "none";
    document.getElementById("nextQuestionBtn").style.display = "none";
    document.getElementById("showHintBtn").disabled = false;

    const optsEl = document.getElementById("quizOptions");
    const labels = ["A", "B", "C", "D"];
    optsEl.innerHTML = currentQuestion.options
      .map((opt, i) => `<button class="option-btn" data-idx="${i}"><strong>${labels[i]}.</strong> ${formatMathHTML(opt)}</button>`)
      .join("");
    optsEl.querySelectorAll(".option-btn").forEach((btn) => {
      btn.addEventListener("click", () => handleAnswer(+btn.dataset.idx));
    });
  }

  function handleAnswer(selectedIdx) {
    const p = activeProfile();
    const subj = currentUnit.subject || "math";
    const opts = document.querySelectorAll("#quizOptions .option-btn");
    opts.forEach((b) => (b.disabled = true));

    const isCorrect = selectedIdx === currentQuestion.answerIndex;
    quizSessionTotal += 1;
    p.totalAttempted += 1;
    p.subjectStats[subj].attempted += 1;
    recordAction(`刷題練功：${currentUnit.chapterLabel} ${currentUnit.title}（${isCorrect ? "答對" : "答錯"}）`);
    if (!sessionTelemetry.sentFirstTrial) {
      sessionTelemetry.sentFirstTrial = true;
      notifyAdminActivity("首次試玩刷題", `單元：${currentUnit.semLabel} ${currentUnit.chapterLabel} ${currentUnit.title}`, true);
    } else if (p.totalAttempted % 10 === 0) {
      notifyAdminActivity(`累計作答滿 ${p.totalAttempted} 題`, `剛完成：${currentUnit.title}`, false);
    }

    const fbBox = document.getElementById("quizFeedbackBox");
    fbBox.style.display = "block";
    document.getElementById("nextQuestionBtn").style.display = "inline-flex";

    if (isCorrect) {
      opts[selectedIdx].classList.add("correct");
      quizSessionCorrect += 1;
      p.totalCorrect += 1;
      p.subjectStats[subj].correct += 1;
      p.combo += 1;
      p.maxCombo = Math.max(p.maxCombo, p.combo);
      p.unitCorrect[currentUnit.id] = (p.unitCorrect[currentUnit.id] || 0) + 1;
      const gain = 15 + Math.min(p.combo * 3, 15);
      awardXP(gain);
      fbBox.className = "feedback-box ok";
      fbBox.textContent = `✅ 答對了！獲得 +${gain} XP（連擊 ${p.combo}）\n\n📖 白話詳解：\n${currentQuestion.explanation}`;
    } else {
      opts[selectedIdx].classList.add("wrong");
      opts[currentQuestion.answerIndex].classList.add("correct");
      p.combo = 0;
      p.mistakes.unshift({
        id: Date.now(),
        unitTitle: `${currentUnit.semester}｜${currentUnit.title}`,
        prompt: currentQuestion.prompt,
        correctAnswer: currentQuestion.options[currentQuestion.answerIndex],
        explanation: currentQuestion.explanation
      });
      if (p.mistakes.length > 40) p.mistakes.pop();
      saveStore();
      fbBox.className = "feedback-box err";
      fbBox.textContent = `❌ 差一點點！正確答案是「${currentQuestion.options[currentQuestion.answerIndex]}」\n（已自動收錄到你的 📕 錯題本）\n\n📖 白話詳解：\n${currentQuestion.explanation}`;
    }

    document.getElementById("quizSessionCorrect").textContent = quizSessionCorrect;
    document.getElementById("quizSessionTotal").textContent = quizSessionTotal;
    updateUnitMasteryCard();
  }

  // ==================== 視圖 3：互動實驗室 ====================
  function openLab(labId) {
    switchView("labs");
    recordAction(`開啟互動實驗室：${labId}`);
    if (!sessionTelemetry.sentFirstLab) {
      sessionTelemetry.sentFirstLab = true;
      notifyAdminActivity("試玩互動實驗室", `實驗室代碼：${labId}`, false);
    }
    document.querySelectorAll(".lab-tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.lab === labId);
    });
    window.MathLabs.render(labId, document.getElementById("labStage"));
    const p = activeProfile();
    if (!p.visitedLabs.includes(labId)) {
      p.visitedLabs.push(labId);
      awardXP(20);
      showToast("🔬 探索新實驗室！獲得 +20 XP");
    }
  }

  // ==================== 視圖 4：三科會考＆名校精華 ====================
  function ensureExamOptionsShuffled() {
    (window.EXAM_BANK || []).forEach((ex) => {
      if (ex._shuffled) return;
      const correctText = ex.options[ex.answerIndex];
      const arr = ex.options.slice();
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      ex.options = arr;
      ex.answerIndex = arr.indexOf(correctText);
      ex._shuffled = true;
    });
  }

  function renderExams() {
    ensureExamOptionsShuffled();
    const allEx = window.EXAM_BANK || [];
    const cntMath = allEx.filter((e) => (e.subject || "math") === "math").length;
    const cntEng = allEx.filter((e) => e.subject === "english").length;
    const cntSci = allEx.filter((e) => e.subject === "science").length;
    const cntFamous = allEx.filter((e) => e.isFamousSchool).length;
    const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setTxt("exCountAll", allEx.length);
    setTxt("exCountMath", cntMath);
    setTxt("exCountEng", cntEng);
    setTxt("exCountSci", cntSci);
    setTxt("exCountFamous", cntFamous);

    const p = activeProfile();
    const listEl = document.getElementById("examList");
    const items = allEx.filter((e) => {
      const sub = e.subject || "math";
      if (currentExamSub !== "all" && sub !== currentExamSub) return false;
      if (currentExamFilter === "famous") return Boolean(e.isFamousSchool);
      if (currentExamFilter === "cap") return !e.isFamousSchool;
      if (currentExamFilter === "g7" || currentExamFilter === "g8" || currentExamFilter === "g9") {
        return (e.semesterKey || "").startsWith(currentExamFilter);
      }
      return true;
    });

    if (!items.length) {
      listEl.innerHTML = `<div class="card"><p style="margin:0;">目前篩選條件下尚無題目，請切換其他科目或年級檢視！</p></div>`;
      return;
    }

    const labels = ["A", "B", "C", "D"];
    listEl.innerHTML = items
      .map((ex) => {
        const solved = p.solvedExams.includes(ex.id);
        return `
          <article class="exam-card" id="card-${ex.id}">
            <div class="exam-meta">
              <span class="grade-pill grade-${ex.semesterKey.slice(0, 2)}">${ex.semesterLabel}</span>
              <span class="exam-source">${ex.isFamousSchool ? "🏫 " : ""}${ex.source}</span>
              <span style="font-weight:700;color:#475569;">考點：${formatMathHTML(ex.topic)}</span>
              <span style="color:#f59e0b;font-weight:800;">${ex.difficulty}</span>
              ${solved ? `<span style="color:#16a34a;font-weight:800;">✅ 已破關</span>` : ""}
            </div>
            <div class="exam-skill-note">🎯 當年級必備招式：${formatMathHTML(ex.gradeLevelSkill)}</div>
            <div class="quiz-prompt" style="font-size:18px;margin-bottom:14px;">${formatMathHTML(ex.prompt).replace(/\n/g, "<br/>")}</div>
            <div class="quiz-options">
              ${ex.options
                .map((opt, idx) => `<button class="option-btn exam-opt" data-exid="${ex.id}" data-idx="${idx}"><strong>${labels[idx]}.</strong> ${formatMathHTML(opt)}</button>`)
                .join("")}
            </div>
            <button class="btn btn-accent exam-tutor-btn" data-exid="${ex.id}" data-step="0">🧠 不會做？啟動第 1 步家教引導</button>
            <div class="feedback-box" id="exfb-${ex.id}" style="display:none;"></div>
            <div class="tutor-box" id="extutor-${ex.id}" style="display:none;"></div>
          </article>
        `;
      })
      .join("");

    listEl.querySelectorAll(".exam-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        const exId = btn.dataset.exid;
        const idx = +btn.dataset.idx;
        const ex = window.EXAM_BANK.find((x) => x.id === exId);
        const sub = ex.subject || "math";
        const card = document.getElementById(`card-${exId}`);
        const btns = card.querySelectorAll(".exam-opt");
        btns.forEach((b) => (b.disabled = true));

        const fb = document.getElementById(`exfb-${exId}`);
        fb.style.display = "block";
        const prof = activeProfile();
        prof.totalAttempted += 1;
        prof.subjectStats[sub].attempted += 1;
        recordAction(`會考＆名校：${ex.source}（${idx === ex.answerIndex ? "答對" : "答錯"}）`);
        if (!sessionTelemetry.sentFirstTrial) {
          sessionTelemetry.sentFirstTrial = true;
          notifyAdminActivity("首次試玩會考＆名校真題", `試題來源：${ex.source}｜考點：${ex.topic}`, true);
        }

        if (idx === ex.answerIndex) {
          btns[idx].classList.add("correct");
          prof.totalCorrect += 1;
          prof.subjectStats[sub].correct += 1;
          const first = !prof.solvedExams.includes(exId);
          if (first) prof.solvedExams.push(exId);
          const xp = first ? 30 : 10;
          awardXP(xp);
          fb.className = "feedback-box ok";
          fb.textContent = `🎉 破關成功！「${ex.source}」獲得 +${xp} XP！`;
        } else {
          btns[idx].classList.add("wrong");
          btns[ex.answerIndex].classList.add("correct");
          prof.mistakes.unshift({
            id: Date.now(),
            unitTitle: `${ex.semesterLabel}｜${ex.topic}`,
            prompt: ex.prompt,
            correctAnswer: ex.options[ex.answerIndex],
            explanation: ex.tutorStages.map((s) => `${s.title}\n${s.content}`).join("\n\n")
          });
          saveStore();
          fb.className = "feedback-box err";
          fb.textContent = `❌ 沒關係！已自動加入錯題本，快點上方「啟動家教引導」看白話拆解！`;
        }
      });
    });

    listEl.querySelectorAll(".exam-tutor-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const exId = btn.dataset.exid;
        const step = +btn.dataset.step;
        const ex = window.EXAM_BANK.find((x) => x.id === exId);
        const box = document.getElementById(`extutor-${exId}`);
        box.style.display = "block";
        const nextStep = Math.min(ex.tutorStages.length, step + 1);
        btn.dataset.step = nextStep;
        box.innerHTML =
          `<div style="font-weight:800;color:#92400e;">👨‍🏫 專屬家教引導（用${ex.semesterLabel}學過的招式帶你懂）：</div>` +
          ex.tutorStages.slice(0, nextStep).map((st) => `<div class="tutor-stage"><strong>${formatMathHTML(st.title)}</strong>${formatMathHTML(st.content).replace(/\n/g, "<br/>")}</div>`).join("");
        if (nextStep < ex.tutorStages.length) btn.textContent = `🧠 繼續看第 ${nextStep + 1} 步拆解 ➔`;
        else { btn.textContent = "✅ 全部 3 步驟觀念已展開"; btn.disabled = true; }
      });
    });
  }

  // ==================== 視圖 5：12 大分學期／分科魔王 ====================
  function renderBossCatalog() {
    document.getElementById("bossSetup").style.display = "block";
    document.getElementById("bossArena").style.display = "none";
    document.getElementById("bossResult").style.display = "none";

    const p = activeProfile();
    const grid = document.getElementById("bossCardsGrid");
    grid.innerHTML = window.BOSS_CATALOG.map((b) => {
      const best = p.bossRecords[b.id] || 0;
      return `
        <div class="boss-card">
          <div>
            <div class="boss-card-head">
              <span class="boss-icon-lg">${b.icon}</span>
              <span class="boss-mult-pill">XP ×${b.xpMultiplier}</span>
            </div>
            <div style="margin:6px 0 4px;">
              <span class="grade-pill grade-${b.id.includes("elem") ? "elem" : b.id.includes("g7") ? "g7" : b.id.includes("g8") ? "g8" : "g9"}">${b.semesterLabel}</span>
            </div>
            <h3 style="margin:6px 0;">${b.name}</h3>
            <p class="muted-text" style="margin-bottom:10px;">${b.desc}</p>
            <div class="boss-meta-row">
              <span>❤️ HP ${b.hp}</span>
              <span>⭐ 每題 ${b.basePoints} 分起</span>
            </div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid #f1f5f9;">
            <span class="muted-text">最高：<strong>${best}</strong> 分</span>
            <button class="btn btn-accent start-boss-btn" data-boss-id="${b.id}">⚔️ 挑戰</button>
          </div>
        </div>
      `;
    }).join("");

    grid.querySelectorAll(".start-boss-btn").forEach((btn) => {
      btn.addEventListener("click", () => startBoss(btn.dataset.bossId));
    });
  }

  function startBoss(bossId) {
    const boss = window.BOSS_CATALOG.find((b) => b.id === bossId) || window.BOSS_CATALOG[1];
    bossState = { boss, timeLeft: 60, hp: boss.hp, score: 0, correct: 0, streak: 0, q: null };
    document.getElementById("bossSetup").style.display = "none";
    document.getElementById("bossResult").style.display = "none";
    document.getElementById("bossArena").style.display = "block";
    document.getElementById("bossActiveTitle").textContent = `${boss.icon} ${boss.name}`;
    document.getElementById("bossHpMax").textContent = boss.hp;
    loadBossQuestion();

    clearInterval(bossTimerId);
    bossTimerId = setInterval(() => {
      bossState.timeLeft -= 1;
      document.getElementById("bossTimeLeft").textContent = bossState.timeLeft;
      if (bossState.timeLeft <= 0) finishBoss(false);
    }, 1000);
  }

  function loadBossQuestion() {
    bossState.q = window.QuestionEngine.generateByUnitIds(bossState.boss.unitIds);
    document.getElementById("bossTimeLeft").textContent = bossState.timeLeft;
    document.getElementById("bossHpText").textContent = bossState.hp;
    document.getElementById("bossHpFill").style.width = `${Math.round((bossState.hp / bossState.boss.hp) * 100)}%`;
    document.getElementById("bossScore").textContent = bossState.score;
    document.getElementById("bossPrompt").innerHTML = `${formatMathHTML(`【${bossState.q.unitTitle}】`)}<br/>${formatMathHTML(bossState.q.prompt).replace(/\n/g, "<br/>")}`;
    document.getElementById("bossFeedback").style.display = "none";

    const optsEl = document.getElementById("bossOptions");
    const labels = ["A", "B", "C", "D"];
    optsEl.innerHTML = bossState.q.options
      .map((o, i) => `<button class="option-btn" data-idx="${i}"><strong>${labels[i]}.</strong> ${formatMathHTML(o)}</button>`)
      .join("");
    optsEl.querySelectorAll(".option-btn").forEach((btn) => {
      btn.addEventListener("click", () => answerBoss(+btn.dataset.idx));
    });
  }

  function answerBoss(idx) {
    const ok = idx === bossState.q.answerIndex;
    const fb = document.getElementById("bossFeedback");
    fb.style.display = "block";
    const p = activeProfile();
    p.totalAttempted += 1;

    if (ok) {
      p.totalCorrect += 1;
      bossState.correct += 1;
      bossState.streak += 1;
      const dmg = Math.min(35, 16 + bossState.streak * 3);
      bossState.hp = Math.max(0, bossState.hp - dmg);
      const pts = Math.round(bossState.boss.basePoints + bossState.streak * 5);
      bossState.score += pts;
      fb.className = "feedback-box ok";
      fb.textContent = `💥 命中 ${bossState.boss.name}！傷害 -${dmg} HP，得分 +${pts}（${bossState.streak} 連擊）`;
      if (bossState.hp <= 0) { finishBoss(true); return; }
    } else {
      bossState.streak = 0;
      fb.className = "feedback-box err";
      fb.textContent = `🛡️ 被魔王擋下！正解：${bossState.q.options[bossState.q.answerIndex]}`;
    }
    setTimeout(() => {
      if (bossState && bossState.timeLeft > 0 && bossState.hp > 0) loadBossQuestion();
    }, 520);
  }

  function finishBoss(defeated) {
    clearInterval(bossTimerId);
    document.getElementById("bossArena").style.display = "none";
    document.getElementById("bossResult").style.display = "block";

    const p = activeProfile();
    const bonus = defeated ? 40 : 0;
    const finalScore = bossState.score + bonus;
    const xpGain = Math.max(20, Math.round((finalScore / 2) * bossState.boss.xpMultiplier));

    if (finalScore > p.bossBestScore) p.bossBestScore = finalScore;
    if (finalScore > (p.bossRecords[bossState.boss.id] || 0)) p.bossRecords[bossState.boss.id] = finalScore;
    awardXP(xpGain);

    document.getElementById("bossResultTitle").textContent = defeated
      ? `🏆 成功擊敗 ${bossState.boss.icon} ${bossState.boss.name}！！`
      : `⏱️ 時間到！挑戰 ${bossState.boss.name} 結束！`;
    document.getElementById("bossResultSummary").textContent =
      `本場答對 ${bossState.correct} 題，得分 ${finalScore} 分，套用 ×${bossState.boss.xpMultiplier} 倍率獲得 +${xpGain} XP（提示：想衝「每週大神榜」請到「🏁 每週競賽區」挑戰最高分！）`;
    recordAction(`完成魔王挑戰：${bossState.boss.name}（${finalScore} 分）`);
    notifyAdminActivity("完成魔王挑戰", `魔王：${bossState.boss.name}｜答對 ${bossState.correct} 題｜得分 ${finalScore} 分`, true);
  }

  // ==================== 視圖 4.2：國中三年第 1・2・3 次段考範圍模擬考 ====================
  let mockSem = "g7_1";
  let mockNum = 1;
  let mockSub = "math";
  let mockState = null;
  let mockTimerId = null;

  function getMockConfig(semKey, examNum, subKey) {
    const semObj = (window.MIDTERM_CATALOG || {})[semKey];
    if (!semObj) return null;
    const examObj = semObj.exams[examNum];
    if (!examObj) return null;

    if (subKey === "all") {
      const subs = ["math", "english", "science"].filter((s) => examObj[s]);
      const unitIds = [];
      const scopes = [];
      const subLabels = { math: "📐 數學", english: "🔤 英文", science: "🧪 理化" };
      subs.forEach((s) => {
        unitIds.push(...examObj[s].unitIds);
        scopes.push(`${subLabels[s]}：${examObj[s].scopeText}`);
      });
      return {
        semKey,
        semLabel: semObj.label,
        examNum,
        examName: examObj.name,
        period: examObj.period,
        subKey,
        subLabel: subs.length === 3 ? "🌟 數學＋英文＋理化 三科全真模擬" : "🌟 數學＋英文 綜合模擬（國一尚無理化）",
        unitIds,
        scopes
      };
    }

    const cfg = examObj[subKey];
    const subNames = { math: "📐 數學", english: "🔤 英文", science: "🧪 理化" };
    if (!cfg) {
      return {
        semKey,
        semLabel: semObj.label,
        examNum,
        examName: examObj.name,
        period: examObj.period,
        subKey,
        subLabel: subNames[subKey],
        unavailable: true,
        unitIds: [],
        scopes: []
      };
    }
    return {
      semKey,
      semLabel: semObj.label,
      examNum,
      examName: examObj.name,
      period: examObj.period,
      subKey,
      subLabel: subNames[subKey],
      unitIds: cfg.unitIds,
      scopes: [`${subNames[subKey]}：${cfg.scopeText}`]
    };
  }

  function renderMockLobby() {
    clearInterval(mockTimerId);
    document.getElementById("mockLobby").style.display = "block";
    document.getElementById("mockArena").style.display = "none";
    document.getElementById("mockResult").style.display = "none";

    const cfg = getMockConfig(mockSem, mockNum, mockSub);
    const box = document.getElementById("mockScopeCard");
    if (!cfg || !box) return;

    if (cfg.unavailable) {
      box.innerHTML = `
        <h3 style="margin:0 0 8px;">ℹ️ ${cfg.semLabel}・${cfg.examName} 無獨立「${cfg.subLabel}」科目</h3>
        <p class="muted-text" style="margin:0;">依台灣 108 課綱，理化從 <strong>國二上（八上）</strong> 才正式授課！請切換「📐 數學」、「🔤 英文」或「🌟 三科全真綜合模擬」，或切換至國二／國三年級。</p>
      `;
      return;
    }

    const units = allUnits();
    const pillsHtml = cfg.unitIds
      .map((uid) => {
        const u = units.find((x) => x.id === uid);
        return u
          ? `<button type="button" class="chapter-jump-pill mock-study-jump" data-uid="${u.id}"><strong>${u.chapterLabel}</strong> ${u.title}</button>`
          : "";
      })
      .join("");

    // 計算範圍內可對應的名校真題數
    const matchingRealCnt = (window.EXAM_BANK || []).filter((ex) => {
      if (ex.semesterKey !== cfg.semKey) return false;
      if (cfg.subKey !== "all" && (ex.subject || "math") !== cfg.subKey) return false;
      return true;
    }).length;

    box.innerHTML = `
      <div class="pk-header" style="margin-bottom:12px;">
        <div>
          <span class="grade-pill grade-${cfg.semKey.slice(0, 2)}">${cfg.semLabel}</span>
          <span class="semester-range-badge" style="background:#e0f2fe;color:#0369a1;border-color:#7dd3fc;">${cfg.examName}（${cfg.period}）</span>
          <h3 style="margin:8px 0 4px;font-size:20px;">${cfg.semLabel} ${cfg.examName} ── ${cfg.subLabel}</h3>
        </div>
        <button type="button" class="btn btn-primary" id="startMockExamBtn" style="padding:12px 22px;font-size:15px;">🚀 開始 15 題段考模擬考</button>
      </div>
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:12px 14px;margin-bottom:12px;">
        <div style="font-weight:900;color:#0f172a;margin-bottom:6px;">📌 本次段考官方標準範圍：</div>
        <ul style="margin:0;padding-left:18px;font-size:13.5px;color:#334155;line-height:1.7;">
          ${cfg.scopes.map((s) => `<li>${formatMathHTML(s)}</li>`).join("")}
        </ul>
      </div>
      <div style="margin-bottom:10px;">
        <div style="font-size:12.5px;font-weight:800;color:#475569;margin-bottom:6px;">📚 涵蓋課本章節（考前可先點章節複習圖解重點）：</div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">${pillsHtml}</div>
      </div>
      <div class="muted-text" style="font-size:12.5px;">✨ 出題模式：15 題全真隨機組卷（滿分 100 分，結合動態變形題${matchingRealCnt ? ` ＋ 本學期 ${matchingRealCnt} 題會考＆明星國中真題庫` : ""}），每次開考題目皆不同！</div>
    `;

    box.querySelector("#startMockExamBtn").addEventListener("click", () => startMockExam(cfg));
    box.querySelectorAll(".mock-study-jump").forEach((btn) => {
      btn.addEventListener("click", () => openUnit(btn.dataset.uid, "study"));
    });
  }

  function startMockExam(cfg) {
    const units = allUnits();
    const totalQ = 15;
    const questions = [];
    const seenPrompts = new Set();

    // 1. 若為第一次段考或該學期有對應名校真題，最多穿插 4 題同範圍真題增加臨場感
    const realPool = (window.EXAM_BANK || []).filter((ex) => {
      if (ex.semesterKey !== cfg.semKey) return false;
      if (cfg.subKey !== "all" && (ex.subject || "math") !== cfg.subKey) return false;
      return true;
    });
    const shuffledReal = [...realPool].sort(() => Math.random() - 0.5).slice(0, Math.min(4, realPool.length));
    shuffledReal.forEach((ex) => {
      if (seenPrompts.has(ex.prompt)) return;
      seenPrompts.add(ex.prompt);
      questions.push({
        unitId: cfg.unitIds[0],
        unitTitle: `${ex.source}｜${ex.topic}`,
        subject: ex.subject || "math",
        prompt: ex.prompt,
        options: ex.options,
        answerIndex: ex.answerIndex,
        explanation: (ex.tutorStages || []).map((s) => `${s.title}：${s.content}`).join("\n")
      });
    });

    // 2. 其餘題目均勻從本次段考範圍的 unitIds 動態出題
    let guard = 0;
    while (questions.length < totalQ && guard < 120) {
      guard++;
      const uid = cfg.unitIds[questions.length % cfg.unitIds.length];
      const u = units.find((x) => x.id === uid);
      try {
        const q = window.QuestionEngine.generate(uid);
        if (!q || !q.prompt) continue;
        if (seenPrompts.has(q.prompt) && guard < 60) continue;
        seenPrompts.add(q.prompt);
        questions.push({
          unitId: uid,
          unitTitle: u ? `${u.chapterLabel}｜${u.title}` : uid,
          subject: u ? u.subject : "math",
          prompt: q.prompt,
          options: q.options,
          answerIndex: q.answerIndex,
          explanation: q.explanation || q.hint || ""
        });
      } catch (_) {}
    }

    // 打亂題目順序
    questions.sort(() => Math.random() - 0.5);

    mockState = {
      cfg,
      questions,
      idx: 0,
      correct: 0,
      seconds: 0,
      records: []
    };

    document.getElementById("mockLobby").style.display = "none";
    document.getElementById("mockResult").style.display = "none";
    document.getElementById("mockArena").style.display = "block";
    document.getElementById("mockHeaderBadge").textContent = `📝 ${cfg.semLabel} ${cfg.examName}｜${cfg.subLabel}`;

    clearInterval(mockTimerId);
    mockTimerId = setInterval(() => {
      if (!mockState) return;
      mockState.seconds += 1;
      const mm = String(Math.floor(mockState.seconds / 60)).padStart(2, "0");
      const ss = String(mockState.seconds % 60).padStart(2, "0");
      document.getElementById("mockElapsedText").textContent = `${mm}:${ss}`;
    }, 1000);

    recordAction(`開始段考模擬考：${cfg.semLabel} ${cfg.examName} (${cfg.subLabel})`);
    renderMockQuestion();
  }

  function renderMockQuestion() {
    if (!mockState) return;
    const total = mockState.questions.length;
    const q = mockState.questions[mockState.idx];
    document.getElementById("mockProgressText").textContent = `${mockState.idx + 1} / ${total}`;
    document.getElementById("mockProgressBar").style.width = `${Math.round(((mockState.idx + 1) / total) * 100)}%`;
    document.getElementById("mockPrompt").innerHTML = `${formatMathHTML(`【${q.unitTitle}】`)}<br/>${formatMathHTML(q.prompt).replace(/\n/g, "<br/>")}`;
    document.getElementById("mockFeedback").style.display = "none";
    document.getElementById("nextMockBtn").style.display = "none";

    const labels = ["A", "B", "C", "D"];
    const optsEl = document.getElementById("mockOptions");
    optsEl.innerHTML = q.options
      .map((o, i) => `<button class="option-btn" data-idx="${i}"><strong>${labels[i]}.</strong> ${formatMathHTML(o)}</button>`)
      .join("");
    optsEl.querySelectorAll(".option-btn").forEach((btn) => {
      btn.addEventListener("click", () => answerMockQuestion(+btn.dataset.idx));
    });
  }

  function answerMockQuestion(selectedIdx) {
    if (!mockState) return;
    const q = mockState.questions[mockState.idx];
    const btns = document.querySelectorAll("#mockOptions .option-btn");
    btns.forEach((b) => (b.disabled = true));

    const isOk = selectedIdx === q.answerIndex;
    const p = activeProfile();
    p.totalAttempted += 1;
    if (p.subjectStats[q.subject]) p.subjectStats[q.subject].attempted += 1;

    const fb = document.getElementById("mockFeedback");
    fb.style.display = "block";
    if (isOk) {
      btns[selectedIdx].classList.add("correct");
      mockState.correct += 1;
      p.totalCorrect += 1;
      if (p.subjectStats[q.subject]) p.subjectStats[q.subject].correct += 1;
      fb.className = "feedback-box ok";
      fb.innerHTML = `✅ 答對了！<br/>${formatMathHTML(q.explanation).replace(/\n/g, "<br/>")}`;
    } else {
      btns[selectedIdx].classList.add("wrong");
      btns[q.answerIndex].classList.add("correct");
      p.mistakes.unshift({
        id: Date.now() + mockState.idx,
        unitTitle: `段考模擬｜${q.unitTitle}`,
        prompt: q.prompt,
        correctAnswer: q.options[q.answerIndex],
        explanation: q.explanation
      });
      fb.className = "feedback-box err";
      fb.innerHTML = `❌ 答錯了！正確答案是 <strong>${formatMathHTML(q.options[q.answerIndex])}</strong>（已收入錯題本）<br/>${formatMathHTML(q.explanation).replace(/\n/g, "<br/>")}`;
    }
    saveStore();

    mockState.records.push({
      q,
      selectedIdx,
      isOk
    });

    const nextBtn = document.getElementById("nextMockBtn");
    nextBtn.style.display = "inline-flex";
    nextBtn.textContent = mockState.idx + 1 >= mockState.questions.length ? "📊 交卷看成績與弱點診斷 ➔" : "下一題 ➔";
  }

  function finishMockExam() {
    clearInterval(mockTimerId);
    if (!mockState) return;
    const { cfg, questions, correct, seconds, records } = mockState;
    const score = Math.round((correct / questions.length) * 100);
    const xpGain = Math.max(20, Math.round(score / 2));
    awardXP(xpGain);

    let tier = "C（待加強，快先看重點圖解！）";
    if (score >= 93) tier = "🏆 A++（精熟滿級分水準！）";
    else if (score >= 85) tier = "🌟 A+（表現超亮眼！）";
    else if (score >= 75) tier = "✨ A（穩健精熟！）";
    else if (score >= 65) tier = "👍 B++（基礎穩固，再補幾個陷阱就上 A！）";
    else if (score >= 50) tier = "📘 B（再複習一次錯題會進步很快！）";

    document.getElementById("mockArena").style.display = "none";
    document.getElementById("mockResult").style.display = "block";
    document.getElementById("mockResultTitle").textContent = `${cfg.semLabel} ${cfg.examName}｜${cfg.subLabel}`;
    document.getElementById("mockFinalScoreHero").textContent = `${score} 分 / 100 分`;
    document.getElementById("mockGradeTierBadge").textContent = tier;
    document.getElementById("mockResultSummary").textContent =
      `共答對 ${correct} / ${questions.length} 題｜耗時 ${Math.floor(seconds / 60)} 分 ${seconds % 60} 秒｜獲得個人升級經驗 +${xpGain} XP`;

    // 各章節弱點診斷
    const byUnit = new Map();
    records.forEach((r) => {
      const k = r.q.unitId;
      if (!byUnit.has(k)) byUnit.set(k, { unitId: k, title: r.q.unitTitle, ok: 0, total: 0 });
      const item = byUnit.get(k);
      item.total += 1;
      if (r.isOk) item.ok += 1;
    });
    const weakHtml = Array.from(byUnit.values())
      .map((u) => {
        const pct = Math.round((u.ok / u.total) * 100);
        const color = pct >= 80 ? "#16a34a" : pct >= 50 ? "#d97706" : "#dc2626";
        return `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:8px 12px;background:#f8fafc;border-radius:10px;border-left:4px solid ${color};margin-bottom:6px;flex-wrap:wrap;">
            <div><strong>${u.title}</strong> <span style="color:${color};font-weight:800;">（${u.ok}/${u.total} 題，${pct}%）</span></div>
            <button type="button" class="btn btn-ghost btn-sm mock-remedy-btn" data-uid="${u.unitId}">📖 去複習這章圖解重點</button>
          </div>
        `;
      })
      .join("");
    document.getElementById("mockWeaknessBox").innerHTML = `<h3 style="margin:0 0 8px;">📊 本次段考各章節弱點診斷</h3>${weakHtml}`;
    document.querySelectorAll(".mock-remedy-btn").forEach((b) => {
      b.addEventListener("click", () => openUnit(b.dataset.uid, "study"));
    });

    // 逐題詳解
    document.getElementById("mockReviewList").innerHTML = records
      .map(
        (r, i) => `
        <div class="mistake-item" style="border-left:4px solid ${r.isOk ? "#22c55e" : "#ef4444"};">
          <div style="font-weight:800;margin-bottom:4px;">第 ${i + 1} 題 ${r.isOk ? "✅ 答對" : "❌ 答錯"} ｜ ${formatMathHTML(r.q.unitTitle)}</div>
          <div style="margin-bottom:6px;">${formatMathHTML(r.q.prompt).replace(/\n/g, "<br/>")}</div>
          <div style="font-size:13px;color:#15803d;font-weight:800;">正確答案：${formatMathHTML(r.q.options[r.q.answerIndex])}${!r.isOk ? `（你選了：${formatMathHTML(r.q.options[r.selectedIdx])}）` : ""}</div>
          <div style="font-size:12.5px;color:#475569;margin-top:4px;line-height:1.55;">${formatMathHTML(r.q.explanation).replace(/\n/g, "<br/>")}</div>
        </div>
      `
      )
      .join("");

    recordAction(`完成段考模擬考：${cfg.semLabel} ${cfg.examName} (${cfg.subLabel}) ${score} 分`);
    notifyAdminActivity("完成段考模擬考", `${cfg.semLabel} ${cfg.examName}｜${cfg.subLabel}｜得分 ${score}/100 分（答對 ${correct}/${questions.length} 題）`, true);
  }

  // ==================== 視圖 4.5：每週三科綜合競賽區（取最高分不累加） ====================
  let contestState = null;

  function renderContestLobby() {
    const p = activeProfile();
    const wk = getWeekKey();
    if (p.weekKey !== wk) {
      p.weeklyBestScore = 0;
      p.weeklyAttempts = [];
      p.weekKey = wk;
      saveStore();
    }
    document.getElementById("contestLobby").style.display = "block";
    document.getElementById("contestArena").style.display = "none";
    document.getElementById("contestResult").style.display = "none";

    document.getElementById("contestWeekLabel").textContent = `賽季 ${wk}`;
    document.getElementById("contestMyBestScore").textContent = `${p.weeklyBestScore || 0} 分`;
    const cnt = (p.weeklyAttempts || []).length;
    document.getElementById("contestAttemptCount").textContent = cnt
      ? `本週已測驗 ${cnt} 次（採最高分）`
      : "本週尚未測驗，快來首戰衝榜！";

    const histEl = document.getElementById("contestHistoryWrap");
    if (!cnt) {
      histEl.innerHTML = `<span class="muted-text" style="font-size:13px;">尚無本週測驗紀錄。完成一次三科 20 題測驗後，分數將自動登錄於此！</span>`;
    } else {
      histEl.innerHTML = p.weeklyAttempts
        .map(
          (a, i) => `
          <span class="contest-chip ${a.improved ? "record" : ""}">
            第${i + 1}次（${a.tierLabel}）：<strong>${a.score}分</strong>
            ${a.improved ? "🏆破紀錄" : "未計分"}
          </span>`
        )
        .join("");
    }
  }

  function pickUnitsForContest(tier) {
    const all = allUnits();
    const mathPool = all.filter((u) => {
      if (u.subject !== "math") return false;
      if (tier === "g7") return u.grade === "elem" || u.grade === "g7";
      if (tier === "g8") return u.grade === "g7" || u.grade === "g8";
      return true;
    });
    const engPool = all.filter((u) => {
      if (u.subject !== "english") return false;
      if (tier === "g7") return u.grade === "elem" || u.grade === "g7";
      if (tier === "g8") return u.grade === "g7" || u.grade === "g8";
      return true;
    });
    const sciPool = all.filter((u) => {
      if (u.subject !== "science") return false;
      if (tier === "g7") return u.grade === "g8"; // 國一組先挑戰國二上基礎生活自然理化
      if (tier === "g8") return u.grade === "g8";
      return true;
    });

    const sampleN = (pool, n) => {
      const out = [];
      for (let i = 0; i < n; i++) {
        const u = pool[Math.floor(Math.random() * pool.length)];
        const q = window.QuestionEngine.generate(u.id);
        out.push({
          ...q,
          subject: u.subject,
          unitTitle: u.title
        });
      }
      return out;
    };

    // 數學 7 題 ＋ 英文 7 題 ＋ 理化 6 題 ＝ 共 20 題（每題 5 分，滿分 100 分）
    const questions = [
      ...sampleN(mathPool, 7),
      ...sampleN(engPool, 7),
      ...sampleN(sciPool, 6)
    ];
    for (let i = questions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [questions[i], questions[j]] = [questions[j], questions[i]];
    }
    return questions;
  }

  function startContest(tier) {
    const tierNames = { g7: "國一組", g8: "國二組", g9: "國三會考組" };
    contestState = {
      tier,
      tierLabel: tierNames[tier] || "綜合組",
      questions: pickUnitsForContest(tier),
      index: 0,
      score: 0,
      mathCorrect: 0,
      engCorrect: 0,
      sciCorrect: 0,
      answered: false
    };
    document.getElementById("contestLobby").style.display = "none";
    document.getElementById("contestResult").style.display = "none";
    document.getElementById("contestArena").style.display = "block";
    document.getElementById("contestTierBadge").textContent = `🏁 ${contestState.tierLabel}三科競賽`;
    renderContestQuestion();
  }

  function renderContestQuestion() {
    const q = contestState.questions[contestState.index];
    contestState.answered = false;
    const subNames = { math: "📐 數學（+5分）", english: "🔤 英文（+5分）", science: "🧪 理化（+5分）" };
    document.getElementById("contestSubBadge").textContent = subNames[q.subject] || "📐 數學";
    document.getElementById("contestProgressNum").textContent = contestState.index + 1;
    document.getElementById("contestLiveScore").textContent = contestState.score;
    document.getElementById("contestProgressBar").style.width = `${((contestState.index + 1) / contestState.questions.length) * 100}%`;

    document.getElementById("contestPrompt").innerHTML = `${formatMathHTML(`【${q.unitTitle}】`)}<br/>${formatMathHTML(q.prompt).replace(/\n/g, "<br/>")}`;
    document.getElementById("contestFeedback").style.display = "none";
    document.getElementById("nextContestBtn").style.display = "none";

    const optsEl = document.getElementById("contestOptions");
    const labels = ["A", "B", "C", "D"];
    optsEl.innerHTML = q.options
      .map((o, i) => `<button class="option-btn" data-idx="${i}"><strong>${labels[i]}.</strong> ${formatMathHTML(o)}</button>`)
      .join("");
    optsEl.querySelectorAll(".option-btn").forEach((btn) => {
      btn.addEventListener("click", () => answerContest(+btn.dataset.idx));
    });
  }

  function answerContest(idx) {
    if (contestState.answered) return;
    contestState.answered = true;
    const q = contestState.questions[contestState.index];
    const ok = idx === q.answerIndex;
    const btns = document.querySelectorAll("#contestOptions .option-btn");
    btns.forEach((b) => (b.disabled = true));

    const p = activeProfile();
    p.totalAttempted += 1;
    p.subjectStats[q.subject].attempted += 1;

    const fb = document.getElementById("contestFeedback");
    fb.style.display = "block";

    if (ok) {
      btns[idx].classList.add("correct");
      contestState.score += 5;
      if (q.subject === "math") contestState.mathCorrect += 1;
      if (q.subject === "english") contestState.engCorrect += 1;
      if (q.subject === "science") contestState.sciCorrect += 1;
      p.totalCorrect += 1;
      p.subjectStats[q.subject].correct += 1;
      document.getElementById("contestLiveScore").textContent = contestState.score;
      fb.className = "feedback-box ok";
      fb.textContent = `✅ 答對了！本場競賽 +5 分（目前 ${contestState.score} / 100 分）\n📖 解析：${q.explanation}`;
    } else {
      btns[idx].classList.add("wrong");
      btns[q.answerIndex].classList.add("correct");
      p.mistakes.unshift({
        id: Date.now() + Math.random(),
        unitTitle: `競賽｜${q.unitTitle}`,
        prompt: q.prompt,
        correctAnswer: q.options[q.answerIndex],
        explanation: q.explanation
      });
      if (p.mistakes.length > 40) p.mistakes.pop();
      fb.className = "feedback-box err";
      fb.textContent = `❌ 答錯了！正確答案是「${q.options[q.answerIndex]}」（已收錄至錯題本）\n📖 解析：${q.explanation}`;
    }
    saveStore();

    const nextBtn = document.getElementById("nextContestBtn");
    nextBtn.style.display = "inline-flex";
    nextBtn.textContent = contestState.index + 1 >= contestState.questions.length ? "🏁 交卷看本週大神榜積分 ➔" : "下一題 ➔";
  }

  function finishContest() {
    document.getElementById("contestArena").style.display = "none";
    document.getElementById("contestResult").style.display = "block";

    const p = activeProfile();
    const wk = getWeekKey();
    if (p.weekKey !== wk) {
      p.weeklyBestScore = 0;
      p.weeklyAttempts = [];
      p.weekKey = wk;
    }

    const finalScore = contestState.score;
    const prevBest = p.weeklyBestScore || 0;
    const improved = finalScore > prevBest;
    if (improved) {
      p.weeklyBestScore = finalScore;
    }

    p.weeklyAttempts.push({
      score: finalScore,
      mathScore: contestState.mathCorrect * 5,
      engScore: contestState.engCorrect * 5,
      sciScore: contestState.sciCorrect * 5,
      tierLabel: contestState.tierLabel,
      time: new Date().toLocaleTimeString("zh-TW", { hour: "2-digit", minute: "2-digit" }),
      improved
    });

    // 給予個人升級 XP 獎勵（不影響大神榜最高分！）
    const xpBonus = Math.max(15, Math.round(finalScore / 2));
    awardXP(xpBonus);

    document.getElementById("contestResultTitle").textContent = improved
      ? `🎉 恭喜刷新本週三科競賽最高紀錄！`
      : `🏁 本場三科競賽完成！`;
    document.getElementById("contestFinalScoreHero").textContent = `${finalScore} 分 / 100 分`;

    const banner = document.getElementById("contestRecordBanner");
    if (improved) {
      banner.className = "feedback-box ok";
      banner.textContent = `🏆 破紀錄成功！你的「每週大神榜積分」已從 ${prevBest} 分 ➔ 正式更新為 ${finalScore} 分！（另贈個人升級經驗 +${xpBonus} XP）`;
    } else {
      banner.className = "feedback-box err";
      banner.textContent = `ℹ️ 本次得分 ${finalScore} 分，未超過你本週最高紀錄 ${prevBest} 分！依規則「不累加、不計分」，你的每週大神榜積分維持 ${prevBest} 分。（仍贈練習獎勵 +${xpBonus} XP）`;
    }

    document.getElementById("contestResultBreakdown").textContent =
      `三科得分明細：📐 數學 ${contestState.mathCorrect}/7 題（${contestState.mathCorrect * 5}分）｜🔤 英文 ${contestState.engCorrect}/7 題（${contestState.engCorrect * 5}分）｜🧪 理化 ${contestState.sciCorrect}/6 題（${contestState.sciCorrect * 5}分）`;
    recordAction(`完成每週三科綜合競賽（${finalScore} 分）`);
    notifyAdminActivity("完成每週三科綜合競賽", `組別：${contestState.tierLabel}｜得分 ${finalScore}/100 分（數${contestState.mathCorrect}/7、英${contestState.engCorrect}/7、理${contestState.sciCorrect}/6）`, true);
  }

  // ==================== 視圖 6：錯題本 ====================
  function renderMistakes() {
    const p = activeProfile();
    const el = document.getElementById("mistakesList");
    if (!p.mistakes.length) {
      el.innerHTML = `<div class="card"><p style="margin:0;font-size:16px;">🎉 太棒了！${p.name} 目前沒有待複習的錯題！</p></div>`;
      return;
    }
    el.innerHTML = p.mistakes
      .map(
        (m) => `
        <div class="mistake-item">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:8px;">
            <span class="quiz-badge">${m.unitTitle}</span>
            <button class="btn btn-secondary" data-fix-id="${m.id}">✅ 我搞懂了！消滅錯題 (+15 XP)</button>
          </div>
          <div style="font-weight:800;font-size:16px;white-space:pre-line;margin-bottom:8px;">${m.prompt}</div>
          <div style="color:#16a34a;font-weight:700;margin-bottom:6px;">正確答案：${m.correctAnswer}</div>
          <div style="color:#475569;font-size:14px;white-space:pre-line;">${m.explanation}</div>
        </div>
      `
      )
      .join("");

    el.querySelectorAll("[data-fix-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = +btn.dataset.fixId;
        p.mistakes = p.mistakes.filter((m) => m.id !== id);
        p.mistakesFixed += 1;
        awardXP(15);
        showToast("🛠️ 消滅一題錯題！獲得 +15 XP");
        renderMistakes();
      });
    });
  }

  // ==================== 視圖 7：每週大神榜＆後台詳細報表寄送 ====================
  function buildAdminReportText() {
    const wk = getWeekKey();
    const realPlayers = Object.values(store.profiles).sort((a, b) => (b.weeklyBestScore || 0) - (a.weeklyBestScore || 0));
    const lines = [
      `【星際學霸冒險 EduQuest TW｜後台學習詳細分析報告】`,
      `報告時間：${new Date().toLocaleString("zh-TW")}`,
      `目前賽季週次：${wk}（每週一自動更新｜採三科競賽最高分制，不累加）`,
      `已登錄真實玩家人數：${realPlayers.length} 人`,
      `================================================`
    ];
    realPlayers.forEach((pl, idx) => {
      const acc = pl.totalAttempted ? Math.round((pl.totalCorrect / pl.totalAttempted) * 100) : 0;
      const ms = pl.subjectStats.math;
      const es = pl.subjectStats.english;
      const ss = pl.subjectStats.science;
      const fmtSub = (st) => `${st.correct}/${st.attempted} (${st.attempted ? Math.round((st.correct / st.attempted) * 100) : 0}%)`;
      const weakUnits = pl.mistakes.slice(0, 3).map((m) => m.unitTitle);
      const attempts = pl.weeklyAttempts || [];
      const trace = attempts.length
        ? attempts.map((a, i) => `第${i + 1}次 ${a.score}分${a.improved ? "(破紀錄)" : "(不計)"}`).join(" → ")
        : "本週尚未參加競賽";
      lines.push(
        `\n#${idx + 1} ${pl.name}（帳號/Gmail：${pl.email || "未填寫"}）`,
        `  - 本週大神榜積分（三科最高分・不累加）：${pl.weeklyBestScore || 0} / 100 分 ｜ 個人累計 XP：${pl.xp} XP`,
        `  - 本週競賽軌跡（共 ${attempts.length} 次）：${trace}`,
        `  - 上線時間：今日 ${formatDuration(pl.todaySeconds)} ｜ 累計 ${formatDuration(pl.onlineSeconds)}`,
        `  - 整體答題：答對 ${pl.totalCorrect} / ${pl.totalAttempted} 題（正確率 ${acc}%）`,
        `  - 三科細項：數學 ${fmtSub(ms)} ｜ 英文 ${fmtSub(es)} ｜ 理化 ${fmtSub(ss)}`,
        `  - 會考精華破關：${pl.solvedExams.length} / ${window.EXAM_BANK.length} 題 ｜ Boss 最高分：${pl.bossBestScore} 分`,
        `  - 待加強錯題領域：${weakUnits.length ? [...new Set(weakUnits)].join("、") : "目前表現穩定，無待複習錯題"}`
      );
    });
    return lines.join("\n");
  }

  function renderProfile() {
    const wk = getWeekKey();
    document.getElementById("weeklyResetNote").textContent =
      `目前賽季：${wk}（每週一 00:00 自動更新｜僅採計「🏁 每週競賽區」三科合併測驗最高分，滿分 100 分，絕不累加！）`;

    const realList = Object.values(store.profiles);
    const board = [...realList, ...WEEKLY_RIVALS].sort((a, b) => (b.weeklyBestScore || 0) - (a.weeklyBestScore || 0));
    const me = activeProfile();
    const myBest = me.weeklyBestScore || 0;
    const myRank = board.findIndex((x) => x.id === me.id) + 1;
    const top1 = board[0];
    const top1Best = top1.weeklyBestScore || 0;
    document.getElementById("myRankBanner").textContent =
      myRank === 1 && myBest > 0
        ? `👑 太強了！${me.name} 目前是本週全站第 1 名（最高 ${myBest} 分）！`
        : myBest === 0
          ? `🏁 ${me.name} 本週尚未參加競賽（0 分）｜快去測驗衝榜吧！`
          : `🔥 ${me.name} 目前第 ${myRank} 名（最高 ${myBest} 分）｜距離第 1 名（${top1.name} ${top1Best} 分）差 ${top1Best - myBest} 分！`;

    const medals = ["🥇", "🥈", "🥉"];
    document.getElementById("leaderboardList").innerHTML = board
      .map((pl, i) => {
        const isMe = pl.id === me.id;
        const acc = pl.totalAttempted ? Math.round((pl.totalCorrect / pl.totalAttempted) * 100) : 0;
        const best = pl.weeklyBestScore || 0;
        const attCnt = (pl.weeklyAttempts || []).length;
        return `
          <div class="pk-player-card ${i === 0 ? "leading" : ""}" style="${isMe ? "border-color:#2563eb;" : ""}">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
              <div style="display:flex;align-items:center;gap:10px;">
                <span style="font-size:24px;font-weight:900;min-width:34px;">${medals[i] || `#${i + 1}`}</span>
                <span style="font-size:24px;">${pl.avatar}</span>
                <div>
                  <strong style="font-size:17px;">${pl.name} ${isMe ? "（目前登入）" : ""}</strong>
                  <div style="font-size:12px;color:#64748b;">${pl.email || "未填帳號"} ｜ 本週測驗 ${attCnt} 次 ｜ 上線 ${formatDuration(pl.onlineSeconds)} ｜ 正確率 ${acc}%</div>
                </div>
              </div>
              <div style="text-align:right;">
                <div style="font-size:20px;font-weight:900;color:#ea580c;">本週最高 ${best} 分</div>
                <div style="font-size:12px;color:#64748b;">三科合併・不累加（個人 ${pl.xp} XP）</div>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    // 後台詳細分析預覽
    // 管理者後台權限控制：僅管理者帳號可看到「已登入成員名單」與「全站學習分析報表」
    const gateEl = document.getElementById("adminLockGate");
    const panelEl = document.getElementById("adminBackendPanel");
    if (gateEl && panelEl) {
      const ok = isAdminAuthorized();
      gateEl.style.display = ok ? "none" : "flex";
      panelEl.style.display = ok ? "block" : "none";
      if (ok) {
        document.getElementById("adminReportPreview").textContent = buildAdminReportText();
        const adminListEl = document.getElementById("adminMemberList");
        if (adminListEl) {
          adminListEl.innerHTML = Object.values(store.profiles)
            .map(
              (pl) => `
              <button class="profile-switch-item ${pl.id === store.activeId ? "active" : ""}" data-pid="${pl.id}">
                <div style="font-size:17px;font-weight:900;margin-bottom:4px;">${pl.avatar} ${pl.name} ${pl.id === store.activeId ? '<span style="font-size:11px;background:#2563eb;color:#fff;padding:2px 6px;border-radius:999px;margin-left:4px;">目前檢視</span>' : ""}</div>
                <div style="font-size:12.5px;color:#2563eb;font-weight:700;">本週最高 ${pl.weeklyBestScore || 0} 分｜上線 ${formatDuration(pl.onlineSeconds)}</div>
                <div style="font-size:11.5px;color:#64748b;margin-top:2px;">${pl.email || "未填帳號 / Gmail"}</div>
              </button>
            `
            )
            .join("");
          adminListEl.querySelectorAll(".profile-switch-item").forEach((btn) => {
            btn.addEventListener("click", () => {
              store.activeId = btn.dataset.pid;
              saveStore();
              showToast(`🔍 已切換檢視成員：${activeProfile().name}`);
              renderMap();
              renderProfile();
            });
          });
        }
      }
    }

    // 勳章與個人統計
    document.getElementById("badgesGrid").innerHTML = window.MATHQUEST_BADGES.map((b) => {
      const unlocked = me.badges.includes(b.id);
      return `
        <div class="badge-card ${unlocked ? "unlocked" : "locked"}">
          <div class="badge-icon">${b.icon}</div>
          <div class="badge-name">${b.name}</div>
          <div class="badge-desc">${b.desc}</div>
        </div>
      `;
    }).join("");

    const acc = me.totalAttempted ? Math.round((me.totalCorrect / me.totalAttempted) * 100) : 0;
    document.getElementById("profileStats").innerHTML = `
      <div class="stat-box"><strong>${myBest} 分</strong><span>本週大神榜最高分</span></div>
      <div class="stat-box"><strong>${formatDuration(me.onlineSeconds)}</strong><span>累計上線時間</span></div>
      <div class="stat-box"><strong>${me.totalCorrect} 題 (${acc}%)</strong><span>三科總答對</span></div>
      <div class="stat-box"><strong>${me.solvedExams.length} / ${window.EXAM_BANK.length}</strong><span>會考精華破關</span></div>
    `;
  }

  // 一鍵寄送後台詳細分析至 vanns123@gmail.com (FormSubmit AJAX)
  document.getElementById("sendGmailReportBtn").addEventListener("click", async () => {
    const statusEl = document.getElementById("emailReportStatus");
    statusEl.style.display = "block";
    statusEl.className = "feedback-box ok";
    statusEl.textContent = `⏳ 正在將詳細後台學習分析報表寄送到 ${ADMIN_EMAIL}...`;

    const report = buildAdminReportText();
    try {
      const resp = await fetch(`https://formsubmit.co/ajax/${ADMIN_EMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `【星際學霸冒險】後台學習詳細分析報告 (${todayStr()})`,
          _template: "table",
          賽季週次: getWeekKey(),
          已登錄人數: `${Object.keys(store.profiles).length} 人`,
          詳細分析報告: report
        })
      });
      if (resp.ok) {
        statusEl.textContent = `✅ 已成功寄出後台詳細分析報告到 ${ADMIN_EMAIL}！請至 Gmail 收件匣查收！`;
        showToast("📧 後台分析報告已寄送至 Gmail！");
      } else {
        throw new Error(`HTTP ${resp.status}`);
      }
    } catch (err) {
      statusEl.className = "feedback-box err";
      statusEl.textContent = `⚠️ 直接寄信需要連線網路（或瀏覽器從 file:// 阻擋跨域）。若部署至 GitHub Pages 後即可一鍵寄信；您現在也可以先點右側「📋 複製報表文字」貼上！`;
    }
  });

  document.getElementById("copyReportBtn").addEventListener("click", () => {
    navigator.clipboard.writeText(buildAdminReportText()).then(() => showToast("📋 已複製完整後台分析報表！"));
  });

  // ==================== 通用登入區彈窗 ====================
  function openAccountModal() {
    document.getElementById("accountModal").style.display = "flex";
    const cur = activeProfile();
    selectedEditAvatar = cur.avatar || "🧑‍🚀";
    document.getElementById("editPlayerName").value = cur.isCustomized ? cur.name : "";
    document.getElementById("editPlayerEmail").value = cur.email || "";
    renderAvatarPicker("editAvatarPicker", selectedEditAvatar, (av) => {
      selectedEditAvatar = av;
    });
    renderAvatarPicker("newAvatarPicker", selectedNewAvatar, (av) => {
      selectedNewAvatar = av;
    });

    // 前台保護隱私：僅顯示目前登入者自己的帳號資訊（完整名單僅限管理者後台查看）
    const listEl = document.getElementById("profileSwitcherList");
    listEl.innerHTML = `
      <div class="profile-switch-item active" style="cursor:default;">
        <div style="font-size:18px;font-weight:900;margin-bottom:4px;">${cur.avatar} ${cur.name} <span style="font-size:11px;background:#2563eb;color:#fff;padding:2px 6px;border-radius:999px;margin-left:4px;">目前登入</span></div>
        <div style="font-size:12.5px;color:#2563eb;font-weight:700;">本週最高 ${cur.weeklyBestScore || 0} 分｜累計上線 ${formatDuration(cur.onlineSeconds)}</div>
        <div style="font-size:11.5px;color:#64748b;margin-top:2px;">${cur.email || "未填帳號 / Gmail"}</div>
      </div>
    `;

    const cid = localStorage.getItem(GOOGLE_CLIENT_STORAGE) || "";
    document.getElementById("googleClientIdInput").value = cid;
    initGoogleButton(cid);
  }

  function loginOrCreatePlayer(accountStr, nicknameStr, avatarStr, overwriteGuest = false) {
    const email = (accountStr || "").trim();
    const name = (nicknameStr || "").trim();
    if (!name) {
      showToast("⚠️ 請輸入你想要使用的暱稱！");
      return false;
    }

    // 若填了帳號/Gmail 且系統內已有同帳號，直接幫他登入舊紀錄並同步暱稱與頭像
    if (email) {
      const existing = Object.values(store.profiles).find(
        (pr) => pr.email && pr.email.toLowerCase() === email.toLowerCase()
      );
      if (existing) {
        existing.name = name;
        existing.avatar = avatarStr || existing.avatar;
        existing.isCustomized = true;
        store.activeId = existing.id;
        saveStore();
        recordAction(`老玩家重新登入：${existing.name} (${email})`);
        notifyAdminActivity("玩家登入通知", `重新登入帳號：${existing.name} (${email})`, true);
        showToast(`👋 歡迎回來，${existing.avatar} ${existing.name}（已載入你的進度）！`);
        renderMap();
        renderProfile();
        return true;
      }
    }

    const cur = activeProfile();
    if (overwriteGuest && cur && !cur.isCustomized) {
      cur.name = name;
      cur.email = email;
      cur.avatar = avatarStr || "🧑‍🚀";
      cur.isCustomized = true;
      saveStore();
      recordAction(`新玩家登入：${cur.name} (${email || "未填信箱"})`);
      notifyAdminActivity("新玩家登入通知", `首次登入：${cur.name} (${email || "未填信箱"})`, true);
      showToast(`🎉 登入成功！歡迎 ${cur.avatar} ${cur.name} 開始冒險！`);
      renderMap();
      renderProfile();
      return true;
    }

    const id = "u_" + Date.now();
    store.profiles[id] = createProfile(id, name, avatarStr || "🦊", email, true);
    store.activeId = id;
    saveStore();
    recordAction(`新增玩家登入：${name} (${email || "未填信箱"})`);
    notifyAdminActivity("新玩家加入登入通知", `新帳號：${name} (${email || "未填信箱"})`, true);
    showToast(`🎉 歡迎新玩家 ${avatarStr || "🦊"} ${name} 加入星際學霸冒險！`);
    renderMap();
    renderProfile();
    return true;
  }

  function decodeJwtPayload(token) {
    try {
      const base64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
      return JSON.parse(decodeURIComponent(atob(base64).split("").map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2)).join("")));
    } catch { return null; }
  }

  function initGoogleButton(clientId) {
    const box = document.getElementById("googleBtnContainer");
    const status = document.getElementById("googleStatusText");
    box.innerHTML = "";
    if (!clientId) {
      status.textContent = "目前可直接用上方「新同學／新成員加入登入」輸入暱稱與 Gmail 立刻參戰！部署至線上網址後填寫 Client ID 即可開啟 Google 一鍵登入。";
      return;
    }
    if (window.google && window.google.accounts && window.google.accounts.id) {
      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: (resp) => {
          const payload = decodeJwtPayload(resp.credential);
          if (!payload) return;
          const email = payload.email || "";
          const name = payload.name || email.split("@")[0];
          const existing = Object.values(store.profiles).find((pr) => pr.email && pr.email.toLowerCase() === email.toLowerCase());
          if (existing) {
            existing.isCustomized = true;
            store.activeId = existing.id;
          } else {
            const nid = "g_" + Date.now();
            store.profiles[nid] = createProfile(nid, name, "🎓", email, true);
            store.activeId = nid;
          }
          saveStore();
          showToast(`✅ Google 登入成功：${name} (${email})`);
          document.getElementById("accountModal").style.display = "none";
          renderProfile();
        }
      });
      window.google.accounts.id.renderButton(box, { theme: "outline", size: "large", text: "signin_with" });
      status.textContent = "已啟用 Google 帳號一鍵登入！";
    } else {
      status.textContent = "離線模式中，請直接於上方輸入暱稱與 Gmail 登入！";
    }
  }

  // ==================== 事件綁定 ====================
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.view === "labs") openLab("fraction");
      else switchView(btn.dataset.view);
    });
  });

  document.getElementById("goHomeBtn").addEventListener("click", () => switchView("map"));
  document.getElementById("backToMapBtn").addEventListener("click", () => switchView("map"));
  document.getElementById("accountPillBtn").addEventListener("click", openAccountModal);
  document.getElementById("closeAccountModal").addEventListener("click", () => {
    document.getElementById("accountModal").style.display = "none";
  });
  document.getElementById("accountModal").addEventListener("click", (e) => {
    if (e.target.id === "accountModal") {
      document.getElementById("accountModal").style.display = "none";
    }
  });

  // 首頁顯眼登入區事件
  document.getElementById("homeLoginSubmitBtn").addEventListener("click", () => {
    const acc = document.getElementById("homeAccountInput").value;
    const nick = document.getElementById("homeNicknameInput").value;
    if (loginOrCreatePlayer(acc, nick, selectedHomeAvatar, true)) {
      document.getElementById("homeAccountInput").value = "";
      document.getElementById("homeNicknameInput").value = "";
    }
  });
  const homeOpenModalBtn = document.getElementById("homeOpenModalBtn");
  if (homeOpenModalBtn) homeOpenModalBtn.addEventListener("click", openAccountModal);
  document.getElementById("homeEditProfileBtn").addEventListener("click", openAccountModal);
  document.getElementById("homeSwitchAccountBtn").addEventListener("click", openAccountModal);

  // 管理者後台驗證解鎖／鎖定按鈕
  const unlockAdminBtn = document.getElementById("unlockAdminBtn");
  if (unlockAdminBtn) {
    unlockAdminBtn.addEventListener("click", () => {
      const val = (document.getElementById("adminVerifyInput").value || "").trim().toLowerCase();
      if (val === ADMIN_EMAIL.toLowerCase()) {
        adminUnlocked = true;
        document.getElementById("adminVerifyInput").value = "";
        showToast("🔓 管理者驗證成功，已開啟後台權限！");
        renderProfile();
      } else {
        showToast("❌ 管理者帳號驗證失敗，僅限管理者進入後台！");
      }
    });
  }
  const lockAdminBtn = document.getElementById("lockAdminBtn");
  if (lockAdminBtn) {
    lockAdminBtn.addEventListener("click", () => {
      adminUnlocked = false;
      showToast("🔒 已鎖定管理者後台！");
      renderProfile();
    });
  }

  // 彈窗內：修改目前帳號的暱稱／帳號／頭像
  document.getElementById("saveCurrentProfileBtn").addEventListener("click", () => {
    const name = document.getElementById("editPlayerName").value.trim();
    const email = document.getElementById("editPlayerEmail").value.trim();
    if (!name) { showToast("⚠️ 暱稱不能空白喔！"); return; }
    const p = activeProfile();
    p.name = name;
    p.email = email;
    p.avatar = selectedEditAvatar;
    p.isCustomized = true;
    saveStore();
    showToast(`✅ 已更新為 ${p.avatar} ${p.name}！`);
    document.getElementById("accountModal").style.display = "none";
    renderMap();
    renderProfile();
  });

  // 彈窗內：新增同學／登入新帳號
  document.getElementById("addNewPlayerBtn").addEventListener("click", () => {
    const name = document.getElementById("newPlayerName").value.trim();
    const email = document.getElementById("newPlayerEmail").value.trim();
    if (loginOrCreatePlayer(email, name, selectedNewAvatar, false)) {
      document.getElementById("newPlayerName").value = "";
      document.getElementById("newPlayerEmail").value = "";
      document.getElementById("accountModal").style.display = "none";
    }
  });

  document.getElementById("saveGoogleClientIdBtn").addEventListener("click", () => {
    const val = document.getElementById("googleClientIdInput").value.trim();
    localStorage.setItem(GOOGLE_CLIENT_STORAGE, val);
    initGoogleButton(val);
    showToast("✅ 已儲存 Google Client ID！");
  });

  document.querySelectorAll("#subjectTabs .grade-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      currentSubject = tab.dataset.subject;
      document.querySelectorAll("#subjectTabs .grade-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      renderMap();
    });
  });

  document.querySelectorAll("#gradeTabs .grade-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      currentGradeFilter = tab.dataset.grade;
      document.querySelectorAll("#gradeTabs .grade-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      renderMap();
    });
  });

  document.querySelectorAll("#examSubTabs .grade-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      currentExamSub = tab.dataset.exsub;
      document.querySelectorAll("#examSubTabs .grade-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      renderExams();
    });
  });

  document.querySelectorAll("#examFilterTabs .grade-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      currentExamFilter = tab.dataset.exfilter;
      document.querySelectorAll("#examFilterTabs .grade-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      renderExams();
    });
  });

  document.getElementById("quickStartG7Btn").addEventListener("click", () => openUnit("g7_negative", "study"));
  document.getElementById("quickExamBtn").addEventListener("click", () => switchView("exams"));
  document.getElementById("quickRankBtn").addEventListener("click", () => switchView("profile"));
  document.getElementById("goContestFromRankBtn").addEventListener("click", () => switchView("contest"));

  // 每週競賽區事件綁定
  document.querySelectorAll(".start-contest-btn").forEach((btn) => {
    btn.addEventListener("click", () => startContest(btn.dataset.tier));
  });
  document.getElementById("nextContestBtn").addEventListener("click", () => {
    if (!contestState) return;
    contestState.index += 1;
    if (contestState.index >= contestState.questions.length) finishContest();
    else renderContestQuestion();
  });
  document.getElementById("quitContestBtn").addEventListener("click", () => {
    if (confirm("確定要放棄本場競賽嗎？（本場不會計分）")) {
      contestState = null;
      renderContestLobby();
    }
  });
  document.getElementById("contestGoRankBtn").addEventListener("click", () => switchView("profile"));
  document.getElementById("contestRetryBtn").addEventListener("click", () => renderContestLobby());

  // 段考模擬考事件綁定
  document.querySelectorAll("#mockSemTabs .grade-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      mockSem = tab.dataset.msem;
      document.querySelectorAll("#mockSemTabs .grade-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      renderMockLobby();
    });
  });
  document.querySelectorAll("#mockExamNumTabs .grade-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      mockNum = +tab.dataset.mnum;
      document.querySelectorAll("#mockExamNumTabs .grade-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      renderMockLobby();
    });
  });
  document.querySelectorAll("#mockSubTabs .grade-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      mockSub = tab.dataset.msub;
      document.querySelectorAll("#mockSubTabs .grade-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      renderMockLobby();
    });
  });
  document.getElementById("nextMockBtn").addEventListener("click", () => {
    if (!mockState) return;
    if (mockState.idx + 1 >= mockState.questions.length) finishMockExam();
    else {
      mockState.idx += 1;
      renderMockQuestion();
    }
  });
  document.getElementById("quitMockBtn").addEventListener("click", () => {
    if (confirm("確定要結束本次段考模擬考並返回選擇範圍嗎？")) {
      mockState = null;
      renderMockLobby();
    }
  });
  document.getElementById("retryMockBtn").addEventListener("click", () => {
    const cfg = getMockConfig(mockSem, mockNum, mockSub);
    if (cfg && !cfg.unavailable) startMockExam(cfg);
  });
  document.getElementById("backMockLobbyBtn").addEventListener("click", renderMockLobby);

  document.querySelectorAll(".mode-btn").forEach((b) => {
    b.addEventListener("click", () => setUnitMode(b.dataset.umode));
  });
  document.getElementById("startPracticeFromStudy").addEventListener("click", () => setUnitMode("practice"));
  document.getElementById("nextQuestionBtn").addEventListener("click", loadNextQuestion);
  document.getElementById("showHintBtn").addEventListener("click", () => {
    if (!currentQuestion) return;
    const box = document.getElementById("quizHintBox");
    box.innerHTML = `💡 第一步提示：${formatMathHTML(currentQuestion.hint)}`;
    box.style.display = "block";
    document.getElementById("showHintBtn").disabled = true;
  });

  document.querySelectorAll(".lab-tab").forEach((tab) => {
    tab.addEventListener("click", () => openLab(tab.dataset.lab));
  });

  document.getElementById("retryBossBtn").addEventListener("click", () => {
    if (bossState && bossState.boss) startBoss(bossState.boss.id);
    else renderBossCatalog();
  });
  document.getElementById("backBossListBtn").addEventListener("click", renderBossCatalog);

  document.getElementById("exportProgressBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(store, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `eduquest_tw_${todayStr()}.json`;
    a.click();
    showToast("💾 已匯出全站學習紀錄！");
  });

  document.getElementById("importProgressInput").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        if (imported && imported.profiles) {
          store = imported;
          saveStore();
          renderProfile();
          showToast("📂 已成功匯入紀錄！");
        }
      } catch { showToast("⚠️ 檔案格式錯誤"); }
    };
    reader.readAsText(file);
  });

  document.getElementById("resetProgressBtn").addEventListener("click", () => {
    const p = activeProfile();
    if (confirm(`確定要重置「${p.name}」的紀錄嗎？`)) {
      store.profiles[p.id] = createProfile(p.id, p.name, p.avatar, p.email);
      saveStore();
      renderProfile();
      showToast(`🗑️ 已重置 ${p.name} 的進度`);
    }
  });

  renderHUD();
  renderMap();

  // 若 localStorage 無紀錄（例如同網域已滿改存 IndexedDB），自動從 IndexedDB 還原永久紀錄
  idbHydrate((raw) => {
    try {
      const cur = activeProfile();
      if (!cur || !cur.isCustomized) {
        const restored = normalizeParsedStore(JSON.parse(raw));
        const restoredActive = restored.profiles[restored.activeId];
        if (restoredActive && (restoredActive.isCustomized || restoredActive.xp > 0)) {
          store = restored;
          renderHUD();
          renderMap();
        }
      }
    } catch (_) {}
  });
})();
