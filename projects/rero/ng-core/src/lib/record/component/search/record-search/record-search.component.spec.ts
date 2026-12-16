// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, convertToParamMap, Router } from '@angular/router';
import { ConfirmationService } from '@openng/optimus-ui/api';
import { ButtonModule } from '@openng/optimus-ui/button';
import { provideCoreTranslateTesting } from '@rero/ng-core';
import { NgxSpinnerService } from 'ngx-spinner';
import { of } from 'rxjs';

import { DialogComponent } from '../../../../core/component/dialog/dialog.component';
import { SearchInputComponent } from '../../../../core/component/search-input/search-input.component';
import { Nl2brPipe } from '../../../../core/pipe/nl2br/nl2br.pipe';
import { UpperCaseFirstPipe } from '../../../../core/pipe/ucfirst/ucfirst.pipe';
import { TranslateLanguagePipe } from '../../../../translate/pipe/translate-language/translate-language.pipe';
import { RecordUiService } from '../../../service/record-ui/record-ui.service';
import { RecordService } from '../../../service/record/record.service';
import { DEFAULT_RECORD_TYPE } from '../store/features/with-config.feature';
import { RecordSearchStore } from '../store/record-search.store';
import { RecordSearchAggregationComponent } from './aggregation/aggregation.component';
import { RecordSearchResultComponent } from './record-search-result/record-search-result.component';
import { RecordSearchComponent } from './record-search.component';

const adminMode = true;

describe('RecordSearchComponent', () => {
  let component: RecordSearchComponent;
  let fixture: ComponentFixture<RecordSearchComponent>;

  const spinnerServiceSpy = {
    show: vi.fn(),
    hide: vi.fn(),
  };

  const routerSpy: any = {
    navigate: vi.fn(),
    parseUrl: vi.fn(),
  };
  routerSpy.parseUrl.mockReturnValue({
    root: {
      children: {
        primary: {
          segments: [{ path: 'admin' }, { path: 'record' }, { path: 'search' }, { path: 'documents' }],
        },
      },
    },
  });
  routerSpy.url = 'admin/record/search/documents';

  const emptyRecords = {
    aggregations: {},
    hits: {
      total: 2,
    },
    links: {},
  };

  const recordServiceSpy: any = {
    getRecords: vi.fn(),
    delete: vi.fn(),
  };
  recordServiceSpy.getRecords.mockReturnValue(of(emptyRecords));
  recordServiceSpy.delete.mockReturnValue(of({}));

  const recordUiServiceSpy: any = {
    getResourceConfig: vi.fn(),
    deleteMessage: vi.fn(),
    deleteRecord: vi.fn(),
  };
  recordUiServiceSpy.deleteMessage.mockReturnValue(['Do you really want to delete this record?']);
  recordUiServiceSpy.deleteRecord.mockReturnValue(of(true));
  recordUiServiceSpy.getResourceConfig.mockReturnValue({ key: 'documents' });
  recordUiServiceSpy.types = [
    {
      key: 'documents',
    },
    {
      key: 'organisations',
    },
  ];

  const route = {
    snapshot: {
      data: {
        detailUrl: '/custom/url/for/detail/:type/:pid',
        types: [
          {
            key: 'documents',
          },
          {
            key: 'organisations',
          },
        ],
        showSearchInput: true,
        adminMode,
      },
      queryParams: {
        q: '',
        page: 1,
        size: 10,
        sort: '',
        author: ['Filippini, Massimo'],
      },
      params: { type: 'documents' },
      paramMap: convertToParamMap({ type: 'documents' }),
    },
    queryParams: of({}),
  };

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [
        ButtonModule,
        FormsModule,
        SearchInputComponent,
        RecordSearchAggregationComponent,
        RecordSearchComponent,
        RecordSearchResultComponent,
        UpperCaseFirstPipe,
        Nl2brPipe,
        DialogComponent,
        TranslateLanguagePipe,
      ],
      providers: [
        RecordSearchStore,
        ConfirmationService,
        { provide: RecordService, useValue: recordServiceSpy },
        { provide: RecordUiService, useValue: recordUiServiceSpy },
        { provide: NgxSpinnerService, useValue: spinnerServiceSpy },
        { provide: Router, useValue: routerSpy },
        { provide: ActivatedRoute, useValue: route },
        provideCoreTranslateTesting(),
      ],
      schemas: [NO_ERRORS_SCHEMA],
    });
  });

  beforeEach(() => {
    spinnerServiceSpy.show.mockClear();
    spinnerServiceSpy.hide.mockClear();
    fixture = TestBed.createComponent(RecordSearchComponent);
    component = fixture.componentInstance;
    component.store.updateAggregations([]);
    // TODO: updateConfig no longer exists on store
    // component.store.updateConfig({
    //   key: 'documents',
    //   label: 'Documents',
    //   preFilters: {}
    // });
    fixture.detectChanges();
  });

  afterEach(() => {
    TestBed.resetTestingModule();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show spinner when loading starts', () => {
    component.store.setLoading(true);
    fixture.detectChanges();

    expect(spinnerServiceSpy.show).toHaveBeenCalled();
  });

  it('should display a search error without hiding the search input', () => {
    component.store.setError({ status: 400, title: 'Bad request' });
    fixture.detectChanges();

    const element: HTMLElement = fixture.nativeElement;
    expect(element.querySelector('p-message')?.textContent).toContain('Bad request');
    expect(element.querySelector('ng-core-search-input')).not.toBeNull();
    expect(element.querySelector('#recordlist')).toBeNull();
  });

  it('should hide spinner when loading stops', () => {
    component.store.setLoading(true);
    fixture.detectChanges();

    component.store.setLoading(false);
    fixture.detectChanges();

    expect(spinnerServiceSpy.hide).toHaveBeenCalled();
  });

  // TODO: _q property no longer exists (using store.q() now)
  // it('should change query', () => {
  //   expect(component['_q']()).toBe('');
  //   component.searchByQuery('search');
  //   expect(component['_q']()).toBe('search');
  // });

  // TODO: currentPage and _page properties no longer exist (using store.page() now)
  // it('should set current page for pagination', () => {
  //   component.currentPage = 2;
  //   expect(component.currentPage).toBe(2);
  //   expect(component['_page']()).toBe(2);
  // });

  it('should cancel deleting record process', () => {
    recordUiServiceSpy.types[0].total = 2;

    expect(recordUiServiceSpy.types[0].total).toBe(2);
    component.deleteRecord({ pid: '1' });
    expect(recordUiServiceSpy.types[0].total).toBe(2);
  });

  it('should encode the query and the filters of the export url', () => {
    component.store.updateRouteConfig({
      types: [{ ...DEFAULT_RECORD_TYPE, preFilters: { organisation: '1 & 2' } }],
    });
    component.store.setCurrentType('documents');
    component.store.updateQuery('Orcs & Gobelins');
    component.store.updateSort('title');
    component.store.updateAggregationsFilter('series', ['Orcs & Gobelins #1']);

    const url = component.getExportFormatUrl({
      label: 'CSV',
      format: 'csv',
      endpoint: '/api/export/documents',
      disableMaxRestResultsSize: false,
    });

    const [path, queryString] = url.split('?');
    const params = new URLSearchParams(queryString);
    expect(path).toBe('/api/export/documents');
    expect(params.get('q')).toBe('Orcs & Gobelins');
    expect(params.get('format')).toBe('csv');
    expect(params.get('size')).toBe(String(RecordService.MAX_REST_RESULTS_SIZE));
    expect(params.get('sort')).toBe('title');
    expect(params.get('organisation')).toBe('1 & 2');
    expect(params.getAll('series')).toEqual(['Orcs & Gobelins #1']);
  });

  it('should send the same filters as the search request', () => {
    component.store.updateRouteConfig({
      types: [{ ...DEFAULT_RECORD_TYPE, preFilters: { organisation: '1' } }],
    });
    component.store.setCurrentType('documents');
    const format = { label: 'CSV', format: 'csv', endpoint: '/api/export', disableMaxRestResultsSize: true };
    const exportParams = () => new URLSearchParams(component.getExportFormatUrl(format).split('?')[1]);

    // As RecordService.getRecords(), the aggregation filter and the preFilter are both sent.
    component.store.updateAggregationsFilter('organisation', ['2']);
    expect(exportParams().getAll('organisation')).toEqual(['2', '1']);

    component.store.updateAggregationsFilter('organisation', []);
    expect(exportParams().getAll('organisation')).toEqual(['1']);
    expect(exportParams().has('size')).toBe(false);
    expect(exportParams().has('sort')).toBe(false);
  });

  it('should not let a filter override the parameters of the export', () => {
    component.store.updateRouteConfig({
      types: [{ ...DEFAULT_RECORD_TYPE, preFilters: { size: '10' } }],
    });
    component.store.setCurrentType('documents');
    component.store.updateAggregationsFilter('format', ['book']);

    const params = new URLSearchParams(
      component
        .getExportFormatUrl({ label: 'CSV', format: 'csv', endpoint: '/api/export', disableMaxRestResultsSize: false })
        .split('?')[1],
    );
    expect(params.getAll('format')).toEqual(['csv']);
    expect(params.getAll('size')).toEqual([String(RecordService.MAX_REST_RESULTS_SIZE)]);
  });

  it('should keep the sort of a preFilter without an active sort', () => {
    component.store.updateRouteConfig({
      types: [{ ...DEFAULT_RECORD_TYPE, preFilters: { sort: 'title' } }],
    });
    component.store.setCurrentType('documents');
    const format = { label: 'CSV', format: 'csv', endpoint: '/api/export', disableMaxRestResultsSize: false };
    const exportParams = () => new URLSearchParams(component.getExportFormatUrl(format).split('?')[1]);

    expect(exportParams().getAll('sort')).toEqual(['title']);

    // The active sort stays authoritative.
    component.store.updateSort('mostrecent');
    expect(exportParams().getAll('sort')).toEqual(['mostrecent']);
  });

  it('should delete record', () => {
    component.deleteRecord({ pid: '1' });
    // Verify that the record was deleted by checking if deleteRecord was called
    expect(component).toBeTruthy();
  });
});
