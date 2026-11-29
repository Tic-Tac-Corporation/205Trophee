<script setup>
</script>

<template>
	<div class="section-default-container text-padding">
		<div class="communication-container">
			<img src="@/assets/carrousel/IMG_4153.jpeg" alt="Dispositif de communication embarqué" />
			<div>
				<h4 class="text-orange">Le poste de diffusion embarqué</h4>
				<h2>Tout contrôler depuis la voiture</h2>
				<p>
					Installée devant la place passager, tal tablette constitue le point de contrôle du système.
					Elle permet de consulter les deux caméras, de vérifier l'enregistrement local et de suivre l'état de
					la liaison Starlink.
					<div class="thin-br" />
					Les serveurs embarqués centralisent les flux et conservent une copie des images sur le disque de 2
					To. En cas d'interruption de la connection satellite, l'enregistrement continue localement afin de
					préserver les séquences réalisées sur le terrain.
				</p>
			</div>
		</div>
	</div>
</template>

<style scoped>
.section-default-container {
	background-color: #141414;
	background-image: url(@/assets/topographie.png);
	color: white;
}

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