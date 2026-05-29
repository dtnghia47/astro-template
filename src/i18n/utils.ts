import { defaultLang, routes, showDefaultLang, ui } from './ui';
import type { Lang } from './types';

export function getLangFromUrl(url: URL): Lang {
	const [, lang] = url.pathname.split('/');
	if (lang in ui) return lang as Lang;
	return defaultLang;
}

export function useTranslations(lang: Lang) {
	return function t(key: keyof (typeof ui)[typeof defaultLang]) {
		return ui[lang][key] || ui[defaultLang][key];
	};
}

function translateRouteSegment(segment: string, locale: string) {
	if (locale === 'vi' && segment in routes.vi) {
		return routes.vi[segment as keyof typeof routes.vi];
	}
	if (locale === defaultLang) {
		const match = Object.entries(routes.vi).find(([, value]) => value === segment);
		return match?.[0] ?? segment;
	}
	return segment;
}

export function useTranslatedPath(lang: Lang) {
	return function translatePath(path: string, locale: string = lang) {
		const normalized = path.endsWith('/') && path !== '/' ? path.slice(0, -1) : path;
		const segments = normalized.replace(/^\//, '').split('/').filter(Boolean);
		const translatedSegments = segments.map((segment, index) =>
			index === 0 ? translateRouteSegment(segment, locale) : segment,
		);
		const translatedPath = translatedSegments.length ? `/${translatedSegments.join('/')}` : '/';
		return !showDefaultLang && locale === defaultLang ? translatedPath : `/${locale}${translatedPath}`;
	};
}

export function getPathWithoutLang(url: URL) {
	const lang = getLangFromUrl(url);
	const parts = url.pathname.split('/').filter(Boolean);
	const rest = lang === defaultLang ? parts : parts.slice(1);
	if (!rest.length) return '/';

	const segments = rest.map((segment, index) => {
		if (index !== 0) return segment;
		return translateRouteSegment(segment, defaultLang);
	});

	return `/${segments.join('/')}`;
}

export function switchLanguagePath(url: URL, targetLang: Lang) {
	return useTranslatedPath(targetLang)(getPathWithoutLang(url), targetLang);
}

export function blogPostPath(lang: Lang, postId: string) {
	const slug = postId.replace(/^(en|vi)\//, '');
	return useTranslatedPath(lang)(`/blog/${slug}`);
}

export function getBlogSlug(postId: string) {
	return postId.replace(/^(en|vi)\//, '');
}

export function getPostsForLang<T extends { id: string }>(posts: T[], lang: Lang) {
	return posts.filter((post) => post.id.startsWith(`${lang}/`));
}
