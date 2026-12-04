"use client";

import Link from "next/link";

export default function ProjectError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="project-state project-error">
      <h1>Something went wrong</h1>
      <p>We could not load this project. Please try again.</p>
      <div className="state-actions">
        <button type="button" onClick={reset} className="button button-primary">
          Try again
        </button>
        <Link href="/projects" className="button button-secondary">
          Back to Projects
        </Link>
      </div>
    </div>
  );
}

