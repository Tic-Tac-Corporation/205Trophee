<script setup>
import SectionTitle from '../SectionTitle.vue';
import IconEye from '../SVG/IconEye.vue';
import IconGpsMarker from '../SVG/IconGpsMarker.vue';
import IconStar from '../SVG/IconStar.vue';
import IconTeam from '../SVG/IconTeam.vue';

const items = [
	{
		icon: IconTeam,
		title: "Une aventure humaine",
		text: "Soutenez deux amis engagés dans un défi mécanique, solidaire et humain jusqu’aux pistes marocaines.",
		color: "var(--color-text)"
	},
	{
		icon: IconEye,
		title: "Une visibilité tout au long du projet",
		text: "Profitez d’une présence sur nos supports de communication avant, pendant et après le 205 Trophée 2027.",
		color: "var(--color-orange)"
	},
	{
		icon: IconStar,
		title: "Un projet qui se démarque",
		text: "Associez votre image à une Peugeot 205 familiale, une mission solidaire et un système de diffusion conçu pour partager l’aventure depuis le terrain.",
		color: "var(--color-text)"
	},
	{
		icon: IconGpsMarker,
		title: "Un partenariat de proximité",
		text: "Rejoignez un projet né en Isère et construisez avec nous une collaboration concrète, adaptée à votre entreprise et à vos valeurs.",
		color: "var(--color-text)"
	}
];
</script>

<template>
	<div class="new-section-default-container text-padding">
		<section>
			<sectionTitle h2="Pourquoi nous rejoindre ?" :centered="true" />
			<br>
			<div class="items-container">
				<div class="item" v-for="(item, index) in items" :key="index">
					<div class="icon">
						<component :is="item.icon" :size="50" :fill="item.color" />
					</div>
					<h4>{{ item.title }}</h4>
					<p>{{ item.text }}</p>
				</div>
			</div>
		</section>
	</div>
</template>

<style scoped>
.items-container {
	display: flex;
	justify-content: space-evenly;
	gap: 1em;
}

.item {
	padding: 1em;
	border: 1px solid rgba(128, 128, 128, 0.3);
	border-radius: 0.5em;
	display: flex;
	flex-direction: column;
	align-items: center;
	text-align: center;
	min-width: 250px;
	position: relative;
}

@media (max-width: 1440px) {
	.items-container {
		flex-wrap: wrap;
	}
}
</style>