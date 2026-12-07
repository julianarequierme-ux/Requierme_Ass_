import LikeButton from "./like-button";

export default function Page() {
  console.log("Rendering server component");

  return (
    <section className="p-8">
      <h1 className="text-2xl font-bold">Server vs Client Component</h1>
      <div className="mt-4">
        <LikeButton />
      </div>
    </section>
  );
}