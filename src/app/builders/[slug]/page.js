import builders from "@/data/builders";
import BuilderProfile from "@/components/BuilderProfile";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return builders.map((b) => ({ slug: b.slug }));
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const builder = builders.find((b) => b.slug === slug);
  if (!builder) return {};

  const title = builder.name;
  const description = `${builder.name} — ${builder.department} at ${builder.university}. Discover their journey before graduation.`;
  const image = `/api/og?title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}&category=BTG%20BUILDER%20PROFILE`;

  return {
    title,
    description,
    alternates: {
      canonical: `https://beforetheygraduate.app/builders/${slug}`,
    },
    openGraph: {
      title,
      description,
      type: "profile",
      images: [{ url: image, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
export default async function BuilderPage({ params }) {
  const { slug } = await params;

  const builder = builders.find((b) => b.slug === slug);

  if (!builder) notFound();

  return <BuilderProfile builder={builder} />;
}