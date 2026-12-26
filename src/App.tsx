import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { needs, type Project } from "@/work";

const email = "mailto:Edwinx.naranjo@gmail.com?subject=Project%20enquiry";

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
          ? "rounded-2xl bg-primary p-6 text-primary-foreground sm:col-span-2 sm:p-10"
          : "rounded-xl bg-muted p-6"
      }
    >
      <p className="text-sm">{project.context}</p>
      <h3
        className={`mt-1 font-heading font-bold text-balance ${featured ? "text-3xl sm:text-5xl" : "text-xl"}`}
      >
        {project.title}
      </h3>
      <p className="mt-3 max-w-prose text-base">{project.summary}</p>
      <p className="mt-4 text-sm font-semibold">{project.tools}</p>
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
    <div className="mx-auto max-w-5xl px-5 sm:px-8">
      <header className="flex items-center justify-between gap-4 py-5">
        <p className="font-heading text-lg font-bold">Edwin Naranjo</p>
        <Button asChild size="lg">
          <a href={email}>Email me</a>
        </Button>
      </header>

      <main>
        <section className="pt-10 pb-20 sm:pt-20">
          <h1 className="max-w-3xl font-heading text-4xl font-extrabold tracking-tight text-balance sm:text-6xl">
            Software engineer helping businesses grow and scale with AI
          </h1>
          <p className="mt-5 max-w-prose text-lg text-muted-foreground">
            I bring full-stack experience, from APIs to the screens your
            customers use. What do you need help with?
          </p>

          <Tabs defaultValue={needs[0].id} className="mt-10 gap-8">
            <TabsList
              aria-label="What you need"
              className="h-auto! w-full flex-col justify-start gap-2 bg-transparent p-0 sm:flex-row"
            >
              {needs.map((need) => (
                <TabsTrigger
                  key={need.id}
                  value={need.id}
                  className="h-auto w-full flex-none rounded-full border border-border px-5 py-3 text-base sm:w-auto data-active:bg-foreground data-active:text-background"
                >
                  {need.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {needs.map((need) => (
              <TabsContent key={need.id} value={need.id}>
                <p className="mb-5 text-lg text-muted-foreground">
                  {need.pitch}
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  {need.projects.map((project, i) => (
                    <Work
                      key={project.title}
                      project={project}
                      featured={i === 0}
                    />
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </section>

        <section className="border-t py-16">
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
                <span className="text-muted-foreground tabular-nums">
                  {years}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="border-t py-16">
        <h2 className="font-heading text-3xl font-bold text-balance">
          Tell me about your project
        </h2>
        <div className="mt-6 flex flex-wrap gap-3">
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
      </footer>
    </div>
  );
}

export default App;
