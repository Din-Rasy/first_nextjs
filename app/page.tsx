export default function HomePage(){
  return(
    <main className="min-h-screen bg-gray-50 px-6 py-20">
      <section className="mx-auto max-w-6xl">
        <div className="rounded-3xl bg-white p-10 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">Welcome to my portfolio</p>
          <h1 className="mt-4 text-5xl foont-bold text-gray-900">Hi, I am learning Next.js</h1>
          <p className="mt-6 max-w-2xl text-lg text-gray-600">This is my first Next.js website. I am building this porfolio to practic React, Next.js, components, routing, and Tailwind CSS.</p>
          <div className="mt-8 flex gap-4">
            <a href="/projects" className="rounded-xl bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700">View Projects</a>
            <a href="/contact" className="rounded-xl border px-6 py-3 font-medium text-gray-700 hover:bg-gray-200">Contact Me</a>
          </div>
        </div>
      </section>
    </main>
  );
}