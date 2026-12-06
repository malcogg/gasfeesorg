import { notFound } from "next/navigation";
import Link from "next/link";
import { ContentCard } from "@/components/content-card";
import { PageShell } from "@/components/page-shell";
import { authors, getAuthor } from "@/content/authors";
import { indexablePosts } from "@/lib/content";
import { buildMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  return Object.values(authors).map((author) => ({ slug: author.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const author = Object.values(authors).find((entry) => entry.slug === slug);
  if (!author) return {};
  return buildMetadata({
    title: `${author.name} — Author`,
    description: author.bio,
    path: `/authors/${author.slug}`,
  });
}

export default async function AuthorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const author = Object.values(authors).find((entry) => entry.slug === slug);
  if (!author) notFound();

  const posts = indexablePosts.filter(
    (post) => getAuthor(post.author).id === author.id || post.author === author.name,
  );

  return (
    <PageShell>
      <div className="flex flex-wrap items-center gap-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={author.avatarSrc}
          alt={author.name}
          width={96}
          height={96}
          className="h-24 w-24 rounded-full border border-line object-cover object-center"
        />
        <div>
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-muted uppercase">
            {author.role}
          </p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-foreground">{author.name}</h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-muted">{author.bio}</p>
        </div>
      </div>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">Articles</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <ContentCard
              key={post.slug}
              eyebrow={post.categories[0] ?? "Guide"}
              title={post.title}
              excerpt={post.excerpt}
              href={`/${post.slug}`}
              image={post.image}
            />
          ))}
        </div>
        {posts.length === 0 ? (
          <p className="mt-4 text-sm text-muted">
            No published articles yet.{" "}
            <Link href="/blog" className="underline underline-offset-4">
              Browse the blog
            </Link>
            .
          </p>
        ) : null}
      </section>
    </PageShell>
  );
}
