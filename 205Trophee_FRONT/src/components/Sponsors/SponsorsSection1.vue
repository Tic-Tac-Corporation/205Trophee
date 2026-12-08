<script setup>
import SectionTitle from '../SectionTitle.vue';
import IconHandshake from '../SVG/IconHandshake.vue';

</script>

<template>
	<div class="new-section-default-container text-padding">
		<section>
			<SectionTitle h2="Les premiers partenaires de l'aventure"
				h4="Et si la première collaboration était la vôtre ?"
				:centered="true" />

			<div class="list-main-container">
				<div class="list-container">
					<div class="logo-icon-container">
						<IconHandshake :size="120" fill="var(--color-text)" />
					</div>
					<div class="sponsors-logo-container">
						<div class="empty"></div>
						<div class="empty"></div>
						<div class="empty"></div>
						<div class="empty"></div>
						<div class="empty"></div>
						<div class="empty"></div>
					</div>
				</div>
			</div>
		</section>
	</div>
</template>

<style scoped>
.list-main-container {
	display: flex;
	justify-content: center;
}

.title-container {
	display: flex;
	flex-direction: column;
	gap: 0.5em;
}

.title-container>* {
	width: fit-content;
}

div.orange {
	color: var(--color-orange);
	font-weight: bold;
}

.list-container {
	border: 1px dashed var(--color-text);
	border-radius: 0.7em;
	width: 70%;
	min-height: 40vh;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: space-evenly;
	gap: 2em;
}

.logo-icon-container {
	background-color: rgba(128, 128, 128, 0.3);
	width: 140px;
	height: 140px;
	display: flex;
	justify-content: center;
	align-items: center;
	border-radius: 100%;
}

.sponsors-logo-container {
	display: flex;
	justify-content: space-evenly;
	width: 100%;
	flex-wrap: wrap;
	gap: 1em;
}

.sponsors-logo-container .empty {
	width: 100px;
	height: 100px;
	border: 1px dashed var(--color-text);
	border-radius: 100%;
}

@media (max-width: 1024px) {
	.list-container {
		width: 100%;
	}

	h2 br {
		content: " ";
		display: none;
	}
}
</style>