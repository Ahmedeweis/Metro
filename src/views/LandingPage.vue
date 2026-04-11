<template>
    <MainLayout @select-game="(index) => selectedGameIndex = index">
        <HeroSection />
         <GamesGridSection @select-game="(index) => selectedGameIndex = index" />
        <GameFeaturedSection v-model="selectedGameIndex" />
        <!-- <AboutSection /> -->
        <MovieDetailers :gameIndex="selectedGameIndex" />
        <!-- <NewsSection @select-game="(index) => selectedGameIndex = index" /> -->
        <!-- <AboutGameSection /> -->
        <!-- <FeaturesSection /> -->
        <GallerySection />
        <!-- <ReviewsSection /> -->
        <DownloadSection />
    </MainLayout>
</template>
<script setup>
import NewsSection from '../components/landing/NewsSection.vue';
import MainLayout from '../layouts/MainLayout.vue';
import HeroSection from '../components/landing/HeroSection.vue';
import GameFeaturedSection from '../components/landing/GameFeaturedSection.vue';
import GamesGridSection from '../components/landing/GamesGridSection.vue';
import { defineAsyncComponent, ref } from 'vue';
const selectedGameIndex = ref(1); // Default to Koshary (Latest game)
const MovieDetailers = defineAsyncComponent(() => import('../components/landing/MovieDetailers.vue'));
const AboutGameSection = defineAsyncComponent(() => import('../components/landing/AboutGameSection.vue'));
const AboutSection = defineAsyncComponent(() => import('../components/landing/AboutSection.vue'));
const GallerySection = defineAsyncComponent(() => import('../components/landing/GallerySection.vue'));
const DownloadSection = defineAsyncComponent(() => import('../components/landing/DownloadSection.vue'));
</script>
