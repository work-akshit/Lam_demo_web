import BlogPostPage, { postMetadata, postParams } from "@/components/blog/BlogPostPage";

// Blog articles keep their live addresses (/<slug>/, copy doc 8a). Only these slugs exist.
export const dynamicParams = false;
export const generateStaticParams = postParams;

type Props = { params: Promise<{ post: string }> };

export async function generateMetadata({ params }: Props) {
  return postMetadata("en", (await params).post);
}

export default async function Page({ params }: Props) {
  return <BlogPostPage locale="en" slug={(await params).post} />;
}
