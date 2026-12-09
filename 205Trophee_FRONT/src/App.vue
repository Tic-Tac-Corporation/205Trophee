<script setup>
import { RouterView } from 'vue-router'
import Footer from './components/Footer.vue';
import KonamiCode from './components/KonamiCode.vue';
import Menu from './components/Menu.vue';
</script>

<template>
	<KonamiCode />
	<Menu />
	<RouterView />
	<Footer />
</template>

<style scoped>

</style>
