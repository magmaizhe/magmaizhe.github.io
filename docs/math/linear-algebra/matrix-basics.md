---
title: 线性代数核心概念梳理
order: 10
---

# 线性代数核心概念梳理

## 1. 矩阵乘法与线性变换

设矩阵 $A \in \mathbb{R}^{m \times n}$，向量 $\mathbf{x} \in \mathbb{R}^n$，则矩阵乘法 $A\mathbf{x}$ 可以从两个视角理解：

1. **列视角**：$A\mathbf{x}$ 是矩阵 $A$ 各列向量的线性组合，权重来自 $\mathbf{x}$ 的各个分量。
2. **变换视角**：$A$ 把 $n$ 维空间中的向量映射到 $m$ 维空间。

$$
A = \begin{bmatrix}
a_{11} & a_{12} \\
a_{21} & a_{22}
\end{bmatrix}, \qquad
\det(A) = a_{11}a_{22} - a_{12}a_{21}
$$

## 2. 特征值与特征向量

对于 $n$ 阶方阵 $A$，若存在标量 $\lambda$ 与非零向量 $\mathbf{v} \neq \mathbf{0}$ 满足：

$$A\mathbf{v} = \lambda \mathbf{v} \iff (A - \lambda I)\mathbf{v} = \mathbf{0}$$

则称 $\lambda$ 为 $A$ 的**特征值**，$\mathbf{v}$ 为对应的**特征向量**。特征方程为：

$$\det(A - \lambda I) = 0$$

### 两条高频性质

- **迹等于特征值之和**：$\operatorname{tr}(A) = \sum_{i=1}^n \lambda_i$
- **行列式等于特征值之积**：$\det(A) = \prod_{i=1}^n \lambda_i$

## 3. 可逆矩阵等价条件（方阵 $A_{n\times n}$）

::: info 重要等价链
以下命题互为充要条件：
- $A$ 可逆（非奇异）
- $\det(A) \neq 0$
- $\operatorname{rank}(A) = n$（满秩）
- 齐次线性方程组 $A\mathbf{x} = \mathbf{0}$ 只有零解
- $0$ 不是 $A$ 的特征值
:::
