export type Project = {
  title: string;
  context: string;
  summary: string;
  tools: string;
  link?: string;
};

export type Need = {
  id: string;
  label: string;
  pitch: string;
  projects: [Project, ...Project[]]; // the first one is featured
};

export const needs: [Need, ...Need[]] = [
  {
    id: "ai",
    label: "AI and automation",
    pitch:
      "Find the repetitive work that slows your growth, and let software and AI take it on.",
    projects: [
      {
        title: "Automated SMS replies",
        context: "Full-stack software engineer at Wayfair",
        summary:
          "Programmed a bot that sorts incoming text messages and answers customers automatically. It cut the 48-hour contact rate to the call center by 5%.",
        tools: "Dialogflow API",
      },
    ],
  },
  {
    id: "app",
    label: "A web app",
    pitch: "Apps with sign-in, APIs and the screens people use every day.",
    projects: [
      {
        title: "Embedded app with sign-in",
        context: "Lead developer at Velir",
        summary:
          "Led development of an embedded application with user authentication, hosted on Vercel.",
        tools: "Next.js, NextAuth, Radix UI, Tailwind CSS",
      },
      {
        title: "APIs for post-order changes",
        context: "Full-stack software engineer at Wayfair",
        summary:
          "Designed APIs and built PHP microservices, consumed through GraphQL, for customer-facing and internal tools. Built monitoring dashboards too.",
        tools: "PHP, GraphQL, Grafana, Datadog",
      },
      {
        title: "Component library",
        context: "Personal project, in progress",
        summary:
          "Reusable components I am building to publish as npm packages.",
        tools: "TypeScript",
        link: "https://github.com/ENaranjo95/wincodes-component-library",
      },
    ],
  },
  {
    id: "store",
    label: "An online store",
    pitch: "Storefronts your customers can shop and your team can update.",
    projects: [
      {
        title: "Riccardi Boston",
        context: "Online store",
        summary:
          "A Shopify storefront, with a separate headless CMS project for managing content.",
        tools: "Shopify, Liquid, TypeScript",
      },
    ],
  },
  {
    id: "search",
    label: "Search and accessibility",
    pitch: "Help people find things on your site, whatever way they browse it.",
    projects: [
      {
        title: "Search for an economic consulting firm",
        context: "Lead developer at Velir",
        summary:
          "Built events, people, content and site-wide search, with custom accessible components. Site search shows several content types at once.",
        tools: "React, Algolia InstantSearch, Storybook, SCSS",
      },
      {
        title: "Accessibility audits",
        context: "Dassault Systèmes",
        summary:
          "Led accessibility audits and fixes toward the company’s yearly 90% goal.",
        tools: "Vue, Nuxt",
      },
    ],
  },
];
