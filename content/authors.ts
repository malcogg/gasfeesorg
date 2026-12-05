export type Author = {
  id: string;
  name: string;
  slug: string;
  role: string;
  bio: string;
  avatarSrc: string;
};

/** Site default byline for articles and schema. */
export const defaultAuthorId = "raven" as const;

export const authors: Record<string, Author> = {
  raven: {
    id: "raven",
    name: "Raven",
    slug: "raven",
    role: "Editor",
    bio: "Raven covers gas fees, networks, and practical ways to spend less on-chain.",
    avatarSrc: "/authors/raven.jpg",
  },
};

export function getAuthor(idOrName: string = defaultAuthorId): Author {
  if (authors[idOrName]) return authors[idOrName];
  const byName = Object.values(authors).find(
    (author) => author.name.toLowerCase() === idOrName.toLowerCase(),
  );
  return byName ?? authors[defaultAuthorId];
}

export const defaultAuthor = authors[defaultAuthorId];
