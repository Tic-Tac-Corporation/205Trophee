<script setup>
import IconFullScreen from '../SVG/IconFullScreen.vue';
import IconGear from '../SVG/IconGear.vue';
import IconPlay from '../SVG/IconPlay.vue';
import IconTwitch from '../SVG/IconTwitch.vue';

</script>

<template>
	<div class="section-default-container text-padding">
		<div class="communication-container">
			<div class="frame">
				<div class="screen">
					<img src="@/assets/vuePP.jpg" alt="Dispositif de communication embarqué" />
					<div class="screen-overlay">
						<IconTwitch :size="50" />
						<div>Hors Ligne - Prochains essais à venir</div>
					</div>
				</div>
				<div class="screen-control">
					<IconPlay :size="20" fill="white" />
					<div class="video-progress">
						<div></div>
					</div>
					<IconGear :size="20" fill="white" />
					<IconFullScreen :size="20" fill="white" />
				</div>
			</div>
			<div>
				<h2>vivre le raid en <span class="text-orange">direct</span></h2>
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
	max-width: 80vw;
	border-radius: 1em;
}

h2 {
	text-align: left;
}

.frame {
	background-color: black;
	padding: 0.5em;
	border-radius: 1em;
}

.screen {
	width: 100%;
	position: relative;
}

.screen-overlay {
	position: absolute;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	width: 100%;
	height: 100%;
	backdrop-filter: blur(5px);
	font-size: large;
	text-align: center;
	color: white;
}

.screen-control {
	max-height: 20px;
	display: flex;
	align-items: center;
	gap: 0.7em;
}

.video-progress {
	width: 100%;
	height: 3px;
	border-radius: 3em;
	overflow: hidden;

}

@keyframes player {
	from {
		width: 0%;
	}

	to {
		width: 100%;
	}
}

.video-progress div {
	background-color: var(--color-orange);
	width: 20%;
	height: 100%;
	animation: 30s player linear infinite;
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