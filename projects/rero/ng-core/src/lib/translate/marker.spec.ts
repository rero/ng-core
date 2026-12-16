// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later
import { _ } from './marker';

describe('_', () => {
  it('should return the key unchanged', () => {
    expect(_('Search')).toBe('Search');
  });
});
