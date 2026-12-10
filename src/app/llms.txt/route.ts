import { config } from "@/data/config";
import { EXPERIENCE } from "@/data/constants";
import projects from "@/data/projects";

export function GET() {
  const projectLines = projects.map((project) =>
    `- ${project.title}: ${project.category} (${project.github})`
  );
  const focusLines = EXPERIENCE.flatMap((area) => [
    `### ${area.title} — ${area.company}`,
    ...area.description.map((detail) => `- ${detail}`),
    "",
  ]);
  const body = [
    `# ${config.author}`,
    "",
    `> ${config.tagline}`,
    "",
    `Site: ${config.site}`,
    "",
    "## Projects",
    "",
    ...projectLines,
    "",
    "## Engineering focus",
    "",
    ...focusLines,
    "## Contact",
    "",
    `- Email: ${config.email}`,
    `- GitHub: ${config.social.github}`,
    `- LinkedIn: ${config.social.linkedin}`,
    "",
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
