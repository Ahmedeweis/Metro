<template>
  <div
    class="min-h-screen bg-bg text-white font-sans overflow-x-hidden relative selection:bg-metro-red selection:text-white">
    <!-- Overlay Texture/Grain (Optional) -->
    <div class="fixed inset-0 pointer-events-none opacity-[0.1] z-50 mix-blend-overlay"
      style="background-image: url('data:image/svg+xml,%3Csvg viewBox=%270 0 200 200%27 xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cfilter id=%27noiseFilter%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.65%27 numOctaves=%273%27 stitchTiles=%27stitch%27/%3E%3C/filter%3E%3Crect width=%27100%25%27 height=%27100%25%27 filter=%27url(%23noiseFilter)%27/%3E%3C/svg%3E');">
    </div>

    <header class="fixed top-0 w-full z-40 transition-all duration-300 pt-4 px-4 md:pt-8 md:px-12">
      <div class="flex items-center justify-between flex-row">
        <router-link to="/"
          class="group flex items-center gap-2 border border-white/10 p-2 rounded-xl transition-all shadow-xl bg-black/90 backdrop-blur-md">
          <img src="/logosolid.png" alt="Logo" class="w-10 md:w-12">
          <h1 class="font-display text-2xl md:text-4xl font-extrabold text-white tracking-wide drop-shadow-md">
            winverse Studio
          </h1>
        </router-link>

        <!-- Desktop Nav -->
        <nav class="hidden md:flex items-center gap-10">
          <div class="relative group">
            <button
              class="flex items-center gap-1 text-sm font-bold text-white uppercase tracking-widest hover:text-gray-300 transition-colors py-2">
              Games
              <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 fill-current" viewBox="0 0 20 20">
                <path fill-rule="evenodd"
                  d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                  clip-rule="evenodd" />
              </svg>
            </button>

            <!-- Dropdown Menu -->
            <div
              class="absolute top-full left-0 mt-2 w-48 bg-zinc-900 border border-white/10 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 overflow-hidden transform translate-y-2 group-hover:translate-y-0">
              <a href="#cairo-metro"
                class="block px-4 py-3 text-sm font-bold text-white hover:bg-metro-red hover:text-white transition-colors">
                Cairo Metro
              </a>
              <button @click="showSoon"
                class="w-full text-left px-4 py-3 text-sm font-bold text-gray-400 hover:bg-white/5 hover:text-white transition-colors">
                Cairo Tower
              </button>
            </div>
          </div>
          <a href="#news"
            class="text-sm font-bold text-white uppercase tracking-widest hover:text-gray-300 transition-colors">News</a>
          <a href="#gallery"
            class="text-sm font-bold text-white uppercase tracking-widest hover:text-gray-300 transition-colors">Gallery</a>


          <a href="#download"
            class="relative bg-white px-8 py-3  text-black font-black uppercase text-xl tracking-widest"
            style="background-color: white;">
            donate
            <!-- Decorative Line -->
            <span
              class="absolute -right-[10px] -bottom-[10px] w-4/5 h-[115%] border-r-2 border-b-2 border-white transition-all"></span>
          </a>
        </nav>

        <!-- Mobile Menu Button -->
        <button class="md:hidden text-white" @click="isMobileMenuOpen = true">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="square" stroke-linejoin="miter" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </header>

    <!-- Mobile Menu Overlay -->
    <Teleport to="body">
      <div v-if="isMobileMenuOpen"
        class="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col justify-center items-center text-center transition-all duration-300">
        <!-- Close Button -->
        <button class="absolute top-8 right-8 text-white hover:text-red-500 transition-colors"
          @click="isMobileMenuOpen = false">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10" fill="none" viewBox="0 0 24 24"
            stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <!-- Menu Links -->
        <nav class="flex flex-col gap-8">
          <a href="#" @click="isMobileMenuOpen = false"
            class="text-3xl font-display font-bold text-white uppercase tracking-widest hover:text-red-500 transition-colors">Home</a>
          <a href="#about" @click="isMobileMenuOpen = false"
            class="text-3xl font-display font-bold text-white uppercase tracking-widest hover:text-red-500 transition-colors">Story</a>
          <a href="#features" @click="isMobileMenuOpen = false"
            class="text-3xl font-display font-bold text-white uppercase tracking-widest hover:text-red-500 transition-colors">Features</a>
          <a href="#download" @click="isMobileMenuOpen = false"
            class="text-3xl font-display font-bold text-white uppercase tracking-widest hover:text-red-500 transition-colors">Download</a>
          <a href="#buy" @click="isMobileMenuOpen = false"
            class="text-3xl font-display font-bold text-white uppercase tracking-widest hover:text-red-500 transition-colors">Donate</a>
        </nav>
      </div>
    </Teleport>

    <main>
      <slot />
    </main>

    <footer class="bg-black border-t border-metro-red/20 py-10 relative overflow-hidden">
      <div
        class="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-metro-red to-transparent opacity-50">
      </div>
      <div class="container mx-auto px-6 flex flex-col items-center text-center relative z-10">
        <!-- Logo/Title -->
        <h3 class="font-display text-3xl mb-3 text-white">Twin Verse Studio</h3>
        <p class="text-gray-400 text-sm leading-relaxed mb-6 max-w-lg">
          Minds behind Cairo Metro Remastered. We build experiences that haunt you long after you've stopped playing.
        </p>

        <!-- Socials -->
        <div class="flex gap-4 ">
          <a href="https://www.youtube.com/@TwinVerseStudio" target="_blank"
            class="w-10 h-10 border border-white/10 flex items-center justify-center hover:bg-metro-red hover:border-metro-red transition-all rounded-full overflow-hidden">
            <img :src="youtubeImg" alt="YouTube" class="w-5 h-5 object-contain" />
          </a>
          <a href="https://www.tiktok.com/@twin.verse.studio" target="_blank"
            class="w-10 h-10 border border-white/10 flex items-center justify-center hover:bg-metro-red hover:border-metro-red transition-all rounded-full overflow-hidden">
            <img :src="tiktokImg" alt="TikTok" class="w-5 h-5 object-contain" />
          </a>
        </div>

        <!-- Copyright & Credits -->
        <div
          class="w-full pt-6 border-t border-white/5 flex flex-col md:flex-row justify-center items-center gap-2 text-xs text-gray-500 uppercase tracking-widest">
          <span>&copy; {{ currentYear }} Twin Verse Studio. All Rights Reserved.</span>
          <span class="hidden md:block mx-2 text-gray-700">|</span>
          <span class="text-white">
            Designed By <a href="https://falcon-core.vercel.app/" target="_blank"
              class="text-red-600 hover:text-red-500 transition-colors font-bold">Ahmed Eweis</a>
          </span>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const isMobileMenuOpen = ref(false);
import youtubeImg from '../assets/imgs/youtube.png';
import tiktokImg from '../assets/imgs/tik-tok.png';
import Swal from 'sweetalert2';
const currentYear = new Date().getFullYear();

const showSoon = () => {
  Swal.fire({
    title: 'Coming Soon',
    text: 'Cairo Tower is currently under development!',
    icon: 'info',
    background: '#1a1a1a',
    color: '#ffffff',
    confirmButtonColor: '#e11d48'
  });
};
</script>

<style scoped>
.clip-path-slant {
  clip-path: polygon(10% 0, 100% 0, 100% 100%, 0% 100%);
}
</style>
