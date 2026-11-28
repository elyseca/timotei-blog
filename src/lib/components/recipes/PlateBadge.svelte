<script lang="ts">
	import { t } from '$lib/i18n.svelte';
	import PlateSVG from './PlateSVG.svelte';

	// Marks a meal that follows the plate method. `link` (recipe page) points to the approach page.
	let { link = false }: { link?: boolean } = $props();
	const title = $derived(
		t('Follows the plate method: half vegetables, a quarter carbs, a quarter protein')
	);
</script>

{#if link}
	<a href="/recipes/approach" class="brutal-tag inline-flex items-center gap-1.5 bg-white" {title}>
		<span aria-hidden="true" class="inline-flex"><PlateSVG size={16} /></span>
		{t('Plate method')}
	</a>
{:else}
	<span
		class="inline-flex items-center gap-1.5 font-mono text-xs font-bold tracking-wide uppercase"
		{title}
	>
		<span aria-hidden="true" class="inline-flex"><PlateSVG size={14} /></span>
		{t('Plate method')}
	</span>
{/if}
