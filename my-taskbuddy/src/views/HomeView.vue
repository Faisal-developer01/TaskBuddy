<template>
  <div class="space-y-32 pb-32 bg-white">
    <!-- Hero Section -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 text-center">
      <div class="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-gray-50 border border-gray-100 text-[10px] font-black uppercase tracking-widest text-gray-500 mb-10">
        <span class="w-2 h-2 rounded-full bg-green-500 shadow-sm shadow-green-200"></span>
        Production Ready v1.0.0
      </div>
      <h1 class="text-6xl md:text-8xl font-black tracking-tighter text-gray-900 mb-8 leading-[0.9]">
        Focus on what <br class="hidden md:block" /> matters most.
      </h1>
      <p class="max-w-2xl mx-auto text-xl text-gray-500 mb-12 leading-relaxed font-medium">
        The ultimate task manager for students, educators, and busy professionals. 
        Fully accessible, privacy-focused, and open-source.
      </p>
      <div class="flex flex-col sm:flex-row items-center justify-center gap-6">
        <router-link to="/register" class="btn-primary text-lg px-12 py-4 shadow-2xl shadow-black/20 focus-ring">
          Start for Free
        </router-link>
        <a href="#features" class="btn-secondary text-lg px-12 py-4 focus-ring">
          View Features
        </a>
      </div>
    </section>

    <!-- Features Section (WCAG: High contrast items) -->
    <section id="features" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-20">
        <h2 class="text-4xl font-black text-gray-900 mb-4 tracking-tighter">Powerful Simplicity</h2>
        <p class="text-lg text-gray-500 font-medium">Built for everyone, including those with visual impairments.</p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
        <!-- Feature 1: CRUD & Categories -->
        <div class="p-10 rounded-3xl border border-gray-100 bg-white hover:border-gray-200 hover:shadow-2xl hover:shadow-gray-100 transition-all group focus-ring">
          <div class="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-8 border border-gray-100 group-hover:bg-black group-hover:text-white transition-all shadow-sm">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path>
            </svg>
          </div>
          <h3 class="text-2xl font-bold text-gray-900 mb-4">Task Management</h3>
          <p class="text-gray-500 leading-relaxed font-medium">
            Create, categorize, and prioritize tasks. Set due dates and get clear overdue reminders.
          </p>
        </div>

        <!-- Feature 2: Sharing & Permissions -->
        <div class="p-10 rounded-3xl border border-gray-100 bg-white hover:border-gray-200 hover:shadow-2xl hover:shadow-gray-100 transition-all group focus-ring">
          <div class="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-8 border border-gray-100 group-hover:bg-black group-hover:text-white transition-all shadow-sm">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
            </svg>
          </div>
          <h3 class="text-2xl font-bold text-gray-900 mb-4">Seamless Sharing</h3>
          <p class="text-gray-500 leading-relaxed font-medium">
            Collaborate with View or Edit permissions. Control who sees what in your workspace.
          </p>
        </div>

        <!-- Feature 3: WCAG & Accessibility -->
        <div class="p-10 rounded-3xl border border-gray-100 bg-white hover:border-gray-200 hover:shadow-2xl hover:shadow-gray-100 transition-all group focus-ring">
          <div class="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-8 border border-gray-100 group-hover:bg-black group-hover:text-white transition-all shadow-sm">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
            </svg>
          </div>
          <h3 class="text-2xl font-bold text-gray-900 mb-4">Inclusive Design</h3>
          <p class="text-gray-500 leading-relaxed font-medium">
            Optimized for screen readers and keyboard navigation. We follow WCAG 2.1 AA standards.
          </p>
        </div>
      </div>
    </section>

    <!-- About Section -->
    <section id="about" class="bg-gray-50 py-32 border-y border-gray-100">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-5xl font-black text-gray-900 mb-10 tracking-tighter">Mission Statement</h2>
        <p class="text-2xl text-gray-600 leading-relaxed font-medium mb-12 italic">
          "We believe productivity tools should be a basic human right, accessible to everyone 
          regardless of their physical abilities or schedule."
        </p>
        <p class="text-gray-500 leading-relaxed max-w-2xl mx-auto">
          Task-Buddy was founded to merge high-end design aesthetics with practical 
          accessibility standards. Every component is tested for screen-reader compatibility 
          (WCAG 2.1 AA) and keyboard flow.
        </p>
      </div>
    </section>
  </div>
</template>

<script setup>
</script>
