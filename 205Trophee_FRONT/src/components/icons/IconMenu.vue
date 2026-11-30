<script setup>
const props = defineProps({
	size: {
		type: Number,
		required: false,
		default: 30
	},
	fill: {
		type: String,
		required: false,
		default: '#000000'
	},
});
</script>

<template>
	<svg xmlns="http://www.w3.org/2000/svg" :width="size" :height="size" viewBox="0 0 24 24" fill="none">
		<path d="M4 6H20M4 12H20M4 18H20" :stroke="fill" stroke-width="2" stroke-linecap="round"
			stroke-linejoin="round" />
	</svg>
</template>