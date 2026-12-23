import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'

export type SectionKey = 'cs' | 'math' | 'drawing' | 'english' | 'resources'

export interface RecentDocItem {
  title: string
  link: string
  section: SectionKey
  sectionLabel: string
  updatedAt: number
  updatedDate: string
}

export interface HomeStatsData {
  counts: Record<SectionKey, number>
  totalNotes: number
  subjectCount: number
  latestDate: string
  recentUpdates: RecentDocItem[]
}

declare const data: HomeStatsData
export { data }

const DOCS_ROOT = path.resolve(process.cwd(), 'docs')

const SECTION_META: Record<SectionKey, string> = {
  cs: '计算机',
  math: '数学理工',
  drawing: '工程制图',
  english: '英语外语',
  resources: '资料导航'
}

function extractDocTitle(content: string, fallback: string): string {
  const fmMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  if (fmMatch) {
    const titleMatch = fmMatch[1].match(/^title:\s*(.+)$/m)
    if (titleMatch) {
      return titleMatch[1].trim().replace(/^['"]|['"]$/g, '')
    }
  }
  const body = content.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '')
  const h1Match = body.match(/^#\s+(.+)$/m)
  if (h1Match) {
    return h1Match[1]
      .trim()
      .replace(/[`*_~]/g, '')
      .replace(/^[\p{Emoji_Presentation}\p{Extended_Pictographic}\uFE0F\s]+/u, '')
      .trim()
  }
  return fallback
}

function isHidden(content: string): boolean {
  const fmMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  if (!fmMatch) return false
  return /^hidden:\s*true$/m.test(fmMatch[1])
}

function getFileTimestampMs(absPath: string): number {
  try {
    const rel = path.relative(process.cwd(), absPath).replace(/\\/g, '/')
    const out = execFileSync('git', ['log', '-1', '--format=%ct', '--', rel], {
      encoding: 'utf-8',
      stdio: ['ignore', 'pipe', 'ignore']
    }).trim()
    if (out) {
      const sec = Number(out)
      if (Number.isFinite(sec) && sec > 0) return sec * 1000
    }
  } catch {
    // fallback to filesystem mtime
  }
  return fs.statSync(absPath).mtimeMs
}

function formatDate(ms: number): string {
  const d = new Date(ms)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function walkSection(section: SectionKey): RecentDocItem[] {
  const sectionDir = path.join(DOCS_ROOT, section)
  if (!fs.existsSync(sectionDir)) return []

  const results: RecentDocItem[] = []

  function walk(dir: string) {
    const entries = fs.readdirSync(dir, { withFileTypes: true })
    for (const entry of entries) {
      if (entry.name.startsWith('.') || entry.name.startsWith('_')) continue
      const fullPath = path.join(dir, entry.name)
      if (entry.isDirectory()) {
        walk(fullPath)
      } else if (entry.isFile() && entry.name.endsWith('.md') && entry.name !== 'index.md') {
        const content = fs.readFileSync(fullPath, 'utf-8')
        if (isHidden(content)) continue
        const relFromDocs = path.relative(DOCS_ROOT, fullPath).replace(/\\/g, '/')
        const link = `/${relFromDocs.replace(/\.md$/, '')}`
        const slug = entry.name.replace(/\.md$/, '')
        const title = extractDocTitle(content, slug)
        const updatedAt = getFileTimestampMs(fullPath)
        results.push({
          title,
          link,
          section,
          sectionLabel: SECTION_META[section],
          updatedAt,
          updatedDate: formatDate(updatedAt)
        })
      }
    }
  }

  walk(sectionDir)
  return results
}

export default {
  watch: ['../../**/*.md'],
  load(): HomeStatsData {
    const sections: SectionKey[] = ['cs', 'math', 'drawing', 'english', 'resources']
    const counts: Record<SectionKey, number> = {
      cs: 0,
      math: 0,
      drawing: 0,
      english: 0,
      resources: 0
    }

    const allDocs: RecentDocItem[] = []
    for (const sec of sections) {
      const docs = walkSection(sec)
      counts[sec] = docs.length
      allDocs.push(...docs)
    }

    allDocs.sort((a, b) => b.updatedAt - a.updatedAt)

    const totalNotes = Object.values(counts).reduce((sum, n) => sum + n, 0)
    const latestDate = allDocs[0]?.updatedDate || formatDate(Date.now())

    return {
      counts,
      totalNotes,
      subjectCount: 4,
      latestDate,
      recentUpdates: allDocs.slice(0, 6)
    }
  }
}
