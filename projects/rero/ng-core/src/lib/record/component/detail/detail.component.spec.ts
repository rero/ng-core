// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later
import { Location } from '@angular/common';
import { provideLocationMocks } from '@angular/common/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, ParamMap, provideRouter, RouterModule } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { ConfirmationService, MessageService } from '@openng/optimus-ui/api';
import { provideCoreTranslateTesting } from '@rero/ng-core';
import { BehaviorSubject, of, throwError } from 'rxjs';

import { RecordData } from '../../../model/record.interface';
import { RecordUiService } from '../../service/record-ui/record-ui.service';
import { RecordService } from '../../service/record/record.service';
import { DefaultDetailComponent } from './default-detail/default-detail.component';
import { DetailComponent } from './detail.component';

const adminMode = true;

export class ActivatedRouteStub {
  // Observable that contains a map of the parameters
  private subjectParamMap = new BehaviorSubject(convertToParamMap(this.testParamMap));
  paramMap = this.subjectParamMap.asObservable();

  private subjectData = new BehaviorSubject<any>({});
  data = this.subjectData.asObservable();

  private _testParamMap!: ParamMap;

  get testParamMap() {
    return this._testParamMap;
  }

  set testParamMap(params: object) {
    this._testParamMap = convertToParamMap(params);
    this.subjectParamMap.next(this._testParamMap);
  }

  set testData(data: any) {
    this.subjectData.next(data);
  }

  get snapshot() {
    return {
      paramMap: this.testParamMap,
      data: this.subjectData.getValue(),
    };
  }
}

describe('DetailComponent', () => {
  let component: DetailComponent;
  let fixture: ComponentFixture<DetailComponent>;
  const recordServiceSpy = {
    getRecord: vi.fn(),
  };

  const loc = {
    back: vi.fn(),
  };

  const detailRecord = {
    id: '1',
    metadata: {
      pid: '1',
      title: 'Title',
    },
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [DetailComponent, RouterModule.forRoot([])],
      providers: [
        { provide: RecordService, useValue: recordServiceSpy },
        { provide: Location, useValue: loc },
        { provide: ActivatedRoute, useClass: ActivatedRouteStub },
        ConfirmationService,
        MessageService,
        provideCoreTranslateTesting(),
      ],
    });

    recordServiceSpy.getRecord.mockReturnValue(of(detailRecord));
    const routeSpy = TestBed.inject(ActivatedRoute) as any;
    routeSpy.testParamMap = { type: 'documents', pid: '1' };
    routeSpy.testData = {
      types: [
        {
          key: 'documents',
        },
      ],
      showSearchInput: true,
      adminMode,
    };
    fixture = TestBed.createComponent(DetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    TestBed.resetTestingModule();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should resolve config for the current type', () => {
    expect(component['config']()).toBeTruthy();
    expect(component['config']()!.key).toEqual('documents');
  });

  it('should return null config when type is not found', () => {
    const routeSpy = TestBed.inject(ActivatedRoute) as any;
    routeSpy.testParamMap = { type: 'unknown', pid: '1' };
    expect(component['config']()).toBeNull();
  });

  it('should return null config when types list is empty', () => {
    const routeSpy = TestBed.inject(ActivatedRoute) as any;
    routeSpy.testData = { types: [], adminMode };
    expect(component['config']()).toBeNull();
  });

  it('should store an error message when API is not available', () => {
    recordServiceSpy.getRecord.mockReturnValue(throwError(() => new Error('error')));

    fixture = TestBed.createComponent(DetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();

    expect(component.record()).toBeUndefined();
  });

  it('should use a custom view component for displaying record', () => {
    const routeSpy = TestBed.inject(ActivatedRoute) as any;
    routeSpy.testData = {
      types: [
        {
          key: 'documents',
          detailComponent: DefaultDetailComponent,
        },
      ],
      showSearchInput: true,
      adminMode,
    };
    fixture.detectChanges();
    expect(component.dynamicHost()).toBeDefined();
  });
});

describe('DetailComponent after a delete', () => {
  const record = { id: '1', metadata: {} } as RecordData;

  it.each([
    ['the list', undefined, '/items'],
    ['the redirect URL', () => of('/docs/detail/5'), '/docs/detail/5'],
    ['the redirect URL with its query', () => of('/docs?q=x'), '/docs?q=x'],
  ])('should show %s', async (_, redirectUrl, expected) => {
    TestBed.configureTestingModule({
      providers: [
        { provide: RecordService, useValue: { getRecord: () => of(record) } },
        ConfirmationService,
        MessageService,
        provideLocationMocks(),
        provideRouter([
          {
            path: ':type/detail/:pid',
            component: DetailComponent,
            data: { types: [{ key: 'items', redirectUrl }] },
          },
        ]),
        provideCoreTranslateTesting(),
      ],
    });
    const harness = await RouterTestingHarness.create();
    const component = await harness.navigateByUrl('/items/detail/1', DetailComponent);
    const recordUiService = TestBed.inject(RecordUiService);
    vi.spyOn(recordUiService, 'deleteRecord').mockReturnValue(of(true));
    const leavePage = vi.spyOn(recordUiService, 'leavePage').mockReturnValue();

    component.deleteRecord(record);

    expect(leavePage.mock.calls[0][0].toString()).toBe(expected);
  });
});
