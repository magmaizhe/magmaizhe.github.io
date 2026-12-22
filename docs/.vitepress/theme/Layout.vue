<script setup lang="ts">
import { useData } from 'vitepress'
import DefaultTheme, { useSidebar } from 'vitepress/theme'
import { computed, onMounted, ref, watch } from 'vue'

const SIDEBAR_STORAGE_KEY = 'study-hub-sidebar-collapsed'
const NAV_STORAGE_KEY = 'study-hub-nav-collapsed'

const { frontmatter } = useData()
const { hasSidebar } = useSidebar()

const isHome = computed(() => frontmatter.value.layout === 'home')
const isSidebarCollapsed = ref(false)
const isNavCollapsed = ref(false)

function applySidebarState(collapsed: boolean) {
  if (typeof document === 'undefined') return
  document.documentElement.classList.toggle('sidebar-collapsed', collapsed)
}

function applyNavState(collapsed: boolean) {
  if (typeof document === 'undefined') return
  document.documentElement.classList.toggle('nav-collapsed', collapsed && !isHome.value)
}

function toggleSidebar() {
  isSidebarCollapsed.value = !isSidebarCollapsed.value
}

function toggleNav() {
  isNavCollapsed.value = !isNavCollapsed.value
}

onMounted(() => {
  try {
    isSidebarCollapsed.value = localStorage.getItem(SIDEBAR_STORAGE_KEY) === 'true'
    isNavCollapsed.value = localStorage.getItem(NAV_STORAGE_KEY) === 'true'
  } catch {
    isSidebarCollapsed.value = false
    isNavCollapsed.value = false
  }
  applySidebarState(isSidebarCollapsed.value)
  applyNavState(isNavCollapsed.value)
})

watch(isSidebarCollapsed, (val) => {
  applySidebarState(val)
  try {
    localStorage.setItem(SIDEBAR_STORAGE_KEY, String(val))
  } catch {
    // ignore storage errors
  }
})

watch([isNavCollapsed, isHome], ([val]) => {
  applyNavState(val)
  try {
    localStorage.setItem(NAV_STORAGE_KEY, String(val))
  } catch {
    // ignore storage errors
  }
})
</script>

<template>
  <DefaultTheme.Layout>
    <template #nav-bar-content-before>
      <div v-if="hasSidebar || !isHome" class="nav-layout-toggles">
        <button
          v-if="hasSidebar"
          type="button"
          class="sidebar-nav-toggle"
          :aria-label="isSidebarCollapsed ? '展开左侧目录' : '收起左侧目录'"
          :title="isSidebarCollapsed ? '展开左侧目录' : '收起左侧目录'"
          :aria-pressed="isSidebarCollapsed"
          @click="toggleSidebar"
        >
          <svg
            v-if="!isSidebarCollapsed"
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

        <button
          v-if="!isHome"
          type="button"
          class="nav-top-toggle"
          :aria-label="isNavCollapsed ? '展开顶部栏' : '收起顶部栏'"
          :title="isNavCollapsed ? '展开顶部栏' : '收起顶部栏'"
          :aria-pressed="isNavCollapsed"
          @click="toggleNav"
        >
          <svg
            v-if="!isNavCollapsed"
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
            <path d="M3 9h18" />
            <path d="m9 16 3-3 3 3" />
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
            <path d="M3 9h18" />
            <path d="m9 14 3 3 3-3" />
          </svg>
        </button>
      </div>
    </template>

    <template #layout-bottom>
      <button
        v-if="hasSidebar"
        type="button"
        class="sidebar-edge-toggle"
        :class="{ collapsed: isSidebarCollapsed }"
        :aria-label="isSidebarCollapsed ? '展开左侧目录' : '收起左侧目录'"
        :title="isSidebarCollapsed ? '展开左侧目录' : '收起左侧目录'"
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
          <path v-if="!isSidebarCollapsed" d="m15 18-6-6 6-6" />
          <path v-else d="m9 18 6-6-6-6" />
        </svg>
      </button>

      <button
        v-if="!isHome"
        type="button"
        class="top-edge-toggle"
        :class="{
          collapsed: isNavCollapsed,
          'with-sidebar': hasSidebar && !isSidebarCollapsed
        }"
        :aria-label="isNavCollapsed ? '展开顶部栏' : '收起顶部栏'"
        :title="isNavCollapsed ? '展开顶部栏' : '收起顶部栏'"
        @click="toggleNav"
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
          <path v-if="!isNavCollapsed" d="m18 15-6-6-6 6" />
          <path v-else d="m6 9 6 6 6-6" />
        </svg>
      </button>
    </template>
  </DefaultTheme.Layout>
</template>
