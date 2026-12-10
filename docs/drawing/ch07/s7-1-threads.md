---
title: 7.1.1 螺纹要素、画法与国标标记
order: 10
---

# 7.1.1 螺纹五要素、规定画法与标准标记

> **对应教材**：《图学基础教程（第3版）》第 7 章 7.1（p.186 ~ 192）  
> **对应课堂**：第 11 次课 + 第 12 次课开头回顾与 p.89 改错精讲（`00:00–00:23`）

---

## 一、螺纹的五要素与加工工艺原理

### 1. 螺纹五要素（旋合的充要条件）

决定螺纹几何形状的五个基本要素称为**螺纹五要素**。一对内、外螺纹能够顺利旋合，必须满足**五要素完全相同**：

| 序号 | 要素 | 符号 | 核心定义与考点提示 |
| :---: | :--- | :---: | :--- |
| 1 | **牙型** | `M` / `Tr` / `B` / `G` 等 | 轴向剖面轮廓形状：三角形（$60^\circ$ 普通螺纹、$55^\circ$ 管螺纹）、梯形（$30^\circ$）、锯齿形（$3^\circ/30^\circ$）、矩形（非标准） |
| 2 | **直径（公称直径）** | 大径 $d, D$<br>中径 $d_2, D_2$<br>小径 $d_1, D_1$ | 普通/梯形/锯齿螺纹的**公称直径 = 大径**；**管螺纹例外**，尺寸代号是管子近似内径（通径），不是大径！ |
| 3 | **线数** | $n$ | 单线（$n=1$，联接用）或多线（$n \ge 2$，传动用） |
| 4 | **螺距与导程** | $P$（螺距）<br>$P_h$（导程） | 相邻两牙轴向距为螺距 $P$；同一条螺旋线转一圈前进的距离为导程 $P_h$，满足：$$P_h = n \cdot P$$ |
| 5 | **旋向** | 右旋（省略）<br>左旋（`LH`） | 轴线竖直放时，螺纹线**左低右高**为右旋，**左高右低**为左旋 |

### 2. 老师课堂核心强调：从“加工工艺”理解螺纹结构

第 12 次课老师专门播放了车削外螺纹、退刀槽、钻孔与攻丝加工视频，并反复强调**不能死背图形，必须按加工三步骤去理解**：

1. **加工外螺纹**：工件旋转 + 车刀直线进给车出螺旋槽；末端常加工**退刀槽**或 $45^\circ$ **倒角**。
2. **加工内螺纹（盲孔）**：
   - **第 1 步：钻底孔**（麻花钻钻出光孔，孔底天然带有 **$120^\circ$ 锥顶角**，孔口倒角）；
   - **第 2 步：攻丝加工内螺纹**（丝锥攻入，形成有效螺纹段和**螺纹终止线**；由于丝锥前端有切削锥，**钻孔深度必须大于螺纹深度**，经验差约 $0.5D$）；
   - **第 3 步：内外螺纹旋合**（因此旋合图从下往上天然分为三段：**钻孔光孔段 → 未旋合内螺纹段 → 内外螺纹旋合段**）。

---

## 二、螺纹的规定画法（GB/T 4459.1）

老师课堂总结的**三大必查要素**（画图和改错每次先查这三项）：
1. **大径线与小径线**（牙顶粗实线“摸得着”、牙底细实线“摸不着”）；
2. **螺纹终止线**（粗实线，跨大径范围，绝不能漏！）；
3. **圆视图上的 $\frac{3}{4}$ 细实线圆**（倒角圆一律省略不画！）。

### 1. 外螺纹画法

- **平行于轴线视图**：大径 $d$ 画**粗实线**，小径 $d_1 \approx 0.85d$ 画**细实线**（**必须画入 $45^\circ$ 倒角区**），螺纹终止线画**粗实线**。
- **垂直于轴线视图**：大径圆画完整**粗实线圆**，小径圆画约 **$\frac{3}{4}$ 圈细实线圆**，**倒角圆不画**。

<div style="overflow-x:auto;margin:1rem 0;">
<svg viewBox="0 0 620 210" style="max-width:620px;width:100%;height:auto;display:block;margin:0 auto;color:var(--vp-c-text-1);" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="外螺纹规定画法示意图">
  <line x1="30" y1="105" x2="360" y2="105" stroke="var(--vp-c-brand-1)" stroke-width="0.9" stroke-dasharray="16 4 2 4"/>
  <line x1="420" y1="105" x2="580" y2="105" stroke="var(--vp-c-brand-1)" stroke-width="0.9" stroke-dasharray="16 4 2 4"/>
  <line x1="500" y1="25" x2="500" y2="185" stroke="var(--vp-c-brand-1)" stroke-width="0.9" stroke-dasharray="16 4 2 4"/>
  <polyline points="60,55 320,55 335,70 335,140 320,155 60,155 60,55" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="miter"/>
  <line x1="320" y1="55" x2="320" y2="155" stroke="currentColor" stroke-width="2.4"/>
  <line x1="175" y1="55" x2="175" y2="155" stroke="currentColor" stroke-width="2.4"/>
  <line x1="175" y1="67" x2="332" y2="67" stroke="currentColor" stroke-width="1"/>
  <line x1="175" y1="143" x2="332" y2="143" stroke="currentColor" stroke-width="1"/>
  <circle cx="500" cy="105" r="50" fill="none" stroke="currentColor" stroke-width="2.4"/>
  <path d="M 500 67 A 38 38 0 1 1 462 105" fill="none" stroke="currentColor" stroke-width="1"/>
  <text x="175" y="34" font-size="12" text-anchor="middle" fill="var(--vp-c-brand-1)">螺纹终止线(粗实线)</text>
  <line x1="175" y1="38" x2="175" y2="53" stroke="var(--vp-c-brand-1)" stroke-width="1"/>
  <text x="255" y="47" font-size="12" text-anchor="middle" fill="currentColor">牙顶 / 大径 d (粗实线)</text>
  <text x="255" y="180" font-size="12" text-anchor="middle" fill="var(--vp-c-text-2)">牙底 / 小径 d₁≈0.85d (细实线画入倒角)</text>
  <line x1="255" y1="166" x2="255" y2="144" stroke="var(--vp-c-text-2)" stroke-width="0.9"/>
  <text x="500" y="185" font-size="12" text-anchor="middle" fill="var(--vp-c-text-2)">外圆粗实线 · 内圆3/4细实线(倒角圆不画)</text>
</svg>
</div>

### 2. 内螺纹画法（盲孔剖视）

- **剖视图**：牙顶（小径 $D_1$）画**粗实线**，牙底（大径 $D$）画**细实线**；**剖面线必须穿过细实线，一直画到粗实线（$D_1$）为止**（因为大径与小径之间实际存在被切开的螺纹牙材料！）。
- **圆视图**：内圆（小径 $D_1$）画完整**粗实线圆**，外圆（大径 $D$）画约 **$\frac{3}{4}$ 圈细实线圆**，倒角圆不画。

<div style="overflow-x:auto;margin:1rem 0;">
<svg viewBox="0 0 620 230" style="max-width:620px;width:100%;height:auto;display:block;margin:0 auto;color:var(--vp-c-text-1);" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="内螺纹盲孔剖视规定画法示意图">
  <defs>
    <pattern id="hatch-inner" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="10" stroke="var(--vp-c-text-2)" stroke-width="0.9"/>
    </pattern>
  </defs>
  <polygon points="85,35 156,35 170,49 170,155 205,175 240,155 240,49 254,35 325,35 325,195 85,195" fill="url(#hatch-inner)"/>
  <line x1="205" y1="20" x2="205" y2="210" stroke="var(--vp-c-brand-1)" stroke-width="0.9" stroke-dasharray="16 4 2 4"/>
  <line x1="420" y1="115" x2="580" y2="115" stroke="var(--vp-c-brand-1)" stroke-width="0.9" stroke-dasharray="16 4 2 4"/>
  <line x1="500" y1="35" x2="500" y2="195" stroke="var(--vp-c-brand-1)" stroke-width="0.9" stroke-dasharray="16 4 2 4"/>
  <polyline points="156,35 85,35 85,195 325,195 325,35 254,35" fill="none" stroke="currentColor" stroke-width="2.4"/>
  <polyline points="156,35 170,49 170,155 205,175 240,155 240,49 254,35" fill="none" stroke="currentColor" stroke-width="2.4"/>
  <line x1="170" y1="49" x2="240" y2="49" stroke="currentColor" stroke-width="2.4"/>
  <line x1="158" y1="120" x2="252" y2="120" stroke="currentColor" stroke-width="2.4"/>
  <line x1="170" y1="155" x2="240" y2="155" stroke="currentColor" stroke-width="2.4"/>
  <line x1="158" y1="37" x2="158" y2="120" stroke="currentColor" stroke-width="1"/>
  <line x1="252" y1="37" x2="252" y2="120" stroke="currentColor" stroke-width="1"/>
  <circle cx="500" cy="115" r="35" fill="none" stroke="currentColor" stroke-width="2.4"/>
  <path d="M 500 68 A 47 47 0 1 1 453 115" fill="none" stroke="currentColor" stroke-width="1"/>
  <text x="58" y="80" font-size="11.5" text-anchor="middle" fill="var(--vp-c-text-2)">大径 D</text>
  <text x="58" y="95" font-size="11.5" text-anchor="middle" fill="var(--vp-c-text-2)">(细实线)</text>
  <line x1="82" y1="86" x2="157" y2="86" stroke="var(--vp-c-text-2)" stroke-width="0.9"/>
  <text x="355" y="124" font-size="11.5" text-anchor="start" fill="var(--vp-c-brand-1)">螺纹终止线(粗)</text>
  <line x1="254" y1="120" x2="351" y2="120" stroke="var(--vp-c-brand-1)" stroke-width="1"/>
  <text x="205" y="216" font-size="12" text-anchor="middle" fill="var(--vp-c-text-2)">剖面线画到粗实线(小径D₁) · 孔底锥角120°</text>
  <text x="500" y="216" font-size="12" text-anchor="middle" fill="var(--vp-c-text-2)">内圆粗实线 · 外圆3/4细实线</text>
</svg>
</div>

### 3. 内、外螺纹旋合画法（第 12 次课 Slide 1 重点）

- **对齐规则**：**大径线对大径线**，**小径线对小径线**。
- **旋合区按外螺纹画**：旋合区内大径画粗实线、小径画细实线；**其余未旋合部分按各自原规定画**。
- **剖面线方向**：实心螺杆按不剖画；若横向切出**断面图 `A-A`**（垂直于轴线切过旋合区），内、外螺纹件分别属于两个零件，**剖面线方向必须相反**（例如外圈内螺纹零件画 $45^\circ$、内圈外螺纹零件画 $135^\circ$），且断面图中旋合处仍按外螺纹画（大径粗圆、小径在内部画 $\frac{3}{4}$ 细圆）！

::: warning 老师在 p.89 特别提醒：分清“左视图”还是“断面图 A-A”！
- 若右侧图**没有**标剖切符号 `A-A`，它是**左视图**（不画剖面线）；
- 若标了 **`A-A`**，它是**断面图 / 剖视图**（实体区域必须画剖面线，且两零件旋合切开时剖面线方向相反！）。做 p.89 作业前务必先看清题目有没有 `A-A`！
:::

<div style="overflow-x:auto;margin:1rem 0;">
<svg viewBox="0 0 540 245" style="max-width:540px;width:100%;height:auto;display:block;margin:0 auto;color:var(--vp-c-text-1);" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="内外螺纹旋合规定画法示意图">
  <defs>
    <pattern id="hatch-mate" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="10" stroke="var(--vp-c-text-2)" stroke-width="0.9"/>
    </pattern>
  </defs>
  <polygon points="120,80 220,80 220,140 232,140 232,190 270,212 308,190 308,140 320,140 320,80 420,80 420,225 120,225" fill="url(#hatch-mate)"/>
  <line x1="270" y1="15" x2="270" y2="232" stroke="var(--vp-c-brand-1)" stroke-width="0.9" stroke-dasharray="16 4 2 4"/>
  <polyline points="220,80 120,80 120,225 420,225 420,80 320,80" fill="none" stroke="currentColor" stroke-width="2.4"/>
  <polyline points="220,25 220,126 234,140 306,140 320,126 320,25 220,25" fill="none" stroke="currentColor" stroke-width="2.4"/>
  <line x1="220" y1="55" x2="320" y2="55" stroke="currentColor" stroke-width="2.4"/>
  <line x1="220" y1="126" x2="320" y2="126" stroke="currentColor" stroke-width="2.4"/>
  <line x1="232" y1="55" x2="232" y2="138" stroke="currentColor" stroke-width="1"/>
  <line x1="308" y1="55" x2="308" y2="138" stroke="currentColor" stroke-width="1"/>
  <polyline points="232,138 232,190 270,212 308,190 308,138" fill="none" stroke="currentColor" stroke-width="2.4"/>
  <line x1="232" y1="190" x2="308" y2="190" stroke="currentColor" stroke-width="2.4"/>
  <line x1="220" y1="168" x2="320" y2="168" stroke="currentColor" stroke-width="2.4"/>
  <line x1="220" y1="126" x2="220" y2="168" stroke="currentColor" stroke-width="1"/>
  <line x1="320" y1="126" x2="320" y2="168" stroke="currentColor" stroke-width="1"/>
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

## 三、各类标准螺纹标记格式与速查表

### 1. 通用标记结构（Slide 2 回顾）

```text
特征代号  公称直径 [×导程(P螺距) 或 ×螺距] [旋向 LH]  -  公差带代号  -  旋合长度代号
```

| 类别 | 代号 | 核心标记规则与易混点 | 典型示例 |
| :--- | :---: | :--- | :--- |
| **普通螺纹** | `M` | **粗牙不标螺距、细牙必标螺距**；公差带**先中径后顶径**，相同只写一个；**大写内螺纹、小写外螺纹**；旋合长度短 `S`、中 `N`（省略）、长 `L` | `M16-7H`（粗牙内）<br>`M30×2-5g6g`（细牙外）<br>`M20×2LH-5g6g-S` |
| **梯形螺纹** | `Tr` | 螺距**永不省略**；单线 `Tr d×P`，多线 `Tr d×Ph(P P)`；只标**中径公差带**；旋合长度只有 `N`（省略）和 `L`；**内外小径不同**：$D_1=d-P$，$d_3=d-P-2a_c$ | `Tr40×14(P7)LH`（双线左）<br>`Tr40×14(P7)-7H-L` |
| **锯齿形螺纹** | `B` | 单向受载传动，格式与梯形螺纹一致 | `B40×7-7H` |
| **55°非密封管螺纹** | `G` | 右侧数字为**尺寸代号（英寸通径），不是大径**！**无字母 = 内螺纹**，**`A`/`B` = 外螺纹**；左旋加 `-LH`；图样上**必用指引线从大径引出标注** | `G3/4`（内）<br>`G2A`（A级外） |
| **55°密封管螺纹** | `Rp` / `Rc`<br>`R1` / `R2` | `Rp` 圆柱内、`Rc` 圆锥内、`R1` 配 `Rp` 的圆锥外、`R2` 配 `Rc` 的圆锥外；左旋加 `-LH`；同样用指引线从大径引出 | `Rc2-LH`（圆锥内左旋）<br>`Rp1/2 / R1 1/2` |

### 2. 常用国标螺纹基本尺寸速查

#### （1）普通螺纹常用粗牙与小径（GB/T 196-2003，mm）
> 公式：$d_2 = d - 0.6495P$，$d_1 = D_1 = d - 1.0825P$

| 规格 | 粗牙螺距 $P$ | 小径 $d_1/D_1$ | 常用细牙参考 |
| :---: | :---: | :---: | :--- |
| **M8** | 1.25 | 6.647 | 1, 0.75 |
| **M10** | 1.5 | 8.376 | 1.25, 1 |
| **M12** | 1.75 | 10.106 | 1.5, 1.25, 1 |
| **M16** | **2** | **13.835** | 1.5, 1 |
| **M20** | 2.5 | 17.294 | 2, 1.5, 1 |
| **M24** | 3 | 20.752 | 2, 1.5 |
| **M30** | **3.5** | 26.211 | **2**（小径 **27.835**）、**1.5**（小径 28.376） |
| **M36** | 4 | 31.670 | 3, 2, 1.5 |

#### （2）梯形螺纹牙顶间隙与常用尺寸（GB/T 5796.3-2005，mm）
> $P=1.5\sim 5$ 时 $a_c=0.25$；$P=6\sim 12$ 时 $a_c=0.5$；$P=14\sim 44$ 时 $a_c=1.0$

| 规格 | 螺距 $P$ | $a_c$ | 内螺纹小径 $D_1=d-P$ | 外螺纹小径 $d_3=d-P-2a_c$ |
| :---: | :---: | :---: | :---: | :---: |
| **Tr32** | 6 | 0.5 | 26 | 25 |
| **Tr36** | **6** | 0.5 | 30 | 29 |
| **Tr40** | **7** | **0.5** | **33** | **32** |
| **Tr48** | 8 | 0.5 | 40 | 39 |

#### （3）55° 管螺纹常用尺寸（GB/T 7307-2001 / GB/T 7306，mm）

| 尺寸代号 (in) | 每英寸牙数 $n$ | 螺距 $P$ | 大径 $d/D$ | 小径 $d_1/D_1$ |
| :---: | :---: | :---: | :---: | :---: |
| **1/4** | 19 | 1.337 | 13.157 | 11.445 |
| **1/2** | 14 | 1.814 | 20.955 | 18.631 |
| **3/4** | **14** | **1.814** | **26.441** | **24.117** |
| **1** | 11 | 2.309 | 33.249 | 30.291 |
| **2** | **11** | **2.309** | 59.614 | 56.656 |
