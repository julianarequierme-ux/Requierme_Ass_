import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";
import FavoriteButton from "./favorite-button";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  await new Promise((resolve) => setTimeout(resolve, 2000));

  if (slug === "broken") {
    throw new Error("This project could not be loaded.");
  }

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="project-detail">
      <h1>{project.name}</h1>
      <p>{project.description}</p>
      <div className="project-actions">
        <FavoriteButton />
        <Link href="/projects" className="button button-secondary back-link">
          Back to Projects
        </Link>
      </div>
    </article>
  );
}

