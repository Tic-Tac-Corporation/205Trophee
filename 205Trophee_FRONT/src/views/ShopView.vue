<script setup>
import ProductCard from '@/components/shop/ProductCard.vue';
import { getProducts } from '@/utils/productApi';
import { ref, watch } from 'vue';
import { useSecretTrigger } from '@/composables/useSecretTrigger';

const ProductsList = ref([]);

const { isActivated } = useSecretTrigger('prout');

// Le chargement des produits est déclenché uniquement après le mot secret
watch(isActivated, async (activated) => {
	if (activated) {
		ProductsList.value = await getProducts();
	}
});
</script>

<template>
	<main class="MainView">
		<div class="logo-container">
			<img src="@/assets/logo.png" alt="">
		</div>

		<div class="new-section-default-container">
			<section class="shop-container text-padding">
				<template v-if="ProductsList.length > 0">
					<ProductCard
						v-for="product in ProductsList"
						:key="product._id"
						:product="product"
					/>
				</template>

				<template v-else>
					Boutique en cours de construction, revenez plus tard pour découvrir nos produits !
				</template>
			</section>
		</div>
	</main>
</template>

<style scoped>
.logo-container {
	display: flex;
	justify-content: center;
	padding-top: 7em;
}

.logo-container img {
	height: 30vh;
}

.shop-container {
	min-height: 70vh;
	display: flex;
	flex-wrap: wrap;
	justify-content: center;
	gap: 2em;
}
</style>
