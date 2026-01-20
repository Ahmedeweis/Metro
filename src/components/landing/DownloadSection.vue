<template>
    <section id="download" class="py-24 bg-black relative overflow-hidden">
        <!-- Background Accent -->
        <div class="absolute inset-0 bg-[url('/hero-bg.png')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
        <div class="absolute inset-0 bg-gradient-to-t from-black via-black/90 to-transparent"></div>

        <div class="container mx-auto px-6 relative z-10 text-center">
            <h2 class="font-display text-5xl md:text-7xl text-white uppercase mb-8">Ready to <span
                    class="text-metro-red animate-pulse">Enter?</span></h2>
            <p class="text-gray-400 max-w-2xl mx-auto mb-16 text-lg">
                The metro is waiting. Ensure you have 4.33GB of free space (1.7GB compressed) and a strong heart.
            </p>

            <div class="flex flex-col md:flex-row justify-center gap-8 mb-24">
                <!-- Main Download -->
                <a href="#"
                    class="group relative px-10 py-5 bg-white text-black font-header text-2xl uppercase tracking-widest overflow-hidden transition-all hover:bg-gray-200 clip-path-slant">
                    <span class="relative z-10 flex items-center gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24"
                            stroke="currentColor">
                            <path stroke-linecap="square" stroke-linejoin="miter" stroke-width="2"
                                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                        Download Game
                    </span>
                    <div
                        class="absolute inset-0 bg-metro-red translate-y-full group-hover:translate-y-0 transition-transform duration-300 clip-path-slant">
                    </div>
                    <span class="absolute right-2 bottom-1 text-[10px] opacity-50 font-sans">v1.0.0</span>
                </a>

                <!-- Itch.io Link -->
                <a href="https://twinversestudio.itch.io/" target="_blank"
                    class="group relative px-10 py-5 border border-white/20 text-white font-header text-xl uppercase tracking-widest overflow-hidden transition-all hover:border-metro-red clip-path-slant">
                    <span class="relative z-10 flex items-center gap-3">
                        View on Itch.io
                    </span>
                    <div
                        class="absolute inset-0 bg-metro-red/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 clip-path-slant">
                    </div>
                </a>
            </div>

            <!-- Support Section -->
            <div class="bg-zinc-900/80 border border-white/5 p-8 max-w-3xl mx-auto backdrop-blur-sm">
                <h3 class="font-display text-3xl text-white uppercase mb-6">Support The Developer</h3>
                <p class="text-gray-400 text-sm mb-8">
                    This game was a solo effort. If you enjoyed the experience, consider supporting future projects.
                </p>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <!-- Vodafone Cash -->
                    <a href="http://vf.eg/vfcash?id=mt&qrId=EHoLvk" target="_blank"
                        class="flex items-center gap-4 bg-red-600/10 border border-red-600/30 p-4 hover:bg-red-600/20 transition-all group">
                        <div class="w-10 h-10 bg-red-600 text-white flex items-center justify-center font-bold rounded">
                            VF</div>
                        <div class="text-left">
                            <span class="block text-white font-header uppercase tracking-wider text-sm">Vodafone
                                Cash</span>
                            <span class="block text-xs text-red-400 group-hover:text-red-300">Click to Donate</span>
                        </div>
                    </a>

                    <!-- InstaPay -->
                    <a href="https://ipn.eg/S/bankmisr.youssef/instapay/01zYhE" target="_blank"
                        class="flex items-center gap-4 bg-indigo-600/10 border border-indigo-600/30 p-4 hover:bg-indigo-600/20 transition-all group">
                        <div
                            class="w-10 h-10 bg-indigo-600 text-white flex items-center justify-center font-bold rounded">
                            IP</div>
                        <div class="text-left">
                            <span class="block text-white font-header uppercase tracking-wider text-sm">InstaPay</span>
                            <span class="block text-xs text-indigo-400 group-hover:text-indigo-300">Click to
                                Donate</span>
                        </div>
                    </a>
                </div>
            </div>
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
