<script setup>
import { RouterLink } from 'vue-router';
import IconMenu from './icons/IconMenu.vue';
import { ref } from 'vue';
import IconLogo from './icons/IconLogo.vue';
import IconTwitch from './SVG/IconTwitch.vue';
import IconYoutube from './SVG/IconYoutube.vue';
import IconInstagram from './SVG/IconInstagram.vue';
import FollowItem from './FollowItem.vue';

const menuIsTriggered = ref(false);

const triggerMenu = () => {
	if (menuIsTriggered.value === true) menuIsTriggered.value = false;
	else menuIsTriggered.value = true;

	return;
}

const closeMenu = () => {
	return menuIsTriggered.value = false;
}
</script>

<template>
	<header class="menu-main-container new-section-default-container">
		<section class="menu-container" :class="{ active: menuIsTriggered }">
			<div class="wrapping-purpose">
				<div class="menu-logo-container">
					<RouterLink to="/">
						<IconLogo class="menu-logo" />
					</RouterLink>
				</div>
				<IconMenu class="menu-icon" fill="var(--color-text)" @click="triggerMenu" />
			</div>

			<div class="menu-content">
				<RouterLink @click="closeMenu" to="/">Accueil</RouterLink>
				<RouterLink @click="closeMenu" to="/project">Le Projet</RouterLink>
				<RouterLink @click="closeMenu" to="/car">La Préparation</RouterLink>
				<RouterLink @click="closeMenu" to="/com">Le Système de Diffusion</RouterLink>
				<RouterLink @click="closeMenu" to="/sponsors">Sponsors</RouterLink>
				<RouterLink @click="closeMenu" to="/shop">La boutique</RouterLink>
			</div>

			<div class="follow-content">
				<div>Suivez-nous</div>
				<FollowItem title="Twitch" :size="20" />
				<FollowItem title="Youtube" :size="20" />
				<FollowItem title="Instagram" :size="20" />
			</div>
		</section>
	</header>
</template>

<style scoped>
header * {
	transition: all 0.2s ease-in-out;
	user-select: none;
}

.menu-main-container {
	display: flex;
	justify-content: center;
	align-items: stretch;
	font-family: 'russo-one';
	font-size: 15px;
	width: 100%;
	z-index: 10;
	position: fixed;
	top: 0.5em;
}

.menu-logo-container,
.menu-container,
.follow-content {
	width: 100%;
	display: flex;
	justify-content: space-between;
	align-items: center;
	position: relative;
	margin-left: 1em;
	margin-right: 1em;
}

.menu-logo-container,
.follow-content {
	width: 200px;
}

.menu-content,
.follow-content {
	width: fit-content;
	background-color: var(--color-text-inverted);
	padding: 0.3em 1.2em;
	display: flex;
	gap: 1.2em;
	border-radius: 3em;
	-webkit-box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.2);
	box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.2);
}

a {
	color: var(--color-text) !important;
	border: none !important;
}

.menu-content a.router-link-exact-active {
	color: var(--color-orange) !important;
}

.menu-icon {
	display: none;
}

@media (max-width: 1210px) {
	.menu-main-container {
		top: 0em;
		-webkit-box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.2);
		box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.2);
	}

	.menu-icon {
		display: block;
		margin-left: auto;
		margin-right: 2em;
	}

	.menu-container {
		background-color: var(--color-text-inverted);
		padding: 0.8em;
		align-items: flex-start;
		flex-direction: column;
		margin: 0em;
	}

	.menu-content,
	.menu-logo-container {
		box-shadow: none;
	}

	.wrapping-purpose {
		width: 100%;
	}

	.menu-logo-container {
		display: flex;
		align-items: center;
		padding: 0;

		position: absolute;
		left: -0.7em;
		top: 50%;
		transform: translateY(-50%);
	}

	.menu-container:not(.active) .menu-content,
	.follow-content {
		display: none;
	}

	.menu-container.active .menu-content {
		width: 100%;
		flex-direction: column;
		align-items: center;
		gap: 1.2em;
	}
}
</style>