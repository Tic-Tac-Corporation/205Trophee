<script setup>
import FirstPageMiddle1 from '@/components/FirstPage/FirstPageMiddle1.vue';
import FirstPageTop from '@/components/FirstPage/FirstPageTop.vue';
import Odometer from '@/components/FirstPage/Odometer.vue';
</script>

<template>
	<main class="MainView">
		<FirstPageTop />
		<div class="odometer-container">
			<Odometer future-date="2027-05-02T14:00:00" />
		</div>
		<FirstPageMiddle1 />
	</main>
</template>

<style scoped>
@media (max-width: 1024px) and (min-width: 574px) {
	.odometer-container {
		margin-top: 8em;
	}
}

@media (max-width: 573px) {
	.odometer-container {
		margin-top: 12em;
	}
}
</style>
