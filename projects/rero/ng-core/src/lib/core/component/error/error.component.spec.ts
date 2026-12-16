// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideCoreTranslateTesting } from '@rero/ng-core';

import { ErrorComponent } from './error.component';

describe('ErrorComponent', () => {
  let component: ErrorComponent;
  let fixture: ComponentFixture<ErrorComponent>;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [ErrorComponent],
      providers: [provideCoreTranslateTesting()],
    });
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ErrorComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('error', { title: 'Error', status: 500 });
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display values on html', () => {
    expect(fixture.debugElement.nativeElement.querySelector('span').innerHTML).toContain(component.error().status);
    expect(fixture.debugElement.nativeElement.querySelector('p').innerHTML).toContain(component.error().title);
    expect(fixture.debugElement.nativeElement.querySelector('h5').innerHTML).toContain('You cannot access this page.');

    const message = 'Error message';
    fixture.componentRef.setInput('error', { title: 'Error', message: message, status: 500 });
    fixture.detectChanges();
    expect(fixture.debugElement.nativeElement.querySelector('h5').innerHTML).toContain(message);
  });
});
