<template>
  <div class="p-8 max-w-7xl mx-auto" role="main">
    <!-- Stats Header (WCAG: aria-hidden because screen reader summary is provided below) -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12" aria-hidden="true">
      <div v-for="stat in stats" :key="stat.label" class="p-6 rounded-xl border border-gray-100 bg-white shadow-sm transition-all hover:shadow-md">
        <span class="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-4">{{ stat.label }}</span>
        <div class="flex items-end justify-between">
          <span class="text-4xl font-bold text-gray-900" :class="stat.class">{{ stat.value }}</span>
          <span class="text-xs text-gray-400 font-medium">{{ stat.sub }}</span>
        </div>
      </div>
    </div>

    <!-- Screen Reader Stats (WCAG Compliance) -->
    <div class="sr-only">
      Dashboard summary: {{ store.todayTasksCount }} tasks due today, {{ store.upcomingTasksCount }} upcoming, {{ store.overdueTasksCount }} overdue, and your completion rate is {{ store.completionPercentage }}%.
    </div>

    <!-- Main Content Header -->
    <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-10">
      <div>
        <h1 class="text-4xl font-bold text-gray-900 mb-2 tracking-tight">Dashboard Overview</h1>
        <p class="text-gray-500 font-medium">Manage and monitor your productivity for this week.</p>
      </div>
      
      <div class="flex flex-wrap items-center gap-3">
        <!-- Search Bar -->
        <div class="relative min-w-[300px]">
          <svg class="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input 
            v-model="searchQuery"
            type="text" 
            placeholder="Search tasks..." 
            class="input-field pl-12 py-3.5 bg-gray-50/50 border-gray-100 focus:bg-white focus-ring transition-all"
            aria-label="Search your tasks by title or description"
          />
        </div>

        <!-- Filter -->
        <div class="relative">
          <select 
            v-model="selectedCategory"
            class="input-field w-auto px-6 pr-10 py-3.5 bg-gray-50/50 border-gray-100 cursor-pointer text-sm font-bold appearance-none transition-all focus-ring"
            aria-label="Filter tasks by category"
          >
            <option value="All">All Categories</option>
            <option v-for="cat in store.categories" :key="cat" :value="cat">{{ cat }}</option>
          </select>
          <!-- Custom Arrow for Select -->
          <svg class="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>

        <button 
          v-if="hasCompletedTasks"
          @click="store.clearCompleted"
          class="px-5 py-3.5 text-sm font-bold text-red-500 hover:bg-red-50 rounded-xl transition-all border border-transparent hover:border-red-100 flex items-center gap-2 focus-ring"
          aria-label="Remove all completed tasks from the list"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
          Clear Completed
        </button>

        <button 
          @click="store.toggleModal"
          class="btn-primary flex items-center gap-3 shadow-xl shadow-black/10 focus-ring"
          aria-label="Create a new task"
        >
          <span class="text-xl" aria-hidden="true">+</span> Create Task
        </button>
      </div>
    </div>

    <!-- Tasks Grid -->
    <div v-if="filteredTasks.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <TaskCard v-for="task in filteredTasks" :key="task.id" :task="task" />
    </div>

    <!-- Empty State -->
    <div v-else class="text-center py-32 bg-gray-50/50 rounded-3xl border-2 border-dashed border-gray-200">
      <div class="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mx-auto mb-8 text-gray-200 shadow-sm">
        <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
      <h3 class="text-2xl font-bold text-gray-900 mb-2">No matching tasks found</h3>
      <p class="text-gray-500 max-w-xs mx-auto mb-10">Try adjusting your search query or category filters to find what you're looking for.</p>
      <button 
        @click="searchQuery = ''; selectedCategory = 'All'"
        class="text-sm font-bold text-black border-b-2 border-black pb-1 hover:opacity-60 transition-opacity"
      >
        Reset Filters
      </button>
    </div>

    <p class="text-center text-gray-400 text-xs mt-16 font-medium italic" aria-hidden="true">
      💡 Pro tip: Double-click a card to quickly share it with team members.
    </p>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useTaskStore } from '../stores/taskStore'
import TaskCard from '../components/TaskCard.vue'

const store = useTaskStore()

onMounted(() => {
  store.fetchTasks()
})

const searchQuery = ref('')
const selectedCategory = ref('All')

const filteredTasks = computed(() => {
  return store.visibleTasks.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.value.toLowerCase()) || 
                         t.description.toLowerCase().includes(searchQuery.value.toLowerCase())
    const matchesCategory = selectedCategory.value === 'All' || t.category === selectedCategory.value
    return matchesSearch && matchesCategory
  })
})

const hasCompletedTasks = computed(() => store.tasks.some(t => t.status === 'Completed'))

const stats = computed(() => [
  { label: "Today's Tasks", value: store.todayTasksCount, sub: 'Due Today', class: '' },
  { label: 'Upcoming', value: store.upcomingTasksCount, sub: 'Scheduled', class: '' },
  { label: 'Overdue', value: store.overdueTasksCount, sub: 'Action Required', class: 'text-red-500' },
  { label: 'Completion', value: store.completionPercentage + '%', sub: 'Project Progress', class: 'text-blue-600' }
])
</script>
