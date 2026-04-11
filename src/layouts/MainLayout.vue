<template>
  <div
    class="min-h-screen bg-bg text-white font-sans overflow-x-hidden relative selection:bg-metro-red selection:text-white">
    <!-- Overlay Texture/Grain (Optional) -->
    <div class="fixed inset-0 pointer-events-none opacity-[0.1] z-50 mix-blend-overlay"
      style="background-image: url('data:image/svg+xml,%3Csvg viewBox=%270 0 200 200%27 xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cfilter id=%27noiseFilter%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.65%27 numOctaves=%273%27 stitchTiles=%27stitch%27/%3E%3C/filter%3E%3Crect width=%27100%25%27 height=%27100%25%27 filter=%27url(%23noiseFilter)%27/%3E%3C/svg%3E');">
    </div>
    <!-- Header Section (Matched to Image) -->
    <header class="fixed top-0 w-full z-40 transition-all duration-300 pt-4 px-4 md:pt-8 md:px-12">
      <div class="flex items-center justify-between flex-row max-w-[1400px] mx-auto">
        <!-- Logo Container -->
        <router-link to="/"
          class="group flex items-center gap-2 border border-white/10 p-2 md:p-3 rounded-xl transition-all shadow-2xl bg-black/90 backdrop-blur-md hover:border-white/20">
          <img src="/logosolid.png" alt="Twin Verse Studio Logo" class="w-8 sm:w-10 md:w-12">
          <span
            class="font-display text-lg sm:text-2xl md:text-3xl font-extrabold text-white tracking-tight drop-shadow-md">
            Twin Verse Studio
          </span>
        </router-link>
        <!-- Desktop Nav -->
        <nav class="hidden md:flex items-center gap-10">
          <!-- Games Dropdown -->
          <div class="relative group">
            <button
              class="flex items-center gap-1.5 text-sm font-bold text-white uppercase tracking-widest hover:text-gray-300 transition-colors py-2 cursor-pointer">
              Games
              <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 fill-current opacity-70" viewBox="0 0 20 20">
                <path fill-rule="evenodd"
                  d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                  clip-rule="evenodd" />
              </svg>
            </button>
            <!-- Dropdown Menu -->
            <div
              class="absolute top-full left-0 mt-2 w-56 bg-zinc-900 border border-white/10 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 overflow-hidden transform translate-y-2 group-hover:translate-y-0 backdrop-blur-xl">
              <button @click="selectMetro"
                class="w-full text-left block px-5 py-4 text-sm font-bold text-gray-300 hover:bg-metro-red hover:text-white transition-colors cursor-pointer border-b border-white/5">
                CAIRO METRO
              </button>
              <button @click="selectKoshary"
                class="w-full text-left px-5 py-4 text-sm font-bold text-gray-300 hover:bg-metro-red hover:text-white transition-colors cursor-pointer">
                KOSHARY
              </button>
            </div>
          </div>
          <a href="#news"
            class="text-sm font-bold text-white uppercase tracking-widest hover:text-gray-300 transition-colors">News</a>
          <a href="#gallery"
            class="text-sm font-bold text-white uppercase tracking-widest hover:text-gray-300 transition-colors">Gallery</a>
          <button @click="isSupportModalOpen = true"
            class="text-sm font-bold text-white uppercase tracking-widest hover:text-gray-300 transition-colors cursor-pointer">Support</button>
          <a href="#download"
            class="relative bg-white px-8 py-3 text-black font-black uppercase text-xl tracking-widest"
            style="background-color: white;">
            donate
            <span
              class="absolute -right-[10px] -bottom-[10px] w-4/5 h-[115%] border-r-2 border-b-2 border-white transition-all"></span>
          </a>
        </nav>
        <!-- Mobile Menu Button -->
        <button class="md:hidden text-white p-2" @click="isMobileMenuOpen = true" aria-label="Open mobile menu">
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
          @click="isMobileMenuOpen = false" aria-label="Close mobile menu">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10" fill="none" viewBox="0 0 24 24"
            stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <!-- Menu Links -->
        <nav class="flex flex-col gap-8">
          <button @click="selectMetro(); isMobileMenuOpen = false"
            class="text-3xl font-display font-bold text-white uppercase tracking-widest hover:text-red-500 transition-colors cursor-pointer">Cairo Metro</button>
          <button @click="selectKoshary(); isMobileMenuOpen = false"
            class="text-3xl font-display font-bold text-white uppercase tracking-widest hover:text-red-500 transition-colors cursor-pointer">koshary</button>
          <a href="#news" @click="isMobileMenuOpen = false"
            class="text-3xl font-display font-bold text-white uppercase tracking-widest hover:text-red-500 transition-colors">News</a>
          <a href="#gallery" @click="isMobileMenuOpen = false"
            class="text-3xl font-display font-bold text-white uppercase tracking-widest hover:text-red-500 transition-colors">Gallery</a>
          <button @click="isSupportModalOpen = true; isMobileMenuOpen = false"
            class="text-3xl font-display font-bold text-white uppercase tracking-widest hover:text-red-500 transition-colors cursor-pointer">Support</button>
          <a href="#download" @click="isMobileMenuOpen = false"
            class="relative mt-4 bg-white px-10 py-4 text-black font-black text-2xl uppercase tracking-widest transition-all shadow-lg text-center"
            style="background-color: white;">
            Donate
            <span
              class="absolute -right-[10px] -bottom-[10px] w-4/5 h-[115%] border-r-2 border-b-2 border-white transition-all"></span>
          </a>
        </nav>
      </div>
    </Teleport>
    <main>
      <slot />
    </main>
    <!-- Support Modal -->
    <Teleport to="body">
      <div v-if="isSupportModalOpen" class="fixed inset-0 z-[60] flex items-center justify-center p-4">
        <!-- Backdrop -->
        <div class="absolute inset-0 bg-black/90 backdrop-blur-sm" @click="isSupportModalOpen = false"></div>
        <!-- Modal Content -->
        <div
          class="relative bg-zinc-900 border border-white/10 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-fade-in-up">
          <!-- Close Button -->
          <button @click="isSupportModalOpen = false"
            class="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors z-50 cursor-pointer"
            aria-label="Close support modal">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24"
              stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div class="p-8 relative z-10">
            <!-- Header -->
            <div class="text-center mb-8">
              <div
                class="w-16 h-16 bg-gradient-to-br from-red-600 to-red-900 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-red-900/40 rotate-3 transform hover:rotate-6 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24"
                  stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 class="font-display text-3xl text-white uppercase tracking-wider mb-2">Support Center</h3>
              <p class="text-gray-400 text-sm">We're here to help. Send us your inquiry.</p>
            </div>
            <form action="https://formsubmit.co/twinversestudio@gmail.com" method="POST" class="space-y-4">
              <!-- Hidden Inputs -->
              <input type="hidden" name="_subject" value="New Support Message - Cairo Metro">
              <input type="hidden" name="_captcha" value="false">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <!-- Name -->
                <div class="group">
                  <label
                    class="block text-gray-500 text-xs font-bold uppercase tracking-widest mb-1 group-focus-within:text-red-500 transition-colors">Name</label>
                  <input type="text" name="name" required
                    class="w-full bg-zinc-950/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-600 focus:bg-zinc-900 transition-all placeholder-gray-700 font-medium"
                    placeholder="Your Name">
                </div>
                <!-- Email -->
                <div class="group">
                  <label
                    class="block text-gray-500 text-xs font-bold uppercase tracking-widest mb-1 group-focus-within:text-red-500 transition-colors">Email</label>
                  <input type="email" name="email" required
                    class="w-full bg-zinc-950/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-600 focus:bg-zinc-900 transition-all placeholder-gray-700 font-medium"
                    placeholder="your@email.com">
                </div>
              </div>
              <!-- Subject -->
              <div class="group">
                <label
                  class="block text-gray-500 text-xs font-bold uppercase tracking-widest mb-1 group-focus-within:text-red-500 transition-colors">Subject</label>
                <input type="text" name="subject" required
                  class="w-full bg-zinc-950/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-600 focus:bg-zinc-900 transition-all placeholder-gray-700 font-medium"
                  placeholder="What can we help with?">
              </div>
              <!-- Message -->
              <div class="group">
                <label
                  class="block text-gray-500 text-xs font-bold uppercase tracking-widest mb-1 group-focus-within:text-red-500 transition-colors">Message</label>
                <textarea name="message" rows="4" required
                  class="w-full bg-zinc-950/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-600 focus:bg-zinc-900 transition-all placeholder-gray-700 resize-none font-medium"
                  placeholder="Describe your issue detailed..."></textarea>
              </div>
              <button type="submit"
                class="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-black py-4 rounded-xl uppercase tracking-widest transition-all shadow-lg hover:shadow-red-600/30 transform hover:-translate-y-1">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </Teleport>
    <!-- Redesigned Footer Section (CD PROJEKT RED Style) -->
    <footer class="bg-[#111] py-12 relative overflow-hidden">
      <div class="container mx-auto px-6 md:px-12">
        <!-- Top Row: Links and Socials -->
        <div class="flex flex-col lg:flex-row items-center justify-between gap-10 mb-12">
          <!-- Left: Nav Links -->
          <nav class="flex flex-wrap justify-center lg:justify-start gap-x-6 gap-y-3">
            <a href="#" class="text-[13px] font-bold text-white hover:text-red-600 transition-colors uppercase">Corporate</a>
            <a href="#" class="text-[13px] font-bold text-white hover:text-red-600 transition-colors uppercase">User Agreement</a>
            <a href="#" class="text-[13px] font-bold text-white hover:text-red-600 transition-colors uppercase">Privacy Policy</a>
            <a href="#" class="text-[13px] font-bold text-white hover:text-red-600 transition-colors uppercase">Cookie Policy</a>
            <a href="#download" class="text-[13px] font-bold text-white hover:text-red-600 transition-colors uppercase">Store</a>
            <button @click="isSupportModalOpen = true" class="text-[13px] font-bold text-white hover:text-red-600 transition-colors uppercase cursor-pointer">Support</button>
          </nav>
          <!-- Middle-Right: Social Icons -->
          <div class="flex items-center gap-4">
            <a href="https://www.youtube.com/@TwinVerseStudio" target="_blank"
              class="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center text-zinc-400 hover:text-white hover:border-white transition-all group">
              <img :src="youtubeImg" alt="YouTube" class="w-5 h-5 object-contain transition-all" />
            </a>
            <a href="https://www.instagram.com/twinverse0/" target="_blank"
              class="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center text-zinc-400 hover:text-white hover:border-white transition-all group">
              <img :src="instagramImg" alt="Instagram" class="w-5 h-5 object-contain transition-all" />
            </a>
            <a href="https://www.tiktok.com/@twin.verse.studio" target="_blank"
              class="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center text-zinc-400 hover:text-white hover:border-white transition-all group">
              <img :src="tiktokImg" alt="TikTok" class="w-5 h-5 object-contain transition-all" />
            </a>
          </div>
          <!-- Right: Studio Logo -->
          <div class="flex items-center gap-4">
            <div class="flex flex-col items-end">
              <span class="text-[10px] font-bold text-zinc-500 uppercase tracking-widest leading-none">Published by</span>
              <span class="text-lg font-black text-white uppercase tracking-tighter">Twin Verse Studio</span>
            </div>
            <img src="/logosolid.png" alt="Twin Verse Studio Logo" class="w-12 filter drop-shadow-[0_0_10px_rgba(220,38,38,0.2)]">
          </div>
        </div>
        <!-- Bottom Row: Copyright and Developed By -->
        <div class="flex flex-col md:flex-row items-center justify-between pt-10 border-t border-white/5 gap-6">
          <div class="flex flex-col md:flex-row items-center gap-4 text-white/70 text-[13px] font-bold uppercase tracking-widest">
            <p>&copy; {{ currentYear }} Twin Verse Studio. All rights reserved.</p>
          </div>
          <div class="flex items-center gap-3">
            <span class="text-zinc-400 italic lowercase tracking-normal font-sans text-sm">developed by</span>
            <a href="https://falcon-core.vercel.app/" target="_blank"
              class="text-red-600 hover:text-red-500 transition-all font-bold uppercase tracking-widest text-[13px] border-b border-zinc-800 hover:border-red-500 pb-0.5">
              Ahmed Eweis
            </a>
          </div>
        </div>
      </div>
      <!-- Scroll to Top Button -->
      <button @click="scrollToTop"
        class="fixed bottom-8 right-8 w-12 h-12 bg-red-600 text-white rounded-full flex items-center justify-center shadow-2xl shadow-red-600/40 hover:bg-red-700 hover:scale-110 transition-all z-50 cursor-pointer group">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 transform group-hover:-translate-y-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 15l7-7 7 7" />
        </svg>
      </button>
    </footer>
  </div>
</template>
<script setup>
import { ref } from 'vue';
import youtubeImg from '../assets/imgs/youtube.png';
import tiktokImg from '../assets/imgs/tik-tok.png';
import instagramImg from '../assets/imgs/instagram.png';
import Swal from 'sweetalert2';
const isMobileMenuOpen = ref(false);
const isSupportModalOpen = ref(false);
const currentYear = new Date().getFullYear();
const emit = defineEmits(['selectGame']);
const selectKoshary = () => {
  emit('selectGame', 1); // 1 is the index for Koshary
  const element = document.getElementById('cairo-metro');
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};
const selectMetro = () => {
  emit('selectGame', 0); // 0 is the index for Cairo Metro
  const element = document.getElementById('cairo-metro');
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};
const showSoon = () => {
  Swal.fire({
    title: 'Coming Soon',
    text: 'Private Game is currently under development!',
    icon: 'info',
    background: '#1a1a1a',
    color: '#ffffff',
    confirmButtonColor: '#e11d48'
  });
};
const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
};
</script>
<style scoped>
/* No extra styles needed for now */
</style>
