<script setup lang="ts">
import DefaultTheme, { useSidebar } from 'vitepress/theme'
import { onMounted, ref, watch } from 'vue'

const STORAGE_KEY = 'study-hub-sidebar-collapsed'
const { hasSidebar } = useSidebar()
const isCollapsed = ref(false)

function applyState(collapsed: boolean) {
  if (typeof document === 'undefined') return
  document.documentElement.classList.toggle('sidebar-collapsed', collapsed)
}

function toggleSidebar() {
  isCollapsed.value = !isCollapsed.value
}

onMounted(() => {
  try {
    isCollapsed.value = localStorage.getItem(STORAGE_KEY) === 'true'
  } catch {
    isCollapsed.value = false
  }
  applyState(isCollapsed.value)
})

watch(isCollapsed, (val) => {
  applyState(val)
  try {
    localStorage.setItem(STORAGE_KEY, String(val))
  } catch {
    // ignore storage quota / privacy mode errors
  }
})
</script>

<template>
  <DefaultTheme.Layout>
    <template #nav-bar-content-before>
      <button
        v-if="hasSidebar"
        type="button"
        class="sidebar-nav-toggle"
        :aria-label="isCollapsed ? '展开左侧目录' : '收起左侧目录'"
        :title="isCollapsed ? '展开左侧目录' : '收起左侧目录'"
        :aria-pressed="isCollapsed"
        @click="toggleSidebar"
      >
        <svg
          v-if="!isCollapsed"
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
          <rect width="18" height="18" x="3" y="3" rx="2" />
          <path d="M9 3v18" />
          <path d="m16 15-3-3 3-3" />
        </svg>
        <svg
          v-else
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
          <rect width="18" height="18" x="3" y="3" rx="2" />
          <path d="M9 3v18" />
          <path d="m14 9 3 3-3 3" />
        </svg>
      </button>
    </template>

    <template #layout-bottom>
      <button
        v-if="hasSidebar"
        type="button"
        class="sidebar-edge-toggle"
        :class="{ collapsed: isCollapsed }"
        :aria-label="isCollapsed ? '展开左侧目录' : '收起左侧目录'"
        :title="isCollapsed ? '展开左侧目录' : '收起左侧目录'"
        @click="toggleSidebar"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.4"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path v-if="!isCollapsed" d="m15 18-6-6 6-6" />
          <path v-else d="m9 18 6-6-6-6" />
        </svg>
      </button>
    </template>
  </DefaultTheme.Layout>
</template>
