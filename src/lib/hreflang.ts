import type { CollectionEntry } from 'astro:content';
import type { HreflangAlternate } from '../components/BaseHead.astro';
import { SITE_URL } from '../consts';
import { languages } from '../i18n/ui';
import type { Lang } from '../i18n/types';
import {
	buildTranslationMap,
	getLangFromPostId,
	type BlogEntry,
} from './blog';
import { blogPostPath, switchLanguagePath, useTranslatedPath } from '../i18n/utils';

function absoluteUrl(path: string) {
	return new URL(path, SITE_URL).href;
}

export function buildPostAlternates(
	post: CollectionEntry<'blog'>,
	translationMap: Map<string, Partial<Record<Lang, string>>>,
): HreflangAlternate[] {
	const alternates: HreflangAlternate[] = [];
	const key = post.data.translationKey;

	for (const locale of Object.keys(languages) as Lang[]) {
		let path: string;
		if (key) {
			const slug = translationMap.get(key)?.[locale];
			path = slug ? blogPostPath(locale, `${locale}/${slug}`) : useTranslatedPath(locale)('/blog');
		} else if (getLangFromPostId(post.id) === locale) {
			path = blogPostPath(locale, post.id);
		} else {
			continue;
		}
		alternates.push({ hreflang: locale, href: absoluteUrl(path) });
	}

	return alternates;
}

export function buildPageAlternates(url: URL): HreflangAlternate[] {
	return (Object.keys(languages) as Lang[]).map((locale) => ({
		hreflang: locale,
		href: absoluteUrl(switchLanguagePath(url, locale)),
	}));
}

export function getTranslationMapFromPosts(posts: BlogEntry[]) {
	return buildTranslationMap(posts);
}
