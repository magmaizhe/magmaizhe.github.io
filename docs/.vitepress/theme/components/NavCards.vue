<script setup lang="ts">
import { withBase } from 'vitepress'

export interface NavCardItem {
  title: string
  desc: string
  link: string
  badge?: string
}

defineProps<{
  items: NavCardItem[]
}>()

function resolveLink(link: string): string {
  return /^https?:\/\//i.test(link) ? link : withBase(link)
}
</script>

<template>
  <div class="subject-grid">
    <a
      v-for="item in items"
      :key="item.link"
      class="subject-card"
      :href="resolveLink(item.link)"
    >
      <div class="subject-card-head">
        <h3>{{ item.title }}</h3>
        <span v-if="item.badge" class="subject-card-badge">{{ item.badge }}</span>
      </div>
      <p>{{ item.desc }}</p>
    </a>
  </div>
</template>

<style scoped>
.subject-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 6px;
}

.subject-card-head h3 {
  margin: 0 !important;
}

.subject-card-badge {
  flex-shrink: 0;
  font-size: 11px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 999px;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}
</style>
