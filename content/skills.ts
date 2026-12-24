export interface SkillGroup {
  group: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    group: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind", "shadcn/ui", "Liquid"],
  },
  {
    group: "Backend",
    items: ["NestJS", "Node.js", "PHP", "REST APIs", "Auth.js", "Prisma"],
  },
  {
    group: "Databases",
    items: ["PostgreSQL"],
  },
  {
    group: "CMS / Commerce",
    items: ["WordPress", "Shopify"],
  },
  {
    group: "Testing",
    items: ["Jest", "Vitest", "Playwright"],
  },
  {
    group: "Tools & Infra",
    items: ["Git", "Vercel", "AWS SES", "Zapier/Make"],
  },
];
