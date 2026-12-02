<script lang="ts" module>
	export type Mark = 'miss' | 'hit' | 'sunk';
</script>

<script lang="ts">
	let { mark }: { mark: Mark } = $props();
</script>

{#if mark === 'miss'}
	<svg class="mark" viewBox="0 0 20 20" aria-hidden="true">
		<circle cx="10" cy="10" r="5.5" fill="none" stroke="currentColor" stroke-width="2.5" />
		<circle cx="10" cy="10" r="1.5" fill="currentColor" />
	</svg>
{:else if mark === 'hit'}
	<svg class="mark" viewBox="0 0 20 20" aria-hidden="true">
		<path d="M5 5 L15 15 M15 5 L5 15" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" />
	</svg>
{:else}
	<svg class="mark" viewBox="0 0 20 20" aria-hidden="true">
		<rect x="2.5" y="2.5" width="15" height="15" rx="2" fill="none" stroke="currentColor" stroke-width="2" />
		<path d="M6.5 6.5 L13.5 13.5 M13.5 6.5 L6.5 13.5" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" />
	</svg>
{/if}

<style>
	.mark {
		display: block;
		width: 80%;
		height: 80%;
	}
</style>
