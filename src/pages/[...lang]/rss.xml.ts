import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getPosts, langPaths, localizePath, useTranslations, type Lang } from '../../i18n';

export const prerender = true;

export function getStaticPaths() {
	return langPaths();
}

export const GET: APIRoute = async ({ props, site }) => {
	const lang = props.lang as Lang;
	const t = useTranslations(lang);
	const posts = await getPosts(lang);

	return rss({
		title: 'Dušan Osmokrović',
		description: t('blog.description'),
		site: site!,
		customData: `<language>${lang === 'sr' ? 'sr-RS' : 'en-us'}</language>`,
		items: posts.map(post => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.date,
			categories: post.data.tags,
			link: localizePath(`/blog/${post.slug}`, lang),
		})),
	});
};
