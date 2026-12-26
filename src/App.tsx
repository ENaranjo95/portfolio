import {
  siBootstrap,
  siCss,
  siGraphql,
  siJavascript,
  siMysql,
  siNextdotjs,
  siPhp,
  siPostgresql,
  siReact,
  siSass,
  siStorybook,
  siTailwindcss,
  siTypescript,
  siVite,
} from "simple-icons";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { projects, type Project } from "@/work";

const email = "mailto:Edwinx.naranjo@gmail.com?subject=Project%20enquiry";

const stack = [
  ["PHP", siPhp],
  ["JavaScript", siJavascript],
  ["TypeScript", siTypescript],
  ["React", siReact],
  ["Vite", siVite],
  ["Tailwind CSS", siTailwindcss],
  ["CSS", siCss],
  ["SCSS", siSass],
  ["Bootstrap JS", siBootstrap],
  ["Next.js", siNextdotjs],
  ["GraphQL", siGraphql],
  ["PostgreSQL", siPostgresql],
  ["MySQL", siMysql],
  ["Storybook", siStorybook],
] as const;

const history = [
  ["Digital Marketing Front End Specialist", "Dassault Systèmes", "2025"],
  ["Mid-Level Front End Developer", "Velir", "2021 to 2024"],
  ["Full-Stack Software Engineer", "Wayfair", "2018 to 2021"],
  ["Full-Stack Web Developer program", "Resilient Coders", "2018"],
];

function Work({ project, featured }: { project: Project; featured: boolean }) {
  return (
    <article
      className={
        featured
          ? "rounded-2xl bg-primary p-6 text-primary-foreground sm:p-10"
          : "rounded-xl bg-card p-6 text-card-foreground"
      }
    >
      <p className="text-sm">{project.context}</p>
      <h3
        className={`mt-1 font-heading font-bold text-balance ${featured ? "text-3xl sm:text-4xl" : "text-xl"}`}
      >
        {project.title}
      </h3>
      <p className="mt-3 max-w-prose text-base">{project.summary}</p>
      <p className="mt-4 font-mono text-sm font-medium">{project.tools}</p>
      {project.link && (
        <a className="mt-3 inline-block text-sm underline" href={project.link}>
          View the code on GitHub
        </a>
      )}
    </article>
  );
}

function App() {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:grid lg:grid-cols-[2fr_3fr] lg:gap-16">
      <header className="flex flex-col gap-6 py-10 lg:sticky lg:top-0 lg:h-svh lg:overflow-y-auto lg:py-16">
        <div className="flex items-center justify-between gap-4">
          <p className="font-heading text-lg font-bold">Edwin Naranjo</p>
          <ThemeToggle />
        </div>
        <h1 className="font-heading text-4xl font-extrabold tracking-tight text-balance xl:text-5xl">
          Software engineer helping businesses grow and scale with AI
        </h1>
        <p className="max-w-prose text-lg text-muted-foreground">
          I bring full-stack experience, from APIs to the screens your customers
          use. I build web apps and online stores, and improve search and
          accessibility.
        </p>
        <div className="flex flex-wrap gap-3 lg:mt-auto">
          <Button asChild size="lg">
            <a href={email}>Email me</a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="https://www.linkedin.com/in/edwinnaranjo">LinkedIn</a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="https://github.com/ENaranjo95">GitHub</a>
          </Button>
        </div>
      </header>

      <main className="pb-16 lg:py-16">
        <section className="flex flex-col gap-4">
          <h2 className="font-heading text-3xl font-bold">Work</h2>
          {projects.map((project, i) => (
            <Work key={project.title} project={project} featured={i === 0} />
          ))}
        </section>

        <section className="mt-16 border-t pt-16">
          <h2 className="font-heading text-3xl font-bold">Tech stack</h2>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {stack.map(([name, icon]) => (
              <li key={name} className="flex items-center gap-3">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="size-6 shrink-0"
                  fill={icon.hex === "000000" ? "currentColor" : `#${icon.hex}`}
                >
                  <path d={icon.path} />
                </svg>
                {name}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16 border-t pt-16">
          <h2 className="font-heading text-3xl font-bold">Background</h2>
          <ul className="mt-6 flex flex-col gap-4">
            {history.map(([role, company, years]) => (
              <li
                key={company}
                className="flex flex-wrap justify-between gap-x-6"
              >
                <span>
                  <strong>{company}</strong>, {role}
                </span>
                <span className="font-mono text-muted-foreground tabular-nums">
                  {years}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}

export default App;
