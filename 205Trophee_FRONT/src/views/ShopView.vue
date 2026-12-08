<script setup>
import ProductCard from '@/components/shop/ProductCard.vue';
import { getProducts } from '@/utils/productApi';
import { onBeforeMount, ref } from 'vue';

const ProductsList = ref([]);

// onBeforeMount(() => {
// 	getProducts().then((products) => {
// 		ProductsList.value = products;
// 	});
// })
</script>

<template>
	<main class="MainView">
		<div class="logo-container">
			<img src="@/assets/logo.png" alt="">
		</div>

		<div class="new-section-default-container">
			<section class="shop-container text-padding">
				<template v-for="product in ProductsList" v-if="ProductsList.length > 0">
					<ProductCard :product="product" />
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