---
title: 7.2.2 表面粗糙度与极限配合（含查表实战）
order: 45
---

<script setup>
const q = {
  c1: [
    { key: 'A', label: 'A. 只能通过切削加工获得，Ra 最大值为 3.2 mm' },
    { key: 'B', label: 'B. 可用任何方法获得，Ra 上限值为 3.2 μm（允许 16% 测值超差）' },
    { key: 'C', label: 'C. 用去除材料的方法获得，Ra 上限值为 3.2 μm（允许 16% 测值超差）' },
    { key: 'D', label: 'D. 用去除材料的方法获得，Ra 最大值为 3.2 μm（不允许任何测值超差）' }
  ],
  c2: [
    { key: 'A', label: 'A. 基孔制间隙配合' },
    { key: 'B', label: 'B. 基轴制间隙配合' },
    { key: 'C', label: 'C. 基孔制过渡配合' },
    { key: 'D', label: 'D. 基轴制过渡配合' }
  ],
  c3: [
    { key: 'A', label: 'A. 基孔制间隙配合' },
    { key: 'B', label: 'B. 基孔制过渡配合' },
    { key: 'C', label: 'C. 基轴制过渡配合' },
    { key: 'D', label: 'D. 基孔制过盈配合' }
  ],
  c4: [
    { key: 'A', label: 'A. Φ50 H6' },
    { key: 'B', label: 'B. Φ50 JS6' },
    { key: 'C', label: 'C. Φ50 G6' },
    { key: 'D', label: 'D. Φ50 js6' }
  ],
  b1: [
    { label: '上偏差 es (mm)', placeholder: '如 -0.020', answers: ['-0.020', '-0.02'], ignoreSpaces: true },
    { label: '下偏差 ei (mm)', placeholder: '如 -0.041', answers: ['-0.041'], ignoreSpaces: true }
  ],
  b2: [
    { label: '装配图配合代号', placeholder: '如 G7/h7', answers: ['G7/h7', 'Φ32G7/h7', 'φ32G7/h7'], ignoreSpaces: true },
    { label: '配合类别', placeholder: '如 基轴制间隙配合', answers: ['基轴制间隙配合', '间隙配合'], ignoreSpaces: true }
  ]
}
</script>

# 7.2.2 表面粗糙度与极限配合（查表实战 & 互动自测）

> **对应教材**：《图学基础教程（第3版）》第 7 章 7.2（p.217 ~ 230）& 附录 B 公差表（p.380 ~ 394）  
> **对应课堂**：第 13 次课（2026-12-17，`00:43–02:21`，课件 9.5 零件的表面粗糙度 & 9.6 极限与配合）

---

## 一、零件的表面粗糙度（课件 9.5，`00:43–01:08`）

### 1. 基本概念与评定参数

- **概念**：零件加工表面上具有的较小间距和峰谷所形成的**微观几何形状特性**（放大后都呈波峰波谷状）。
- **默认单位**：**$\mu\text{m}$（微米）**，标注时单位省略不写。
- **大小含义**：**数值越小，表面越光滑，加工精度要求越高，制造成本也越高！**
- **两大评定参数（新国标要求必须同时写出 `Ra`/`Rz` 和数值）**：
  - **$Ra$（轮廓算术平均偏差，最常用）**：在一个取样长度 $L$ 内，轮廓偏距 $Y$ 绝对值的算术平均值。
  - **$Rz$（轮廓最大高度）**：轮廓峰谷间的极限高度值。

### 2. 表面粗糙度符号与含义速查（Slide 44–53）

| 符号形态 | 含义与适用工艺 | 标注示例与解读 |
| :--- | :--- | :--- |
| **基本符号**（对勾形 `√`，长短边成 $60^\circ$） | 用**任何方法**获得的表面（单独使用无意义，需配参数） | `√` + `Ra 3.2`：任何方法获得，$Ra$ 上限值为 $3.2\;\mu\text{m}$ |
| **加短横（倒三角形）** | 用**去除材料**的方法获得（如车、铣、钻、磨） | 倒三角 + `Ra 3.2` / `Ra 1.6`：去除材料获得，$Ra$ 上限 $3.2\;\mu\text{m}$、下限 $1.6\;\mu\text{m}$ |
| **加小圆圈** | 用**不去除材料**的方法获得（如铸造毛坯、锻造、电镀、贴膜） | 圆圈符号 + `Ra 3.2`：不去除材料获得，$Ra$ 上限 $3.2\;\mu\text{m}$ |
| **长边加水平横线** | 横线上方注写**指定加工方法**或表面处理说明 | 横线上写 `铣`、下写 `Ra 3.2`：去除材料铣削获得，$Ra$ 上限 $3.2\;\mu\text{m}$ |
| **拐角加圆圈** | 表示零件**所有表面**具有相同的表面粗糙度要求 | — |

::: warning 高频辨析：“上限值” vs “最大值 `max`”（Slide 50–53）
1. **不写 `max`/`min`**（如只写 `Ra 3.2` 或上下写 `Ra 3.2` / `Ra 1.6`）：表示**上限值 / 下限值**，国标允许实测值中有 **16%** 的测值超差！
2. **加注 `max` / `min`**（如 `Ra max 3.2`、`Ra min 1.6`）：表示**最大值 / 最小值**，**绝对不允许任何实测值超差**！
:::

### 3. 图样上的标注铁律与经典改错（Slide 54–56）

1. **同一表面只注一次**：可注在**可见轮廓线、尺寸界线、引出线或它们的延长线上**，并尽量靠近有关尺寸线。
2. **尖端方向铁律（必考改错！）**：**符号的尖端必须从材料外指向被标注的表面！** 绝不能画在实心材料内部由里向外指！
3. **符号与数字旋转规则（老师重点提醒！）**：
   - **符号本身**：沿零件外轮廓**顺时针旋转**（始终让短边靠前、长边顺着方向伸出）；
   - **数字方向**：严格遵守尺寸数字方向规则——**水平朝上，竖直逆时针旋转 $90^\circ$ 朝左**（绝不倒着写！在右上/左下 $30^\circ$ 阴影敏感区内，尽量用指引线水平引出标注）。
4. **右下角统一标注（读图必看！）**：
   - 当零件大部分表面有相同粗糙度要求时，把用得最多的那个代号**统一标注在图样右下角**，格式如 **`∇ Ra 25 (√)`**（代号和文字高度为图上其他粗糙度标注的 **1.4 倍**）。
   - **读图防坑（Slide 54 课堂提问）**：
     - 问“该零件未标出的退刀槽表面粗糙度是多少？” → 看右下角，答 **`Ra 25`**！
     - 问“该零件表面加工精度要求最高是多少？” → 找全图**最小数值**，答 **`Ra 0.4`**（内孔）！
     - 问“该零件表面最粗糙（精度要求最低）是多少？” → 找全图**最大数值（别漏看右下角！）**，答 **`Ra 25`**（不是图内标出的 `Ra 12.5`！）。

#### 图解：表面粗糙度到底标在哪？（合法位置 + 正误对比）

<div style="overflow-x:auto;margin:1rem 0;">
<svg viewBox="0 0 660 235" style="max-width:660px;width:100%;height:auto;display:block;margin:0 auto;color:var(--vp-c-text-1);" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="表面粗糙度图样标注位置与尖端方向正误对比图">
  <defs>
    <pattern id="ra-h" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="var(--vp-c-text-2)" stroke-width="0.8"/>
    </pattern>
  </defs>

  <!-- 左侧：阶梯轴套全剖示意 + 5处标准标注位置 -->
  <g transform="translate(10,0)">
    <text x="195" y="18" font-size="12.5" font-weight="600" text-anchor="middle" fill="var(--vp-c-brand-1)">合法标注位置示例（轮廓线 / 尺寸界线 / 引出线 / 右下角）</text>
    <!-- 中心线 -->
    <line x1="45" y1="120" x2="330" y2="120" stroke="var(--vp-c-brand-1)" stroke-width="0.8" stroke-dasharray="14 3 2 3"/>
    <!-- 上半剖面 -->
    <polygon points="75,65 160,65 160,82 285,82 293,90 293,100 75,100" fill="url(#ra-h)" stroke="currentColor" stroke-width="2"/>
    <!-- 下半剖面 -->
    <polygon points="75,175 160,175 160,158 285,158 293,150 293,140 75,140" fill="url(#ra-h)" stroke="currentColor" stroke-width="2"/>
    <!-- 左端内孔可见竖线与右端可见竖线 -->
    <line x1="75" y1="100" x2="75" y2="140" stroke="currentColor" stroke-width="2"/>
    <line x1="293" y1="100" x2="293" y2="140" stroke="currentColor" stroke-width="2"/>
    <line x1="285" y1="82" x2="285" y2="158" stroke="currentColor" stroke-width="1.2"/>

    <!-- ① 直接标在外轮廓线上 (Ra 3.2，上外圆) -->
    <polyline points="200,68 208,82 222,56 266,56" fill="none" stroke="#e03131" stroke-width="1.4"/>
    <line x1="200" y1="68" x2="215" y2="68" stroke="#e03131" stroke-width="1.4"/>
    <text x="225" y="53" font-size="10.5" font-weight="600" fill="#e03131">Ra3.2</text>
    <text x="225" y="40" font-size="9.5" fill="var(--vp-c-text-2)">① 可见轮廓线上</text>

    <!-- ② 标在内孔轮廓线上 (Ra 0.4，尖端从孔腔空气指向孔壁！) -->
    <polyline points="118,112 125,100 137,122 178,122" fill="none" stroke="#0ca678" stroke-width="1.4"/>
    <line x1="118" y1="112" x2="132" y2="112" stroke="#0ca678" stroke-width="1.4"/>
    <text x="140" y="119" font-size="10.5" font-weight="600" fill="#0ca678">Ra0.4</text>
    <text x="108" y="135" font-size="9.5" fill="#0ca678">② 内孔：从孔内空腔指壁面</text>

    <!-- ③ 标在尺寸界线延长线上 (左端面 Ra 6.3) -->
    <line x1="75" y1="65" x2="75" y2="34" stroke="var(--vp-c-text-2)" stroke-width="0.9"/>
    <polyline points="62,56 75,49 52,36 52,36" fill="none" stroke="#e03131" stroke-width="1.4"/>
    <line x1="62" y1="56" x2="62" y2="42" stroke="#e03131" stroke-width="1.4"/>
    <text x="48" y="67" font-size="10.5" font-weight="600" fill="#e03131" transform="rotate(-90 48 67)">Ra6.3</text>
    <text x="10" y="96" font-size="9.5" fill="var(--vp-c-text-2)">③ 尺寸界</text>
    <text x="10" y="108" font-size="9.5" fill="var(--vp-c-text-2)">线延长线</text>

    <!-- ④ 用引出线标在倒角上 (Ra 1.6) -->
    <polyline points="289,86 318,62 372,62" fill="none" stroke="var(--vp-c-brand-1)" stroke-width="1.1"/>
    <polyline points="325,50 332,62 344,40 382,40" fill="none" stroke="var(--vp-c-brand-1)" stroke-width="1.4"/>
    <line x1="325" y1="50" x2="339" y2="50" stroke="var(--vp-c-brand-1)" stroke-width="1.4"/>
    <text x="346" y="37" font-size="10.5" font-weight="600" fill="var(--vp-c-brand-1)">Ra1.6</text>
    <text x="320" y="75" font-size="9.5" fill="var(--vp-c-text-2)">④ 引出线(倒角)</text>

    <!-- ⑤ 右下角统一标注 (1.4倍大) -->
    <rect x="268" y="176" width="128" height="46" rx="6" fill="var(--vp-c-bg-soft)" stroke="var(--vp-c-divider)" stroke-width="1"/>
    <polyline points="278,195 286,210 299,184 352,184" fill="none" stroke="#e03131" stroke-width="1.6"/>
    <line x1="278" y1="195" x2="293" y2="195" stroke="#e03131" stroke-width="1.6"/>
    <text x="302" y="206" font-size="12" font-weight="700" fill="#e03131">Ra25(√)</text>
    <text x="332" y="218" font-size="9" text-anchor="middle" fill="var(--vp-c-text-2)">⑤ 右下角其余表面(1.4倍大)</text>

    <!-- 底部提示 -->
    <text x="135" y="205" font-size="10" text-anchor="middle" fill="var(--vp-c-text-2)">文字方向同尺寸数字：水平朝上，竖直朝左</text>
  </g>

  <!-- 分隔线 -->
  <line x1="425" y1="15" x2="425" y2="220" stroke="var(--vp-c-divider)" stroke-width="1" stroke-dasharray="4 4"/>

  <!-- 右侧：尖端方向正误对比 -->
  <g transform="translate(440,0)">
    <text x="105" y="18" font-size="12.5" font-weight="600" text-anchor="middle" fill="var(--vp-c-text-1)">高频改错：尖端朝向</text>

    <!-- 正确 -->
    <rect x="35" y="42" width="140" height="36" fill="var(--vp-c-bg-soft)" stroke="currentColor" stroke-width="2"/>
    <line x1="25" y1="60" x2="185" y2="60" stroke="var(--vp-c-text-2)" stroke-width="0.8" stroke-dasharray="10 3 2 3"/>
    <!-- 从下外侧指向上表面（空气 -> 材料） -->
    <polyline points="90,92 98,78 110,100 150,100" fill="none" stroke="#0ca678" stroke-width="1.5"/>
    <line x1="90" y1="92" x2="105" y2="92" stroke="#0ca678" stroke-width="1.5"/>
    <text x="113" y="97" font-size="10.5" font-weight="600" fill="#0ca678">Ra3.2</text>
    <text x="105" y="117" font-size="11" font-weight="600" text-anchor="middle" fill="#0ca678">✅ 正确：从材料外指向表面</text>

    <!-- 错误 -->
    <rect x="35" y="138" width="140" height="44" fill="var(--vp-c-bg-soft)" stroke="currentColor" stroke-width="2"/>
    <line x1="25" y1="160" x2="185" y2="160" stroke="var(--vp-c-text-2)" stroke-width="0.8" stroke-dasharray="10 3 2 3"/>
    <!-- 错误地画在实心轴里面往下指！ -->
    <polyline points="90,168 98,182 110,158 150,158" fill="none" stroke="#e03131" stroke-width="1.5"/>
    <line x1="90" y1="168" x2="105" y2="168" stroke="#e03131" stroke-width="1.5"/>
    <text x="113" y="155" font-size="10.5" font-weight="600" fill="#e03131">Ra3.2</text>
    <text x="105" y="201" font-size="11" font-weight="600" text-anchor="middle" fill="#e03131">❌ 错误：从材料内部往外指</text>
    <text x="105" y="217" font-size="9.5" text-anchor="middle" fill="var(--vp-c-text-2)">（Slide 56 课堂原题纠错点）</text>
  </g>
</svg>
</div>

---

## 二、极限与配合（课件 9.6，`01:08–02:21`，核心大重点！）

### 1. 互换性与基本术语公式

- **互换性**：同一批零件，**不经挑选和辅助加工**，任取一个就能顺利装配并满足机器性能要求。
- **核心术语与公式**（以轴 $\phi 50 \pm 0.008$ 为例）：

| 术语 | 孔符号 | 轴符号 | 计算公式与例题数值（$\phi 50 \pm 0.008$） |
| :--- | :---: | :---: | :--- |
| **基本尺寸（公称尺寸）** | $D$ | $d$ | 设计确定的尺寸：$50\text{ mm}$ |
| **实际尺寸** | $D_a$ | $d_a$ | 零件加工后实测的尺寸 |
| **最大 / 最小极限尺寸** | $D_{\max}, D_{\min}$ | $d_{\max}, d_{\min}$ | $50.008\text{ mm}$ / $49.992\text{ mm}$（合格条件：$49.992 \le d_a \le 50.008$） |
| **上偏差** | **$ES$** | **$es$** | $ES = D_{\max} - D$，$es = d_{\max} - d = +0.008\text{ mm}$（**可正、可负、可零**） |
| **下偏差** | **$EI$** | **$ei$** | $EI = D_{\min} - D$，$ei = d_{\min} - d = -0.008\text{ mm}$（**可正、可负、可零**） |
| **尺寸公差（公差带宽度）** | **$T_D$** | **$T_d$** | $T = ES - EI = D_{\max} - D_{\min} = 0.016\text{ mm}$（**恒为正值，绝不能为负或零！**） |

> **公差带图两层含义（Slide 78 / 96）**：对比 $\phi 50\pm 0.008$、$\phi 50^{+0.024}_{+0.008}$、$\phi 50^{-0.006}_{-0.022}$，三者**公差宽度完全相同**（都是 $0.016\text{ mm}$），但**相对零线的位置完全不同**（分别要求居中、偏大、偏小），合格判定条件完全不同！

---

### 2. 标准公差、基本偏差与公差带代号

一个公差带由两个要素唯一确定：

$$\text{公差带代号} = \underbrace{\text{基本偏差代号（字母）}}_{\text{决定相对零线的\textbf{位置}}} + \underbrace{\text{标准公差等级（数字）}}_{\text{决定公差带的\textbf{大小/宽度}}}$$

1. **标准公差（`IT`）**：共 **20 个等级**：`IT01, IT0, IT1, IT2, ..., IT18`。数字越小精度越高、公差带越窄。
   - **查表防坑**：① 注意表头单位——`IT1~IT11` 一般为 **$\mu\text{m}$**（除以 1000 变 mm），`IT12~IT18` 为 **$\text{mm}$**；② 索引列“大于 … 至 …”左边是 **`>`**、右边是 **`≤`**（例如公称尺寸 `30` 必须查 **`>18 ~ 30`** 或 **`>24 ~ 30`**，绝不能查 `>30`！）。
2. **基本偏差（28 个字母）**：一般是**靠近零线的那个偏差**。
   - **孔用大写字母**：`A ~ ZC`；**基准孔 `H`** 的基本偏差（下偏差）**$EI = 0$**（公差带贴在零线上方）。
   - **轴用小写字母**：`a ~ zc`；**基准轴 `h`** 的基本偏差（上偏差）**$es = 0$**（公差带贴在零线下方）。
   - **特殊对称偏差 `JS` / `js`（课堂倒查重点！）**：公差带关于零线**完全对称**，上下偏差均为 **$\pm \dfrac{ITn}{2}$**！

---

### 3. 查表双实战：正查（代号 → 数值）与倒查（数值 → 代号）

以下 4 题全部来自第 13 次课老师课堂现场板书与练习（`01:22–01:50`）：

#### （1）正查 1：查孔 $\phi 30\,\text{H8}$ 的极限偏差
1. 大写 `H` → **孔**，查孔的基本偏差表（索引 `>24 ~ 30` 行）：$EI = 0$；
2. 查标准公差表（索引 `>18 ~ 30` 行，`IT8` 列）：$IT8 = 33\;\mu\text{m} = 0.033\text{ mm}$；
3. 计算上偏差：$ES = EI + IT8 = 0 + 0.033 = +0.033\text{ mm}$；
4. 结果：**$\phi 30\,\text{H8}\left(\begin{smallmatrix} +0.033 \\ 0 \end{smallmatrix}\right)$**。

#### （2）正查 2：查轴 $\phi 30\,\text{f7}$ 的极限偏差
1. 小写 `f` → **轴**，查轴的基本偏差表（索引 `>24 ~ 30` 行）：$es = -20\;\mu\text{m} = -0.020\text{ mm}$；
2. 查标准公差表（索引 `>18 ~ 30` 行，`IT7` 列）：$IT7 = 21\;\mu\text{m} = 0.021\text{ mm}$；
3. 计算下偏差：$ei = es - IT7 = -0.020 - 0.021 = -0.041\text{ mm}$；
4. 结果：**$\phi 30\,\text{f7}\left(\begin{smallmatrix} -0.020 \\ -0.041 \end{smallmatrix}\right)$**。

#### （3）倒查 1：已知孔 $\phi 50^{+0.025}_{+0.009}$，求公差带代号
1. 算公差带宽：$T = 0.025 - 0.009 = 0.016\text{ mm} = 16\;\mu\text{m}$；查标准公差表（`>30 ~ 50` 行），$16\;\mu\text{m}$ 对应 **`IT6`**；
2. 找靠近零线的基本偏差（下偏差 $EI = +9\;\mu\text{m}$）：查孔的基本偏差表（`>40 ~ 50` 行），$+9\;\mu\text{m}$ 对应大写 **`G`**；
3. 结果：**$\phi 50\,\text{G6}$**。

#### （4）倒查 2（老师重点陷阱！）：已知孔 $\phi 50 \pm 0.008$，求公差带代号
1. 算公差带宽：$T = 0.008 - (-0.008) = 0.016\text{ mm} = 16\;\mu\text{m}$ → 查表得 **`IT6`**；
2. 在普通字母列里找不到 `+8` 或 `-8`？别慌！看表内文字说明：**对称于零线 $\pm \dfrac{ITn}{2}$ 的基本偏差就是 `JS`（孔）/ `js`（轴）**！
3. 结果：**$\phi 50\,\text{JS6}$**！

---

### 4. 配合的三种类型与两大基准制（必背速判口诀！）

**配合**：基本尺寸相同的相互结合的孔和轴公差带之间的关系。定义 $\delta = D_{\text{实}} - d_{\text{实}}$（$\delta \ge 0$ 为间隙，$\delta \le 0$ 为过盈）。

<div style="overflow-x:auto;margin:1rem 0;">
<svg viewBox="0 0 640 195" style="max-width:640px;width:100%;height:auto;display:block;margin:0 auto;color:var(--vp-c-text-1);" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="间隙配合、过渡配合、过盈配合公差带图对比">
  <!-- 1. 间隙配合 -->
  <g transform="translate(15,0)">
    <text x="95" y="20" font-size="13" font-weight="600" text-anchor="middle" fill="#0ca678">① 间隙配合</text>
    <line x1="15" y1="100" x2="175" y2="100" stroke="var(--vp-c-text-2)" stroke-width="1.2" stroke-dasharray="6 3"/>
    <text x="10" y="104" font-size="11" fill="var(--vp-c-text-2)">0</text>
    <!-- 孔在上方 (H) -->
    <rect x="45" y="55" width="42" height="45" fill="rgba(230,73,128,0.22)" stroke="#e64980" stroke-width="1.8"/>
    <text x="66" y="82" font-size="12" font-weight="600" text-anchor="middle" fill="#e64980">孔</text>
    <!-- 轴在下方 (f) -->
    <rect x="105" y="118" width="42" height="35" fill="rgba(12,166,120,0.22)" stroke="#0ca678" stroke-width="1.8"/>
    <text x="126" y="140" font-size="12" font-weight="600" text-anchor="middle" fill="#0ca678">轴</text>
    <text x="95" y="176" font-size="11" text-anchor="middle" fill="var(--vp-c-text-2)">孔公差带在轴之上（恒 ≥ 0）</text>
    <text x="95" y="191" font-size="11" font-weight="600" text-anchor="middle" fill="#0ca678">a~h（基孔） / A~H（基轴）</text>
  </g>

  <!-- 2. 过渡配合 -->
  <g transform="translate(225,0)">
    <text x="95" y="20" font-size="13" font-weight="600" text-anchor="middle" fill="#f08c00">② 过渡配合</text>
    <line x1="15" y1="100" x2="175" y2="100" stroke="var(--vp-c-text-2)" stroke-width="1.2" stroke-dasharray="6 3"/>
    <text x="10" y="104" font-size="11" fill="var(--vp-c-text-2)">0</text>
    <rect x="45" y="55" width="42" height="45" fill="rgba(230,73,128,0.22)" stroke="#e64980" stroke-width="1.8"/>
    <text x="66" y="82" font-size="12" font-weight="600" text-anchor="middle" fill="#e64980">孔</text>
    <rect x="105" y="72" width="42" height="36" fill="rgba(240,140,0,0.22)" stroke="#f08c00" stroke-width="1.8"/>
    <text x="126" y="94" font-size="12" font-weight="600" text-anchor="middle" fill="#f08c00">轴</text>
    <text x="95" y="176" font-size="11" text-anchor="middle" fill="var(--vp-c-text-2)">孔、轴公差带交叠（可隙可盈）</text>
    <text x="95" y="191" font-size="11" font-weight="600" text-anchor="middle" fill="#f08c00">j~n（基孔） / J~N（基轴）</text>
  </g>

  <!-- 3. 过盈配合 -->
  <g transform="translate(435,0)">
    <text x="95" y="20" font-size="13" font-weight="600" text-anchor="middle" fill="#e03131">③ 过盈配合</text>
    <line x1="15" y1="100" x2="175" y2="100" stroke="var(--vp-c-text-2)" stroke-width="1.2" stroke-dasharray="6 3"/>
    <text x="10" y="104" font-size="11" fill="var(--vp-c-text-2)">0</text>
    <rect x="45" y="65" width="42" height="35" fill="rgba(230,73,128,0.22)" stroke="#e64980" stroke-width="1.8"/>
    <text x="66" y="87" font-size="12" font-weight="600" text-anchor="middle" fill="#e64980">孔</text>
    <rect x="105" y="30" width="42" height="28" fill="rgba(224,49,49,0.22)" stroke="#e03131" stroke-width="1.8"/>
    <text x="126" y="48" font-size="12" font-weight="600" text-anchor="middle" fill="#e03131">轴</text>
    <text x="95" y="176" font-size="11" text-anchor="middle" fill="var(--vp-c-text-2)">轴公差带在孔之上（恒 ≤ 0）</text>
    <text x="95" y="191" font-size="11" font-weight="600" text-anchor="middle" fill="#e03131">p~zc（基孔） / P~ZC（基轴）</text>
  </g>
</svg>
</div>

::: tip 期末必背速判口诀（Slide 113 / 124）
装配图标注为分数形式：**$\text{基本尺寸}\;\dfrac{\text{孔公差带（大写）}}{\text{轴公差带（小写）}}$**

1. **看基准制**：
   - 分子是 **`H`** → **基孔制**（基准孔固定不动，改轴配孔）；
   - 分母是 **`h`** → **基轴制**（基准轴固定不动，改孔配轴）。
2. **看非基准字母定配合类别**（大小写区间完全一致！）：
   - **`a ~ h` / `A ~ H`** → **间隙配合**
   - **`j ~ n` / `J ~ N`** → **过渡配合**
   - **`p ~ zc` / `P ~ ZC`** → **过盈配合**
:::

### 5. 图样上的标注位置与写法示范（到底标在哪？直接照着画！）

很多同学算出了公差和配合代号，却不知道**尺寸界线从哪拉、文字标在图上哪个位置**。下面分**零件图**与**装配图**两种场景，直接给你完整落笔示例：

#### （1）零件图上的公差标注（标在轴外径 / 孔内径的延长尺寸界线之间）

- **标在哪里**：
  - **轴零件图**：从轴的**上、下外轮廓线**向右（或向左）引出两条细实线作为**尺寸界线**，中间画带箭头的竖直尺寸线；如果偏差文字较长，可从尺寸线引出水平折线横着写，整洁不挤！
  - **孔零件图（剖视）**：从内孔的**上、下内壁轮廓线**向右（或向左）引出两条**尺寸界线**，中间画带箭头的尺寸线标在图外空白处。
- **书写排版规则**：
  - 偏差数字的字号比公称尺寸**小一号**；
  - **下偏差底边与公称尺寸底边齐平**，上偏差写在正上方；
  - 偏差为 `0` 时**不写 `+` 或 `-` 号**，且与另一偏差对齐；上下偏差绝对值相等时可合并写 `±`（如 `Φ50±0.008`）。

<div style="overflow-x:auto;margin:1rem 0;">
<svg viewBox="0 0 660 285" style="max-width:660px;width:100%;height:auto;display:block;margin:0 auto;color:var(--vp-c-text-1);" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="零件图上轴和孔的公称尺寸与公差标注位置及三种国标写法示范">
  <defs>
    <pattern id="part-h" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="var(--vp-c-text-2)" stroke-width="0.8"/>
    </pattern>
    <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 2 L 10 5 L 0 8 z" fill="#e03131"/>
    </marker>
  </defs>

  <!-- 左图：轴零件图 -->
  <g transform="translate(10,0)">
    <text x="150" y="18" font-size="13" font-weight="600" text-anchor="middle" fill="var(--vp-c-brand-1)">① 轴零件图标注位置（从轴外轮廓拉尺寸界线）</text>
    <!-- 中心线 -->
    <line x1="25" y1="105" x2="195" y2="105" stroke="var(--vp-c-brand-1)" stroke-width="0.8" stroke-dasharray="14 3 2 3"/>
    <!-- 轴主体 + 左断波浪 + 右倒角 -->
    <path d="M 55,68 L 165,68 L 173,76 L 173,134 L 165,142 L 55,142 Q 45,123 55,105 Q 65,86 55,68 Z" fill="none" stroke="currentColor" stroke-width="2"/>
    <path d="M 55,105 Q 45,123 55,142 Q 65,123 55,105 Z" fill="url(#part-h)" stroke="currentColor" stroke-width="1.2"/>
    <line x1="165" y1="68" x2="165" y2="142" stroke="currentColor" stroke-width="1.8"/>

    <!-- 尺寸界线（从轴上/下外轮廓拉到右侧空白！） -->
    <line x1="165" y1="68" x2="215" y2="68" stroke="#e03131" stroke-width="1"/>
    <line x1="165" y1="142" x2="215" y2="142" stroke="#e03131" stroke-width="1"/>
    <!-- 尺寸线 + 双箭头 -->
    <line x1="205" y1="70" x2="205" y2="140" stroke="#e03131" stroke-width="1.2" marker-start="url(#arr)" marker-end="url(#arr)"/>
    <!-- 水平引出标注（文字较长时最清晰，不易挤！） -->
    <polyline points="205,105 220,105 220,105" fill="none" stroke="#e03131" stroke-width="1"/>
    <line x1="205" y1="90" x2="222" y2="78" stroke="#e03131" stroke-width="1"/>
    <line x1="222" y1="78" x2="312" y2="78" stroke="#e03131" stroke-width="1"/>
    <text x="225" y="73" font-size="13" font-weight="700" fill="#e03131">Φ32 h7(</text>
    <text x="272" y="64" font-size="9.5" font-weight="600" fill="#e03131"> 0</text>
    <text x="270" y="75" font-size="9.5" font-weight="600" fill="#e03131">-0.025</text>
    <text x="303" y="73" font-size="13" font-weight="700" fill="#e03131">)</text>
    <text x="262" y="95" font-size="9.5" text-anchor="middle" fill="var(--vp-c-text-2)">（文字长时引出横写，</text>
    <text x="262" y="108" font-size="9.5" text-anchor="middle" fill="var(--vp-c-text-2)">或逆时针转90°竖写）</text>
  </g>

  <!-- 右图：孔零件图（剖视） -->
  <g transform="translate(340,0)">
    <text x="155" y="18" font-size="13" font-weight="600" text-anchor="middle" fill="var(--vp-c-brand-1)">② 孔零件图标注位置（从内孔轮廓拉尺寸界线）</text>
    <line x1="28" y1="105" x2="185" y2="105" stroke="var(--vp-c-brand-1)" stroke-width="0.8" stroke-dasharray="14 3 2 3"/>
    <!-- 上下剖面壁 -->
    <rect x="48" y="38" width="112" height="30" fill="url(#part-h)" stroke="currentColor" stroke-width="2"/>
    <rect x="48" y="142" width="112" height="30" fill="url(#part-h)" stroke="currentColor" stroke-width="2"/>
    <!-- 左右端孔竖线 -->
    <line x1="48" y1="68" x2="48" y2="142" stroke="currentColor" stroke-width="2"/>
    <line x1="160" y1="68" x2="160" y2="142" stroke="currentColor" stroke-width="2"/>

    <!-- 尺寸界线（从内孔上下壁拉出到右侧空白！） -->
    <line x1="160" y1="68" x2="205" y2="68" stroke="#e03131" stroke-width="1"/>
    <line x1="160" y1="142" x2="205" y2="142" stroke="#e03131" stroke-width="1"/>
    <line x1="195" y1="70" x2="195" y2="140" stroke="#e03131" stroke-width="1.2" marker-start="url(#arr)" marker-end="url(#arr)"/>
    <line x1="195" y1="90" x2="212" y2="78" stroke="#e03131" stroke-width="1"/>
    <line x1="212" y1="78" x2="310" y2="78" stroke="#e03131" stroke-width="1"/>
    <text x="215" y="73" font-size="13" font-weight="700" fill="#e03131">Φ32 G7(</text>
    <text x="266" y="64" font-size="9.5" font-weight="600" fill="#e03131">+0.034</text>
    <text x="266" y="75" font-size="9.5" font-weight="600" fill="#e03131">+0.009</text>
    <text x="301" y="73" font-size="13" font-weight="700" fill="#e03131">)</text>
    <text x="258" y="95" font-size="9.5" text-anchor="middle" fill="var(--vp-c-text-2)">箭头精准指在孔内壁</text>
    <text x="258" y="108" font-size="9.5" text-anchor="middle" fill="var(--vp-c-text-2)">（千万别指到外轮廓！）</text>
  </g>

  <!-- 底部：零件图 3 种等效写法对照 -->
  <rect x="20" y="192" width="620" height="82" rx="8" fill="var(--vp-c-bg-soft)" stroke="var(--vp-c-divider)" stroke-width="1"/>
  <text x="330" y="212" font-size="12" font-weight="600" text-anchor="middle" fill="var(--vp-c-text-1)">零件图公差的 3 种国标等效标法（以孔 Φ32 G7 为例）</text>

  <!-- 写法1 -->
  <text x="125" y="242" font-size="15" font-weight="700" text-anchor="middle" fill="var(--vp-c-brand-1)">Φ32 G7</text>
  <text x="125" y="263" font-size="10.5" text-anchor="middle" fill="var(--vp-c-text-2)">① 仅注公差带代号（大批量生产）</text>

  <line x1="230" y1="222" x2="230" y2="266" stroke="var(--vp-c-divider)" stroke-width="1"/>

  <!-- 写法2 -->
  <text x="315" y="244" font-size="15" font-weight="700" text-anchor="end" fill="#0ca678">Φ32</text>
  <text x="320" y="235" font-size="10.5" font-weight="600" fill="#0ca678">+0.034</text>
  <text x="320" y="247" font-size="10.5" font-weight="600" fill="#0ca678">+0.009</text>
  <text x="330" y="263" font-size="10.5" text-anchor="middle" fill="var(--vp-c-text-2)">② 仅注上下偏差（单件小批，直观）</text>

  <line x1="432" y1="222" x2="432" y2="266" stroke="var(--vp-c-divider)" stroke-width="1"/>

  <!-- 写法3 -->
  <text x="530" y="244" font-size="15" font-weight="700" text-anchor="end" fill="#e03131">Φ32 G7(</text>
  <text x="533" y="235" font-size="10.5" font-weight="600" fill="#e03131">+0.034</text>
  <text x="533" y="247" font-size="10.5" font-weight="600" fill="#e03131">+0.009</text>
  <text x="571" y="244" font-size="15" font-weight="700" fill="#e03131">)</text>
  <text x="536" y="263" font-size="10.5" text-anchor="middle" fill="var(--vp-c-text-2)">③ 两者同注（p.102 作业要求这种！）</text>
</svg>
</div>

#### （2）装配图上的配合代号标注（标在孔与轴的配合直径处！）

- **标在哪里**：
  - **单处配合（如 p.102 第 2 问）**：尺寸界线从**孔与轴贴合的那一对圆柱面轮廓线**水平拉出到视图外侧空白处（或者直接把竖直尺寸线画在配合区内并用折线引到图外空白处写，避免压住剖面线！）。
  - **同一根轴有多处不同配合（如 Slide 132 滑轮+销轴+底座）**：在**各自配合段内部**画竖直双向箭头尺寸线，再分别用**左右错开的斜折指引线**引到图纸上方空白处写配合代号，清晰不打架！
- **分子分母铁律**：**分子永远是孔（大写字母），分母永远是轴（小写字母）！**

<div style="overflow-x:auto;margin:1rem 0;">
<svg viewBox="0 0 660 295" style="max-width:660px;width:100%;height:auto;display:block;margin:0 auto;color:var(--vp-c-text-1);" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="装配图上配合代号标注位置与四种国标等效写法示例图">
  <defs>
    <pattern id="asm-h1" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="var(--vp-c-text-2)" stroke-width="0.8"/>
    </pattern>
    <pattern id="asm-h2" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(135)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="var(--vp-c-text-2)" stroke-width="0.8"/>
    </pattern>
    <marker id="arr-r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 2 L 10 5 L 0 8 z" fill="#e03131"/>
    </marker>
    <marker id="arr-b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 2 L 10 5 L 0 8 z" fill="var(--vp-c-brand-1)"/>
    </marker>
  </defs>

  <!-- 左上：单处配合装配图（对应 p.102 第 2 问） -->
  <g transform="translate(10,0)">
    <text x="152" y="18" font-size="12.5" font-weight="600" text-anchor="middle" fill="var(--vp-c-brand-1)">① 单处配合：从孔轴结合面拉出标注</text>
    <line x1="25" y1="112" x2="220" y2="112" stroke="var(--vp-c-brand-1)" stroke-width="0.8" stroke-dasharray="14 3 2 3"/>
    <!-- 孔件上下剖面 -->
    <rect x="85" y="42" width="110" height="34" fill="url(#asm-h1)" stroke="currentColor" stroke-width="2"/>
    <rect x="85" y="148" width="110" height="34" fill="url(#asm-h1)" stroke="currentColor" stroke-width="2"/>
    <!-- 轴（不剖，穿入孔内） -->
    <path d="M 50,76 L 195,76 L 203,84 L 203,140 L 195,148 L 50,148 Q 41,130 50,112 Q 59,94 50,76 Z" fill="var(--vp-c-bg)" stroke="currentColor" stroke-width="2"/>
    <path d="M 50,112 Q 41,130 50,148 Q 59,130 50,112 Z" fill="url(#asm-h2)" stroke="currentColor" stroke-width="1.2"/>
    <line x1="195" y1="76" x2="195" y2="148" stroke="currentColor" stroke-width="1.8"/>

    <!-- 高亮配合直径的尺寸界线与标注 -->
    <line x1="195" y1="76" x2="242" y2="76" stroke="#e03131" stroke-width="1.1"/>
    <line x1="195" y1="148" x2="242" y2="148" stroke="#e03131" stroke-width="1.1"/>
    <line x1="232" y1="78" x2="232" y2="146" stroke="#e03131" stroke-width="1.2" marker-start="url(#arr-r)" marker-end="url(#arr-r)"/>
    <!-- 折线引出横写分数式配合代号 -->
    <polyline points="232,100 248,86 305,86" fill="none" stroke="#e03131" stroke-width="1.1"/>
    <text x="252" y="81" font-size="14" font-weight="700" fill="#e03131">Φ32</text>
    <text x="290" y="72" font-size="11.5" font-weight="700" text-anchor="middle" fill="#e03131">G7</text>
    <line x1="280" y1="76" x2="300" y2="76" stroke="#e03131" stroke-width="1.2"/>
    <text x="290" y="85" font-size="11.5" font-weight="700" text-anchor="middle" fill="#e03131">h7</text>

    <text x="275" y="106" font-size="9.5" text-anchor="middle" fill="var(--vp-c-text-2)">分子 = 孔(大写)</text>
    <text x="275" y="119" font-size="9.5" text-anchor="middle" fill="var(--vp-c-text-2)">分母 = 轴(小写)</text>
    <text x="145" y="196" font-size="10" text-anchor="middle" fill="var(--vp-c-text-2)">尺寸界线必须从孔与轴结合直径处拉出！</text>
  </g>

  <!-- 分隔线 -->
  <line x1="330" y1="15" x2="330" y2="195" stroke="var(--vp-c-divider)" stroke-width="1" stroke-dasharray="4 4"/>

  <!-- 右上：多处配合怎么错开标（Slide 132 滑轮+销轴+底座） -->
  <g transform="translate(340,0)">
    <text x="155" y="18" font-size="12.5" font-weight="600" text-anchor="middle" fill="var(--vp-c-brand-1)">② 同轴多处配合：段内画箭头 + 错开引出</text>
    <line x1="30" y1="128" x2="285" y2="128" stroke="var(--vp-c-brand-1)" stroke-width="0.8" stroke-dasharray="14 3 2 3"/>
    <!-- 底座左耳 + 滑轮中段 + 底座右耳 -->
    <rect x="82" y="84" width="38" height="24" fill="url(#asm-h1)" stroke="currentColor" stroke-width="1.8"/>
    <rect x="82" y="148" width="38" height="24" fill="url(#asm-h1)" stroke="currentColor" stroke-width="1.8"/>
    <rect x="120" y="76" width="66" height="32" fill="url(#asm-h2)" stroke="currentColor" stroke-width="1.8"/>
    <rect x="120" y="148" width="66" height="32" fill="url(#asm-h2)" stroke="currentColor" stroke-width="1.8"/>
    <rect x="186" y="84" width="38" height="24" fill="url(#asm-h1)" stroke="currentColor" stroke-width="1.8"/>
    <rect x="186" y="148" width="38" height="24" fill="url(#asm-h1)" stroke="currentColor" stroke-width="1.8"/>
    <!-- 销轴（不剖） -->
    <rect x="52" y="96" width="30" height="64" fill="var(--vp-c-bg)" stroke="currentColor" stroke-width="2"/>
    <rect x="82" y="108" width="176" height="40" fill="var(--vp-c-bg)" stroke="currentColor" stroke-width="2"/>

    <!-- 配合1：滑轮与销轴 (红) -->
    <line x1="153" y1="110" x2="153" y2="146" stroke="#e03131" stroke-width="1.2" marker-start="url(#arr-r)" marker-end="url(#arr-r)"/>
    <polyline points="153,112 125,58 45,58" fill="none" stroke="#e03131" stroke-width="1.1"/>
    <text x="52" y="53" font-size="13" font-weight="700" fill="#e03131">Φ12</text>
    <text x="89" y="45" font-size="11" font-weight="700" text-anchor="middle" fill="#e03131">F8</text>
    <line x1="80" y1="48" x2="98" y2="48" stroke="#e03131" stroke-width="1.1"/>
    <text x="89" y="57" font-size="11" font-weight="700" text-anchor="middle" fill="#e03131">h7</text>

    <!-- 配合2：底座与销轴 (蓝) -->
    <line x1="205" y1="110" x2="205" y2="146" stroke="var(--vp-c-brand-1)" stroke-width="1.2" marker-start="url(#arr-b)" marker-end="url(#arr-b)"/>
    <polyline points="205,112 225,58 298,58" fill="none" stroke="var(--vp-c-brand-1)" stroke-width="1.1"/>
    <text x="230" y="53" font-size="13" font-weight="700" fill="var(--vp-c-brand-1)">Φ12</text>
    <text x="267" y="45" font-size="11" font-weight="700" text-anchor="middle" fill="var(--vp-c-brand-1)">J8</text>
    <line x1="258" y1="48" x2="276" y2="48" stroke="var(--vp-c-brand-1)" stroke-width="1.1"/>
    <text x="267" y="57" font-size="11" font-weight="700" text-anchor="middle" fill="var(--vp-c-brand-1)">h7</text>

    <text x="155" y="196" font-size="10" text-anchor="middle" fill="var(--vp-c-text-2)">滑轮(中)用 F8/h7 间隙 · 底座(侧)用 J8/h7 过渡</text>
  </g>

  <!-- 底部：装配图配合 4 种国标等效标法（Slide 136） -->
  <rect x="15" y="210" width="630" height="78" rx="8" fill="var(--vp-c-bg-soft)" stroke="var(--vp-c-divider)" stroke-width="1"/>
  <text x="330" y="228" font-size="11.5" font-weight="600" text-anchor="middle" fill="var(--vp-c-text-1)">装配图配合代号的 4 种国标等效写法（Slide 136，以 Φ30 H8/f7 为例）</text>

  <!-- 1. 分数线式 -->
  <text x="72" y="258" font-size="13.5" font-weight="700" text-anchor="end" fill="#e03131">Φ30</text>
  <text x="88" y="249" font-size="11" font-weight="700" text-anchor="middle" fill="#e03131">H8</text>
  <line x1="77" y1="253" x2="99" y2="253" stroke="#e03131" stroke-width="1.2"/>
  <text x="88" y="264" font-size="11" font-weight="700" text-anchor="middle" fill="#e03131">f7</text>
  <text x="82" y="279" font-size="10" text-anchor="middle" fill="var(--vp-c-text-2)">① 分数线式(最常用)</text>

  <line x1="160" y1="236" x2="160" y2="280" stroke="var(--vp-c-divider)" stroke-width="1"/>

  <!-- 2. 借用尺寸线 -->
  <line x1="174" y1="254" x2="202" y2="254" stroke="var(--vp-c-brand-1)" stroke-width="1.1" marker-start="url(#arr-b)"/>
  <line x1="238" y1="254" x2="298" y2="254" stroke="var(--vp-c-brand-1)" stroke-width="1.1" marker-end="url(#arr-b)"/>
  <text x="235" y="258" font-size="13" font-weight="700" text-anchor="end" fill="var(--vp-c-brand-1)">Φ30</text>
  <text x="255" y="249" font-size="11" font-weight="700" text-anchor="middle" fill="var(--vp-c-brand-1)">H8</text>
  <text x="255" y="266" font-size="11" font-weight="700" text-anchor="middle" fill="var(--vp-c-brand-1)">f7</text>
  <text x="238" y="279" font-size="10" text-anchor="middle" fill="var(--vp-c-text-2)">② 借用尺寸线作分数线</text>

  <line x1="316" y1="236" x2="316" y2="280" stroke="var(--vp-c-divider)" stroke-width="1"/>

  <!-- 3. 斜线式 -->
  <line x1="336" y1="262" x2="452" y2="262" stroke="#0ca678" stroke-width="1.1"/>
  <text x="394" y="256" font-size="13.5" font-weight="700" text-anchor="middle" fill="#0ca678">Φ30 H8/f7</text>
  <text x="394" y="279" font-size="10" text-anchor="middle" fill="var(--vp-c-text-2)">③ 斜线式</text>

  <line x1="470" y1="236" x2="470" y2="280" stroke="var(--vp-c-divider)" stroke-width="1"/>

  <!-- 4. 直接偏差式 -->
  <line x1="485" y1="254" x2="632" y2="254" stroke="#f08c00" stroke-width="1.1"/>
  <text x="546" y="249" font-size="11.5" font-weight="700" text-anchor="end" fill="#f08c00">Φ30</text>
  <text x="550" y="242" font-size="8.5" font-weight="600" fill="#f08c00">+0.033</text>
  <text x="550" y="251" font-size="8.5" font-weight="600" fill="#f08c00"> 0</text>
  <text x="546" y="268" font-size="11.5" font-weight="700" text-anchor="end" fill="#f08c00">Φ30</text>
  <text x="550" y="263" font-size="8.5" font-weight="600" fill="#f08c00">-0.020</text>
  <text x="550" y="272" font-size="8.5" font-weight="600" fill="#f08c00">-0.041</text>
  <text x="558" y="283" font-size="9.5" text-anchor="middle" fill="var(--vp-c-text-2)">④ 直接上下偏差式</text>
</svg>
</div>

**课堂装配图实例回顾（Slide 127–133）**：
- **基孔制实例（箱体 + 轴套 + 轴）**：
  - $\phi 30\,\dfrac{\text{H8}}{\text{f7}}$：轴套内孔与轴的配合 → 分子 `H` + 分母 `f` ∈ `a~h` → **基孔制间隙配合**（允许灵活转动）；
  - $\phi 40\,\dfrac{\text{H7}}{\text{n6}}$：箱体孔与轴套外圆的配合 → 分子 `H` + 分母 `n` ∈ `j~n` → **基孔制过渡配合**（要求精确定心固定）。
- **基轴制实例（滑轮 + 销轴 + 底座）**：
  - $\phi 12\,\dfrac{\text{F8}}{\text{h7}}$：滑轮孔与销轴的配合 → 分母 `h` + 分子 `F` ∈ `A~H` → **基轴制间隙配合**；
  - $\phi 12\,\dfrac{\text{J8}}{\text{h7}}$：底座孔与销轴的配合 → 分母 `h` + 分子 `J` ∈ `J~N` → **基轴制过渡配合**。

---

## 三、第 13 次课核心考点在线互动自测（6 题）

<QuizCard
  id="d72-1"
  title="铸造件尺寸合理性判断"
  type="tf"
  tag="9.4 高频"
  answer="F"
  explanation="错误！在同一个方向上，加工面与非加工面（毛坯面）之间只能有一个联系尺寸。若同一个加工面同时联系多个毛坯面，由于毛坯面存在铸造误差且不再切削，加工该面时保证了一个尺寸就会破坏其余尺寸。"
>

对于先铸造后机加工的零件，为了尺寸集中，可以把高度方向上的所有铸造毛坯面都直接以底面机加工面作为统一基准来标注尺寸。

</QuizCard>

<QuizCard
  id="d72-2"
  title="表面粗糙度符号与参数含义"
  type="choice"
  tag="9.5 必考"
  :options="q.c1"
  answer="C"
  explanation="倒三角形符号表示用去除材料的方法获得表面；默认单位为 μm；未加注 max 时表示上限值，国标允许实测值中有 16% 超差（加注 max 才不允许任何测值超差）。"
>

图样上标注了**倒三角形符号（加短横）**并注有 `Ra 3.2`，其准确含义是什么？

</QuizCard>

<QuizCard
  id="d72-3"
  title="装配配合代号速判（一）"
  type="choice"
  tag="9.6 速判"
  :options="q.c2"
  answer="B"
  explanation="分母为小写 h7，故为基轴制；分子为大写 F8，F 落在 A~H 区间，故为基轴制间隙配合。"
>

装配图上标注配合代号 $\phi 12\,\dfrac{\text{F8}}{\text{h7}}$，该配合属于哪种配合？

</QuizCard>

<QuizCard
  id="d72-4"
  title="装配配合代号速判（二）"
  type="choice"
  tag="9.6 速判"
  :options="q.c3"
  answer="B"
  explanation="分子为大写 H7，故为基孔制；分母为小写 n6，n 落在 j~n 区间，故为基孔制过渡配合。"
>

装配图上标注配合代号 $\phi 40\,\dfrac{\text{H7}}{\text{n6}}$，该配合属于哪种配合？

</QuizCard>

<QuizCard
  id="d72-5"
  title="特殊对称偏差倒查"
  type="choice"
  tag="课堂陷阱"
  :options="q.c4"
  answer="B"
  explanation="带宽 T = 0.008 - (-0.008) = 0.016 mm = 16 μm，对 30~50 mm 对应 IT6；上下偏差关于零线对称 (±IT6/2)，且题干给定的是孔（用大写字母），故为 Φ50 JS6！"
>

已知某**孔**的尺寸标注为 $\phi 50 \pm 0.008$（查表知 `>30~50 mm` 段 `IT6 = 16 μm`），其对应的公差带代号应为？

</QuizCard>

<QuizCard
  id="d72-6"
  title="公差查表与作业 p.102 练手"
  type="fill"
  tag="查表实战"
  :blanks="q.b1"
  hint="先查轴 f 的上偏差 es（>24~30 为 -20 μm），再减 IT7（>18~30 为 21 μm）得到下偏差 ei。"
  explanation="轴 Φ30 f7：查 >24~30 行得 es = -20 μm = -0.020 mm；查 >18~30 行 IT7 = 21 μm = 0.021 mm；故 ei = -0.020 - 0.021 = -0.041 mm。"
>

已知轴的公差标注为 $\phi 30\,\text{f7}$（已知 `>24~30` 段 `f` 的基本偏差为 `-20 μm`，`>18~30` 段 `IT7 = 21 μm`），请填写其极限偏差数值（单位 mm）：

</QuizCard>
