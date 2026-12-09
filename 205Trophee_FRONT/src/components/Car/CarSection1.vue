<script setup>
import { ref } from 'vue';
import IconBrush from '../SVG/IconBrush.vue';
import IconCar from '../SVG/IconCar.vue';
import IconCloudThinking from '../SVG/IconCloudThinking.vue';
import IconDoor from '../SVG/IconDoor.vue';
import IconEngine from '../SVG/IconEngine.vue';
import IconTarget from '../SVG/IconTarget.vue';
import CarDot from './CarDot.vue';
import carDots from '@/utils/carDots.js';
import SectionTitle from '../SectionTitle.vue';

const carInfos = [
	{
		title: "Modèle",
		icon: IconCar,
		info: "Peugeot 205 Zénith",
	},
	{
		title: "Carrosserie",
		icon: IconDoor,
		info: "5 portes",
	},
	{
		title: "Motorisation",
		icon: IconEngine,
		info: "1.4 essence (TU3)",
	},
	{
		title: "Transmission",
		icon: IconEngine,
		info: "Traction",
	},
	{
		title: "Poids",
		icon: IconBrush,
		info: "840 Kg",
	},
	{
		title: "Objectif",
		icon: IconTarget,
		info: "205 Trophée 2027",
	},
	{
		title: "Philosophie",
		icon: IconCloudThinking,
		info: "Simple Fiable et réparable",
	},
];

const selectedDotID = ref(0);

const selectDot = (id) => {
	if (id === selectedDotID.value) return selectedDotID.value = 0;
	selectedDotID.value = id
};
</script>

<template>
	<div class="new-section-default-container text-padding">
		<section class="main-container">
			<div class="text-container">
				<SectionTitle h2="Une préparation pensée pour le RAID" />
				<p>
					Notre objectif n'est pas de transformer cette Peugeot 205 en véhicule
					de compétition, mais de la préparer pour affronter le 205 Trophée dans
					les meilleurs conditions. Chaque modification répond à un besoin
					concret : fiabilité, sécurité, autonomie ou confort, tout en conservant
					une mécanisme simple et réparable.
				</p>
			</div>

			<div class="image-container">
				<img src="@/assets/205_profil.png" alt="Peugeot 205 Gris Zénith" />

				<CarDot v-for="dot in carDots" :title="dot.title" :description="dot.description" :x="dot.x" :y="dot.y"
					:selected="selectedDotID === dot.id" @click="selectDot(dot.id)" />
			</div>

			<div class="infos-container">
				<div v-for="info in carInfos">
					<component :is="info.icon" :size="30" fill="var(--color-text)" />
					<div>
						<h4>{{ info.title }}</h4>
						<div>{{ info.info }}</div>
					</div>
				</div>
			</div>
		</section>
	</div>
</template>

<style scoped>
.main-container {
	display: flex;
	gap: 2em;
	justify-content: center;
	align-items: center;
}

.image-container {
	position: relative;
}

.image-container img {
	width: 800px;
	max-width: 80vw;
}

.infos-container {
	padding: 1em;
	-webkit-box-shadow: 0px 0px 15px -5px #000000;
	box-shadow: 0px 0px 15px -5px #000000;
	border-radius: 7px;
	color: var(--color-text);
	background-color: var(--color-text-inverted);
}

.infos-container>div {
	display: flex;
	align-items: center;
	gap: 1em;
}

.infos-container h4~div {
	position: relative;
	top: -0.4em;
	white-space: preserve nowrap;
}



@media (max-width: 1450px) {
	.main-container {
		flex-wrap: wrap;
	}

	.infos-container {
		bottom: 0;
	}

	br {
		content: " ";
		display: none;
	}
}
</style>