// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later
import { convertToParamMap } from '@angular/router';

import { buildSearchUrl, paramMapToSearchParams, toLucenePhrase } from './record-search-utils';

describe('buildSearchUrl', () => {
  it('should encode the reserved characters of the values', () => {
    const url = buildSearchUrl('/vs/search/documents', { q: 'Orcs & Gobelins #1 + 2', page: 1 });
    expect(url).toBe('/vs/search/documents?q=Orcs%20%26%20Gobelins%20%231%20%2B%202&page=1');
  });

  it('should not add a separator after a trailing one', () => {
    expect(buildSearchUrl('/api/documents?', { q: 'a' })).toBe('/api/documents?q=a');
    expect(buildSearchUrl('/x?a=1&', { q: 'a' })).toBe('/x?a=1&q=a');
  });

  it('should add the query string before the fragment', () => {
    expect(buildSearchUrl('/search#top', { q: 'a b' })).toBe('/search?q=a%20b#top');
    expect(buildSearchUrl('/search?x=1#top', { q: 'a' })).toBe('/search?x=1&q=a#top');
    expect(buildSearchUrl('/search#top', {})).toBe('/search#top');
  });

  it('should repeat the parameter for each value of an array', () => {
    expect(buildSearchUrl('/search', { type: ['a&b', 'c'] })).toBe('/search?type=a%26b&type=c');
  });

  it('should leave out the null and undefined values', () => {
    expect(buildSearchUrl('/search', { q: 'x', page: undefined, sort: null, type: [null, 'a'] })).toBe(
      '/search?q=x&type=a',
    );
  });

  it('should keep the empty strings and the falsy values', () => {
    expect(buildSearchUrl('/search', { q: '', page: 0, simple: false })).toBe('/search?q=&page=0&simple=false');
  });

  it('should return the path when there is no parameter', () => {
    expect(buildSearchUrl('/search', {})).toBe('/search');
    expect(buildSearchUrl('/search', { q: undefined })).toBe('/search');
  });

  it('should append the parameters to an existing query string', () => {
    expect(buildSearchUrl('/api/documents?resolve=1', { q: 'a&b' })).toBe('/api/documents?resolve=1&q=a%26b');
  });

  it('should be read back by paramMapToSearchParams', () => {
    const q = 'title:"Orcs & Gobelins" #1 + 2 = 3?';
    const url = buildSearchUrl('/search', { q, page: 2, series: ['a & b', 'c'] });
    const params = new URLSearchParams(url.split('?')[1]);
    const map = convertToParamMap({ q: params.get('q'), page: params.get('page'), series: params.getAll('series') });

    expect(paramMapToSearchParams(map)).toEqual({
      q,
      page: 2,
      aggregationsFilters: [{ key: 'series', values: ['a & b', 'c'] }],
    });
  });
});

describe('toLucenePhrase', () => {
  it('should quote the value', () => {
    expect(toLucenePhrase('Orcs & Gobelins')).toBe('"Orcs & Gobelins"');
  });

  it('should escape the double quotes and the backslashes', () => {
    expect(toLucenePhrase('a "b" \\c')).toBe('"a \\"b\\" \\\\c"');
  });

  it('should keep the other Lucene operators as is', () => {
    expect(toLucenePhrase('AC/DC: (live) +*?~')).toBe('"AC/DC: (live) +*?~"');
  });
});
