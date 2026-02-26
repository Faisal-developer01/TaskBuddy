<template>
  <div 
    class="p-8 rounded-2xl border bg-white transition-all relative group"
    :class="[
      task.isOverdue 
        ? 'border-red-100 shadow-md shadow-red-50/50' 
        : 'border-gray-100 shadow-sm shadow-gray-50/50 hover:shadow-xl hover:shadow-gray-100/50'
    ]"
    role="article"
    :aria-labelledby="'task-title-' + task.id"
  >
    <!-- Overdue Reminder Label (WCAG/Accessibility) -->
    <div v-if="task.isOverdue" class="absolute -top-3 left-6 px-4 py-1.5 bg-red-500 text-white rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg animate-bounce">
      Overdue Reminder
    </div>

    <!-- Priority & Category -->
    <div class="flex items-center justify-between mb-6">
      <div class="flex gap-2">
        <span 
          class="px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase border"
          :class="priorityClasses"
        >
          {{ task.priority }}
        </span>
        <span class="px-3 py-1 rounded-full bg-gray-50 text-[10px] font-bold text-gray-500 tracking-widest uppercase border border-gray-100">
          {{ task.category }}
        </span>
      </div>
      
      <!-- Actions (Restricted by Role/Permission) -->
      <div class="flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
        <button 
          v-if="canEdit"
          @click="store.toggleShareModal(task.id)"
          class="p-2 text-gray-400 hover:text-blue-500 rounded-lg hover:bg-blue-50 transition-colors focus-ring"
          title="Share Task"
          aria-label="Share task with others"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
          </svg>
        </button>
        <button 
          v-if="canEdit"
          @click="store.setEditingTask(task)"
          class="p-2 text-gray-400 hover:text-black rounded-lg hover:bg-gray-50 transition-colors focus-ring"
          title="Edit Task"
          aria-label="Edit task details"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
          </svg>
        </button>
        <button 
          v-if="isOwner"
          @click="store.deleteTask(task.id)"
          class="p-2 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors focus-ring"
          title="Delete Task"
          aria-label="Delete task forever"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Title & Desc -->
    <h3 :id="'task-title-' + task.id" class="text-2xl font-bold text-gray-900 mb-2 truncate group-hover:text-black">{{ task.title }}</h3>
    <p class="text-gray-500 mb-8 leading-relaxed line-clamp-2 h-12">{{ task.description }}</p>
    
    <!-- Footer -->
    <div class="flex items-center justify-between gap-4">
      <div 
        class="flex items-center gap-2 text-xs font-semibold" 
        :class="task.isOverdue ? 'text-red-500' : 'text-gray-400'"
      >
         <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
         </svg>
         <span>{{ task.isOverdue ? 'Overdue: ' + task.dueDate : 'Due: ' + task.dueDate }}</span>
      </div>
      
      <select 
        :value="task.status"
        @change="e => store.updateTaskStatus(task.id, e.target.value)"
        class="text-sm font-bold bg-white border border-gray-100 rounded-lg px-3 py-2 outline-none cursor-pointer hover:bg-gray-50 transition-colors focus-ring"
        aria-label="Change task status"
        :disabled="!canEdit"
      >
        <option value="To Do">To Do</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
      </select>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useTaskStore } from '../stores/taskStore'

const props = defineProps(['task'])
const store = useTaskStore()

const priorityClasses = computed(() => {
  switch (props.task.priority) {
    case 'HIGH': return 'bg-red-50 text-red-600 border-red-100'
    case 'MEDIUM': return 'bg-orange-50 text-orange-600 border-orange-100'
    case 'LOW': return 'bg-blue-50 text-blue-600 border-blue-100'
    default: return 'bg-gray-50 text-gray-600 border-gray-100'
  }
})

// RBAC & Permission Checks
const isOwner = computed(() => props.task.ownerId === store.user?.id)

const canEdit = computed(() => {
  if (isOwner.value) return true
  const share = props.task.sharedWith?.find(s => s.userId === store.user?.id)
  return share?.permission === 'edit'
})
</script>
