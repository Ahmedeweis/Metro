<template>
    <section id="about" class="py-24 bg-black relative border-t border-white/5">
        <div class="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <!-- Text Content -->
            <div class="space-y-8">
                <h2 class="font-display text-5xl md:text-6xl text-white uppercase leading-none">
                    About <span class="text-metro-red">Twinverse</span><br />Studio
                </h2>
                <div class="w-24 h-1 bg-metro-red"></div>
                <p class="text-gray-400 font-sans text-lg leading-relaxed">
                    <strong class="text-white">Twinverse is an independent studio forged from the allure of parallel
                        dimensions and the vastness of the cosmos.</strong>
                </p>
                <p class="text-gray-400 font-sans leading-relaxed">
                    We architect immersive realities. By fusing state-of-the-art gameplay with breathtaking visuals, we
                    transport players beyond the known boundaries of their world.
                </p>
                <p class="text-gray-400 font-sans leading-relaxed">
                    Driven by passion, we craft unique, unforgettable odysseys that redefine the limits of interactive
                    entertainment.
                </p>

                <div class="grid grid-cols-2 gap-8 pt-4">
                    <div class="border-l-2 border-metro-red pl-4">
                        <span class="block text-3xl font-display text-white">Infinite</span>
                        <span class="text-xs text-gray-500 uppercase tracking-widest">Possibilities</span>
                    </div>
                    <div class="pl-4 flex flex-col justify-center relative">
                        <!-- Green Checkmark Icon + 100% -->
                        <div class="absolute -left-1 top-1">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
                                xmlns="http://www.w3.org/2000/svg">
                                <circle cx="12" cy="12" r="10" fill="#22C55E" fill-opacity="0.2" />
                                <path d="M16.6666 8L9.99992 14.6667L7.33325 12" stroke="#22C55E" stroke-width="2"
                                    stroke-linecap="round" stroke-linejoin="round" />
                            </svg>
                        </div>
                        <span class="block text-3xl font-display text-white ml-6">100%</span>
                        <span class="text-xs text-gray-500 uppercase tracking-widest ml-6">Satisfaction</span>
                    </div>
                </div>
            </div>

            <!-- visual element (maybe a profile or just a graphic) -->
            <div
                class="relative bg-zinc-900 aspect-square flex items-center justify-center border border-white/10 group overflow-hidden">
                <div class="absolute inset-0 bg-[url('/noise.png')] opacity-10 mix-blend-overlay"></div>
                <img src="../../assets/imgs/twinStudio.png" alt="Twin Verse Studio"
                    class="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
                <!-- Corner Accents -->
                <div class="absolute top-0 right-0 w-8 h-8 border-t border-r border-metro-red"></div>
                <div class="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-metro-red"></div>
            </div>
        </div>
    </section>
</template>

<script setup>
</script>
