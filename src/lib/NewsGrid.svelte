<script lang="ts">
	import { browser } from '$app/environment';
	import { goto } from '$app/navigation';
	import { page } from '$app/stores';
	import { news, newsCategories, newsCategory } from '$lib/data/news.js';

	const filters = ['All', ...newsCategories].map(name => ({
		name,
		count: name === 'All' ? news.length : news.filter(story => story.category === name).length
	}));

	$: current = browser ? newsCategory($page.url.searchParams.get('category')) : null;
	$: selected = filters.find(filter => filter.name === current)?.name ?? 'All';
	$: visible = selected === 'All' ? news : news.filter(story => story.category === selected);

	function selectCategory(name: string) {
		const url = new URL($page.url);
		if (name === 'All') url.searchParams.delete('category');
		else url.searchParams.set('category', name);
		if (url.pathname === '/') url.hash = 'news';
		goto(url, { keepFocus: true, noScroll: true, replaceState: true });
	}
</script>

<div class="filters" role="group" aria-label="Filter news by category / カテゴリーで絞り込む">
	{#each filters as filter}
		<button type="button" aria-pressed={selected === filter.name}
			on:click={() => selectCategory(filter.name)}>
			{filter.name} <small>{filter.count}</small>
		</button>
	{/each}
</div>

<div class="stories">
	{#each visible as story (story.slug)}
		<a id={story.slug} href="/news/{story.slug}{selected === 'All' ? '' : '?category=' + encodeURIComponent(selected)}">
			<div class="cover">
				{#if story.portraits}
					<div class="portraits">
						{#each story.portraits as portrait}
							<img src={portrait} alt="" loading="lazy">
						{/each}
					</div>
				{:else if story.cover}
					<img src={story.cover} alt="" loading="lazy" class:diagram={story.cover.startsWith('/images/projects/') && story.project !== 'varifocal-vac'}
						class:logo={story.category === 'Service' || story.logo}
						class:door={story.slug === 'aid-lab'} class:naist={story.slug === 'phd'} class:institute={story.slug === 'graz'} class:party={story.slug === 'farewell-michael'}>
				{:else}
					<strong>{story.label || story.category}</strong>
				{/if}
			</div>
			<div class="meta">{story.date} &nbsp; · &nbsp; {story.category}</div>
			<b>{story.title}</b>
			<span lang="ja">{story.ja}</span>
		</a>
	{/each}
</div>

<style>
	.filters { display:flex; flex-wrap:wrap; gap:.45rem; margin:0 0 1.5rem }
	button {
		display:inline-flex; gap:.42rem; align-items:center; padding:.48rem .68rem;
		background:white; border:1px solid #bbd8d8; border-radius:6px; cursor:pointer;
		font:inherit; font-weight:600; font-size:.85rem; line-height:1.35; color:#155361;
	}
	button:hover { background:var(--light-mint); border-color:var(--teal) }
	button[aria-pressed="true"] { background:#075c67; border-color:#075c67; color:white }
	button:focus-visible { outline:2px solid #167888; outline-offset:3px }
	small { font-size:.85em; font-variant-numeric:tabular-nums; opacity:.85 }
	.door { object-position:center 42%; transform:scale(1.45) }
	.naist { object-position:30% center }
	.institute { object-position:center 52%; transform-origin:left center; transform:scale(1.24) }
	.stories { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:2rem 1.35rem }
	a { color:#163f50; text-decoration:none; display:block }
	.cover { aspect-ratio:5/3; overflow:hidden; border-radius:8px; display:grid; grid-template:100% / minmax(0,1fr); place-items:center;
		background:repeating-radial-gradient(circle at 100% 100%,transparent 0 13px,#02809022 14px 15px),linear-gradient(125deg,#d8f3ec,#e3edf8); }
	strong { font: bold 1.5rem/1.25 'Libre Baskerville',serif; text-align:center; padding:1rem; color:#075673 }
	img { width:100%; height:100%; min-height:0; object-fit:cover; display:block }
	.portraits { display:flex; gap:3%; justify-content:center; align-items:center; width:100%; height:100% }
	.portraits img { width:28%; height:auto; aspect-ratio:1; border-radius:50%; border:2px solid white }
	.portraits img:only-child { width:45% }
	.diagram { object-fit:contain; background:white; border:1px solid var(--border-color); border-radius:inherit }
	.logo { object-fit:contain; background:#fff; padding:9%; border:1px solid var(--border-color); border-radius:inherit }
	.party { object-position:50% 15% }
	.meta { font-size:.82rem; font-weight:600; color:#006974; margin:.8rem 0 .3rem }
	.meta::after { content:"↗"; float:right; font-size:1rem }
	b { display:block; font-size:1.12rem; line-height:1.35 }
	span { display:block; font-size:.86rem; margin-top:.3rem; color:#526570 }
	a:hover b, a:focus-visible b { color:var(--dark-blue); text-decoration:underline }
	@media(max-width:800px){ .stories { grid-template-columns:repeat(2,minmax(0,1fr)) } }
	@media(max-width:530px){ .stories { grid-template-columns:1fr } }
</style>
