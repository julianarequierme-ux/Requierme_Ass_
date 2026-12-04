import Link from "next/link";

export default function ProjectNotFound() {
  return (
    <div className="project-state">
      <h1>Project Not Found</h1>
      <p>This project does not exist. Choose another project from the list.</p>
      <Link href="/projects" className="button button-primary">
        Back to Projects
      </Link>
    </div>
  );
}

