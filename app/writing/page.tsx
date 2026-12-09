import { Container } from "@/components/site/Container";
// import WritingFeed from "@/app/components/Reusable/writingfeed";
// import { getAllPosts } from "@/lib/mdx";
// import { BlogPost } from "@/types";

export default async function WritingPage() {
  // const mdxPosts = await getAllPosts();
  
  // // Convert MDX posts to BlogPost format for compatibility
  // const posts: BlogPost[] = mdxPosts.map((post) => ({
  //   id: post.slug,
  //   title: post.frontmatter.title,
  //   date: post.frontmatter.date,
  //   views: post.frontmatter.views,
  //   image: post.frontmatter.image,
  //   slug: post.slug,
  // }));

  return (
    <Container>
      <p className="text-xs text-muted-foreground">Soon</p>
    </Container>
  );
}
