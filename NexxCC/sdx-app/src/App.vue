<template>
	<div id="app">
		<sdx-header class="my-sdx-header" app-title="SDX-App"> Header</sdx-header>
		<sdx-button
			label="Show info"
			icon-name="icon-information-circle"
			@click="showInfo"></sdx-button>
	</div>
</template>

<script>
export default {
	methods: {
		showInfo() {
			document.querySelector('.my-sdx-header').showToast({
				description: 'An update is available.',
				type: 'general',
			});
		},
	},
};
</script>
