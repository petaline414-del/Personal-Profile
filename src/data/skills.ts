import type { AISkill, SkillGroup } from "./types";

export const aiTools = ["Claude Code", "ChatGPT", "Gemini", "DeepSeek"];

export const aiSkills: AISkill[] = [
  {
    name: "superpowers",
    description:
      "Agentic skills framework: brainstorming, writing-plans, subagent-driven-development, TDD, systematic-debugging (14 skills)",
  },
  {
    name: "ui-ux-pro-max",
    description:
      "UI/UX design intelligence: 50+ design styles, color palettes, font pairings, UX guidelines",
  },
  {
    name: "caveman",
    description: "Ultra-terse AI output, cuts ~65% of tokens",
  },
  {
    name: "travel-memory-sticker-card",
    description: "Codex skill: travel photos → collectible sticker cards (explored)",
  },
];

export const skillGroups: SkillGroup[] = [
  { category: "Marketing", items: ["Integrated Marketing", "KOL/KOC Marketing", "Campaign Planning", "Brand Strategy"] },
  { category: "Analytics", items: ["SQL", "SPSS", "Python", "Data Visualization"] },
  { category: "Tools", items: ["Microsoft Office", "Canva", "Jianying", "Xiumi"] },
];
