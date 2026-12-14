<script lang="ts">
	export let type: string;
	export let href: string;
	export let variant: 'card' | 'detail' | 'inline';

	const external = 'M13 4h7v7m0-7L10 14m0-9H5a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-5';
	const document = 'M14 3H5v18h14V8l-5-5v5h5M9 12h6m-6 4h5';
	const resources: Record<string, [string, string]> = {
		journal: ['Journal', 'M5 18V5a2 2 0 0 1 2-2h12v14H7a2 2 0 0 0 0 4h12m-1-4v4M9 7h6'],
		conference: ['Conference', external],
		ieee: ['IEEE Xplore', external],
		arxiv: ['arXiv', document],
		preprint: ['Preprint', document],
		slides: ['Slides', 'M3 4h18v12H3zM12 16v5m-4 0h8M7 12l3-3 3 2 4-4'],
		video: ['Video', 'M6 4l13 8-13 8z'],
		project: ['Project', 'M12 3 2 8l10 5 10-5zM2 12l10 5 10-5M2 16l10 5 10-5']
	};
	$: [label, path] = resources[type] ?? [type, external];
</script>

<a {href} class={variant} target="_blank" rel="noopener noreferrer">
	<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
		stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
		<path d={path} />
	</svg>
	<span>{label}</span>
</a>

<style>
	a {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: .38em;
		line-height: 1.25;
		white-space: nowrap;
		text-decoration: none;
		color: var(--dark-blue);
		transition: background-color .2s, color .2s;
	}
	svg { display: block; flex: none; width: 1.1em; height: 1.1em; }
	span { display: block; }
	.card, .detail { border: 1px solid var(--mint); border-radius: 2rem; }
	.card { font-size: .83rem; padding: .34rem .62rem; }
	.detail {
		background: white;
		color: var(--primary-blue);
		border-width: 2px;
		font-weight: 600;
		padding: .56rem 1rem;
	}
	.inline { font-size: .86rem; padding: .18rem .2rem; }
	a:hover { color: var(--primary-blue); }
	.inline:hover { text-decoration: underline; }
	.card:hover, .detail:hover { background: var(--light-mint); }
</style>
