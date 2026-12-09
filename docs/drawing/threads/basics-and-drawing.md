---
title: 螺纹五要素与规定画法
order: 10
---

# 螺纹五要素、工艺结构与规定画法

---

## 一、螺纹的形成与五要素

螺纹是在圆柱或圆锥表面上，沿着螺旋线所形成的具有相同剖面的连续凸起和沟槽。在圆柱（圆锥）外表面形成的称为**外螺纹**，在内表面形成的称为**内螺纹**。

决定螺纹几何形状的五个基本要素称为**螺纹五要素**：

| 序号 | 要素名称 | 符号 | 核心定义与考点说明 |
| :---: | :--- | :---: | :--- |
| 1 | **牙型** | `M` / `Tr` / `B` / `G` 等 | 通过螺纹轴线的剖面上的轮廓形状：三角形（$60^\circ$ 普通螺纹、$55^\circ$ 管螺纹）、梯形（$30^\circ$）、锯齿形（$3^\circ/30^\circ$）、矩形（非标准） |
| 2 | **直径（公称直径）** | $d, D$（大径）<br>$d_2, D_2$（中径）<br>$d_1, D_1$（小径） | **大径**：外螺纹牙顶 / 内螺纹牙底圆柱直径；**小径**：外螺纹牙底 / 内螺纹牙顶圆柱直径。<br>普通/梯形/锯齿螺纹的**公称直径 = 大径**；**管螺纹例外**，尺寸代号是管子近似内径（通径），不是大径！ |
| 3 | **线数** | $n$ | 沿一条螺旋线形成的为**单线螺纹**（$n=1$，多用于联接）；沿两条及以上等距螺旋线形成的为**多线螺纹**（$n \ge 2$，多用于传动） |
| 4 | **螺距与导程** | $P$（螺距）<br>$P_h$（导程） | **螺距 $P$**：相邻两牙在中径线上对应两点间的轴向距离。<br>**导程 $P_h$**：同一条螺旋线上相邻两牙在中径线上对应两点间的轴向距离（旋转一周轴向移动的距离）。<br>核心关系：$$P_h = n \cdot P$$（单线螺纹 $P_h = P$） |
| 5 | **旋向** | 右旋（省略）<br>左旋（`LH`） | 轴线竖直放置时，螺纹线**左低右高**为**右旋**（顺时针拧入）；**左高右低**为**左旋**（逆时针拧入）。 |

::: tip 旋合的充要条件（必考判断）
一对内、外螺纹能够顺利旋合，必须满足**五要素完全相同**：牙型、公称直径、螺距（及导程）、线数、旋向全部一致。
:::

### 标准螺纹、特殊螺纹与非标准螺纹

- **标准螺纹**：牙型、公称直径、螺距**三项均符合国家标准**（如 `M`、`Tr`、`B`、`G`、`Rc`、`Rp`、`R`）。
- **特殊螺纹**：**牙型符合标准**，但大径或螺距不符合标准（标注时在特征代号前加“**特**”字，如 `特M20×1.8`）。
- **非标准螺纹**：**牙型不符合标准**（如矩形螺纹），没有标准代号，图样上必须画出牙型放大图并注全全部尺寸。

---

## 二、螺纹的常见工艺结构

1. **螺纹倒角**：为了便于对准旋入并保护端部螺纹不被碰伤，螺纹起点通常加工 $45^\circ$ 倒角（如 `C2`）。
2. **螺纹退刀槽**：车削螺纹时为方便退刀，在螺纹末端车出比小径略小的环形沟槽（槽宽×槽径），保证螺纹能完整车到根部。
3. **螺纹收尾（螺尾）**：无退刀槽时刀具逐渐退出形成的不完整牙，一般**不画**；需要表示时，与轴线成 $30^\circ$ 的**细实线**画出。
4. **钻孔与攻丝深度（盲孔）**：
   - 先用麻花钻钻底孔，孔底有标准 **$120^\circ$ 锥顶角**（画图时不必严格用量角器，目测 $120^\circ$ 即可，钻孔深度不含锥坑）。
   - 再用丝锥攻丝，**钻孔深度应大于螺纹有效深度**，经验差值约为 **$0.5D$**（为丝锥切削锥与切屑留出空间）。

---

## 三、螺纹的规定画法（GB/T 4459.1）

工程图样中**严禁画真实螺旋线投影**，一律按国家标准采用**粗实线 + 细实线**的规定画法。

### 核心总口诀（先背这 5 条）

1. **牙顶用粗实线，牙底用细实线**（外螺纹大径粗、小径细；内螺纹小径粗、大径细）。
2. **螺纹终止线用粗实线**（垂直于轴线，跨满大径范围）。
3. **在垂直于轴线的视图中**：牙顶圆画**完整粗实线圆**，牙底圆画**约 $\frac{3}{4}$ 圈细实线圆**，**倒角圆一律省略不画**！
4. **剖视图中，剖面线必须画到粗实线为止**（会穿过细实线！）。
5. **内外螺纹旋合部分，按外螺纹的画法绘制**，其余未旋合部分各自按原规定画法绘制。

---

### 1. 外螺纹的规定画法

- **主视图（平行于轴线）**：大径 $d$ 画**粗实线**；小径 $d_1 \approx 0.85d$ 画**细实线**，并且细实线必须**画入倒角区**；螺纹终止线画**粗实线**。
- **左视图（垂直于轴线）**：大径圆画完整**粗实线圆**；小径圆画约 **$\frac{3}{4}$ 圈细实线圆**；倒角圆**不画**。

<div style="overflow-x:auto;margin:1rem 0;">
<svg viewBox="0 0 620 210" style="max-width:620px;width:100%;height:auto;display:block;margin:0 auto;color:var(--vp-c-text-1);" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="外螺纹规定画法示意图">
  <!-- 中心线 -->
  <line x1="30" y1="105" x2="360" y2="105" stroke="var(--vp-c-brand-1)" stroke-width="0.9" stroke-dasharray="16 4 2 4"/>
  <line x1="420" y1="105" x2="580" y2="105" stroke="var(--vp-c-brand-1)" stroke-width="0.9" stroke-dasharray="16 4 2 4"/>
  <line x1="500" y1="25" x2="500" y2="185" stroke="var(--vp-c-brand-1)" stroke-width="0.9" stroke-dasharray="16 4 2 4"/>

  <!-- 主视图：光杆段与外螺纹主体 -->
  <!-- 左端轴段粗实线 -->
  <polyline points="60,55 320,55 335,70 335,140 320,155 60,155 60,55" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="miter"/>
  <!-- 倒角竖线（粗实线） -->
  <line x1="320" y1="55" x2="320" y2="155" stroke="currentColor" stroke-width="2.4"/>
  <!-- 螺纹终止线（粗实线） -->
  <line x1="175" y1="55" x2="175" y2="155" stroke="currentColor" stroke-width="2.4"/>
  <!-- 小径细实线（画入倒角区，约 0.85d） -->
  <line x1="175" y1="67" x2="332" y2="67" stroke="currentColor" stroke-width="1"/>
  <line x1="175" y1="143" x2="332" y2="143" stroke="currentColor" stroke-width="1"/>

  <!-- 左视图：大径完整粗实线圆 + 小径 3/4 细实线圆 -->
  <circle cx="500" cy="105" r="50" fill="none" stroke="currentColor" stroke-width="2.4"/>
  <!-- 3/4 细实线圆 (r=38)，左上象限开口 -->
  <path d="M 500 67 A 38 38 0 1 1 462 105" fill="none" stroke="currentColor" stroke-width="1"/>

  <!-- 标注文字 -->
  <text x="175" y="34" font-size="12" text-anchor="middle" fill="var(--vp-c-brand-1)">螺纹终止线(粗实线)</text>
  <line x1="175" y1="38" x2="175" y2="53" stroke="var(--vp-c-brand-1)" stroke-width="1"/>

  <text x="255" y="47" font-size="12" text-anchor="middle" fill="currentColor">牙顶 / 大径 d (粗实线)</text>
  <text x="255" y="180" font-size="12" text-anchor="middle" fill="var(--vp-c-text-2)">牙底 / 小径 d₁≈0.85d (细实线画入倒角)</text>
  <line x1="255" y1="166" x2="255" y2="144" stroke="var(--vp-c-text-2)" stroke-width="0.9"/>

  <text x="500" y="185" font-size="12" text-anchor="middle" fill="var(--vp-c-text-2)">外圆粗实线 · 内圆3/4细实线(倒角圆不画)</text>
</svg>
</div>

---

### 2. 内螺纹的规定画法（以盲孔全剖视图为例）

- **剖视图（平行于轴线）**：
  - 牙顶（小径 $D_1$，内侧）画**粗实线**，向下延伸至 $120^\circ$ 钻孔锥顶。
  - 牙底（大径 $D$，外侧）画**细实线**，画到**螺纹终止线（粗实线）**为止。
  - **剖面线画到粗实线（$D_1$）为止**，注意剖面线要直接穿过表示大径的细实线！
  - 若内螺纹**不剖**，大径、小径和终止线在不可见时一律改画为**细虚线**。
- **俯视图（垂直于轴线）**：小径圆（内圆）画完整**粗实线圆**；大径圆（外圆）画约 **$\frac{3}{4}$ 圈细实线圆**；倒角圆不画。

<div style="overflow-x:auto;margin:1rem 0;">
<svg viewBox="0 0 620 230" style="max-width:620px;width:100%;height:auto;display:block;margin:0 auto;color:var(--vp-c-text-1);" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="内螺纹盲孔剖视规定画法示意图">
  <defs>
    <pattern id="hatch-inner" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="10" stroke="var(--vp-c-text-2)" stroke-width="0.9"/>
    </pattern>
  </defs>

  <!-- 剖面区域填充（画到粗实线 D1 为止，穿过细实线 D！） -->
  <polygon points="85,35 156,35 170,49 170,155 205,175 240,155 240,49 254,35 325,35 325,195 85,195" fill="url(#hatch-inner)"/>

  <!-- 中心线 -->
  <line x1="205" y1="20" x2="205" y2="210" stroke="var(--vp-c-brand-1)" stroke-width="0.9" stroke-dasharray="16 4 2 4"/>
  <line x1="420" y1="115" x2="580" y2="115" stroke="var(--vp-c-brand-1)" stroke-width="0.9" stroke-dasharray="16 4 2 4"/>
  <line x1="500" y1="35" x2="500" y2="195" stroke="var(--vp-c-brand-1)" stroke-width="0.9" stroke-dasharray="16 4 2 4"/>

  <!-- 工件外轮廓与内孔粗实线 -->
  <polyline points="156,35 85,35 85,195 325,195 325,35 254,35" fill="none" stroke="currentColor" stroke-width="2.4"/>
  <!-- 孔口45°倒角 + 小径 D1 + 120° 锥底（粗实线） -->
  <polyline points="156,35 170,49 170,155 205,175 240,155 240,49 254,35" fill="none" stroke="currentColor" stroke-width="2.4"/>
  <!-- 倒角底边粗实线（可见轮廓） -->
  <line x1="170" y1="49" x2="240" y2="49" stroke="currentColor" stroke-width="2.4"/>
  <!-- 螺纹终止线（粗实线，跨大径 D 范围） -->
  <line x1="158" y1="120" x2="252" y2="120" stroke="currentColor" stroke-width="2.4"/>
  <!-- 钻孔底平线（粗实线，锥顶交线） -->
  <line x1="170" y1="155" x2="240" y2="155" stroke="currentColor" stroke-width="2.4"/>
  <!-- 大径 D 细实线（画入倒角斜线，下至螺纹终止线） -->
  <line x1="158" y1="37" x2="158" y2="120" stroke="currentColor" stroke-width="1"/>
  <line x1="252" y1="37" x2="252" y2="120" stroke="currentColor" stroke-width="1"/>

  <!-- 俯视图：内圆完整粗实线(D1)，外圆 3/4 细实线(D) -->
  <circle cx="500" cy="115" r="35" fill="none" stroke="currentColor" stroke-width="2.4"/>
  <path d="M 500 68 A 47 47 0 1 1 453 115" fill="none" stroke="currentColor" stroke-width="1"/>

  <!-- 标注 -->
  <text x="58" y="80" font-size="11.5" text-anchor="middle" fill="var(--vp-c-text-2)">大径 D</text>
  <text x="58" y="95" font-size="11.5" text-anchor="middle" fill="var(--vp-c-text-2)">(细实线)</text>
  <line x1="82" y1="86" x2="157" y2="86" stroke="var(--vp-c-text-2)" stroke-width="0.9"/>

  <text x="355" y="124" font-size="11.5" text-anchor="start" fill="var(--vp-c-brand-1)">螺纹终止线(粗)</text>
  <line x1="254" y1="120" x2="351" y2="120" stroke="var(--vp-c-brand-1)" stroke-width="1"/>

  <text x="205" y="216" font-size="12" text-anchor="middle" fill="var(--vp-c-text-2)">剖面线画到粗实线(小径D₁) · 孔底锥角120°</text>
  <text x="500" y="216" font-size="12" text-anchor="middle" fill="var(--vp-c-text-2)">内圆粗实线 · 外圆3/4细实线</text>
</svg>
</div>

---

### 3. 内、外螺纹旋合的规定画法（改错题重灾区！）

- **旋合区按外螺纹画**：大径画**粗实线**，小径画**细实线**。
- **未旋合区各自按原画法**：外螺纹露出部分仍大径粗、小径细；内螺纹未旋合孔段仍小径粗、大径细。
- **对齐原则**：外螺纹大径（粗）与内螺纹大径（细）**共线**；外螺纹小径（细）与内螺纹小径（粗）**共线**。
- **剖面线规则**：实心螺杆（外螺纹件）**不画剖面线**；螺母/基体剖面线在**旋合区画到外螺纹大径粗实线**，在**未旋合内孔区画到内螺纹小径粗实线**！

<div style="overflow-x:auto;margin:1rem 0;">
<svg viewBox="0 0 540 245" style="max-width:540px;width:100%;height:auto;display:block;margin:0 auto;color:var(--vp-c-text-1);" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="内外螺纹旋合规定画法示意图">
  <defs>
    <pattern id="hatch-mate" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="10" stroke="var(--vp-c-text-2)" stroke-width="0.9"/>
    </pattern>
  </defs>

  <!-- 旋合下方未旋合基体 + 旋合两侧基体剖面填充 -->
  <!-- 在旋合区(y=80~140)剖面线只画到大径(x=220,320)；下方未旋合区(y=140~190)画到小径(x=232,308) -->
  <polygon points="120,80 220,80 220,140 232,140 232,190 270,212 308,190 308,140 320,140 320,80 420,80 420,225 120,225" fill="url(#hatch-mate)"/>

  <!-- 中心线 -->
  <line x1="270" y1="15" x2="270" y2="232" stroke="var(--vp-c-brand-1)" stroke-width="0.9" stroke-dasharray="16 4 2 4"/>

  <!-- 基体外轮廓 -->
  <polyline points="220,80 120,80 120,225 420,225 420,80 320,80" fill="none" stroke="currentColor" stroke-width="2.4"/>

  <!-- 外螺纹杆（不剖，从上伸入至 y=140，端部带45°倒角） -->
  <polyline points="220,25 220,126 234,140 306,140 320,126 320,25 220,25" fill="none" stroke="currentColor" stroke-width="2.4"/>
  <!-- 外螺纹终止线（y=55，在基体上方） -->
  <line x1="220" y1="55" x2="320" y2="55" stroke="currentColor" stroke-width="2.4"/>
  <!-- 外螺纹倒角上边粗实线 -->
  <line x1="220" y1="126" x2="320" y2="126" stroke="currentColor" stroke-width="2.4"/>
  <!-- 外螺纹小径细实线（从终止线画入45°倒角斜线，在旋合区也为细实线） -->
  <line x1="232" y1="55" x2="232" y2="138" stroke="currentColor" stroke-width="1"/>
  <line x1="308" y1="55" x2="308" y2="138" stroke="currentColor" stroke-width="1"/>

  <!-- 内螺纹未旋合段（y=138~168 螺纹段 + y=168~190 钻孔光孔段 + 120° 锥底） -->
  <!-- 内螺纹小径粗实线（与外螺纹小径 x=232/308 共线！） -->
  <polyline points="232,138 232,190 270,212 308,190 308,138" fill="none" stroke="currentColor" stroke-width="2.4"/>
  <line x1="232" y1="190" x2="308" y2="190" stroke="currentColor" stroke-width="2.4"/>
  <!-- 内螺纹终止线（粗实线，跨大径 x=220~320） -->
  <line x1="220" y1="168" x2="320" y2="168" stroke="currentColor" stroke-width="2.4"/>
  <!-- 内螺纹未旋合段大径细实线（与外螺纹大径 x=220/320 共线！） -->
  <line x1="220" y1="126" x2="220" y2="168" stroke="currentColor" stroke-width="1"/>
  <line x1="320" y1="126" x2="320" y2="168" stroke="currentColor" stroke-width="1"/>

  <!-- 右侧标注引导 -->
  <text x="342" y="59" font-size="11.5" fill="var(--vp-c-text-2)">外螺纹终止线(粗)</text>
  <line x1="322" y1="55" x2="339" y2="55" stroke="var(--vp-c-text-2)" stroke-width="0.9"/>

  <text x="430" y="110" font-size="11.5" fill="var(--vp-c-brand-1)">旋合区：按外螺纹画</text>
  <text x="430" y="125" font-size="11" fill="var(--vp-c-text-2)">剖面线画到大径粗线</text>
  <line x1="321" y1="112" x2="426" y2="112" stroke="var(--vp-c-brand-1)" stroke-width="0.9"/>

  <text x="430" y="158" font-size="11.5" fill="currentColor">未旋合内螺纹区</text>
  <text x="430" y="173" font-size="11" fill="var(--vp-c-text-2)">剖面线画到小径粗线</text>
  <line x1="321" y1="168" x2="426" y2="168" stroke="var(--vp-c-text-2)" stroke-width="0.9"/>
</svg>
</div>

---

## 四、画法改错题常见 6 大陷阱

| 错误现象 | 正确画法 |
| :--- | :--- |
| 剖面线只画到表示大径的**细实线**就停了 | 剖面线**必须穿过细实线**，画到表示牙顶的**粗实线**为止 |
| 外螺纹小径细实线未画入 $45^\circ$ 倒角区 | 外螺纹细实线必须**画进倒角区**（直到倒角斜线） |
| 端面视图把 $45^\circ$ 倒角圆画出来了 | 端面视图中**倒角圆一律省略不画** |
| 螺纹终止线画成细实线，或只画到小径处 | 螺纹终止线是**粗实线**，且必须画到**大径**处 |
| 旋合区把内螺纹的小径也画成粗实线 | 旋合区严格按**外螺纹画法**：大径粗、小径细 |
| 盲孔钻孔深度画得和螺纹终止线一样深，或锥顶画成 $90^\circ$ / 平底 | 钻孔深度必须**大于**螺纹深度（约多 $0.5D$），且底部画 **$120^\circ$ 锥顶角** |
