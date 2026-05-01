<template>
  <aside 
    class="w-64 border-r border-gray-100 h-screen sticky top-0 bg-white flex flex-col p-6 shadow-sm transition-all duration-300 z-50"
    :class="{ 'sidebar-collapsed': store.isSidebarCollapsed }"
    role="navigation"
    aria-label="Sidebar Navigation"
  >
    <!-- Logo -->
    <div class="flex items-center gap-2 mb-12 shrink-0">
      <div class="bg-black text-white p-1.5 rounded-md flex items-center justify-center w-8 h-8 font-bold text-xl" aria-hidden="true">
        T
      </div>
      <span v-if="!store.isSidebarCollapsed" class="text-xl font-bold tracking-tight text-gray-900 transition-opacity duration-300">Task-Buddy</span>
    </div>

    <!-- Main Navigation area (Scrollable) -->
    <div class="flex-1 overflow-y-auto custom-scrollbar -mx-2 px-2">
      <nav class="space-y-1 mb-10">
        <span v-if="!store.isSidebarCollapsed" class="text-[10px] font-bold text-gray-400 tracking-widest uppercase mb-4 block px-4">Menu</span>
        <router-link 
          v-for="item in menuItems" 
          :key="item.name"
          :to="item.path"
          class="flex items-center px-4 py-3 text-sm font-bold rounded-xl transition-all focus-ring"
          :class="[
            $route.path === item.path 
              ? 'bg-black text-white shadow-lg shadow-black/10' 
              : 'text-gray-500 hover:bg-gray-50 hover:text-black'
          ]"
          :aria-current="$route.path === item.path ? 'page' : undefined"
          @click="closeOnMobile"
        >
          <span class="flex items-center gap-3">
             <component :is="item.icon" class="w-5 h-5" />
             <span v-if="!store.isSidebarCollapsed">{{ item.name }}</span>
          </span>
        </router-link>

        <!-- Admin specific tools -->
        <div v-if="store.user?.role === 'admin' && !store.isSidebarCollapsed" class="mt-8">
          <span class="text-[10px] font-bold text-gray-400 tracking-widest uppercase mb-4 block px-4">Admin Console</span>
          <router-link 
            to="/users"
            class="flex items-center px-4 py-3 text-sm font-bold rounded-xl transition-all focus-ring"
            :class="[
              $route.path === '/users' 
                ? 'bg-black text-white shadow-lg shadow-black/10' 
                : 'text-gray-500 hover:bg-gray-50 hover:text-black'
            ]"
            @click="closeOnMobile"
          >
            Manage Users
          </router-link>
        </div>
      </nav>
    </div>

    <!-- Account & Sign Out (Fixed bottom) -->
    <div class="shrink-0 pt-8 border-t border-gray-100 bg-white mt-auto">
      <div v-if="!store.isSidebarCollapsed" class="flex items-center gap-3 mb-4 p-2 rounded-xl bg-gray-50 border border-gray-100">
        <div class="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center font-bold ring-2 ring-white" aria-hidden="true">
          {{ store.user?.avatar || '?' }}
        </div>
        <div class="truncate">
          <span class="text-sm font-bold text-gray-900 block leading-none mb-1 truncate">{{ store.user?.username || 'User' }}</span>
          <span class="text-[10px] text-gray-400 uppercase font-black tracking-tighter">{{ store.user?.role || 'member' }}</span>
        </div>
      </div>
      
      <button 
        @click="handleLogout"
        class="w-full flex items-center justify-center gap-2 py-3.5 px-4 text-sm font-bold text-red-500 bg-red-50/50 hover:bg-red-50 rounded-xl transition-all border border-transparent hover:border-red-100 focus-ring"
        aria-label="Logout from account"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
        </svg>
        <span v-if="!store.isSidebarCollapsed">Sign Out</span>
      </button>
    </div>
  </aside>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useTaskStore } from '../stores/taskStore'
import { 
  Squares2X2Icon as DashboardIcon, 
  ListBulletIcon as TodoIcon, 
  ClockIcon as ProgressIcon, 
  CheckCircleIcon as DoneIcon, 
  UserCircleIcon as ProfileIcon 
} from '@heroicons/vue/24/outline'

const router = useRouter()
const store = useTaskStore()

const menuItems = [
  { name: 'Dashboard', path: '/dashboard', icon: DashboardIcon },
  { name: 'To Do', path: '/todo', icon: TodoIcon },
  { name: 'In Progress', path: '/progress', icon: ProgressIcon },
  { name: 'Completed', path: '/completed', icon: DoneIcon },
  { name: 'Profile', path: '/profile', icon: ProfileIcon }
]

const handleLogout = () => {
  store.logout()
  router.push('/')
}

const closeOnMobile = () => {
  if (window.innerWidth <= 768) {
    store.isSidebarCollapsed = true
  }
}
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(0,0,0,0.05);
  border-radius: 10px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: rgba(0,0,0,0.1);
}
</style>
