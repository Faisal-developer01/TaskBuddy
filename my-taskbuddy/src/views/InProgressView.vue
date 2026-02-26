<template>
  <div class="p-8 max-w-7xl mx-auto" role="main">
    <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
      <div>
        <h1 class="text-4xl font-bold text-gray-900 mb-2 tracking-tight">Active Tasks</h1>
        <p class="text-gray-500 font-medium">Keep moving! Here are the tasks you're currently working on.</p>
      </div>
      <button 
        @click="store.toggleModal"
        class="btn-primary flex items-center gap-3 shadow-lg shadow-black/10 focus-ring"
        aria-label="Create a new active task"
      >
        <span class="text-xl" aria-hidden="true">+</span> Create Task
      </button>
    </div>

    <!-- Content -->
    <div v-if="filteredTasks.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <TaskCard v-for="task in filteredTasks" :key="task.id" :task="task" />
    </div>

    <!-- Empty State -->
    <div v-else class="py-32 border-2 border-dashed border-gray-100 rounded-3xl flex flex-col items-center justify-center text-center bg-gray-50/20">
      <div class="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mb-8 text-gray-300 shadow-sm">
        <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
      </div>
      <h3 class="text-2xl font-bold text-gray-900 mb-2">No active tasks</h3>
      <p class="text-gray-500 mb-10 max-w-xs px-4">You don't have anything "In Progress" at the moment. Move a task from To-Do to get started.</p>
      <router-link 
        to="/todo"
        class="btn-secondary px-10 py-3.5 focus-ring"
      >
        Go to To-Do List
      </router-link>
    </div>

    <p class="text-center text-gray-400 text-xs mt-16 font-medium italic" aria-hidden="true">
      Double-click any task to share it with your team.
    </p>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useTaskStore } from '../stores/taskStore'
import TaskCard from '../components/TaskCard.vue'

const store = useTaskStore()

const filteredTasks = computed(() => {
  return store.visibleTasks.filter(t => t.status === 'In Progress')
})
</script>
