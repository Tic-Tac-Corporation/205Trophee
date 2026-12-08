<script setup>
import SectionTitle from '../SectionTitle.vue';
import IconCrown from '../SVG/IconCrown.vue';
import IconMedal from '../SVG/IconMedal.vue';
import IconStar from '../SVG/IconStar.vue';

</script>

<template>
	<div class="new-section-default-container soutien-container text-padding">
		<section>
			<SectionTitle h2="Nos formules partenaires" :centered="true" />
			<br>
			<div class="items-container">
				<div class="item">
					<div>
						<IconStar :size="60" fill="#FFFFFF" />
						<div>
							<h4>Essentiel</h4>
							<h4>à partir de <span class="text-orange">250 €</span></h4>
						</div>
					</div>
					<ul>
						<li>Présence sur nos réseaux sociaux</li>
						<li>Page partenaire site</li>
						<li>Logo sur une zone grise</li>
					</ul>
				</div>

				<div class="item">
					<div>
						<IconMedal :size="60" fill="#FFFFFF" />
						<div>
							<h4>Soutien</h4>
							<h4>à partir de <span class="text-orange">500 €</span></h4>
						</div>
					</div>
					<ul>
						<li>Formule essentielle</li>
						<li>Logo sur une zone bleue</li>
						<li>Présence sur nos directs Twitch et Youtube</li>
					</ul>
				</div>

				<div class="item">
					<div>
						<IconMedal :size="60" fill="#FFFFFF" />
						<div>
							<h4>Premium</h4>
							<h4>à partir de <span class="text-orange">1000 €</span></h4>
						</div>
					</div>
					<ul>
						<li>Formule soutien</li>
						<li>Logo sur une zone orange</li>
						<li>Présence sur les tenues</li>
					</ul>
				</div>

				<div class="item">
					<div>
						<IconCrown :size="60" fill="#FFFFFF" />
						<div>
							<h4>Partenaire</h4>
							<h4>à partir de <span class="text-orange">1500 €</span></h4>
						</div>
					</div>
					<ul>
						<li>Formule premium</li>
						<li>Emplacement principal en zone violette</li>
						<li>Mise en avant dédié sur site</li>
						<li>Contenues et actions dédiées pendant la préparation du raid</li>
					</ul>
				</div>
			</div>

			<br>
			<div class="text-center">
				Chaque collaboration peut être adaptée aux objectifs de l'entreprise et à la nature du
				soutien apporté.
			</div>

			<div class="text-center border-orange text-orange">
				Les ZONES sont présentes dans le dossier
			</div>
		</section>
	</div>
</template>

<style scoped>
.soutien-container {
	background-color: #141414;
	background-image: url(@/assets/topographie.png);
	color: white;
}

.items-container {
	display: flex;
	justify-content: space-evenly;
	gap: 1em;
}

.item {
	padding: 1em;
	border: 3px solid var(--color-orange);
	border-radius: 0.5em;
	min-width: 300px;
	position: relative;
	background-color: var(--color-border);
}

.item>div {
	display: flex;
	gap: 1em;
}

.item h4 {
	white-space: nowrap;
}

.item ul {
	font-size: larger;
	list-style-type: none;
	padding: 0;
}

.item:nth-child(1) {
	border-color: grey;
}

.item:nth-child(2) {
	border-color: rgb(109, 109, 255);
}

.item:nth-child(3) {
	border-color: var(--color-orange);
}

.item:nth-child(4) {
	border-color: rgb(218, 0, 218);
}

.border-orange {
	border: 3px solid var(--color-orange);
	border-radius: 0.7em;
	padding: 0.5em;
	margin-top: 0.5em;
}

.item .info {
	background-color: var(--color-orange);
	color: white;
	padding: 0.2em 0.7em;
	text-transform: uppercase;
	font-weight: bold;
	width: fit-content;
	border-radius: 0.4em;
	font-size: smaller;
	margin-bottom: 0.2em;
}

.text-center {
	text-align: center;
	font-size: normal;
}

@media (max-width: 1440px) {
	.items-container {
		flex-wrap: wrap;
	}

	.item {
		width: 100%;
	}
}
</style>