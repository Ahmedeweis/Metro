<template>
    <section class="relative h-screen flex items-center justify-center overflow-hidden">
        <!-- Background Image -->
        <div class="absolute inset-0 z-0">
            <img src="../../assets/imgs/herobg.jpg" alt="Background" class="w-full h-full object-cover"
                fetchpriority="high" loading="eager" />
            <!-- Dark overlay gradient as seen in reference -->
            <div class="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/60"></div>
            <div class="absolute inset-0 bg-black/30"></div>
        </div>

        <!-- Content -->
        <div class="relative z-10 container mx-auto px-6 flex flex-col items-center text-center mt-20">

            <h1
                class="font-display text-4xl md:text-6xl lg:text-[7rem] font-black text-white  tracking-tight leading-none mb-6 drop-shadow-xl">
                Twinverse
            </h1>

            <p
                class="font-sans text-gray-200 text-lg md:text-xl uppercase tracking-widest mb-12 font-medium drop-shadow-md opacity-90 max-w-3xl leading-relaxed">
                Independent game studio inspired by the infinite possibilities of parallel universes
            </p>

            <a href="#cairo-metro"
                class="px-10 py-3 border border-white text-white font-bold uppercase text-sm tracking-widest hover:text-red-500 hover:border-red-500 transition-colors duration-300">
                Discover More
            </a>
        </div>

    </section>
</template>

<script setup>
</script>

<style scoped>
.clip-path-slant {
    clip-path: polygon(10% 0, 100% 0, 100% 100%, 0% 100%);
}
</style>
