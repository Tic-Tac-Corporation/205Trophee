<script setup>
</script>

<template>
	<div class="section-default-container text-padding">
		<div class="communication-container">
			<img src="@/assets/carrousel/IMG_4153.jpeg" alt="Dispositif de communication embarqué" />
			<div>
				<h4 class="text-orange">Téléphonie embarquée</h4>
				<h2>Garder le contact hors réseau</h2>
				<p>
					La Peugeot disposera également d'un téléphone analogique embarqué. Une passerelle AudioCodes
					installée dans le véhicule raccordera le poste analogique au trunk SIP transporté par la connection
					Starlink.
					<div class="thin-br" />
					Cette installation permettra de passer et de recevoir des appels lorsque la voiture se trouvera hors
					de portée des réseaux cellulaires traditionnels.
				</p>
			</div>
		</div>
	</div>
</template>

<style scoped>
.communication-container {
	display: flex;
	gap: 2em;
	align-items: center;
	max-width: 1250px;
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
	}

	h2,
	h4 {
		text-align: center;
	}
}
</style>