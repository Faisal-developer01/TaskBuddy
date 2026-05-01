<template>
  <div class="min-h-screen bg-white font-sans selection:bg-black selection:text-white transition-all duration-300">
    <!-- Skip Link for Accessibility (WCAG Requirement) -->
    <a 
      href="#main-content" 
      class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-[300] bg-black text-white px-6 py-3 rounded-lg shadow-xl outline-none ring-4 ring-black/20"
    >
      Skip to content
    </a>

    <Navbar v-if="!$route.meta.layout" />
    
    <div :class="{ 'min-h-screen relative': $route.meta.layout === 'dashboard' }" class="max-w-[1920px] mx-auto">
      <!-- Mobile Menu Toggle -->
      <button 
        v-if="$route.meta.layout === 'dashboard'"
        @click="store.isSidebarCollapsed = !store.isSidebarCollapsed"
        class="fixed bottom-6 right-6 z-[100] p-4 bg-black text-white rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all lg:hidden"
        :aria-label="store.isSidebarCollapsed ? 'Open menu' : 'Close menu'"
      >
        <component :is="store.isSidebarCollapsed ? Bars3Icon : XMarkIcon" class="w-6 h-6" />
      </button>

      <!-- Sidebar for Dashboard layouts -->
      <Sidebar v-if="$route.meta.layout === 'dashboard'" />
      
      <!-- Overlay for mobile when sidebar is open -->
      <div 
        v-if="$route.meta.layout === 'dashboard' && !store.isSidebarCollapsed" 
        @click="store.isSidebarCollapsed = true"
        class="fixed inset-0 bg-black/40 backdrop-blur-sm z-[45] lg:hidden"
      ></div>

      <main 
        id="main-content"
        :class="{ 
          'min-h-screen bg-gray-50/30 w-full transition-all duration-300': $route.meta.layout === 'dashboard',
          'lg:pl-64': $route.meta.layout === 'dashboard' && !store.isSidebarCollapsed 
        }"
        tabindex="-1"
      >
        <router-view v-slot="{ Component }">
          <transition name="page-fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </main>
    </div>

    <!-- Global Modals & Components -->
    <CreateTaskModal />
    <ShareTaskModal />
    <Notification />
  </div>
</template>

<script setup>
import Navbar from './components/Navbar.vue'
import Sidebar from './components/Sidebar.vue'
import CreateTaskModal from './components/CreateTaskModal.vue'
import ShareTaskModal from './components/ShareTaskModal.vue'
import Notification from './components/Notification.vue'
import { Bars3Icon, XMarkIcon } from '@heroicons/vue/24/outline'
import { useTaskStore } from './stores/taskStore'
import { onMounted } from 'vue'

const store = useTaskStore()

onMounted(() => {
  // Ensure sidebar starts collapsed on small screens
  if (window.innerWidth <= 1024) {
    store.isSidebarCollapsed = true
  }
})
</script>

<style>
/* Page Transitions */
.page-fade-enter-active,
.page-fade-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.page-fade-enter-from,
.page-fade-leave-to {
  opacity: 0;
  transform: translateY(4px);
}

/* Accessibility: Support for users who prefer reduced motion */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

/* Screen Reader Only Utility */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}
</style>
