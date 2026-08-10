import { notFound } from "next/navigation";
import { CHECK_PAGES, getCheckPage } from "@/data/checks";
import CheckPageLayout from "@/components/CheckPageLayout";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return CHECK_PAGES.map((check) => ({ slug: check.slug }));
}

export default async function CheckPage({ params }: PageProps) {
  const { slug } = await params;
  const data = getCheckPage(slug);

  if (!data) {
    notFound();
  }

  return <CheckPageLayout data={data} />;
}
