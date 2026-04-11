<template>
  <section class="bg-[#050505] py-12 px-4 md:px-8 lg:px-16 font-sans overflow-hidden">
    <div class="container mx-auto">
      <div class="flex items-center justify-center mb-16 text-center">
        <h2 class="text-white text-4xl md:text-6xl font-black uppercase tracking-tighter italic drop-shadow-2xl">
          Games
        </h2>
      </div>
      <div class="overflow-x-auto pb-12 scrollbar-hide">
        <div class="flex flex-nowrap gap-6 min-h-[600px] w-max lg:w-full">
          <div
            v-for="(game, index) in displayGames"
            :key="index"
            @click="selectGame(index)"
            class="riot-card-wrapper shrink-0 group"
            :class="[
              'w-[85vw] md:w-[30vw] lg:flex-1',
              index >= 2 ? 'invisible pointer-events-none' : 'opacity-100',
              game.isHidden ? 'opacity-0' : ''
            ]"
          >
            <!-- Card Body Container -->
            <div v-if="!game.isHidden" class="relative h-[500px] w-full">
              <!-- Slanted Border (The outer frame) -->
              <div
                class="riot-border-mask"
                :style="{ backgroundColor: game.color }"
              ></div>
              <!-- Slanted Content Container -->
              <div class="riot-content-mask">
                <!-- Game Image (Straight, no skew!) -->
                <img
                  :src="game.image"
                  :alt="game.title"
                  class="riot-game-image"
                  :class="{'grayscale opacity-40': game.isSoon}"
                />
                <!-- Riot-style Overlay Content -->
                <div class="riot-slide-content">
                  <!-- Game Title (Now inside the card, z-index 99) -->
                  <div class="z-[99] mb-4">
                    <h3 class="text-white text-2xl md:text-4xl font-black uppercase tracking-tighter text-center drop-shadow-[0_10px_20px_rgba(0,0,0,1)] italic">
                      {{ game.title }}
                    </h3>
                  </div>

                  <div class="riot-game-logo-wrapper">
                    <img style="display: none;" :src="game.logo" :alt="game.title + ' Logo'" class="riot-logo-img" />
                  </div>
                  <div v-if="game.platforms.length > 0" class="riot-platforms-list">
                    <i v-for="icon in game.platforms" :key="icon" :class="[icon, 'riot-platform-icon']"></i>
                  </div>
                </div>
                <div class="overlay-gradient-riot"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
import metroPoster from '../../assets/imgs/movie/vidposter.png';
import kosharyPoster from '../../assets/imgs/koshary/1.png';
const emit = defineEmits(['selectGame']);
const displayGames = [
  {
    title: "Cairo Metro",
    image: metroPoster,
    logo: "/logosolid.png",
    color: "#e11d48", // red-600
    platforms: ["fab fa-windows"],
    isSoon: false,
    isHidden: false
  },
  {
    title: "Koshary Simulator",
    image: kosharyPoster,
    logo: "/empty_plate.png",
    color: "#f97316", // orange-500
    platforms: ["fab fa-windows", "fas fa-mobile-alt"],
    isSoon: false,
    isHidden: false
  },
  { isHidden: true },
  { isHidden: true },
  { isHidden: true }
];
const selectGame = (index) => {
  if (displayGames[index].isSoon || displayGames[index].isHidden) return;
  emit('selectGame', index);
  const element = document.getElementById('cairo-metro');
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};
</script>
<style scoped>
@import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css');
.container {
  max-width: 1600px;
}
/* Hide scrollbar for Chrome, Safari and Opera */
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
/* Hide scrollbar for IE, Edge and Firefox */
.scrollbar-hide {
  -ms-overflow-style: none;  /* IE and Edge */
  scrollbar-width: none;  /* Firefox */
}
/* Base Wrapper */
.riot-card-wrapper {
  position: relative;
  cursor: pointer;
  perspective: 1000px;
  transition: transform 0.3s ease;
}
/* 1. Slanted Border Mask (Outer) */
.riot-border-mask {
  position: absolute;
  inset: 0;
  z-index: 1;
  /* Riot's exact slanted calculation */
  clip-path: polygon(12% 0%, 100% 0%, 88% 100%, 0% 100%);
  transition: all 0.7s cubic-bezier(0.23, 1, 0.32, 1);
}
/* 2. Slanted Content Mask (Inner) */
.riot-content-mask {
  position: absolute;
  inset: 2px; /* 2px hairline border */
  z-index: 2;
  background: #000;
  clip-path: polygon(12% 0%, 100% 0%, 88% 100%, 0% 100%);
  overflow: hidden;
}
/* 3. The Image (STAYS STRAIGHT) */
.riot-game-image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.8s cubic-bezier(0.19, 1, 0.22, 1);
  /* Slightly scaled up to avoid any gaps */
  transform: scale(1.1);
}
/* Hover Zoom Effect */
.riot-card-wrapper:hover .riot-game-image {
  transform: scale(1.18);
}
/* 4. Content Overlay (Logo & Platforms) */
.riot-slide-content {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 3rem 2rem;
  z-index: 20;
}
.riot-game-logo-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 80px;
}
.riot-logo-img {
  max-width: 80%;
  max-height: 100%;
  object-contain: contain;
  filter: drop-shadow(0 0 15px rgba(255,255,255,0.3));
}
.riot-platforms-list {
  display: flex;
  justify-content: center;
  gap: 1rem;
}
.riot-platform-icon {
  color: white;
  font-size: 1.2rem;
  opacity: 0.8;
  filter: drop-shadow(0 4px 10px rgba(0,0,0,0.8));
  transition: transform 0.3s ease, opacity 0.3s ease;
}
.riot-card-wrapper:hover .riot-platform-icon {
  opacity: 1;
  transform: translateY(-2px);
}
/* 5. Depth Gradient */
.overlay-gradient-riot {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    rgba(0,0,0,0.9) 0%,
    rgba(0,0,0,0.2) 40%,
    rgba(0,0,0,0.4) 100%
  );
  z-index: 15;
  pointer-events: none;
}
/* Responsive adjustments */
@media (max-width: 768px) {
  .riot-card-wrapper {
    min-height: 400px;
  }
}
</style>
