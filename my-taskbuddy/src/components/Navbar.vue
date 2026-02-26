<template>
  <nav class="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-gray-100 transition-all duration-300" role="banner">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-20">
        <!-- Logo -->
        <div class="flex items-center gap-3">
          <div class="bg-black text-white p-2 rounded-xl flex items-center justify-center w-10 h-10 font-bold text-2xl shadow-lg shadow-black/10" aria-hidden="true">
            T
          </div>
          <router-link to="/" class="text-2xl font-black tracking-tighter text-gray-900 focus-ring rounded-lg px-2 py-1">
            Task-Buddy
          </router-link>
        </div>

        <!-- Navigation Links (WCAG: clear contrast and focus states) -->
        <div class="hidden md:flex items-center gap-10">
          <a href="#features" class="text-sm font-bold text-gray-500 hover:text-black transition-colors focus-ring rounded-lg px-2">Features</a>
          <a href="#about" class="text-sm font-bold text-gray-500 hover:text-black transition-colors focus-ring rounded-lg px-2">About Us</a>
          <router-link 
            to="/login" 
            class="bg-black text-white px-8 py-3 rounded-xl text-sm font-bold hover:bg-gray-800 transition-all shadow-xl shadow-black/10 active:scale-95 focus-ring"
          >
            Sign In
          </router-link>
        </div>

        <!-- Mobile Menu (Keeping it simple for now, but adding high visibility icon) -->
        <div class="md:hidden">
          <button class="p-2 text-gray-900 focus-ring rounded-lg" aria-label="Toggle navigation menu">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
</script>
