import { Container } from "@/components/site/Container";
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { getPostBySlug, getAllPosts, renderMDX } from '@/lib/mdx';
import type { Metadata } from 'next';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return {
    title: post.frontmatter.title,
    description: `Read ${post.frontmatter.title} by Ram Katwal`,
  };
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const MDXContent = await renderMDX(post.content);

  return (
    <Container>
      <article className="prose">
        <header className="mb-8">
          <h1 className="font-medium text-foreground">{post.frontmatter.title}</h1>
          <div className="flex items-center gap-4 text-muted-foreground">
            <time>{post.frontmatter.date}</time>
            <span>•</span>
            <span>{post.frontmatter.views}</span>
          </div>
          {post.frontmatter.image && (
            <Image
              src={post.frontmatter.image}
              alt={post.frontmatter.title}
              width={800}
              height={400}
              unoptimized={post.frontmatter.image.startsWith("http")}
              className="mt-6 w-full"
            />
          )}
        </header>
        <div className="prose">
          <MDXContent />
        </div>
      </article>
    </Container>
  );
}



