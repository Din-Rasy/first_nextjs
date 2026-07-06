import ProjectCard from "@/components/ProjectCard";

type Project = {
    id: number;
    title: string;
    description: string;
    tech: string;
};

async function fetchProjects(): Promise<Project[]> {
    const res = await fetch(`${process.env.NEXT_PUBLIC_URL}/projects`, { cache: 'no-store' });
    if (!res.ok) {
        throw new Error('Failed to fetch projects');
    }
    return res.json();
}

export default async function ProjectsPage() {
    const projects = await fetchProjects();

    return (
        <main className="min-h-screen bg-gray-50 px-6 py-16">
            <section className="mx-auto max-w-6xl">
                <h1 className="text-4xl font-bold text-gray-900">
                    My Projects
                </h1>
                <p className="mt-4 max-w-exl text-lg text-gray-600">
                    These projects are loaded from my NestJS backend and PostgreSQL database.
                </p>

                <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project) => (
                        <ProjectCard 
                        key={project.id} 
                        id={String(project.id)}
                        title={project.title} 
                        description={project.description} 
                        tech={project.tech}
                        />
                    ))}
                </div>
            </section>
        </main>
    );

}