import Link from "next/link";

type Project = {
  id: number;
  title: string;
  description: string;
  tech: string;
  detail?: string;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3002";

async function getProject(id: string): Promise<Project | null> {
  if (!id || isNaN(Number(id))) {
    return null;
  }

  const res = await fetch(`${API_URL}/projects/${id}`, {
    cache: "no-store",
  });

  if (res.status === 404 || res.status === 400) {
    return null;
  }

  if (!res.ok) {
    const errorText = await res.text();
    console.error("Backend error:", res.status, errorText);
    return null;
  }

  return res.json();
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = await getProject(id);

  if (!project) {
    return (
      <main className="min-h-screen bg-gray-50 px-6 py-16">
        <section className="mx-auto max-w-4xl rounded-3xl bg-white p-10 shadow-sm">
          <h1 className="text-4xl font-bold text-gray-900">
            Project not found
          </h1>

          <p className="mt-4 text-gray-600">
            This project does not exist or the backend could not find it.
          </p>

          <Link
            href="/projects"
            className="mt-6 inline-block font-medium text-blue-600 hover:text-blue-800"
          >
            Back to Projects
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-16">
      <section className="mx-auto max-w-4xl rounded-3xl bg-white p-10 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
          Project Detail
        </p>

        <h1 className="mt-4 text-4xl font-bold text-gray-900">
          {project.title}
        </h1>

        <p className="mt-6 text-lg text-gray-600">{project.description}</p>

        <div className="mt-8 rounded-2xl bg-blue-50 p-6">
          <h2 className="font-semibold text-blue-700">Technology Used</h2>
          <p className="mt-2 text-gray-700">{project.tech}</p>
        </div>

        <div className="mt-6 rounded-2xl border p-6">
          <h2 className="font-semibold text-gray-900">What I learned</h2>
          <p className="mt-2 text-gray-600">
            {project.detail || "No detail added yet."}
          </p>
        </div>

        <Link
          href="/projects"
          className="mt-8 inline-block font-medium text-blue-600 hover:text-blue-800"
        >
          Back to Projects
        </Link>
      </section>
    </main>
  );
}