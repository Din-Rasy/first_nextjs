export default function(){
    return(
        <main className="min-h-screen p-10">
            <section className="min-h-screen bg-gray-50 px-6 py-16">
                <h1 className="text-4xl font-bold text-gray-900">
                    Contact Me
                </h1>
                <p className="mt-4 text-lg text-gray-600">
                    You can contact me by email or follow my work on GitHub.
                </p>
                <div className="mt-8 space-y-4">
                    <div className="rounded-2xl border p-5">
                        <p className="text-sm text-gray-500">
                            Email
                        </p>
                        <p className="font-medium text-gray-900">
                            rasy@example.comm
                        </p>
                    </div>
                    <div className="rounded-2xl border p-5">
                        <p className="text-sm text-gray-500"> 
                            GitHub
                        </p>
                        <p className="font-medium text-gray-900">
                            github.com/rasy
                        </p>
                    </div>
                </div>
            </section>

        </main>
    );
}