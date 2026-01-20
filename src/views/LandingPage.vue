<template>
    <MainLayout>
        <HeroSection />
        <AboutSection />

        <MovieDetailers />
        <NewsSection />
        <AboutGameSection />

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
import MovieDetailers from '../components/landing/MovieDetailers.vue';
import AboutGameSection from '../components/landing/AboutGameSection.vue';
import AboutSection from '../components/landing/AboutSection.vue';
// import FeaturesSection from '../components/landing/FeaturesSection.vue';
import GallerySection from '../components/landing/GallerySection.vue';
// import ReviewsSection from '../components/landing/ReviewsSection.vue';
import DownloadSection from '../components/landing/DownloadSection.vue';

</script>
