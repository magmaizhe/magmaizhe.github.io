<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'

const props = withDefaults(
  defineProps<{
    title: string
    href: string
    desc?: string
    type?: 'pdf' | 'ppt' | 'doc' | 'zip' | 'img' | 'code' | 'link' | 'file'
    size?: string
    tag?: string
    download?: boolean
  }>(),
  {
    desc: '',
    type: 'file',
    size: '',
    tag: '',
    download: false
  }
)

const isExternal = computed(() => /^https?:\/\//i.test(props.href))
const resolvedHref = computed(() => (isExternal.value ? props.href : withBase(props.href)))

const badgeMap: Record<string, { label: string; color: string }> = {
  pdf: { label: 'PDF', color: '#e03131' },
  ppt: { label: 'PPT', color: '#d9480f' },
  doc: { label: 'DOC', color: '#1971c2' },
  zip: { label: 'ZIP', color: '#5f3dc4' },
  img: { label: 'IMG', color: '#0ca678' },
  code: { label: 'CODE', color: '#3b5bdb' },
  link: { label: 'WEB', color: '#0b7285' },
  file: { label: 'FILE', color: '#495057' }
}

const badge = computed(() => badgeMap[props.type] || badgeMap.file)
const canPreview = computed(() => ['pdf', 'img', 'link'].includes(props.type) || isExternal.value)
</script>

<template>
  <div class="study-file-card">
    <div class="study-file-badge" :style="{ '--badge-color': badge.color }">
      {{ badge.label }}
    </div>
    <div class="study-file-body">
      <div class="study-file-title-row">
        <a
          class="study-file-title"
          :href="resolvedHref"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ title }}
        </a>
        <span v-if="tag" class="study-file-tag">{{ tag }}</span>
        <span v-if="size" class="study-file-size">{{ size }}</span>
      </div>
      <p v-if="desc" class="study-file-desc">{{ desc }}</p>
    </div>
    <div class="study-file-actions">
      <a
        v-if="canPreview"
        class="study-file-btn primary"
        :href="resolvedHref"
        target="_blank"
        rel="noopener noreferrer"
      >
        {{ isExternal ? '访问' : '预览' }}
      </a>
      <a
        v-if="!isExternal"
        class="study-file-btn"
        :href="resolvedHref"
        :download="download || true"
      >
        下载
      </a>
    </div>
  </div>
</template>

<style scoped>
.study-file-card {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 16px;
  margin: 12px 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  transition: border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
}

.study-file-card:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-1px);
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.06);
}

.study-file-badge {
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: #fff;
  background: var(--badge-color);
}

.study-file-body {
  flex: 1;
  min-width: 0;
}

.study-file-title-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.study-file-title {
  font-weight: 600;
  font-size: 15px;
  color: var(--vp-c-text-1);
  text-decoration: none;
  word-break: break-word;
}

.study-file-title:hover {
  color: var(--vp-c-brand-1);
}

.study-file-tag {
  font-size: 11px;
  padding: 1px 7px;
  border-radius: 999px;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  font-weight: 500;
}

.study-file-size {
  font-size: 12px;
  color: var(--vp-c-text-3);
}

.study-file-desc {
  margin: 4px 0 0;
  font-size: 13px;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}

.study-file-actions {
  display: flex;
  flex-shrink: 0;
  gap: 8px;
}

.study-file-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 6px 12px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 500;
  text-decoration: none !important;
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg);
  transition: all 0.15s ease;
}

.study-file-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.study-file-btn.primary {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: #fff;
}

.study-file-btn.primary:hover {
  background: var(--vp-c-brand-2);
  border-color: var(--vp-c-brand-2);
  color: #fff;
}

@media (max-width: 640px) {
  .study-file-card {
    flex-direction: column;
    align-items: flex-start;
  }

  .study-file-actions {
    width: 100%;
  }
}
</style>
