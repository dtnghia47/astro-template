import { getCollection } from 'astro:content';
import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';
import { getBlogSlug, getPostsForLang } from '../i18n/utils';

export async function GET(context) {
	const posts = getPostsForLang(
		await getCollection('blog', ({ data }) => !data.draft),
		'en',
	);
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		items: posts.map((post) => ({
			...post.data,
			link: `/blog/${getBlogSlug(post.id)}/`,
		})),
	});
}
