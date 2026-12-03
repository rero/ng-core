// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AutoCompleteSelectEvent } from '@openng/optimus-ui/autocomplete';

import { RecordService } from '../../service/record/record.service';
import { AutoCompleteData, SearchAutocompleteComponent } from './search-autocomplete.component';

describe('SearchAutocompleteComponent', () => {
  let component: SearchAutocompleteComponent;
  let fixture: ComponentFixture<SearchAutocompleteComponent>;

  const suggestion: AutoCompleteData = {
    label: '<b>Orcs</b> & Gob…',
    originalLabel: 'Orcs & Gobelins',
    value: '1',
    index: 'documents',
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [SearchAutocompleteComponent],
      providers: [{ provide: RecordService, useValue: { getRecords: vi.fn() } }],
    });
    fixture = TestBed.createComponent(SearchAutocompleteComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('recordTypes', []);
    fixture.componentRef.setInput('value', '');
  });

  it('should emit the selected suggestion', () => {
    const emitted: (string | AutoCompleteData)[] = [];
    component.searchQuery.subscribe((query) => emitted.push(query));
    component.onSelectValue({ originalEvent: new Event('click'), value: suggestion } as AutoCompleteSelectEvent);
    expect(emitted).toEqual([suggestion]);
  });

  it('should emit the typed text on enter', () => {
    const emitted: (string | AutoCompleteData)[] = [];
    component.searchQuery.subscribe((query) => emitted.push(query));
    component.currentValue = component.sanitize('orcs <i>gob</i>');
    component.search(new KeyboardEvent('keyup', { key: 'Enter' }));
    expect(emitted).toEqual(['orcs gob']);
  });

  it('should not search for the typed text when enter selects a suggestion', () => {
    const emitted: (string | AutoCompleteData)[] = [];
    component.searchQuery.subscribe((query) => emitted.push(query));
    component.currentValue = 'orcs';
    // Enter on a highlighted suggestion: key down selects it, then key up follows.
    component.selected = false;
    component.onSelectValue({ originalEvent: new Event('keydown'), value: suggestion } as AutoCompleteSelectEvent);
    component.search(new KeyboardEvent('keyup', { key: 'Enter' }));
    expect(emitted).toEqual([suggestion]);
  });

  it('should search for the typed text on the next enter after a selection', async () => {
    const emitted: (string | AutoCompleteData)[] = [];
    component.searchQuery.subscribe((query) => emitted.push(query));
    fixture.detectChanges();
    await fixture.whenStable();
    component.onSelectValue({ originalEvent: new Event('click'), value: suggestion } as AutoCompleteSelectEvent);
    component.currentValue = 'gobelins';
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter' }));
    input.dispatchEvent(new KeyboardEvent('keyup', { key: 'Enter', code: 'Enter' }));
    expect(emitted).toEqual([suggestion, 'gobelins']);
  });

  it('should sanitize a selected suggestion put in the model', () => {
    expect(component.sanitize(suggestion)).toBe('Orcs & Gobelins');
    expect(component.sanitize({ label: '<b>Doe</b>, John' })).toBe('Doe, John');
    expect(component.sanitize(null)).toBe('');
  });

  it('should keep the original label of a suggestion as is', () => {
    expect(component.sanitize({ label: '<b>Logic</b> handbook', originalLabel: 'Logic <draft> handbook' })).toBe(
      'Logic <draft> handbook',
    );
  });
});
