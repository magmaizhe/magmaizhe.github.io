---
title: 数学与理工概览
order: 1
---

# 📐 数学 / 理工科基础

本站已内置 **MathJax 数学公式引擎**，无论是行内公式（例如 $e^{i\pi} + 1 = 0$）还是多行推导，都可以像论文一样清晰渲染，并且完美适配浅色/深色模式。

## 子目录导航

<NavCards :items="[
  {
    title: '微积分 / 高等数学',
    badge: 'Calculus',
    desc: '极限、导数、泰勒展开、积分公式速查与典型例题。',
    link: '/math/calculus/formulas'
  },
  {
    title: '线性代数',
    badge: 'Linear Algebra',
    desc: '矩阵运算、秩、特征值分解、正交化与几何直观理解。',
    link: '/math/linear-algebra/matrix-basics'
  }
]" />

## 可扩展子目录

- `docs/math/calculus/` — 微积分 / 高等数学
- `docs/math/linear-algebra/` — 线性代数
- `docs/math/probability/` — 概率论与数理统计
- `docs/math/discrete/` — 离散数学
- `docs/math/physics/` — 大学物理 / 理工基础
