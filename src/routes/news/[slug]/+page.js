import { error, redirect } from '@sveltejs/kit';
import { news } from '$lib/data/news.js';

// Keep the original acceptance announcement URL working on the static site.
export function entries() {
	return [...news.map(({ slug }) => ({ slug })), { slug: 'varifocal-accepted' }];
}

export function load({ params }) {
	if (params.slug === 'varifocal-accepted') redirect(308, '/news/varifocal-published');
	const story = news.find(item => item.slug === params.slug);
	if (!story) error(404, 'News item not found');
	return { story };
}
