
import { projects } from "@/lib/projects";
import ProjectsSearch from "./projects-search";

export const metadata = {
  title: "Projects | Juliana Mira Requierme",
};

export default function ProjectsPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-8">My Projects</h1>

      <ProjectsSearch projects={projects} />
    </div>
  );
}