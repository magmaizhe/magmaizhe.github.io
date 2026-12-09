---
title: 微积分常用公式速查
order: 10
---

# 微积分常用公式速查

本页既是常用高频公式速查表，也用来演示本站的 LaTeX 数学公式渲染效果。

## 1. 重要极限与等价无穷小（$x \to 0$）

$$\lim_{x \to 0} \frac{\sin x}{x} = 1, \qquad \lim_{x \to \infty} \left(1 + \frac{1}{x}\right)^x = e$$

常用等价无穷小替换（$x \to 0$）：

| 表达式 | 等价无穷小 | 常用场景 |
| --- | --- | --- |
| $\sin x, \tan x, \arcsin x, \arctan x$ | $\sim x$ | 乘除因子替换 |
| $1 - \cos x$ | $\sim \frac{1}{2}x^2$ | 分子分母化简 |
| $e^x - 1$ | $\sim x$ | 指数极限 |
| $\ln(1 + x)$ | $\sim x$ | 对数极限 |
| $(1 + x)^\alpha - 1$ | $\sim \alpha x$ | 幂指函数 |

## 2. 常见麦克劳林展开（泰勒公式）

$$
\begin{aligned}
e^x &= 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots + \frac{x^n}{n!} + o(x^n) \\
\sin x &= x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots + (-1)^n \frac{x^{2n+1}}{(2n+1)!} + o(x^{2n+1}) \\
\cos x &= 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \cdots + (-1)^n \frac{x^{2n}}{(2n)!} + o(x^{2n}) \\
\ln(1+x) &= x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots + (-1)^{n-1}\frac{x^n}{n} + o(x^n) \quad (-1 < x \le 1)
\end{aligned}
$$

## 3. 分部积分与微积分基本定理

$$\int u \, \mathrm{d}v = uv - \int v \, \mathrm{d}u$$

$$\int_a^b f(x)\,\mathrm{d}x = F(b) - F(a), \quad F'(x) = f(x)$$

::: tip 记忆口诀（反对幂指三）
选 $u$ 的优先级顺序：**反**三角函数 > **对**数函数 > **幂**函数 > **指**数函数 > **三**角函数（排在后面的更适合凑进 $\mathrm{d}v$）。
:::
