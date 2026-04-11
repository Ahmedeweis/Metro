<template>
    <section id="download" class="py-24 bg-[#0a0a0a] relative overflow-hidden">
        <!-- Subtle Pattern Background -->
        <div class="absolute inset-0 opacity-[0.03] pointer-events-none"
             style="background-image: radial-gradient(#fff 1px, transparent 1px); background-size: 32px 32px;">
        </div>
        <!-- Clean Gradient Overlay -->
        <div class="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black opacity-60"></div>
        <div class="container mx-auto px-6 relative z-10 text-center">
            <!-- Support Section -->
            <div class="max-w-4xl mx-auto">
                <div class="relative bg-zinc-900/40 border border-white/5 p-10 md:p-16 rounded-3xl shadow-2xl overflow-hidden group">
                    <!-- Subtle Corner Accents -->
                    <div class="absolute top-0 left-0 w-20 h-20 border-t border-l border-red-600/30 rounded-tl-3xl"></div>
                    <div class="absolute bottom-0 right-0 w-20 h-20 border-b border-r border-red-600/30 rounded-br-3xl"></div>
                    <div class="relative z-10">
                        <div class="inline-flex items-center gap-2 bg-white border text-black px-4 py-1.5 rounded-full mb-8">
                            <span class="flex h-2 w-2">
                                <span class="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
                            </span>
                            <span class="text-[10px] font-bold uppercase tracking-[0.2em] text-black">Support the vision</span>
                        </div>
                        <h3 class="font-display text-4xl md:text-6xl text-white uppercase mb-6 tracking-tighter">
                            Fuel the <span class="text-red-600">Future</span>
                        </h3>
                        <p class="text-gray-400 text-base md:text-lg mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
                            Every game we create is a piece of our soul. Your support helps us stay independent and keep pushing the boundaries of Egyptian game development.
                        </p>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <!-- Vodafone Cash -->
                            <a href="http://vf.eg/vfcash?id=mt&qrId=EHoLvk" target="_blank"
                                class="flex items-center justify-between gap-4 bg-black/40 border border-white/5 p-6 rounded-2xl hover:bg-zinc-800/50 hover:border-red-600/30 transition-all duration-300 group/item relative overflow-hidden">
                                <div class="flex items-center gap-4 relative z-10">
                                    <div class="w-14 h-14 bg-white p-2 rounded-xl shadow-lg">
                                        <img :src="vodaImg" alt="Vodafone Cash" class="w-full h-full object-contain" />
                                    </div>
                                    <div class="text-left">
                                        <span class="block text-white font-black uppercase tracking-widest text-sm mb-0.5">Vodafone Cash</span>
                                        <span class="block text-[10px] text-zinc-500 font-bold uppercase tracking-tight group-hover/item:text-red-500 transition-colors">Direct Transfer</span>
                                    </div>
                                </div>
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-zinc-700 group-hover/item:text-red-500 group-hover/item:translate-x-1 transition-all relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </a>
                            <!-- InstaPay -->
                            <a href="https://ipn.eg/S/bankmisr.youssef/instapay/01zYhE" target="_blank"
                                class="flex items-center justify-between gap-4 bg-black/40 border border-white/5 p-6 rounded-2xl hover:bg-zinc-800/50 hover:border-indigo-600/30 transition-all duration-300 group/item relative overflow-hidden">
                                <div class="flex items-center gap-4 relative z-10">
                                    <div class="w-14 h-14 bg-white p-2 rounded-xl shadow-lg">
                                        <img :src="instaImg" alt="InstaPay" class="w-full h-full object-contain" />
                                    </div>
                                    <div class="text-left">
                                        <span class="block text-white font-black uppercase tracking-widest text-sm mb-0.5">InstaPay</span>
                                        <span class="block text-[10px] text-zinc-500 font-bold uppercase tracking-tight group-hover/item:text-indigo-400 transition-colors">Instant Support</span>
                                    </div>
                                </div>
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-zinc-700 group-hover/item:text-indigo-500 group-hover/item:translate-x-1 transition-all relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </a>
                        </div>
                    </div>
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
#download {
    background-color: #0a0a0a;
}
</style>
