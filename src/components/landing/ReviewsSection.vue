<template>
    <section class="py-24 bg-zinc-900 border-t border-b border-white/5">
        <div class="container mx-auto px-6">
            <h2 class="font-display text-4xl text-white uppercase mb-12 text-center">Community Words</h2>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div v-for="(review, index) in reviews" :key="index"
                    class="bg-black/50 p-6 border border-white/5 relative">
                    <div class="text-metro-red text-4xl font-serif absolute top-4 right-6 opacity-20">"</div>
                    <p class="text-gray-300 font-sans italic mb-6 leading-relaxed">
                        {{ review.text }}
                    </p>
                    <div class="flex items-center gap-3">
                        <div
                            class="w-8 h-8 rounded-full bg-metro-red/20 flex items-center justify-center text-metro-red font-bold text-xs">
                            {{ review.author.charAt(0).toUpperCase() }}
                        </div>
                        <div>
                            <span class="block text-white font-header text-sm uppercase tracking-wider">{{ review.author
                                }}</span>
                            <span class="block text-gray-600 text-xs">{{ review.date }}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
const reviews = [
    {
        author: "EslaDo",
        text: "The game is absolutely wonderful. Keep it up brother, I enjoyed it very much.",
        date: "20 days ago"
    },
    {
        author: "L U D I C",
        text: "Beautiful.",
        date: "22 days ago"
    },
    {
        author: "mahmodrasme",
        text: "Great job 👏 Metro Cairo looks really promising. Proud to see an Egyptian developer creating a game from scratch. Keep going! 🔥",
        date: "22 days ago"
    },
    {
        author: "Zekos Studio",
        text: "Looks good game before I test keep going bro",
        date: "22 days ago"
    },
    {
        author: "Bassel_7",
        text: "Insane game 🍿",
        date: "47 days ago"
    }
]
</script>
