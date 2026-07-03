import { readRouteCacheEntry } from "next/dist/client/components/segment-cache/cache";
import { title } from "process";

const projects = [
    {
        id: "1",
        title: "Portfolio Website",
        description: "A personal portfolio website built ot show my skills, projects, and contact information.",
        tech: "Next.js, React, Tailwind CSS",
        detail: "This project helps me understand routing, reusable components, page structure, and deployment.",

    },

    {
        id: "2",
        title: "Data Dashboard",
        description: "A dashboard project for analyzing data and showing insights using charts and KPIs.",
        tech: "Power BI, Python, SQL",
        detail: "This projects focuses on data cleaning, visualization, and explaining insights clearly.",

    },

    {
        id: "3",
        title: "Intership Web App",
        description: "A web application idea for listing internshiips and allowing students to apply online.",
        tech: "Next.js, PostgreSQL, Prisma",
        detail: "This project can help students find internship opportunities and apply more easily.",

    },
];

export default async function ProjectDetailPage({params,}:{params: Promise<{id: string}>;}){
    const {id} = await params;
    const project = projects.find((project)=>project.id===id);

    if (!project){
        return (
            <main className="min-h-screen bg-gray-50 px-6 py-16">
                <section className="mx-auto max-w-4xl rounded-3xl bg-white p-10 shadow-sm">
                    <h1 className="text-4xl font-bold text-gray-900">
                        Project not found
                    </h1>
                    <p className="mt-4 text-gray-600">
                        Sorry, this project does not exist.
                    </p>
                </section>
            </main>
        );
    }
    return(
        <main className="min-h-screen bg-gray-50 px-6 py-16">
            <section className="mx-auto max-w-4xl rounded-3xl bg-white p-10 shadow-sm">
                <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
                    Project Detail
                </p>
                <h1 className="mt-4 text-4xl font-bold text-gray-900">
                    {project.title}
                </h1>
                <p className="mt-6 text-lg text-gray-600">
                    {project.description}
                </p>

                <div className="mt-8 rounded-2xl bg-blue-50 p-6">
                    <h2 className="font-semibold text-blue-700">
                        Technology Used
                    </h2>
                    <p className="mt-2 text-gray-700">
                        {project.tech}
                    </p>
                </div>
                <div className="mt-6 rounded-2xl border p-6">
                    <h2 className="font-semibold text-gray-900">
                        What I leaned
                    </h2>
                    <p className="mt-2 text-gray-600">
                        {project.detail}
                    </p>
                </div>
            </section>
        </main>
    );
}