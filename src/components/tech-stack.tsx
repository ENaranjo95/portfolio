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
import { projects } from "@/work";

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

// only technologies that appear in a project can be used as a filter
const used = new Set(projects.flatMap((project) => project.tools.split(", ")));

export function TechStack({
  selected,
  onSelect,
}: {
  selected: string | null;
  onSelect: (name: string | null) => void;
}) {
  return (
    <section className="mt-16 border-t pt-16">
      <h2 className="font-heading text-3xl font-bold">Tech stack</h2>
      <p className="mt-2 text-muted-foreground">
        Select an outlined technology to see the projects that use it.
      </p>
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {stack.map(([name, icon]) => {
          const label = (
            <>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="size-6 shrink-0"
                fill={icon.hex === "000000" ? "currentColor" : `#${icon.hex}`}
              >
                <path d={icon.path} />
              </svg>
              {name}
            </>
          );
          const box = "flex w-full items-center gap-3 rounded-lg border p-2";
          return (
            <li key={name}>
              {used.has(name) ? (
                <button
                  type="button"
                  aria-pressed={selected === name}
                  onClick={() => onSelect(selected === name ? null : name)}
                  className={`${box} cursor-pointer hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring aria-pressed:border-primary aria-pressed:bg-muted`}
                >
                  {label}
                </button>
              ) : (
                <span className={`${box} border-transparent`}>{label}</span>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
