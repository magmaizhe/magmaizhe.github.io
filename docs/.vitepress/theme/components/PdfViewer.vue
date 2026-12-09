<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'

const props = withDefaults(
  defineProps<{
    src: string
    title?: string
    height?: string
  }>(),
  {
    title: 'PDF 资料预览',
    height: '640px'
  }
)

const isExternal = computed(() => /^https?:\/\//i.test(props.src))
const resolvedSrc = computed(() => (isExternal.value ? props.src : withBase(props.src)))
</script>

<template>
  <div class="study-pdf-viewer">
    <div class="study-pdf-toolbar">
      <span class="study-pdf-title">{{ title }}</span>
      <div class="study-pdf-links">
        <a :href="resolvedSrc" target="_blank" rel="noopener noreferrer">新窗口打开</a>
        <a v-if="!isExternal" :href="resolvedSrc" download>下载 PDF</a>
      </div>
    </div>
    <iframe
      class="study-pdf-frame"
      :src="resolvedSrc"
      :title="title"
      :style="{ height }"
    />
  </div>
</template>

<style scoped>
.study-pdf-viewer {
  margin: 16px 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  overflow: hidden;
  background: var(--vp-c-bg-soft);
}

.study-pdf-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 14px;
  border-bottom: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-elv);
}

.study-pdf-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.study-pdf-links {
  display: flex;
  gap: 12px;
  font-size: 12px;
}

.study-pdf-links a {
  color: var(--vp-c-brand-1);
  text-decoration: none;
  font-weight: 500;
}

.study-pdf-links a:hover {
  text-decoration: underline;
}

.study-pdf-frame {
  display: block;
  width: 100%;
  border: 0;
  background: #fff;
}
</style>
