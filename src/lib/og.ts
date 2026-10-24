import { readFile } from 'node:fs/promises';
import satori from 'satori';
import sharp from 'sharp';
import { Resvg } from '@resvg/resvg-js';

const fontFile = (file: string) => readFile(`src/assets/fonts/${file}`);

const assets = (async () => {
	const [mono400, mono500, sans400, avatar] = await Promise.all([
		fontFile('GeistMono-Regular.ttf'),
		fontFile('GeistMono-Medium.ttf'),
		fontFile('Geist-Regular.ttf'),
		sharp('src/assets/avatar.png').resize(96, 96, { kernel: 'nearest' }).png().toBuffer(),
	]);
	return {
		fonts: [
			{ name: 'Geist Mono', data: mono400, weight: 400 as const },
			{ name: 'Geist Mono', data: mono500, weight: 500 as const },
			{ name: 'Geist', data: sans400, weight: 400 as const },
		],
		avatar: `data:image/png;base64,${avatar.toString('base64')}`,
	};
})();

const colors = {
	background: '#0A0A0B',
	foreground: '#EDEDEF',
	muted: '#8B8B93',
	border: 'rgba(237, 237, 239, 0.08)',
	signal: '#00D2BE',
};

type Node = { type: string; props: Record<string, unknown> };

const h = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({
	type,
	props: { style, children },
});

export async function renderOgImage({ command, title, description }: { command: string; title: string; description: string }) {
	const { fonts, avatar } = await assets;

	const tree = h(
		'div',
		{
			width: 1200,
			height: 630,
			display: 'flex',
			backgroundColor: colors.background,
			backgroundImage: `linear-gradient(${colors.border} 1px, transparent 1px), linear-gradient(90deg, ${colors.border} 1px, transparent 1px)`,
			backgroundSize: '48px 48px',
			color: colors.foreground,
			fontFamily: 'Geist Mono',
		},
		h('div', { width: 1040, height: 486, margin: '72px 80px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }, [
			h('div', { display: 'flex', alignItems: 'center', fontSize: 26, color: colors.muted }, [
				h('span', { color: colors.signal, marginRight: 14 }, '$'),
				h('span', {}, command),
				h('span', { width: 14, height: 30, marginLeft: 10, backgroundColor: colors.signal }),
			]),
			h('div', { display: 'flex', flexDirection: 'column' }, [
				h('div', { display: 'flex', fontSize: title.length > 40 ? 56 : 68, fontWeight: 500, lineHeight: 1.15, letterSpacing: '-0.02em' }, title),
				h('div', { display: 'flex', marginTop: 24, fontFamily: 'Geist', fontSize: 28, lineHeight: 1.45, color: colors.muted }, description),
			]),
			h('div', { display: 'flex', alignItems: 'center', fontSize: 26 }, [
				{ type: 'img', props: { src: avatar, width: 48, height: 48, style: { borderRadius: 6, marginRight: 18 } } },
				h('span', { color: colors.muted }, '~/'),
				h('span', {}, 'dušan'),
				h('span', { marginLeft: 'auto', color: colors.muted }, 'dusanosmokrovic.rs'),
			]),
		]),
	);

	const svg = await satori(tree as Parameters<typeof satori>[0], { width: 1200, height: 630, fonts });
	return new Resvg(svg).render().asPng();
}
