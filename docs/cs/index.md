---
title: 计算机板块概览
order: 1
---

# 💻 计算机 / 编程开发

这里集中整理编程开发、算法与数据结构、计算机基础以及常用工具笔记。后续只要发来代码片段、题解、课程讲义或技术文档，都可以直接归档到对应子目录中。

## 子目录导航

<NavCards :items="[
  {
    title: 'C语言程序设计（何钦铭第4版）',
    badge: '第5~8章 + 刷题',
    desc: '函数、数据类型与表达式、数组与第8章指针完整知识点、代码模板及作业9在线互动刷题页。',
    link: '/cs/c-programming/'
  },
  {
    title: '算法与数据结构',
    badge: 'Algorithms',
    desc: '经典题型模板、复杂度分析、刷题复盘与代码实现。',
    link: '/cs/algorithms/template'
  },
  {
    title: '编程开发与工具',
    badge: 'Tools',
    desc: 'Git、Linux、Python/C++/TypeScript 等日常开发速查。',
    link: '/cs/programming/git-basics'
  }
]" />

## 推荐目录扩展方式

后续可以按学习进度自然增加以下子目录（侧边栏会自动识别中文分组名）：

| 目录路径 | 自动显示的分组名 | 适合存放的内容 |
| --- | --- | --- |
| `docs/cs/algorithms/` | 算法与数据结构 | LeetCode 题解、算法模板、图论/DP 总结 |
| `docs/cs/programming/` | 编程开发与工具 | 语言语法、框架笔记、Git/Docker/Shell 速查 |
| `docs/cs/systems/` | 计算机系统与网络 | 操作系统、计网、数据库、计算机组成原理 |
| `docs/cs/ai/` | 人工智能与机器学习 | 机器学习、深度学习、大模型论文与实验笔记 |
| `docs/cs/projects/` | 项目实践 | 课程设计、个人项目复盘、踩坑记录 |
