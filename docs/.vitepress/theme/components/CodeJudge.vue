<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import {
  runCustomInput,
  runJudge,
  type ForbiddenRule,
  type JudgeSummary,
  type TestCase
} from '../../utils/cJudge'

const props = withDefaults(
  defineProps<{
    id: string
    title: string
    mode: 'function' | 'program'
    tag?: string
    starterCode: string
    cases: TestCase[]
    judgeHeader?: string
    judgeMain?: string
    judgePreview?: string
    forbiddenRules?: ForbiddenRule[]
    hint?: string
    solutionCode?: string
    solutionNotes?: string
  }>(),
  {
    tag: '',
    judgeHeader: '',
    judgeMain: '',
    judgePreview: '',
    forbiddenRules: () => [],
    hint: '',
    solutionCode: '',
    solutionNotes: ''
  }
)

const storageKey = computed(() => `study-hub-code-${props.id}`)
const code = ref(props.starterCode)
const textareaRef = ref<HTMLTextAreaElement | null>(null)
const gutterRef = ref<HTMLDivElement | null>(null)

const running = ref(false)
const summary = ref<JudgeSummary | null>(null)

const showDriver = ref(false)
const showCustom = ref(false)
const customInput = ref(props.cases[0]?.input ?? '')
const customRunning = ref(false)
const customResult = ref<{ ok: boolean; stdout: string; stderr: string; durationMs: number } | null>(null)

const showHint = ref(false)
const showSolution = ref(false)

const lineCount = computed(() => Math.max(code.value.split('\n').length, 6))

onMounted(() => {
  try {
    const saved = localStorage.getItem(storageKey.value)
    if (saved !== null && saved.trim().length > 0) {
      code.value = saved
    }
  } catch {
    // ignore storage errors
  }
})

watch(code, (val) => {
  try {
    localStorage.setItem(storageKey.value, val)
  } catch {
    // ignore storage errors
  }
})

function syncScroll() {
  if (gutterRef.value && textareaRef.value) {
    gutterRef.value.scrollTop = textareaRef.value.scrollTop
  }
}

function handleKeydown(e: KeyboardEvent) {
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    e.preventDefault()
    if (!running.value) handleJudge()
    return
  }

  const el = textareaRef.value
  if (!el) return

  if (e.key === 'Tab') {
    e.preventDefault()
    const start = el.selectionStart
    const end = el.selectionEnd
    code.value = code.value.slice(0, start) + '    ' + code.value.slice(end)
    requestAnimationFrame(() => {
      el.selectionStart = el.selectionEnd = start + 4
    })
  } else if (e.key === 'Enter') {
    const start = el.selectionStart
    const lineStart = code.value.lastIndexOf('\n', start - 1) + 1
    const currentLine = code.value.slice(lineStart, start)
    const indentMatch = currentLine.match(/^[ \t]*/)
    let indent = indentMatch ? indentMatch[0] : ''
    if (currentLine.trimEnd().endsWith('{')) {
      indent += '    '
    }
    if (indent.length > 0) {
      e.preventDefault()
      const end = el.selectionEnd
      code.value = code.value.slice(0, start) + '\n' + indent + code.value.slice(end)
      requestAnimationFrame(() => {
        el.selectionStart = el.selectionEnd = start + 1 + indent.length
      })
    }
  }
}

async function handleJudge() {
  running.value = true
  customResult.value = null
  summary.value = null
  try {
    summary.value = await runJudge({
      mode: props.mode,
      userCode: code.value,
      cases: props.cases,
      judgeHeader: props.judgeHeader,
      judgeMain: props.judgeMain,
      forbiddenRules: props.forbiddenRules
    })
  } finally {
    running.value = false
  }
}

async function handleCustomRun() {
  customRunning.value = true
  customResult.value = null
  try {
    customResult.value = await runCustomInput({
      mode: props.mode,
      userCode: code.value,
      customInput: customInput.value,
      judgeHeader: props.judgeHeader,
      judgeMain: props.judgeMain
    })
  } finally {
    customRunning.value = false
  }
}

function resetCode() {
  code.value = props.starterCode
  summary.value = null
  customResult.value = null
}

const verdictMeta = computed(() => {
  if (!summary.value) return null
  switch (summary.value.overall) {
    case 'AC':
      return { cls: 'ac', label: `全部通过 AC（${summary.value.passed}/${summary.value.total} 测试点）` }
    case 'WA':
      return { cls: 'wa', label: `答案错误 WA（通过 ${summary.value.passed}/${summary.value.total} 测试点）` }
    case 'CE':
      return { cls: 'ce', label: '编译错误 CE' }
    case 'TLE':
      return { cls: 'tle', label: `运行超时 TLE（通过 ${summary.value.passed}/${summary.value.total}）` }
    case 'RE':
      return { cls: 're', label: `运行错误 RE（通过 ${summary.value.passed}/${summary.value.total}）` }
    default:
      return { cls: 'err', label: '评测未完成' }
  }
})
</script>

<template>
  <div class="cj-card" :class="verdictMeta ? `state-${verdictMeta.cls}` : ''">
    <div class="cj-head">
      <div class="cj-head-left">
        <span class="cj-id">{{ id }}</span>
        <span class="cj-mode">{{ mode === 'function' ? '函数题' : '编程题' }}</span>
        <span class="cj-title">{{ title }}</span>
      </div>
      <span v-if="tag" class="cj-tag">{{ tag }}</span>
    </div>

    <div class="cj-desc">
      <slot />
    </div>

    <!-- Optional PTA Judge Driver Preview -->
    <div v-if="judgePreview" class="cj-driver-wrap">
      <button type="button" class="cj-link-btn" @click="showDriver = !showDriver">
        {{ showDriver ? '▾ 收起裁判测试程序样例' : '▸ 查看裁判测试程序样例（main 函数）' }}
      </button>
      <pre v-if="showDriver" class="cj-pre-code"><code>{{ judgePreview }}</code></pre>
    </div>

    <!-- Interactive Code Editor -->
    <div class="cj-editor-box">
      <div class="cj-editor-bar">
        <span class="cj-editor-label">
          {{ mode === 'function' ? '在此编写函数实现（无需写 main 函数）' : '在此编写完整 C 程序（包含 main 函数）' }}
        </span>
        <span class="cj-editor-tip">GCC 15 · Tab 缩进 · Ctrl+Enter 评测 · 自动保存草稿</span>
      </div>
      <div class="cj-editor-body">
        <div ref="gutterRef" class="cj-gutter" aria-hidden="true">
          <div v-for="n in lineCount" :key="n" class="cj-line-no">{{ n }}</div>
        </div>
        <textarea
          ref="textareaRef"
          v-model="code"
          class="cj-textarea"
          spellcheck="false"
          autocapitalize="off"
          autocomplete="off"
          autocorrect="off"
          @scroll="syncScroll"
          @keydown="handleKeydown"
        />
      </div>
    </div>

    <!-- Action Toolbar -->
    <div class="cj-actions">
      <button type="button" class="cj-btn primary" :disabled="running" @click="handleJudge">
        {{ running ? '正在 GCC 编译并评测...' : `▶ 提交评测（${cases.length} 组测试点）` }}
      </button>
      <button type="button" class="cj-btn" @click="showCustom = !showCustom">
        {{ showCustom ? '收起自测输入' : '自定义输入试运行' }}
      </button>
      <button type="button" class="cj-btn" @click="resetCode">重置代码</button>
      <button v-if="hint" type="button" class="cj-btn ghost" @click="showHint = !showHint">
        {{ showHint ? '收起提示' : '看一点提示' }}
      </button>
      <button v-if="solutionCode" type="button" class="cj-btn ghost" @click="showSolution = !showSolution">
        {{ showSolution ? '隐藏参考代码' : '查看参考代码' }}
      </button>
    </div>

    <!-- Custom Input Playground -->
    <div v-if="showCustom" class="cj-custom-box">
      <div class="cj-custom-head">
        <span>自定义测试输入（stdin）：</span>
        <button type="button" class="cj-btn small primary" :disabled="customRunning" @click="handleCustomRun">
          {{ customRunning ? '运行中...' : '运行自测' }}
        </button>
      </div>
      <textarea v-model="customInput" class="cj-custom-input" rows="3" spellcheck="false" />
      <div v-if="customResult" class="cj-custom-out">
        <div class="cj-custom-meta">
          <span>{{ customResult.ok ? '运行完成' : '运行异常' }}</span>
          <span v-if="customResult.durationMs">{{ customResult.durationMs }} ms</span>
        </div>
        <pre v-if="customResult.stdout" class="cj-out-pre">{{ customResult.stdout }}</pre>
        <pre v-else-if="customResult.ok" class="cj-out-pre muted">(无输出)</pre>
        <pre v-if="customResult.stderr" class="cj-err-pre">{{ customResult.stderr }}</pre>
      </div>
    </div>

    <!-- Judge Verdict -->
    <div v-if="summary && verdictMeta" class="cj-result">
      <div class="cj-verdict-bar" :class="verdictMeta.cls">
        <span class="cj-verdict-title">{{ verdictMeta.label }}</span>
        <span v-if="summary.durationMs" class="cj-verdict-time">耗时 {{ summary.durationMs }} ms</span>
      </div>

      <p v-if="summary.errorMessage" class="cj-error-msg">{{ summary.errorMessage }}</p>

      <pre v-if="summary.compilerOutput" class="cj-err-pre">{{ summary.compilerOutput }}</pre>

      <div v-if="summary.cases.length > 0" class="cj-cases-list">
        <div
          v-for="tc in summary.cases"
          :key="tc.index"
          class="cj-case-item"
          :class="tc.status.toLowerCase()"
        >
          <div class="cj-case-top">
            <span class="cj-case-badge" :class="tc.status.toLowerCase()">{{ tc.status }}</span>
            <span class="cj-case-name">测试点 {{ tc.index }}：{{ tc.name }}</span>
          </div>
          <p v-if="tc.detail" class="cj-case-detail">{{ tc.detail }}</p>
          <div v-if="tc.status !== 'AC'" class="cj-diff-grid">
            <div class="cj-diff-col">
              <div class="cj-diff-label">测试输入</div>
              <pre class="cj-diff-pre">{{ tc.input }}</pre>
            </div>
            <div class="cj-diff-col">
              <div class="cj-diff-label">期望输出</div>
              <pre class="cj-diff-pre">{{ tc.expected }}</pre>
            </div>
            <div class="cj-diff-col">
              <div class="cj-diff-label">你的输出</div>
              <pre class="cj-diff-pre">{{ tc.actual || '(无输出)' }}</pre>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Collapsible Hint & Solution -->
    <div v-if="showHint && hint" class="cj-hint">
      <strong>思路提示：</strong>{{ hint }}
    </div>

    <div v-if="showSolution && solutionCode" class="cj-solution">
      <div class="cj-solution-title">参考代码</div>
      <pre class="cj-pre-code"><code>{{ solutionCode }}</code></pre>
      <p v-if="solutionNotes" class="cj-solution-notes">{{ solutionNotes }}</p>
    </div>
  </div>
</template>

<style scoped>
.cj-card {
  margin: 22px 0;
  padding: 18px 20px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  background: var(--vp-c-bg-soft);
  transition: border-color 0.2s ease;
}

.cj-card.state-ac {
  border-color: #299764;
}

.cj-card.state-wa,
.cj-card.state-re,
.cj-card.state-tle {
  border-color: #d5393e;
}

.cj-card.state-ce {
  border-color: #d97706;
}

.cj-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 10px;
  flex-wrap: wrap;
}

.cj-head-left {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.cj-id {
  padding: 2px 8px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 700;
  font-family: var(--vp-font-family-mono);
  color: #fff;
  background: var(--vp-c-brand-1);
}

.cj-mode {
  padding: 2px 8px;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 600;
  color: var(--vp-c-text-2);
  background: var(--vp-c-bg-alt);
  border: 1px solid var(--vp-c-divider);
}

.cj-title {
  font-size: 16px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.cj-tag {
  font-size: 11px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 999px;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.cj-desc :deep(p) {
  margin: 0 0 8px;
  line-height: 1.75;
}

.cj-desc :deep(p:last-child) {
  margin-bottom: 10px;
}

.cj-driver-wrap {
  margin: 8px 0 12px;
}

.cj-link-btn {
  border: none;
  background: transparent;
  padding: 0;
  font-size: 13px;
  font-weight: 500;
  color: var(--vp-c-brand-1);
  cursor: pointer;
}

.cj-link-btn:hover {
  text-decoration: underline;
}

.cj-pre-code {
  margin: 8px 0 0;
  padding: 12px 14px;
  border-radius: 9px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  font-family: var(--vp-font-family-mono);
  font-size: 12.5px;
  line-height: 1.6;
  overflow-x: auto;
  color: var(--vp-c-text-1);
}

.cj-editor-box {
  margin: 12px 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  overflow: hidden;
  background: var(--vp-c-bg);
}

.cj-editor-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding: 7px 12px;
  border-bottom: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-elv);
  font-size: 12px;
}

.cj-editor-label {
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.cj-editor-tip {
  color: var(--vp-c-text-3);
}

.cj-editor-body {
  display: flex;
  align-items: stretch;
  position: relative;
  height: 230px;
}

.cj-gutter {
  width: 42px;
  padding: 12px 6px 12px 0;
  text-align: right;
  user-select: none;
  overflow: hidden;
  border-right: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text-3);
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
  line-height: 1.6;
  flex-shrink: 0;
}

.cj-line-no {
  height: 20.8px;
}

.cj-textarea {
  flex: 1;
  width: 100%;
  height: 100%;
  padding: 12px 14px;
  border: none;
  outline: none;
  resize: none;
  background: transparent;
  color: var(--vp-c-text-1);
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
  line-height: 1.6;
  tab-size: 4;
  white-space: pre;
  overflow: auto;
}

.cj-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 10px;
}

.cj-btn {
  padding: 7px 14px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s ease;
}

.cj-btn.small {
  padding: 4px 10px;
  font-size: 12px;
}

.cj-btn:hover:not(:disabled) {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.cj-btn.primary {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: #fff;
}

.cj-btn.primary:hover:not(:disabled) {
  background: var(--vp-c-brand-2);
  border-color: var(--vp-c-brand-2);
  color: #fff;
}

.cj-btn.ghost {
  background: transparent;
  color: var(--vp-c-text-2);
}

.cj-btn:disabled {
  opacity: 0.55;
  cursor: wait;
}

.cj-custom-box {
  margin-top: 12px;
  padding: 12px;
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
}

.cj-custom-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
  font-size: 13px;
  font-weight: 600;
}

.cj-custom-input {
  width: 100%;
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-family: var(--vp-font-family-mono);
  font-size: 12.5px;
  outline: none;
}

.cj-custom-out {
  margin-top: 8px;
}

.cj-custom-meta {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: var(--vp-c-text-2);
  margin-bottom: 4px;
}

.cj-out-pre,
.cj-err-pre {
  margin: 6px 0 0;
  padding: 10px 12px;
  border-radius: 8px;
  font-family: var(--vp-font-family-mono);
  font-size: 12.5px;
  line-height: 1.55;
  white-space: pre-wrap;
  word-break: break-word;
  overflow-x: auto;
}

.cj-out-pre {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-1);
}

.cj-out-pre.muted {
  color: var(--vp-c-text-3);
}

.cj-err-pre {
  background: rgba(244, 63, 94, 0.08);
  border: 1px solid rgba(244, 63, 94, 0.3);
  color: #b8272c;
}

.dark .cj-err-pre {
  color: #fda4af;
}

.cj-result {
  margin-top: 14px;
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  overflow: hidden;
}

.cj-verdict-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px;
  font-size: 13.5px;
  font-weight: 700;
}

.cj-verdict-bar.ac {
  background: rgba(16, 185, 129, 0.14);
  color: #18794e;
}
.dark .cj-verdict-bar.ac {
  color: #3dd68c;
}

.cj-verdict-bar.wa,
.cj-verdict-bar.re,
.cj-verdict-bar.tle,
.cj-verdict-bar.err {
  background: rgba(244, 63, 94, 0.13);
  color: #b8272c;
}
.dark .cj-verdict-bar.wa,
.dark .cj-verdict-bar.re,
.dark .cj-verdict-bar.tle,
.dark .cj-verdict-bar.err {
  color: #f66f81;
}

.cj-verdict-bar.ce {
  background: rgba(234, 179, 8, 0.16);
  color: #946300;
}
.dark .cj-verdict-bar.ce {
  color: #f9b44e;
}

.cj-verdict-time {
  font-size: 12px;
  font-weight: 500;
  opacity: 0.85;
}

.cj-error-msg {
  margin: 10px 14px !important;
  font-size: 13px;
  color: #b8272c;
}

.cj-cases-list {
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.cj-case-item {
  padding: 9px 12px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}

.cj-case-top {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 600;
}

.cj-case-badge {
  padding: 1px 7px;
  border-radius: 5px;
  font-size: 11px;
  font-weight: 700;
  font-family: var(--vp-font-family-mono);
  color: #fff;
}

.cj-case-badge.ac {
  background: #299764;
}

.cj-case-badge.wa,
.cj-case-badge.re {
  background: #d5393e;
}

.cj-case-badge.tle {
  background: #d97706;
}

.cj-case-detail {
  margin: 6px 0 0 !important;
  font-size: 12.5px;
  color: #b8272c;
}
.dark .cj-case-detail {
  color: #fda4af;
}

.cj-diff-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 8px;
  margin-top: 8px;
}

.cj-diff-label {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--vp-c-text-2);
  margin-bottom: 3px;
}

.cj-diff-pre {
  margin: 0;
  padding: 7px 9px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  line-height: 1.5;
  white-space: pre-wrap;
  word-break: break-word;
}

.cj-hint {
  margin-top: 12px;
  padding: 10px 13px;
  border-radius: 8px;
  background: var(--vp-c-brand-soft);
  font-size: 13px;
  line-height: 1.6;
}

.cj-solution {
  margin-top: 12px;
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
}

.cj-solution-title {
  font-size: 13px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.cj-solution-notes {
  margin: 8px 0 0 !important;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
</style>
