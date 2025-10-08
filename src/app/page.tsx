import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="font-sans min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Image
                className="dark:invert"
                src="/next.svg"
                alt="Next.js logo"
                width={120}
                height={25}
                priority
              />
            </div>
            <div className="flex items-center space-x-4">
              <Link
                href="/"
                className="text-gray-900 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium"
              >
                Home
              </Link>
              <Link
                href="/users"
                className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                User Management
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">
            Welcome to Next.js Full-Stack App - Dockerised App
          </h1>
          <p className="text-xl text-gray-600 mb-12">
            A simple user management system with Next.js frontend and backend API routes.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Frontend</h2>
              <p className="text-gray-600 mb-4">
                Built with Next.js, React, and Tailwind CSS. Features a responsive design
                with user management interface.
              </p>
              <ul className="text-left text-gray-600 space-y-2">
                <li>• User listing and management</li>
                <li>• Add, edit, and delete users</li>
                <li>• Form validation</li>
                <li>• Responsive design</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Backend</h2>
              <p className="text-gray-600 mb-4">
                RESTful API built with Next.js API routes. Handles CRUD operations
                for user management.
              </p>
              <ul className="text-left text-gray-600 space-y-2">
                <li>• GET /api/users - List all users</li>
                <li>• POST /api/users - Create user</li>
                <li>• PUT /api/users/[id] - Update user</li>
                <li>• DELETE /api/users/[id] - Delete user</li>
              </ul>
            </div>
          </div>

          <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
            <Link
              href="/users"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-medium transition-colors inline-block"
            >
              Try User Management
            </Link>
            <a
              href="https://nextjs.org/docs"
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-8 py-3 rounded-lg text-lg font-medium transition-colors inline-block"
              target="_blank"
              rel="noopener noreferrer"
            >
              Learn Next.js
            </a>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          <div className="text-center text-gray-600">
            <p>Built with Next.js, TypeScript, and Tailwind CSS</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
