<template>
  <div class="p-8 max-w-7xl mx-auto" role="main">
    <div class="mb-12">
      <h1 class="text-4xl font-bold text-gray-900 mb-2 tracking-tight">User Management</h1>
      <p class="text-gray-500 font-medium">Monitor and manage all user accounts in the system.</p>
    </div>

    <!-- Users Table -->
    <div class="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
      <table class="w-full text-left border-collapse">
        <thead>
          <tr class="bg-gray-50/50">
            <th class="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400">User</th>
            <th class="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400">Role</th>
            <th class="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400">Email</th>
            <th class="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400 text-right">Actions</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-50">
          <tr v-for="user in store.users" :key="user.id" class="hover:bg-gray-50/30 transition-colors group">
            <td class="px-6 py-5">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center font-bold text-xs ring-2 ring-white">
                  {{ user.avatar || user.username.substring(0, 1).toUpperCase() }}
                </div>
                <span class="font-bold text-gray-900">{{ user.username }}</span>
              </div>
            </td>
            <td class="px-6 py-5">
              <span 
                class="px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase border"
                :class="roleClasses(user.role)"
              >
                {{ user.role }}
              </span>
            </td>
            <td class="px-6 py-5 text-sm text-gray-500 font-medium">{{ user.email }}</td>
            <td class="px-6 py-5 text-right">
              <button 
                v-if="user.id !== store.user?.id"
                @click="confirmDelete(user)"
                class="p-2 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors focus-ring"
                aria-label="Delete User"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
      
      <!-- Empty State -->
      <div v-if="store.users.length === 0" class="py-20 text-center">
        <p class="text-gray-400 font-medium">No users found in the system.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useTaskStore } from '../stores/taskStore'

const store = useTaskStore()

onMounted(() => {
  store.fetchAllUsers()
})

const roleClasses = (role) => {
  switch (role) {
    case 'admin': return 'bg-purple-50 text-purple-600 border-purple-100'
    case 'manager': return 'bg-blue-50 text-blue-600 border-blue-100'
    default: return 'bg-gray-50 text-gray-500 border-gray-100'
  }
}

const confirmDelete = (user) => {
  if (confirm(`Are you sure you want to delete user "${user.username}"? This action cannot be undone.`)) {
    store.removeUser(user.id)
  }
}
</script>
