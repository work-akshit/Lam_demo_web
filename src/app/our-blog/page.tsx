import BlogIndexPage, { blogMetadata } from "@/components/blog/BlogIndexPage";

export const metadata = blogMetadata("en");

export default function Page() {
  return <BlogIndexPage locale="en" />;
}
