// Gera src/environments/environment.generated.ts a partir da variável
// PRIMEUI_LICENSE_KEY (Vercel: Production + Preview) ou de um .env.local
// fora do git. O arquivo gerado fica no .gitignore: a chave da licença
// PrimeUI Community pode ir no bundle compilado, mas não deve ser
// publicada no código-fonte público.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

function fromEnvLocal() {
  const path = join(root, '.env.local');
  if (!existsSync(path)) return '';
  for (const line of readFileSync(path, 'utf8').split('\n')) {
    const match = line.match(/^\s*PRIMEUI_LICENSE_KEY\s*=\s*(.+?)\s*$/);
    if (match) return match[1].replace(/^["']|["']$/g, '');
  }
  return '';
}

const license = process.env.PRIMEUI_LICENSE_KEY || fromEnvLocal();

if (!license) {
  console.warn(
    '[generate-environment] PRIMEUI_LICENSE_KEY não definida: ' +
      'o app vai mostrar o aviso "Invalid PrimeUI License". ' +
      'Defina a variável na Vercel (Production e Preview) ou num .env.local.',
  );
}

const content =
  '// Gerado por scripts/generate-environment.mjs. Não editar, não commitar.\n' +
  'export const environment = {\n' +
  `  primeUiLicense: ${JSON.stringify(license)},\n` +
  '};\n';

mkdirSync(join(root, 'src/environments'), { recursive: true });
writeFileSync(join(root, 'src/environments/environment.generated.ts'), content);
