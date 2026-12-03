// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later
import { Component, inject, input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { MessageService } from '@openng/optimus-ui/api';
import { AutoCompleteData, AutoCompleteRecordType, RecordData, SearchAutocompleteComponent } from '@rero/ng-core';

import { DocumentMetadata } from '../record/document/document.component';

/**
 * Query of a search run from the search bar.
 * @param query - typed text, or selected suggestion
 * @returns the typed text, or the text of the suggestion: its label holds
 * the highlighted HTML, so its tags are stripped
 */
export function toSearchQuery(query: string | AutoCompleteData): string {
  if (typeof query === 'string') {
    return query;
  }
  return query.originalLabel ?? query.label.replace(/<[^>]*>/g, '');
}

/**
 * Component showing the search bar for searching records.
 */
@Component({
  selector: 'app-search-bar',
  templateUrl: './search-bar.component.html',
  imports: [SearchAutocompleteComponent],
})
export class SearchBarComponent implements OnInit {
  // Inject
  private translateService = inject(TranslateService);
  private messageService = inject(MessageService);
  private router = inject(Router);

  viewcode = input<string>();

  // List of resource type
  recordTypes: AutoCompleteRecordType[] = [];

  value = '';

  ngOnInit() {
    this.recordTypes = [
      {
        index: 'documents',
        field: 'autocomplete_title',
        groupLabel: this.translateService.instant('Documents'),
        processSuggestions: (data: any, query?: string): AutoCompleteData[] => this.processDocuments(data, query ?? ''),
        preFilters: this.viewcode() ? { view: this.viewcode() } : {},
      },
      {
        index: 'entities',
        field: 'autocomplete_name',
        groupLabel: this.translateService.instant('Entities'),
        processSuggestions: (data: any) => this.processEntities(data),
        preFilters: this.viewcode() ? { view: this.viewcode() } : {},
      },
    ];
  }
  onSearch(query: string | AutoCompleteData) {
    this.router.navigate(['/record', 'search', 'documents'], {
      queryParams: {
        q: toSearchQuery(query),
      },
    });
  }

  private processDocuments(data: any, query: string): AutoCompleteData[] {
    const values: AutoCompleteData[] = [];
    data.hits.hits.map((hit: RecordData<DocumentMetadata>) => {
      const title = hit.metadata.title[0].mainTitle[0].value.replace(/[:\-[\]()/"]/g, ' ').replace(/\s\s+/g, ' ');
      values.push({
        iconClass: 'fa-solid fa-book',
        index: 'documents',
        label: this.processLabel(title, query, 80),
        value: hit.metadata.pid,
        originalLabel: title,
      });
    });

    return values;
  }

  private processEntities(data: any): AutoCompleteData[] {
    const values: AutoCompleteData[] = [];
    data.hits.hits.map((hit: any) => {
      values.push({
        iconClass: 'fa-solid fa-user',
        id: hit.metadata.pid,
        index: 'entities',
        label: hit.metadata.authorized_access_point_en,
        value: hit.metadata.pid,
      });
    });

    return values;
  }

  private processLabel(label: string, query: string, truncateSize?: number): string {
    if (truncateSize && label.length > truncateSize) {
      label = label.substring(0, truncateSize) + '…';
    }

    return label.replace(new RegExp(query, 'gi'), `<b class="ui:text-orange-600">${query}</b>`);
  }
}
