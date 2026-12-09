<script setup>
import IconCar from '../SVG/IconCar.vue';
import IconEuro from '../SVG/IconEuro.vue';
import IconGroup from '../SVG/IconGroup.vue';
import IconHandshake from '../SVG/IconHandshake.vue';
</script>

<template>
	<div class="new-section-default-container">
		<section>
			<div class="projet-infos text-margin">
				<div class="info">
					<IconGroup :size="60" fill="var(--color-text)" />
					<div>
						<div class="number">2</div>
						<div>Membres D'équipage</div>
					</div>
				</div>

				<div class="info">
					<IconCar :size="60" fill="var(--color-text)" />
					<div>
						<div class="number">1</div>
						<div>Peugeot 205</div>
					</div>
				</div>

				<div class="info">
					<IconEuro :size="60" fill="var(--color-text)" />
					<div>
						<div class="number">13 000 €</div>
						<div>Budget Prévisionnel</div>
					</div>
				</div>

				<div class="info">
					<IconHandshake :size="60" fill="var(--color-text)" />
					<div>
						<div class="number">1</div>
						<div>mission humanitaire</div>
					</div>
				</div>
			</div>
		</section>
	</div>
</template>

<style scoped>
.projet-infos {
	display: flex;
	flex-wrap: wrap;
	gap: 2em;
	justify-content: space-evenly;
	position: relative;
	bottom: 2.5em;
	background-color: var(--color-text-inverted);
	-webkit-box-shadow: 0px 0px 15px -5px #000000;
	box-shadow: 0px 0px 15px -5px #000000;
	border-radius: 7px;
	color: var(--color-text);
}

.info {
	display: flex;
	align-items: center;
	gap: 1.3em;
	padding: 0.7em;
	text-transform: uppercase;
}

.info .number {
	color: var(--color-orange);
	font-size: xx-large;
	font-weight: bold;
	text-align: center;
}

.info .number~div {
	position: relative;
	top: -0.7em;
	font-size: small;
}
</style>