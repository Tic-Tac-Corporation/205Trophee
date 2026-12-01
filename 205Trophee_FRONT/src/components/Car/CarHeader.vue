<script setup>
</script>

<template>
	<header>
		<div class="header-background">
			<div class="header-title">
				<div class="russo-one">
					une 205,
					<br>
					une <span>histoire</span>
					<br>
					à continuer
				</div>
			</div>

		</div>
	</header>
</template>

<style scoped>
header {
	overflow: hidden;
	max-height: 700px;
}

header .header-background {
	background-image: url('@/assets/preparation_header.jpg');
	background-repeat: no-repeat;
	background-size: cover;
	background-position: center;
	height: 700px;

	display: flex;
	justify-content: flex-start;
	align-items: center;
}

header .header-title {
	max-width: 100vw;
	text-transform: uppercase;
	font-size: 5em;
	font-weight: bold;
	color: white;
	margin-left: 2em;
	text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
	line-height: 1.2em;
}

header .header-title .header-subtitle {
	font-size: medium;
	font-weight: normal;
	text-shadow: none;
	line-height: normal;
}

header .header-title span {
	color: var(--color-orange);
}

@media (max-width: 1024px) {
	header .header-title {
		padding: 0.2em;
		margin-left: 0em;
		font-size: 3em;
	}
}
</style>