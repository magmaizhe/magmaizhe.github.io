import { defineConfig } from 'vitepress'
import { generateSectionSidebar } from './utils/sidebar.mts'

const rawBase = process.env.BASE_PATH || '/'
const normalizedBase = rawBase.endsWith('/') ? rawBase : `${rawBase}/`

export default defineConfig({
  lang: 'zh-CN',
  title: 'Study Hub',
  titleTemplate: ':title | Study Hub 学习资料库',
  description: '个人学习资料与知识库 — 计算机 · 数学理工 · 工程制图 · 英语外语 · 资源归档',
  base: normalizedBase,
  cleanUrls: true,
  lastUpdated: true,

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${normalizedBase}favicon.svg` }],
    ['meta', { name: 'theme-color', content: '#3b5bdb' }],
    [
      'script',
      {},
      `try{if(localStorage.getItem('study-hub-sidebar-collapsed')==='true'){document.documentElement.classList.add('sidebar-collapsed')}var p=location.pathname;if(localStorage.getItem('study-hub-nav-collapsed')==='true'&&p!==${JSON.stringify(normalizedBase)}&&p!==${JSON.stringify(`${normalizedBase}index.html`)}){document.documentElement.classList.add('nav-collapsed')}}catch{}`
    ]
  ],

  markdown: {
    math: true,
    lineNumbers: true
  },

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'Study Hub',

    nav: [
      { text: '首页', link: '/' },
      { text: '计算机', link: '/cs/', activeMatch: '/cs/' },
      { text: '数学理工', link: '/math/', activeMatch: '/math/' },
      { text: '工程制图', link: '/drawing/', activeMatch: '/drawing/' },
      { text: '英语外语', link: '/english/', activeMatch: '/english/' },
      { text: '资料与导航', link: '/resources/', activeMatch: '/resources/' },
      { text: '维护与部署', link: '/guide/how-to-organize', activeMatch: '/guide/' }
    ],

    sidebar: {
      '/cs/': generateSectionSidebar('cs'),
      '/math/': generateSectionSidebar('math'),
      '/drawing/': generateSectionSidebar('drawing'),
      '/english/': generateSectionSidebar('english'),
      '/resources/': generateSectionSidebar('resources'),
      '/guide/': generateSectionSidebar('guide')
    },

    outline: {
      level: [2, 3],
      label: '本页目录'
    },

    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },

    lastUpdated: {
      text: '最近更新',
      formatOptions: {
        dateStyle: 'medium',
        timeStyle: 'short'
      }
    },

    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '目录导航',
    darkModeSwitchLabel: '主题切换',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索资料',
            buttonAriaLabel: '搜索资料'
          },
          modal: {
            displayDetails: '显示详细列表',
            resetButtonTitle: '清除搜索条件',
            backButtonTitle: '关闭搜索',
            noResultsText: '没有找到相关资料',
            footer: {
              selectText: '选择',
              selectKeyAriaLabel: '回车',
              navigateText: '切换',
              navigateUpKeyAriaLabel: '向上',
              navigateDownKeyAriaLabel: '向下',
              closeText: '关闭',
              closeKeyAriaLabel: 'ESC'
            }
          }
        }
      }
    },

    footer: {
      message: '基于 VitePress 构建 · 专注长期知识沉淀',
      copyright: 'Personal Study Knowledge Base'
    }
  }
})
