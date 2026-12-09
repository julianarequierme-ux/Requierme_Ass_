"use client";

import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/lib/projects";

export default function ProjectsSearch({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const filteredProjects = projects.filter((project) =>
    `${project.name} ${project.description}`
      .toLowerCase()
      .includes(normalizedQuery),
  );

  return (
    <>
      <div className="project-search">
        <label htmlFor="project-search-input">Search projects</label>
        <input
          id="project-search-input"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by name or description"
        />
      </div>
      {filteredProjects.length > 0 ? (
        <div className="project-results">
          {filteredProjects.map((project) => (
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
      ) : (
        <p className="project-empty" role="status">
          No projects found.
        </p>
      )}
    </>
  );
}
