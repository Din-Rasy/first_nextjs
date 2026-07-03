export default function AboutPage(){
    return(
        <main className="min-h-screen bg-gray-50 px6 py-16">
            <section className="mx-auto max-w-4xl rounded-3xl bg-white p-10 shadow-sm">
                <h1 className="text-4xl font-bold text-gray-900">
                    About Me
                </h1>
                <p className="mt-6 text-lg leading-8 text-gray-600">
                    I am learning Next.js to build modern we applications. My goal is to understand how to create pages, reusable components, clean UI design, and deploy real websites.
                </p>
                <div className="mt-8 grid gap-4 md:grid-cols-3">
                    <div className="rounded-2xl bg-blue-50 p-5">
                        <h2 className="font-semibold text-blue-700">
                            Frontend
                        </h2>
                        <p className="mt-8 text-sm text-gray-600">
                            React and Next.js
                        </p>
                    </div>
                    <div className="rounded-2xl bg-green-50 p-5">
                        <h2 className="font-semibold text-green-700">
                            Design
                        </h2>
                        <p className="mt-8 text-sm text-gray-600">Tailwind CSS</p>
                    </div>
                    <div className="rounded-2xl bg-purple-50 p-5">
                        <h2 className="font-semibold text-purple-700">Goal</h2>
                        <p className="mt-8 text-sm text-gray-600">Build real projects</p>
                    </div>
                </div>
            </section>
        </main>
    );
}