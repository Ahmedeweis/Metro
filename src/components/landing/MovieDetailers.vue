<template>
  <div class="relative min-h-screen font-sans text-white p-4 overflow-hidden" v-if="movie">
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
            <button @click="goToChooseCinema"
              class="mt-2 w-full md:w-auto bg-red-600 hover:bg-red-700 text-white font-extrabold py-3 px-8 rounded-4xl cursor-pointer shadow-xl transition">
              download Now
            </button>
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
        <section class="w-full max-w-4xl md:max-w-6xl mx-auto rounded-3xl p-8 shadow-lg flex flex-col md:items-start">
          <!-- Tabs -->
          <div
            class="flex space-x-4 mb-8 bg-black/20 p-2 rounded-full inline-flex self-center md:self-start backdrop-blur-sm border border-white/5">
            <button v-for="tab in ['Shots', 'Stars', 'Reviews']" :key="tab" @click="activeTab = tab" :class="[
              'px-8 py-2 rounded-full font-bold transition-all duration-300 text-sm uppercase tracking-wider',
              activeTab === tab
                ? 'bg-red-600 text-white shadow-lg shadow-red-900/20 scale-105'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            ]">
              {{ tab }}
            </button>
          </div>

          <!-- Shots Grid -->
          <div v-if="activeTab === 'Shots'"
            class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-bold w-full animate-fade-in">
            <div
              class="rounded-xl overflow-hidden shadow-lg relative group cursor-pointer aspect-video border border-white/5 hover:border-red-500/50 transition-all duration-300"
              @click="openVideoModal('https://www.youtube.com/embed/-ZIqojZmH4k?autoplay=1')">
              <img :src="shot1" alt="Shot 1" class="w-full h-full object-cover img-hover" />
              <!-- Play Icon Overlay -->
              <div
                class="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/10 transition">
                <div
                  class="bg-white/20 backdrop-blur-sm rounded-full p-3 group-hover:scale-110 transition duration-300 group-hover:bg-red-600 border border-white/20 group-hover:border-red-500">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8 5V19L19 12L8 5Z" class="fill-white" stroke="white" stroke-width="2"
                      stroke-linejoin="round" />
                  </svg>
                </div>
              </div>
            </div>
            <div
              class="rounded-xl overflow-hidden shadow-lg aspect-video border border-white/5 hover:border-red-500/50 transition-all duration-300"
              @click="openImageModal(shot2)">
              <img :src="shot2" alt="Shot 2" class="w-full h-full object-cover img-hover cursor-pointer" />
            </div>
            <div
              class="rounded-xl overflow-hidden shadow-lg aspect-video border border-white/5 hover:border-red-500/50 transition-all duration-300"
              @click="openImageModal(shot3)">
              <img :src="shot3" alt="Shot 3" class="w-full h-full object-cover img-hover cursor-pointer" />
            </div>
            <div
              class="rounded-xl overflow-hidden shadow-lg aspect-video border border-white/5 hover:border-red-500/50 transition-all duration-300"
              @click="openImageModal(shot4)">
              <img :src="shot4" alt="Shot 4" class="w-full h-full object-cover img-hover cursor-pointer" />
            </div>
          </div>

          <!-- Stars (Cast) Grid -->
          <div v-if="activeTab === 'Stars'" class="grid grid-cols-2 md:grid-cols-4 gap-6 w-full animate-fade-in">
            <div v-for="(actor, index) in cast" :key="index"
              class="bg-zinc-900/50 p-6 rounded-2xl border border-white/5 flex flex-col items-center text-center hover:border-red-500/30 hover:bg-zinc-900/80 transition-all duration-300 group">
              <div
                class="w-24 h-24 rounded-full overflow-hidden mb-4 border-2 border-white/10 group-hover:border-red-500 transition-colors shadow-lg">
                <img :src="actor.image"
                  class="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500" />
              </div>
              <h3 class="text-white font-bold text-lg mb-1 group-hover:text-red-500 transition-colors">{{ actor.name }}
              </h3>
              <p class="text-gray-500 text-xs font-bold uppercase tracking-widest">{{ actor.role }}</p>
            </div>
          </div>

          <!-- Reviews List -->
          <div v-if="activeTab === 'Reviews'" class="grid grid-cols-1 md:grid-cols-2 gap-6 w-full animate-fade-in">
            <div v-for="(review, index) in reviews" :key="index"
              class="bg-zinc-900/50 p-6 rounded-2xl border border-white/5 hover:border-red-500/30 transition-all duration-300 flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between mb-4">
                  <div class="flex items-center space-x-3">
                    <div
                      class="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center text-white font-bold">
                      {{ review.user.charAt(0) }}
                    </div>
                    <div>
                      <h4 class="text-white font-bold">{{ review.user }}</h4>
                      <div class="flex text-yellow-500 text-xs">
                        <span v-for="i in 5" :key="i">{{ i <= review.rating ? '★' : '☆' }}</span>
                      </div>
                    </div>
                  </div>
                  <span class="text-gray-500 text-xs">{{ review.date }}</span>
                </div>
                <p class="text-gray-300 text-sm leading-relaxed">"{{ review.text }}"</p>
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

// Dummy Data
const cast = ref([
  { name: 'Yousef Kamal', role: 'Director', image: shot1 },
  { name: 'Sarah Ahmed', role: 'Lead Artist', image: shot3 },
  { name: 'Mohamed Ali', role: 'Sound Design', image: shot4 },
  { name: 'Omar Khaled', role: 'Level Design', image: shot2 },
]);

const reviews = ref([
  { user: 'Ahmed Gamer', rating: 5, text: 'The atmosphere is incredible! Truly terrifying.', date: '2 days ago' },
  { user: 'Nour Tech', rating: 4, text: 'Great graphics, but some puzzles are really hard.', date: '1 week ago' },
  { user: 'Metro Fan', rating: 5, text: 'Best representation of Cairo Metro I have ever seen.', date: '3 weeks ago' },
  { user: 'HorrorLover', rating: 5, text: 'Scarier than I expected! 10/10.', date: '1 month ago' },
]);

const goToChooseCinema = () => {
  if (movie.value?.id) {
    router.push({
      path: '/chooseCinma',
      query: {
        movieId: movie.value.id,
        movieTitle: movie.value.title // اسم الفيلم
      }
    });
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
