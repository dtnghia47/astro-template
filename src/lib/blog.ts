import { getCollection, type CollectionEntry } from 'astro:content';
import { POSTS_PER_PAGE } from '../consts';
import type { Lang } from '../i18n/types';
import { defaultLang } from '../i18n/ui';
import { blogPostPath, getBlogSlug, getLangFromUrl, getPostsForLang } from '../i18n/utils';

export type BlogEntry = CollectionEntry<'blog'>;

export async function getPublishedPosts(lang?: Lang) {
	const posts = await getCollection('blog', ({ data }) => !data.draft);
	const sorted = posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
	return lang ? getPostsForLang(sorted, lang) : sorted;
}

export function getLangFromPostId(postId: string): Lang {
	return postId.startsWith('vi/') ? 'vi' : 'en';
}

export function getHeroAlt(post: BlogEntry) {
	return post.data.heroImageAlt ?? post.data.title;
}

export function buildTranslationMap(posts: BlogEntry[]) {
	const map = new Map<string, Partial<Record<Lang, string>>>();

	for (const post of posts) {
		const key = post.data.translationKey;
		if (!key) continue;
		const lang = getLangFromPostId(post.id);
		const slug = getBlogSlug(post.id);
		const entry = map.get(key) ?? {};
		entry[lang] = slug;
		map.set(key, entry);
	}

	return map;
}

export function getTranslatedBlogPath(
	url: URL,
	targetLang: Lang,
	translationMap: Map<string, Partial<Record<Lang, string>>>,
	posts: BlogEntry[],
) {
	const lang = getLangFromUrl(url);
	const parts = url.pathname.split('/').filter(Boolean);
	const offset = lang === defaultLang ? 0 : 1;
	const isBlogPost = parts[offset] === 'blog' && parts.length > offset + 1;

	if (!isBlogPost) return null;

	const slug = parts[offset + 1];
	const currentPost = posts.find(
		(p) => getLangFromPostId(p.id) === lang && getBlogSlug(p.id) === slug,
	);
	if (!currentPost?.data.translationKey) return null;

	const translatedSlug = translationMap.get(currentPost.data.translationKey)?.[targetLang];
	if (!translatedSlug) return null;

	return blogPostPath(targetLang, `${targetLang}/${translatedSlug}`);
}

export function paginatePosts<T>(posts: T[], page: number, perPage = POSTS_PER_PAGE) {
	const totalPages = Math.max(1, Math.ceil(posts.length / perPage));
	const currentPage = Math.min(Math.max(1, page), totalPages);
	const start = (currentPage - 1) * perPage;
	return {
		posts: posts.slice(start, start + perPage),
		currentPage,
		totalPages,
		perPage,
		totalPosts: posts.length,
	};
}

export function getAdjacentPosts(posts: BlogEntry[], current: BlogEntry) {
	const index = posts.findIndex((p) => p.id === current.id);
	return {
		prev: index < posts.length - 1 ? posts[index + 1] : undefined,
		next: index > 0 ? posts[index - 1] : undefined,
	};
}

export function getPostsByTag(posts: BlogEntry[], tag: string) {
	const normalized = tag.toLowerCase();
	return posts.filter((post) =>
		post.data.tags.some((t) => t.toLowerCase() === normalized),
	);
}

export function getAllTags(posts: BlogEntry[]) {
	const tags = new Set<string>();
	for (const post of posts) {
		for (const tag of post.data.tags) tags.add(tag);
	}
	return [...tags].sort((a, b) => a.localeCompare(b));
}

export function estimateReadingTime(text: string) {
	const words = text.trim().split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.ceil(words / 200));
}
