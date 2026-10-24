import { getCollection } from 'astro:content';
import { readingTime } from './lib/utils';

export const languages = { en: 'English', sr: 'Srpski' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

const en = {
	'meta.title': 'Dušan Osmokrović — Software Engineer',
	'meta.description': 'Software engineer building thoughtful, useful products for the web.',
	'nav.writing': 'blog',
	'nav.uses': 'uses',
	'nav.contact': 'contact',
	'blog.latest': 'latest',
	'blog.all': 'all posts',
	'blog.title': 'Blog — Dušan Osmokrović',
	'blog.description': 'Notes on AI, Laravel, Postgres and building software that holds up.',
	'uses.title': 'Uses — Dušan Osmokrović',
	'uses.description': 'The tools, stack and setup I use every day.',
	'uses.lead': 'The stuff I use every day to build software. Updated when something actually changes.',
	'notFound.title': '404 — Dušan Osmokrović',
	'notFound.message': 'This page doesn\'t exist. Maybe it never did.',
	'notFound.home': 'cd ~',
	'theme.dark': 'dark',
	'theme.light': 'light',
	'hero.before': 'I build ',
	'hero.highlight': 'AI-powered software that solves real problems',
	'hero.after': '. I care about good UX, clean architecture, and shipping work that holds up.',
	'fact.role': 'role',
	'fact.roleValue': 'software engineer',
	'fact.based': 'based',
	'fact.basedValue': 'belgrade, rs',
	'fact.stack': 'stack',
	'fact.local': 'local',
	'contact.lead': 'Have something good to build? Say hi.',
	'post.back': 'cd ..',
	'post.minRead': 'min read',
	'footer.builtWith': 'built with astro',
};

const sr: typeof en = {
	'meta.title': 'Dušan Osmokrović — softverski inženjer',
	'meta.description': 'Softverski inženjer. Pravim stvari za veb koje ljudi zaista koriste.',
	'nav.writing': 'blog',
	'nav.uses': 'alati',
	'nav.contact': 'kontakt',
	'blog.latest': 'najnovije',
	'blog.all': 'svi tekstovi',
	'blog.title': 'Blog — Dušan Osmokrović',
	'blog.description': 'Beleške o AI-ju, Laravelu, Postgresu i pravljenju softvera koji traje.',
	'uses.title': 'Alati — Dušan Osmokrović',
	'uses.description': 'Alati, stek i setup koje koristim svaki dan.',
	'uses.lead': 'Ono sa čim radim svaki dan. Menjam kad se nešto stvarno promeni.',
	'notFound.title': '404 — Dušan Osmokrović',
	'notFound.message': 'Ova stranica ne postoji. Možda nikad nije ni postojala.',
	'notFound.home': 'cd ~',
	'theme.dark': 'tamna',
	'theme.light': 'svetla',
	'hero.before': 'Pravim ',
	'hero.highlight': 'softver koji uz pomoć AI-ja rešava prave probleme',
	'hero.after': '. Volim dobar UX, čistu arhitekturu i kod koji radi i posle prvog deploya.',
	'fact.role': 'posao',
	'fact.roleValue': 'softverski inženjer',
	'fact.based': 'grad',
	'fact.basedValue': 'beograd, srbija',
	'fact.stack': 'stek',
	'fact.local': 'kod mene',
	'contact.lead': 'Imaš ideju koju vredi napraviti? Piši mi.',
	'post.back': 'cd ..',
	'post.minRead': 'min čitanja',
	'footer.builtWith': 'radi na astru',
};

const ui: Record<Lang, typeof en> = { en, sr };

export function useTranslations(lang: Lang) {
	return (key: keyof typeof en) => ui[lang][key];
}

const postWords: Record<Lang, Partial<Record<Intl.LDMLPluralRule, string>> & { other: string }> = {
	en: { one: 'post', other: 'posts' },
	sr: { one: 'tekst', few: 'teksta', other: 'tekstova' },
};

export function postCount(lang: Lang, n: number) {
	const words = postWords[lang];
	return `${n} ${words[new Intl.PluralRules(lang).select(n)] ?? words.other}`;
}

export function localizePath(path: string, lang: Lang) {
	return lang === defaultLang ? path : `/${lang}${path}`;
}

export function stripLang(pathname: string) {
	return pathname.replace(/^\/sr(?=\/|$)/, '') || '/';
}

export function langPaths() {
	return (Object.keys(languages) as Lang[]).map(lang => ({
		params: { lang: lang === defaultLang ? undefined : lang },
		props: { lang },
	}));
}

export async function getPosts(lang: Lang) {
	const posts = await getCollection('blog', ({ id, data }) => id.startsWith(`${lang}/`) && !data.draft);
	return posts
		.sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
		.map(post => ({
			...post,
			slug: post.id.slice(lang.length + 1),
			readingMinutes: readingTime(post.body ?? ''),
		}));
}
