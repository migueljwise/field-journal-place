import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';
import { getSpaces } from '../published';

export async function GET(context) {
	const posts = await getSpaces();
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		items: posts.map((post) => ({
			...post.data,
			link: `/peoplespacespnw/${post.id}/`,
		})),
	});
}
