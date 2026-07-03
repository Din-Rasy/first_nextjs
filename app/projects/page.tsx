import ProjectCard from "@/components/ProjectCard";

export default function ProjectsPage(){
    return(
        <main className="min-h-screen bg-gray-50 px-6 py-16">
            <section className="mx-auto max-w-6xl">
                <h1 className="text-4xl font-bold text-gray-900">
                    My Project
                </h1>
                <p className="mt-4 max-w-2xl text-lg text-gray-600">
                    Here are some projects I have built while learning web development and data science.
                </p>
                <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    <ProjectCard
                        id="1"
                        title="Portfolio Website"
                        description="A personal portfolio website website built to show my skill, projects, and contact information."
                        tech="Next.js, React, Tailwind CSS"
                    />

                    <ProjectCard
                        id="2"
                        title="Data Dashboard"
                        description="A dashboard project for analyzing data and showing insights using charts and KPIs."
                        tech="Power BI, Python, SQL"
                    />

                    <ProjectCard
                        id="3"
                        title="Intership Web App"
                        description="A web application idea for listing internships and allowing students to apply online."
                        tech="Next.js, PostgreSQL, Prisma"
                    />
                </div>
            </section>
        </main>
    );

}