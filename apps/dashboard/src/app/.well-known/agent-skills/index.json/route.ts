import { createHash } from 'crypto';
import fs from 'fs';
import path from 'path';
import { SKILL_NOMBRE, SKILL_URL } from '@/lib/agentes';

/**
 * Índice de Agent Skills (Agent Skills Discovery v0.2.0). El `digest` se calcula al construir
 * sobre los bytes del mismo SKILL.md que se sirve desde public/, así nunca queda desfasado.
 */
export const dynamic = 'force-static';

function frontmatter(md: string, campo: string): string {
  const m = /^---\n([\s\S]*?)\n---/.exec(md);
  const linea = m?.[1].split('\n').find((l) => l.startsWith(`${campo}:`));
  return linea ? linea.slice(campo.length + 1).trim() : '';
}

export function GET() {
  const archivo = path.join(process.cwd(), 'public', '.well-known', 'agent-skills', SKILL_NOMBRE, 'SKILL.md');
  const bytes = fs.readFileSync(archivo);
  const md = bytes.toString('utf8');
  const indice = {
    $schema: 'https://schemas.agentskills.io/discovery/0.2.0/schema.json',
    skills: [
      {
        name: frontmatter(md, 'name'),
        type: 'skill-md',
        description: frontmatter(md, 'description'),
        url: SKILL_URL,
        digest: `sha256:${createHash('sha256').update(bytes).digest('hex')}`,
      },
    ],
  };
  return new Response(JSON.stringify(indice, null, 2), {
    headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
  });
}
