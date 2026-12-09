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

const TECHNOLOGY_ICON_COLORS: [RegExp, string][] = [
  [/typescript/i, '#3178C6'],
  [/javascript/i, '#F7DF1E'],
  [/react/i, '#61DAFB'],
  [/angular/i, '#DD0031'],
  [/next\.?js/i, '#FFFFFF'],
  [/node\.?js/i, '#5FA04E'],
  [/express/i, '#E8E8E8'],
  [/python/i, '#3776AB'],
  [/fastapi/i, '#009688'],
  [/java\b/i, '#F89820'],
  [/c\+\+|c\s*\/\s*c/i, '#00599C'],
  [/postgres/i, '#4169E1'],
  [/mysql/i, '#4479A1'],
  [/mongo/i, '#47A248'],
  [/redis/i, '#DC382D'],
  [/prisma/i, '#5A67D8'],
  [/docker/i, '#2496ED'],
  [/aws|ec2/i, '#FF9900'],
  [/graphql/i, '#E10098'],
  [/bullmq/i, '#E55439'],
  [/gemini|google/i, '#8E75B2'],
  [/ollama/i, '#F2F2F2'],
  [/tailwind/i, '#06B6D4'],
  [/vite/i, '#646CFF'],
  [/framer/i, '#0055FF'],
  [/three\.js/i, '#FFFFFF'],
  [/ffmpeg|wasm/i, '#2CA5E0'],
  [/cloudinary/i, '#3448C5'],
  [/giphy/i, '#6157FF'],
  [/supabase/i, '#3ECF8E'],
  [/vercel/i, '#FFFFFF'],
  [/lucide/i, '#F56565'],
  [/github|git/i, '#F0F6FC'],
  [/swagger|openapi/i, '#85EA2D'],
  [/css/i, '#663399'],
  [/html/i, '#E34F26'],
];

export function getTechnologyIcon(technology: string): LucideIcon {
  return TECHNOLOGY_ICON_RULES.find(([pattern]) => pattern.test(technology))?.[1] ?? Code2;
}

export function getTechnologyIconColor(technology: string): string | undefined {
  return TECHNOLOGY_ICON_COLORS.find(([pattern]) => pattern.test(technology))?.[1];
}
