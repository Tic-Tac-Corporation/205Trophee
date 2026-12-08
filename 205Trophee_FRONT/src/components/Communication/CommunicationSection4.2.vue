<script setup lang="ts">
import SectionTitle from '../SectionTitle.vue';

</script>

<script setup>
</script>

<template>
	<div class="new-section-default-container text-padding">
		<section class="communication-container">
			<img src="@/assets/com_section4.2.png" alt="Dispositif de communication embarqué" />
			<div>
				<SectionTitle h4="Téléphonie embarquée" h2="Garder le contact hors réseau" />
				<p>
					La Peugeot disposera également d'un téléphone analogique embarqué. Une passerelle AudioCodes
					installée dans le véhicule raccordera le poste analogique au trunk SIP transporté par la connection
					Starlink.
					<div class="thin-br" />
					Cette installation permettra de passer et de recevoir des appels lorsque la voiture se trouvera hors
					de portée des réseaux cellulaires traditionnels.
				</p>
			</div>
		</section>
	</div>
</template>

<style scoped>
.communication-container {
	display: flex;
	gap: 2em;
	align-items: center;
}

img {
	max-height: 40vh;
	border-radius: 1em;
}

h2 {
	text-align: left;
}

@media (max-width: 1300px) {
	.communication-container {
		flex-wrap: wrap;
		justify-content: center;
		flex-direction: column-reverse;
	}

	h2,
	h4 {
		text-align: center;
	}
}
</style>