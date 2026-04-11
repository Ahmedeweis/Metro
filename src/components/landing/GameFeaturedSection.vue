<template>
  <section class="bg-[#050505] py-12 px-4 md:px-8 lg:px-16 font-sans">
    <div class="max-w-7xl mx-auto">
      <!-- Main Featured Content -->
      <div class="flex flex-col lg:flex-row items-center gap-12 mb-16">
        <!-- Text Content -->
        <div class="w-full lg:w-[40%] space-y-6">
          <p class="text-zinc-400 uppercase tracking-widest text-xs font-bold animate-fade-in">
            {{ games[selectedGameIndex].category }}
          </p>
          <h1 class="text-white text-4xl md:text-5xl font-bold leading-tight animate-slide-up">
            {{ games[selectedGameIndex].title }}
          </h1>
          <p class="text-zinc-400 text-lg leading-relaxed max-w-md animate-fade-in">
            {{ games[selectedGameIndex].description }}
          </p>
          <button
            v-if="!games[selectedGameIndex].isSoon"
            @click="scrollToDetails"
            class="bg-[#0061ff] hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-full transition-colors duration-300 shadow-lg shadow-blue-900/20"
          >
            play now
          </button>
          <button v-else disabled class="bg-zinc-800 text-zinc-500 font-bold py-3 px-8 rounded-full cursor-not-allowed">
            Coming Soon
          </button>
        </div>
        <!-- Main Image -->
        <div class="w-full lg:w-[60%]">
          <div class="relative rounded-2xl  shadow-2xl border border-white/5">
            <transition name="fade" mode="out-in">
              <img
                :key="selectedGameIndex"
                :src="games[selectedGameIndex].image"
                :alt="games[selectedGameIndex].title"
                class="w-full h-full object-cover"
              />
            </transition>
            <!-- Overlay gradient for depth -->
            <div class="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
          </div>
        </div>
      </div>
      <!-- Thumbnails Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div
          v-for="(game, index) in games"
          :key="index"
          @click="updateSelection(index)"
          class="bg-zinc-900/40 hover:bg-zinc-800/60 transition-all duration-300 p-3 rounded-xl flex items-center gap-4 cursor-pointer group border border-transparent"
          :class="{'border-blue-500/50 bg-zinc-800/80 shadow-lg shadow-blue-900/10': selectedGameIndex === index}"
        >
          <!-- Thumbnail Image -->
          <div class="w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-zinc-800 relative">
            <img
              :src="game.image"
              :alt="game.title"
              class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              :class="{'grayscale opacity-50': game.isSoon}"
            />
            <div v-if="game.isSoon" class="absolute inset-0 flex items-center justify-center">
              <span class="text-[8px] font-bold text-white uppercase bg-black/60 px-2 py-0.5 rounded">Soon</span>
            </div>
          </div>
          <!-- Thumbnail Text -->
          <div class="flex flex-col justify-center min-w-0">
            <p class="text-zinc-500 uppercase text-[10px] font-bold tracking-wider truncate">
              {{ game.category }}
            </p>
            <h3 class="text-white text-sm font-bold leading-snug line-clamp-2" :class="{'text-zinc-400': game.isSoon}">
              {{ game.title }}
            </h3>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
import { ref, watch } from 'vue';
// Importing images from assets
import metroImage from '../../assets/imgs/movie/vidposter.png';
import kosharyImage from '../../assets/imgs/koshary/0.png';
const props = defineProps(['modelValue']);
const emit = defineEmits(['update:modelValue']);

// Sync with parent's default value
const selectedGameIndex = ref(props.modelValue ?? 0);

// Watch for changes from parent
watch(() => props.modelValue, (newVal) => {
  selectedGameIndex.value = newVal;
});

const updateSelection = (index) => {
  selectedGameIndex.value = index;
  emit('update:modelValue', index);
};
const scrollToDetails = () => {
  const element = document.getElementById('cairo-metro');
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};
const games = [
  {
    category: "Metro Remastered",
    title: "Cairo Metro: The Horror Below",
    description: "Experience the ultimate remastered edition of Cairo's most terrifying underground adventure. Now with enhanced graphics and new entities.",
    image: metroImage,
    isSoon: false
  },
  {
    category: "Koshary Quest",
    title: "Koshary Simulator: Egyptian Empire",
    description: "Run your own Egyptian street food empire! Cook koshary step-by-step, manage queues, and handle the rush hour madness in this real cooking challenge.",
    image: kosharyImage,
    isSoon: false
  },
];
</script>
<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
@keyframes slideUp {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fade-in {
  animation: fadeIn 0.8s ease-out forwards;
}
.animate-slide-up {
  animation: slideUp 0.6s ease-out forwards;
}
.transition-all {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 300ms;
}
</style>
