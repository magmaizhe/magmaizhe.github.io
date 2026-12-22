<script setup lang="ts">
import { computed, ref } from 'vue'

export interface ChoiceOption {
  key: string
  label: string
}

export interface BlankField {
  label?: string
  placeholder?: string
  /** Acceptable answers (normalized according to ignoreSpaces) */
  answers: string[]
  /** Whether spaces are stripped before comparison (great for C code blanks) */
  ignoreSpaces?: boolean
}

const props = withDefaults(
  defineProps<{
    id: string
    title: string
    type: 'tf' | 'choice' | 'fill'
    tag?: string
    /** For tf ('T' | 'F') or choice ('A' | 'B' | 'C' | 'D') */
    answer?: string
    /** For choice questions */
    options?: ChoiceOption[]
    /** For fill-in-the-blank / code-blank questions */
    blanks?: BlankField[]
    hint?: string
    explanation?: string
  }>(),
  {
    tag: '',
    answer: '',
    options: () => [],
    blanks: () => [],
    hint: '',
    explanation: ''
  }
)

const selected = ref<string>('')
const inputs = ref<string[]>(props.blanks.map(() => ''))
const checked = ref(false)
const showHint = ref(false)
const revealed = ref(false)

const tfOptions: ChoiceOption[] = [
  { key: 'T', label: '正确 (T)' },
  { key: 'F', label: '错误 (F)' }
]

const renderedOptions = computed(() => (props.type === 'tf' ? tfOptions : props.options))

function normalizeText(val: string, ignoreSpaces = false): string {
  const trimmed = val.trim().replace(/\s+/g, ' ')
  return ignoreSpaces ? trimmed.replace(/\s+/g, '') : trimmed
}

function isBlankCorrect(idx: number): boolean {
  const field = props.blanks[idx]
  if (!field) return false
  const ignoreSpaces = field.ignoreSpaces ?? true
  const userVal = normalizeText(inputs.value[idx] ?? '', ignoreSpaces)
  if (!userVal) return false
  return field.answers.some((ans) => normalizeText(ans, ignoreSpaces) === userVal)
}

const isCorrect = computed(() => {
  if (props.type === 'fill') {
    return props.blanks.length > 0 && props.blanks.every((_, idx) => isBlankCorrect(idx))
  }
  return selected.value !== '' && selected.value === props.answer
})

const canCheck = computed(() => {
  if (props.type === 'fill') {
    return inputs.value.some((v) => v.trim().length > 0)
  }
  return selected.value !== ''
})

function selectOption(key: string) {
  if (checked.value) return
  selected.value = key
}

function checkAnswer() {
  if (!canCheck.value) return
  checked.value = true
}

function revealAnswer() {
  revealed.value = true
  checked.value = true
}

function resetQuestion() {
  selected.value = ''
  inputs.value = props.blanks.map(() => '')
  checked.value = false
  revealed.value = false
  showHint.value = false
}

function optionClass(key: string) {
  if (!checked.value) {
    return { selected: selected.value === key }
  }
  if (key === props.answer) {
    return { correct: true }
  }
  if (selected.value === key && key !== props.answer) {
    return { wrong: true }
  }
  return { dimmed: true }
}
</script>

<template>
  <div class="quiz-card" :class="{ 'is-correct': checked && isCorrect, 'is-wrong': checked && !isCorrect && !revealed }">
    <div class="quiz-head">
      <div class="quiz-head-left">
        <span class="quiz-id">{{ id }}</span>
        <span class="quiz-title">{{ title }}</span>
      </div>
      <span v-if="tag" class="quiz-tag">{{ tag }}</span>
    </div>

    <div class="quiz-stem">
      <slot />
    </div>

    <!-- True/False or Multiple Choice -->
    <div v-if="type === 'tf' || type === 'choice'" class="quiz-options" :class="{ 'is-tf': type === 'tf' }">
      <button
        v-for="opt in renderedOptions"
        :key="opt.key"
        type="button"
        class="quiz-opt"
        :class="optionClass(opt.key)"
        @click="selectOption(opt.key)"
      >
        <span class="quiz-opt-key">{{ opt.key }}</span>
        <span class="quiz-opt-label">{{ opt.label }}</span>
      </button>
    </div>

    <!-- Fill-in-the-blank / Code blanks -->
    <div v-else class="quiz-blanks">
      <div v-for="(field, idx) in blanks" :key="idx" class="quiz-blank-row">
        <label class="quiz-blank-label">
          {{ field.label || (blanks.length > 1 ? `空 ${idx + 1}` : '你的答案') }}
        </label>
        <input
          v-model="inputs[idx]"
          type="text"
          class="quiz-blank-input"
          :class="{
            correct: checked && isBlankCorrect(idx),
            wrong: checked && !isBlankCorrect(idx)
          }"
          :placeholder="field.placeholder || '输入答案后点核对（忽略多余空格）'"
          :disabled="checked"
          autocomplete="off"
          spellcheck="false"
          @keydown.enter="checkAnswer"
        />
        <span v-if="checked" class="quiz-blank-status">
          {{ isBlankCorrect(idx) ? '✅' : `❌ 参考：${field.answers[0]}` }}
        </span>
      </div>
    </div>

    <!-- Actions -->
    <div class="quiz-actions">
      <button
        v-if="!checked"
        type="button"
        class="quiz-btn primary"
        :disabled="!canCheck"
        @click="checkAnswer"
      >
        核对答案
      </button>
      <button
        v-if="hint && !checked"
        type="button"
        class="quiz-btn"
        @click="showHint = !showHint"
      >
        {{ showHint ? '收起提示' : '看一点提示' }}
      </button>
      <button
        v-if="!checked"
        type="button"
        class="quiz-btn ghost"
        @click="revealAnswer"
      >
        直接看答案
      </button>
      <button
        v-if="checked"
        type="button"
        class="quiz-btn"
        @click="resetQuestion"
      >
        重做本题
      </button>

      <span v-if="checked && !revealed" class="quiz-verdict" :class="isCorrect ? 'ok' : 'err'">
        {{ isCorrect ? '回答正确！' : '还差一点，看看解析 👇' }}
      </span>
    </div>

    <div v-if="showHint && !checked && hint" class="quiz-hint">
      <strong>思路提示：</strong>{{ hint }}
    </div>

    <div v-if="checked" class="quiz-explain">
      <div v-if="type !== 'fill'" class="quiz-answer-line">
        <strong>标准答案：</strong>
        <code>{{ type === 'tf' ? (answer === 'T' ? '正确 (T)' : '错误 (F)') : answer }}</code>
      </div>
      <div v-else class="quiz-answer-line">
        <strong>参考答案：</strong>
        <span v-for="(field, idx) in blanks" :key="idx" class="quiz-ans-chip">
          <template v-if="blanks.length > 1">({{ idx + 1 }}) </template>
          <code>{{ field.answers[0] }}</code>
        </span>
      </div>
      <p v-if="explanation" class="quiz-explain-text">{{ explanation }}</p>
    </div>
  </div>
</template>

<style scoped>
.quiz-card {
  margin: 18px 0;
  padding: 16px 18px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  transition: border-color 0.2s ease;
}

.quiz-card.is-correct {
  border-color: var(--vp-c-green-2, #299764);
}

.quiz-card.is-wrong {
  border-color: var(--vp-c-red-2, #d5393e);
}

.quiz-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 10px;
  flex-wrap: wrap;
}

.quiz-head-left {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.quiz-id {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 700;
  font-family: var(--vp-font-family-mono);
  color: #fff;
  background: var(--vp-c-brand-1);
}

.quiz-title {
  font-weight: 600;
  font-size: 15px;
  color: var(--vp-c-text-1);
}

.quiz-tag {
  font-size: 11px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 999px;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.quiz-stem :deep(p) {
  margin: 0 0 8px;
  line-height: 1.75;
}

.quiz-stem :deep(p:last-child) {
  margin-bottom: 8px;
}

.quiz-options {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 8px;
  margin: 12px 0;
}

.quiz-options.is-tf {
  grid-template-columns: repeat(2, minmax(120px, 200px));
}

.quiz-opt {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 12px;
  border-radius: 9px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 14px;
  text-align: left;
  cursor: pointer;
  transition: all 0.15s ease;
}

.quiz-opt:hover {
  border-color: var(--vp-c-brand-1);
}

.quiz-opt.selected {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.quiz-opt.correct {
  border-color: #299764;
  background: rgba(16, 185, 129, 0.14);
}

.quiz-opt.wrong {
  border-color: #d5393e;
  background: rgba(244, 63, 94, 0.14);
}

.quiz-opt.dimmed {
  opacity: 0.65;
}

.quiz-opt-key {
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  border-radius: 6px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text-2);
}

.quiz-opt.selected .quiz-opt-key {
  background: var(--vp-c-brand-1);
  color: #fff;
}

.quiz-opt.correct .quiz-opt-key {
  background: #299764;
  color: #fff;
}

.quiz-opt.wrong .quiz-opt-key {
  background: #d5393e;
  color: #fff;
}

.quiz-opt-label {
  word-break: break-word;
  font-family: var(--vp-font-family-base);
}

.quiz-blanks {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 12px 0;
}

.quiz-blank-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}

.quiz-blank-label {
  min-width: 68px;
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.quiz-blank-input {
  flex: 1;
  min-width: 200px;
  padding: 7px 11px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-family: var(--vp-font-family-mono);
  font-size: 13.5px;
  outline: none;
  transition: border-color 0.15s ease;
}

.quiz-blank-input:focus {
  border-color: var(--vp-c-brand-1);
}

.quiz-blank-input.correct {
  border-color: #299764;
  background: rgba(16, 185, 129, 0.08);
}

.quiz-blank-input.wrong {
  border-color: #d5393e;
  background: rgba(244, 63, 94, 0.08);
}

.quiz-blank-status {
  font-size: 12.5px;
  font-family: var(--vp-font-family-mono);
  color: var(--vp-c-text-2);
}

.quiz-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
}

.quiz-btn {
  padding: 6px 13px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s ease;
}

.quiz-btn:hover:not(:disabled) {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.quiz-btn.primary {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: #fff;
}

.quiz-btn.primary:hover:not(:disabled) {
  background: var(--vp-c-brand-2);
  border-color: var(--vp-c-brand-2);
  color: #fff;
}

.quiz-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.quiz-btn.ghost {
  background: transparent;
  color: var(--vp-c-text-2);
}

.quiz-verdict {
  margin-left: 6px;
  font-size: 13px;
  font-weight: 600;
}

.quiz-verdict.ok {
  color: #18794e;
}

.dark .quiz-verdict.ok {
  color: #3dd68c;
}

.quiz-verdict.err {
  color: #b8272c;
}

.dark .quiz-verdict.err {
  color: #f66f81;
}

.quiz-hint {
  margin-top: 10px;
  padding: 9px 12px;
  border-radius: 8px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-text-1);
  font-size: 13px;
  line-height: 1.6;
}

.quiz-explain {
  margin-top: 12px;
  padding: 11px 14px;
  border-radius: 8px;
  border-left: 3px solid var(--vp-c-brand-1);
  background: var(--vp-c-bg);
  font-size: 13.5px;
  line-height: 1.7;
}

.quiz-answer-line {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-bottom: 4px;
}

.quiz-ans-chip {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  margin-right: 6px;
}

.quiz-explain-text {
  margin: 4px 0 0 !important;
  color: var(--vp-c-text-2);
}
</style>
