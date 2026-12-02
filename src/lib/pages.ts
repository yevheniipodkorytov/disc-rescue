import { getCollection, type CollectionKey, type CollectionEntry } from 'astro:content';

type PageCollection = 'home' | 'gamesPage' | 'request' | 'donate' | 'privacy' | 'notFound';

/** Load a page's content (each page collection holds exactly one YAML file). */
export async function getPage<C extends PageCollection & CollectionKey>(
  collection: C,
): Promise<CollectionEntry<C>['data']> {
  const [entry] = await getCollection(collection);
  if (!entry) throw new Error(`Missing content for page "${collection}" in src/content/pages/`);
  return entry.data;
}
