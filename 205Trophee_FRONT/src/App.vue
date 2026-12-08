<script setup>
import { RouterView } from 'vue-router'
import Menu from './components/Menu.vue';
import Footer from './components/Footer.vue';
import KonamiCode from './components/KonamiCode.vue';
import Menu2 from './components/Menu2.vue';
import Menu3 from './components/Menu3.vue';
</script>

<template>
	<KonamiCode />
	<Menu3 />
	<RouterView />
	<Footer />
</template>

<style scoped>

</style>
