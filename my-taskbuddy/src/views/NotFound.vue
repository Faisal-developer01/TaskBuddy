<template>
  <div class="min-h-[80vh] flex flex-col items-center justify-center text-center px-4 bg-white">
    <div class="w-72 h-72 mb-10 flex items-center justify-center bg-gray-50 rounded-full shadow-inner">
      <svg class="w-48 h-48 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.172 9.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    </div>
    <h1 class="text-9xl font-black text-gray-900 mb-6 tracking-tighter">404</h1>
    <h2 class="text-3xl font-bold text-gray-600 mb-10">Oops! We've lost this page.</h2>
    <p class="text-lg text-gray-500 max-w-md mb-12 font-medium leading-relaxed">
      The requested space doesn't exist. Let's get you back to your workspace where tasks are waiting.
    </p>
    <router-link 
      to="/dashboard" 
      class="btn-primary py-5 px-12 shadow-2xl shadow-black/20 text-lg focus-ring"
      aria-label="Return to your personal dashboard"
    >
      Return to Dashboard
    </router-link>
  </div>
</template>

<script setup>
</script>
