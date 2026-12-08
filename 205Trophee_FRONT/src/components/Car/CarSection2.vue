<script setup>
import PhotoCarrousel from '../Carrousel/PhotoCarrousel.vue';
import photoCarrouselList from '@/utils/photoCarrousel.js';
import SectionTitle from '../SectionTitle.vue';

const photoModules = import.meta.glob('/src/assets/carrousel/*.{jpg,jpeg,png,webp}', {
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
	<div class="new-section-default-container text-padding">
		<section>
			<SectionTitle h2="La préparation en images" />
			<PhotoCarrousel :images="photos" :gap="16" />
		</section>
	</div>
</template>

<style scoped></style>