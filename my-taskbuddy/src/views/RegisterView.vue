<template>
  <div class="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-20 bg-gray-50/50">
    <div class="max-w-md w-full">
      <div class="text-center mb-10">
        <h2 class="text-5xl font-extrabold text-gray-900 tracking-tighter mb-4">Join Task-Buddy</h2>
        <p class="text-gray-500 font-medium">Create your workspace and start managing today.</p>
      </div>
      
      <form @submit.prevent="handleRegister" class="bg-white p-10 rounded-3xl border border-gray-100 shadow-2xl shadow-gray-100/50 space-y-8">
        <div class="space-y-5">
          <div class="space-y-2">
            <label for="username" class="block text-sm font-bold text-gray-700">Display Username</label>
            <input 
              id="username" 
              v-model="form.username"
              type="text" 
              placeholder="e.g., johndoe"
              class="input-field focus-ring"
              required
              aria-required="true"
            />
          </div>
          <div class="space-y-2">
            <label for="email" class="block text-sm font-bold text-gray-700">Email Address</label>
            <input 
              id="email" 
              v-model="form.email"
              type="email" 
              placeholder="e.g., name@example.com"
              class="input-field focus-ring"
              required
              aria-required="true"
            />
          </div>
          <div class="space-y-2">
            <label for="password" class="block text-sm font-bold text-gray-700">Security Password</label>
            <input 
              id="password" 
              v-model="form.password"
              type="password" 
              placeholder="••••••••"
              class="input-field focus-ring"
              required
              aria-required="true"
            />
          </div>
          
          <!-- Role Selection (Accessibility Optimized) -->
          <div class="pt-2">
            <span class="block text-sm font-bold text-gray-700 mb-4">Choose your Workspace Role</span>
            <div class="flex gap-4" role="radiogroup" aria-label="Account Role">
              <label class="flex-1 cursor-pointer group outline-none">
                <input type="radio" v-model="form.role" value="member" class="sr-only" />
                <div 
                  class="p-4 text-center rounded-2xl border transition-all text-[10px] font-black uppercase tracking-widest"
                  :class="form.role === 'member' ? 'bg-black text-white border-black shadow-lg' : 'bg-white text-gray-400 border-gray-100 hover:border-gray-200'"
                >
                  Member
                </div>
              </label>
              <label class="flex-1 cursor-pointer group outline-none">
                <input type="radio" v-model="form.role" value="manager" class="sr-only" />
                <div 
                  class="p-4 text-center rounded-2xl border transition-all text-[10px] font-black uppercase tracking-widest"
                  :class="form.role === 'manager' ? 'bg-black text-white border-black shadow-lg' : 'bg-white text-gray-400 border-gray-100 hover:border-gray-200'"
                >
                  Manager
                </div>
              </label>
              <label class="flex-1 cursor-pointer group outline-none">
                <input type="radio" v-model="form.role" value="admin" class="sr-only" />
                <div 
                  class="p-4 text-center rounded-2xl border transition-all text-[10px] font-black uppercase tracking-widest"
                  :class="form.role === 'admin' ? 'bg-black text-white border-black shadow-lg' : 'bg-white text-gray-400 border-gray-100 hover:border-gray-200'"
                >
                  Admin
                </div>
              </label>
            </div>
          </div>
        </div>

        <div v-if="error" class="p-4 bg-red-50 border border-red-100 rounded-xl flex gap-3 items-center" role="alert">
           <svg class="w-5 h-5 text-red-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
             <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
           </svg>
           <p class="text-sm font-bold text-red-600">{{ error }}</p>
        </div>

        <button type="submit" class="w-full btn-primary py-4 shadow-xl shadow-black/10 focus-ring">
          Create Account
        </button>
      </form>

      <div class="text-center mt-10">
        <p class="text-sm text-gray-600 font-medium">
          Already have an account? 
          <router-link to="/login" class="font-bold text-black border-b-2 border-black pb-0.5 hover:opacity-60 transition-opacity focus-ring rounded">Sign In</router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useTaskStore } from '../stores/taskStore'

const router = useRouter()
const store = useTaskStore()
const error = ref('')

const form = reactive({
  username: '',
  email: '',
  password: '',
  role: 'member'
})

const handleRegister = async () => {
  const result = await store.register({
    username: form.username,
    email: form.email,
    password: form.password,
    role: form.role
  })

  if (result.success) {
    router.push('/login')
  } else {
    error.value = result.message
  }
}
</script>
