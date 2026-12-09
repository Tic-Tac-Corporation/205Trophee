<script setup>
const props = defineProps({
	h2: {
		type: String,
		required: true
	},
	h4: {
		type: String,
		required: false,
		default: ""
	},
	centered: {
		type: Boolean,
		required: false,
		default: false
	}
});
</script>

<template>
	<div :class="{ 'section-title-container': true, centered }">
		<h4 v-if="h4" class="text-orange">{{ h4 }}</h4>
		<h2>
			<div class="mark-container">
				<div class="mark-1"></div>
				<div class="mark-2"></div>
			</div>
			<span>{{ h2 }}</span>
		</h2>
	</div>


</template>

<style scoped>
h2 {
	display: flex;
	gap: 0.2em;
	width: fit-content;
	margin-bottom: 0.5em;
}

h4 {
	margin-left: calc(59px + 0.3em);
}

.mark-container {
	display: flex;
	gap: 0.3em;
	overflow: hidden;
	width: 59px;
}

.mark-1,
.mark-2 {
	width: 12px;
	rotate: 30deg;
	height: 200%;
	position: relative;
	bottom: 10px;
	left: 6px;
}

.mark-1 {
	background: #D97A28;
	background: linear-gradient(0deg,
			rgba(217, 122, 40, 1) 0%,
			rgba(217, 122, 40, 0.4) 90%);
}

.mark-2 {
	background: #1E90FF;
	background: linear-gradient(0deg,
			rgba(30, 144, 255, 1) 0%,
			rgba(30, 144, 255, 0.4) 90%);
}

.section-title-container.centered h2,
.section-title-container.centered h4 {
	text-align: center;
	justify-content: center;
}

.section-title-container.centered {
	display: flex;
	flex-direction: column;
	align-items: center;
}

@media (max-width: 1300px) {
	.section-title-container {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	h2,
	h4 {
		text-align: center;
		justify-content: center;
	}

	h4 {
		margin-left: 0;
	}
}

@media (max-width: 600px) {
	h2 {
		position: relative;
	}

	.mark-container {
		position: absolute;
		width: 59px;
		height: 38px;
		left: 0;
	}

	.section-title-container span {
		z-index: 2;
	}
}
</style>