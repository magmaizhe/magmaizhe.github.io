import fs from 'node:fs'
import path from 'node:path'
import type { DefaultTheme } from 'vitepress'

const DOCS_ROOT = path.resolve(process.cwd(), 'docs')

const DEFAULT_DIR_LABELS: Record<string, { title: string; order: number }> = {
  // CS
  algorithms: { title: '算法与数据结构', order: 10 },
  programming: { title: '编程开发与工具', order: 20 },
  systems: { title: '计算机系统与网络', order: 30 },
  ai: { title: '人工智能与机器学习', order: 40 },
  projects: { title: '项目实践', order: 50 },
  // Math
  calculus: { title: '微积分 / 高等数学', order: 10 },
  'linear-algebra': { title: '线性代数', order: 20 },
  probability: { title: '概率论与数理统计', order: 30 },
  discrete: { title: '离散数学', order: 40 },
  physics: { title: '大学物理 / 理工基础', order: 50 },
  // Engineering Drawing (谭建荣《图学基础教程》第3版)
  ch01: { title: '第1章 绪论', order: 10 },
  ch02: { title: '第2章 仪器作图与徒手作图基础', order: 20 },
  ch03: { title: '第3章 计算机绘图基础', order: 30 },
  ch04: { title: '第4章 投影理论基础', order: 40 },
  ch05: { title: '第5章 组合体与实体造型', order: 50 },
  ch06: { title: '第6章 工程图表达基础', order: 60 },
  ch07: { title: '第7章 工程图的绘制与阅读', order: 70 },
  ch08: { title: '第8章 工程数据常用图形表达方法', order: 80 },
  ch09: { title: '第9章 外观设计中的图形处理方法', order: 90 },
  ch10: { title: '第10章 计算机辅助设计绘图基础', order: 100 },
  // English
  vocabulary: { title: '词汇与短语积累', order: 10 },
  reading: { title: '阅读与长难句', order: 20 },
  writing: { title: '写作与表达', order: 30 },
  listening: { title: '听力与口语', order: 40 },
  grammar: { title: '语法梳理', order: 50 },
  // General
  notes: { title: '专题笔记', order: 10 },
  inbox: { title: '待整理资料', order: 90 }
}

interface FrontmatterMeta {
  title?: string
  order?: number
  hidden?: boolean
}

interface DirMeta {
  title?: string
  order?: number
  collapsed?: boolean
}

function parseFrontmatter(content: string): FrontmatterMeta {
  const result: FrontmatterMeta = {}
  const fmMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  if (fmMatch) {
    const fm = fmMatch[1]
    const titleMatch = fm.match(/^title:\s*(.+)$/m)
    if (titleMatch) {
      result.title = titleMatch[1].trim().replace(/^['"]|['"]$/g, '')
    }
    const orderMatch = fm.match(/^order:\s*(-?\d+(?:\.\d+)?)$/m)
    if (orderMatch) {
      result.order = Number(orderMatch[1])
    }
    const hiddenMatch = fm.match(/^hidden:\s*(true|false)$/m)
    if (hiddenMatch) {
      result.hidden = hiddenMatch[1] === 'true'
    }
  }
  return result
}

function extractTitle(filePath: string, fallbackName: string): { title: string; order: number; hidden: boolean } {
  const content = fs.readFileSync(filePath, 'utf-8')
  const fm = parseFrontmatter(content)

  let title = fm.title
  if (!title) {
    // Strip frontmatter before searching for H1
    const body = content.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '')
    const h1Match = body.match(/^#\s+(.+)$/m)
    if (h1Match) {
      title = h1Match[1].trim().replace(/[`*_~]/g, '')
    }
  }

  return {
    title: title || fallbackName,
    order: fm.order ?? 999,
    hidden: fm.hidden ?? false
  }
}

function readDirMeta(dirPath: string, dirName: string): { title: string; order: number; collapsed: boolean } {
  const metaPath = path.join(dirPath, '_meta.json')
  let fileMeta: DirMeta = {}
  if (fs.existsSync(metaPath)) {
    try {
      fileMeta = JSON.parse(fs.readFileSync(metaPath, 'utf-8')) as DirMeta
    } catch {
      fileMeta = {}
    }
  }
  const preset = DEFAULT_DIR_LABELS[dirName]
  return {
    title: fileMeta.title || preset?.title || dirName,
    order: fileMeta.order ?? preset?.order ?? 500,
    collapsed: fileMeta.collapsed ?? false
  }
}

interface OrderedSidebarItem {
  order: number
  sortKey: string
  item: DefaultTheme.SidebarItem
}

function buildItemsForDir(dirPath: string, urlPrefix: string, isRoot = false): DefaultTheme.SidebarItem[] {
  if (!fs.existsSync(dirPath)) return []

  const entries = fs.readdirSync(dirPath, { withFileTypes: true })
  const ordered: OrderedSidebarItem[] = []

  // Put index.md at the top of root section if it exists
  const indexPath = path.join(dirPath, 'index.md')
  if (isRoot && fs.existsSync(indexPath)) {
    const meta = extractTitle(indexPath, '概览')
    if (!meta.hidden) {
      ordered.push({
        order: -1000,
        sortKey: '00-index',
        item: {
          text: meta.title,
          link: `${urlPrefix}/`
        }
      })
    }
  }

  for (const entry of entries) {
    if (entry.name.startsWith('.') || entry.name.startsWith('_')) continue

    const fullPath = path.join(dirPath, entry.name)
    if (entry.isDirectory()) {
      const subPrefix = `${urlPrefix}/${entry.name}`
      const subItems = buildItemsForDir(fullPath, subPrefix, false)
      const subIndexPath = path.join(fullPath, 'index.md')
      const hasSubIndex = fs.existsSync(subIndexPath)
      const dirMeta = readDirMeta(fullPath, entry.name)

      if (subItems.length === 0 && !hasSubIndex) continue

      const groupItem: DefaultTheme.SidebarItem = {
        text: dirMeta.title,
        collapsed: dirMeta.collapsed,
        items: subItems
      }
      if (hasSubIndex) {
        groupItem.link = `${subPrefix}/`
      }

      ordered.push({
        order: dirMeta.order,
        sortKey: entry.name,
        item: groupItem
      })
    } else if (entry.isFile() && entry.name.endsWith('.md') && entry.name !== 'index.md') {
      const slug = entry.name.replace(/\.md$/, '')
      const meta = extractTitle(fullPath, slug)
      if (meta.hidden) continue

      ordered.push({
        order: meta.order,
        sortKey: slug,
        item: {
          text: meta.title,
          link: `${urlPrefix}/${slug}`
        }
      })
    }
  }

  ordered.sort((a, b) => {
    if (a.order !== b.order) return a.order - b.order
    return a.sortKey.localeCompare(b.sortKey, 'zh-CN')
  })

  return ordered.map((x) => x.item)
}

/**
 * Automatically generates a VitePress sidebar configuration for a section under docs/<section>
 */
export function generateSectionSidebar(section: string): DefaultTheme.SidebarItem[] {
  const dirPath = path.join(DOCS_ROOT, section)
  return buildItemsForDir(dirPath, `/${section}`, true)
}
