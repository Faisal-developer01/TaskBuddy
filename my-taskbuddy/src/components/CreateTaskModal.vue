<template>
  <Transition name="fade">
    <div 
      v-if="store.isModalOpen" 
      class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      role="dialog"
      aria-labelledby="modal-title"
      aria-modal="true"
    >
      <!-- Modal Content -->
      <div 
        class="relative bg-white w-full max-w-lg rounded-3xl shadow-2xl p-8 overflow-hidden transform transition-all border border-gray-100"
        tabindex="-1"
      >
        <div class="mb-8">
          <h2 id="modal-title" class="text-3xl font-bold text-gray-900 mb-2">
            {{ store.editingTask ? 'Edit Task' : 'Create New Task' }}
          </h2>
          <p class="text-sm text-gray-500 font-medium">
            {{ store.editingTask ? 'Update the specific details of this task.' : 'Enter the details of your new task to add it to your list.' }}
          </p>
        </div>

        <form @submit.prevent="handleSubmit" class="space-y-6">
          <!-- Title -->
          <div class="space-y-2">
            <label for="task-title" class="block text-sm font-bold text-gray-700">Task Title</label>
            <input 
              id="task-title"
              v-model="form.title"
              type="text" 
              placeholder="e.g., Weekly Report"
              class="input-field focus-ring"
              required
              aria-required="true"
            />
          </div>

          <!-- Description -->
          <div class="space-y-2">
            <label for="task-desc" class="block text-sm font-bold text-gray-700">Full Description</label>
            <textarea 
              id="task-desc"
              v-model="form.description"
              placeholder="Provide more context about this task..."
              class="input-field min-h-[120px] resize-none focus-ring"
              required
              aria-required="true"
            ></textarea>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Category -->
            <div class="space-y-2">
              <label for="task-category" class="block text-sm font-bold text-gray-700">Categorization</label>
              <div class="relative">
                <select 
                  id="task-category"
                  v-model="form.category"
                  class="input-field cursor-pointer appearance-none pr-10 focus-ring"
                  aria-required="true"
                >
                  <option v-for="cat in store.categories" :key="cat" :value="cat">{{ cat }}</option>
                </select>
                <svg class="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            <!-- Priority -->
            <div class="space-y-2">
              <label for="task-priority" class="block text-sm font-bold text-gray-700">Urgency Level</label>
              <div class="relative">
                <select 
                  id="task-priority"
                  v-model="form.priority"
                  class="input-field cursor-pointer appearance-none pr-10 focus-ring"
                  aria-required="true"
                >
                  <option value="LOW">Low Priority</option>
                  <option value="MEDIUM">Medium Priority</option>
                  <option value="HIGH">High Priority</option>
                </select>
                <svg class="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Due Date -->
            <div class="space-y-2">
              <label for="task-date" class="block text-sm font-bold text-gray-700">Target Date</label>
              <input 
                id="task-date"
                v-model="form.dueDate"
                type="date" 
                class="input-field cursor-pointer focus-ring"
                required
                aria-required="true"
              />
            </div>
            
            <!-- Status (only when editing) -->
            <div v-if="store.editingTask" class="space-y-2">
              <label for="task-status" class="block text-sm font-bold text-gray-700">Workflow Status</label>
              <div class="relative">
                <select 
                  id="task-status"
                  v-model="form.status"
                  class="input-field cursor-pointer appearance-none pr-10 focus-ring"
                >
                  <option value="To Do">To Do</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
                <svg class="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          <!-- Actions -->
          <div class="flex items-center justify-end gap-3 mt-12">
            <button 
              type="button" 
              @click="store.toggleModal"
              class="px-8 py-3.5 text-sm font-bold text-gray-600 hover:bg-gray-50 rounded-xl transition-colors border border-gray-100 focus-ring"
              aria-label="Cancel and discard changes"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              class="btn-primary py-3.5 px-10 shadow-lg shadow-black/10 focus-ring"
              :aria-label="store.editingTask ? 'Save changes to this task' : 'Add this task to your workspace'"
            >
              {{ store.editingTask ? 'Save Changes' : 'Create Task' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { reactive, watchEffect, onMounted } from 'vue'
import { useTaskStore } from '../stores/taskStore'

const store = useTaskStore()

const form = reactive({
  title: '',
  description: '',
  priority: 'MEDIUM',
  category: 'Work',
  dueDate: '',
  status: 'To Do'
})

watchEffect(() => {
  if (store.editingTask) {
    form.title = store.editingTask.title
    form.description = store.editingTask.description
    form.priority = store.editingTask.priority
    form.category = store.editingTask.category
    form.dueDate = store.editingTask.dueDate
    form.status = store.editingTask.status
  } else {
    form.title = ''
    form.description = ''
    form.priority = 'MEDIUM'
    form.category = 'Work'
    form.dueDate = ''
    form.status = 'To Do'
  }
})

const handleSubmit = () => {
  const taskData = {
    title: form.title,
    description: form.description,
    priority: form.priority,
    category: form.category,
    dueDate: form.dueDate,
    status: form.status
  }

  if (store.editingTask) {
    store.updateTask({ ...taskData, id: store.editingTask.id })
  } else {
    store.addTask(taskData)
  }
}
</script>
