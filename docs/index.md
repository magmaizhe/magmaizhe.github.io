---
layout: home

hero:
  name: Study Hub
  text: 个人学习资料与知识库
  tagline: 系统沉淀计算机、数学理工、工程制图与英语学习笔记，支持公式渲染、代码高亮、全文检索与附件资料归档。
  image:
    src: /logo.svg
    alt: Study Hub Logo
  actions:
    - theme: brand
      text: 浏览计算机笔记
      link: /cs/
    - theme: alt
      text: 数学理工
      link: /math/
    - theme: alt
      text: 工程制图
      link: /drawing/
    - theme: alt
      text: 英语外语
      link: /english/
    - theme: alt
      text: 资料与部署指南
      link: /guide/how-to-organize

features:
  - icon: 💻
    title: 计算机 / 编程开发
    details: 涵盖算法与数据结构、编程语言、开发工具、计算机系统与项目复盘，自带语法高亮与行号。
    link: /cs/
    linkText: 进入计算机板块
  - icon: 📐
    title: 数学 / 理工科基础
    details: 涵盖微积分、线性代数、概率统计与理工基础，原生支持 LaTeX 数学公式与推导整理。
    link: /math/
    linkText: 进入数学板块
  - icon: 📏
    title: 工程制图 / 机械制图
    details: 涵盖螺纹与标准件、规定画法、标记规则、常用国标速查表、机件表达与习题精讲。
    link: /drawing/
    linkText: 进入工图板块
  - icon: 📖
    title: 英语 / 外语学习
    details: 词汇短语积累、外刊长难句拆解、写作模板与听力笔记，方便随时检索和复习巩固。
    link: /english/
    linkText: 进入英语板块
  - icon: 🗂️
    title: 附件资料与网站导航
    details: 集中存放 PDF 讲义、PPT 课件、图片资料与高频学习网站，支持在线预览与一键下载。
    link: /resources/
    linkText: 打开资料中心
---

## 近期重点复习

<NavCards :items="[
  {
    title: '第8章 & 作业9 在线实战刷题',
    badge: 'GCC 在线判题',
    desc: '41道判断/单选/填空在线核对 + 12道函数与编程大题支持网页写 C 代码一键提交 GCC 自动判对错！',
    link: '/cs/c-programming/ch08-practice'
  },
  {
    title: '第8章：指针详细复习笔记',
    badge: '本周小测重点',
    desc: '按何钦铭第4版 8.1~8.5 节完整展开，含 swap1/2/3、指针算术、字符串与动态内存模板。',
    link: '/cs/c-programming/ch08-pointers'
  },
  {
    title: '微积分第4章不定积分习题课与定积分应用',
    badge: '12-14 最新',
    desc: '童雯雯老师 2026-12-14 第3-5节完整习题整理：7大模块全解、一题多解对比、课后留白补全验算与P18笔误勘误。',
    link: '/math/calculus/ch04-exercises-2026-12-14'
  },
  {
    title: '工程图学第7章：标准件、常用件与零件图',
    badge: '第12次课更新',
    desc: '对齐谭建荣《图学基础教程》第3版与课堂回放：螺纹、紧固件、键销、齿轮、轴承、弹簧、零件图表达及 p.88~99 作业攻略。',
    link: '/drawing/ch07/'
  },
  {
    title: '工程图学第7章作业精讲（p.88~99）',
    badge: '作业查表',
    desc: '含 p.88 螺纹填表、p.89 改错、p.92 补全、p.93 螺柱8处改错、p.95 齿轮计算及 p.98~99 轴系装配图完整查表数据。',
    link: '/drawing/ch07/homework-and-checklist'
  },
  {
    title: 'C语言第5~8章详细复习笔记',
    badge: '何钦铭第4版',
    desc: '涵盖第5章函数、第6章数据类型和表达式、第7章数组与第8章指针，附代码模板与考前自测题。',
    link: '/cs/c-programming/'
  }
]" />

## 快速使用约定

<NavCards :items="[
  {
    title: '自动目录归档',
    badge: '零配置',
    desc: '在对应学科目录新增 Markdown 文件，侧边栏会自动读取标题并生成导航，无需手动改配置。',
    link: '/guide/how-to-organize'
  },
  {
    title: '全站本地检索',
    badge: 'Ctrl + K',
    desc: '按 Ctrl + K（或点击顶部搜索栏）即可快速检索全站所有学科的笔记内容、公式标题与词汇。',
    link: '/resources/bookmarks'
  },
  {
    title: '附件与 PDF 预览',
    badge: '多格式',
    desc: '支持将 PDF、PPT、Word、压缩包等存入资料库，在笔记中以卡片或内嵌阅读器展示。',
    link: '/resources/files'
  }
]" />
