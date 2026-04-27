<template>
  <div class="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-20 bg-gray-50/50">
    <div class="max-w-md w-full">
      <div class="text-center mb-10">
        <h2 class="text-5xl font-extrabold text-gray-900 tracking-tighter mb-4">Welcome back</h2>
        <p class="text-gray-500 font-medium">Please enter your credentials to access your tasks.</p>
      </div>
      
      <form @submit.prevent="handleLogin" class="bg-white p-10 rounded-3xl border border-gray-100 shadow-2xl shadow-gray-100/50 space-y-8">
        <div class="space-y-5">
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
        </div>

        <div v-if="error" class="p-4 bg-red-50 border border-red-100 rounded-xl flex gap-3 items-center" role="alert">
           <svg class="w-5 h-5 text-red-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
             <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
           </svg>
           <p class="text-sm font-bold text-red-600">{{ error }}</p>
        </div>

        <button type="submit" class="w-full btn-primary py-4 shadow-xl shadow-black/10 focus-ring">
          Sign In to Workspace
        </button>
      </form>

      <div class="text-center mt-10">
        <p class="text-sm text-gray-600 font-medium">
          New to Task-Buddy? 
          <router-link to="/register" class="font-bold text-black border-b-2 border-black pb-0.5 hover:opacity-60 transition-opacity focus-ring rounded">Create an account</router-link>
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
  email: '',
  password: ''
})

const handleLogin = async () => {
  const result = await store.login(form.email, form.password)
  if (result.success) {
    router.push('/dashboard')
  } else {
    error.value = result.message
  }
}
</script>
