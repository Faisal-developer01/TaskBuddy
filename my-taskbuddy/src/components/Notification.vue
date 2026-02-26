<template>
  <div 
    class="fixed bottom-10 right-10 z-[200] space-y-4 max-w-sm w-full pt-10 px-4"
    role="status"
    aria-live="polite"
  >
    <!-- WCAG: Visually hidden descriptive text for screen readers -->
    <h2 class="sr-only">System Notifications</h2>
    
    <TransitionGroup name="notif-list">
      <div 
        v-for="note in notes" 
        :key="note.id"
        class="bg-white border-2 border-gray-100 shadow-2xl rounded-3xl p-6 flex items-start gap-5 transform transition-all group hover:scale-[1.02] focus-ring"
        tabindex="0"
      >
        <div 
          class="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-sm"
          :class="[
             note.type === 'reminder' ? 'bg-blue-500 text-white' : 'bg-green-500 text-white'
          ]"
        >
          <!-- Reminder Icon -->
          <svg v-if="note.type === 'reminder'" class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <!-- Success/Done Icon -->
          <svg v-else class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <div class="flex-1 pt-1">
          <p class="text-base font-black text-gray-900 mb-1 leading-tight">{{ note.title }}</p>
          <p class="text-xs text-gray-500 font-bold leading-relaxed">{{ note.message }}</p>
        </div>

        <button 
          @click="remove(note.id)"
          class="text-gray-300 hover:text-black transition-colors focus-ring p-1 rounded-lg"
          aria-label="Dismiss this notification"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const notes = ref([])

const add = (note) => {
  const id = Date.now()
  notes.value.push({ id, ...note })
  // Longer display time (8s) for users who need more time to read (WCAG Principle 2.2)
  setTimeout(() => remove(id), 8000)
}

const remove = (id) => {
  notes.value = notes.value.filter(n => n.id !== id)
}

// Mock an initial reminder to show the feature
onMounted(() => {
  setTimeout(() => {
    add({
      type: 'reminder',
      title: 'Task Reminder',
      message: 'One of your tasks is overdue. Check your dashboard for details.'
    })
  }, 5000)
})

defineExpose({ add })
</script>

<style scoped>
.notif-list-enter-active,
.notif-list-leave-active {
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}
.notif-list-enter-from {
  opacity: 0;
  transform: translateY(20px) scale(0.9);
}
.notif-list-leave-to {
  opacity: 0;
  transform: translateX(100px);
}

.focus-ring:focus-visible {
  outline: none;
  ring: 4px solid black;
  ring-offset: 2px;
}
</style>
