<template>
  <Transition name="fade">
    <div 
      v-if="store.isShareModalOpen" 
      class="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      role="dialog"
      aria-labelledby="share-title"
      aria-modal="true"
    >
      <div 
        class="relative bg-white w-full max-w-md rounded-3xl shadow-2xl p-8 border border-gray-100 transform transition-all"
        tabindex="-1"
      >
        <div class="mb-8">
          <h2 id="share-title" class="text-3xl font-bold text-gray-900 mb-2">Share Task</h2>
          <p class="text-sm text-gray-500 font-medium">Allow other workspace members to view or edit this task.</p>
        </div>

        <div class="space-y-8">
          <!-- User Selection -->
          <div class="space-y-4">
            <label class="block text-sm font-bold text-gray-700">Select Collaborator</label>
            <div 
              class="space-y-2 max-h-56 overflow-y-auto pr-2 custom-scrollbar"
              role="listbox"
              aria-label="List of available team members"
            >
              <div 
                v-for="user in collaborators" 
                :key="user.id"
                role="option"
                :aria-selected="selectedUser === user.id"
                class="flex items-center justify-between p-4 rounded-2xl border transition-all cursor-pointer focus-ring"
                @click="selectedUser = user.id"
                @keydown.enter="selectedUser = user.id"
                @keydown.space.prevent="selectedUser = user.id"
                tabindex="0"
                :class="[
                  selectedUser === user.id 
                    ? 'border-black bg-gray-50 ring-2 ring-black/5' 
                    : 'border-gray-50 hover:bg-gray-50 hover:border-gray-200'
                ]"
              >
                <div class="flex items-center gap-4">
                  <div class="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center text-sm font-bold" aria-hidden="true">
                    {{ user.avatar }}
                  </div>
                  <div>
                    <p class="text-sm font-bold text-gray-900">{{ user.username }}</p>
                    <p class="text-xs text-gray-500 font-medium">{{ user.email }}</p>
                  </div>
                </div>
                <div v-if="selectedUser === user.id" class="w-6 h-6 rounded-full bg-black flex items-center justify-center shadow-lg">
                  <svg class="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <!-- Permissions -->
          <div class="space-y-4">
            <span class="block text-sm font-bold text-gray-700">Access Permissions</span>
            <div class="flex gap-4" role="radiogroup" aria-label="Permission level">
              <label class="flex-1 cursor-pointer group outline-none">
                <input type="radio" v-model="permission" value="view" class="sr-only" aria-label="View only permission" />
                <div 
                  class="p-5 rounded-2xl border text-center transition-all group-hover:border-gray-200 group-focus-within:ring-4 group-focus-within:ring-black/5"
                  :class="permission === 'view' ? 'border-black bg-gray-50 ring-2 ring-black/5' : 'border-gray-100'"
                >
                  <p class="text-xs font-black uppercase tracking-widest" :class="permission === 'view' ? 'text-black' : 'text-gray-400'">Viewer</p>
                  <p class="text-[10px] text-gray-500 mt-1">Read-only access</p>
                </div>
              </label>
              <label class="flex-1 cursor-pointer group outline-none">
                <input type="radio" v-model="permission" value="edit" class="sr-only" aria-label="Full edit permission" />
                <div 
                  class="p-5 rounded-2xl border text-center transition-all group-hover:border-gray-200 group-focus-within:ring-4 group-focus-within:ring-black/5"
                  :class="permission === 'edit' ? 'border-black bg-gray-50 ring-2 ring-black/5' : 'border-gray-100'"
                >
                  <p class="text-xs font-black uppercase tracking-widest" :class="permission === 'edit' ? 'text-black' : 'text-gray-400'">Editor</p>
                  <p class="text-[10px] text-gray-500 mt-1">Full control over task</p>
                </div>
              </label>
            </div>
          </div>

          <!-- Final Actions -->
          <div class="flex items-center justify-end gap-3 pt-4">
            <button 
              @click="store.toggleShareModal()"
              class="px-8 py-3.5 text-sm font-bold text-gray-600 hover:bg-gray-50 rounded-xl transition-colors focus-ring"
              aria-label="Close share modal without saving"
            >
              Cancel
            </button>
            <button 
              @click="handleShare"
              class="btn-primary py-3.5 px-10 shadow-lg shadow-black/10 focus-ring"
              :disabled="!selectedUser"
              :class="{ 'opacity-50 cursor-not-allowed': !selectedUser }"
              :aria-label="selectedUser ? 'Confirm sharing with collaborator' : 'Please select a collaborator first'"
            >
              Share Access
            </button>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useTaskStore } from '../stores/taskStore'

const store = useTaskStore()
const selectedUser = ref(null)
const permission = ref('view')

const collaborators = computed(() => {
  // Return all accounts except the current user
  return store.accounts.filter(acc => acc.id !== store.user?.id)
})

const handleShare = () => {
  if (selectedUser.value) {
    store.shareTask(selectedUser.value, permission.value)
    selectedUser.value = null
    permission.value = 'view'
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
  background: #E5E7EB;
  border-radius: 10px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: #D1D5DB;
}
</style>
