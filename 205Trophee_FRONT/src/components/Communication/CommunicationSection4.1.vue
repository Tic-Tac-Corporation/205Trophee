<script setup lang="ts">
import SectionTitle from '../SectionTitle.vue';

</script>

<script setup>
</script>

<template>
	<div class="new-section-default-container text-padding">
		<section class="communication-container">
			<img src="@/assets/com_section4.1.jpg" alt="Dispositif de communication embarqué" />
			<div>
				<SectionTitle h4="Le poste de diffusion embarqué" h2="Tout contrôler depuis la voiture" />
				<p>
					Installée devant la place passager, la tablette constitue le point de contrôle du système.
					Elle permet de consulter les deux caméras, de vérifier l'enregistrement local et de suivre l'état de
					la liaison Starlink.
					<div class="thin-br" />
					Les serveurs embarqués centralisent les flux et conservent une copie des images sur le disque de 2
					To. En cas d'interruption de la connection satellite, l'enregistrement continue localement afin de
					préserver les séquences réalisées sur le terrain.
				</p>
			</div>
		</section>
	</div>
</template>

<style scoped>
.new-section-default-container {
	background-color: #141414;
	background-image: url(@/assets/topographie.png);
	color: white;
}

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
		flex-direction: column-reverse;
		justify-content: center;
	}

	h2,
	h4 {
		text-align: center;
	}
}
</style>