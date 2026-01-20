<template>
    <section class="py-24 relative border-t border-white/5 overflow-hidden">
        <!-- Main Background Image -->
        <div class="absolute inset-0 z-0">
            <img :src="mainBg" alt="Background" class="w-full h-full object-cover opacity-30" />
            <div class="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/50"></div>
        </div>

        <!-- Background Elements (Decorative) -->
        <div
            class="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-red-600/5 to-transparent pointer-events-none z-0">
        </div>
        <div class="absolute bottom-0 left-0 w-64 h-64 bg-red-600/10 blur-[100px] rounded-full pointer-events-none z-0">
        </div>

        <div class="container mx-auto px-6 relative z-10">
            <div class="max-w-4xl mx-auto text-center mb-16">
                <span
                    class="text-red-600 font-bold tracking-[0.2em] uppercase text-sm mb-4 block animate-fade-in-up">The
                    Experience</span>
                <h2
                    class="font-display text-4xl md:text-6xl text-white uppercase mb-8 leading-tight animate-fade-in-up delay-100">
                    About The <span
                        class="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-800">Game</span>
                </h2>
                <div class="w-32 h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent mx-auto mb-10"></div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <!-- Text Content -->
                <div class="space-y-8 text-left md:pl-10 relative">
                    <div class="absolute inset-0 bg-red-600/5 blur-3xl -z-10 transform -translate-x-10"></div>

                    <p
                        class="text-xl md:text-2xl text-white font-light leading-relaxed border-l-4 border-red-600 pl-6 animate-fade-in-left">
                        It’s a mix of <span class="text-red-500 font-bold">puzzles</span>, psychological tension, <span
                            class="text-red-500 font-bold">exploration</span>, horror elements, and <span
                            class="text-white font-bold">cinematic moments</span>.
                    </p>

                    <p class="text-gray-400 text-lg leading-relaxed animate-fade-in-left delay-100">
                        Every mechanic—movement, animations, AI, puzzles, level design, sounds—was <strong
                            class="text-white">handcrafted from scratch</strong>.
                    </p>

                    <div
                        class="bg-black/40 p-8 rounded-2xl border border-white/5 relative overflow-hidden group animate-fade-in-up delay-200 backdrop-blur-sm">
                        <div
                            class="absolute top-0 left-0 w-1 h-full bg-red-600 group-hover:h-full transition-all duration-500">
                        </div>
                        <h4 class="text-white font-display text-2xl uppercase mb-3">The Goal is Simple</h4>
                        <p class="text-gray-300 italic font-serif text-lg">
                            "To make every step feel dangerous, and to make every puzzle feel like a piece of the story
                            itself."
                        </p>
                    </div>
                </div>

                <!-- Visual/feature grid -->
                <div class="grid grid-cols-2 gap-4 md:gap-6 animate-fade-in-right">

                    <!-- Puzzles -->
                    <div
                        class="relative overflow-hidden rounded-2xl border border-white/10 hover:border-red-500/50 transition duration-300 flex flex-col items-center justify-center text-center aspect-square group">
                        <img :src="puzzlesImg"
                            class="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-700" />
                        <div
                            class="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors duration-300">
                        </div>

                        <div class="relative z-10 flex flex-col items-center">
                            <svg xmlns="http://www.w3.org/2000/svg"
                                class="h-10 w-10 text-red-600 mb-4 group-hover:scale-110 transition-transform"
                                fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                                    d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
                            </svg>
                            <span
                                class="text-white font-bold uppercase tracking-wider text-sm drop-shadow-lg">Puzzles</span>
                        </div>
                    </div>

                    <!-- Cinematics -->
                    <div
                        class="relative overflow-hidden rounded-2xl border border-white/10 hover:border-red-500/50 transition duration-300 flex flex-col items-center justify-center text-center aspect-square group translate-y-8">
                        <img :src="cinematicsImg"
                            class="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-700" />
                        <div
                            class="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors duration-300">
                        </div>

                        <div class="relative z-10 flex flex-col items-center">
                            <svg xmlns="http://www.w3.org/2000/svg"
                                class="h-10 w-10 text-red-600 mb-4 group-hover:scale-110 transition-transform"
                                fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                            <span
                                class="text-white font-bold uppercase tracking-wider text-sm drop-shadow-lg">Cinematics</span>
                        </div>
                    </div>

                    <!-- Horror -->
                    <div
                        class="relative overflow-hidden rounded-2xl border border-white/10 hover:border-red-500/50 transition duration-300 flex flex-col items-center justify-center text-center aspect-square group">
                        <img :src="horrorImg"
                            class="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-700" />
                        <div
                            class="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors duration-300">
                        </div>

                        <div class="relative z-10 flex flex-col items-center">
                            <svg xmlns="http://www.w3.org/2000/svg"
                                class="h-10 w-10 text-red-600 mb-4 group-hover:scale-110 transition-transform"
                                fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                                    d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.2-2.858.578-4.18M7 9a1 1 0 100-2 1 1 0 000 2z" />
                            </svg>
                            <span
                                class="text-white font-bold uppercase tracking-wider text-sm drop-shadow-lg">Horror</span>
                        </div>
                    </div>

                    <!-- Handcrafted -->
                    <div
                        class="relative overflow-hidden rounded-2xl border border-white/10 hover:border-red-500/50 transition duration-300 flex flex-col items-center justify-center text-center aspect-square group translate-y-8">
                        <img :src="handcraftedImg"
                            class="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-700" />
                        <div
                            class="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors duration-300">
                        </div>

                        <div class="relative z-10 flex flex-col items-center">
                            <svg xmlns="http://www.w3.org/2000/svg"
                                class="h-10 w-10 text-red-600 mb-4 group-hover:scale-110 transition-transform"
                                fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                            <span
                                class="text-white font-bold uppercase tracking-wider text-sm drop-shadow-lg">Handcrafted</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
import mainBg from '../../assets/imgs/bafck.webp';
import puzzlesImg from '../../assets/imgs/movie/6.webp';
import cinematicsImg from '../../assets/imgs/movie/4.webp';
import horrorImg from '../../assets/imgs/movie/2.webp';
import handcraftedImg from '../../assets/imgs/movie/vidposter.png';
</script>

<style scoped>
.font-display {
    font-family: 'Oswald', sans-serif;
    /* Fallback if not globally set */
}
</style>
