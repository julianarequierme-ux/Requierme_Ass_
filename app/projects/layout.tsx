export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="project-shell">
      <p className="project-heading">My Project Gallery</p>
      {children}
    </main>
  );
}

