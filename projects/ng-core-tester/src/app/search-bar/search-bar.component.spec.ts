// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later
import { toSearchQuery } from './search-bar.component';

describe('toSearchQuery', () => {
  it('should keep a typed text as is', () => {
    expect(toSearchQuery('title:orcs AND gobelins')).toBe('title:orcs AND gobelins');
  });

  it('should search the original label of a selected document', () => {
    expect(
      toSearchQuery({ label: '<b>Orcs</b> & Gob…', originalLabel: 'Orcs & Gobelins', value: '1', index: 'documents' }),
    ).toBe('Orcs & Gobelins');
  });

  it('should search the label of a selected entity, without HTML tags', () => {
    expect(toSearchQuery({ label: '<b>Doe</b>, John', value: '2', index: 'entities' })).toBe('Doe, John');
  });
});
