import {
  Atom,
  BrainCircuit,
  Braces,
  Cloud,
  Code2,
  Container,
  Database,
  GitBranch,
  Network,
  Terminal,
  Wind,
  type LucideIcon,
} from 'lucide-react';

const TECHNOLOGY_ICON_RULES: [RegExp, LucideIcon][] = [
  [/react|angular|next\.?js/i, Atom],
  [/python|fastapi|jest/i, Terminal],
  [/java|c\s*\/\s*c\+\+|typescript|javascript|html|css/i, Braces],
  [/postgres|mysql|mongo|prisma|redis|sql/i, Database],
  [/aws|cloud|vercel|render|linux|vps|oracle/i, Cloud],
  [/docker|kubernetes|terraform/i, Container],
  [/node|express|graphql|rest|websocket|socket|jwt|rbac|bullmq|api|sse/i, Network],
  [/ollama|gemini|hugging|rag|model|embedding|nomic|paddle|mcp|n8n|ai/i, BrainCircuit],
  [/github|git|ci\/cd/i, GitBranch],
  [/tailwind|responsive/i, Wind],
];

export function getTechnologyIcon(technology: string): LucideIcon {
  return TECHNOLOGY_ICON_RULES.find(([pattern]) => pattern.test(technology))?.[1] ?? Code2;
}
