<template>
  <div
    class="min-h-screen bg-bg text-white font-sans overflow-x-hidden relative selection:bg-metro-red selection:text-white">
    <!-- Overlay Texture/Grain (Optional) -->
    <div class="fixed inset-0 pointer-events-none opacity-[0.1] z-50 mix-blend-overlay"
      style="background-image: url('data:image/svg+xml,%3Csvg viewBox=%270 0 200 200%27 xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cfilter id=%27noiseFilter%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.65%27 numOctaves=%273%27 stitchTiles=%27stitch%27/%3E%3C/filter%3E%3Crect width=%27100%25%27 height=%27100%25%27 filter=%27url(%23noiseFilter)%27/%3E%3C/svg%3E');">
    </div>

    <header class="fixed top-0 w-full z-40 transition-all duration-300 pt-8 px-12">
      <div class="flex items-center justify-between flex-row">
        <!-- Logo -->
        <router-link to="/" class="group flex items-center justify-between flex-row">
          <img src="/logosolid.png" alt="Logo" class="w-12">
          <h1 class="font-display text-4xl font-extrabold text-white  tracking-wide drop-shadow-md">
            winverse Studio
          </h1>
        </router-link>

        <!-- Desktop Nav -->
        <nav class="hidden md:flex items-center gap-10">
          <div class="relative group">
            <button
              class="flex items-center gap-1 text-sm font-bold text-white uppercase tracking-widest hover:text-gray-300 transition-colors">
              Games
              <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 fill-current" viewBox="0 0 20 20">
                <path fill-rule="evenodd"
                  d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                  clip-rule="evenodd" />
              </svg>
            </button>
          </div>
          <a href="#news"
            class="text-sm font-bold text-white uppercase tracking-widest hover:text-gray-300 transition-colors">News</a>
          <a href="#features"
            class="text-sm font-bold text-white uppercase tracking-widest hover:text-gray-300 transition-colors">Features</a>
          <a href="#shop"
            class="text-sm font-bold text-white uppercase tracking-widest hover:text-gray-300 transition-colors">Shop</a>

          <a href="#buy" class="relative bg-white px-8 py-3  text-black font-black uppercase text-xl tracking-widest"
            style="background-color: white;">
            donate
            <!-- Decorative Line -->
            <span
              class="absolute -right-[10px] -bottom-[10px] w-4/5 h-[115%] border-r-2 border-b-2 border-white transition-all"></span>
          </a>
        </nav>

        <!-- Mobile Menu Button -->
        <button class="md:hidden text-white">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="square" stroke-linejoin="miter" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </header>

    <main>
      <slot />
    </main>

    <footer class="bg-black border-t border-metro-red/20 py-12 relative overflow-hidden">
      <div
        class="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-metro-red to-transparent opacity-50">
      </div>
      <div class="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
        <div>
          <h3 class="font-display text-3xl mb-4 text-white">Twin Verse Studio</h3>
          <p class="text-gray-400 text-sm leading-relaxed mb-6">
            Minds behind Cairo Metro Remastered. We build experiences that haunt you long after you've stopped playing.
          </p>
          <div class="flex gap-4">
            <!-- Social Icons Placeholders -->
            <a href="#"
              class="w-10 h-10 border border-white/10 flex items-center justify-center hover:bg-metro-red hover:border-metro-red transition-all">YT</a>
            <a href="#"
              class="w-10 h-10 border border-white/10 flex items-center justify-center hover:bg-metro-red hover:border-metro-red transition-all">TT</a>
          </div>
        </div>
        <div>
          <h4 class="font-header text-lg mb-6 text-white uppercase tracking-wider">Navigation</h4>
          <ul class="space-y-3 text-sm text-gray-400">
            <li><a href="#" class="hover:text-metro-red transition-colors">Home</a></li>
            <li><a href="#about" class="hover:text-metro-red transition-colors">Story</a></li>
            <li><a href="#download" class="hover:text-metro-red transition-colors">Download</a></li>
            <li><a href="#" class="hover:text-metro-red transition-colors">Press Kit</a></li>
          </ul>
        </div>
        <div>
          <h4 class="font-header text-lg mb-6 text-white uppercase tracking-wider">Newsletter</h4>
          <p class="text-gray-400 text-sm mb-4">Subscribe for updates on future projects.</p>
          <div class="flex">
            <input type="email" placeholder="ENTER EMAIL"
              class="bg-transparent border border-white/20 px-4 py-3 text-white focus:outline-none focus:border-metro-red w-full text-sm font-header tracking-wider placeholder:text-gray-600">
            <button
              class="bg-metro-red px-6 text-white font-header uppercase tracking-wider hover:bg-red-700 transition-colors">→</button>
          </div>
        </div>
      </div>
      <div
        class="container mx-auto px-6 mt-12 pt-8 border-t border-white/5 text-center text-xs text-gray-500 uppercase tracking-widest">
        &copy; 2026 Twin Verse Studio. All Rights Reserved.
      </div>
    </footer>
  </div>
</template>

<script setup>
</script>

<style scoped>
.clip-path-slant {
  clip-path: polygon(10% 0, 100% 0, 100% 100%, 0% 100%);
}
</style>
