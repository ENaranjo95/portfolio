// DRAFT copy: confirm each service is something you offer before publishing.
const services = [
  [
    "Automate customer replies",
    "Sort incoming messages and answer common questions automatically, so your team handles the rest.",
  ],
  [
    "Help customers find things",
    "Add smarter search to your site or store, so visitors reach the right product or page sooner.",
  ],
  [
    "Add AI to your app",
    "Connect AI features to the web app and APIs you already run, without rebuilding them.",
  ],
];

export function AiServices() {
  return (
    <section className="mb-16 border-b pb-16">
      <h2 className="font-heading text-3xl font-bold">AI services</h2>
      <ul className="mt-6 flex flex-col gap-3">
        {services.map(([title, summary]) => (
          <li key={title} className="rounded-xl bg-card p-6 text-card-foreground">
            <h3 className="font-heading text-xl font-bold">{title}</h3>
            <p className="mt-2 max-w-prose">{summary}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
