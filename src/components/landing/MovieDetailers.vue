<template>
  <div id="cairo-metro" class="relative min-h-screen font-sans text-white p-4 overflow-hidden" v-if="movie">
    <!-- الخلفية -->
    <div class="absolute inset-0 bg-cover bg-center transition-all duration-700 ease-in-out"
      :style="`background-image: ${backgroundImage}`"></div>
    <!-- Overlay بلون قريب من الأسود -->
    <div class="absolute inset-0" style="background-color: rgba(13,16,22,0.7);"></div>
    <!-- المحتوى -->
    <div class="relative z-10">
      <div :key="selectedGameIndex" class="animate-fade-in">
        <section
          class="w-full max-w-4xl md:max-w-6xl mx-auto rounded-3xl mt-10 shadow-lg flex flex-col-reverse md:flex-row md:items-start">
          <!-- Text Section -->
          <div class="w-full md:w-1/2 p-8 flex flex-col justify-center text-white space-y-6 mt-4 "
            style="min-height: 500px;">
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
              <button @click="openVideoModal(movie.trailer)"
                class="w-12 h-12 flex items-center justify-center cursor-pointer bg-red-600 rounded-full shadow-md hover:bg-red-700 transition">
                <img src="../../assets/imgs/play-button.png" class="w-6 h-6" />
              </button>
              <button @click="openLink('https://www.youtube.com/@TwinVerseStudio')"
                class="w-12 h-12 flex items-center justify-center cursor-pointer rounded-full pr-1 pt-0 hover:bg-red-600 shadow-md bg-[#3D2525] transition">
                <img src="../../assets/imgs/youtube.png" class="w-6 h-6 ml-1" />
              </button>
              <button @click="openLink('https://www.instagram.com/twinverse0/')"
                class="w-12 h-12 flex items-center justify-center cursor-pointer rounded-full hover:bg-red-600 shadow-md bg-[#3D2525] transition">
                <img src="../../assets/imgs/instagram.png" class="w-6 h-6" />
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
                <p class="text-gray-400">Stats</p>
                <p class="text-white">{{ movie.downloads || "7.5k" }}</p>
              </div>
            </div>
            <!-- Download Action -->
            <div class="flex flex-col items-start mt-2">
              <button @click="goToDownload"
                class="w-full md:w-auto bg-red-600 hover:bg-red-700 text-white font-extrabold py-3 px-8 rounded-full cursor-pointer shadow-xl transition-all duration-300 hover:shadow-red-900/50 hover:-translate-y-1">
                Download Now
              </button>
              <div class="mt-3 flex items-center gap-2 px-2">
                <span class="relative flex h-2 w-2">
                  <span
                    class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span class="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                <p class="text-gray-400 text-xs font-mono tracking-wider">{{ movie.version || "V 2.0.0" }} <span class="text-gray-600">|</span>
                  <span class="text-gray-300">{{ movie.status || "Patch Fixes" }}</span>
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
        <section class="w-full max-w-4xl md:max-w-6xl mx-auto rounded-3xl p-8 shadow-lg flex flex-col md:items-start">
          <!-- Tabs -->
          <div class="flex flex-wrap justify-center gap-4 mb-5">
            <button v-for="tab in ['Shots', 'Requirements', 'Reviews']" :key="tab"
              @click="activeTab = tab"
              :class="activeTab === tab ? 'bg-white text-black shadow' : 'text-white hover:bg-white hover:text-black'"
              class="px-6 py-2 rounded-full font-bold cursor-pointer transition duration-300 outline-none">
              {{ tab }}
            </button>
          </div>
          <!-- Shots Grid -->
          <div v-if="activeTab === 'Shots'"
            class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-bold animate-fade-in w-full">
            <div v-for="(shot, i) in movie.shots" :key="i"
              class="rounded-xl overflow-hidden shadow-lg relative group cursor-pointer"
              @click="i === 0 ? openVideoModal(movie.trailer) : openImageModal(shot)">
              <img :src="shot" :alt="'Shot ' + (i+1)" class="w-full h-64 object-cover img-hover" />
              <!-- Play Icon Overlay for first shot if it's a trailer -->
              <div v-if="i === 0"
                class="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/10 transition">
                <div
                  class="bg-white/20 backdrop-blur-sm rounded-full p-3 group-hover:scale-110 transition duration-300">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8 5V19L19 12L8 5Z" fill="white" stroke="white" stroke-width="2" stroke-linejoin="round" />
                  </svg>
                </div>
              </div>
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
                  <li v-for="(val, label) in movie.requirements.minimum" :key="label"
                    class="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-white/5 pb-3">
                    <span class="text-gray-500 uppercase text-xs tracking-widest mb-1 sm:mb-0">{{ label }}</span>
                    <span class="text-white font-mono">{{ val }}</span>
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
                  <li v-for="(val, label) in movie.requirements.recommended" :key="label"
                    class="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-white/5 pb-3">
                    <span class="text-gray-500 uppercase text-xs tracking-widest mb-1 sm:mb-0">{{ label }}</span>
                    <span class="text-white font-mono">{{ val }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <!-- Reviews Content -->
          <div v-if="activeTab === 'Reviews'" class="w-full animate-fade-in">
            <div class="grid grid-cols-1 gap-4">
              <div v-for="(review, index) in movie.reviews" :key="index"
                class="bg-white p-5 rounded-2xl border border-white/10">
                <div class="flex items-center justify-between mb-2">
                  <div class="flex items-center gap-3">
                    <div
                      class="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center font-bold text-white">{{
                        review.user.charAt(0) }}</div>
                    <div>
                      <h4 class="font-bold text-black">{{ review.user }}</h4>
                      <div class="text-yellow-500 text-xs">★★★★★</div>
                    </div>
                  </div>
                  <span class="text-gray-500 text-xs">{{ review.date }}</span>
                </div>
                <p class="text-black text-sm leading-relaxed">{{ review.text }}</p>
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
import { ref, watch, computed } from "vue";
import { useRoute } from "vue-router";
import bg from "../../assets/imgs/back.webp";
import shot1 from "../../assets/imgs/movie/vidposter.png";
import shot2 from "../../assets/imgs/movie/4.webp";
import shot3 from "../../assets/imgs/movie/6.webp";
import shot4 from "../../assets/imgs/movie/2.webp";
import posterImg from "../../assets/imgs/poster.png";
import koshary0 from "../../assets/imgs/koshary/0.png";
import koshary1 from "../../assets/imgs/koshary/1.png";
import koshary4 from "../../assets/imgs/koshary/4.png";
import koshary7 from "../../assets/imgs/koshary/7.png";
import koshary8 from "../../assets/imgs/koshary/3.png";
const props = defineProps({
  gameIndex: {
    type: Number,
    default: 0
  }
});
const activeTab = ref('Shots');
const selectedGameIndex = ref(props.gameIndex);
watch(() => props.gameIndex, (newVal) => {
  selectedGameIndex.value = newVal;
});
const gamesData = [
  {
    id: 1,
    title: "Cairo Metro",
    Director: "Yousef Kamal",
    overview: "Navigate the chaos. A psychological horror experience set in the depths of the Cairo Metro. Solve intricate puzzles, face your fears, and survive the darkness.",
    releaseDate: "2/12/2025",
    version: "V 2.0.0",
    status: "Patch Fixes",
    downloads: "7.5k",
    genres: [{ name: "Horror" }, { name: "Puzzle" }, { name: "Adventure" }],
    originalLanguage: "en",
    src: posterImg,
    backdrop: bg,
    trailer: "https://www.youtube.com/embed/-ZIqojZmH4k?autoplay=1",
    shots: [shot1, shot2, shot3, shot4],
    downloadUrl: "https://drive.usercontent.google.com/download?id=1spPjVM34NqOtqxQ8bNmlJnwqHA-VOcTX&export=download&authuser=0",
    requirements: {
      minimum: {
        OS: "Windows 10 64-bit",
        Processor: "Intel Core i5-9400F / AMD Ryzen 5 3600",
        Memory: "8 GB RAM",
        Graphics: "GTX 1050 2GB / RX 560 2GB",
        Storage: "1.7 GB (Download) / 4.9 GB (Installed)"
      },
      recommended: {
        OS: "Windows 11 64-bit",
        Processor: "Intel Core i5-10400F / AMD Ryzen 5 5600",
        Memory: "16 GB RAM",
        Graphics: "NVIDIA GTX 1650 / AMD RX 5500 XT 8GB",
        Storage: "1.7 GB (Download) / 4.9 GB (Installed)"
      }
    },
    reviews: [
      { user: 'EslaDo', date: '20 days ago', text: 'اللعبه رائعه جدا استمر يا اخي وانا استمتعت باللعبه جدا وعلي فكره الباسورد هو 4821 واستمر وان شاء الله منتظرين الجديد يا يوسف', reply: { user: 'Twin Verse', date: '20 days ago', text: 'شكرا لرأيك و انتظر التحديث ان شاء الله هصلح في كل المشاكل و مشاكل الكود ان شاء الله' } },
      { user: 'mahmodrasme', date: '22 days ago', text: 'Great job 👏 Metro Cairo looks really promising. Proud to see an Egyptian developer creating a game from scratch. Keep going! 🔥' },
      { user: 'Bassel_7', date: '47 days ago', text: 'Insane game 🍿' }
    ]
  },
  {
    id: 2,
    title: "Koshary Simulator",
    Director: "Twin Verse Studio",
    overview: "Run your own Egyptian street food empire! Cook koshary step-by-step, manage queues, and handle the rush hour madness in this real cooking challenge. Start from scratch and build your way to the top of the street food game!",
    releaseDate: "Released",
    version: "V 0.1.0",
    status: "Early Access",
    downloads: "New!",
    genres: [{ name: "Puzzle" }, { name: "Adventure" }, { name: "Casual" }],
    originalLanguage: "ar/en",
    src: koshary0,
    backdrop: koshary1,
    trailer: "https://www.youtube.com/embed/r9xWAY8MNiE?autoplay=1",
    shots: [koshary1, koshary4, koshary7, koshary8],
    downloadUrl: "https://twin-verse.itch.io/koshary-simulator",
    requirements: {
      minimum: {
        OS: "Windows 10",
        Processor: "Dual Core 2.5GHz",
        Memory: "4 GB RAM",
        Graphics: "Intel HD 4000",
        Storage: "1 GB"
      },
      recommended: {
        OS: "Windows 10/11",
        Processor: "Intel Core i3 / i5",
        Memory: "6 GB RAM",
        Graphics: "GTX 750 / RX 460",
        Storage: "2 GB"
      }
    },
    reviews: [
    { user: 'TwinFan', date: 'Today', text: 'تجربة فريدة وممتعة جداً، فكرة الكشري مبتكرة!' },
  { user: 'Amar Mohsen', date: 'New', text: 'حقيقي جميلة بس صعبة اوي مش عارف احط الرز في مكانه وبلاقي نفسي بمسك الحلة كلها وحاجة ترفع الضغط' },
  { user: 'Mahmoud Pro', date: 'New', text: 'اللعبة جامدة عاش يا بطل' },
  { user: 'Negm Malik', date: 'New', text: 'جاااامد يسطا ، عاااش عليك بجد ❤️❤️' },
  { user: 'Mohamed Gafaar', date: 'New', text: 'ربنا يوفقك يا يوسف' },
  { user: 'Shahd Ali', date: 'New', text: 'لذيذة بس بصراحة التحكمات محتاجة تظبط شوية، بس اللعبة كفكرة جامدة' },
  { user: 'Hamdan Hamdan', date: 'New', text: 'اللعبه جميله والل' },
  { user: 'Mohamed Gamal', date: 'New', text: 'بالله عليك في التحديث الجديد خلي يبقي في مسدس جمب الكاشير علشان الي يزن اضربه 😂' },
  { user: 'Youssef Kamal', date: 'New', text: 'الله يوفقك و يرزقك يا صديقي ♥️ إن شاء الله اللعبة تنجح' }
    ]
  }
];
const movie = computed(() => gamesData[selectedGameIndex.value] || gamesData[0]);
const firstWords = computed(() => {
  if (!movie.value?.overview) return "";
  return movie.value.overview.split(" ").slice(0, 2).join(" ");
});
const restOfOverview = computed(() => {
  if (!movie.value?.overview) return "Overview not available.";
  return movie.value.overview.split(" ").slice(2).join(" ");
});
const backgroundImage = computed(() => {
  if (movie.value?.backdrop) {
    return `url(${movie.value.backdrop})`;
  }
  return `url(${bg})`;
});
const goToDownload = () => {
  if (movie.value.downloadUrl !== "#") {
    window.location.href = movie.value.downloadUrl;
  } else {
    alert("This game is coming soon!");
  }
};
const openLink = (url) => {
  window.open(url, '_blank');
};
const modal = ref({
  isOpen: false,
  type: 'image',
  src: ''
});
const openVideoModal = (videoUrl) => {
  modal.value = {
    isOpen: true,
    type: 'video',
    src: videoUrl
  };
};
const openImageModal = (imageSrc) => {
  modal.value = {
    isOpen: true,
    type: 'image',
    src: imageSrc
  };
};
const closeModal = () => {
  modal.value.isOpen = false;
};
</script>
<style scoped>
.animate-fade-in {
  animation: fadeIn 0.5s ease-in-out forwards;
}
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.img-hover {
  transition: transform 0.5s ease;
}
.img-hover:hover {
  transform: scale(1.05);
}
</style>
