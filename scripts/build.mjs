import { spawnSync } from 'node:child_process'

const hasTinaCloud = Boolean(process.env.NEXT_PUBLIC_TINA_CLIENT_ID && process.env.TINA_TOKEN)
const tinaArgs = hasTinaCloud
  ? ['tinacms', 'build', '--noTelemetry']
  : ['tinacms', 'build', '--local', '--noTelemetry', '--skip-cloud-checks']

console.log(`Building with Tina (${hasTinaCloud ? 'TinaCloud' : 'local fallback'})...`)

for (const args of [tinaArgs, ['vite', 'build']]) {
  const result = spawnSync('npx', args, { stdio: 'inherit', shell: true })
  if (result.status !== 0) process.exit(result.status ?? 1)
}
