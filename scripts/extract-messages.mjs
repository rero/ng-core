// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later

// Extract the translation keys of the library into the translation files.
//
// Usage: node scripts/extract-messages.mjs <output directory> <lang>...
//
// The keys manager of Transloco cannot exclude files: the sources are copied
// without the specs first, so the keys of the tests stay out of the files.
// It only detects the keys marked with its own marker(): in the copy, the
// files importing the `_` marker of ng-core import marker() as `_` too.
// Existing values are kept, new keys get the key as value, obsolete keys are
// removed.
import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

// Resolved from the repository root, so the script also runs outside `pnpm run`.
const KEYS_MANAGER = join('node_modules', '.bin', 'transloco-keys-manager');

const SOURCES = [
  'projects/rero/ng-core/src',
  'projects/rero/ng-core/barcode-scanner/src',
  'projects/rero/ng-core/barcode-scanner/component/src',
  'projects/rero/ng-core/editor/src',
];

// An import of `_`, such as `import { _, CONFIG } from '@rero/ng-core';`.
const MARKER_IMPORT = /^import\s*\{[^}]*\b_\b[^}]*\}\s*from\s*'[^']+';/m;
const KEYS_MANAGER_MARKER = "import { marker as _ } from '@jsverse/transloco-keys-manager/marker';\n";

/**
 * Import the marker of the keys manager in the files using the one of ng-core.
 * @param {string} directory - the copy of the sources.
 */
function importKeysManagerMarker(directory) {
  for (const entry of readdirSync(directory, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith('.ts')) {
      continue;
    }
    const path = join(entry.parentPath, entry.name);
    const source = readFileSync(path, 'utf8');
    if (MARKER_IMPORT.test(source)) {
      writeFileSync(path, KEYS_MANAGER_MARKER + source);
    }
  }
}

const [output, ...langs] = process.argv.slice(2);
if (!output || langs.length === 0) {
  console.error('Usage: node scripts/extract-messages.mjs <output directory> <lang>...');
  process.exit(1);
}

const tmp = mkdtempSync(join(tmpdir(), 'ng-core-messages-'));
try {
  const inputs = SOURCES.map((source) => {
    const target = join(tmp, source);
    cpSync(source, target, { recursive: true, filter: (path) => !path.endsWith('.spec.ts') });
    importKeysManagerMarker(target);
    return target;
  });
  execFileSync(
    KEYS_MANAGER,
    [
      'extract',
      '--input',
      inputs.join(','),
      '--output',
      output,
      '--langs',
      ...langs,
      '--default-value',
      '{{key}}',
      '--remove-extra-keys',
      '--sort',
    ],
    { stdio: 'inherit' },
  );
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
