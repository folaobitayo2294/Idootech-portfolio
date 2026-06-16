import { prisma } from "@/lib/prisma"
import Link from "next/link"
import Image from "next/image"

export default async function Home() {
  const projects = await prisma.project.findMany({
  where: { visibleOnPortfolio: true },
  orderBy: { createdAt: "desc" }
})
  
  const events = await prisma.event.findMany({
    orderBy: { date: "asc" }
  })

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800">
        <span className="text-xl font-bold tracking-tight text-zinc-900 dark:text-white">Idootech</span>
        <div className="flex items-center gap-8">
          <a href="#projects" className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition">Portfolio</a>
          <a href="#events" className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition">Events</a>
          <Link
          href="\login"
          className="text-sm px-4 py-2 rounded-full bg-zinc-900 text-white hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200 transition"
          >
          Login
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-20 bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800">
        {/* Company Logo */}
        <div className="mb-8 w-32 h-32 rounded-2xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center overflow-hidden">
          {/* Replace the div below with <Image> once you have your logo */}
          <span className="text-zinc-400 text-xs">Logo</span>
        </div>
        <h1 className="text-5xl font-bold tracking-tight text-zinc-900 dark:text-white mb-4">Our Work</h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-lg max-w-xl">
          Explore the projects and initiatives we've built at Idootech.
        </p>
      </section>

      {/* Projects */}
      <section id="projects" className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-semibold text-zinc-900 dark:text-white mb-8">Projects</h2>
        {projects.length === 0 ? (
          <p className="text-zinc-500">No projects yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div key={project.id} className="bg-white dark:bg-zinc-900 rounded-2xl p-6 shadow-sm border border-zinc-200 dark:border-zinc-800 hover:shadow-md transition">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">{project.title}</h3>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                    project.status === "completed"
                      ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                      : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300"
                  }`}>
                    {project.status === "completed" ? "● Completed" : "● In Progress"}
                  </span>
                </div>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.split(",").map((tech) => (
                    <span key={tech} className="text-xs bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 px-2 py-1 rounded-full">
                      {tech.trim()}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Events */}
      <section id="events" className="max-w-6xl mx-auto px-6 py-16 border-t border-zinc-200 dark:border-zinc-800">
        <h2 className="text-3xl font-semibold text-zinc-900 dark:text-white mb-8">Upcoming Events</h2>
        {events.length === 0 ? (
          <p className="text-zinc-500">No upcoming events.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {events.map((event) => (
              <div key={event.id} className="bg-white dark:bg-zinc-900 rounded-2xl p-6 shadow-sm border border-zinc-200 dark:border-zinc-800 hover:shadow-md transition">
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-1">{event.title}</h3>
                <p className="text-zinc-400 text-sm mb-3">
                  📅 {new Date(event.date).toDateString()}
                  {event.location && ` • ${event.location}`}
                </p>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm">{event.description}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="text-center py-8 text-zinc-400 text-sm border-t border-zinc-200 dark:border-zinc-800">
        © {new Date().getFullYear()} Idootech. All rights reserved.
      </footer>

    </div>
  )
}