export default function LoadingProject() {
  return (
    <div className="project-state" role="status" aria-live="polite">
      <div className="loading-spinner" aria-hidden="true" />
      <p>Loading project...</p>
    </div>
  );
}

