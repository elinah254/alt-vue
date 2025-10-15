<template>
  <div class="min-h-screen bg-gradient-to-br from-[#1e2a47] via-[#2a3a60] to-[#1c253b] flex flex-col">
    <!-- 🌟 Navbar -->
    <nav class="w-full bg-[#fefefecc] backdrop-blur-md border-b border-[#ffffff33] text-[#2c2c4a] shadow-md">
      <div class="max-w-5xl mx-auto flex justify-between items-center px-6 py-4">
        <h1 class="text-2xl font-bold text-[#6a3cb0] tracking-wide">✨ LynTasks</h1>
        <ul class="flex gap-6 text-sm font-medium">
          <li>
            <router-link
              to="/"
              class="hover:text-[#6a3cb0] transition duration-200"
              active-class="text-[#6a3cb0] underline underline-offset-4"
            >
              Home
            </router-link>
          </li>
          <li>
            <router-link
              to="/chat"
              class="hover:text-[#6a3cb0] transition duration-200"
              active-class="text-[#6a3cb0] underline underline-offset-4"
            >
              Chat Assistant 💬
            </router-link>
          </li>
        </ul>
      </div>
    </nav>

    <!-- 🌸 Page Content -->
    <router-view />

  </div>
</template>

<script setup lang="ts">
// No changes needed here for now; your Todo logic can move to a separate page component if desired.
</script>
