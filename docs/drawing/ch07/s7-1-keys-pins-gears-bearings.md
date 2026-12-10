---
title: 7.1.3 键、销、齿轮、滚动轴承与弹簧
order: 30
---

# 7.1.3 键、销、齿轮、滚动轴承与弹簧

> **对应教材**：《图学基础教程（第3版）》第 7 章 7.1（p.195 ~ 206）& 附录 B（p.374 ~ 380）  
> **对应课堂**：第 12 次课 `01:07–01:46` · PPT Slides 18–57（8.3 键 ~ 8.7 弹簧）

---

## 一、键联接（Slide 18–23）

### 1. 功用、种类与规定标记

- **功用**：将**轴**与轴上的**传动件**（齿轮、带轮、联轴器等）周向固定在一起，用来**传递扭矩**。
- **三大种类**：**普通平键**（A 型圆头、B 型平头、C 型单圆头）、**半圆键**、**钩头楔键**。
- **标记示例**：
  - 旧标 / 课件写法：`键 16×100 GB/T 1096-1979`（A 型圆头普通平键，键宽 $b=16\text{ mm}$，键长 $L=100\text{ mm}$）
  - 新标（教材附 B 表 13，GB/T 1096-2003）：
    - A 型（圆头，省略 `A`）：`键 16×10×100 GB/T 1096`（$b=16, h=10, L=100$）
    - B 型（平头）：`键 B16×10×60 GB/T 1096`
    - C 型（单圆头）：`键 C16×10×100 GB/T 1096`

### 2. 键联接画法核心（必考区别！）

- **剖切规定**：
  - **纵向剖切**（沿键长方向剖过轴线）：**键按不剖画**（不画剖面线），轴在键槽处作**局部剖视图**；
  - **横向剖切**（垂直轴线剖切，如断面图）：**键要画剖面线**；轴、键、轮三个不同零件剖面线用**不同方向或不同疏密程度**区分！
- **配合间隙的本质区别（老师重点强调！）**：
  - **普通平键 & 半圆键**：靠**左右两个侧面**挤压传递扭矩，因此**左右两侧面紧密贴合（画一条线）**；**顶面与轮毂键槽底面之间必须留有间隙（画两条线！）**，防止装配产生偏心并保证轴与轮毂对中！
  - **钩头楔键**：靠上、下斜面（1:100 斜度）楔紧产生摩擦力传递扭矩，因此**上、下表面全部贴合（无间隙，画一条线！）**。

<div style="overflow-x:auto;margin:1rem 0;">
<svg viewBox="0 0 560 190" style="max-width:560px;width:100%;height:auto;display:block;margin:0 auto;color:var(--vp-c-text-1);" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="普通平键横向剖视与顶面间隙示意图">
  <defs>
    <pattern id="kh1" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="9" stroke="var(--vp-c-text-2)" stroke-width="0.9"/>
    </pattern>
    <pattern id="kh2" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(135)">
      <line x1="0" y1="0" x2="0" y2="9" stroke="var(--vp-c-text-2)" stroke-width="0.9"/>
    </pattern>
    <pattern id="kh3" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="5" stroke="var(--vp-c-brand-1)" stroke-width="0.8"/>
    </pattern>
  </defs>

  <!-- 左图：平键横向剖视（轴+键+轮毂） -->
  <g transform="translate(20,0)">
    <!-- 轮毂外圆与内孔+键槽 -->
    <circle cx="120" cy="95" r="72" fill="url(#kh1)" stroke="currentColor" stroke-width="2.2"/>
    <!-- 挖掉轴孔与轮毂键槽 -->
    <circle cx="120" cy="95" r="42" fill="var(--vp-c-bg)" stroke="currentColor" stroke-width="2.2"/>
    <rect x="106" y="39" width="28" height="18" fill="var(--vp-c-bg)" stroke="currentColor" stroke-width="2.2"/>
    <!-- 轴断面（留出轴上键槽） -->
    <circle cx="120" cy="95" r="42" fill="url(#kh2)" stroke="currentColor" stroke-width="2.2"/>
    <rect x="106" y="51" width="28" height="17" fill="var(--vp-c-bg)"/>
    <!-- 平键断面：左右贴合 x=106,134；底面贴合 y=68；顶面在 y=44，与轮毂槽底 y=39 留 5px 明显间隙！ -->
    <rect x="106" y="44" width="28" height="24" fill="url(#kh3)" stroke="var(--vp-c-brand-1)" stroke-width="2.2"/>
    <!-- 补重画轮毂槽顶边 -->
    <polyline points="106,55 106,39 134,39 134,55" fill="none" stroke="currentColor" stroke-width="2.2"/>
    <line x1="120" y1="15" x2="120" y2="176" stroke="var(--vp-c-brand-1)" stroke-width="0.8" stroke-dasharray="12 3 2 3"/>
    <line x1="38" y1="95" x2="202" y2="95" stroke="var(--vp-c-brand-1)" stroke-width="0.8" stroke-dasharray="12 3 2 3"/>

    <!-- 标注箭头 -->
    <line x1="134" y1="41" x2="235" y2="30" stroke="var(--vp-c-brand-1)" stroke-width="1"/>
    <text x="240" y="34" font-size="12" font-weight="600" fill="var(--vp-c-brand-1)">顶面必须留间隙（画两条线！）</text>
    <line x1="134" y1="56" x2="235" y2="70" stroke="currentColor" stroke-width="1"/>
    <text x="240" y="74" font-size="12" fill="currentColor">左右侧面紧贴合（传扭矩工作面）</text>
    <line x1="150" y1="115" x2="235" y2="115" stroke="var(--vp-c-text-2)" stroke-width="1"/>
    <text x="240" y="119" font-size="12" fill="var(--vp-c-text-2)">轴、键、轮三个零件剖面线</text>
    <text x="240" y="136" font-size="12" fill="var(--vp-c-text-2)">用不同方向 / 疏密程度区分</text>
    <text x="240" y="164" font-size="11.5" fill="var(--vp-c-text-2)">注：键槽尺寸注法 — 轴注 d-t₁，轮毂注 D+t₂</text>
  </g>
</svg>
</div>

### 3. 轴与轮毂键槽尺寸注法 & 常用国标查表

- **轴上键槽**：注槽宽 $b$、槽长 $l$、以及从轴底到槽底的距离 **$d - t_1$**（方便卡尺测量！）。
- **轮毂键槽**：注槽宽 $b$、以及从孔底到槽顶的距离 **$D + t_2$**。
- **查表入口**：**根据轴的公称直径 $d$** 查教材附录 B 表 13（GB/T 1095/1096-2003）：

| 轴公称直径 $d$ (mm) | 键宽 $b$ | 键高 $h$ | 轴槽深 $t_1$ | 轮毂槽深 $t_2$ | 顶面间隙 $t_1+t_2-h$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $>12 \sim 17$ | 5 | 5 | 3.0 | 2.3 | 0.3 |
| $>17 \sim 22$ | 6 | 6 | 3.5 | 2.8 | 0.3 |
| **$>22 \sim 30$** | **8** | **7** | **4.0** | **3.3** | **0.3**（p.98 作业 $\Phi 25$ 轴！） |
| $>30 \sim 38$ | 10 | 8 | 5.0 | 3.3 | 0.3 |
| $>38 \sim 44$ | 12 | 8 | 5.0 | 3.3 | 0.3 |
| $>44 \sim 50$ | 14 | 9 | 5.5 | 3.8 | 0.3 |
| $>50 \sim 58$ | 16 | 10 | 6.0 | 4.3 | 0.3 |

---

## 二、销联接（Slide 25–26）

- **功用**：主要用于零件之间的**定位**，也可用于联接（但只传递不大的扭矩，或作安全销过载剪断）。
- **种类**：**圆柱销**、**圆锥销**（锥度 1:50）。
- **标记示例**：`销 GB/T 119.1-2000 10m6×50`（公称直径 10 mm，公差带 m6，长 50 mm 的 B 型圆柱销）。
- **画法**：剖切平面通过销轴线时，销按**不剖**绘制；垂直轴线剖切时画剖面线。

---

## 三、直齿圆柱齿轮（Slide 28–36，必考计算 + 画法！）

### 1. 齿轮分类与用途
- **圆柱齿轮**：用于**两平行轴**传动；
- **圆锥齿轮**：用于**两相交轴**传动；
- **蜗轮蜗杆**：用于**两交错轴**传动。

### 2. 标准直齿圆柱齿轮必背公式（$\alpha = 20^\circ$）

老师课堂强调：**下面标 ★ 的公式必须背下来，画图前必须自己算出来！**

| 参数名称 | 符号 | 公式 | 课堂要点 |
| :--- | :---: | :--- | :--- |
| **模数** | $m$ | $m = p / \pi$ | **离散国标数列**（教材 p.198 表 7-2，如 1, 1.25, 1.5, 2, 2.5, 3, 4...，买不到 1.3 等非标模数！） |
| ★ **分度圆直径** | $d$ | $d = m z$ | 分度圆上齿厚 $s$ = 槽宽 $e = p/2 = \pi m/2$ |
| **齿顶高 / 齿根高 / 全齿高** | $h_a / h_f / h$ | $h_a = m$，$h_f = 1.25m$，$h = 2.25m$ | 记住系数 $1$、$1.25$、$2.25$ |
| ★ **齿顶圆直径** | $d_a$ | $d_a = d + 2h_a = m(z + 2)$ | 必背！ |
| ★ **齿根圆直径** | $d_f$ | $d_f = d - 2h_f = m(z - 2.5)$ | 必背！ |
| ★ **标准中心距** | $a$ | $a = \dfrac{d_1 + d_2}{2} = \dfrac{m(z_1 + z_2)}{2}$ | 啮合条件：**两齿轮模数 $m$、压力角 $\alpha$ 必须相同** |
| **传动比** | $i$ | $i = \dfrac{n_1}{n_2} = \dfrac{z_2}{z_1}$ | *勘误提示：PPT 表格误印成 $z_1/z_2$，正确为 $z_2/z_1$（小齿轮转速快）* |

### 3. 圆柱齿轮的规定画法

#### （1）单个圆柱齿轮
- **齿顶圆 / 齿顶线**：**粗实线**；
- **分度圆 / 分度线**：**细点画线**；
- **齿根圆 / 齿根线**：在**剖视图中画粗实线**，在**圆视图（端视图）中画细实线或省略不画**；
- **轮齿区域**：在非圆剖视图中，**轮齿部分一律按不剖画（不画剖面线！）**。

#### （2）两圆柱齿轮啮合画法（教材 p.200 图 7-20a，期末必考！）
- **端面圆视图**：两轮**节圆（标准齿轮即分度圆）相切**；齿顶圆画粗实线，齿根圆画细实线或省略不画。
- **全剖主视图**：
  - 两轮**节线重合**（共画一条**细点画线**）；
  - 两轮齿根线画**粗实线**；
  - 啮合区齿顶线画法：**主动轮（可见轮齿）画粗实线**，**从动轮（被遮挡轮齿）画细虚线**！

::: danger 老师课堂重点叮嘱（教材 p.200 图 7-20）
教材 p.200 写到“被遮挡的齿顶线也可以省略不画（如图 7-20b）”，老师上课**明确把“可以省略不画”划掉了**——要求大家**画图与考试一律按图 7-20(a) 把从动轮被遮挡的齿顶线用细虚线画出来！**
:::

<div style="overflow-x:auto;margin:1rem 0;">
<svg viewBox="0 0 600 220" style="max-width:600px;width:100%;height:auto;display:block;margin:0 auto;color:var(--vp-c-text-1);" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="两圆柱齿轮啮合剖视图与端视图规定画法">
  <defs>
    <pattern id="gh1" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="var(--vp-c-text-2)" stroke-width="0.8"/>
    </pattern>
    <pattern id="gh2" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(135)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="var(--vp-c-text-2)" stroke-width="0.8"/>
    </pattern>
  </defs>

  <!-- 左侧：啮合全剖主视图 -->
  <!-- 主动轮(上轮): 轴线 y=65, d_a顶y=21, d_f顶y=33, d_f底y=97, 节线y=105, 主动轮齿顶底y=111 -->
  <!-- 从动轮(下轮): 轴线 y=155, 从动轮齿顶(虚线)y=99, 节线y=105, d_f顶y=115, d_f底y=195, d_a底y=207 -->
  <!-- 轮体剖面（轮齿区不画剖面线！） -->
  <rect x="85" y="33" width="60" height="20" fill="url(#gh1)" stroke="currentColor" stroke-width="2"/>
  <rect x="85" y="77" width="60" height="20" fill="url(#gh1)" stroke="currentColor" stroke-width="2"/>
  <rect x="85" y="115" width="60" height="28" fill="url(#gh2)" stroke="currentColor" stroke-width="2"/>
  <rect x="85" y="167" width="60" height="28" fill="url(#gh2)" stroke="currentColor" stroke-width="2"/>

  <!-- 主动轮齿区外框（不画剖面线） -->
  <rect x="85" y="21" width="60" height="12" fill="none" stroke="currentColor" stroke-width="2"/>
  <rect x="85" y="97" width="60" height="14" fill="none" stroke="currentColor" stroke-width="2"/>
  <!-- 主动轮中心孔 -->
  <line x1="85" y1="53" x2="85" y2="77" stroke="currentColor" stroke-width="2"/>
  <line x1="145" y1="53" x2="145" y2="77" stroke="currentColor" stroke-width="2"/>
  <!-- 从动轮下齿区与中心孔 -->
  <rect x="85" y="195" width="60" height="12" fill="none" stroke="currentColor" stroke-width="2"/>
  <line x1="85" y1="143" x2="85" y2="167" stroke="currentColor" stroke-width="2"/>
  <line x1="145" y1="143" x2="145" y2="167" stroke="currentColor" stroke-width="2"/>
  <!-- 啮合区从动轮被遮挡齿顶线（细虚线！） -->
  <line x1="85" y1="99" x2="145" y2="99" stroke="var(--vp-c-brand-1)" stroke-width="1.3" stroke-dasharray="5 3"/>
  <!-- 啮合区侧边补齐至下轮齿根 -->
  <line x1="85" y1="111" x2="85" y2="115" stroke="currentColor" stroke-width="2"/>
  <line x1="145" y1="111" x2="145" y2="115" stroke="currentColor" stroke-width="2"/>

  <!-- 点画线：上轴线、上分度线、重合节线、下轴线、下分度线 -->
  <line x1="65" y1="27" x2="165" y2="27" stroke="var(--vp-c-brand-1)" stroke-width="0.9" stroke-dasharray="12 3 2 3"/>
  <line x1="65" y1="65" x2="165" y2="65" stroke="var(--vp-c-text-2)" stroke-width="0.9" stroke-dasharray="14 3 2 3"/>
  <line x1="65" y1="105" x2="175" y2="105" stroke="var(--vp-c-brand-1)" stroke-width="1.1" stroke-dasharray="12 3 2 3"/>
  <line x1="65" y1="155" x2="165" y2="155" stroke="var(--vp-c-text-2)" stroke-width="0.9" stroke-dasharray="14 3 2 3"/>
  <line x1="65" y1="201" x2="165" y2="201" stroke="var(--vp-c-brand-1)" stroke-width="0.9" stroke-dasharray="12 3 2 3"/>

  <!-- 剖视图文字标注 -->
  <text x="180" y="96" font-size="11" fill="var(--vp-c-brand-1)">从动轮被遮齿顶(虚线)</text>
  <text x="180" y="109" font-size="11" font-weight="600" fill="var(--vp-c-brand-1)">两轮节线重合(点画线)</text>
  <text x="180" y="122" font-size="11" fill="currentColor">主动轮齿顶(粗实线)</text>

  <!-- 右侧：端面圆视图（两节圆相切！） -->
  <!-- 上轮圆心 (455, 65), 分度圆 r=40 (相切于 y=105), 齿顶圆 r=46 -->
  <circle cx="455" cy="65" r="46" fill="none" stroke="currentColor" stroke-width="2.2"/>
  <circle cx="455" cy="65" r="40" fill="none" stroke="var(--vp-c-brand-1)" stroke-width="1" stroke-dasharray="10 3 2 3"/>
  <circle cx="455" cy="65" r="12" fill="none" stroke="currentColor" stroke-width="2"/>
  <!-- 下轮圆心 (455, 155), 分度圆 r=50 (相切于 y=105!), 齿顶圆 r=56 -->
  <circle cx="455" cy="155" r="56" fill="none" stroke="currentColor" stroke-width="2.2"/>
  <circle cx="455" cy="155" r="50" fill="none" stroke="var(--vp-c-brand-1)" stroke-width="1" stroke-dasharray="10 3 2 3"/>
  <circle cx="455" cy="155" r="12" fill="none" stroke="currentColor" stroke-width="2"/>
  <!-- 中心线 -->
  <line x1="455" y1="12" x2="455" y2="216" stroke="var(--vp-c-text-2)" stroke-width="0.8" stroke-dasharray="12 3 2 3"/>
  <line x1="395" y1="65" x2="515" y2="65" stroke="var(--vp-c-text-2)" stroke-width="0.8" stroke-dasharray="12 3 2 3"/>
  <line x1="390" y1="155" x2="520" y2="155" stroke="var(--vp-c-text-2)" stroke-width="0.8" stroke-dasharray="12 3 2 3"/>
  <text x="530" y="109" font-size="11.5" fill="var(--vp-c-brand-1)">两节圆相切</text>
  <line x1="458" y1="105" x2="526" y2="105" stroke="var(--vp-c-brand-1)" stroke-width="0.9"/>
</svg>
</div>

> **齿轮与齿条啮合（Slide 35）**：齿条相当于直径无限大的齿轮，其齿顶线、分度线、齿根线均为直线；啮合画法与两齿轮完全相同（如矿山爬坡齿轮车：主动齿轮画粗实线，轨道齿条被遮齿顶画细虚线）。

---

## 四、滚动轴承（Slide 40–44，重点：代号解读与安装定位！）

### 1. 结构与分类
- **四部分组成**：外圈、内圈、滚动体（滚珠/滚子）、保持架。
- **按载荷方向三分类**：
  - **向心轴承**：主要承受径向力（如深沟球轴承 `6`、圆柱滚子轴承 `N`）；
  - **推力轴承**：主要承受轴向力（如推力球轴承 `5`）；
  - **向心推力轴承**：同时承受径向力和轴向力（如圆锥滚子轴承 `3`、角接触球轴承 `7`）。

### 2. 滚动轴承代号规则（Slide 41–43）

完整构成：`前置代号 + 基本代号 + 后置代号`。重点掌握 **4 位基本代号**（从左到右）：

| 位次 | 含义 | 解读规则（示例：`6204`） |
| :---: | :--- | :--- |
| **第 1 位** | **类型代号** | `6` = 深沟球轴承（常见：`3` 圆锥滚子、`5` 推力球、`6` 深沟球、`7` 角接触球、`N` 圆柱滚子） |
| **第 2 位** | **尺寸系列代号** | `2` = `(0)2` 轻系列（同一内径下对应不同的外径 $D$ 和宽度 $B$，反映承载能力） |
| **右 2 位** | **内径代号** | 内径在 $20\sim 480\text{ mm}$ 时，**$d = \text{内径代号} \times 5$**！故 `04` → $4 \times 5 = \mathbf{20\text{ mm}}$，`05` → $\mathbf{25\text{ mm}}$ |

### 3. 深沟球轴承简化画法与教材附 B 表 16 速查

- **三大外形尺寸**：内径 $d$、外径 $D$、宽度 $B$（画图前查标准确定）。
- **规定画法**（附 B 表 16）：剖面区宽度为 $B$，径向高 $A = (D - d)/2$，内外圈厚度按 $A/2$（或按比例），滚珠框宽 $B/2$，特征斜线为 $60^\circ$（装配图中常用通用画法画对角“×”或特征画法画简略内外圈+滚珠）。

**教材附 B 表 16 常用深沟球轴承外形尺寸（GB/T 276-2013，单位：mm）**：

| 型号（`(0)1` 系列） | $d$ | $D$ | $B$ | 型号（`(0)2` 系列） | $d$ | $D$ | $B$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `6004` | 20 | 42 | 12 | **`6204`** | **20** | **47** | **14** |
| `6005` | 25 | 47 | 12 | **`6205`** | **25** | **52** | **15** |
| `6006` | 30 | 55 | 13 | `6206` | 30 | 62 | 16 |
| `6007` | 35 | 62 | 14 | `6207` | 35 | 72 | 17 |
| `6008` | 40 | 68 | 15 | `6208` | 40 | 80 | 18 |

### 4. 老师核心强调：轴承的正确安装定位方式

> 老师反复提醒：**“轴承的画法很简单，真正必须掌握的是轴承怎么装！”**

1. **内圈紧贴轴肩台阶**：滚动轴承的内圈端面**必须严密靠在轴的台阶（轴肩）上**，防止轴向窜动！
2. **外圈靠端盖顶紧**：箱体两端的**端盖**凸缘压住轴承**外圈**端面。
3. **轴套传递压紧力**：若一侧轴承与齿轮之间有间距，中间需加**轴套**，形成完整定位链：
   `左侧端盖 → 左轴承外圈/内圈 → 轴台阶 ← 齿轮 ← 轴套 ← 右轴承内圈/外圈 ← 右侧端盖`，确保整个轴系不会前后窜动。

---

## 五、圆柱螺旋压力弹簧（Slide 51–57，课件补充）

- **基本参数与公式**：
  - 簧丝直径 $d$，中径 $D$，内径 $D_1 = D - d$，外径 $D_2 = D + d$，节距 $t$；
  - 总圈数 $n_1 = n\text{（有效圈数）} + n_2\text{（支撑圈数）}$；
  - 自由高度：$H_0 = nt + (n_2 - 0.5)d$。
- **规定画法 5 要点**：
  1. 在平行于轴线的投影面上，各圈轮廓线一律画成**直线**；
  2. 左旋弹簧可画成右旋，但必须加注 **“左”** 字；
  3. 有效圈数在 **4 圈以上**时，中间各圈可省略不画，用通过中径的**细点画线**连接；
  4. 装配图中被弹簧挡住的零件轮廓一般不画，可见轮廓只画到**弹簧钢丝断面轮廓或中心线**处；
  5. 图形上簧丝直径 **$\le 2\text{ mm}$** 时断面可**涂黑**；**$< 1\text{ mm}$** 时可用**示意画法**（折线）。
