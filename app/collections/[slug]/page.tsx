import { notFound } from "next/navigation";
import { artifacts } from "../data";
import ArtifactDetailClient from "./ArtifactDetailClient";

export async function generateStaticParams() {
  return artifacts.map((artifact) => ({ slug: artifact.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const artifact = artifacts.find(a => a.slug === slug);
  if (!artifact) return { title: "Artifact Not Found" };
  return { title: `${artifact.nameEn} | Somaliland National Museum`, description: artifact.description };
}

export default async function ArtifactDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const artifact = artifacts.find(a => a.slug === slug);
  if (!artifact) notFound();

  return <ArtifactDetailClient artifact={artifact} allArtifacts={artifacts} />;
}