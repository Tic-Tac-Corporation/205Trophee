<script setup>
import Card from '../SecondPage/Card.vue';
import IconCar from '../SVG/IconCar.vue';
import IconHandshake from '../SVG/IconHandshake.vue';
import IconTools from '../SVG/IconTools.vue';
import IconTwitch from '../SVG/IconTwitch.vue';
import Odometer from './Odometer.vue';

const cards = [
	{
		title: "Le projet",
		subtitle: "Notre 205 et ses aventures",
		icon: IconCar,
		backgroundUrl: `url(${new URL(`../../assets/le_projet.jpg`, import.meta.url).href})`,
		link: "/project"
	},
	{
		title: "La préparation",
		subtitle: "Moteur, châssis, équipements",
		icon: IconTools,
		backgroundUrl: `url(${new URL(`../../assets/preparation.jpg`, import.meta.url).href})`,
		link: "/car"
	},
	{
		title: "Le système de diffusion",
		subtitle: "Suivez l'aventure en direct",
		icon: IconTwitch,
		backgroundUrl: `url(${new URL(`../../assets/IMG_4153.jpeg`, import.meta.url).href})`,
		link: "/com"
	},
	{
		title: "Les Sponsors",
		subtitle: "Participez à l'aventure",
		icon: IconHandshake,
		backgroundUrl: `url(${new URL(`../../assets/apatine.jpg`, import.meta.url).href})`,
		link: "/sponsors"
	},
	{
		title: "La Boutique",
		subtitle: "T-shirts, stickers et plus...",
		icon: IconCar,
		backgroundUrl: `url(${new URL(`../../assets/autocollant-officiel-205-PAYSAGE.jpg`, import.meta.url).href})`,
		link: "/shop"
	},
];
</script>

<template>
	<div class="new-section-default-container text-padding">
		<section>
			<div class="odometer-container">
				<Odometer future-date="2027-05-02T14:00:00" />
			</div>

			<div class="cards-container">

				<div class="card" v-for="card in cards" :style="{ backgroundImage: card.backgroundUrl }">
					<RouterLink class="card-title" :to="card.link">
						<component :is="card.icon" :size="35" fill="var(--color-text)" />
						<div>
							<div class="title">{{ card.title }}</div>
							<div class="subtitle">{{ card.subtitle }}</div>
						</div>
						<div class="arrow">
							>
						</div>
					</RouterLink>
				</div>

			</div>
		</section>
	</div>
</template>

<style scoped>
.cards-container {
	display: flex;
	flex-wrap: wrap;
	justify-content: center;
	gap: 1em;
}

.card {
	height: 220px;
	width: 250px;
	border-radius: 0.7em;
	position: relative;
	overflow: hidden;
	-webkit-box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.2);
	box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.2);

	display: flex;
	align-items: flex-end;

	background-position: center;
	background-repeat: no-repeat;
	background-size: cover;
}

.card-title {
	width: 100%;
	padding: 0.5em;
	display: flex;
	align-items: center;
	gap: 0.7em;
	border-top-left-radius: 0.7em;
	border-top-right-radius: 0.7em;
	border: none;
	height: 60px;

	background-color: var(--color-background);
	color: var(--color-text);
}

.card-title .title {
	font-weight: bold;
}

.card-title .subtitle {
	font-size: smaller;
	opacity: 0.5;
}

.card-title .arrow {
	height: 100%;
	margin-left: auto;
	display: flex;
	align-items: flex-end;
}

@media (prefers-color-scheme: dark) {
	.card {
		overflow: visible;
	}

	.card-title {
		background: #181818;
		background: linear-gradient(0deg, rgba(24, 24, 24, 1) 0%, rgba(24, 24, 24, 0.60) 100%);
		backdrop-filter: blur(2px);
	}
}

@media (max-width: 1024px) and (min-width: 574px) {
	.odometer-container {
		margin-top: 5em;
	}
}

@media (max-width: 573px) {
	.odometer-container {
		margin-top: 11em;
	}
}
</style>
