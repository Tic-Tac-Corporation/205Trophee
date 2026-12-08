<script setup>
import ContactFrame from '@/components/Contact/ContactFrame.vue';
import SponsorForm from '@/components/Contact/SponsorForm.vue';
import SponsorsHeader from '@/components/Sponsors/SponsorsHeader.vue';
import SponsorsSection1 from '@/components/Sponsors/SponsorsSection1.vue';
import SponsorsSection2 from '@/components/Sponsors/SponsorsSection2.vue';
import SponsorsSection3 from '@/components/Sponsors/SponsorsSection3.vue';
import SponsorsSection4 from '@/components/Sponsors/SponsorsSection4.vue';

</script>

<template>
	<main class="MainView">
		<SponsorsHeader />
		<SponsorsSection1 />
		<SponsorsSection2 />
		<SponsorsSection3 />
		<SponsorsSection4 />
		<br>
		<ContactFrame title="Devenir sponsor" id="form">
			<SponsorForm />
		</ContactFrame>
		<br>
	</main>
</template>

<style scoped></style>