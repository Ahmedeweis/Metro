<template>
    <section id="news" class="py-24 bg-zinc-950 relative overflow-hidden">
        <!-- Decoration -->
        <div
            class="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-red-900/50 to-transparent">
        </div>

        <div class="container mx-auto px-6 relative z-10">
            <!-- Header -->
            <div class="text-center mb-16 animate-fade-in-up">
                <h2 class="font-display text-5xl md:text-6xl text-white uppercase mb-4 tracking-tight">
                    Latest <span
                        class="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-800">News</span>
                </h2>
                <div class="w-24 h-1 bg-red-600 mx-auto rounded-full"></div>
            </div>

            <!-- News Grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

                <!-- Item 1: Launch -->
                <article
                    class="group relative bg-zinc-900/50 border-l-4 border-green-500 p-8 rounded-r-xl hover:bg-zinc-900/80 transition-all duration-300 hover:-translate-x-1 hover:shadow-2xl hover:shadow-green-900/10 flex flex-col justify-between">
                    <div>
                        <div class="flex justify-between items-start mb-6">
                            <span
                                class="bg-green-500/10 text-green-400 border border-green-500/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-[0_0_10px_rgba(34,197,94,0.2)]">
                                Released
                            </span>
                            <span class="text-white text-xs font-mono mt-1">Dec 2, 2025</span>
                        </div>
                        <h3 class="text-2xl font-display text-white mb-3 group-hover:text-green-400 transition-colors">
                            Official Launch
                        </h3>
                        <p class="text-gray-400 text-sm leading-relaxed">
                            Cairo Metro Remastered is officially live! Experience the horror of the underground.
                        </p>
                    </div>
                </article>

                <!-- Item 2: Patch 1.1 -->
                <article
                    class="group relative bg-zinc-900/50 border-l-4 border-blue-500 p-8 rounded-r-xl hover:bg-zinc-900/80 transition-all duration-300 hover:-translate-x-1 hover:shadow-2xl hover:shadow-blue-900/10 flex flex-col justify-between">
                    <div>
                        <div class="flex justify-between items-start mb-6">
                            <span
                                class="bg-blue-500/10 text-blue-400 border border-blue-500/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-[0_0_10px_rgba(59,130,246,0.2)]">
                                Patch 1.1
                            </span>
                            <span class="text-white text-xs font-mono mt-1">Jan 16, 2026</span>
                        </div>
                        <h3 class="text-2xl font-display text-white mb-3 group-hover:text-blue-400 transition-colors">
                            Improvements
                        </h3>
                        <p class="text-gray-400 text-sm leading-relaxed">
                            Major optimization and stability improvements. Fixed lighting glitches and enhanced
                            performance
                            for all systems.
                        </p>
                    </div>
                </article>

                <!-- Item 3: Upcoming -->
                <article
                    class="group relative bg-zinc-900/50 border-l-4 border-yellow-500 p-8 rounded-r-xl hover:bg-zinc-900/80 transition-all duration-300 hover:-translate-x-1 hover:shadow-2xl hover:shadow-yellow-900/10 flex flex-col justify-between">
                    <div>
                        <div class="flex justify-between items-start mb-6">
                            <span
                                class="bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-[0_0_10px_rgba(234,179,8,0.2)]">
                                In Progress
                            </span>
                            <span class="text-white text-xs font-mono mt-1">Soon</span>
                        </div>
                        <h3 class="text-2xl font-display text-white mb-3 group-hover:text-yellow-400 transition-colors">
                            Map Expansion
                        </h3>
                        <p class="text-gray-400 text-sm leading-relaxed">
                            Development has started on the "Cairo Tower" level. New entities and lore await.
                        </p>
                    </div>
                </article>



                <!-- Item 4: Koshary Simulator Launch -->
                <article
                    @click="selectKoshary"
                    class="group relative bg-zinc-900/50 border-l-4 border-orange-500 p-8 rounded-r-xl hover:bg-zinc-900/80 transition-all duration-300 hover:-translate-x-1 hover:shadow-2xl hover:shadow-orange-900/10 flex flex-col justify-between cursor-pointer">
                    <div>
                        <div class="flex justify-between items-start mb-6">
                            <span
                                class="bg-orange-500/10 text-orange-400 border border-orange-500/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-[0_0_10px_rgba(249,115,22,0.2)]">
                                Released
                            </span>
                            <span class="text-white text-xs font-mono mt-1">April 11, 2026</span>
                        </div>
                        <h3 class="text-2xl font-display text-white mb-3 group-hover:text-orange-400 transition-colors">
                            Koshary Simulator
                        </h3>
                        <p class="text-gray-400 text-sm leading-relaxed">
                            Run your own Egyptian street food empire! Koshary Simulator is now available on Itch.io.
                        </p>
                    </div>
                </article>

            </div>
        </div>
    </section>
</template>

<script setup>
import kosharyPlate from '../../assets/imgs/empty_plate.png';
const emit = defineEmits(['selectGame']);

const selectKoshary = () => {
    emit('selectGame', 1);
    const element = document.getElementById('cairo-metro');
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
};
</script>

<style scoped>
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.animate-fade-in-up {
    animation: fadeInUp 0.8s ease-out forwards;
}
</style>
