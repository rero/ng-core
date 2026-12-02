// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later

import { ParamMap } from '@angular/router';

import { AggregationsFilter } from './component/search/model';
import { SearchParams } from './model';

export function shallowEqual(a: unknown, b: unknown): boolean {
  if (a === b) return true;

  // null / undefined / primitive mismatch
  if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') {
    return false;
  }

  // Arrays
  if (Array.isArray(a) || Array.isArray(b)) {
    if (!Array.isArray(a) || !Array.isArray(b)) {
      return false;
    }

    if (a.length !== b.length) return false;

    for (let i = 0; i < a.length; i++) {
      if (!shallowEqual(a[i], b[i])) return false;
    }
    return true;
  }

  // Objects
  const aObj = a as Record<string, unknown>;
  const bObj = b as Record<string, unknown>;

  const aKeys = Object.keys(aObj);
  const bKeys = Object.keys(bObj);

  if (aKeys.length !== bKeys.length) return false;

  for (const key of aKeys) {
    if (!(key in bObj)) return false;
    if (!shallowEqual(aObj[key], bObj[key])) return false;
  }

  return true;
}

function stripUndefined<T extends object>(obj: T): Partial<T> {
  return Object.fromEntries(Object.entries(obj).filter(([, v]) => v != undefined)) as Partial<T>;
}

export function paramMapToSearchParams(map: ParamMap): Partial<SearchParams> {
  const aggregationsFilters: AggregationsFilter[] = [];
  map.keys.forEach((key: string) => {
    if (['q', 'page', 'size', 'sort'].includes(key) === false) {
      const values = map.getAll(key);
      aggregationsFilters.push({ key, values });
    }
  });
  return stripUndefined<object>({
    q: map.get('q') != null ? map.get('q') : undefined,
    page: map.get('page') ? +map.get('page')! : undefined,
    size: map.get('size') ? +map.get('size')! : undefined,
    sort: map.get('sort') != null ? map.get('sort') : undefined,
    aggregationsFilters: aggregationsFilters,
  });
}

/** Value of a query parameter; `null` and `undefined` are left out of the URL. */
export type UrlParamValue = string | number | boolean | null | undefined;

/** Query parameters of a URL; an array gives one parameter per value. */
export type UrlParams = Record<string, UrlParamValue | UrlParamValue[]>;

/**
 * Build a URL from a path and query parameters, percent-encoding them.
 *
 * Use it for the URLs that leave the application (full page load, Jinja page,
 * API download), which cannot go through the router: a value containing `&`,
 * `#` or `+` would otherwise be split or truncated. This is the writer of the
 * query string read by `paramMapToSearchParams()`.
 *
 * The query string is added before the fragment: the hash-routed URLs
 * (`/app/#/search`), whose query lives inside the fragment, are not supported.
 *
 * @param path - path or URL, possibly with a query string and a fragment already
 * @param params - query parameters to add
 * @returns the URL with its encoded query string
 */
export function buildSearchUrl(path: string, params: UrlParams): string {
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    const values = Array.isArray(value) ? value : [value];
    values.filter((v) => v != null).forEach((v) => searchParams.append(key, String(v)));
  });
  // URLSearchParams writes spaces as `+` (form encoding): use `%20`, which every
  // backend decodes as a space. A literal `+` is already written as `%2B`.
  const queryString = searchParams.toString().replace(/\+/g, '%20');
  if (!queryString) {
    return path;
  }
  // The query string goes before the fragment, if any.
  const hashIndex = path.indexOf('#');
  const base = hashIndex === -1 ? path : path.slice(0, hashIndex);
  const fragment = hashIndex === -1 ? '' : path.slice(hashIndex);
  let separator = base.includes('?') ? '&' : '?';
  if (base.endsWith('?') || base.endsWith('&')) {
    separator = '';
  }
  return `${base}${separator}${queryString}${fragment}`;
}

/**
 * Turn a text value into a quoted Lucene phrase.
 *
 * Only `\` and `"` are special inside a phrase, so the other Lucene operators
 * are kept as is and the whole value is searched as a phrase.
 *
 * @param value - text to search
 * @returns the quoted phrase, e.g. `"Orcs & Gobelins"`
 */
export function toLucenePhrase(value: string): string {
  return `"${value.replace(/[\\"]/g, '\\$&')}"`;
}

export function searchParamsToUrlParams(
  params: Partial<SearchParams>,
  aggregationsFilters: AggregationsFilter[],
): Record<string, unknown> {
  const urlParams: Record<string, unknown> = stripUndefined({
    q: params.q,
    page: params.page,
    size: params.size,
    sort: params.sort,
  });
  aggregationsFilters.forEach((filter) => (urlParams[filter.key] = filter.values));
  return urlParams;
}
