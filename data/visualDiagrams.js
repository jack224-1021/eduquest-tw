/**
 * 觀念圖解引擎（理化全 18 章 100% 專屬 SVG 圖解 ＋ 數學核心幾何／函數圖解 ＋ 通用觀念結構圖）
 * 讓學生不再只背冰冷公式，直接「看圖 10 秒釐清觀念」！
 */
(function () {
  const DIAGRAMS = {
    // ==================== 🧪 理化（國二上 6 章） ====================
    sci_g8_1_density: {
      title: "密度公式三角塔 ＋ 物體浮沉判定圖",
      caption: "蓋住想求的符號就能秒記公式（M = D×V、D = M÷V）；同一杯水（密度 1）中，密度比水小就浮、比水大就沉，切一半密度不變！",
      svg: `<svg viewBox="0 0 640 230" class="concept-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="640" height="230" rx="14" fill="#f8fafc"/>
        <!-- 左側：公式三角塔 -->
        <text x="125" y="28" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">密度公式三角塔</text>
        <polygon points="125,44 35,190 215,190" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
        <line x1="80" y1="117" x2="170" y2="117" stroke="#0284c7" stroke-width="2"/>
        <line x1="125" y1="117" x2="125" y2="190" stroke="#0284c7" stroke-width="2"/>
        <text x="125" y="96" text-anchor="middle" font-size="22" font-weight="900" fill="#0369a1">M (質量)</text>
        <text x="84" y="162" text-anchor="middle" font-size="20" font-weight="900" fill="#b45309">D</text>
        <text x="84" y="180" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">密度</text>
        <text x="166" y="162" text-anchor="middle" font-size="20" font-weight="900" fill="#15803d">V</text>
        <text x="166" y="180" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">體積</text>
        <text x="125" y="212" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">橫線＝除以(÷)　直線＝乘以(×)</text>
        <!-- 右側：水槽浮沉比較 -->
        <text x="445" y="28" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">放入水中（D水 = 1.0 g/cm³）浮沉一眼看懂</text>
        <rect x="275" y="50" width="340" height="150" rx="8" fill="#ffffff" stroke="#64748b" stroke-width="2.5"/>
        <rect x="277" y="88" width="336" height="110" rx="6" fill="#bae6fd" opacity="0.65"/>
        <line x1="277" y1="88" x2="613" y2="88" stroke="#0284c7" stroke-width="2" stroke-dasharray="6,4"/>
        <text x="598" y="82" text-anchor="end" font-size="11" font-weight="800" fill="#0369a1">水面</text>
        <!-- 浮體 -->
        <rect x="305" y="72" width="54" height="34" rx="6" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>
        <text x="332" y="93" text-anchor="middle" font-size="12" font-weight="900" fill="#713f12">木塊</text>
        <text x="332" y="128" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">浮體</text>
        <text x="332" y="145" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">D物 &lt; 1</text>
        <!-- 懸浮 -->
        <rect x="418" y="114" width="54" height="34" rx="6" fill="#86efac" stroke="#16a34a" stroke-width="2"/>
        <text x="445" y="135" text-anchor="middle" font-size="12" font-weight="900" fill="#14532d">懸浮</text>
        <text x="445" y="168" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">停在水中</text>
        <text x="445" y="184" text-anchor="middle" font-size="11.5" font-weight="700" fill="#15803d">D物 = 1</text>
        <!-- 沉體 -->
        <rect x="530" y="160" width="54" height="36" rx="6" fill="#94a3b8" stroke="#334155" stroke-width="2"/>
        <text x="557" y="182" text-anchor="middle" font-size="12" font-weight="900" fill="#ffffff">鐵塊</text>
        <text x="557" y="135" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">沉底</text>
        <text x="557" y="151" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b91c1c">D物 &gt; 1</text>
      </svg>`
    },

    sci_g8_1_solution: {
      title: "物質三態吸放熱轉換 ＋ 溶解度曲線判讀",
      caption: "往右（固➔液➔氣）全部是「吸熱」，往左（氣➔液➔固）全部是「放熱」；溶解度曲線上方代表過飽和（會沉澱）、線上飽和、線下方未飽和。",
      svg: `<svg viewBox="0 0 640 220" class="concept-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="640" height="220" rx="14" fill="#f8fafc"/>
        <!-- 左：三態轉換 -->
        <text x="175" y="26" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">物質三態轉換（吸熱 vs 放熱）</text>
        <rect x="24" y="88" width="72" height="44" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
        <text x="60" y="115" text-anchor="middle" font-size="15" font-weight="900" fill="#1e3a8a">固態</text>
        <rect x="139" y="88" width="72" height="44" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
        <text x="175" y="115" text-anchor="middle" font-size="15" font-weight="900" fill="#14532d">液態</text>
        <rect x="254" y="88" width="72" height="44" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
        <text x="290" y="115" text-anchor="middle" font-size="15" font-weight="900" fill="#991b1b">氣態</text>
        <!-- 上方吸熱箭頭 -->
        <path d="M96,95 Q118,68 139,95" fill="none" stroke="#dc2626" stroke-width="2.2"/>
        <text x="118" y="72" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">熔化(吸熱)</text>
        <path d="M211,95 Q233,68 254,95" fill="none" stroke="#dc2626" stroke-width="2.2"/>
        <text x="233" y="72" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">汽化(吸熱)</text>
        <path d="M60,86 Q175,34 290,86" fill="none" stroke="#ea580c" stroke-width="2" stroke-dasharray="5,3"/>
        <text x="175" y="50" text-anchor="middle" font-size="11" font-weight="800" fill="#ea580c">昇華（直接吸熱）➔</text>
        <!-- 下方放熱箭頭 -->
        <path d="M139,128 Q118,155 96,128" fill="none" stroke="#2563eb" stroke-width="2.2"/>
        <text x="118" y="160" text-anchor="middle" font-size="11" font-weight="800" fill="#2563eb">凝固(放熱)</text>
        <path d="M254,128 Q233,155 211,128" fill="none" stroke="#2563eb" stroke-width="2.2"/>
        <text x="233" y="160" text-anchor="middle" font-size="11" font-weight="800" fill="#2563eb">凝結(放熱)</text>
        <text x="175" y="196" text-anchor="middle" font-size="12" font-weight="800" fill="#475569">口訣：固➔液➔氣 全吸熱；反過來全放熱！</text>
        <!-- 右：溶解度曲線 -->
        <text x="485" y="26" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">溶解度曲線判讀</text>
        <line x1="380" y1="185" x2="605" y2="185" stroke="#334155" stroke-width="2"/>
        <line x1="380" y1="185" x2="380" y2="48" stroke="#334155" stroke-width="2"/>
        <text x="605" y="202" text-anchor="end" font-size="11" font-weight="700" fill="#334155">溫度 (°C)</text>
        <text x="386" y="55" font-size="11" font-weight="700" fill="#334155">溶解度</text>
        <path d="M385,168 Q480,145 585,62" fill="none" stroke="#0284c7" stroke-width="3.5"/>
        <circle cx="465" cy="95" r="5" fill="#dc2626"/>
        <text x="465" y="84" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">上方：會析出沉澱</text>
        <circle cx="515" cy="116" r="5" fill="#0284c7"/>
        <text x="540" y="114" font-size="11.5" font-weight="800" fill="#0369a1">線上：剛好飽和</text>
        <circle cx="515" cy="158" r="5" fill="#16a34a"/>
        <text x="515" y="174" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803d">下方：未飽和（還能溶）</text>
      </svg>`
    },

    sci_g8_1_wave: {
      title: "橫波結構解剖圖（波峰・波谷・波長 λ・振幅 A）",
      caption: "1 個完整波＝1 波峰＋1 波谷（共 4 個振幅距離）。記住：振幅決定響度（大小聲），頻率決定音調（高低音），介質決定波速！",
      svg: `<svg viewBox="0 0 640 220" class="concept-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="640" height="220" rx="14" fill="#f8fafc"/>
        <line x1="40" y1="115" x2="600" y2="115" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="6,4"/>
        <text x="598" y="132" text-anchor="end" font-size="11" font-weight="700" fill="#64748b">平衡位置</text>
        <!-- 正弦波 -->
        <path d="M 60,115 Q 115,25 170,115 T 280,115 T 390,115 T 500,115 T 580,115" fill="none" stroke="#0284c7" stroke-width="4"/>
        <!-- 波峰與波谷標示 -->
        <circle cx="115" cy="70" r="5" fill="#dc2626"/>
        <text x="115" y="54" text-anchor="middle" font-size="13" font-weight="900" fill="#dc2626">波峰</text>
        <circle cx="335" cy="70" r="5" fill="#dc2626"/>
        <text x="335" y="54" text-anchor="middle" font-size="13" font-weight="900" fill="#dc2626">相鄰波峰</text>
        <circle cx="225" cy="160" r="5" fill="#2563eb"/>
        <text x="225" y="182" text-anchor="middle" font-size="13" font-weight="900" fill="#2563eb">波谷</text>
        <!-- 波長 λ -->
        <line x1="115" y1="36" x2="335" y2="36" stroke="#ea580c" stroke-width="2.5"/>
        <line x1="115" y1="30" x2="115" y2="42" stroke="#ea580c" stroke-width="2.5"/>
        <line x1="335" y1="30" x2="335" y2="42" stroke="#ea580c" stroke-width="2.5"/>
        <rect x="180" y="21" width="90" height="22" rx="6" fill="#ffedd5"/>
        <text x="225" y="36" text-anchor="middle" font-size="13" font-weight="900" fill="#c2410c">波長 λ</text>
        <!-- 振幅 A -->
        <line x1="445" y1="115" x2="445" y2="160" stroke="#16a34a" stroke-width="3"/>
        <text x="454" y="143" font-size="13" font-weight="900" fill="#15803d">振幅 A（非峰到谷！）</text>
        <rect x="65" y="192" width="510" height="22" rx="6" fill="#e0f2fe"/>
        <text x="320" y="207" text-anchor="middle" font-size="12" font-weight="800" fill="#0369a1">波速 v = f × λ = λ ÷ T　｜　頻率 f × 週期 T = 1</text>
      </svg>`
    },

    sci_g8_1_optics: {
      title: "凸透鏡成像 5 大區域速查圖（物體越靠近焦點，像越大！）",
      caption: "口訣「2F 相等，外小內大，焦點無像，焦內放大正立虛像」！實像一律倒立（在光屏上），虛像一律正立（眼睛從透鏡看進去）。",
      svg: `<svg viewBox="0 0 640 225" class="concept-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="640" height="225" rx="14" fill="#f8fafc"/>
        <!-- 主軸與凸透鏡 -->
        <line x1="30" y1="115" x2="610" y2="115" stroke="#475569" stroke-width="2"/>
        <ellipse cx="320" cy="115" rx="12" ry="72" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>
        <text x="320" y="34" text-anchor="middle" font-size="13" font-weight="900" fill="#0369a1">凸透鏡</text>
        <!-- 焦點標示 -->
        <circle cx="220" cy="115" r="4" fill="#0f172a"/><text x="220" y="133" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">F</text>
        <circle cx="120" cy="115" r="4" fill="#0f172a"/><text x="120" y="133" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">2F</text>
        <circle cx="420" cy="115" r="4" fill="#0f172a"/><text x="420" y="133" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">F</text>
        <circle cx="520" cy="115" r="4" fill="#0f172a"/><text x="520" y="133" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">2F</text>
        <!-- 光路示例（物在 2F 外 -> 縮小倒立實像） -->
        <line x1="75" y1="115" x2="75" y2="70" stroke="#dc2626" stroke-width="3.5"/>
        <polygon points="75,64 70,74 80,74" fill="#dc2626"/>
        <text x="75" y="56" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">物體(2F外)</text>
        <polyline points="75,70 320,70 468,142" fill="none" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5,3"/>
        <line x1="75" y1="70" x2="468" y2="142" stroke="#16a34a" stroke-width="2" stroke-dasharray="5,3"/>
        <line x1="468" y1="115" x2="468" y2="140" stroke="#7c3aed" stroke-width="3.5"/>
        <polygon points="468,146 463,136 473,136" fill="#7c3aed"/>
        <text x="468" y="162" text-anchor="middle" font-size="11.5" font-weight="800" fill="#6d28d9">縮小倒立實像</text>
        <!-- 底部四區速查列 -->
        <rect x="26" y="176" width="140" height="36" rx="8" fill="#dbeafe"/><text x="96" y="192" text-anchor="middle" font-size="11" font-weight="900" fill="#1e40af">物在 2F 外</text><text x="96" y="206" text-anchor="middle" font-size="10.5" fill="#1e3a8a">縮小倒立實像(相機)</text>
        <rect x="176" y="176" width="140" height="36" rx="8" fill="#dcfce7"/><text x="246" y="192" text-anchor="middle" font-size="11" font-weight="900" fill="#166534">物在 2F 上</text><text x="246" y="206" text-anchor="middle" font-size="10.5" fill="#14532d">等大倒立實像(影印)</text>
        <rect x="326" y="176" width="140" height="36" rx="8" fill="#fef3c7"/><text x="396" y="192" text-anchor="middle" font-size="11" font-weight="900" fill="#92400e">物在 F~2F 間</text><text x="396" y="206" text-anchor="middle" font-size="10.5" fill="#78350f">放大倒立實像(投影機)</text>
        <rect x="476" y="176" width="140" height="36" rx="8" fill="#fce7f3"/><text x="546" y="192" text-anchor="middle" font-size="11" font-weight="900" fill="#9d174d">物在 F 內</text><text x="546" y="206" text-anchor="middle" font-size="10.5" fill="#831843">放大正立虛像(放大鏡)</text>
      </svg>`
    },

    sci_g8_1_heat: {
      title: "冰加熱成水蒸氣曲線 ＋ 比熱大小比較圖",
      caption: "斜線段溫度上升（用 H = m·s·ΔT 算熱量）；水平線段正在「熔化或沸騰」，有持續吸熱但溫度完全不變！比熱越小，升溫降溫越快。",
      svg: `<svg viewBox="0 0 640 220" class="concept-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="640" height="220" rx="14" fill="#f8fafc"/>
        <!-- 左：冰水蒸氣加熱曲線 -->
        <text x="195" y="26" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">純水加熱曲線（水平段＝狀態改變）</text>
        <line x1="55" y1="185" x2="345" y2="185" stroke="#334155" stroke-width="2"/>
        <line x1="55" y1="185" x2="55" y2="42" stroke="#334155" stroke-width="2"/>
        <text x="345" y="202" text-anchor="end" font-size="11" font-weight="700" fill="#334155">加熱時間（吸熱量 H）</text>
        <text x="48" y="150" text-anchor="end" font-size="11" font-weight="700" fill="#0284c7">0°C</text>
        <text x="48" y="82" text-anchor="end" font-size="11" font-weight="700" fill="#dc2626">100°C</text>
        <polyline points="60,178 95,146 155,146 230,78 295,78 335,48" fill="none" stroke="#ea580c" stroke-width="3.5"/>
        <text x="125" y="138" text-anchor="middle" font-size="11" font-weight="800" fill="#0369a1">冰水共存</text>
        <text x="125" y="160" text-anchor="middle" font-size="10.5" fill="#475569">熔化(溫度不變)</text>
        <text x="262" y="70" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">水與蒸氣共存</text>
        <text x="262" y="94" text-anchor="middle" font-size="10.5" fill="#475569">沸騰(溫度不變)</text>
        <text x="198" y="122" font-size="11" font-weight="800" fill="#15803d">液態水升溫</text>
        <!-- 右：比熱比較 -->
        <text x="500" y="26" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">比熱大小比較（同熱源加熱）</text>
        <line x1="395" y1="185" x2="610" y2="185" stroke="#334155" stroke-width="2"/>
        <line x1="395" y1="185" x2="395" y2="48" stroke="#334155" stroke-width="2"/>
        <line x1="395" y1="175" x2="535" y2="58" stroke="#dc2626" stroke-width="3.2"/>
        <text x="538" y="64" font-size="12" font-weight="900" fill="#dc2626">砂/鐵（比熱小）</text>
        <text x="538" y="79" font-size="11" fill="#991b1b">斜率陡＝易升溫</text>
        <line x1="395" y1="175" x2="595" y2="132" stroke="#0284c7" stroke-width="3.2"/>
        <text x="595" y="124" text-anchor="end" font-size="12" font-weight="900" fill="#0369a1">水（比熱大 s=1）</text>
        <text x="595" y="150" text-anchor="end" font-size="11" fill="#0c4a6e">斜率緩＝難升難降</text>
        <text x="502" y="206" text-anchor="middle" font-size="12" font-weight="800" fill="#b45309">H = m × s × ΔT</text>
      </svg>`
    },

    sci_g8_1_atom: {
      title: "原子結構模型（質子・中子・電子）",
      caption: "原子電中性時「質子數＝電子數＝原子序」！質量幾乎全部集中在中心原子核（質量數＝質子數＋中子數），化學反應只移動最外層電子。",
      svg: `<svg viewBox="0 0 640 220" class="concept-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="640" height="220" rx="14" fill="#f8fafc"/>
        <!-- 原子軌道 -->
        <circle cx="170" cy="112" r="82" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6,4"/>
        <circle cx="170" cy="112" r="52" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6,4"/>
        <!-- 原子核 -->
        <circle cx="170" cy="112" r="26" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
        <circle cx="162" cy="105" r="8" fill="#ef4444"/><text x="162" y="109" text-anchor="middle" font-size="10" font-weight="900" fill="#fff">+</text>
        <circle cx="178" cy="107" r="8" fill="#64748b"/><text x="178" y="111" text-anchor="middle" font-size="9" font-weight="900" fill="#fff">n</text>
        <circle cx="166" cy="120" r="8" fill="#64748b"/><text x="166" y="124" text-anchor="middle" font-size="9" font-weight="900" fill="#fff">n</text>
        <circle cx="179" cy="120" r="8" fill="#ef4444"/><text x="179" y="124" text-anchor="middle" font-size="10" font-weight="900" fill="#fff">+</text>
        <!-- 電子 -->
        <circle cx="170" cy="30" r="8" fill="#0284c7"/><text x="170" y="34" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">−</text>
        <circle cx="252" cy="112" r="8" fill="#0284c7"/><text x="252" y="116" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">−</text>
        <circle cx="118" cy="112" r="8" fill="#0284c7"/><text x="118" y="116" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">−</text>
        <circle cx="170" cy="164" r="8" fill="#0284c7"/><text x="170" y="168" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">−</text>
        <!-- 右側公式卡片 -->
        <rect x="300" y="24" width="315" height="52" rx="10" fill="#fee2e2" stroke="#ef4444" stroke-width="1.5"/>
        <text x="316" y="46" font-size="13.5" font-weight="900" fill="#991b1b">● 質子 (p⁺)：帶正電，在原子核內</text>
        <text x="316" y="65" font-size="12" font-weight="700" fill="#7f1d1d">決定元素種類 ＝ 原子序！</text>
        <rect x="300" y="86" width="315" height="52" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>
        <text x="316" y="108" font-size="13.5" font-weight="900" fill="#1e293b">● 中子 (n)：不帶電，在原子核內</text>
        <text x="316" y="127" font-size="12" font-weight="700" fill="#334155">質量數 ＝ 質子數 ＋ 中子數</text>
        <rect x="300" y="148" width="315" height="52" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
        <text x="316" y="170" font-size="13.5" font-weight="900" fill="#0c4a6e">● 電子 (e⁻)：帶負電，繞核外運動</text>
        <text x="316" y="189" font-size="12" font-weight="700" fill="#0369a1">電中性時：質子數 ＝ 電子數（質量極小）</text>
      </svg>`
    },

    sci_g8_2_reaction: {
      title: "莫耳（mol）萬能換算橋樑圖 ＋ 質量守恆",
      caption: "莫耳就是化學的「大包裝單位（1 mol = 6×10²³ 個）」！記住這座橋：質量除以分子量變莫耳，莫耳乘以 6×10²³ 變粒子個數。",
      svg: `<svg viewBox="0 0 640 215" class="concept-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="640" height="215" rx="14" fill="#f8fafc"/>
        <text x="320" y="28" text-anchor="middle" font-size="15" font-weight="900" fill="#0f172a">化學計算萬能橋樑：任何換算都先轉成「莫耳 (mol)」！</text>
        <rect x="30" y="74" width="145" height="66" rx="12" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>
        <text x="102" y="104" text-anchor="middle" font-size="16" font-weight="900" fill="#1e3a8a">物質質量 (g)</text>
        <text x="102" y="124" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">天平秤出來的克數</text>
        <rect x="248" y="68" width="145" height="78" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="3"/>
        <text x="320" y="103" text-anchor="middle" font-size="18" font-weight="900" fill="#92400e">莫耳數 (mol)</text>
        <text x="320" y="126" text-anchor="middle" font-size="11.5" font-weight="800" fill="#b45309">反應係數比 ＝ 莫耳比</text>
        <rect x="466" y="74" width="145" height="66" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>
        <text x="538" y="104" text-anchor="middle" font-size="16" font-weight="900" fill="#14532d">分子／原子個數</text>
        <text x="538" y="124" text-anchor="middle" font-size="11.5" font-weight="700" fill="#15803d">實際粒子數目</text>
        <!-- 箭頭 -->
        <line x1="178" y1="92" x2="244" y2="92" stroke="#0284c7" stroke-width="2.5"/>
        <text x="211" y="84" text-anchor="middle" font-size="11" font-weight="900" fill="#0369a1">÷ 分子量 ➔</text>
        <line x1="244" y1="122" x2="178" y2="122" stroke="#dc2626" stroke-width="2.5"/>
        <text x="211" y="138" text-anchor="middle" font-size="11" font-weight="900" fill="#dc2626">← × 分子量</text>
        <line x1="396" y1="92" x2="462" y2="92" stroke="#16a34a" stroke-width="2.5"/>
        <text x="429" y="84" text-anchor="middle" font-size="11" font-weight="900" fill="#15803d">× 6×10²³ ➔</text>
        <line x1="462" y1="122" x2="396" y2="122" stroke="#7c3aed" stroke-width="2.5"/>
        <text x="429" y="138" text-anchor="middle" font-size="11" font-weight="900" fill="#6d28d9">← ÷ 6×10²³</text>
        <rect x="45" y="168" width="550" height="32" rx="8" fill="#0f172a"/>
        <text x="320" y="189" text-anchor="middle" font-size="12.5" font-weight="800" fill="#fde047">質量守恆：反應前總質量 ＝ 反應後總質量（有氣體產生時須密閉才測得相等！）</text>
      </svg>`
    },

    sci_g8_2_redox: {
      title: "金屬活性大排行（搶氧大戰勝負表）",
      caption: "活性越大的金屬越愛搶氧（易氧化，是強還原劑）；一旦搶到氧變成氧化物後就超安定、別人搶不走！",
      svg: `<svg viewBox="0 0 640 215" class="concept-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="640" height="215" rx="14" fill="#f8fafc"/>
        <text x="320" y="28" text-anchor="middle" font-size="15" font-weight="900" fill="#0f172a">活性大小順序：左邊打贏右邊，把氧搶過來！</text>
        <defs><linearGradient id="actGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#ef4444"/><stop offset="50%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#3b82f6"/></linearGradient></defs>
        <rect x="28" y="48" width="584" height="36" rx="10" fill="url(#actGrad)"/>
        <text x="320" y="72" text-anchor="middle" font-size="15" font-weight="900" fill="#ffffff" letter-spacing="3">鉀 鈉 鈣 鎂 鋁 ｜ 碳 ｜ 鋅 鐵 鉛 ｜ 氫 ｜ 銅 汞 銀 鉑 金</text>
        <text x="35" y="102" font-size="12" font-weight="900" fill="#dc2626">⬅ 活性最大（最容易氧化＝搶氧冠軍）</text>
        <text x="605" y="102" text-anchor="end" font-size="12" font-weight="900" fill="#1d4ed8">活性最小（最不容易生鏽） ➡</text>
        <!-- 實戰反應範例框 -->
        <rect x="35" y="118" width="570" height="78" rx="12" fill="#fffbeb" stroke="#f59e0b" stroke-width="2"/>
        <text x="320" y="144" text-anchor="middle" font-size="16" font-weight="900" fill="#0f172a">2 Mg ＋ CO₂  ➔  2 MgO ＋ C</text>
        <text x="165" y="170" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">鎂(Mg) 活性大 ➔ 搶走氧（氧化，當還原劑）</text>
        <text x="475" y="170" text-anchor="middle" font-size="12" font-weight="800" fill="#2563eb">二氧化碳(CO₂) 失去氧（還原，當氧化劑）</text>
        <text x="320" y="188" text-anchor="middle" font-size="11.5" font-weight="700" fill="#78350f">口訣：得氧＝氧化＝還原劑；失氧＝還原＝氧化劑（永遠成對同時發生！）</text>
      </svg>`
    },

    sci_g8_2_acid: {
      title: "pH 值 0～14 彩色酸鹼光譜與指示劑變色表",
      caption: "pH 每差 1，氫離子濃度 [H⁺] 就差 10 倍！酸液越稀釋 pH 越靠近 7（永遠不會超過 7 變鹼性）。",
      svg: `<svg viewBox="0 0 640 215" class="concept-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="640" height="215" rx="14" fill="#f8fafc"/>
        <text x="320" y="26" text-anchor="middle" font-size="15" font-weight="900" fill="#0f172a">pH 值酸鹼光譜（25°C）與指示劑速記</text>
        <defs><linearGradient id="phGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#dc2626"/><stop offset="25%" stop-color="#f97316"/>
          <stop offset="50%" stop-color="#22c55e"/><stop offset="75%" stop-color="#3b82f6"/><stop offset="100%" stop-color="#7c3aed"/>
        </linearGradient></defs>
        <rect x="36" y="46" width="568" height="32" rx="10" fill="url(#phGrad)"/>
        <text x="52" y="67" font-size="13" font-weight="900" fill="#fff">0 (強酸)</text>
        <text x="320" y="67" text-anchor="middle" font-size="14" font-weight="900" fill="#fff">7 (中性純水)</text>
        <text x="588" y="67" text-anchor="end" font-size="13" font-weight="900" fill="#fff">14 (強鹼)</text>
        <text x="150" y="98" text-anchor="middle" font-size="12.5" font-weight="900" fill="#b91c1c">⬅ [H⁺] &gt; [OH⁻]　酸性越強</text>
        <text x="490" y="98" text-anchor="middle" font-size="12.5" font-weight="900" fill="#5b21b6">[OH⁻] &gt; [H⁺]　鹼性越強 ➡</text>
        <!-- 三張指示劑卡 -->
        <rect x="36" y="114" width="180" height="82" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="126" y="135" text-anchor="middle" font-size="13" font-weight="900" fill="#0f172a">石蕊試紙</text>
        <text x="126" y="158" text-anchor="middle" font-size="12.5" font-weight="800" fill="#dc2626">酸 ➔ 紅色</text>
        <text x="126" y="180" text-anchor="middle" font-size="12.5" font-weight="800" fill="#2563eb">鹼 ➔ 藍色</text>
        <rect x="230" y="114" width="180" height="82" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="320" y="135" text-anchor="middle" font-size="13" font-weight="900" fill="#0f172a">酚酞指示劑</text>
        <text x="320" y="158" text-anchor="middle" font-size="12.5" font-weight="800" fill="#64748b">酸／中性 ➔ 無色</text>
        <text x="320" y="180" text-anchor="middle" font-size="12.5" font-weight="800" fill="#db2777">鹼 ➔ 粉紅色</text>
        <rect x="424" y="114" width="180" height="82" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="514" y="135" text-anchor="middle" font-size="13" font-weight="900" fill="#0f172a">酸鹼中和必考</text>
        <text x="514" y="158" text-anchor="middle" font-size="12" font-weight="800" fill="#15803d">酸 + 鹼 ➔ 鹽 + 水</text>
        <text x="514" y="180" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ea580c">必為放熱反應（變熱）</text>
      </svg>`
    },

    sci_g8_2_rate: {
      title: "加快反應速率 4 大開關 ＋ 動態平衡示意圖",
      caption: "粒子撞得越頻繁、撞得越用力（有效碰撞越多），反應就越快！注意催化劑只加快速率，不能增加最後的產物總量。",
      svg: `<svg viewBox="0 0 640 215" class="concept-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="640" height="215" rx="14" fill="#f8fafc"/>
        <text x="320" y="28" text-anchor="middle" font-size="15" font-weight="900" fill="#0f172a">讓反應變快的 4 大核心因素（增加有效碰撞）</text>
        <rect x="24" y="48" width="140" height="92" rx="12" fill="#fee2e2" stroke="#ef4444" stroke-width="2"/>
        <text x="94" y="74" text-anchor="middle" font-size="14" font-weight="900" fill="#991b1b">🔥 升高溫度</text>
        <text x="94" y="98" text-anchor="middle" font-size="12" fill="#7f1d1d">粒子跑更快</text>
        <text x="94" y="118" text-anchor="middle" font-size="12" fill="#7f1d1d">撞擊能量更大</text>
        <rect x="176" y="48" width="140" height="92" rx="12" fill="#dbeafe" stroke="#3b82f6" stroke-width="2"/>
        <text x="246" y="74" text-anchor="middle" font-size="14" font-weight="900" fill="#1e40af">🧪 提高濃度</text>
        <text x="246" y="98" text-anchor="middle" font-size="12" fill="#1e3a8a">同空間粒子變擠</text>
        <text x="246" y="118" text-anchor="middle" font-size="12" fill="#1e3a8a">碰撞頻率暴增</text>
        <rect x="328" y="48" width="140" height="92" rx="12" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
        <text x="398" y="74" text-anchor="middle" font-size="14" font-weight="900" fill="#92400e">✨ 磨粉(表面積)</text>
        <text x="398" y="98" text-anchor="middle" font-size="12" fill="#78350f">顆粒越細小</text>
        <text x="398" y="118" text-anchor="middle" font-size="12" fill="#78350f">總接觸面積越大</text>
        <rect x="480" y="48" width="136" height="92" rx="12" fill="#dcfce7" stroke="#22c55e" stroke-width="2"/>
        <text x="548" y="74" text-anchor="middle" font-size="14" font-weight="900" fill="#166534">⚡ 加催化劑</text>
        <text x="548" y="98" text-anchor="middle" font-size="12" fill="#14532d">改變反應途徑</text>
        <text x="548" y="118" text-anchor="middle" font-size="12" fill="#14532d">不增加產物總量</text>
        <rect x="36" y="158" width="568" height="40" rx="10" fill="#0f172a"/>
        <text x="320" y="183" text-anchor="middle" font-size="13" font-weight="800" fill="#7dd3fc">⚖️ 化學平衡＝「正反應速率 ＝ 逆反應速率」（動態進行不停，濃度維持定值！）</text>
      </svg>`
    },

    sci_g8_2_organic: {
      title: "酯化反應公式圖 ＋ 鏈狀／網狀聚合物結構對比",
      caption: "酯化反應需加濃硫酸當催化劑並隔水加熱，產物酯類有水果香味且浮在水面；鏈狀受熱可塑（可回收），網狀受熱不熔化！",
      svg: `<svg viewBox="0 0 640 215" class="concept-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="640" height="215" rx="14" fill="#f8fafc"/>
        <text x="320" y="26" text-anchor="middle" font-size="14.5" font-weight="900" fill="#0f172a">酯化反應流程（濃硫酸催化＋加熱）</text>
        <rect x="34" y="40" width="120" height="44" rx="10" fill="#fee2e2" stroke="#ef4444" stroke-width="2"/><text x="94" y="67" text-anchor="middle" font-size="13.5" font-weight="900" fill="#991b1b">有機酸 (-COOH)</text>
        <text x="172" y="68" text-anchor="middle" font-size="18" font-weight="900" fill="#334155">+</text>
        <rect x="190" y="40" width="110" height="44" rx="10" fill="#dbeafe" stroke="#3b82f6" stroke-width="2"/><text x="245" y="67" text-anchor="middle" font-size="13.5" font-weight="900" fill="#1e40af">醇類 (-OH)</text>
        <text x="340" y="55" text-anchor="middle" font-size="11" font-weight="800" fill="#b45309">濃硫酸・加熱</text>
        <text x="340" y="72" text-anchor="middle" font-size="18" font-weight="900" fill="#0f172a">══➔</text>
        <rect x="380" y="40" width="120" height="44" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/><text x="440" y="67" text-anchor="middle" font-size="13.5" font-weight="900" fill="#92400e">酯類 (水果香)</text>
        <text x="518" y="68" text-anchor="middle" font-size="18" font-weight="900" fill="#334155">+</text>
        <rect x="536" y="40" width="70" height="44" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><text x="571" y="67" text-anchor="middle" font-size="13.5" font-weight="900" fill="#0369a1">水 H₂O</text>
        <!-- 下半：鏈狀 vs 網狀 -->
        <rect x="34" y="106" width="276" height="92" rx="12" fill="#ffffff" stroke="#22c55e" stroke-width="2"/>
        <text x="172" y="128" text-anchor="middle" font-size="13.5" font-weight="900" fill="#166534">鏈狀聚合物（熱塑性）</text>
        <line x1="65" y1="150" x2="279" y2="150" stroke="#16a34a" stroke-width="4" stroke-dasharray="14,6"/>
        <line x1="65" y1="166" x2="279" y2="166" stroke="#16a34a" stroke-width="4" stroke-dasharray="14,6"/>
        <text x="172" y="188" text-anchor="middle" font-size="11.5" font-weight="700" fill="#14532d">受熱軟化可重塑（PE、寶特瓶、PVC）</text>
        <rect x="330" y="106" width="276" height="92" rx="12" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/>
        <text x="468" y="128" text-anchor="middle" font-size="13.5" font-weight="900" fill="#5b21b6">網狀聚合物（熱固性）</text>
        <line x1="365" y1="146" x2="570" y2="146" stroke="#7c3aed" stroke-width="3"/><line x1="365" y1="168" x2="570" y2="168" stroke="#7c3aed" stroke-width="3"/>
        <line x1="400" y1="146" x2="400" y2="168" stroke="#7c3aed" stroke-width="3"/><line x1="468" y1="146" x2="468" y2="168" stroke="#7c3aed" stroke-width="3"/><line x1="535" y1="146" x2="535" y2="168" stroke="#7c3aed" stroke-width="3"/>
        <text x="468" y="188" text-anchor="middle" font-size="11.5" font-weight="700" fill="#4c1d95">受熱不軟化不熔化（輪胎、電木開關）</text>
      </svg>`
    },

    sci_g8_2_force: {
      title: "液體壓力深度圖（P = h×d）＋ 阿基米德浮力受力圖",
      caption: "液壓只看「垂直深度 h 與液體密度 d」，跟容器形狀無關！浮體記「浮力＝物重」，沉體記「浮力＝排開液重＝沒入體積 × 液體密度」。",
      svg: `<svg viewBox="0 0 640 225" class="concept-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="640" height="225" rx="14" fill="#f8fafc"/>
        <!-- 左：液壓噴水 -->
        <text x="155" y="26" text-anchor="middle" font-size="14" font-weight="900" fill="#0f172a">液壓 P = h × d（越深噴越遠！）</text>
        <rect x="45" y="44" width="90" height="150" rx="6" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>
        <path d="M135,76 Q175,85 185,194" fill="none" stroke="#0284c7" stroke-width="2.5"/>
        <path d="M135,120 Q205,130 228,194" fill="none" stroke="#0284c7" stroke-width="3"/>
        <path d="M135,165 Q235,170 272,194" fill="none" stroke="#0369a1" stroke-width="3.5"/>
        <text x="90" y="80" text-anchor="middle" font-size="11" font-weight="800" fill="#0c4a6e">淺 h₁</text>
        <text x="90" y="124" text-anchor="middle" font-size="11" font-weight="800" fill="#0c4a6e">中 h₂</text>
        <text x="90" y="168" text-anchor="middle" font-size="11" font-weight="800" fill="#0c4a6e">深 h₃</text>
        <text x="235" y="150" font-size="11.5" font-weight="800" fill="#0369a1">越深壓力越大</text>
        <!-- 右：浮體 vs 沉體受力 -->
        <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="900" fill="#0f172a">浮力受力平衡圖（B 永遠向上）</text>
        <rect x="330" y="54" width="280" height="140" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
        <!-- 浮體 -->
        <rect x="368" y="44" width="54" height="36" rx="6" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>
        <line x1="395" y1="62" x2="395" y2="24" stroke="#16a34a" stroke-width="3"/><text x="404" y="34" font-size="11.5" font-weight="900" fill="#15803d">B (浮力)</text>
        <line x1="395" y1="62" x2="395" y2="108" stroke="#dc2626" stroke-width="3"/><text x="404" y="106" font-size="11.5" font-weight="900" fill="#dc2626">W (物重)</text>
        <text x="395" y="176" text-anchor="middle" font-size="12" font-weight="900" fill="#0f172a">浮體：B ＝ W</text>
        <!-- 沉體 -->
        <rect x="512" y="114" width="54" height="36" rx="6" fill="#94a3b8" stroke="#334155" stroke-width="2"/>
        <line x1="539" y1="132" x2="539" y2="96" stroke="#16a34a" stroke-width="3"/><text x="548" y="102" font-size="11.5" font-weight="900" fill="#15803d">B = V沒×d液</text>
        <line x1="539" y1="132" x2="539" y2="178" stroke="#dc2626" stroke-width="3"/><text x="548" y="172" font-size="11.5" font-weight="900" fill="#dc2626">W &gt; B</text>
        <text x="539" y="190" text-anchor="middle" font-size="11.5" font-weight="900" fill="#b91c1c">沉體：減輕重＝B</text>
      </svg>`
    },

    // ==================== 🧪 理化（國三上 4 章 ＋ 國三下 2 章） ====================
    sci_g9_1_motion: {
      title: "x-t 圖 vs v-t 圖 4 大關鍵判讀（看斜率與面積！）",
      caption: "x-t 圖的斜率＝速度（水平線＝靜止）；v-t 圖的斜率＝加速度（水平線＝等速），而且 v-t 圖線下「面積＝位移」！",
      svg: `<svg viewBox="0 0 640 220" class="concept-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="640" height="220" rx="14" fill="#f8fafc"/>
        <!-- 左：x-t 圖 -->
        <text x="165" y="26" text-anchor="middle" font-size="14" font-weight="900" fill="#0f172a">x-t 圖（位置－時間）</text>
        <line x1="50" y1="175" x2="280" y2="175" stroke="#334155" stroke-width="2"/><line x1="50" y1="175" x2="50" y2="42" stroke="#334155" stroke-width="2"/>
        <text x="280" y="192" text-anchor="end" font-size="11" font-weight="700">t</text><text x="42" y="50" text-anchor="end" font-size="12" font-weight="800">x</text>
        <line x1="50" y1="130" x2="255" y2="130" stroke="#64748b" stroke-width="3"/>
        <text x="258" y="134" font-size="11.5" font-weight="800" fill="#475569">靜止</text>
        <line x1="50" y1="175" x2="245" y2="55" stroke="#0284c7" stroke-width="3.2"/>
        <text x="200" y="64" font-size="11.5" font-weight="900" fill="#0369a1">斜直線＝等速</text>
        <text x="165" y="208" text-anchor="middle" font-size="12" font-weight="800" fill="#0369a1">斜率越陡 ➔ 速度越快</text>
        <!-- 右：v-t 圖 -->
        <text x="475" y="26" text-anchor="middle" font-size="14" font-weight="900" fill="#0f172a">v-t 圖（速度－時間）</text>
        <line x1="360" y1="175" x2="595" y2="175" stroke="#334155" stroke-width="2"/><line x1="360" y1="175" x2="360" y2="42" stroke="#334155" stroke-width="2"/>
        <text x="595" y="192" text-anchor="end" font-size="11" font-weight="700">t</text><text x="352" y="50" text-anchor="end" font-size="12" font-weight="800">v</text>
        <!-- 面積著色 -->
        <polygon points="360,175 360,130 560,55 560,175" fill="#fde68a" opacity="0.7"/>
        <line x1="360" y1="130" x2="560" y2="55" stroke="#dc2626" stroke-width="3.5"/>
        <text x="520" y="62" font-size="11.5" font-weight="900" fill="#b91c1c">等加速 (斜率=a)</text>
        <text x="468" y="148" text-anchor="middle" font-size="13" font-weight="900" fill="#92400e">黃色面積 ＝ 位移 Δx</text>
        <text x="475" y="208" text-anchor="middle" font-size="12" font-weight="800" fill="#b45309">面積＝(上底+下底)×高÷2</text>
      </svg>`
    },

    sci_g9_1_newton: {
      title: "牛頓三大運動定律一圖秒懂",
      caption: "沒合力＝維持原本運動（靜止或等速）；有合力＝產生加速度 F = ma；推牆壁同時牆壁也推你，作用力與反作用力作用在不同物體上，絕不能互相抵銷！",
      svg: `<svg viewBox="0 0 640 215" class="concept-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="640" height="215" rx="14" fill="#f8fafc"/>
        <rect x="20" y="24" width="190" height="168" rx="14" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
        <text x="115" y="50" text-anchor="middle" font-size="14" font-weight="900" fill="#1e3a8a">第一定律（慣性）</text>
        <text x="115" y="84" text-anchor="middle" font-size="18" font-weight="900" fill="#0369a1">合力 F = 0</text>
        <text x="115" y="114" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">靜者恆靜</text>
        <text x="115" y="136" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">動者恆作等速直線</text>
        <text x="115" y="168" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1d4ed8">例：急煞車身體往前傾</text>

        <rect x="225" y="24" width="190" height="168" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
        <text x="320" y="50" text-anchor="middle" font-size="14" font-weight="900" fill="#92400e">第二定律（加速度）</text>
        <text x="320" y="84" text-anchor="middle" font-size="20" font-weight="900" fill="#b45309">F = m × a</text>
        <text x="320" y="114" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">a 與合力 F 同方向</text>
        <text x="320" y="136" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">1 N = 1 kg·m/s²</text>
        <text x="320" y="168" text-anchor="middle" font-size="11.5" font-weight="800" fill="#b45309">質量越大越難加速</text>

        <rect x="430" y="24" width="190" height="168" rx="14" fill="#fce7f3" stroke="#db2777" stroke-width="2"/>
        <text x="525" y="50" text-anchor="middle" font-size="14" font-weight="900" fill="#9d174d">第三定律（反作用力）</text>
        <text x="525" y="84" text-anchor="middle" font-size="17" font-weight="900" fill="#be185d">F甲對乙 = −F乙對甲</text>
        <text x="525" y="114" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">大小相等・方向相反</text>
        <text x="525" y="136" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">同時產生・絕不抵銷</text>
        <text x="525" y="168" text-anchor="middle" font-size="11.5" font-weight="800" fill="#be185d">例：火箭噴氣往上升</text>
      </svg>`
    },

    sci_g9_1_energy: {
      title: "雲霄飛車力學能守恆圖（位能 U ↔ 動能 K）",
      caption: "光滑軌道無摩擦時，最高點「位能最大、動能最小」，最低點「動能最大、位能最小」，任一點的「位能＋動能」總和永遠不變！",
      svg: `<svg viewBox="0 0 640 220" class="concept-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="640" height="220" rx="14" fill="#f8fafc"/>
        <text x="320" y="26" text-anchor="middle" font-size="14.5" font-weight="900" fill="#0f172a">無摩擦時：總力學能 ＝ 位能 (mgh) ＋ 動能 (½mv²) ＝ 定值！</text>
        <!-- 軌道 -->
        <path d="M 60,66 Q 170,66 250,165 Q 320,210 410,130 Q 490,70 580,95" fill="none" stroke="#0284c7" stroke-width="4.5"/>
        <line x1="35" y1="186" x2="605" y2="186" stroke="#64748b" stroke-width="2" stroke-dasharray="6,4"/>
        <!-- A 最高點 -->
        <circle cx="85" cy="66" r="10" fill="#dc2626"/>
        <text x="85" y="48" text-anchor="middle" font-size="12" font-weight="900" fill="#dc2626">A 最高點</text>
        <text x="85" y="102" text-anchor="middle" font-size="11.5" font-weight="800" fill="#991b1b">位能 U 最大</text>
        <text x="85" y="118" text-anchor="middle" font-size="11.5" font-weight="700" fill="#475569">動能 K = 0</text>
        <!-- B 最低點 -->
        <circle cx="295" cy="180" r="10" fill="#16a34a"/>
        <text x="295" y="148" text-anchor="middle" font-size="12" font-weight="900" fill="#15803d">B 最低點</text>
        <text x="295" y="164" text-anchor="middle" font-size="11.5" font-weight="800" fill="#166534">動能 K 最大（速度最快！）</text>
        <text x="295" y="206" text-anchor="middle" font-size="11.5" font-weight="700" fill="#475569">位能 U = 0</text>
        <!-- C 中間點 -->
        <circle cx="515" cy="92" r="10" fill="#f59e0b"/>
        <text x="515" y="72" text-anchor="middle" font-size="12" font-weight="900" fill="#b45309">C 爬坡中</text>
        <text x="515" y="122" text-anchor="middle" font-size="11.5" font-weight="800" fill="#78350f">動能轉回位能</text>
        <text x="515" y="138" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0369a1">U + K 仍相等</text>
      </svg>`
    },

    sci_g9_1_ohm: {
      title: "串聯 vs 並聯電路 ＋ 歐姆定律（V = I × R）",
      caption: "串聯像單線道（電流處處相同、電壓相加）；並聯像多線道（電壓處處相同、電流分流相加），並聯越多總電阻反而越小！",
      svg: `<svg viewBox="0 0 640 220" class="concept-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="640" height="220" rx="14" fill="#f8fafc"/>
        <!-- 左：串聯 -->
        <rect x="20" y="20" width="285" height="182" rx="12" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
        <text x="162" y="44" text-anchor="middle" font-size="14" font-weight="900" fill="#0369a1">串聯電路（只有一條路）</text>
        <rect x="62" y="64" width="200" height="66" rx="6" fill="none" stroke="#334155" stroke-width="2.5"/>
        <rect x="92" y="54" width="48" height="20" rx="4" fill="#fde047" stroke="#ca8a04" stroke-width="2"/><text x="116" y="68" text-anchor="middle" font-size="11" font-weight="900">R₁</text>
        <rect x="184" y="54" width="48" height="20" rx="4" fill="#fde047" stroke="#ca8a04" stroke-width="2"/><text x="208" y="68" text-anchor="middle" font-size="11" font-weight="900">R₂</text>
        <text x="162" y="154" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f172a">電流相同：I總 = I₁ = I₂</text>
        <text x="162" y="174" text-anchor="middle" font-size="12.5" font-weight="800" fill="#dc2626">電壓相加：V總 = V₁ + V₂</text>
        <text x="162" y="193" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">總電阻：R總 = R₁ + R₂（變大）</text>
        <!-- 右：並聯 -->
        <rect x="335" y="20" width="285" height="182" rx="12" fill="#ffffff" stroke="#16a34a" stroke-width="2"/>
        <text x="477" y="44" text-anchor="middle" font-size="14" font-weight="900" fill="#15803d">並聯電路（分叉多條路）</text>
        <rect x="385" y="58" width="184" height="72" rx="6" fill="none" stroke="#334155" stroke-width="2.5"/>
        <line x1="385" y1="94" x2="569" y2="94" stroke="#334155" stroke-width="2.5"/>
        <rect x="453" y="48" width="48" height="20" rx="4" fill="#86efac" stroke="#16a34a" stroke-width="2"/><text x="477" y="62" text-anchor="middle" font-size="11" font-weight="900">R₁</text>
        <rect x="453" y="84" width="48" height="20" rx="4" fill="#86efac" stroke="#16a34a" stroke-width="2"/><text x="477" y="98" text-anchor="middle" font-size="11" font-weight="900">R₂</text>
        <text x="477" y="154" text-anchor="middle" font-size="12.5" font-weight="800" fill="#15803d">電壓相同：V總 = V₁ = V₂</text>
        <text x="477" y="174" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0369a1">電流相加：I總 = I₁ + I₂</text>
        <text x="477" y="193" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">總電阻變小：1/R總 = 1/R₁ + 1/R₂</text>
      </svg>`
    },

    sci_g9_2_power: {
      title: "家庭並聯用電安全圖 ＋ 電功率 P = I×V 速記",
      caption: "家裡電器全部「並聯」在 110V 上，開越多電器總電流越大；保險絲／無熔絲開關一定要「串聯」在總開關處才能在過載時保護全家！",
      svg: `<svg viewBox="0 0 640 215" class="concept-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="640" height="215" rx="14" fill="#f8fafc"/>
        <text x="320" y="26" text-anchor="middle" font-size="14.5" font-weight="900" fill="#0f172a">家庭用電安全：電器全並聯，保險絲串聯在總線路！</text>
        <!-- 電源與保險絲 -->
        <rect x="34" y="74" width="84" height="58" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2.5"/>
        <text x="76" y="100" text-anchor="middle" font-size="14" font-weight="900" fill="#991b1b">110 V</text>
        <text x="76" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">家用電源</text>
        <line x1="118" y1="88" x2="165" y2="88" stroke="#334155" stroke-width="3"/>
        <rect x="165" y="74" width="86" height="28" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
        <text x="208" y="92" text-anchor="middle" font-size="11.5" font-weight="900" fill="#92400e">保險絲(串聯)</text>
        <line x1="251" y1="88" x2="545" y2="88" stroke="#334155" stroke-width="3"/>
        <line x1="118" y1="120" x2="545" y2="120" stroke="#334155" stroke-width="3"/>
        <!-- 並聯電器 -->
        <line x1="320" y1="88" x2="320" y2="120" stroke="#0284c7" stroke-width="2.5"/><rect x="285" y="92" width="70" height="24" rx="5" fill="#dbeafe" stroke="#0284c7" stroke-width="1.5"/><text x="320" y="108" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">吹風機</text>
        <line x1="425" y1="88" x2="425" y2="120" stroke="#0284c7" stroke-width="2.5"/><rect x="390" y="92" width="70" height="24" rx="5" fill="#dbeafe" stroke="#0284c7" stroke-width="1.5"/><text x="425" y="108" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">微波爐</text>
        <line x1="530" y1="88" x2="530" y2="120" stroke="#0284c7" stroke-width="2.5"/><rect x="495" y="92" width="70" height="24" rx="5" fill="#dbeafe" stroke="#0284c7" stroke-width="1.5"/><text x="530" y="108" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">電視</text>
        <!-- 下方電費公式 -->
        <rect x="34" y="148" width="572" height="50" rx="10" fill="#0f172a"/>
        <text x="320" y="170" text-anchor="middle" font-size="13.5" font-weight="900" fill="#fde047">P = I × V = I²R = V²/R　｜　消耗電能 E = P × t</text>
        <text x="320" y="190" text-anchor="middle" font-size="12" font-weight="700" fill="#bae6fd">1 度電 ＝ 1 千瓦(kW) × 1 小時(hr) ＝ 3.6 × 10⁶ 焦耳</text>
      </svg>`
    },

    sci_g9_2_magnet: {
      title: "安培右手定則 ＋ 右手開掌定則（三個方向兩兩垂直！）",
      caption: "電生磁（握拳）：大拇指指電流、四指彎曲指磁場；磁受力（開掌）：大拇指＝電流 I、四指＝磁場 B、掌心推的方向＝受力 F！",
      svg: `<svg viewBox="0 0 640 215" class="concept-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="640" height="215" rx="14" fill="#f8fafc"/>
        <!-- 左：安培右手定則 -->
        <rect x="24" y="20" width="286" height="175" rx="12" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
        <text x="167" y="45" text-anchor="middle" font-size="14" font-weight="900" fill="#0369a1">① 安培右手定則（電生磁）</text>
        <line x1="120" y1="168" x2="120" y2="62" stroke="#dc2626" stroke-width="4"/>
        <polygon points="120,56 113,69 127,69" fill="#dc2626"/>
        <text x="80" y="82" font-size="12" font-weight="900" fill="#dc2626">大拇指</text>
        <text x="80" y="98" font-size="11.5" font-weight="800" fill="#dc2626">電流 I</text>
        <ellipse cx="120" cy="122" rx="46" ry="15" fill="none" stroke="#0284c7" stroke-width="3" stroke-dasharray="6,3"/>
        <text x="230" y="118" text-anchor="middle" font-size="12" font-weight="900" fill="#0369a1">四指環繞</text>
        <text x="230" y="136" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0369a1">磁場 B 方向</text>
        <text x="167" y="182" text-anchor="middle" font-size="11.5" font-weight="700" fill="#475569">螺線管：四指順電流，大拇指指 N 極</text>
        <!-- 右：右手開掌定則 -->
        <rect x="330" y="20" width="286" height="175" rx="12" fill="#ffffff" stroke="#16a34a" stroke-width="2"/>
        <text x="473" y="45" text-anchor="middle" font-size="14" font-weight="900" fill="#15803d">② 右手開掌定則（電動機受力）</text>
        <!-- 三軸互相垂直 -->
        <line x1="435" y1="138" x2="435" y2="68" stroke="#dc2626" stroke-width="3.5"/><polygon points="435,62 429,74 441,74" fill="#dc2626"/>
        <text x="435" y="56" text-anchor="middle" font-size="11.5" font-weight="900" fill="#dc2626">大拇指＝電流 I</text>
        <line x1="435" y1="138" x2="545" y2="138" stroke="#0284c7" stroke-width="3.5"/><polygon points="551,138 539,132 539,144" fill="#0284c7"/>
        <text x="556" y="142" font-size="11.5" font-weight="900" fill="#0369a1">四指＝磁場 B</text>
        <line x1="435" y1="138" x2="375" y2="174" stroke="#16a34a" stroke-width="3.5"/><polygon points="370,177 382,176 376,166" fill="#16a34a"/>
        <text x="462" y="178" text-anchor="middle" font-size="12" font-weight="900" fill="#15803d">掌心推出＝受力方向 F</text>
      </svg>`
    },

    // ==================== 📐 數學核心圖解（最需要看圖懂的關鍵章節） ====================
    g8_poly: {
      title: "乘法公式 (a + b)² 面積拼圖法（再也不會漏寫 2ab！）",
      caption: "把邊長 (a + b) 的大正方形切開，裡面剛好有 1 塊 a²、1 塊 b²，還有 2 塊長方形 ab，所以 (a + b)² = a² + 2ab + b²！",
      svg: `<svg viewBox="0 0 640 215" class="concept-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="640" height="215" rx="14" fill="#f8fafc"/>
        <rect x="65" y="28" width="105" height="105" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="117" y="86" text-anchor="middle" font-size="18" font-weight="900" fill="#1e3a8a">a²</text>
        <rect x="170" y="28" width="55" height="105" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="197" y="86" text-anchor="middle" font-size="15" font-weight="900" fill="#92400e">ab</text>
        <rect x="65" y="133" width="105" height="55" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="117" y="166" text-anchor="middle" font-size="15" font-weight="900" fill="#92400e">ab</text>
        <rect x="170" y="133" width="55" height="55" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="197" y="166" text-anchor="middle" font-size="16" font-weight="900" fill="#166534">b²</text>
        <text x="117" y="21" text-anchor="middle" font-size="13" font-weight="900" fill="#1e3a8a">a</text>
        <text x="197" y="21" text-anchor="middle" font-size="13" font-weight="900" fill="#166534">b</text>
        <text x="52" y="86" text-anchor="middle" font-size="13" font-weight="900" fill="#1e3a8a">a</text>
        <text x="52" y="164" text-anchor="middle" font-size="13" font-weight="900" fill="#166534">b</text>
        <!-- 右側公式卡片 -->
        <rect x="275" y="34" width="335" height="148" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
        <text x="442" y="64" text-anchor="middle" font-size="15" font-weight="900" fill="#0f172a">3 大必背乘法公式</text>
        <text x="295" y="96" font-size="14" font-weight="800" fill="#1d4ed8">① (a + b)² = a² + 2ab + b²</text>
        <text x="295" y="128" font-size="14" font-weight="800" fill="#b45309">② (a − b)² = a² − 2ab + b²</text>
        <text x="295" y="160" font-size="14" font-weight="800" fill="#15803d">③ (a + b)(a − b) = a² − b²</text>
      </svg>`
    },

    g8_pythagorean: {
      title: "畢氏定理（兩股平方和 ＝ 斜邊平方）",
      caption: "斜邊 c 永遠是直角對面最長的那一條！常考直角三角形邊長比：3-4-5、5-12-13、7-24-25、8-15-17。",
      svg: `<svg viewBox="0 0 640 215" class="concept-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="640" height="215" rx="14" fill="#f8fafc"/>
        <polygon points="90,175 260,175 90,55" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/>
        <rect x="90" y="157" width="18" height="18" fill="none" stroke="#dc2626" stroke-width="2.5"/>
        <text x="68" y="120" text-anchor="middle" font-size="16" font-weight="900" fill="#1e3a8a">股 a</text>
        <text x="175" y="198" text-anchor="middle" font-size="16" font-weight="900" fill="#1e3a8a">股 b</text>
        <text x="195" y="106" text-anchor="middle" font-size="16" font-weight="900" fill="#dc2626">斜邊 c（最長！）</text>
        <rect x="315" y="34" width="295" height="148" rx="12" fill="#0f172a"/>
        <text x="462" y="70" text-anchor="middle" font-size="22" font-weight="900" fill="#fde047">a² + b² = c²</text>
        <text x="462" y="106" text-anchor="middle" font-size="13.5" font-weight="800" fill="#bae6fd">必背 4 組畢氏數（秒殺考題）</text>
        <text x="462" y="134" text-anchor="middle" font-size="14" font-weight="800" fill="#ffffff">(3, 4, 5)　・　(5, 12, 13)</text>
        <text x="462" y="160" text-anchor="middle" font-size="14" font-weight="800" fill="#ffffff">(7, 24, 25)　・　(8, 15, 17)</text>
      </svg>`
    },

    g9_similar: {
      title: "相似三角形比例線段（上：全 ＝ 底：底！）",
      caption: "DE ∥ BC 時，求左右兩側線段可以用「上：下 ＝ 上：下」，但只要牽涉到底邊 DE 與 BC，一定要用「小三角形邊：大三角形全邊」！",
      svg: `<svg viewBox="0 0 640 215" class="concept-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="640" height="215" rx="14" fill="#f8fafc"/>
        <polygon points="150,32 55,185 245,185" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
        <line x1="108" y1="100" x2="192" y2="100" stroke="#dc2626" stroke-width="3.5"/>
        <text x="150" y="24" text-anchor="middle" font-size="14" font-weight="900" fill="#0f172a">A</text>
        <text x="42" y="192" font-size="14" font-weight="900" fill="#0f172a">B</text>
        <text x="252" y="192" font-size="14" font-weight="900" fill="#0f172a">C</text>
        <text x="94" y="102" text-anchor="end" font-size="14" font-weight="900" fill="#dc2626">D</text>
        <text x="206" y="102" font-size="14" font-weight="900" fill="#dc2626">E</text>
        <text x="150" y="94" text-anchor="middle" font-size="11.5" font-weight="900" fill="#dc2626">DE ∥ BC</text>
        <!-- 右側重點 -->
        <rect x="295" y="28" width="320" height="158" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
        <text x="315" y="58" font-size="14" font-weight="900" fill="#0369a1">① 兩側截線：AD : DB ＝ AE : EC</text>
        <text x="315" y="92" font-size="14" font-weight="900" fill="#dc2626">② 底邊比：DE : BC ＝ AD : AB（上:全！）</text>
        <text x="315" y="126" font-size="14" font-weight="900" fill="#15803d">③ 面積比 ＝ 邊長比的平方</text>
        <text x="315" y="158" font-size="13" font-weight="800" fill="#475569">△ADE 面積 : △ABC 面積 ＝ AD² : AB²</text>
      </svg>`
    },

    g9_circle: {
      title: "圓心角 vs 圓周角（永遠 2：1！）",
      caption: "對同一個弧時，圓心角＝弧度數，圓周角＝弧度數的一半！特別必考：直徑所對的圓周角一定是 90° 直角！",
      svg: `<svg viewBox="0 0 640 215" class="concept-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="640" height="215" rx="14" fill="#f8fafc"/>
        <circle cx="155" cy="112" r="76" fill="#ffffff" stroke="#0284c7" stroke-width="3"/>
        <circle cx="155" cy="112" r="4" fill="#dc2626"/>
        <text x="164" y="110" font-size="12" font-weight="900" fill="#dc2626">圓心 O</text>
        <!-- 弧 AB 與圓心角、圓周角 -->
        <polyline points="102,166 155,112 208,166" fill="none" stroke="#dc2626" stroke-width="2.5"/>
        <polyline points="102,166 155,36 208,166" fill="none" stroke="#16a34a" stroke-width="2.5"/>
        <text x="155" y="142" text-anchor="middle" font-size="13" font-weight="900" fill="#dc2626">2θ</text>
        <text x="155" y="72" text-anchor="middle" font-size="13" font-weight="900" fill="#15803d">θ</text>
        <text x="92" y="180" font-size="13" font-weight="900">A</text><text x="210" y="180" font-size="13" font-weight="900">B</text>
        <rect x="285" y="34" width="328" height="148" rx="12" fill="#fffbeb" stroke="#f59e0b" stroke-width="2"/>
        <text x="305" y="66" font-size="14" font-weight="900" fill="#dc2626">● 圓心角 ∠AOB ＝ 弧 AB 度數</text>
        <text x="305" y="100" font-size="14" font-weight="900" fill="#15803d">● 圓周角 ∠APB ＝ ½ 弧 AB ＝ ½ 圓心角</text>
        <text x="305" y="134" font-size="14" font-weight="900" fill="#0369a1">● 半圓（直徑）所對圓周角 ＝ 90°</text>
        <text x="305" y="164" font-size="13" font-weight="800" fill="#78350f">● 圓內接四邊形：對角互補（相加 180°）</text>
      </svg>`
    },

    g9_quadratic: {
      title: "二次函數拋物線 y = a(x − h)² + k 頂點與開口圖",
      caption: "a > 0 開口向上（有最小值 k）；a < 0 開口向下（有最大值 k）；頂點座標直接看括號內反號 (h, k)！",
      svg: `<svg viewBox="0 0 640 215" class="concept-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="640" height="215" rx="14" fill="#f8fafc"/>
        <!-- 左：a > 0 -->
        <text x="155" y="26" text-anchor="middle" font-size="14" font-weight="900" fill="#0369a1">a &gt; 0：開口向上（微笑）</text>
        <path d="M 75,52 Q 155,210 235,52" fill="none" stroke="#0284c7" stroke-width="3.5"/>
        <line x1="155" y1="42" x2="155" y2="178" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5,4"/>
        <circle cx="155" cy="131" r="6" fill="#dc2626"/>
        <text x="155" y="156" text-anchor="middle" font-size="12.5" font-weight="900" fill="#dc2626">最低點 (h, k)</text>
        <text x="155" y="196" text-anchor="middle" font-size="12" font-weight="800" fill="#0c4a6e">有最小值 y = k</text>
        <!-- 右：a < 0 -->
        <text x="485" y="26" text-anchor="middle" font-size="14" font-weight="900" fill="#b91c1c">a &lt; 0：開口向下（難過）</text>
        <path d="M 405,172 Q 485,14 565,172" fill="none" stroke="#dc2626" stroke-width="3.5"/>
        <line x1="485" y1="46" x2="485" y2="180" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5,4"/>
        <circle cx="485" cy="93" r="6" fill="#16a34a"/>
        <text x="485" y="78" text-anchor="middle" font-size="12.5" font-weight="900" fill="#15803d">最高點 (h, k)</text>
        <text x="485" y="196" text-anchor="middle" font-size="12" font-weight="800" fill="#991b1b">有最大值 y = k</text>
      </svg>`
    }
  };

  // 若單元尚未有專屬圖解，自動依該章節核心觀念繪製「視覺化觀念架構流程圖 SVG」，確保 62 章皆有圖解！
  function escXml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function buildGenericFlowSVG(unit) {
    const kps = (unit.keyPoints || []).slice(0, 3);
    const boxW = 186;
    const gap = 16;
    const startX = 24;
    const boxes = kps
      .map((kp, i) => {
        const x = startX + i * (boxW + gap);
        const colors = [
          { bg: "#dbeafe", stroke: "#2563eb", title: "#1e3a8a" },
          { bg: "#fef3c7", stroke: "#d97706", title: "#92400e" },
          { bg: "#dcfce7", stroke: "#16a34a", title: "#166534" }
        ][i % 3];
        const shortTitle = escXml(String(kp.title || "").slice(0, 12));
        const shortFormula = escXml(String(kp.formula || "").slice(0, 18));
        const arrow = i < kps.length - 1 ? `<text x="${x + boxW + gap / 2}" y="98" text-anchor="middle" font-size="16" font-weight="900" fill="#64748b">➔</text>` : "";
        return `
          <rect x="${x}" y="44" width="${boxW}" height="96" rx="12" fill="${colors.bg}" stroke="${colors.stroke}" stroke-width="2"/>
          <text x="${x + boxW / 2}" y="70" text-anchor="middle" font-size="12" font-weight="900" fill="${colors.title}">觀念 ${i + 1}</text>
          <text x="${x + boxW / 2}" y="94" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f172a">${shortTitle}</text>
          <text x="${x + boxW / 2}" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="${colors.title}">${shortFormula}</text>
          ${arrow}
        `;
      })
      .join("");
    return {
      title: `${unit.chapterLabel || ""} 觀念脈絡圖解（一步步連起來看）`,
      caption: `掌握這 ${kps.length} 個核心觀念的先後順序，搭配下方例題與記憶口訣，就能輕鬆拿穩本章分數！`,
      svg: `<svg viewBox="0 0 640 195" class="concept-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="640" height="195" rx="14" fill="#f8fafc"/>
        <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="900" fill="#0f172a">${escXml(unit.title)} ── 核心解題思維架構</text>
        ${boxes}
        <rect x="24" y="154" width="592" height="28" rx="8" fill="#0f172a"/>
        <text x="320" y="173" text-anchor="middle" font-size="12" font-weight="800" fill="#fde047">🧠 記憶口訣：${escXml(String(unit.mnemonic || "").slice(0, 36))}</text>
      </svg>`
    };
  }

  window.VisualDiagrams = {
    get(unit) {
      if (!unit) return null;
      return DIAGRAMS[unit.id] || buildGenericFlowSVG(unit);
    },
    hasCustom(unitId) {
      return Boolean(DIAGRAMS[unitId]);
    }
  };
})();
