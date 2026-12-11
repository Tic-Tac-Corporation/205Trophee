import { onMounted, onBeforeUnmount, ref } from 'vue';

export function useSecretTrigger(secret) {
	const isActivated = ref(false);
	let input = '';

	const handleKeydown = (event) => {
		if (event.key.length !== 1) return;

		input += event.key.toLowerCase();

		// On conserve uniquement les derniers caractères nécessaires
		input = input.slice(-secret.length);

		if (input === secret.toLowerCase()) {
			isActivated.value = true;
			input = '';
		}
	};

	onMounted(() => {
		window.addEventListener('keydown', handleKeydown);
	});

	onBeforeUnmount(() => {
		window.removeEventListener('keydown', handleKeydown);
	});

	return { isActivated };
}
