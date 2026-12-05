import { blockchains } from "@/content/blockchains";
import { isGoneSlug } from "@/content/gone";
import { posts } from "@/content/posts";
import { redirects } from "@/content/redirects";
import { topics } from "@/content/topics";
import { tools } from "@/content/tools";
import type { Post } from "@/lib/content/schemas";

export { blockchains, posts, redirects, topics, tools };
export type { Blockchain, Post, RedirectRule, Tool, Topic } from "@/lib/content/schemas";

function stripHtml(value: string) {
  return value
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function isIndexablePost(post: Post) {
  if (isGoneSlug(post.slug)) return false;
  if (post.cleanupStatus === "cleanup" || post.cleanupStatus === "noindex") return false;
  return stripHtml(post.html).length >= 50;
}

export const indexablePosts = posts.filter(isIndexablePost);

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function getIndexablePost(slug: string) {
  const post = getPost(slug);
  if (!post || !isIndexablePost(post)) return undefined;
  return post;
}

export function getTopic(slug: string) {
  return topics.find((topic) => topic.slug === slug);
}

export function getBlockchain(slug: string) {
  return blockchains.find((blockchain) => blockchain.slug === slug);
}

export function getTool(slug: string) {
  return tools.find((tool) => tool.slug === slug);
}

export function postsForSlugs(slugs: string[]) {
  return slugs.map(getPost).filter((post): post is Post => post !== undefined && isIndexablePost(post));
}

export function postsForTopic(slug: string) {
  const topic = getTopic(slug);
  if (!topic) return [];
  const featured = postsForSlugs(topic.featuredSlugs);
  const related = indexablePosts.filter((post) =>
    post.categories.some((category) => category.toLowerCase().includes(topic.name.toLowerCase().split(" ")[0])),
  );
  return [...new Map([...featured, ...related].map((post) => [post.slug, post])).values()];
}

export function postsForBlockchain(slug: string) {
  const blockchain = getBlockchain(slug);
  if (!blockchain) return [];
  const featured = postsForSlugs(blockchain.featuredSlugs);
  const featuredSlugs = new Set(featured.map((post) => post.slug));
  const name = blockchain.name.toLowerCase();
  const nameSlug = name.replace(/\s+/g, "-");

  // Only attach guides whose slug clearly belongs to this chain — WP categories are too noisy.
  const related = indexablePosts.filter((post) => {
    if (featuredSlugs.has(post.slug)) return false;
    const postSlug = post.slug.toLowerCase();
    return postSlug.includes(slug) || postSlug.includes(nameSlug);
  });

  return [...featured, ...related];
}

/** Suggest other chain fee guides for article sidebars / related blocks. */
export function relatedChainGuides(currentSlug: string, limit = 8) {
  const chainGuides = indexablePosts.filter(
    (post) => post.slug !== currentSlug && /^what-are-.+-gas-fees$/.test(post.slug),
  );
  const extras = indexablePosts.filter(
    (post) =>
      post.slug !== currentSlug &&
      !chainGuides.some((guide) => guide.slug === post.slug) &&
      (post.categories.some((category) => /layer|ethereum|gas|blockchain/i.test(category)) ||
        /gas|fee|transfer|gwei|rollup/i.test(post.slug)),
  );

  return [...chainGuides, ...extras].slice(0, limit);
}

export function getSearchDocuments() {
  return [
    ...indexablePosts.map((post) => ({
      type: "Article",
      title: post.title,
      excerpt: post.excerpt,
      href: `/${post.slug}`,
      text: [post.title, post.excerpt, stripHtml(post.html), ...post.categories, ...post.tags].join(" "),
    })),
    ...topics.map((topic) => ({
      type: "Topic",
      title: topic.name,
      excerpt: topic.description,
      href: `/topics/${topic.slug}`,
      text: [topic.name, topic.description, topic.intent].join(" "),
    })),
    ...blockchains.map((blockchain) => ({
      type: "Blockchain",
      title: blockchain.name,
      excerpt: blockchain.summary,
      href: `/blockchains/${blockchain.slug}`,
      text: [blockchain.name, blockchain.ticker, blockchain.chainType, blockchain.feeModel, blockchain.summary]
        .filter(Boolean)
        .join(" "),
    })),
    ...tools.map((tool) => ({
      type: "Tool",
      title: tool.name,
      excerpt: tool.description,
      href: tool.href,
      text: [tool.name, tool.description, tool.status].join(" "),
    })),
  ];
}
