
import Link from "next/link";
import { projects } from "@/lib/projects";

export const metadata = {
  title: "Projects | Juliana Mira Requierme",
};

export default function ProjectsPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-8">My Projects</h1>

      <div className="grid gap-6">
        {projects.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="project-card p-6 border rounded-xl shadow-sm hover:shadow-md transition"
          >
            <h2 className="text-2xl font-semibold mb-2">{project.name}</h2>
            <p className="text-gray-600">{project.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}