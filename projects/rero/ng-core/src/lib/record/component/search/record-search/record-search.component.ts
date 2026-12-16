// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later
import { CommonModule } from '@angular/common';
import { Component, computed, DestroyRef, effect, ElementRef, inject, input, signal, Signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { Button } from '@openng/optimus-ui/button';
import { DataView } from '@openng/optimus-ui/dataview';
import { Drawer } from '@openng/optimus-ui/drawer';
import { Message } from '@openng/optimus-ui/message';
import { NgxSpinnerService } from 'ngx-spinner';
import { Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';

import { SearchInputComponent, UpperCaseFirstPipe } from '../../../../core';
import { Aggregations } from '../../../../model';
import { ActionStatus } from '../../../../model/action-status.interface';
import { CoreLocaleService } from '../../../../translate/service/locale/locale.service';
import { ExportFormat } from '../../../model/record-search.interface';
import { buildSearchUrl, UrlParamValue } from '../../../record-search-utils';
import { ApiService } from '../../../service/api/api.service';
import { RecordUiService } from '../../../service/record-ui/record-ui.service';
import { RecordService } from '../../../service/record/record.service';
import { RecordSearchStore } from '../store/record-search.store';
import { RecordSearchAggregationComponent } from './aggregation/aggregation.component';
import { ListFiltersComponent } from './aggregation/list-filters/list-filters.component';
import { ExportButtonComponent, IExportOption } from './export-button/export-button.component';
import { MenuSortComponent } from './menu-sort/menu-sort.component';
import { PaginatorComponent } from './paginator/paginator.component';
import { RecordSearchResultComponent } from './record-search-result/record-search-result.component';
import { SearchFiltersComponent } from './search-filters/search-filters.component';
import { SearchTabsComponent } from './search-tabs/search-tabs.component';

@Component({
  selector: 'ng-core-record-search',
  templateUrl: './record-search.component.html',
  imports: [
    SearchTabsComponent,
    SearchInputComponent,
    Message,
    Button,
    Drawer,
    RouterLink,
    MenuSortComponent,
    ExportButtonComponent,
    ListFiltersComponent,
    SearchFiltersComponent,
    RecordSearchAggregationComponent,
    DataView,
    RecordSearchResultComponent,
    PaginatorComponent,
    TranslocoPipe,
    UpperCaseFirstPipe,
    CommonModule,
  ],
})
export class RecordSearchComponent {
  private readonly destroyRef = inject(DestroyRef);
  protected recordService: RecordService = inject(RecordService);
  protected recordUiService: RecordUiService = inject(RecordUiService);
  protected transloco = inject(TranslocoService);
  private localeService = inject(CoreLocaleService);
  protected spinner: NgxSpinnerService = inject(NgxSpinnerService);
  protected apiService: ApiService = inject(ApiService);
  /** @deprecated No longer used by the component, kept for the subclasses: inject `ActivatedRoute` instead. */
  protected activatedRoute: ActivatedRoute = inject(ActivatedRoute);
  // this is inherited from the parent component
  protected readonly elementRef = inject(ElementRef);
  readonly store = inject(RecordSearchStore);

  // COMPONENT ATTRIBUTES =====================================================
  /** If admin mode is disabled, no action can be performed on a record (as add, update or remove) */
  // this cannot be done in the store because we want to let it as pure
  readonly adminMode = computed(() => this.store.routeConfig().adminMode);

  // Convert observables to signals directly - more efficient than manual subscriptions
  readonly addStatus: Signal<ActionStatus> = toSignal(this.store.canAddRecord$(), {
    initialValue: { can: false, message: '' },
  });

  /** If we need to show the empty search message info. */
  showEmptySearchMessage = computed(() => this.store.config().allowEmptySearch === false && !this.store.q());

  /** Whether the aggregations panel is displayed in a drawer on mobile. */
  readonly showAggregationsDrawer = signal(false);

  /** Whether the sort/export actions menu is expanded on mobile. */
  readonly showActionsMenu = signal(false);

  /** Whether there is at least one sort option or export format to show in the actions menu. */
  readonly hasActions = computed(
    () => this.store.config().sortOptions.length > 0 || this.store.config().exportFormats.length > 0,
  );

  /** Define if title have to be displayed or not. */
  readonly _showLabel = input(true);

  availableTypes = computed(() => this.store.configs().filter((item) => item.hideInTabs !== true));

  /**
   * Get Export formats for the current resource given by configuration.
   * @return Array of export format to generate an `export as` button or an empty array.
   */
  exportFormats = computed((): IExportOption[] =>
    this.store.config().exportFormats.map((format) => {
      return {
        label: format.label,
        url: this.getExportFormatUrl(format),
        disabled: !this.canExport(format),
        disabled_message: this.exportInfoMessage(),
      };
    }),
  );

  /** Get showLabel value, given either by config or by local value. */
  showLabel = computed(() => {
    if (this.config().showLabel != null) {
      return this.config().showLabel;
    }
    return this._showLabel();
  });

  /** Config getter for backward compatibility */
  config = computed(() => this.store.config());

  /**
   * Check if the current type has no record.
   * @returns True if no record is found and no search query is done.
   */
  get hasNoRecord(): boolean {
    return this.config().showFacetsIfNoResults
      ? false
      : !this.store.q() && this.store.hits().length === 0 && !this.showEmptySearchMessage;
  }

  /** Return a message containing the reasons why record list cannot be exported. */
  exportInfoMessage = computed(() => {
    this.localeService.lang(); // track language changes
    return this.store.total() === 0
      ? this.transloco.translate('Result list is empty.')
      : this.transloco.translate('Too many items. Should be less than {{max}}.', {
          max: RecordService.MAX_REST_RESULTS_SIZE,
        });
  });

  constructor() {
    effect(() => {
      if (this.store.isLoading()) {
        this.spinner.show();
      } else {
        this.spinner.hide();
      }
    });
  }

  // COMPONENT FUNCTIONS ======================================================

  /**
   * Change query text.
   * @param event - string, new query text
   */
  searchByQuery(event: string) {
    this.store.updateQuery(event);
  }

  /**
   * Delete a record by its PID.
   * @param event - object
   */
  deleteRecord(event: { pid: string; type?: string }) {
    const type = event.type ?? this.store.currentType();
    const deleteMessage = this.recordUiService.deleteMessage(event.pid, this.store.config());
    this.recordUiService
      .deleteRecord(type, event.pid, deleteMessage)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        tap(() => {
          this.store.updatePage(1);
          // Force reload of results after deletion
          // TODO: force reload event if no params has changed
          this.store.fetchRecords({
            index: this.store.currentIndex(),
            query: this.store.q(),
            page: this.store.page(),
            allowEmptySearch: this.store.config().allowEmptySearch,
            itemsPerPage: this.store.size(),
            aggregationsFilters: this.store.aggregationsFilters(),
            preFilters: this.store.config().preFilters,
            sort: this.store.activeSort(),
            facets: this.store.facetsParameter(),
            headers: this.store.config().listHeaders,
          });
        }),
      )
      .subscribe();
  }

  /**
   * Show a modal containing message given in parameter.
   * @param message - message to display into modal
   */
  showDeleteMessage(message: string): void {
    this.recordUiService.showDeleteMessage(message);
  }

  /**
   * Get component view for the current resource type.
   * @return A component for displaying result item.
   */
  getResultItemComponentView() {
    return this.config().component ? this.config().component : null;
  }

  /**
   * Get export format url.
   * @param format - export format object
   * @return formatted url for an export format.
   */
  getExportFormatUrl(format: ExportFormat): string {
    const baseUrl = format.endpoint ? format.endpoint : this.apiService.getEndpointByType(this.store.currentIndex());
    const activeSort = this.store.activeSort();
    // The parameters of the export itself, which no filter can override.
    const params: Record<string, UrlParamValue[]> = {
      q: [this.store.q()],
      format: [format.format],
      // check if max rest result size is disabled
      size: [format.disableMaxRestResultsSize ? undefined : RecordService.MAX_REST_RESULTS_SIZE],
      // Without an active sort, a preFilter can still give one, as in the search request.
      ...(activeSort ? { sort: [activeSort] } : {}),
    };
    const reservedKeys = Object.keys(params);
    const add = (key: string, values: UrlParamValue[]): void => {
      if (!reservedKeys.includes(key)) {
        params[key] = [...(params[key] ?? []), ...values];
      }
    };

    // Same filters as the search request (RecordService.getRecords()), so that
    // the export holds the records displayed.
    (this.store.aggregationsFilters() ?? []).forEach((filter) => add(filter.key, filter.values));
    Object.entries(this.store.config().preFilters ?? {}).forEach(([key, value]) =>
      add(key, Array.isArray(value) ? value : [value]),
    );

    return buildSearchUrl(baseUrl, params);
  }

  /**
   * Check if a record list can be exported
   * @param format - export format object
   * @return Boolean
   */
  canExport(format: ExportFormat): boolean {
    return Object.hasOwn(format, 'disableMaxRestResultsSize') && format.disableMaxRestResultsSize
      ? this.store.total() > 0
      : 0 < this.store.total() && this.store.total() < RecordService.MAX_REST_RESULTS_SIZE;
  }

  /**
   * Filter the aggregations with given configuration function.
   * If no configuration is given, return the original aggregations.
   * @param records - Result records
   * @return Observable containing aggregations corresponding to actual records.
   */
  aggregations$(aggregations: Aggregations): Observable<Aggregations> {
    return of(aggregations);
  }

  scrollToTop(): void {
    this.elementRef.nativeElement.scrollIntoView({ behavior: 'smooth' });
  }
}
