<template>
    <section id="download" class="py-24 bg-black relative overflow-hidden">
        <!-- Background Accent -->
        <div class="absolute inset-0 bg-[url('/hero-bg.png')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
        <div class="absolute inset-0 bg-gradient-to-t from-black via-black/90 to-transparent"></div>

        <div class="container mx-auto px-6 relative z-10 text-center">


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
                        <div
                            class="w-10 h-10 bg-white text-white flex items-center justify-center rounded overflow-hidden">
                            <!-- Vodafone Icon -->
                            <img :src="vodaImg" alt="Vodafone Cash" class="w-full h-full object-cover" />
                        </div>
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
                            class="w-10 h-10 bg-white text-white flex items-center justify-center rounded overflow-hidden">
                            <!-- InstaPay Icon -->
                            <img :src="instaImg" alt="InstaPay" class="w-full h-full object-cover" />
                        </div>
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
import vodaImg from '../../assets/imgs/voda.png';
import instaImg from '../../assets/imgs/insta.png';
</script>

<style scoped>
.clip-path-slant {
    clip-path: polygon(10% 0, 100% 0, 100% 100%, 0% 100%);
}
</style>
