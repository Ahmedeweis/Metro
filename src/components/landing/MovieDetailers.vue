<template>
  <div id="cairo-metro" class="relative min-h-screen font-sans text-white p-4 overflow-hidden" v-if="movie">
    <!-- الخلفية -->
    <div class="absolute inset-0 bg-cover bg-center transition duration-300"
      :style="`background-image: ${backgroundImage}`"></div>
    <!-- Overlay بلون قريب من الأسود -->
    <div class="absolute inset-0" style="background-color: rgba(13,16,22,0.7);"></div>
    <!-- المحتوى -->
    <div class="relative z-10">

      <div>
        <section
          class="w-full max-w-4xl md:max-w-6xl mx-auto rounded-3xl mt-10  shadow-lg flex  flex-col-reverse md:flex-row md:items-start">
          <!-- Text Section -->
          <div class="w-full md:w-1/2 p-8 flex flex-col justify-center text-white space-y-6 mt-4 "
            style="height: 600px;">
            <!-- Title -->
            <h2 class="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
              {{ movie.title }}
            </h2>
            <p class="text-gray-400 text-base md:text-lg font-semibold">
              {{ movie.Director || "Director" }}
            </p>
            <!-- Description -->
            <p class="text-gray-200 text-base md:text-lg font-bold leading-relaxed">
              <span class="text-red-500 font-extrabold">
                {{ firstWords }}
              </span>
              {{ restOfOverview }}
            </p>
            <!-- Action Buttons -->
            <div class="flex items-center space-x-4 gap-3">
              <button @click="openVideoModal('https://www.youtube.com/embed/-ZIqojZmH4k?autoplay=1')"
                class="w-12 h-12 flex items-center justify-center cursor-pointer bg-red-600 rounded-full shadow-md hover:bg-red-700 transition">
                <img src="../../assets/imgs/play-button.png" class="w-6 h-6" />
              </button>
              <button @click="openLink('https://www.youtube.com/@TwinVerseStudio')"
                class="w-12 h-12 flex items-center justify-center cursor-pointer rounded-full pr-1 pt-0 hover:bg-red-600 shadow-md bg-[#3D2525] transition">
                <img src="../../assets/imgs/youtube.png" class="w-6 h-6 ml-1" />
              </button>
              <button @click="openLink('https://www.tiktok.com/@twin.verse.studio')"
                class="w-12 h-12 flex items-center justify-center cursor-pointer rounded-full shadow-md hover:bg-red-600  bg-[#3D2525]  transition">
                <img src="../../assets/imgs/tik-tok.png" class="w-6 h-6" />
              </button>
            </div>
            <!-- Details -->
            <div class="grid grid-cols-4 gap-4 text-sm md:text-base font-bold">
              <div>
                <p class="text-gray-400">Release</p>
                <p class="text-white">{{ movie.releaseDate }}</p>
              </div>
              <!-- <div>
    <p class="text-gray-400">Runtime</p>
    <p class="text-white">2h 20m</p>
  </div> -->
              <div>
                <p class="text-gray-400">Genre</p>
                <p class="text-white">
                  {{ (movie.genres && movie.genres.length) ? movie.genres[0].name : "No Genre" }}
                </p>
              </div>
              <div>
                <p class="text-gray-400">Language</p>
                <p class="text-white">{{ movie.originalLanguage }}</p>
              </div>
              <div>
                <p class="text-gray-400">Downloads</p>
                <p class="text-white">7.5k</p>
              </div>
            </div>
            <!-- Book Now Button -->
            <!-- Download Action -->
            <div class="flex flex-col items-start mt-2">
              <button @click="goToChooseCinema"
                class="w-full md:w-auto bg-red-600 hover:bg-red-700 text-white font-extrabold py-3 px-8 rounded-full cursor-pointer shadow-xl transition-all duration-300 hover:shadow-red-900/50 hover:-translate-y-1">
                Download Now
              </button>
              <div class="mt-3 flex items-center gap-2 px-2">
                <span class="relative flex h-2 w-2">
                  <span
                    class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span class="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                <p class="text-gray-400 text-xs font-mono tracking-wider">V 2.0.0 <span class="text-gray-600">|</span>
                  <span class="text-gray-300">Patch Fixes</span>
                </p>
              </div>
            </div>
          </div>
          <!-- Image Section -->
          <div class="w-full md:w-1/2 flex justify-center md:justify-end p-4 rounded-3xl">
            <div class="bg-white p-2 relative ">
              <!-- Top navigation -->
              <div class="absolute top-6 left-4">
                <button class="bg-black/50 rounded-xl p-2 text-white cursor-pointer" @click="$router.back()">
                  <img src="../../assets/imgs/backI.png" class="w-5" />
                </button>
              </div>
              <div class="absolute top-6 right-4 ">
                <button class="bg-black/50 rounded-xl p-2 text-white cursor-pointer">
                  <img src="../../assets/imgs/more.png" class="w-5"></img>
                </button>
              </div>
              <img :src="movie.src" :alt="movie.title" class="max-h-[550px] w-auto object-cover" />
            </div>
          </div>
        </section>
        <section class="w-full max-w-4xl md:max-w-6xl mx-auto rounded-3xl p-8  shadow-lg flex flex-col md:items-start">
          <!-- Tabs -->
          <!-- Tabs -->
          <div class="flex flex-wrap justify-center gap-4 mb-5">
            <button @click="activeTab = 'Shots'"
              :class="activeTab === 'Shots' ? 'bg-white text-black shadow' : 'text-white hover:bg-white hover:text-black'"
              class="px-6 py-2 rounded-full font-bold cursor-pointer transition duration-300 outline-none">
              Shots
            </button>

            <button @click="activeTab = 'Requirements'"
              :class="activeTab === 'Requirements' ? 'bg-white text-black shadow' : 'text-white hover:bg-white hover:text-black'"
              class="px-6 py-2 rounded-full font-bold cursor-pointer transition duration-300 outline-none">
              Requirements
            </button>

            <button @click="activeTab = 'Reviews'"
              :class="activeTab === 'Reviews' ? 'bg-white text-black shadow' : 'text-white hover:bg-white hover:text-black'"
              class="px-6 py-2 rounded-full font-bold cursor-pointer transition duration-300 outline-none">
              Reviews
            </button>
          </div>
          <!-- Shots Grid -->
          <div v-if="activeTab === 'Shots'"
            class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-bold animate-fade-in">
            <div class="rounded-xl overflow-hidden shadow-lg relative group cursor-pointer"
              @click="openVideoModal('https://www.youtube.com/embed/-ZIqojZmH4k?autoplay=1')">
              <img :src="shot1" alt="Shot 1" class="w-full h-full object-cover img-hover" />
              <!-- Play Icon Overlay -->
              <div
                class="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/10 transition">
                <div
                  class="bg-white/20 backdrop-blur-sm rounded-full p-3 group-hover:scale-110 transition duration-300">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8 5V19L19 12L8 5Z" fill="white" stroke="white" stroke-width="2" stroke-linejoin="round" />
                  </svg>
                </div>
              </div>
            </div>
            <div class="rounded-xl overflow-hidden shadow-lg" @click="openImageModal(shot2)">
              <img :src="shot2" alt="Shot 2" class="w-full h-full object-cover img-hover cursor-pointer" />
            </div>
            <div class="rounded-xl overflow-hidden shadow-lg" @click="openImageModal(shot3)">
              <img :src="shot3" alt="Shot 3" class="w-full h-full object-cover img-hover cursor-pointer" />
            </div>
            <div class="rounded-xl overflow-hidden shadow-lg" @click="openImageModal(shot4)">
              <img :src="shot4" alt="Shot 4" class="w-full h-full object-cover img-hover cursor-pointer" />
            </div>
          </div>

          <!-- Requirements Content -->
          <div v-if="activeTab === 'Requirements'" class="w-full animate-fade-in">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8 text-white">
              <!-- Minimum Specs -->
              <div class="bg-[#0e0e0e] p-8 rounded-3xl border border-white/5 shadow-2xl relative overflow-hidden group">
                <div
                  class="absolute top-0 left-0 w-1 h-full bg-red-600/50 group-hover:bg-red-600 transition-colors duration-300">
                </div>
                <h3
                  class="text-2xl font-display font-extrabold text-white mb-6 uppercase tracking-wider flex items-center gap-3">
                  <span class="w-2 h-2 rounded-full bg-red-600"></span> Minimum
                </h3>
                <ul class="space-y-4 text-sm font-medium text-gray-400">
                  <li class="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-white/5 pb-3">
                    <span class="text-gray-500 uppercase text-xs tracking-widest mb-1 sm:mb-0">OS</span>
                    <span class="text-white font-mono">Windows 10 64-bit</span>
                  </li>
                  <li class="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-white/5 pb-3">
                    <span class="text-gray-500 uppercase text-xs tracking-widest mb-1 sm:mb-0">Processor</span>
                    <span class="text-white font-mono">Intel Core i5-9400F / AMD Ryzen 5 3600</span>
                  </li>
                  <li class="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-white/5 pb-3">
                    <span class="text-gray-500 uppercase text-xs tracking-widest mb-1 sm:mb-0">Memory</span>
                    <span class="text-white font-mono">8 GB RAM</span>
                  </li>
                  <li class="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-white/5 pb-3">
                    <span class="text-gray-500 uppercase text-xs tracking-widest mb-1 sm:mb-0">Graphics</span>
                    <span class="text-white font-mono">GTX 1050 2GB / RX 560 2GB</span>
                  </li>
                  <li class="flex flex-col sm:flex-row sm:justify-between sm:items-center pt-1">
                    <span class="text-gray-500 uppercase text-xs tracking-widest mb-1 sm:mb-0">Storage</span>
                    <span class="text-white font-mono">1.7 GB (Download) / 4.9 GB (Installed)</span>
                  </li>
                </ul>
              </div>

              <!-- Recommended Specs -->
              <div class="bg-[#0e0e0e] p-8 rounded-3xl border border-white/5 shadow-2xl relative overflow-hidden group">
                <div
                  class="absolute top-0 right-0 w-24 h-24 bg-red-600/10 blur-3xl rounded-full pointer-events-none -mr-10 -mt-10">
                </div>
                <h3
                  class="text-2xl font-display font-extrabold text-red-500 mb-6 uppercase tracking-wider flex items-center gap-3">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24"
                    stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Recommended
                </h3>
                <ul class="space-y-4 text-sm font-medium text-gray-400">
                  <li class="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-white/5 pb-3">
                    <span class="text-gray-500 uppercase text-xs tracking-widest mb-1 sm:mb-0">OS</span>
                    <span class="text-white font-mono">Windows 11 64-bit</span>
                  </li>
                  <li class="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-white/5 pb-3">
                    <span class="text-gray-500 uppercase text-xs tracking-widest mb-1 sm:mb-0">Processor</span>
                    <span class="text-white font-mono">Intel Core i5-10400F / AMD Ryzen 5 5600</span>
                  </li>
                  <li class="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-white/5 pb-3">
                    <span class="text-gray-500 uppercase text-xs tracking-widest mb-1 sm:mb-0">Memory</span>
                    <span class="text-white font-mono">16 GB RAM</span>
                  </li>
                  <li class="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-white/5 pb-3">
                    <span class="text-gray-500 uppercase text-xs tracking-widest mb-1 sm:mb-0">Graphics</span>
                    <span class="text-white font-mono">NVIDIA GTX 1650 / AMD RX 5500 XT 8GB</span>
                  </li>
                  <li class="flex flex-col sm:flex-row sm:justify-between sm:items-center pt-1">
                    <span class="text-gray-500 uppercase text-xs tracking-widest mb-1 sm:mb-0">Storage</span>
                    <span class="text-white font-mono">1.7 GB (Download) / 4.9 GB (Installed)</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Reviews Content -->
          <div v-if="activeTab === 'Reviews'" class="w-full animate-fade-in">
            <div class="grid grid-cols-1 gap-4">
              <div v-for="(review, index) in reviews" :key="index"
                class="bg-white/5 p-5 rounded-2xl border border-white/10">
                <div class="flex items-center justify-between mb-2">
                  <div class="flex items-center gap-3">
                    <div
                      class="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center font-bold text-white">{{
                        review.user.charAt(0) }}</div>
                    <div>
                      <h4 class="font-bold text-white">{{ review.user }}</h4>
                      <div class="text-yellow-500 text-xs">★★★★★</div>
                    </div>
                  </div>
                  <span class="text-gray-500 text-xs">{{ review.date }}</span>
                </div>
                <p class="text-gray-300 text-sm leading-relaxed">{{ review.text }}</p>
                <!-- Developer Reply -->
                <div v-if="review.reply"
                  class="mt-4 ml-4 pl-4 border-l-2 border-red-500/30 bg-white/5 p-3 rounded-r-xl">
                  <div class="flex items-center gap-2 mb-1">
                    <span class="text-red-500 font-bold text-xs uppercase tracking-wider flex items-center gap-1">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                        <path fill-rule="evenodd"
                          d="M7.707 3.293a1 1 0 010 1.414L5.414 7H11a7 7 0 017 7v2a1 1 0 11-2 0v-2a5 5 0 00-5-5H5.414l2.293 2.293a1 1 0 11-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                          clip-rule="evenodd" />
                      </svg>
                      {{ review.reply.user }}
                    </span>
                    <span class="text-gray-600 text-xs">{{ review.reply.date }}</span>
                  </div>
                  <p class="text-gray-400 text-xs">{{ review.reply.text }}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
    <!-- Lightbox Modal -->
    <div v-if="modal.isOpen" class="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
      @click.self="closeModal">

      <!-- Close Button -->
      <button class="absolute top-8 right-8 text-white hover:text-red-500 transition cursor-pointer z-50"
        @click="closeModal">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <!-- Video Content -->
      <div class="relative w-full max-w-5xl aspect-video bg-black rounded-xl overflow-hidden shadow-2xl"
        v-if="modal.type === 'video'">
        <iframe :src="modal.src" class="w-full h-full" frameborder="0" allow="autoplay; encrypted-media"
          allowfullscreen></iframe>
      </div>

      <!-- Image Content -->
      <div class="relative max-w-5xl max-h-screen flex justify-center items-center" v-if="modal.type === 'image'">
        <img :src="modal.src" class="max-w-full max-h-[85vh] rounded-xl shadow-2xl object-contain" />
      </div>

    </div>
  </div>
</template>
<script setup>

import bg from "../../assets/imgs/back.webp";
import shot1 from "../../assets/imgs/movie/vidposter.png";
import shot2 from "../../assets/imgs/movie/4.webp";
import shot3 from "../../assets/imgs/movie/6.webp";
import shot4 from "../../assets/imgs/movie/2.webp";
import { useRoute } from "vue-router";
import { useRouter } from 'vue-router'
const router = useRouter()
import { ref, watch, computed } from "vue";
const route = useRoute();
const movie = ref(null);
const BASE_IMG_URL = "https://image.tmdb.org/t/p/original";
import posterImg from "../../assets/imgs/poster.png";


const activeTab = ref('Shots');

const reviews = ref([
  {
    user: 'EslaDo',
    date: '20 days ago',
    text: 'اللعبه رائعه جدا استمر يا اخي وانا استمتعت باللعبه جدا وعلي فكره الباسورد هو 4821 واستمر وان شاء الله منتظرين الجديد يا يوسف',
    reply: {
      user: 'Twin Verse',
      date: '20 days ago',
      text: 'شكرا لرأيك و انتظر التحديث ان شاء الله هصلح في كل المشاكل و مشاكل الكود ان شاء الله'
    }
  },
  { user: 'snowar', date: '21 days ago', text: 'Woow' },
  { user: 'L U D I C', date: '22 days ago', text: 'Beutiful' },
  { user: 'Zekos Studio', date: '22 days ago', text: 'Looks good game before I test keep going bro' },
  { user: 'youssef_botros5', date: '22 days ago', text: 'good game ya jeo according to your start keep going bro :)' },
  {
    user: 'ExtremeCakeSpecialist',
    date: '22 days ago',
    text: 'HA IS TH PASSWORD ?',
    reply: {
      user: 'Twin Verse',
      date: '20 days ago',
      text: '4821 عقبال ما اصلح المشكله ان شاء الله'
    }
  },
  { user: 'mahmodrasme', date: '22 days ago', text: 'Great job 👏 Metro Cairo looks really promising. Proud to see an Egyptian developer creating a game from scratch. Keep going! 🔥' },
  { user: 'Bassel_7', date: '47 days ago', text: 'Insane game 🍿' }
]);

const goToChooseCinema = () => {
  if (movie.value?.id) {
    window.location.href = 'https://drive.usercontent.google.com/download?id=1spPjVM34NqOtqxQ8bNmlJnwqHA-VOcTX&export=download&authuser=0';
  } else {
    console.error("❌ Movie ID is missing!");
  }
};

const openLink = (url) => {
  window.open(url, '_blank');
};

// Modal Logic
const modal = ref({
  isOpen: false,
  type: 'image', // 'video' | 'image'
  src: ''
});

const openVideoModal = (videoUrl) => {
  modal.value = {
    isOpen: true,
    type: 'video',
    src: videoUrl
  };
};

const openImageModal = (imgSrc) => {
  modal.value = {
    isOpen: true,
    type: 'image',
    src: imgSrc
  };
};

const closeModal = () => {
  modal.value.isOpen = false;
  modal.value.src = ''; // stop video
};

// استرجاع الكائن من query
if (route.query.movie) {
  try {
    movie.value = JSON.parse(route.query.movie);
    // ضيف src عشان تضمن وجود صورة
    movie.value.src = movie.value.posterPath
      ? BASE_IMG_URL + movie.value.posterPath
      : posterImg;
    console.log("🎬 Movie received:", movie.value);
  } catch (err) {
    console.error("❌ Failed to parse movie:", err);
  }
} else {
  // Default movie data for Landing Page display
  movie.value = {
    id: 1,
    title: "Cairo Metro",
    Director: "Yousef Kamal",
    overview: "Navigate the chaos. A psychological horror experience set in the depths of the Cairo Metro. Solve intricate puzzles, face your fears, and survive the darkness.",
    releaseDate: "2/12/2025",
    lastUpdate: "16/1/2026",
    timePlay: "2h 30m",
    genres: [{ name: "Horror" }, { name: "Puzzle" }, { name: "Adventure" }],
    originalLanguage: "en",
    popularity: 20000,
    posterPath: null,
    backdropPath: null,
    src: posterImg
  };
}
const formatViews = (num) => {
  if (num >= 1_000_000) return (num / 1_000_000).toFixed(1) + "M";
  if (num >= 1_000) return (num / 1_000).toFixed(1) + "K";
  return num.toFixed(0);
};
// تابع أي تغيير
watch(
  () => route.query.movie,
  (newVal) => {
    if (newVal) {
      try {
        movie.value = JSON.parse(newVal);
        movie.value.src = movie.value.posterPath
          ? BASE_IMG_URL + movie.value.posterPath
          : posterImg;
        console.log("🔄 Movie updated:", movie.value);
      } catch (err) {
        console.error("❌ Failed to parse updated movie:", err);
      }
    }
  }
);
const firstWords = computed(() => {
  if (!movie.value?.overview) return "";
  return movie.value.overview.split(" ").slice(0, 2).join(" ");
});
const restOfOverview = computed(() => {
  if (!movie.value?.overview) return "Overview not available.";
  return movie.value.overview.split(" ").slice(2).join(" ");
});
const backgroundImage = computed(() => {
  if (movie.value?.backdropPath) {
    // رابط كامل للصورة من TMDB
    return `url(${BASE_IMG_URL + movie.value.backdropPath})`;
  }
  // الصورة الافتراضية
  return `url(${bg})`;
});
</script>
<style scoped>
.img-hover {
  transition: transform 0.3s ease-in-out;
  /* زمن الحركة + نوعها */
  cursor: pointer;
}

.img-hover:hover {
  transform: scale(1.05);
  /* تكبير عند الـ hover */
}

.background {
  background-position: center center;
  background-size: cover;
  /* حفظ نسبة العرض للطول */
  background-repeat: no-repeat;
  filter: brightness(0.7) saturate(1.1);
  /* تحسين الألوان */
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fadeIn 0.4s ease-out forwards;
}
</style>
