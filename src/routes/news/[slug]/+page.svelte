<script>
	import { browser } from '$app/environment';
	import { page } from '$app/stores';
	import { newsCategory } from '$lib/data/news.js';
	export let data;
	$: story = data.story;
	$: query = browser && newsCategory($page.url.searchParams.get('category')) === story.category
		? '?category=' + encodeURIComponent(story.category) : '';
</script>
<svelte:head><title>{story.title} - AID Lab</title></svelte:head>
<article class="section">
	<a href="/{query}#{story.slug}">← Latest News / 最新ニュース</a>
	<header>{story.date} · {story.category}</header>
	<h1>{story.title}</h1>
	<h2 lang="ja">{story.ja}</h2>
	<p>{@html story.content}</p>
	<p lang="ja">{@html story.contentJapanese}</p>
	{#each story.photos || [] as photo}
		<figure>
			<a href={photo.src}><img src={photo.src} alt={photo.caption} loading="lazy" class:campus={story.slug === 'graz'} class:portrait={photo.portrait} class:logo={story.logo} class:party={story.slug === 'farewell-michael'}></a>
			<figcaption>
				{photo.caption} / <span lang="ja">{photo.ja}</span>
				{#if photo.credit}
					<small>
						<a href={photo.credit.source}>{photo.credit.author}</a>
						{#if photo.credit.license}
							· <a href={photo.credit.licenseUrl}>{photo.credit.license}</a>
						{/if}
						{#if photo.credit.resized} · Resized / 縮小掲載{/if}
					</small>
				{/if}
			</figcaption>
		</figure>
	{/each}
	<a href="/{query}#{story.slug}">← Latest News / 最新ニュース</a>
</article>
<style>
	article.section { max-width:780px; margin:2rem auto; overflow-wrap:anywhere }
	header { margin-top:2rem; color:var(--dark-blue) }
	h1 { color:#163f50; line-height:1.25; font-size:clamp(1.6rem,4vw,2.3rem) }
	article.section h2 { font:500 1.08rem/1.6 sans-serif; margin-top:.45rem }
	p, figure { margin-bottom:1.6rem }
	article :global(a) { color:var(--primary-blue) }
	img { display:block; width:100%; border-radius:6px }
	small { display:block; margin-top:.25rem }
	.logo { max-width:440px; max-height:260px; object-fit:contain; border-radius:0; margin:2rem auto }
	.campus { aspect-ratio:3/2; object-fit:cover; object-position:center 54% }
	.portrait { max-width:440px; margin:auto }
	.party { aspect-ratio:1.58; object-fit:cover; object-position:top }
	figcaption { font-size:.9rem; color:#526570; margin-top:.5rem }
</style>
