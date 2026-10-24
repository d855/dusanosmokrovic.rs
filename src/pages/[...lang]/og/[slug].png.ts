import type { APIRoute } from 'astro';
import { getPosts, languages, defaultLang, useTranslations, type Lang } from '../../../i18n';
import { renderOgImage } from '../../../lib/og';

export const prerender = true;

export async function getStaticPaths() {
	const langs = Object.keys(languages) as Lang[];
	const paths = await Promise.all(langs.map(async lang => {
		const t = useTranslations(lang);
		const langParam = lang === defaultLang ? undefined : lang;
		const posts = (await getPosts(lang)).map(post => ({
			params: { lang: langParam, slug: post.slug },
			props: { command: `cat ./blog/${post.slug}.md`, title: post.data.title, description: post.data.description },
		}));
		return [
			{
				params: { lang: langParam, slug: 'index' },
				props: { command: 'whoami', title: 'Dušan Osmokrović', description: `${t('hero.before')}${t('hero.highlight')}${t('hero.after')}` },
			},
			...posts,
		];
	}));
	return paths.flat();
}

export const GET: APIRoute = async ({ props }) => {
	const png = await renderOgImage(props as { command: string; title: string; description: string });
	return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
