import Link from "next/link"
type ProjectCardProps = {
    id: string;
    title: string;
    description: string;
    tech: string;
};

export default function ProjectCard({
    id, title, description, tech,
}: ProjectCardProps){
    return(
<div className="rounded-2xl border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
    <h2 className="text-2xl font-semibold text-gray-900">
        {title}
    </h2>
    <p className="mt-3 text-gray-600">
        {description}
    </p>
    <p className="mt-5 inline-block rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
        {tech}
    </p>
    <div className="mt-6">
        <Link href={`/projects/${id}`} className="font-medium text-blue-600 hover:text-blue-800">View Details</Link>
    </div>
</div>
    );
}