<script setup>
import PhotoCarrousel from '../Carrousel/PhotoCarrousel.vue';
import photoCarrouselList from '@/utils/photoCarrouselCom.js';
import SectionTitle from '../SectionTitle.vue';

const photoModules = import.meta.glob('/src/assets/carrouselCom/*.{jpg,jpeg,png,webp}', {
    eager: true,
    import: 'default',
});

const photos = photoCarrouselList.map((filename, index) => {
    const imagePath = Object.keys(photoModules).find(path =>
        path.endsWith(`/${filename}`)
    );

    return {
        src: imagePath ? photoModules[imagePath] : null,
        alt: `Photo ${index + 1}`,
    };
}).filter(photo => photo.src);

</script>

<template>
	<div class="new-section-default-container section-5-container text-padding">
		<section>
			<SectionTitle h2="Le système en images" />
			<PhotoCarrousel :images="photos" :gap="16" />
		</section>
	</div>
</template>

<style scoped>
.section-5-container {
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