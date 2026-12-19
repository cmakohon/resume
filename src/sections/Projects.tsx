import { motion } from "motion/react"
import { useReveal } from "@/components/reveal"
import { projects, projectsIntro } from "@/content/projects"

export function Projects() {
  const { theme, still, container, item } = useReveal()

  return (
    <section
      id="projects"
      className="w-full overflow-x-clip border-t border-border px-6 py-24 sm:px-10 sm:py-32"
      aria-labelledby="projects-heading"
    >
      <motion.header
        className="mx-auto mb-16 flex w-full max-w-5xl flex-col gap-5"
        variants={still ? undefined : container}
        initial={still ? false : "hidden"}
        whileInView={still ? undefined : "show"}
        viewport={{ amount: theme.inView.amount, once: theme.inView.once }}
      >
        <motion.p className="label-mono text-primary" variants={item}>
          Projects · Nights and weekends
        </motion.p>
        <motion.h2
          id="projects-heading"
          className="max-w-[20ch] text-balance text-4xl font-semibold tracking-tight sm:text-5xl"
          variants={item}
        >
          Things I'm building on my own time.
        </motion.h2>
        <motion.p
          className="max-w-[56ch] text-base leading-relaxed text-muted-foreground"
          variants={item}
        >
          {projectsIntro}
        </motion.p>
      </motion.header>

      {/* Product rows, one per app. A ledger, not a card grid. */}
      <motion.div
        className="mx-auto w-full max-w-5xl"
        variants={still ? undefined : container}
        initial={still ? false : "hidden"}
        whileInView={still ? undefined : "show"}
        viewport={{ amount: 0.15, once: theme.inView.once }}
      >
        {projects.map((project) => (
          <motion.article
            key={project.id}
            className="grid grid-cols-1 gap-6 border-t border-border py-12 last:border-b lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-20"
            variants={item}
            aria-labelledby={`project-${project.id}`}
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4">
                {/* Decorative: the name is right beside it. Both icons are full-bleed squares, cut to an app-icon corner here. */}
                <img
                  src={project.logo}
                  alt=""
                  width={56}
                  height={56}
                  className="size-14 shrink-0 rounded-[22%] border border-border"
                />
                <div className="flex flex-col gap-2">
                  <p className="label-mono flex items-center gap-3 text-muted-foreground">
                    {project.platform}
                    <span aria-hidden="true" className="text-accent">
                      ·
                    </span>
                    <span className={project.status === "Live" ? "text-primary" : undefined}>
                      {project.status}
                    </span>
                  </p>
                  <h3
                    id={`project-${project.id}`}
                    className="text-3xl font-semibold tracking-tight"
                  >
                    {project.name}
                  </h3>
                </div>
              </div>
              <p className="max-w-[34ch] text-base leading-relaxed text-muted-foreground">
                {project.tagline}
              </p>
            </div>

            <div className="flex flex-col gap-6">
              <p className="max-w-[58ch] text-base leading-relaxed text-muted-foreground">
                {project.body}
              </p>
              <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                {project.tech.map((tech) => (
                  <li
                    key={tech}
                    className="label-mono rounded-full border border-border px-3 py-1.5 text-muted-foreground"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
              {project.links && (
                <ul className="flex flex-wrap gap-x-8 gap-y-3">
                  {project.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="label-mono text-primary transition-colors hover:text-foreground"
                      >
                        {link.label} ↗
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  )
}
