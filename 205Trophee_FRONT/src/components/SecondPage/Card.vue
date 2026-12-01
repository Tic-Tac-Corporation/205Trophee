<script setup>
import { computed } from 'vue'

const props = defineProps({
	title: {
		type: String,
		required: true,
	},
	backgroundUrl: {
		type: String,
		required: true,
	},
	link: {
		type: String,
		required: true,
	},
});


const bgStyle = computed(() => ({
	backgroundImage: `url(${new URL(`../../assets/${props.backgroundUrl}`, import.meta.url).href})`
}))
</script>

<template>
	<RouterLink class="card-container no-link russo-one" :to="link">
		<h3 class="link">{{ title }}</h3>
		<div class="background" :style="bgStyle">
			<div class="title">
				<span>{{ title }}</span>
			</div>
		</div>
	</RouterLink>
</template>

<style scoped>
.card-container {
	min-width: 300px;
	width: 30%;
	max-height: 40vh;
	height: 40vh;
	cursor: pointer;
}

div.background {
	background-position: center;
	background-repeat: no-repeat;
	background-size: cover;
	height: calc(40vh - 4em);
	border-radius: 0.3em;
	overflow: hidden;
}

div.title {
	transition: all 0.2s ease-in-out;
	opacity: 0;
	font-size: 30px;
	color: white;
	width: 100%;
	height: 102%;
	display: flex;
	justify-content: center;
	align-items: center;
	backdrop-filter: blur(2px);
	user-select: none;
	text-shadow: 2px 2px 5px rgba(0, 0, 0, 1);
	padding: 1em;
}

div.title span {
	text-align: center;
}

.link {
	text-align: center;
	color: var(--color-text);
	padding: 0.3em 0.5em;
}

.card-container:hover div.title {
	opacity: 1;
}

@media (max-width: 1024px) {
	.card-container {
		max-width: 50vw;
		width: 100%;
		max-height: 32vh;
		height: 32vh;
	}

	div.background {
		height: calc(35vh - 2em);
	}

	.card-container div.title {
		opacity: 1;
	}

	.link {
		display: none;
	}
}
</style>
