<template>
    <section id="features" class="py-24 bg-bg relative overflow-hidden">
        <div class="container mx-auto px-6">
            <div class="text-center mb-20">
                <h2 class="font-display text-5xl md:text-6xl text-white uppercase mb-4">Studio <span
                        class="text-metro-red">Values</span></h2>
                <p class="text-gray-400 max-w-xl mx-auto font-header tracking-wider uppercase text-sm">Infinite
                    Possibilities Await</p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div v-for="(feature, index) in features" :key="index"
                    class="group p-8 border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-300 relative overflow-hidden">
                    <div
                        class="absolute inset-0 bg-metro-red/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    </div>

                    <component :is="feature.icon" class="w-12 h-12 text-metro-red mb-6 relative z-10" />

                    <h3
                        class="font-header text-xl text-white uppercase mb-4 relative z-10 group-hover:tracking-wider transition-all">
                        {{ feature.title }}</h3>
                    <p
                        class="text-gray-400 text-sm leading-relaxed relative z-10 group-hover:text-gray-300 transition-colors">
                        {{ feature.description }}
                    </p>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
import {
    PuzzlePieceIcon,
    EyeIcon,
    ClockIcon,
    VideoCameraIcon
} from '@heroicons/vue/24/outline'; // Assuming heroicons is installed or I'll generic SVGs if not

const features = [
    {
        title: "Immersive Worlds",
        description: "Transporting players to new worlds inspired by the infinite possibilities of parallel universes.",
        icon: EyeIcon
    },
    {
        title: "Cutting-Edge Gameplay",
        description: "Combining innovative mechanics with interactive entertainment to push boundaries.",
        icon: PuzzlePieceIcon
    },
    {
        title: "Visual Aesthetics",
        description: "Stunning visual aesthetics and cosmic beauty that create memorable adventures.",
        icon: VideoCameraIcon
    },
    {
        title: "Passionate Craft",
        description: "A team passionate about crafting unique experiences and defining the future of gaming.",
        icon: ClockIcon
    }
]
</script>
