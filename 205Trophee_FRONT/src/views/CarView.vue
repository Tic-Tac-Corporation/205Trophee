<script setup>
import CarHeader from '@/components/Car/CarHeader.vue';
import CarSection1 from '@/components/Car/CarSection1.vue';
import CarSection2 from '@/components/Car/CarSection2.vue';
import CarSection3 from '@/components/Car/CarSection3.vue';
import TrelloBoard from '@/components/trello/TrelloBoard.vue';
</script>

<template>
	<main class="MainView">
		<CarHeader />
		<CarSection1 />
		<CarSection2 />
		<CarSection3 />
		<TrelloBoard board-id="69f706fa1f2e22c6a481f85f" />
	</main>
</template>
