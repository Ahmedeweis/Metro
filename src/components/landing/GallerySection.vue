<template>
    <section id="gallery" class="py-24 bg-black relative">
        <div class="container mx-auto px-6">
            <div class="text-center mb-16">
                <h2 class="font-display text-5xl md:text-6xl text-white uppercase mb-4">Gallery</h2>
                <div class="w-24 h-1 bg-metro-red mx-auto"></div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                <!-- Image 1 -->
                <div
                    class="group relative aspect-video overflow-hidden border border-white/10 hover:border-metro-red transition-colors duration-300 auto-flash">
                    <img src="/gallery-1.png" alt="Metro Platform"
                        class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100" />
                    <div
                        class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    </div>
                    <div
                        class="absolute bottom-6 left-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <span
                            class="text-metro-red font-header text-sm tracking-widest uppercase block mb-1">Atmosphere</span>
                        <span class="text-white font-display text-2xl uppercase">Abandoned Stations</span>
                    </div>
                </div>

                <!-- Image 2 -->
                <div
                    class="group relative aspect-video overflow-hidden border border-white/10 hover:border-metro-red transition-colors duration-300">
                    <img src="/gallery-2.png" alt="Maintenance Corridor"
                        class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100" />
                    <div
                        class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    </div>
                    <div
                        class="absolute bottom-6 left-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <span
                            class="text-metro-red font-header text-sm tracking-widest uppercase block mb-1">Gameplay</span>
                        <span class="text-white font-display text-2xl uppercase">The Depths</span>
                    </div>
                </div>

                <!-- Image 3 (Reusing Hero or Placeholder since I generated 2) -->
                <div
                    class="group relative aspect-video overflow-hidden border border-white/10 hover:border-metro-red transition-colors duration-300 md:col-span-2">
                    <img src="/hero-bg.png" alt="Tunnel"
                        class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100" />
                    <div
                        class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    </div>
                    <div
                        class="absolute bottom-6 left-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <span
                            class="text-metro-red font-header text-sm tracking-widest uppercase block mb-1">Cinematic</span>
                        <span class="text-white font-display text-2xl uppercase">Unreal Engine 5 Graphics</span>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
</script>

<style scoped>
@keyframes flash-pulse {

    0%,
    100% {
        filter: brightness(0.7);
    }

    /* 5 Pulses - Brightness only */
    4%,
    12%,
    20%,
    28%,
    36% {
        filter: brightness(1.4);
    }

    8%,
    16%,
    24%,
    32%,
    40% {
        filter: brightness(0.9);
    }
}

.auto-flash {
    /* 5 seconds total cycle */
    animation: flash-pulse 3s infinite ease-in-out;
}

/* Pause animation and maintain active state on hover */
.auto-flash:hover {
    animation-play-state: paused;
    filter: brightness(1.2) !important;
    transform: none !important;
}

/* Ensure child image DOES NOT zoom on parent hover for this specific element */
.auto-flash:hover img {
    transform: none !important;
    opacity: 1 !important;
}
</style>
