import { createRequire } from 'node:module';
import { spawnSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
const require = createRequire(import.meta.url);
// Deliberately fake, non-secret canaries. A regression must not embed either
// deprecated provider-key variable in a distributed web bundle.
const publicCanary = 'TEST_ONLY_PENNEY_PUBLIC_KEY_CANARY_20261225';
const privateCanary = 'TEST_ONLY_PENNEY_PRIVATE_KEY_CANARY_20261225';
const result = spawnSync(process.execPath, [require.resolve('expo/bin/cli'), 'export', '--platform', 'web', '--output-dir', 'dist-e2e'], {
  stdio: 'inherit', env: {
    ...process.env,
    PENNEY_WEB_BASE_URL: '/penney', EXPO_NO_TELEMETRY: '1',
    EXPO_PUBLIC_PENNEY_AI_API_KEY: publicCanary,
    PENNEY_AI_API_KEY: privateCanary,
    EXPO_PUBLIC_PENNEY_AI_ENABLED: 'true',
    PENNEY_AI_ENABLED: 'true'
  },
});
if (result.status !== 0) process.exit(result.status ?? 1);
function verifyNoEmbeddedCredential(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) verifyNoEmbeddedCredential(path);
    else if (entry.isFile()) {
      const bytes = readFileSync(path);
      if (bytes.includes(publicCanary) || bytes.includes(privateCanary)) {
        throw new Error('Deprecated AI credential canary was embedded in browser export');
      }
    }
  }
}
verifyNoEmbeddedCredential('dist-e2e');
console.log('No deprecated AI credential canaries found in candidate export');
