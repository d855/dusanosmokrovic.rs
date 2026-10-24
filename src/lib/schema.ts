const site = 'https://dusanosmokrovic.rs';

export const person = {
	'@type': 'Person',
	'@id': `${site}/#person`,
	name: 'Dušan Osmokrović',
	url: `${site}/`,
	jobTitle: 'Software Engineer',
	email: 'mailto:dosmokrovic@yahoo.com',
	address: { '@type': 'PostalAddress', addressLocality: 'Belgrade', addressCountry: 'RS' },
	sameAs: ['https://github.com/d855', 'https://linkedin.com/in/dusanosmokrovic'],
	knowsAbout: ['Laravel', 'PHP', 'PostgreSQL', 'React', 'Large language models', 'Retrieval-augmented generation'],
};

export function homeSchema(lang: string, description: string) {
	return {
		'@context': 'https://schema.org',
		'@graph': [
			person,
			{
				'@type': 'WebSite',
				'@id': `${site}/#website`,
				url: `${site}/`,
				name: 'Dušan Osmokrović',
				description,
				inLanguage: lang,
				author: { '@id': person['@id'] },
			},
		],
	};
}

export function postSchema(post: {
	lang: string;
	url: string;
	image: string;
	title: string;
	description: string;
	date: Date;
	tags?: string[];
}) {
	return {
		'@context': 'https://schema.org',
		'@type': 'BlogPosting',
		headline: post.title,
		description: post.description,
		url: post.url,
		mainEntityOfPage: post.url,
		image: post.image,
		datePublished: post.date.toISOString(),
		inLanguage: post.lang,
		keywords: post.tags?.join(', '),
		author: person,
		publisher: { '@id': person['@id'] },
	};
}
