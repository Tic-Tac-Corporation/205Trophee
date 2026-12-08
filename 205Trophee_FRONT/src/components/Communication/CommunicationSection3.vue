<script setup>
import SectionTitle from '../SectionTitle.vue';
import IconCamera from '../SVG/IconCamera.vue';
import IconDatabase from '../SVG/IconDatabase.vue';
import IconSatellite from '../SVG/IconSatellite.vue';
import IconServer from '../SVG/IconServer.vue';
import IconServerFull from '../SVG/IconServerFull.vue';
import IconTwitch from '../SVG/IconTwitch.vue';

</script>

<template>
	<div class="new-section-default-container section3-main-container text-padding">
		<section>
			<div class="title-container">
				<SectionTitle h4="Le flux vidéo" h2="De la caméra jusqu'au direct" />
				<p>
					Le flux vidéo suit une chaîne complète, depuis les deux caméras installées dans la voiture jusqu'à
					sa
					diffusion sur twitch. Si la liaison satellite est perdue, l'enregistrement local continue afin de ne
					pas
					perdre les images de l'aventure.
				</p>
			</div>
			<br>
			<div class="section3-container">
				<div class="item">
					<div class="flex">
						<div>
							<IconCamera fill="var(--color-text)" />
							<p>Vue Extérieur</p>
						</div>

						<div>
							<IconCamera fill="var(--color-text)" />
							<p>Vue Intérieur</p>
						</div>
					</div>
					<h4>Deux caméras embarquées</h4>
				</div>

				<div class="flex-column">
					<div class="item">
						<IconServer fill="var(--color-text)" />
						<h4>Deux ZimaBoard</h4>
						<p>Centralisation des flux</p>
					</div>

					<div class="item">
						<IconDatabase fill="var(--color-text)" />
						<h4>Disque local de 2 To</h4>
						<p>
							Enregistrement continu<br>
							même sans connection satellite
						</p>
					</div>
				</div>

				<div class="item">
					<IconSatellite fill="var(--color-text)" />
					<h4>Starlink</h4>
					<p>Transmission satellite</p>
				</div>

				<div class="item">
					<IconServerFull fill="var(--color-text)" />
					<h4>Serveur local en France</h4>
					<p>Reception et préparation du flux</p>
				</div>

				<div class="item">
					<IconTwitch />
					<h4>Twitch</h4>
					<p>Diffusion en direct</p>
				</div>
			</div>
		</section>
	</div>
</template>

<style scoped>
.section3-container {
	display: flex;
	justify-content: center;
	gap: 1.3em;
}

h2 {
	text-align: left;
}

.section3-container div.item:not(:last-child)::after {
	content: "→";
	display: block;
	color: var(--color-orange);
	font-size: xxx-large;
	position: absolute;
	top: 50%;
	right: -0.55em;
	transform: translateY(-50%);
}

.section3-container>div {
	position: relative;
}

.section3-container div.item {
	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: center;
	border: 1px solid var(--color-border);
	border-radius: 1em;
	padding: 0.7em;
	text-align: center;
	font-size: small;
	height: fit-content;
	position: relative;
	min-height: 100px;
}

div.item div.flex {
	display: flex;
	justify-content: center;
	gap: 1em;
}

.space {
	padding: 0.5em;
}

div.flex-column {
	display: flex;
	flex-direction: column;
	gap: 1.3em;
	position: relative;
}

div.flex-column>div.item:first-child::before {
	content: "↓";
	display: block;
	color: var(--color-orange);
	font-size: xxx-large;
	position: absolute;
	left: 50%;
	top: calc(50% + 0.52em);
	transform: translateX(-50%);
}

@media (max-width: 1370px) {

	h2,
	h4.center {
		text-align: center;
	}
}

@media (max-width: 1000px) {
	.section3-container {
		flex-direction: column;
	}

	.section3-container div.item:not(:last-child)::after {
		display: none;
	}

	.section3-container div.item:not(:last-child)::before,
	div.flex-column>div.item::before {
		content: "↓";
		display: block;
		color: var(--color-orange);
		font-size: xxx-large;
		position: absolute;
		left: 50%;
		top: calc(50% + 0.52em);
		transform: translateX(-50%);
	}
}
</style>