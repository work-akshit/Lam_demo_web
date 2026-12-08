import BlogIndexPage, { blogMetadata } from "@/components/blog/BlogIndexPage";

export const metadata = blogMetadata("fr");

export default function Page() {
  return <BlogIndexPage locale="fr" />;
}
