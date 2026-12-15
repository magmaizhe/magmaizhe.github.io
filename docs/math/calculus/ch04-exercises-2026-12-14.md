---
title: 第4章不定积分习题课与定积分应用（12-14）
order: 20
---

# 微积分（甲）Ⅰ 课堂习题完整整理（2026-12-14 第 3–5 节）

> **授课教师**：童雯雯 · 紫金港东 2-303（10:00–12:25）  
> **课堂来源**：智云课堂全程语音字幕（`00:00`–`02:23`）+ 导出课件逐页原图核对  
> **使用说明**：课件中标有 `$=\cdots$` 或老师要求“课后自己完成”的题目，本页均已补全完整推导与最终答案，并逐题求导验算；文末附**童老师核心解题心法与期末提醒**。

## 整节课内容总览

| 模块 | 回放时段 | 课件页码 | 核心题型与方法要点 |
| :--- | :---: | :---: | :--- |
| **一、凑微分法** | `00:03–00:15` | 课件1 · P5–P10 | 4 道基础凑微分 + $\int \frac{1}{1\pm\cos x}\mathrm{d}x,\ \int \frac{1}{1\pm\sin x}\mathrm{d}x$ 的**三种解法** |
| **二、指定变换式换元法** | `00:15–00:26` | 课件1 · P11–P13 | 6 道题（根式代换、三角代换、倒代换、**先凑微再换元**、换元“交换次数场地”） |
| **三、分部积分法** | `00:26–01:12` | 课件1 · P14–P25 | 8 道高频考题（含易错求导、再现原式、原函数概念陷阱、**P18 笔误勘误**、边换元边分部） |
| **四、有理函数的积分** | `01:12–01:40` | 课件1 · P26–P34 | 8 道题（配方凑导数、换元避开高次拆项、倒代换/加减拆项、$\int \frac{1}{x^4+1}\mathrm{d}x$ 两解） |
| **五、三角函数有理式积分** | `01:40–01:55` | 课件1 · P36–P45 | 9 道题（奇次拆项、$t=\tan x$ 齐次型、辅助角化单因式、拼凑法求 $\int \frac{\sin x}{a\cos x+b\sin x}\mathrm{d}x$） |
| **六、无理函数积分 & 课堂练习** | `01:55–02:06` | 课件1 · P47–P50 | 4 道无理函数（有理化、最小公倍数、分式根号、$\sqrt{(x-a)(b-x)}$ 四解）+ 3 道综合练习 |
| **七、定积分的应用** | `02:06–02:23` | 课件2 · P14–P18 | 椭圆面积（几何法 + 参数方程法）、星形线面积、§4.2 已知平行截面积求楔形体体积 |

---

## 一、凑微分法（`00:03:30`–`00:15:25`）

### 1. 基础凑微分四小题（P5）

::: tip 识别特征
被积函数为“一次多项式 × 二次多项式复合函数”，直接拿一次式与 $\mathrm{d}x$ 凑二次式的微分；若出现 $\cos x\,\mathrm{d}x$ 则凑 $\mathrm{d}\sin x$；若为 $e^{-x}$ 的函数，可添负号凑 $\mathrm{d}(4+e^{-x})$，看不出凑微分时也可直接换元令 $t=e^{-x}$。
:::

**(1)** $\displaystyle \int 2x\sqrt{x^2+5}\,\mathrm{d}x$

$$\int 2x\sqrt{x^2+5}\,\mathrm{d}x = \int (x^2+5)^{\frac{1}{2}}\,\mathrm{d}(x^2+5) = \frac{2}{3}(x^2+5)^{\frac{3}{2}} + C$$

**(2)** $\displaystyle \int \frac{2x-1}{\sqrt{x^2-x+3}}\,\mathrm{d}x$

$$\int \frac{2x-1}{\sqrt{x^2-x+3}}\,\mathrm{d}x = \int (x^2-x+3)^{-\frac{1}{2}}\,\mathrm{d}(x^2-x+3) = 2\sqrt{x^2-x+3} + C$$

**(3)** $\displaystyle \int \frac{\cos x}{\sqrt{1+\sin x}}\,\mathrm{d}x$

$$\int \frac{\cos x}{\sqrt{1+\sin x}}\,\mathrm{d}x = \int (1+\sin x)^{-\frac{1}{2}}\,\mathrm{d}(1+\sin x) = 2\sqrt{1+\sin x} + C$$

**(4)** $\displaystyle \int \frac{e^{-x}}{\sqrt{4+e^{-x}}}\,\mathrm{d}x$

$$\int \frac{e^{-x}}{\sqrt{4+e^{-x}}}\,\mathrm{d}x = -\int (4+e^{-x})^{-\frac{1}{2}}\,\mathrm{d}(4+e^{-x}) = -2\sqrt{4+e^{-x}} + C$$

*(注：老师 `00:08:15` 补充——凡能用换元法做的都可用凑微分法，反之亦然；本题也可令 $t=e^{-x}$ 换元。)*

---

### 2. 四大三角基本分式（一题三解，P6–P10）

$$\int \frac{1}{1+\cos x}\,\mathrm{d}x,\quad \int \frac{1}{1-\cos x}\,\mathrm{d}x,\quad \int \frac{1}{1+\sin x}\,\mathrm{d}x,\quad \int \frac{1}{1-\sin x}\,\mathrm{d}x$$

::: info 核心思想
**万能代换永远不是首选！** 分母的和差形式不方便计算，关键是想办法**把分母的和差形式化成乘积（单因式）形式**。
:::

#### 方法一：二倍角/半角公式升次，化分母为单因式（P6）

利用恒等式：

$$1+\cos x = 2\cos^2\frac{x}{2},\qquad 1-\cos x = 2\sin^2\frac{x}{2}$$

$$1+\sin x = \left(\cos\frac{x}{2}+\sin\frac{x}{2}\right)^2 = 2\sin^2\left(\frac{x}{2}+\frac{\pi}{4}\right),\qquad 1-\sin x = \left(\cos\frac{x}{2}-\sin\frac{x}{2}\right)^2 = 2\cos^2\left(\frac{x}{2}+\frac{\pi}{4}\right)$$

直接凑微分得：

- $\displaystyle \int \frac{1}{1+\cos x}\,\mathrm{d}x = \int \frac{1}{2\cos^2\frac{x}{2}}\,\mathrm{d}x = \int \sec^2\frac{x}{2}\,\mathrm{d}\left(\frac{x}{2}\right) = \tan\frac{x}{2} + C$
- $\displaystyle \int \frac{1}{1-\cos x}\,\mathrm{d}x = \int \frac{1}{2\sin^2\frac{x}{2}}\,\mathrm{d}x = \int \csc^2\frac{x}{2}\,\mathrm{d}\left(\frac{x}{2}\right) = -\cot\frac{x}{2} + C$
- $\displaystyle \int \frac{1}{1+\sin x}\,\mathrm{d}x = \int \frac{1}{2\sin^2\left(\frac{x}{2}+\frac{\pi}{4}\right)}\,\mathrm{d}x = -\cot\left(\frac{x}{2}+\frac{\pi}{4}\right) + C$
- $\displaystyle \int \frac{1}{1-\sin x}\,\mathrm{d}x = \int \frac{1}{2\cos^2\left(\frac{x}{2}+\frac{\pi}{4}\right)}\,\mathrm{d}x = \tan\left(\frac{x}{2}+\frac{\pi}{4}\right) + C$

#### 方法二：分子分母同乘分母的共轭因式（P7–P8）

- $\displaystyle \int \frac{1}{1+\cos x}\,\mathrm{d}x = \int \frac{1-\cos x}{1-\cos^2 x}\,\mathrm{d}x = \int \frac{1-\cos x}{\sin^2 x}\,\mathrm{d}x = \int (\csc^2 x - \cot x\csc x)\,\mathrm{d}x = -\cot x + \csc x + C$
- $\displaystyle \int \frac{1}{1-\cos x}\,\mathrm{d}x = \int \frac{1+\cos x}{1-\cos^2 x}\,\mathrm{d}x = \int \frac{1+\cos x}{\sin^2 x}\,\mathrm{d}x = \int (\csc^2 x + \cot x\csc x)\,\mathrm{d}x = -\cot x - \csc x + C$
- $\displaystyle \int \frac{1}{1+\sin x}\,\mathrm{d}x = \int \frac{1-\sin x}{1-\sin^2 x}\,\mathrm{d}x = \int \frac{1-\sin x}{\cos^2 x}\,\mathrm{d}x = \int (\sec^2 x - \tan x\sec x)\,\mathrm{d}x = \tan x - \sec x + C$
- $\displaystyle \int \frac{1}{1-\sin x}\,\mathrm{d}x = \int \frac{1+\sin x}{1-\sin^2 x}\,\mathrm{d}x = \int \frac{1+\sin x}{\cos^2 x}\,\mathrm{d}x = \int (\sec^2 x + \tan x\sec x)\,\mathrm{d}x = \tan x + \sec x + C$

#### 方法三：化为余切余割式 / 正切正割式（P9–P10）

由求 $\int \csc x\,\mathrm{d}x$（同乘 $\csc x + \cot x$）与 $\int \sec x\,\mathrm{d}x$（同乘 $\sec x + \tan x$）的思路联想迁移而来：

- $\displaystyle \int \frac{1}{1+\cos x}\,\mathrm{d}x = \int \frac{\csc x}{\csc x + \cot x}\,\mathrm{d}x = \int \frac{\csc^2 x + \csc x\cot x}{(\csc x + \cot x)^2}\,\mathrm{d}x = -\int \frac{\mathrm{d}(\csc x + \cot x)}{(\csc x + \cot x)^2} = \frac{1}{\csc x + \cot x} + C$
- $\displaystyle \int \frac{1}{1-\cos x}\,\mathrm{d}x = \int \frac{\csc x}{\csc x - \cot x}\,\mathrm{d}x = \int \frac{\csc^2 x - \csc x\cot x}{(\csc x - \cot x)^2}\,\mathrm{d}x = \int \frac{\mathrm{d}(\csc x - \cot x)}{(\csc x - \cot x)^2} = -\frac{1}{\csc x - \cot x} + C$
- $\displaystyle \int \frac{1}{1+\sin x}\,\mathrm{d}x = \int \frac{\sec x}{\sec x + \tan x}\,\mathrm{d}x = \int \frac{\sec^2 x + \sec x\tan x}{(\sec x + \tan x)^2}\,\mathrm{d}x = \int \frac{\mathrm{d}(\sec x + \tan x)}{(\sec x + \tan x)^2} = -\frac{1}{\sec x + \tan x} + C$
- $\displaystyle \int \frac{1}{1-\sin x}\,\mathrm{d}x = \int \frac{\sec x}{\sec x - \tan x}\,\mathrm{d}x = \int \frac{\sec^2 x - \sec x\tan x}{(\sec x - \tan x)^2}\,\mathrm{d}x = -\int \frac{\mathrm{d}(\sec x - \tan x)}{(\sec x - \tan x)^2} = \frac{1}{\sec x - \tan x} + C$

*(注：三种方法结果形式不同，但通过三角恒等式可证完全等价，不定积分允许不同等价形式。)*

---

## 二、用指定的变换式求不定积分（换元法，`00:15:27`–`00:26:17`）

### 1. $\displaystyle \int \frac{1}{1-\sqrt{2x+1}}\,\mathrm{d}x$（P11）

- **(i) 令 $t = \sqrt{2x+1}$**（通法：二次根号内为一次式，令 $t=$ 根号）  
  则 $x = \frac{t^2-1}{2},\ \mathrm{d}x = t\,\mathrm{d}t$：
  $$\text{原式} = \int \frac{t}{1-t}\,\mathrm{d}t = \int \left(-1 + \frac{1}{1-t}\right)\mathrm{d}t = -t - \ln|1-t| + C = -\sqrt{2x+1} - \ln|1-\sqrt{2x+1}| + C$$
- **(ii) 令 $t = 1-\sqrt{2x+1}$**（直接消除分母和差）  
  则 $\sqrt{2x+1} = 1-t \implies 2x+1 = (1-t)^2 \implies \mathrm{d}x = (t-1)\,\mathrm{d}t$：
  $$\text{原式} = \int \frac{t-1}{t}\,\mathrm{d}t = t - \ln|t| + C_1 = -\sqrt{2x+1} - \ln|1-\sqrt{2x+1}| + C$$

---

### 2. $\displaystyle \int \frac{x^2}{\sqrt{2+3x}}\,\mathrm{d}x$（P11）

- **(i) 令 $t = \sqrt{2+3x}$**  
  则 $x = \frac{t^2-2}{3},\ \mathrm{d}x = \frac{2}{3}t\,\mathrm{d}t$：
  $$\text{原式} = \int \frac{(t^2-2)^2}{9t}\cdot\frac{2}{3}t\,\mathrm{d}t = \frac{2}{27}\int (t^4 - 4t^2 + 4)\,\mathrm{d}t = \frac{2}{135}t^5 - \frac{8}{81}t^3 + \frac{8}{27}t + C$$
  $$= \frac{2}{135}(2+3x)^{\frac{5}{2}} - \frac{8}{81}(2+3x)^{\frac{3}{2}} + \frac{8}{27}\sqrt{2+3x} + C$$
- **(ii) 令 $t = 2+3x$**（根号本身不难，难的是根号里的和差；换元后拆分子逐项积分）  
  则 $x = \frac{t-2}{3},\ \mathrm{d}x = \frac{1}{3}\mathrm{d}t$：
  $$\text{原式} = \frac{1}{27}\int \frac{(t-2)^2}{\sqrt{t}}\,\mathrm{d}t = \frac{1}{27}\int \left(t^{\frac{3}{2}} - 4t^{\frac{1}{2}} + 4t^{-\frac{1}{2}}\right)\mathrm{d}t = \frac{2}{135}(2+3x)^{\frac{5}{2}} - \frac{8}{81}(2+3x)^{\frac{3}{2}} + \frac{8}{27}\sqrt{2+3x} + C$$

---

### 3. $\displaystyle \int \frac{1}{x^2\sqrt{x^2+a^2}}\,\mathrm{d}x\quad (a>0)$（P11）

- **(i) 三角代换：令 $x = a\tan t\ \left(t\in(-\frac{\pi}{2},\frac{\pi}{2})\right)$**  
  则 $\mathrm{d}x = a\sec^2 t\,\mathrm{d}t,\ \sqrt{x^2+a^2} = a\sec t$：
  $$\text{原式} = \int \frac{a\sec^2 t}{a^2\tan^2 t \cdot a\sec t}\,\mathrm{d}t = \frac{1}{a^2}\int \frac{\cos t}{\sin^2 t}\,\mathrm{d}t = -\frac{1}{a^2\sin t} + C = -\frac{\sqrt{x^2+a^2}}{a^2 x} + C$$
- **(ii) 倒代换：令 $x = \frac{1}{t}$**（老师提示：遇到 $\frac{1}{x\sqrt{\cdot}}, \frac{1}{x^2\sqrt{\cdot}}$ 乃至 $\frac{1}{(x+1)^2\sqrt{\cdot}}$ 都可考虑倒代换 $x=\frac{1}{t}$ 或 $x+1=\frac{1}{t}$）  
  则 $\mathrm{d}x = -\frac{1}{t^2}\mathrm{d}t$（先取 $x>0$ 即 $t>0$；$x<0$ 时符号抵消后结果相同）：
  $$\text{原式} = \int \frac{-1/t^2}{(1/t^2)\cdot \frac{\sqrt{1+a^2t^2}}{t}}\,\mathrm{d}t = -\int \frac{t}{\sqrt{1+a^2t^2}}\,\mathrm{d}t = -\frac{\sqrt{1+a^2t^2}}{a^2} + C = -\frac{\sqrt{x^2+a^2}}{a^2 x} + C$$

---

### 4. $\displaystyle \int \frac{1}{x\sqrt{x^2-1}}\,\mathrm{d}x\quad (x>1)$（P11）

::: tip 老师强调（P11 绿笔标注）
虽然根号内是二次式，一般三角代换总是可行的，但“方法不绝对”——本题第 (iv) 种**直接令 $t=\sqrt{x^2-1}$** 反而非常快！另外换元时切记 **$\mathrm{d}$ 后面的 $x$ 也要跟着换**。
:::

- **(i) 令 $x = \sec t\ (t\in(0,\frac{\pi}{2}))$**：$\mathrm{d}x = \sec t\tan t\,\mathrm{d}t,\ \sqrt{x^2-1}=\tan t$，得 $\displaystyle \int \mathrm{d}t = t+C = \arccos\frac{1}{x} + C$。
- **(ii) 令 $x = \csc t\ (t\in(0,\frac{\pi}{2}))$**：$\mathrm{d}x = -\csc t\cot t\,\mathrm{d}t,\ \sqrt{x^2-1}=\cot t$，得 $\displaystyle -\int \mathrm{d}t = -t+C = -\arcsin\frac{1}{x} + C$。
- **(iii) 倒代换 $x = \frac{1}{t}\ (0<t<1)$**：$\mathrm{d}x = -\frac{1}{t^2}\mathrm{d}t$，得 $\displaystyle -\int \frac{\mathrm{d}t}{\sqrt{1-t^2}} = -\arcsin t + C = -\arcsin\frac{1}{x} + C$。
- **(iv) 直接根式代换 $t = \sqrt{x^2-1}\ (t>0)$**：$x^2 = t^2+1 \implies x\,\mathrm{d}x = t\,\mathrm{d}t \implies \frac{\mathrm{d}x}{x} = \frac{t\,\mathrm{d}t}{t^2+1}$，故
  $$\text{原式} = \int \frac{1}{t}\cdot\frac{t\,\mathrm{d}t}{t^2+1} = \int \frac{\mathrm{d}t}{t^2+1} = \arctan t + C = \arctan\sqrt{x^2-1} + C$$

---

### 5. $\displaystyle \int \frac{e^{2x}}{\sqrt{e^x+1}}\,\mathrm{d}x$（P12）

- **(i) 初级做法**：令 $t=e^x$，化为 $\int \frac{t}{\sqrt{t+1}}\,\mathrm{d}t$ 后再换元。
- **(ii) 进阶做法（先凑微再换元，老师重点推荐！）**：
  $$\int \frac{e^{2x}}{\sqrt{e^x+1}}\,\mathrm{d}x = \int \frac{e^x}{\sqrt{e^x+1}}\,\mathrm{d}(e^x)$$
  令 $t = \sqrt{e^x+1} \implies e^x = t^2-1,\ \mathrm{d}(e^x) = 2t\,\mathrm{d}t$：
  $$= \int \frac{t^2-1}{t}\cdot 2t\,\mathrm{d}t = 2\int (t^2-1)\,\mathrm{d}t = \frac{2}{3}t^3 - 2t + C = \frac{2}{3}(e^x+1)^{\frac{3}{2}} - 2\sqrt{e^x+1} + C$$

---

### 6. $\displaystyle \int x^7 (3-2x^4)^{\frac{2}{3}}\,\mathrm{d}x$（P13）

- **思路**：$7=4+3$，先拿 $x^3\,\mathrm{d}x$ 凑 $\frac{1}{4}\mathrm{d}(x^4)$；之后两因子都是 $x^4$ 的一次式，但 $(3-2x^4)^{\frac{2}{3}}$ 无法展开 $\to$ 用换元令 $t=3-2x^4$ **将次数 $1$ 与 $\frac{2}{3}$ “交换场地”**（类比课堂例题 $\int x^2(x-1)^{100}\mathrm{d}x$）。
- **完整推导**：
  $$\int x^7(3-2x^4)^{\frac{2}{3}}\,\mathrm{d}x = \frac{1}{4}\int x^4(3-2x^4)^{\frac{2}{3}}\,\mathrm{d}(x^4)$$
  令 $t = 3-2x^4 \implies x^4 = \frac{1}{2}(3-t),\ \mathrm{d}(x^4) = -\frac{1}{2}\mathrm{d}t$：
  $$= \frac{1}{4}\int \frac{1}{2}(3-t)t^{\frac{2}{3}}\cdot\left(-\frac{1}{2}\right)\mathrm{d}t = -\frac{1}{16}\int \left(3t^{\frac{2}{3}} - t^{\frac{5}{3}}\right)\mathrm{d}t = -\frac{1}{16}\left(\frac{9}{5}t^{\frac{5}{3}} - \frac{3}{8}t^{\frac{8}{3}}\right) + C$$
  $$= \frac{3}{128}(3-2x^4)^{\frac{8}{3}} - \frac{9}{80}(3-2x^4)^{\frac{5}{3}} + C$$

---

## 三、分部积分法（`00:26:30`–`01:12:00`）

::: tip 期末考试经验（老师原话）
一般来说，期末考**分部积分法**多考不定积分（常与**反三角函数、对数函数**结合），考**换元法**多考定积分（不绝对，但规律很强）。
:::

### 1. $\displaystyle \int \frac{\arctan\sqrt{x}}{\sqrt{x}}\,\mathrm{d}x$（P14）

- **易错点警示（P14 红线标注）**：套分部积分对 $\arctan\sqrt{x}$ 求导时，考场紧张极易**漏掉内层导数 $\frac{1}{2\sqrt{x}}$**！求导时一定要静下心来。
- **完整推导**：
  $$\int \frac{\arctan\sqrt{x}}{\sqrt{x}}\,\mathrm{d}x = 2\int \arctan\sqrt{x}\,\mathrm{d}\sqrt{x} = 2\sqrt{x}\arctan\sqrt{x} - 2\int \sqrt{x}\cdot\frac{1}{1+x}\cdot\underline{\frac{1}{2\sqrt{x}}}\,\mathrm{d}x$$
  $$= 2\sqrt{x}\arctan\sqrt{x} - \int \frac{1}{1+x}\,\mathrm{d}x = 2\sqrt{x}\arctan\sqrt{x} - \ln(1+x) + C$$

---

### 2. $\displaystyle \int x^2\sqrt{x^2+a^2}\,\mathrm{d}x\quad (a>0)$（P15）

- **方法一（先分部积分再现原式，再换元 — 更简便，推荐！）**：  
  记原式为 $I$：
  $$I = \frac{1}{2}\int x\sqrt{x^2+a^2}\,\mathrm{d}(x^2+a^2) = \frac{1}{3}\int x\,\mathrm{d}(x^2+a^2)^{\frac{3}{2}} = \frac{1}{3}x(x^2+a^2)^{\frac{3}{2}} - \frac{1}{3}\int (x^2+a^2)\sqrt{x^2+a^2}\,\mathrm{d}x$$
  $$= \frac{1}{3}x(x^2+a^2)^{\frac{3}{2}} - \frac{1}{3}I - \frac{a^2}{3}\int \sqrt{x^2+a^2}\,\mathrm{d}x$$
  移项解方程得：
  $$I = \frac{1}{4}x(x^2+a^2)^{\frac{3}{2}} - \frac{a^2}{4}\int \sqrt{x^2+a^2}\,\mathrm{d}x$$
  代入常用积分 $\int \sqrt{x^2+a^2}\,\mathrm{d}x = \frac{1}{2}x\sqrt{x^2+a^2} + \frac{a^2}{2}\ln\left(x+\sqrt{x^2+a^2}\right) + C_1$：
  $$I = \frac{1}{4}x(x^2+a^2)^{\frac{3}{2}} - \frac{a^2}{8}x\sqrt{x^2+a^2} - \frac{a^4}{8}\ln\left(x+\sqrt{x^2+a^2}\right) + C$$
- **方法二（先换元 $x=a\tan t$，再分部积分）**：化为 $a^4\int (\sec^5 t - \sec^3 t)\,\mathrm{d}t$，需连续两次分部积分（见下一题），计算量更大。

---

### 3. $\displaystyle \int \sec^5 x\,\mathrm{d}x$（P16）

- **思路**：仿 $\int \sec^3 x\,\mathrm{d}x$，拆出 $\sec^2 x\,\mathrm{d}x = \mathrm{d}\tan x$ 分部积分再现原式，降阶为 $\int \sec^3 x\,\mathrm{d}x$。
- **完整推导**：
  $$\int \sec^5 x\,\mathrm{d}x = \int \sec^3 x\,\mathrm{d}\tan x = \sec^3 x\tan x - \int \tan x \cdot 3\sec^2 x\cdot\sec x\tan x\,\mathrm{d}x$$
  $$= \sec^3 x\tan x - 3\int \sec^3 x(\sec^2 x - 1)\,\mathrm{d}x = \sec^3 x\tan x - 3\int \sec^5 x\,\mathrm{d}x + 3\int \sec^3 x\,\mathrm{d}x$$
  移项解得：
  $$\int \sec^5 x\,\mathrm{d}x = \frac{1}{4}\tan x\sec^3 x + \frac{3}{4}\int \sec^3 x\,\mathrm{d}x$$
  代入 $\int \sec^3 x\,\mathrm{d}x = \frac{1}{2}\sec x\tan x + \frac{1}{2}\ln|\sec x + \tan x| + C_1$：
  $$\int \sec^5 x\,\mathrm{d}x = \frac{1}{4}\sec^3 x\tan x + \frac{3}{8}\sec x\tan x + \frac{3}{8}\ln|\sec x + \tan x| + C$$

---

### 4. 原函数概念题：已知 $f(x)$ 的一个原函数是 $\dfrac{\sin x}{x}$，试求 $\displaystyle \int x^3 f'(x)\,\mathrm{d}x$（P17）

::: warning 高频掉坑点（蔡燧林老师经典改题套路）
切勿看反“谁是谁的原函数”！题目意思是 $\left(\dfrac{\sin x}{x}\right)' = f(x)$，即 $f(x)\,\mathrm{d}x = \mathrm{d}\left(\dfrac{\sin x}{x}\right)$。不要先对 $\frac{\sin x}{x}$ 连求两次导再代入（多求一次导，不够专业）。
:::

- **完整推导**：
  $$\int x^3 f'(x)\,\mathrm{d}x = \int x^3\,\mathrm{d}f(x) = x^3 f(x) - 3\int x^2 f(x)\,\mathrm{d}x = x^3 f(x) - 3\int x^2\,\mathrm{d}\left(\frac{\sin x}{x}\right)$$
  $$= x^3 f(x) - 3x^2\cdot\frac{\sin x}{x} + 3\int \frac{\sin x}{x}\cdot 2x\,\mathrm{d}x = x^3 f(x) - 3x\sin x - 6\cos x + C$$
  最后将 $f(x) = \left(\dfrac{\sin x}{x}\right)' = \dfrac{x\cos x - \sin x}{x^2}$ 代入 $x^3 f(x) = x^2\cos x - x\sin x$：
  $$= (x^2 - 6)\cos x - 4x\sin x + C$$

---

### 5. $\displaystyle \int \frac{\arcsin e^x}{e^x}\,\mathrm{d}x$（P18，一题两解 + 课件笔误勘误）

::: warning 课堂笔误勘误（00:48:02）
课件 P18 法一第二行写作 $-e^{-x}\arcsin e^x + \int \frac{1}{\sqrt{e^{-2x}-1}}\,\mathrm{d}(e^{-x})$，老师上课时特意用绿笔圈出 `+` 号请大家课后核对。**经核验：因为 $e^{-x}\,\mathrm{d}x = -\mathrm{d}(e^{-x})$，该处确实应为 `-` 号！**（课件第三行最终答案本身符号是正确的。）
:::

- **法一（直接分部积分 + 套用 P197 例 12 公式）**：
  $$\int \frac{\arcsin e^x}{e^x}\,\mathrm{d}x = -\int \arcsin e^x\,\mathrm{d}(e^{-x}) = -e^{-x}\arcsin e^x + \int e^{-x}\cdot\frac{e^x}{\sqrt{1-e^{2x}}}\,\mathrm{d}x$$
  分子分母同乘 $e^{-x}$，注意 $e^{-x}\,\mathrm{d}x = -\mathrm{d}(e^{-x})$：
  $$= -e^{-x}\arcsin e^x - \int \frac{1}{\sqrt{e^{-2x}-1}}\,\mathrm{d}(e^{-x}) = -e^{-x}\arcsin e^x - \ln\left|e^{-x} + \sqrt{e^{-2x}-1}\right| + C$$
- **法二（先换元再分部积分 — 令 $t = \arcsin e^x$）**：  
  则 $e^x = \sin t \implies x = \ln\sin t,\ \mathrm{d}x = \frac{\cos t}{\sin t}\,\mathrm{d}t$：
  $$\text{原式} = \int \frac{t}{\sin t}\cdot\frac{\cos t}{\sin t}\,\mathrm{d}t = -\int t\,\mathrm{d}\left(\frac{1}{\sin t}\right) = -\frac{t}{\sin t} + \int \csc t\,\mathrm{d}t = -\frac{t}{\sin t} + \ln|\csc t - \cot t| + C$$
  回代 $\sin t = e^x,\ \csc t = e^{-x},\ \cot t = \sqrt{e^{-2x}-1}$：
  $$= -e^{-x}\arcsin e^x + \ln\left|e^{-x} - \sqrt{e^{-2x}-1}\right| + C$$
  *(注：因 $e^{-x}-\sqrt{e^{-2x}-1} = \dfrac{1}{e^{-x}+\sqrt{e^{-2x}-1}}$，法一与法二完全等价。)*

---

### 6. $\displaystyle \int \frac{x^2}{(4+x^2)^2}\,\mathrm{d}x$（P19，一题两解）

- **法一（凑微分 + 分部积分，无需拆最简分式）**：
  $$\int \frac{x^2}{(4+x^2)^2}\,\mathrm{d}x = \frac{1}{2}\int \frac{x}{(4+x^2)^2}\,\mathrm{d}(x^2) = -\frac{1}{2}\int x\,\mathrm{d}\left(\frac{1}{4+x^2}\right)$$
  $$= -\frac{x}{2(4+x^2)} + \frac{1}{2}\int \frac{1}{4+x^2}\,\mathrm{d}x = -\frac{x}{2(4+x^2)} + \frac{1}{4}\arctan\frac{x}{2} + C$$
- **法二（三角代换 — 活学活用！没根号也能用三角代换把分母和差变乘积）**：  
  令 $x = 2\tan t$，则 $\mathrm{d}x = 2\sec^2 t\,\mathrm{d}t$：
  $$\text{原式} = \int \frac{4\tan^2 t}{(4\sec^2 t)^2}\cdot 2\sec^2 t\,\mathrm{d}t = \frac{1}{2}\int \sin^2 t\,\mathrm{d}t = \frac{1}{4}\int (1-\cos 2t)\,\mathrm{d}t = \frac{1}{4}t - \frac{1}{4}\sin t\cos t + C$$
  $$= \frac{1}{4}\arctan\frac{x}{2} - \frac{x}{2(4+x^2)} + C$$

---

### 7. $\displaystyle \int \frac{xe^x}{(1+x)^2}\,\mathrm{d}x$（P20–P21，混合班考题，三种做法）

- **巧妙解法（P20）**：取 $u = xe^x,\ \mathrm{d}v = \frac{\mathrm{d}x}{(1+x)^2} = -\mathrm{d}\left(\frac{1}{1+x}\right)$：
  $$\text{原式} = -\int xe^x\,\mathrm{d}\left(\frac{1}{1+x}\right) = -\frac{xe^x}{1+x} + \int \frac{1}{1+x}\cdot (e^x + xe^x)\,\mathrm{d}x = -\frac{xe^x}{1+x} + e^x + C = \frac{e^x}{1+x} + C$$
- **自然解法（童老师推荐：“先化简！”分子添 $1$ 减 $1$ 拆两项，留一项、分部另一项互相抵消，P21）**：
  $$\int \frac{xe^x}{(1+x)^2}\,\mathrm{d}x = \int \frac{(1+x)e^x - e^x}{(1+x)^2}\,\mathrm{d}x = \int \frac{e^x}{1+x}\,\mathrm{d}x - \int \frac{e^x}{(1+x)^2}\,\mathrm{d}x$$
  - **另解方法一（保留前项，对后项分部积分）**：
    $$= \int \frac{e^x}{1+x}\,\mathrm{d}x + \int e^x\,\mathrm{d}\left(\frac{1}{1+x}\right) = \int \frac{e^x}{1+x}\,\mathrm{d}x + \frac{e^x}{1+x} - \int \frac{e^x}{1+x}\,\mathrm{d}x = \frac{e^x}{1+x} + C$$
  - **另解方法二（保留后项，对前项分部积分）**：
    $$= \int \frac{1}{1+x}\,\mathrm{d}(e^x) - \int \frac{e^x}{(1+x)^2}\,\mathrm{d}x = \frac{e^x}{1+x} - \int e^x\cdot\frac{-1}{(1+x)^2}\,\mathrm{d}x - \int \frac{e^x}{(1+x)^2}\,\mathrm{d}x = \frac{e^x}{1+x} + C$$

::: tip 消项心法
做题时遇到积不出来的项（如 $\int \frac{e^x}{1+x}\mathrm{d}x$），**放心保留**，对另一项做分部积分后它一定会再次出现并抵消为常数 $C$！
:::

---

### 8. $\displaystyle \int \arcsin\sqrt{\frac{x}{x+a}}\,\mathrm{d}x\quad (a>0)$（P22–P25，重点学习新技巧！）

- **方法一（边换元边分部积分 — 老师重点要求掌握！P22）**：  
  令 $t = \arcsin\sqrt{\frac{x}{x+a}}$，画直角三角形（对边 $\sqrt{x}$、斜边 $\sqrt{x+a}$、邻边 $\sqrt{a}$），得：
  $$\sin t = \frac{\sqrt{x}}{\sqrt{x+a}},\qquad \tan t = \frac{\sqrt{x}}{\sqrt{a}} \implies x = a\tan^2 t$$
  **妙招**：先不急着把 $\mathrm{d}x$ 换成 $\mathrm{d}t$，直接带着 $\mathrm{d}x$ 做分部积分再代 $x = a\tan^2 t$（省去求导再凑微的多余工序！）：
  $$\text{原式} = \int t\,\mathrm{d}x = tx - \int x\,\mathrm{d}t = tx - a\int \tan^2 t\,\mathrm{d}t = tx - a\int (\sec^2 t - 1)\,\mathrm{d}t$$
  $$= tx - a(\tan t - t) + C = (x+a)t - a\tan t + C = (x+a)\arcsin\sqrt{\frac{x}{x+a}} - \sqrt{ax} + C$$

- **方法二（直接分部积分，求导前先化简 $\frac{x}{x+a} = 1 - \frac{a}{x+a}$，P23–P25）**：
  $$\text{原式} = x\arcsin\sqrt{\frac{x}{x+a}} - \int x \cdot \frac{1}{\sqrt{1-\frac{x}{x+a}}} \cdot \frac{1}{2\sqrt{\frac{x}{x+a}}} \cdot \frac{a}{(x+a)^2}\,\mathrm{d}x = x\arcsin\sqrt{\frac{x}{x+a}} - \frac{\sqrt{a}}{2}\int \frac{\sqrt{x}}{x+a}\,\mathrm{d}x$$
  单独计算 $\displaystyle \int \frac{\sqrt{x}}{x+a}\,\mathrm{d}x$（两种换元对照）：
  - **令 $t=\sqrt{x}$**（P24）：$\displaystyle \int \frac{2t^2}{t^2+a}\,\mathrm{d}t = 2\int \left(1 - \frac{a}{t^2+a}\right)\mathrm{d}t = 2\sqrt{x} - 2\sqrt{a}\arctan\sqrt{\frac{x}{a}} + C_1$
  - **对照法一令 $x=a\tan^2 t$**（P25，既去根号又把分母和差化乘积）：$\displaystyle 2\sqrt{a}\int (\sec^2 t - 1)\,\mathrm{d}t = 2\sqrt{x} - 2\sqrt{a}\arctan\sqrt{\frac{x}{a}} + C_1$

  代回原式得：
  $$\text{原式} = x\arcsin\sqrt{\frac{x}{x+a}} - \sqrt{ax} + a\arctan\sqrt{\frac{x}{a}} + C$$
  *(注：由直角三角形知 $\arcsin\sqrt{\frac{x}{x+a}} = \arctan\sqrt{\frac{x}{a}}$，两方法结果完全一致。)*

---

## 四、有理函数的积分（`01:12:05`–`01:40:29`）

::: tip 总原则
看到有理函数积分，**先观察再动手**（配方、凑微、换元、加减拆项），实在不行再动用“看家本领”——因式分解 + 待定系数拆最简分式之和。
:::

### 1. $\displaystyle \int \frac{1}{x^2+x+1}\,\mathrm{d}x$（P26）

分母 $\Delta < 0$ 不可约，配方成 $u^2+a^2$：

$$\int \frac{1}{x^2+x+1}\,\mathrm{d}x = \int \frac{1}{\left(x+\frac{1}{2}\right)^2 + \frac{3}{4}}\,\mathrm{d}x = \frac{2}{\sqrt{3}}\arctan\frac{2x+1}{\sqrt{3}} + C$$

### 2. $\displaystyle \int \frac{x+1}{x^2+x+1}\,\mathrm{d}x$（P26，高频基础子模块）

分子为一次式，先按分母导数 $(x^2+x+1)'=2x+1$ 凑微分，余下常数项套题 1：

$$\int \frac{x+1}{x^2+x+1}\,\mathrm{d}x = \int \frac{\frac{1}{2}(2x+1) + \frac{1}{2}}{x^2+x+1}\,\mathrm{d}x = \frac{1}{2}\int \frac{\mathrm{d}(x^2+x+1)}{x^2+x+1} + \frac{1}{2}\int \frac{1}{x^2+x+1}\,\mathrm{d}x$$

$$= \frac{1}{2}\ln(x^2+x+1) + \frac{1}{\sqrt{3}}\arctan\frac{2x+1}{\sqrt{3}} + C$$

### 3. $\displaystyle \int \frac{x^3}{(x+1)^{100}}\,\mathrm{d}x$（P27）

切忌硬拆 100 项最简分式！令 $t=x+1$（换元交换次数场地）：

$$\text{原式} = \int \frac{(t-1)^3}{t^{100}}\,\mathrm{d}t = \int \left(t^{-97} - 3t^{-98} + 3t^{-99} - t^{-100}\right)\mathrm{d}t$$

$$= -\frac{1}{96(x+1)^{96}} + \frac{3}{97(x+1)^{97}} - \frac{3}{98(x+1)^{98}} + \frac{1}{99(x+1)^{99}} + C$$

### 4. $\displaystyle \int \frac{x^7}{(x^4+1)^3}\,\mathrm{d}x$（P27）

先凑微分 $x^3\,\mathrm{d}x = \frac{1}{4}\mathrm{d}(x^4)$，再令 $t = x^4+1$：

$$\text{原式} = \frac{1}{4}\int \frac{x^4}{(x^4+1)^3}\,\mathrm{d}(x^4) \overset{t=x^4+1}{=} \frac{1}{4}\int \frac{t-1}{t^3}\,\mathrm{d}t = \frac{1}{4}\left(-\frac{1}{t} + \frac{1}{2t^2}\right) + C = -\frac{1}{4(x^4+1)} + \frac{1}{8(x^4+1)^2} + C$$

### 5. $\displaystyle \int \frac{1}{x(1+x^{10})}\,\mathrm{d}x$ 与 $\displaystyle \int \frac{1}{x(x^8-3)}\,\mathrm{d}x$（P28，一题三解）

- **第一题 $\displaystyle \int \frac{1}{x(1+x^{10})}\,\mathrm{d}x$**：
  - **方法一（同乘 $x^9$ 凑 $\mathrm{d}(x^{10})$）**：$\displaystyle \int \frac{x^9}{x^{10}(1+x^{10})}\,\mathrm{d}x = \frac{1}{10}\int \left(\frac{1}{x^{10}} - \frac{1}{1+x^{10}}\right)\mathrm{d}(x^{10}) = \ln|x| - \frac{1}{10}\ln(1+x^{10}) + C$
  - **方法二（倒代换 $t=\frac{1}{x}$）**：$\displaystyle -\int \frac{t^9}{t^{10}+1}\,\mathrm{d}t = -\frac{1}{10}\ln(t^{10}+1) + C = \ln|x| - \frac{1}{10}\ln(1+x^{10}) + C$
  - **方法三（分子加减 $x^{10}$ 拆项，最快！）**：
    $$\int \frac{1+x^{10}-x^{10}}{x(1+x^{10})}\,\mathrm{d}x = \int \left(\frac{1}{x} - \frac{x^9}{1+x^{10}}\right)\mathrm{d}x = \ln|x| - \frac{1}{10}\ln(1+x^{10}) + C$$
- **第二题 $\displaystyle \int \frac{1}{x(x^8-3)}\,\mathrm{d}x$**（方法一、二同上；方法三先凑 $-3$ 再加减 $x^8$）：
  $$= -\frac{1}{3}\int \frac{x^8 - 3 - x^8}{x(x^8-3)}\,\mathrm{d}x = -\frac{1}{3}\int \left(\frac{1}{x} - \frac{x^7}{x^8-3}\right)\mathrm{d}x = -\frac{1}{3}\ln|x| + \frac{1}{24}\ln|x^8-3| + C$$

### 6. $\displaystyle \int \frac{x^4+1}{x(x^2+1)^2}\,\mathrm{d}x$（P29）

观察分母有 $(x^2+1)^2$，直接给分子配方 $+2x^2 - 2x^2$：

$$\int \frac{(x^4+2x^2+1) - 2x^2}{x(x^2+1)^2}\,\mathrm{d}x = \int \left[\frac{1}{x} - \frac{2x}{(x^2+1)^2}\right]\mathrm{d}x = \ln|x| + \frac{1}{x^2+1} + C$$

### 7. $\displaystyle \int \frac{1}{x^4+1}\,\mathrm{d}x$（P30–P33，经典名题两解）

- **方法一（由教材作业 $\int \frac{x^2+1}{x^4+1}\mathrm{d}x$ 迁移：拆项 + 同除 $x^2$ + 配方凑微，P30）**：
  $$\int \frac{1}{x^4+1}\,\mathrm{d}x = \frac{1}{2}\int \frac{x^2+1}{x^4+1}\,\mathrm{d}x - \frac{1}{2}\int \frac{x^2-1}{x^4+1}\,\mathrm{d}x = \frac{1}{2}\int \frac{1+\frac{1}{x^2}}{x^2+\frac{1}{x^2}}\,\mathrm{d}x - \frac{1}{2}\int \frac{1-\frac{1}{x^2}}{x^2+\frac{1}{x^2}}\,\mathrm{d}x$$
  $$= \frac{1}{2}\int \frac{\mathrm{d}\left(x-\frac{1}{x}\right)}{\left(x-\frac{1}{x}\right)^2 + 2} - \frac{1}{2}\int \frac{\mathrm{d}\left(x+\frac{1}{x}\right)}{\left(x+\frac{1}{x}\right)^2 - 2} = \frac{1}{2\sqrt{2}}\arctan\frac{x-\frac{1}{x}}{\sqrt{2}} - \frac{1}{4\sqrt{2}}\ln\frac{x+\frac{1}{x}-\sqrt{2}}{x+\frac{1}{x}+\sqrt{2}} + C$$

- **方法二（看家本领：因式分解 + 待定系数拆最简分式 + 题 2 通法，P31–P33）**：
  $$x^4+1 = (x^2+1)^2 - 2x^2 = (x^2+\sqrt{2}x+1)(x^2-\sqrt{2}x+1)$$
  $$\frac{1}{x^4+1} = \frac{\sqrt{2}}{4}\cdot\frac{x+\sqrt{2}}{x^2+\sqrt{2}x+1} - \frac{\sqrt{2}}{4}\cdot\frac{x-\sqrt{2}}{x^2-\sqrt{2}x+1}$$
  两项分别按题 2 拆出分母导数与配方项：
  $$\int \frac{x+\sqrt{2}}{x^2+\sqrt{2}x+1}\,\mathrm{d}x = \frac{1}{2}\ln(x^2+\sqrt{2}x+1) + \arctan(\sqrt{2}x+1) + C_1$$
  $$\int \frac{x-\sqrt{2}}{x^2-\sqrt{2}x+1}\,\mathrm{d}x = \frac{1}{2}\ln(x^2-\sqrt{2}x+1) - \arctan(\sqrt{2}x-1) + C_2$$
  合并得：
  $$\text{原式} = \frac{\sqrt{2}}{8}\ln\frac{x^2+\sqrt{2}x+1}{x^2-\sqrt{2}x+1} + \frac{\sqrt{2}}{4}\left[\arctan(\sqrt{2}x+1) + \arctan(\sqrt{2}x-1)\right] + C$$
  （课件 P33 进一步化简为 $\displaystyle \frac{\sqrt{2}}{8}\ln\frac{x^2+\sqrt{2}x+1}{x^2-\sqrt{2}x+1} + \frac{\sqrt{2}}{4}\arctan\frac{\sqrt{2}x}{1-x^2} + C$。）

### 8. $\displaystyle \int \frac{e^x + 2}{e^x - e^{-x}}\,\mathrm{d}x$（P34）

整个被积函数是 $e^x$ 的函数：方法一直接令 $t=e^x$；方法二先分子分母同乘 $e^x$ 凑 $\mathrm{d}(e^x)$ 再令 $t=e^x$：

$$\text{原式} = \int \frac{e^x+2}{e^{2x}-1}\,\mathrm{d}(e^x) \overset{t=e^x}{=} \int \frac{t+2}{t^2-1}\,\mathrm{d}t = \frac{1}{2}\int \frac{2t}{t^2-1}\,\mathrm{d}t + 2\int \frac{1}{t^2-1}\,\mathrm{d}t$$

$$= \frac{1}{2}\ln|e^{2x}-1| + \ln\left|\frac{e^x-1}{e^x+1}\right| + C \quad \left(\text{亦即 } \frac{3}{2}\ln|e^x-1| - \frac{1}{2}\ln(e^x+1) + C\right)$$

---

## 五、三角函数有理式的积分（`01:40:35`–`01:55:25`）

### 1. $\displaystyle \int \frac{\sin^3 x}{\cos x}\,\mathrm{d}x$（P36）

$\sin x$ 为奇次幂，拆一个 $\sin x\,\mathrm{d}x = -\mathrm{d}\cos x$：

$$\text{原式} = -\int \frac{1-\cos^2 x}{\cos x}\,\mathrm{d}\cos x = -\ln|\cos x| + \frac{1}{2}\cos^2 x + C$$

### 2. $\displaystyle \int \frac{2\sin x + 3\cos x}{\sin^2 x\cos x + 9\cos^3 x}\,\mathrm{d}x$（P36）

满足 $R(-\sin x, -\cos x) = R(\sin x, \cos x)$，令 $t=\tan x$ 或分子分母同除以 $\cos^3 x$ 凑 $\mathrm{d}\tan x$：

$$\text{原式} = \int \frac{2\tan x + 3}{\tan^2 x + 9}\cdot\frac{1}{\cos^2 x}\,\mathrm{d}x = \int \frac{2\tan x + 3}{\tan^2 x + 9}\,\mathrm{d}\tan x = \ln(\tan^2 x + 9) + \arctan\frac{\tan x}{3} + C$$

### 3. $\displaystyle \int \frac{1-\tan x}{1+\tan x}\,\mathrm{d}x$（P37，一题两解）

- **方法一（差角公式）**：$\displaystyle \int \tan\left(\frac{\pi}{4}-x\right)\mathrm{d}x = \ln\left|\cos\left(\frac{\pi}{4}-x\right)\right| + C$
- **方法二（化弦凑分母微分）**：$\displaystyle \int \frac{\cos x - \sin x}{\cos x + \sin x}\,\mathrm{d}x = \int \frac{\mathrm{d}(\sin x + \cos x)}{\sin x + \cos x} = \ln|\sin x + \cos x| + C$

### 4. $\displaystyle \int \frac{1}{(\sin x + \cos x)^2}\,\mathrm{d}x$（P37）

- **辅助角法**：$\displaystyle \int \frac{1}{2\sin^2\left(x+\frac{\pi}{4}\right)}\,\mathrm{d}\left(x+\frac{\pi}{4}\right) = -\frac{1}{2}\cot\left(x+\frac{\pi}{4}\right) + C$
- **转化法（注）**：分母展开为 $\displaystyle \int \frac{1}{1+\sin 2x}\,\mathrm{d}x$，即化归为**模块一题 2**。

### 5. $\displaystyle \int \frac{1+\sin x}{1+\cos x}\,\mathrm{d}x$（P38）

不要整体死算，直接拆开：

$$\text{原式} = \int \frac{1}{1+\cos x}\,\mathrm{d}x + \int \frac{\sin x}{1+\cos x}\,\mathrm{d}x = \tan\frac{x}{2} - \ln(1+\cos x) + C$$

### 6. $\displaystyle \int \frac{1}{(2+\cos x)\sin x}\,\mathrm{d}x$（P38–P39，一题两解）

- **方法一（仿 $\int \csc x\,\mathrm{d}x$：同乘 $\sin x$ 凑 $\mathrm{d}\cos x$ + 待定系数拆项，P38）**：
  $$\text{原式} = -\int \frac{1}{(2+\cos x)(1-\cos^2 x)}\,\mathrm{d}\cos x \overset{t=\cos x}{=} \int \left(\frac{1/3}{t+2} - \frac{1/2}{t+1} + \frac{1/6}{t-1}\right)\mathrm{d}t$$
  $$= \frac{1}{3}\ln(2+\cos x) - \frac{1}{2}\ln(1+\cos x) + \frac{1}{6}\ln(1-\cos x) + C$$
- **方法二（巧拆法，P39）**：利用 $(2-\cos x)(2+\cos x)-\sin^2 x = 3$：
  $$\text{原式} = \frac{1}{3}\int \left(\frac{2-\cos x}{\sin x} - \frac{\sin x}{2+\cos x}\right)\mathrm{d}x = \frac{1}{3}\int \left(\frac{2}{\sin x} - \frac{\cos x}{\sin x} - \frac{\sin x}{2+\cos x}\right)\mathrm{d}x$$
  $$= \frac{2}{3}\ln|\csc x - \cot x| - \frac{1}{3}\ln|\sin x| + \frac{1}{3}\ln(2+\cos x) + C$$

### 7. $\displaystyle \int \frac{1}{1+\cos x+\sin x}\,\mathrm{d}x$（P40）

同乘共轭因式 $1-(\cos x+\sin x)$，分母化为单乘积 $-2\sin x\cos x$：

$$\text{原式} = \int \frac{1-\cos x-\sin x}{-2\sin x\cos x}\,\mathrm{d}x = \int \left(\frac{-1}{\sin 2x} + \frac{1}{2\sin x} + \frac{1}{2\cos x}\right)\mathrm{d}x$$

$$= -\frac{1}{2}\ln|\csc 2x - \cot 2x| + \frac{1}{2}\ln|\csc x - \cot x| + \frac{1}{2}\ln|\sec x + \tan x| + C$$

*(注：上式化简后即等价于万能代换所得的 $\ln\left|1+\tan\frac{x}{2}\right| + C$。)*

### 8. $\displaystyle \int \frac{1}{3\sin x + 4\cos x + 5}\,\mathrm{d}x$（P40）

“勾三股四弦五”提 $5$ 用辅助角公式（$\cos\varphi=\frac{3}{5},\ \sin\varphi=\frac{4}{5}$），回落到模块一题 2：

$$\text{原式} = \frac{1}{5}\int \frac{1}{1+\sin(x+\varphi)}\,\mathrm{d}(x+\varphi) = -\frac{1}{5}\cot\left(\frac{x+\varphi}{2}+\frac{\pi}{4}\right) + C$$

*(注：亦可用共轭法得 $\frac{1}{5}[\tan(x+\varphi)-\sec(x+\varphi)]+C$，或半角化简为 $-\frac{2}{\tan\frac{x}{2}+3}+C$。)*

### 9. $\displaystyle \int \frac{\sin x}{a\cos x + b\sin x}\,\mathrm{d}x\quad (a^2+b^2\neq 0)$（P44–P45，重要通式两解）

- **解法一（拼凑法：用“分母”和“分母导数”凑分子，P44）**：  
  利用恒等式 $b(a\cos x + b\sin x) - a(a\cos x + b\sin x)' = (a^2+b^2)\sin x$：
  $$\text{原式} = \frac{1}{a^2+b^2}\int \frac{b(a\cos x+b\sin x) - a(a\cos x+b\sin x)'}{a\cos x+b\sin x}\,\mathrm{d}x = \frac{bx}{a^2+b^2} - \frac{a}{a^2+b^2}\ln|a\cos x+b\sin x| + C$$
- **解法二（自然思路：辅助角化分母为单因式，分子配角展开，P45）**：  
  取 $\sin\varphi = \frac{a}{\sqrt{a^2+b^2}},\ \cos\varphi = \frac{b}{\sqrt{a^2+b^2}}$，则 $a\cos x+b\sin x = \sqrt{a^2+b^2}\sin(x+\varphi)$：
  $$\text{原式} = \frac{1}{\sqrt{a^2+b^2}}\int \frac{\sin[(x+\varphi)-\varphi]}{\sin(x+\varphi)}\,\mathrm{d}x = \frac{1}{\sqrt{a^2+b^2}}\int \left[\cos\varphi - \sin\varphi\frac{\cos(x+\varphi)}{\sin(x+\varphi)}\right]\mathrm{d}x$$
  $$= \frac{1}{\sqrt{a^2+b^2}}\left[x\cos\varphi - \sin\varphi\ln|\sin(x+\varphi)|\right] + C_1 = \frac{bx}{a^2+b^2} - \frac{a}{a^2+b^2}\ln|a\cos x+b\sin x| + C$$

---

## 六、无理函数的积分 & 课堂练习（`01:55:34`–`02:06:38`）

### 无理函数的积分（P47–P48）

**1.** $\displaystyle \int \frac{1}{\sqrt{2x+3}+\sqrt{2x-1}}\,\mathrm{d}x$（两根号内一次式不同 $\to$ **分母有理化**）

$$\text{原式} = \int \frac{\sqrt{2x+3}-\sqrt{2x-1}}{(2x+3)-(2x-1)}\,\mathrm{d}x = \frac{1}{4}\int \left(\sqrt{2x+3}-\sqrt{2x-1}\right)\mathrm{d}x = \frac{1}{12}\left[(2x+3)^{\frac{3}{2}} - (2x-1)^{\frac{3}{2}}\right] + C$$

**2.** $\displaystyle \int \frac{x+\sqrt[3]{x}+\sqrt[6]{x}}{x(1+\sqrt[3]{x})}\,\mathrm{d}x$（多根式内同为 $x$，$\operatorname{lcm}(3,6)=6 \implies$ 令 $x=t^6$）

$$\text{原式} = 6\int \frac{t^5+t+1}{1+t^2}\,\mathrm{d}t$$

在分子直接配分母做多项式除法：$t^5+t+1 = t^3(1+t^2)-t(1+t^2)+2t+1$：

$$= 6\int \left(t^3 - t + \frac{2t}{1+t^2} + \frac{1}{1+t^2}\right)\mathrm{d}t = \frac{3}{2}x^{\frac{2}{3}} - 3x^{\frac{1}{3}} + 6\ln\left(1+x^{\frac{1}{3}}\right) + 6\arctan x^{\frac{1}{6}} + C$$

**3.** $\displaystyle \int \frac{1}{x}\sqrt{\frac{1+x}{1-x}}\,\mathrm{d}x$（根号内为两一次式之商 $\to$ 令 $t = \sqrt{\frac{1+x}{1-x}}$）

则 $x = \frac{t^2-1}{t^2+1},\ \mathrm{d}x = \frac{4t}{(t^2+1)^2}\,\mathrm{d}t$：

$$\text{原式} = \int \frac{4t^2}{(t^2-1)(t^2+1)}\,\mathrm{d}t = 2\int \left(\frac{1}{t^2-1} + \frac{1}{t^2+1}\right)\mathrm{d}t = \ln\left|\frac{t-1}{t+1}\right| + 2\arctan t + C$$

$$= \ln\left|\frac{\sqrt{1+x}-\sqrt{1-x}}{\sqrt{1+x}+\sqrt{1-x}}\right| + 2\arctan\sqrt{\frac{1+x}{1-x}} + C$$

**4.** $\displaystyle \int \frac{1}{\sqrt{(x-a)(b-x)}}\,\mathrm{d}x\quad (a<x<b)$（一题四解、三种常见等价答案，P48）

- **解法 (1) 配方 + 三角代换**：$(x-a)(b-x) = \left(\frac{b-a}{2}\right)^2 - \left(x-\frac{a+b}{2}\right)^2 \implies \displaystyle \arcsin\frac{2x-a-b}{b-a} + C$
- **解法 (2) 令 $t = \sqrt{\frac{x-a}{b-x}}$**：化为 $2\int \frac{\mathrm{d}t}{1+t^2} \implies \displaystyle 2\arctan\sqrt{\frac{x-a}{b-x}} + C$
- **解法 (3) 令 $t = \sqrt{\frac{b-x}{x-a}}$**：同理得 $\displaystyle -2\arctan\sqrt{\frac{b-x}{x-a}} + C$
- **解法 (4) 令 $x-a = (b-a)\sin^2 t$**：化为 $\int 2\,\mathrm{d}t \implies \displaystyle 2\arcsin\sqrt{\frac{x-a}{b-a}} + C$

---

### 课堂练习 1–3（P49–P50）

**练习 1**：$\displaystyle \int \frac{\sin x - \cos x}{\sin x + \cos x}\,\mathrm{d}x$

$$\text{原式} = -\int \frac{1}{\sin x + \cos x}\,\mathrm{d}(\sin x + \cos x) = -\ln|\sin x + \cos x| + C$$

**练习 2**：$\displaystyle \int \frac{\sin x}{\sin x + \cos x}\,\mathrm{d}x$（拼凑法实操）

$$\text{原式} = \frac{1}{2}\int \frac{(\sin x+\cos x)+(\sin x-\cos x)}{\sin x+\cos x}\,\mathrm{d}x = \frac{1}{2}\int \left(1 + \frac{\sin x-\cos x}{\sin x+\cos x}\right)\mathrm{d}x = \frac{1}{2}\left(x - \ln|\sin x + \cos x|\right) + C$$

**练习 3**：$\displaystyle \int \frac{1}{\sin(x+a)\cos(x+b)}\,\mathrm{d}x\quad (\cos(a-b)\neq 0)$（P50，观察法克制万能代换失灵的典范！）

$$\text{原式} = \frac{1}{\cos(a-b)}\int \frac{\cos[(x+a)-(x+b)]}{\sin(x+a)\cos(x+b)}\,\mathrm{d}x = \frac{1}{\cos(a-b)}\int \frac{\cos(x+a)\cos(x+b)+\sin(x+a)\sin(x+b)}{\sin(x+a)\cos(x+b)}\,\mathrm{d}x$$

$$= \frac{1}{\cos(a-b)}\int \left[\frac{\cos(x+a)}{\sin(x+a)} + \frac{\sin(x+b)}{\cos(x+b)}\right]\mathrm{d}x = \frac{1}{\cos(a-b)}\ln\left|\frac{\sin(x+a)}{\cos(x+b)}\right| + C$$

---

## 七、定积分的应用：面积与平行截面体积（`02:06:42`–`02:23:09`）

### 例 3：求椭圆 $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1\ (a>0, b>0)$ 所围图形的面积（课件2 · P14）

- **解法一（直角坐标 + 几何意义，必背公式 $A = \pi ab$）**：  
  由对称性取第一象限乘 4：
  $$A = 4\int_0^a y\,\mathrm{d}x = \frac{4b}{a}\int_0^a \sqrt{a^2-x^2}\,\mathrm{d}x = \frac{4b}{a}\cdot\frac{1}{4}\pi a^2 = \pi ab$$
  *(老师提醒：实战中绝不要对 $\int_0^a\sqrt{a^2-x^2}\,\mathrm{d}x$ 再做三角换元，直接看作 $\frac{1}{4}$ 圆面积！)*
- **另解（参数方程求面积 — 重点掌握，适用于无法化直角方程的曲线）**：  
  参数方程 $\begin{cases}x = a\cos t,\\ y = b\sin t,\end{cases}\ 0\le t\le 2\pi$；第一象限 $x: 0\to a$ 对应 $t: \frac{\pi}{2}\to 0$：
  $$A = 4\int_0^a y\,\mathrm{d}x = 4\int_{\frac{\pi}{2}}^0 b\sin t \cdot a(-\sin t)\,\mathrm{d}t = 4ab\int_0^{\frac{\pi}{2}} \sin^2 t\,\mathrm{d}t \overset{\text{Wallis公式}}{=} 4ab\cdot\frac{1}{2}\cdot\frac{\pi}{2} = \pi ab$$

---

### 例*：求星形线（内摆线）$\begin{cases}x = a\cos^3 t,\\ y = a\sin^3 t\end{cases}\ (a>0)$ 围成的面积（课件2 · P15）

第一象限 $x: 0\to a$ 对应 $t: \frac{\pi}{2}\to 0$：

$$A = 4\int_0^a y\,\mathrm{d}x = 4\int_{\frac{\pi}{2}}^0 a\sin^3 t \cdot 3a\cos^2 t(-\sin t)\,\mathrm{d}t = 12a^2\int_0^{\frac{\pi}{2}} \sin^4 t\cos^2 t\,\mathrm{d}t$$

$$= 12a^2\int_0^{\frac{\pi}{2}} \sin^4 t(1-\sin^2 t)\,\mathrm{d}t = 12a^2\left(\frac{3}{4}\cdot\frac{1}{2}\cdot\frac{\pi}{2} - \frac{5}{6}\cdot\frac{3}{4}\cdot\frac{1}{2}\cdot\frac{\pi}{2}\right) = \frac{3}{8}\pi a^2$$

---

### §4.2 已知平行截面积求立体体积 & 例 4（课件2 · P17–P18）

- **必背公式**：设垂直于 $x$ 轴的截面面积为连续函数 $A(x)\ (a\le x\le b)$，体积微元 $\mathrm{d}V = A(x)\,\mathrm{d}x$（面包片叠加）：
  $$V = \int_a^b A(x)\,\mathrm{d}x$$
- **例 4**：底圆半径为 $a$ 的圆柱体，被一个与底面交成 $\alpha$ 角且过底圆直径 $AB$ 的平面所截，求截下楔形的体积。
  - **建系与切片**：底圆放 $xOy$ 面，直径 $AB$ 贴 $x$ 轴、圆心为原点，底圆方程 $x^2+y^2=a^2$（楔形在 $y\ge 0$ 半圆）。对任意 $x\in[-a, a]$，过 $x$ **垂直于直径 $AB$** 切一刀，截面为直角三角形 $PQR$（也可平行于 $AB$ 切得长方形）：
    $$PQ = \sqrt{a^2-x^2},\qquad QR = PQ\tan\alpha = \sqrt{a^2-x^2}\tan\alpha$$
    $$A(x) = \frac{1}{2}PQ\cdot QR = \frac{1}{2}(a^2-x^2)\tan\alpha$$
  - **积分**：
    $$V = \frac{1}{2}\int_{-a}^{a}(a^2-x^2)\tan\alpha\,\mathrm{d}x = \tan\alpha\int_0^a(a^2-x^2)\,\mathrm{d}x = \frac{2}{3}a^3\tan\alpha$$

---

## 附：童雯雯老师课堂高频解题心法与重要提醒

::: info 核心解题套路与期末提醒
1. **分母和差化乘积**：三角有理式尽量不用万能代换，优先半角升次、乘共轭因式、辅助角公式、分母有理化。
2. **先凑微再换元**：把高阶表达式（如 $e^x$、$x^4$）先凑成整体微分变量，再换元降维，比直接换元更利落。
3. **做题先化简**：求导或分部积分前先拆假分式（如 $\frac{x}{x+a}=1-\frac{a}{x+a}$、$\frac{xe^x}{(1+x)^2}$ 分子添 1 减 1），能大幅降低算错概率。
4. **换元换干净、求导静下心**：换元不忘换 $\mathrm{d}x$ 和定积分上下限；复合求导不忘链式法则内层导数。
5. **复习策略**：不要盲目刷生题，把**教材例题、课堂讲过的题、自己做过的作业题**盖住答案重复独立做一遍，做过的题才不白做。
6. **慕课期末提醒（`02:16:18`）**：中国大学 MOOC 还有一份**期末试题（仅 1 次作答机会！）**，务必留意截止日期，千万不要错过（老师无权限补开）。
:::
