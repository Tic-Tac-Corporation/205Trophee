<script setup>
import SectionTitle from '../SectionTitle.vue';
import IconFullScreen from '../SVG/IconFullScreen.vue';
import IconGear from '../SVG/IconGear.vue';
import IconPlay from '../SVG/IconPlay.vue';
import IconTwitch from '../SVG/IconTwitch.vue';

</script>

<template>
	<div class="new-section-default-container text-padding">
		<section class="communication-container">
			<div class="frame">
				<div class="screen">
					<video src="@/assets/Video/Extraitroulage.mp4" autoplay muted loop playsinline></video>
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
				<SectionTitle h2="Vivre le raid en direct" />
				<p>
					Les essais du système puis certains moments du raid seront retransmis sur Twitch.
					La continuité du direct dépendra de la disponibilité de la liaison Starlink et des conditions
					rencontrées sur le terrain.
					<div class="thin-br" />
					Lorsque la diffusion sera indisponible, les images continueront d’être enregistrées localement afin
					d'être publiées ultérieurement.
				</p>

				<br>
				<a href="https://205dtf.fr/twitch" target="_blank">
					<IconTwitch :size="30" />
					<span>Rejoindre notre chaîne Twitch</span>
				</a>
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

h2 {
	text-align: left;
}

video {
	object-fit: cover;
	width: 100%;
}

a {
	background-color: var(--color-orange);
	display: flex;
	gap: 1em;
	padding: 0.3em 0.7em;
	border-radius: 0.3em;
	width: fit-content;
	outline: none;
	text-decoration: none;
	border: none;
}

.frame {
	background-color: black;
	padding: 0.5em;
	border-radius: 1em;
}

.screen {
	width: 100%;
	position: relative;
	border-radius: 1em;
	overflow: hidden;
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
	animation: 33s player linear infinite;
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