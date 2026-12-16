// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later

/**
 * Mark a key translated at runtime only (a default input value, a key in a
 * constant) for the extraction of the keys.
 *
 * The keys manager of Transloco only detects its own `marker()`, which would
 * make it a runtime dependency: `scripts/extract-messages.mjs` imports it as
 * `_` in the copy of the sources it extracts the keys from.
 *
 * @param key - the translation key.
 * @returns the key, unchanged.
 */
export function _(key: string): string {
  return key;
}
