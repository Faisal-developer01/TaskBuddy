<template>
  <div class="p-8 max-w-4xl mx-auto" role="main">
    <div class="mb-12">
      <h1 class="text-4xl font-bold text-gray-900 mb-2 tracking-tight">Your Profile</h1>
      <p class="text-gray-500 font-medium">Manage your account settings and personal preferences.</p>
    </div>

    <div class="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-gray-100/50 overflow-hidden">
      <!-- Header/Avatar -->
      <div class="bg-gray-50 p-10 flex flex-col items-center border-b border-gray-100">
        <div class="w-24 h-24 bg-black text-white rounded-full flex items-center justify-center text-3xl font-bold mb-4 ring-8 ring-white shadow-lg" aria-hidden="true">
          {{ store.user?.avatar || '?' }}
        </div>
        <h2 class="text-2xl font-bold text-gray-900">{{ store.user?.username || 'Guest' }}</h2>
        <p class="text-xs font-black text-gray-400 uppercase tracking-widest">{{ store.user?.role || 'member' }}</p>
      </div>

      <div class="p-10 space-y-10">
        <!-- Personal Info -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div class="space-y-2">
            <label for="profile-name" class="block text-sm font-bold text-gray-700">Display Name</label>
            <input 
              id="profile-name"
              v-model="store.user.username"
              type="text" 
              class="input-field focus-ring"
              placeholder="Your name"
              aria-required="true"
            />
          </div>
          <div class="space-y-2">
            <label for="profile-email" class="block text-sm font-bold text-gray-700">Email Address</label>
            <input 
              id="profile-email"
              type="email" 
              :value="store.user?.email"
              class="input-field bg-gray-50 cursor-not-allowed text-gray-500"
              disabled
              aria-disabled="true"
            />
          </div>
        </div>

        <!-- Bio -->
        <div class="space-y-2">
          <label for="profile-bio" class="block text-sm font-bold text-gray-700">Bio</label>
          <textarea 
            id="profile-bio"
            v-model="store.user.bio"
            placeholder="Tell us about yourself..."
            class="input-field min-h-[120px] resize-none focus-ring"
          ></textarea>
        </div>

        <!-- Accessibility & Notifications (WCAG Reminder Support) -->
        <div class="pt-8 border-t border-gray-100">
          <h3 class="text-lg font-bold text-gray-900 mb-6">Application Preferences</h3>
          <div class="space-y-4">
            <!-- Email Toggle -->
            <div class="flex items-center justify-between p-5 rounded-2xl bg-gray-50 border border-gray-100 group">
              <div>
                <p class="text-sm font-bold text-gray-900">Overdue Reminders</p>
                <p class="text-xs text-gray-500 font-medium">Receive on-screen notifications for tasks that pass their due date.</p>
              </div>
              <button 
                @click="notificationsEnabled = !notificationsEnabled"
                class="w-14 h-7 rounded-full transition-all relative focus-ring"
                :class="notificationsEnabled ? 'bg-black' : 'bg-gray-200'"
                :aria-label="'Toggle overdue reminders' + (notificationsEnabled ? ' (Currently On)' : ' (Currently Off)')"
              >
                <div 
                  class="absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform shadow-sm"
                  :class="notificationsEnabled ? 'translate-x-7' : 'translate-x-0'"
                ></div>
              </button>
            </div>

            <!-- Accessibility Note -->
            <div class="p-5 rounded-2xl bg-blue-50/50 border border-blue-100 flex gap-4">
              <div class="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p class="text-sm font-bold text-blue-900">WCAG Optimized</p>
                <p class="text-xs text-blue-700 leading-relaxed font-medium">Your interface is optimized for high visibility and keyboard navigation. We support system-level screen readers out of the box.</p>
              </div>
            </div>
          </div>
        </div>

        <div class="flex justify-end pt-6">
          <button 
            @click="saveProfile"
            class="btn-primary py-3.5 px-12 shadow-xl shadow-black/10 focus-ring"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useTaskStore } from '../stores/taskStore'

const store = useTaskStore()
const notificationsEnabled = ref(true)

// Add bio to store state if not exists
if (store.user && store.user.bio === undefined) {
  store.user.bio = "Dedicated Task-Buddy user. Building productive habits every day!"
}

const saveProfile = async () => {
  const result = await store.updateProfile({
    username: store.user.username,
    bio: store.user.bio,
    avatar: store.user.avatar
  })
  
  if (result.success) {
    alert('Profile preferences updated successfully!')
  } else {
    alert('Failed to update profile: ' + result.message)
  }
}
</script>
