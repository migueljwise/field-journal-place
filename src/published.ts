import { getCollection } from 'astro:content';

// Entries marked `draft: true` are left off the site.
export const getSpaces = () => getCollection('spaces', ({ data }) => !data.draft);
export const getArticles = () => getCollection('writing', ({ data }) => !data.draft);
