<script setup lang="ts">
import { withBase, useRouter } from 'vitepress'
import { computed, onMounted, ref } from 'vue'
import { data as homeData, type SectionKey } from '../../data/home.data.mts'

const router = useRouter()
const isMac = ref(false)
const activeFilter = ref<'all' | 'cs' | 'math' | 'drawing'>('all')

onMounted(() => {
  if (typeof navigator !== 'undefined') {
    isMac.value = /Mac|iPod|iPhone|iPad/i.test(navigator.platform || navigator.userAgent)
  }
})

function openSearch() {
  if (typeof document === 'undefined') return
  const btn = document.querySelector<HTMLButtonElement>('.VPNavBarSearch button')
  if (btn) {
    btn.click()
    return
  }
  window.dispatchEvent(
    new KeyboardEvent('keydown', {
      key: 'k',
      ctrlKey: !isMac.value,
      metaKey: isMac.value,
      bubbles: true
    })
  )
}

function go(link: string) {
  router.go(withBase(link))
}

function scrollToSubjects() {
  if (typeof document === 'undefined') return
  document.getElementById('study-subjects')?.scrollIntoView({ behavior: 'smooth' })
}

function handleCardGlow(e: MouseEvent) {
  const el = e.currentTarget as HTMLElement | null
  if (!el) return
  const rect = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${e.clientX - rect.left}px`)
  el.style.setProperty('--my', `${e.clientY - rect.top}px`)
}

interface QuickTrack {
  title: string
  meta: string
  section: SectionKey
  link: string
}

const heroTracks: QuickTrack[] = [
  {
    title: 'C语言第8章指针 & 作业9 在线判题',
    meta: '41道客观测题 · 12道 GCC 自动判题',
    section: 'cs',
    link: '/cs/c-programming/ch08-practice'
  },
  {
    title: '微积分第4章 不定积分习题课与定积分应用',
    meta: '7大模块全解 · 一题多解 · 留白补全',
    section: 'math',
    link: '/math/calculus/ch04-exercises-2026-12-14'
  },
  {
    title: '工程图学第7章 标准件、零件图与极限配合',
    meta: '第12~13次课全解 · p.88~103 作业攻略',
    section: 'drawing',
    link: '/drawing/ch07/'
  }
]

interface FocusCard {
  title: string
  badge: string
  desc: string
  section: 'cs' | 'math' | 'drawing'
  sectionLabel: string
  link: string
}

const focusCards: FocusCard[] = [
  {
    title: '第8章 & 作业9 在线实战刷题',
    badge: 'GCC 在线判题',
    desc: '41道判断/单选/填空即时核对 + 12道函数与编程大题网页写 C 代码一键自动评测。',
    section: 'cs',
    sectionLabel: '计算机',
    link: '/cs/c-programming/ch08-practice'
  },
  {
    title: '第8章：指针详细复习笔记',
    badge: '核心专题',
    desc: '对齐何钦铭第4版 8.1~8.5 节：swap1/2/3、指针算术、字符串与动态内存分配模板。',
    section: 'cs',
    sectionLabel: '计算机',
    link: '/cs/c-programming/ch08-pointers'
  },
  {
    title: '微积分第4章不定积分习题课与定积分应用',
    badge: '12-14 习题课',
    desc: '童雯雯老师完整习题整理：7大模块全解、一题多解对比、课后留白验算与笔误勘误。',
    section: 'math',
    sectionLabel: '数学理工',
    link: '/math/calculus/ch04-exercises-2026-12-14'
  },
  {
    title: '工程图学 7.2.2：表面粗糙度与极限配合',
    badge: '12-17 第13次课',
    desc: 'Ra/Rz 符号旋转规则、公差带正查与 JS6 倒查、基孔/基轴制配合速判口诀，附 6 道在线互动自测。',
    section: 'drawing',
    sectionLabel: '工程制图',
    link: '/drawing/ch07/s7-2-roughness-and-tolerances'
  },
  {
    title: '工程图学第7章作业精讲（p.88~103）',
    badge: '国标查表',
    desc: '含 p.88 螺纹、p.89/93 改错、p.95 齿轮、p.96 平键、p.98~99 轴系装配图及 p.102 公差配合完整解答。',
    section: 'drawing',
    sectionLabel: '工程制图',
    link: '/drawing/ch07/homework-and-checklist'
  },
  {
    title: 'C语言第5~8章系统复习手册',
    badge: '何钦铭第4版',
    desc: '完整覆盖第5章函数、第6章数据类型和表达式、第7章数组与第8章指针，附考前自测。',
    section: 'cs',
    sectionLabel: '计算机',
    link: '/cs/c-programming/'
  }
]

const filteredFocusCards = computed(() => {
  if (activeFilter.value === 'all') return focusCards
  return focusCards.filter((c) => c.section === activeFilter.value)
})

const filterOptions: Array<{ key: 'all' | 'cs' | 'math' | 'drawing'; label: string }> = [
  { key: 'all', label: '全部重点' },
  { key: 'cs', label: '计算机' },
  { key: 'math', label: '数学理工' },
  { key: 'drawing', label: '工程制图' }
]
</script>

<template>
  <div class="hs-root">
    <!-- ==================== HERO SECTION ==================== -->
    <section class="hs-hero">
      <div class="hs-hero-bg" aria-hidden="true">
        <div class="hs-hero-grid" />
        <div class="hs-hero-orb hs-hero-orb-1" />
        <div class="hs-hero-orb hs-hero-orb-2" />
      </div>

      <div class="hs-container hs-hero-inner">
        <!-- Left Editorial Copy -->
        <div class="hs-hero-copy">
          <div class="hs-status-pill">
            <span class="hs-pulse-dot" aria-hidden="true" />
            <span>个人学术知识库</span>
            <span class="hs-pill-sep">·</span>
            <span>已沉淀 {{ homeData.totalNotes }} 篇资料</span>
            <span class="hs-pill-sep hs-hide-xs">·</span>
            <span class="hs-hide-xs">更新于 {{ homeData.latestDate }}</span>
          </div>

          <p class="hs-eyebrow">STUDY HUB / PERSONAL KNOWLEDGE BASE</p>

          <h1 class="hs-title">
            把每一门硬核课程，<br />
            <span class="hs-title-accent">沉淀为自己的知识体系</span>
          </h1>

          <p class="hs-lead">
            面向长期复盘与高效刷题的个人学习空间 —— 集成了 C 语言在线编译判题、LaTeX 数学公式推导、工程图学国标查表与英语精读笔记，支持双栏一键收起进入沉浸阅读。
          </p>

          <!-- Spotlight Search Trigger -->
          <button
            type="button"
            class="hs-spotlight-search"
            @click="openSearch"
            aria-label="打开全站快速搜索"
          >
            <svg
              class="hs-search-icon"
              xmlns="http://www.w3.org/2000/svg"
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <span class="hs-search-placeholder">搜索指针题、不定积分、螺纹标记、英语词汇...</span>
            <kbd class="hs-search-kbd">{{ isMac ? '⌘ K' : 'Ctrl K' }}</kbd>
          </button>

          <!-- Hero Actions -->
          <div class="hs-actions">
            <a class="hs-btn hs-btn-primary" :href="withBase('/cs/c-programming/ch08-practice')">
              <span>进入 C 语言在线判题</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
            <button type="button" class="hs-btn hs-btn-secondary" @click="scrollToSubjects">
              探索学科板块
            </button>
            <a class="hs-btn-link" :href="withBase('/guide/how-to-organize')">
              维护与归档规范 →
            </a>
          </div>
        </div>

        <!-- Right Interactive Workspace Console Card -->
        <div class="hs-console-wrap">
          <div class="hs-console">
            <div class="hs-console-bar">
              <div class="hs-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span class="hs-console-host">magmaizhe.github.io</span>
              <span class="hs-console-live">
                <span class="hs-live-dot" />
                LIVE
              </span>
            </div>

            <div class="hs-metrics-row">
              <div class="hs-metric">
                <span class="hs-metric-val">{{ homeData.totalNotes }}</span>
                <span class="hs-metric-label">篇沉淀文档</span>
              </div>
              <div class="hs-metric">
                <span class="hs-metric-val">{{ homeData.subjectCount }}</span>
                <span class="hs-metric-label">大核心学科</span>
              </div>
              <div class="hs-metric">
                <span class="hs-metric-val hs-metric-mono">GCC + TeX</span>
                <span class="hs-metric-label">交互与公式</span>
              </div>
            </div>

            <div class="hs-console-section-title">近期高频学习入口</div>
            <div class="hs-track-list">
              <a
                v-for="track in heroTracks"
                :key="track.link"
                class="hs-track-item"
                :href="withBase(track.link)"
              >
                <span class="hs-track-dot" :class="`dot-${track.section}`" aria-hidden="true" />
                <div class="hs-track-body">
                  <div class="hs-track-title">{{ track.title }}</div>
                  <div class="hs-track-meta">{{ track.meta }}</div>
                </div>
                <span class="hs-track-arrow" aria-hidden="true">→</span>
              </a>
            </div>

            <div class="hs-console-foot">
              <span>左侧目录 &amp; 顶部栏均支持一键收起</span>
              <a :href="withBase('/resources/')">资料中心 →</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== SUBJECTS BENTO GRID ==================== -->
    <section id="study-subjects" class="hs-section">
      <div class="hs-container">
        <div class="hs-sec-head">
          <div>
            <p class="hs-sec-eyebrow">DISCIPLINES</p>
            <h2 class="hs-sec-title">学科知识星图</h2>
          </div>
          <p class="hs-sec-sub">按课程体系结构化归档，新增笔记自动同步侧边栏与全站索引</p>
        </div>

        <div class="hs-bento">
          <!-- Row 1: CS (6 cols) -->
          <div
            class="hs-bento-card hs-bento-wide accent-cs"
            @mousemove="handleCardGlow"
            @click="go('/cs/')"
          >
            <div class="hs-bento-top">
              <div class="hs-icon-box icon-cs" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
              </div>
              <span class="hs-count-pill">{{ homeData.counts.cs }} 篇笔记</span>
            </div>

            <div class="hs-bento-body">
              <h3 class="hs-bento-title">
                <a :href="withBase('/cs/')" @click.stop>计算机与编程开发</a>
              </h3>
              <p class="hs-bento-desc">
                系统梳理何钦铭《C语言程序设计》第5~8章核心知识，配套网页 GCC 在线编译自动判题、算法数据结构模板与 Git 开发速查。
              </p>
            </div>

            <div class="hs-chip-row" @click.stop>
              <a class="hs-chip" :href="withBase('/cs/c-programming/ch08-practice')">作业9 在线判题</a>
              <a class="hs-chip" :href="withBase('/cs/c-programming/ch08-pointers')">第8章 指针</a>
              <a class="hs-chip" :href="withBase('/cs/c-programming/')">C语言总览</a>
              <a class="hs-chip" :href="withBase('/cs/algorithms/template')">算法模板</a>
            </div>

            <div class="hs-bento-foot">
              <span>进入计算机板块</span>
              <span class="hs-arrow">→</span>
            </div>
          </div>

          <!-- Row 1: Math (6 cols) -->
          <div
            class="hs-bento-card hs-bento-wide accent-math"
            @mousemove="handleCardGlow"
            @click="go('/math/')"
          >
            <div class="hs-bento-top">
              <div class="hs-icon-box icon-math" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M4 20h16" />
                  <path d="M4 20V4" />
                  <path d="M7 16c2.5-7 5.5-9 8-4s4.5 2 5-3" />
                </svg>
              </div>
              <span class="hs-count-pill">{{ homeData.counts.math }} 篇笔记</span>
            </div>

            <div class="hs-bento-body">
              <h3 class="hs-bento-title">
                <a :href="withBase('/math/')" @click.stop>数学与理工基础</a>
              </h3>
              <p class="hs-bento-desc">
                微积分（甲）Ⅰ 习题课逐题推导、高频极限与泰勒公式速查、线性代数矩阵与特征值总结，原生支持 MathJax 高清矢量公式。
              </p>
            </div>

            <div class="hs-chip-row" @click.stop>
              <a class="hs-chip" :href="withBase('/math/calculus/ch04-exercises-2026-12-14')">第4章不定积分习题课</a>
              <a class="hs-chip" :href="withBase('/math/calculus/formulas')">微积分公式速查</a>
              <a class="hs-chip" :href="withBase('/math/linear-algebra/matrix-basics')">线性代数核心</a>
            </div>

            <div class="hs-bento-foot">
              <span>进入数学理工板块</span>
              <span class="hs-arrow">→</span>
            </div>
          </div>

          <!-- Row 2: Drawing (4 cols) -->
          <div
            class="hs-bento-card hs-bento-third accent-drawing"
            @mousemove="handleCardGlow"
            @click="go('/drawing/')"
          >
            <div class="hs-bento-top">
              <div class="hs-icon-box icon-drawing" aria-hidden="true">
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                  <path d="m12 19 7-7 3 3-7 7-3-3Z" />
                  <path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5Z" />
                  <path d="m2 2 7.586 7.586" />
                  <circle cx="11" cy="11" r="2" />
                </svg>
              </div>
              <span class="hs-count-pill">{{ homeData.counts.drawing }} 篇笔记</span>
            </div>

            <div class="hs-bento-body">
              <h3 class="hs-bento-title">
                <a :href="withBase('/drawing/')" @click.stop>工程制图 / 机械制图</a>
              </h3>
              <p class="hs-bento-desc">
                螺纹标准件、齿轮轴承、零件工艺结构、表面粗糙度、极限与配合及 p.88~103 作业完整国标查表。
              </p>
            </div>

            <div class="hs-chip-row" @click.stop>
              <a class="hs-chip" :href="withBase('/drawing/ch07/')">第7章总览</a>
              <a class="hs-chip" :href="withBase('/drawing/ch07/s7-2-roughness-and-tolerances')">粗糙度与公差</a>
              <a class="hs-chip" :href="withBase('/drawing/ch07/homework-and-checklist')">作业精讲</a>
            </div>

            <div class="hs-bento-foot">
              <span>进入工图板块</span>
              <span class="hs-arrow">→</span>
            </div>
          </div>

          <!-- Row 2: English (4 cols) -->
          <div
            class="hs-bento-card hs-bento-third accent-english"
            @mousemove="handleCardGlow"
            @click="go('/english/')"
          >
            <div class="hs-bento-top">
              <div class="hs-icon-box icon-english" aria-hidden="true">
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                </svg>
              </div>
              <span class="hs-count-pill">{{ homeData.counts.english }} 篇笔记</span>
            </div>

            <div class="hs-bento-body">
              <h3 class="hs-bento-title">
                <a :href="withBase('/english/')" @click.stop>英语与外语学习</a>
              </h3>
              <p class="hs-bento-desc">
                高频学术与技术词汇整理、易混词辨析、外刊与论文长难句主干拆解及意译训练。
              </p>
            </div>

            <div class="hs-chip-row" @click.stop>
              <a class="hs-chip" :href="withBase('/english/vocabulary/word-notebook')">词汇积累本</a>
              <a class="hs-chip" :href="withBase('/english/reading/reading-notes')">长难句精读</a>
            </div>

            <div class="hs-bento-foot">
              <span>进入英语板块</span>
              <span class="hs-arrow">→</span>
            </div>
          </div>

          <!-- Row 2: Resources (4 cols) -->
          <div
            class="hs-bento-card hs-bento-third accent-resources"
            @mousemove="handleCardGlow"
            @click="go('/resources/')"
          >
            <div class="hs-bento-top">
              <div class="hs-icon-box icon-resources" aria-hidden="true">
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
                </svg>
              </div>
              <span class="hs-count-pill">PDF · 书签</span>
            </div>

            <div class="hs-bento-body">
              <h3 class="hs-bento-title">
                <a :href="withBase('/resources/')" @click.stop>资料附件与导航</a>
              </h3>
              <p class="hs-bento-desc">
                集中收纳 PDF 讲义、PPT 课件与高频学习网站，内置卡片下载与页内 PDF 阅读器。
              </p>
            </div>

            <div class="hs-chip-row" @click.stop>
              <a class="hs-chip" :href="withBase('/resources/files')">附件资料库</a>
              <a class="hs-chip" :href="withBase('/resources/bookmarks')">网站导航</a>
            </div>

            <div class="hs-bento-foot">
              <span>打开资料中心</span>
              <span class="hs-arrow">→</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== FOCUS + RECENT UPDATES SPLIT ==================== -->
    <section class="hs-section">
      <div class="hs-container hs-split-grid">
        <!-- Left: Filterable Curated Study Focus -->
        <div class="hs-focus-col">
          <div class="hs-col-header">
            <div>
              <p class="hs-sec-eyebrow">CURATED FOCUS</p>
              <h2 class="hs-sec-title">近期重点复习</h2>
            </div>

            <div class="hs-filter-bar" role="tablist" aria-label="按学科筛选重点复习">
              <button
                v-for="opt in filterOptions"
                :key="opt.key"
                type="button"
                role="tab"
                class="hs-filter-btn"
                :class="{ active: activeFilter === opt.key }"
                :aria-selected="activeFilter === opt.key"
                @click="activeFilter = opt.key"
              >
                {{ opt.label }}
              </button>
            </div>
          </div>

          <div class="hs-focus-cards">
            <a
              v-for="item in filteredFocusCards"
              :key="item.link"
              class="hs-focus-card"
              :href="withBase(item.link)"
              @mousemove="handleCardGlow"
            >
              <div class="hs-focus-meta">
                <span class="hs-focus-sec">
                  <span class="hs-track-dot" :class="`dot-${item.section}`" />
                  {{ item.sectionLabel }}
                </span>
                <span class="hs-focus-badge">{{ item.badge }}</span>
              </div>
              <h3 class="hs-focus-title">{{ item.title }}</h3>
              <p class="hs-focus-desc">{{ item.desc }}</p>
              <div class="hs-focus-foot">
                <span>立即复习</span>
                <span class="hs-arrow">→</span>
              </div>
            </a>
          </div>
        </div>

        <!-- Right: Dynamic Build-Time Recent Updates -->
        <div class="hs-recent-col">
          <div class="hs-col-header">
            <div>
              <p class="hs-sec-eyebrow">ACTIVITY LOG</p>
              <h2 class="hs-sec-title">最近更新动态</h2>
            </div>
          </div>

          <div class="hs-recent-panel">
            <ul class="hs-recent-list">
              <li v-for="doc in homeData.recentUpdates" :key="doc.link" class="hs-recent-item">
                <a class="hs-recent-link" :href="withBase(doc.link)">
                  <div class="hs-recent-top">
                    <span class="hs-recent-tag" :class="`tag-${doc.section}`">
                      {{ doc.sectionLabel }}
                    </span>
                    <time class="hs-recent-date">{{ doc.updatedDate }}</time>
                  </div>
                  <div class="hs-recent-title">{{ doc.title }}</div>
                </a>
              </li>
            </ul>

            <div class="hs-recent-footer">
              <span>由构建脚本自动追踪最新提交</span>
              <a :href="withBase('/guide/how-to-organize')">整理规范 →</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== CAPABILITY STRIP ==================== -->
    <section class="hs-section hs-section-last">
      <div class="hs-container">
        <div class="hs-cap-strip">
          <div class="hs-cap-item">
            <div class="hs-cap-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="6 3 20 12 6 21 6 3" />
              </svg>
            </div>
            <div>
              <div class="hs-cap-title">GCC 在线判题</div>
              <div class="hs-cap-desc">网页写 C 代码一键编译多测试点评测</div>
            </div>
          </div>

          <div class="hs-cap-item">
            <div class="hs-cap-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M18 4H6l6 8-6 8h12" />
              </svg>
            </div>
            <div>
              <div class="hs-cap-title">MathJax 矢量公式</div>
              <div class="hs-cap-desc">高清 LaTeX 数学推导自动适配深浅主题</div>
            </div>
          </div>

          <div class="hs-cap-item">
            <div class="hs-cap-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect width="18" height="18" x="3" y="3" rx="2" />
                <path d="M9 3v18" />
                <path d="M3 9h18" />
              </svg>
            </div>
            <div>
              <div class="hs-cap-title">双栏沉浸阅读</div>
              <div class="hs-cap-desc">左侧目录与顶部栏均可一键收起并记忆</div>
            </div>
          </div>

          <div class="hs-cap-item">
            <div class="hs-cap-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </div>
            <div>
              <div class="hs-cap-title">全站秒级检索</div>
              <div class="hs-cap-desc">Ctrl + K 本地全文搜索零延迟定位知识点</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* ==========================================================================
   Study Hub Editorial Home Studio
   ========================================================================== */
.hs-root {
  --hs-surface: #ffffff;
  --hs-surface-elev: rgba(255, 255, 255, 0.86);
  --hs-surface-soft: #f6f8fc;
  --hs-border: rgba(15, 23, 42, 0.085);
  --hs-border-strong: rgba(15, 23, 42, 0.14);
  --hs-shadow-sm: 0 1px 2px rgba(15, 23, 42, 0.04), 0 4px 16px rgba(15, 23, 42, 0.04);
  --hs-shadow-lg: 0 14px 40px -12px rgba(15, 23, 42, 0.12), 0 2px 6px rgba(15, 23, 42, 0.04);
  --hs-grid-dot: rgba(59, 91, 219, 0.16);
  --hs-card-glow: rgba(59, 91, 219, 0.08);
  position: relative;
  overflow-x: clip;
}

:global(.dark) .hs-root {
  --hs-surface: rgba(20, 25, 38, 0.82);
  --hs-surface-elev: rgba(23, 29, 44, 0.82);
  --hs-surface-soft: rgba(28, 35, 53, 0.65);
  --hs-border: rgba(148, 163, 184, 0.14);
  --hs-border-strong: rgba(148, 163, 184, 0.24);
  --hs-shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.25), 0 8px 24px rgba(0, 0, 0, 0.22);
  --hs-shadow-lg: 0 22px 54px -14px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.06);
  --hs-grid-dot: rgba(116, 143, 252, 0.18);
  --hs-card-glow: rgba(116, 143, 252, 0.13);
}

.hs-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
}

@media (min-width: 768px) {
  .hs-container {
    padding: 0 36px;
  }
}

/* ==================== HERO ==================== */
.hs-hero {
  position: relative;
  padding: 56px 0 64px;
}

@media (min-width: 960px) {
  .hs-hero {
    padding: 76px 0 84px;
  }
}

.hs-hero-bg {
  position: absolute;
  inset: -64px 0 0 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 0;
}

.hs-hero-grid {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(var(--hs-grid-dot) 1px, transparent 1px);
  background-size: 26px 26px;
  -webkit-mask-image: radial-gradient(ellipse 75% 70% at 50% 35%, #000 30%, transparent 100%);
  mask-image: radial-gradient(ellipse 75% 70% at 50% 35%, #000 30%, transparent 100%);
}

.hs-hero-orb {
  position: absolute;
  border-radius: 999px;
  filter: blur(80px);
  opacity: 0.5;
}

.hs-hero-orb-1 {
  width: 520px;
  height: 360px;
  top: -80px;
  left: 4%;
  background: radial-gradient(circle, rgba(59, 91, 219, 0.2), transparent 70%);
}

.hs-hero-orb-2 {
  width: 460px;
  height: 340px;
  top: 20px;
  right: 4%;
  background: radial-gradient(circle, rgba(12, 166, 120, 0.16), transparent 70%);
}

:global(.dark) .hs-hero-orb-1 {
  background: radial-gradient(circle, rgba(92, 124, 250, 0.24), transparent 70%);
}

:global(.dark) .hs-hero-orb-2 {
  background: radial-gradient(circle, rgba(32, 201, 151, 0.16), transparent 70%);
}

.hs-hero-inner {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr;
  gap: 40px;
  align-items: center;
}

@media (min-width: 1024px) {
  .hs-hero-inner {
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
    gap: 48px;
  }
}

.hs-status-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 13px;
  border-radius: 999px;
  border: 1px solid var(--hs-border-strong);
  background: var(--hs-surface-elev);
  backdrop-filter: blur(10px);
  font-size: 12.5px;
  font-weight: 500;
  color: var(--vp-c-text-2);
  margin-bottom: 20px;
}

.hs-pulse-dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: #12b886;
  box-shadow: 0 0 0 3px rgba(18, 184, 134, 0.2);
}

.hs-pill-sep {
  opacity: 0.45;
}

@media (max-width: 480px) {
  .hs-hide-xs {
    display: none;
  }
}

.hs-eyebrow {
  margin: 0 0 10px;
  font-family: var(--vp-font-family-mono);
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.14em;
  color: var(--vp-c-brand-1);
}

.hs-title {
  margin: 0 0 18px;
  font-size: clamp(2.15rem, 4.4vw, 3.35rem);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.03em;
  color: var(--vp-c-text-1);
}

.hs-title-accent {
  background: linear-gradient(125deg, #3b5bdb 0%, #0b7285 52%, #0ca678 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

:global(.dark) .hs-title-accent {
  background: linear-gradient(125deg, #91a7ff 0%, #3bc9db 55%, #38d9a9 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hs-lead {
  margin: 0 0 26px;
  max-width: 560px;
  font-size: 15.5px;
  line-height: 1.75;
  color: var(--vp-c-text-2);
}

/* Spotlight Search Bar */
.hs-spotlight-search {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  max-width: 500px;
  padding: 11px 14px 11px 16px;
  margin-bottom: 22px;
  border-radius: 14px;
  border: 1px solid var(--hs-border-strong);
  background: var(--hs-surface-elev);
  backdrop-filter: blur(12px);
  box-shadow: var(--hs-shadow-sm);
  color: var(--vp-c-text-2);
  cursor: pointer;
  text-align: left;
  transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
}

.hs-spotlight-search:hover {
  border-color: var(--vp-c-brand-1);
  box-shadow: 0 0 0 3px var(--vp-c-brand-soft), var(--hs-shadow-sm);
  transform: translateY(-1px);
}

.hs-search-icon {
  flex-shrink: 0;
  color: var(--vp-c-brand-1);
}

.hs-search-placeholder {
  flex: 1;
  min-width: 0;
  font-size: 14px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.hs-search-kbd {
  flex-shrink: 0;
  padding: 3px 8px;
  border-radius: 7px;
  border: 1px solid var(--hs-border-strong);
  background: var(--hs-surface-soft);
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

/* Hero Action Buttons */
.hs-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

.hs-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 20px;
  border-radius: 11px;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none !important;
  cursor: pointer;
  transition: all 0.2s ease;
}

.hs-btn-primary {
  background: linear-gradient(135deg, #3b5bdb 0%, #364fc7 100%);
  color: #ffffff !important;
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: 0 8px 20px -6px rgba(59, 91, 219, 0.5);
}

.hs-btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 12px 24px -6px rgba(59, 91, 219, 0.62);
}

:global(.dark) .hs-btn-primary {
  background: linear-gradient(135deg, #5c7cfa 0%, #3b5bdb 100%);
  box-shadow: 0 8px 22px -6px rgba(92, 124, 250, 0.45);
}

.hs-btn-secondary {
  background: var(--hs-surface-elev);
  color: var(--vp-c-text-1);
  border: 1px solid var(--hs-border-strong);
}

.hs-btn-secondary:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.hs-btn-link {
  margin-left: 4px;
  font-size: 13.5px;
  font-weight: 500;
  color: var(--vp-c-text-2);
  text-decoration: none;
  transition: color 0.2s ease;
}

.hs-btn-link:hover {
  color: var(--vp-c-brand-1);
}

/* ==================== RIGHT CONSOLE CARD ==================== */
.hs-console {
  border-radius: 20px;
  border: 1px solid var(--hs-border-strong);
  background: var(--hs-surface-elev);
  backdrop-filter: blur(16px);
  box-shadow: var(--hs-shadow-lg);
  overflow: hidden;
}

.hs-console-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 13px 18px;
  border-bottom: 1px solid var(--hs-border);
  background: var(--hs-surface-soft);
}

.hs-dots {
  display: flex;
  gap: 6px;
}

.hs-dots span {
  width: 9px;
  height: 9px;
  border-radius: 999px;
  background: var(--hs-border-strong);
}

.hs-console-host {
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  color: var(--vp-c-text-2);
}

.hs-console-live {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(18, 184, 134, 0.12);
  color: #0ca678;
  font-family: var(--vp-font-family-mono);
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.06em;
}

:global(.dark) .hs-console-live {
  color: #38d9a9;
}

.hs-live-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: currentColor;
}

.hs-metrics-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border-bottom: 1px solid var(--hs-border);
}

.hs-metric {
  padding: 16px 14px;
  text-align: center;
}

.hs-metric + .hs-metric {
  border-left: 1px solid var(--hs-border);
}

.hs-metric-val {
  display: block;
  font-size: 20px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--vp-c-text-1);
  line-height: 1.2;
}

.hs-metric-mono {
  font-family: var(--vp-font-family-mono);
  font-size: 15px;
  padding-top: 3px;
}

.hs-metric-label {
  display: block;
  margin-top: 4px;
  font-size: 11.5px;
  color: var(--vp-c-text-3);
}

.hs-console-section-title {
  padding: 14px 18px 8px;
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--vp-c-text-3);
}

.hs-track-list {
  padding: 0 10px 10px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.hs-track-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 10px;
  border-radius: 12px;
  text-decoration: none !important;
  transition: background-color 0.18s ease, transform 0.18s ease;
}

.hs-track-item:hover {
  background: var(--hs-surface-soft);
  transform: translateX(2px);
}

.hs-track-dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  flex-shrink: 0;
}

.dot-cs { background: #4c6ef5; }
.dot-math { background: #0ca678; }
.dot-drawing { background: #f08c00; }
.dot-english { background: #7950f2; }
.dot-resources { background: #0b7285; }

.hs-track-body {
  flex: 1;
  min-width: 0;
}

.hs-track-title {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--vp-c-text-1);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.hs-track-meta {
  margin-top: 2px;
  font-size: 12px;
  color: var(--vp-c-text-3);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.hs-track-arrow {
  font-size: 14px;
  color: var(--vp-c-text-3);
  transition: transform 0.18s ease, color 0.18s ease;
}

.hs-track-item:hover .hs-track-arrow {
  transform: translateX(3px);
  color: var(--vp-c-brand-1);
}

.hs-console-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 11px 18px;
  border-top: 1px solid var(--hs-border);
  background: var(--hs-surface-soft);
  font-size: 12px;
  color: var(--vp-c-text-3);
}

.hs-console-foot a {
  color: var(--vp-c-brand-1);
  font-weight: 600;
  text-decoration: none;
}

/* ==================== SHARED SECTION HEADERS ==================== */
.hs-section {
  padding: 28px 0 36px;
}

.hs-section-last {
  padding-bottom: 16px;
}

.hs-sec-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px 24px;
  margin-bottom: 24px;
}

.hs-sec-eyebrow {
  margin: 0 0 4px;
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.14em;
  color: var(--vp-c-brand-1);
}

.hs-sec-title {
  margin: 0;
  font-size: 24px;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: var(--vp-c-text-1);
}

.hs-sec-sub {
  margin: 0;
  font-size: 13.5px;
  color: var(--vp-c-text-2);
}

/* ==================== BENTO GRID ==================== */
.hs-bento {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 16px;
}

.hs-bento-wide {
  grid-column: span 12;
}

.hs-bento-third {
  grid-column: span 12;
}

@media (min-width: 768px) {
  .hs-bento-wide {
    grid-column: span 6;
  }

  .hs-bento-third {
    grid-column: span 6;
  }
}

@media (min-width: 1024px) {
  .hs-bento-third {
    grid-column: span 4;
  }
}

.hs-bento-card {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 22px 22px 18px;
  border-radius: 18px;
  border: 1px solid var(--hs-border);
  background: var(--hs-surface);
  box-shadow: var(--hs-shadow-sm);
  cursor: pointer;
  overflow: hidden;
  transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
}

.hs-bento-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(
    360px circle at var(--mx, 50%) var(--my, 0%),
    var(--card-glow, var(--hs-card-glow)),
    transparent 70%
  );
  opacity: 0;
  transition: opacity 0.28s ease;
  pointer-events: none;
}

.hs-bento-card:hover {
  transform: translateY(-3px);
  border-color: var(--card-accent, var(--vp-c-brand-1));
  box-shadow: var(--hs-shadow-lg);
}

.hs-bento-card:hover::before {
  opacity: 1;
}

.accent-cs { --card-accent: rgba(76, 110, 245, 0.55); --card-glow: rgba(76, 110, 245, 0.12); }
.accent-math { --card-accent: rgba(12, 166, 120, 0.55); --card-glow: rgba(12, 166, 120, 0.12); }
.accent-drawing { --card-accent: rgba(240, 140, 0, 0.55); --card-glow: rgba(240, 140, 0, 0.11); }
.accent-english { --card-accent: rgba(121, 80, 242, 0.55); --card-glow: rgba(121, 80, 242, 0.12); }
.accent-resources { --card-accent: rgba(11, 114, 133, 0.55); --card-glow: rgba(11, 114, 133, 0.12); }

.hs-bento-top {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.hs-icon-box {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.icon-cs { background: rgba(76, 110, 245, 0.12); color: #3b5bdb; }
.icon-math { background: rgba(12, 166, 120, 0.12); color: #099268; }
.icon-drawing { background: rgba(240, 140, 0, 0.12); color: #d97706; }
.icon-english { background: rgba(121, 80, 242, 0.12); color: #6741d9; }
.icon-resources { background: rgba(11, 114, 133, 0.12); color: #0b7285; }

:global(.dark) .icon-cs { background: rgba(116, 143, 252, 0.16); color: #91a7ff; }
:global(.dark) .icon-math { background: rgba(56, 217, 169, 0.14); color: #38d9a9; }
:global(.dark) .icon-drawing { background: rgba(252, 196, 25, 0.14); color: #ffd43b; }
:global(.dark) .icon-english { background: rgba(177, 151, 252, 0.16); color: #b197fc; }
:global(.dark) .icon-resources { background: rgba(59, 201, 219, 0.14); color: #3bc9db; }

.hs-count-pill {
  padding: 3px 10px;
  border-radius: 999px;
  border: 1px solid var(--hs-border);
  background: var(--hs-surface-soft);
  font-size: 11.5px;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.hs-bento-body {
  position: relative;
  z-index: 1;
  flex: 1;
}

.hs-bento-title {
  margin: 0 0 8px;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.015em;
}

.hs-bento-title a {
  color: var(--vp-c-text-1);
  text-decoration: none;
}

.hs-bento-desc {
  margin: 0 0 16px;
  font-size: 13.5px;
  line-height: 1.65;
  color: var(--vp-c-text-2);
}

.hs-chip-row {
  position: relative;
  z-index: 2;
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-bottom: 16px;
}

.hs-chip {
  padding: 4px 10px;
  border-radius: 8px;
  border: 1px solid var(--hs-border);
  background: var(--hs-surface-soft);
  font-size: 12px;
  font-weight: 500;
  color: var(--vp-c-text-2);
  text-decoration: none !important;
  transition: border-color 0.15s ease, color 0.15s ease, background-color 0.15s ease;
}

.hs-chip:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.hs-bento-foot {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 12px;
  border-top: 1px solid var(--hs-border);
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-text-2);
  transition: color 0.18s ease;
}

.hs-bento-card:hover .hs-bento-foot {
  color: var(--vp-c-brand-1);
}

.hs-arrow {
  display: inline-block;
  transition: transform 0.2s ease;
}

.hs-bento-card:hover .hs-arrow,
.hs-focus-card:hover .hs-arrow {
  transform: translateX(4px);
}

/* ==================== SPLIT SECTION: FOCUS + RECENT ==================== */
.hs-split-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 28px;
  align-items: start;
}

@media (min-width: 1024px) {
  .hs-split-grid {
    grid-template-columns: minmax(0, 1.45fr) minmax(0, 0.85fr);
    gap: 28px;
  }
}

.hs-col-header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 14px;
  margin-bottom: 18px;
}

.hs-filter-bar {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 4px;
  border-radius: 11px;
  border: 1px solid var(--hs-border);
  background: var(--hs-surface-soft);
}

.hs-filter-btn {
  padding: 5px 12px;
  border-radius: 8px;
  border: 0;
  background: transparent;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--vp-c-text-2);
  cursor: pointer;
  transition: all 0.16s ease;
}

.hs-filter-btn:hover {
  color: var(--vp-c-text-1);
}

.hs-filter-btn.active {
  background: var(--hs-surface);
  color: var(--vp-c-brand-1);
  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.1);
}

.hs-focus-cards {
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;
}

@media (min-width: 640px) {
  .hs-focus-cards {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.hs-focus-card {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 18px 18px 15px;
  border-radius: 16px;
  border: 1px solid var(--hs-border);
  background: var(--hs-surface);
  box-shadow: var(--hs-shadow-sm);
  text-decoration: none !important;
  overflow: hidden;
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.hs-focus-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(
    280px circle at var(--mx, 50%) var(--my, 0%),
    var(--hs-card-glow),
    transparent 70%
  );
  opacity: 0;
  transition: opacity 0.25s ease;
  pointer-events: none;
}

.hs-focus-card:hover {
  transform: translateY(-2px);
  border-color: var(--vp-c-brand-1);
  box-shadow: var(--hs-shadow-lg);
}

.hs-focus-card:hover::before {
  opacity: 1;
}

.hs-focus-meta {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 10px;
}

.hs-focus-sec {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 500;
  color: var(--vp-c-text-3);
}

.hs-focus-badge {
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-size: 11px;
  font-weight: 600;
}

.hs-focus-title {
  position: relative;
  z-index: 1;
  margin: 0 0 6px;
  font-size: 15.5px;
  font-weight: 700;
  line-height: 1.4;
  color: var(--vp-c-text-1);
}

.hs-focus-desc {
  position: relative;
  z-index: 1;
  flex: 1;
  margin: 0 0 12px;
  font-size: 13px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.hs-focus-foot {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
}

/* Recent Updates Timeline Panel */
.hs-recent-panel {
  border-radius: 18px;
  border: 1px solid var(--hs-border);
  background: var(--hs-surface);
  box-shadow: var(--hs-shadow-sm);
  overflow: hidden;
}

.hs-recent-list {
  list-style: none;
  margin: 0;
  padding: 8px;
}

.hs-recent-item + .hs-recent-item {
  border-top: 1px solid var(--hs-border);
}

.hs-recent-link {
  display: block;
  padding: 12px 12px;
  border-radius: 10px;
  text-decoration: none !important;
  transition: background-color 0.16s ease;
}

.hs-recent-link:hover {
  background: var(--hs-surface-soft);
}

.hs-recent-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 5px;
}

.hs-recent-tag {
  font-size: 11px;
  font-weight: 600;
  padding: 1px 8px;
  border-radius: 999px;
}

.tag-cs { background: rgba(76, 110, 245, 0.12); color: #3b5bdb; }
.tag-math { background: rgba(12, 166, 120, 0.12); color: #099268; }
.tag-drawing { background: rgba(240, 140, 0, 0.12); color: #d97706; }
.tag-english { background: rgba(121, 80, 242, 0.12); color: #6741d9; }
.tag-resources { background: rgba(11, 114, 133, 0.12); color: #0b7285; }

:global(.dark) .tag-cs { background: rgba(116, 143, 252, 0.18); color: #91a7ff; }
:global(.dark) .tag-math { background: rgba(56, 217, 169, 0.16); color: #38d9a9; }
:global(.dark) .tag-drawing { background: rgba(252, 196, 25, 0.15); color: #ffd43b; }
:global(.dark) .tag-english { background: rgba(177, 151, 252, 0.18); color: #b197fc; }
:global(.dark) .tag-resources { background: rgba(59, 201, 219, 0.16); color: #3bc9db; }

.hs-recent-date {
  font-family: var(--vp-font-family-mono);
  font-size: 11.5px;
  color: var(--vp-c-text-3);
}

.hs-recent-title {
  font-size: 13.5px;
  font-weight: 600;
  line-height: 1.45;
  color: var(--vp-c-text-1);
}

.hs-recent-link:hover .hs-recent-title {
  color: var(--vp-c-brand-1);
}

.hs-recent-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-top: 1px solid var(--hs-border);
  background: var(--hs-surface-soft);
  font-size: 12px;
  color: var(--vp-c-text-3);
}

.hs-recent-footer a {
  color: var(--vp-c-brand-1);
  font-weight: 600;
  text-decoration: none;
}

/* ==================== CAPABILITY STRIP ==================== */
.hs-cap-strip {
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;
  padding: 18px 20px;
  border-radius: 18px;
  border: 1px solid var(--hs-border);
  background: var(--hs-surface);
  box-shadow: var(--hs-shadow-sm);
}

@media (min-width: 640px) {
  .hs-cap-strip {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .hs-cap-strip {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 20px;
  }
}

.hs-cap-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.hs-cap-icon {
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.hs-cap-title {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--vp-c-text-1);
  margin-bottom: 2px;
}

.hs-cap-desc {
  font-size: 12px;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}
</style>
