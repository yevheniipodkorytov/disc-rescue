import { getCollection, type CollectionEntry } from 'astro:content';

export type Game = CollectionEntry<'games'>;

const statusOrder = { available: 0, reserved: 1, given: 2 } as const;

/** All games: available first, then reserved, then given away; newest first within each. */
export async function getGames(): Promise<Game[]> {
  const games = await getCollection('games');
  return games.sort(
    (a, b) =>
      statusOrder[a.data.status] - statusOrder[b.data.status] ||
      b.data.added.getTime() - a.data.added.getTime(),
  );
}

export async function getAvailableGames(): Promise<Game[]> {
  return (await getGames()).filter((g) => g.data.status === 'available');
}

export const statusLabel = {
  available: 'Available',
  reserved: 'Reserved',
  given: 'Rescued',
} as const;
