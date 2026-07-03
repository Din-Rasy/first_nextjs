import Link from "next/link";
export default function(){
    return(
        <nav className="sticky top-0 z-50 border-b bg-white/80 px-6 py-4 backdrop-blur">
            <div className="mx-auto flex max-w-6xl items-center justify-between">
                <Link href="/" className="text-xl font-bold text-gray-900">
                    My Portfolio
                </Link>
                <div className="flex gap-6 text-sm font-medium text-gray-600">
                    <Link href="/" className="hover:text-blue-600">
                        Home
                    </Link>

                    <Link href="/about" className="hover:text-blue-600">
                        About 
                    </Link>

                    <Link href="/projects" className="hover:text-blue-600">
                        Projects 
                    </Link>

                    <Link href="/contact" className="hover:text-blue-600">
                        Contact
                    </Link>
                </div>
            </div>
        </nav>



    );
}