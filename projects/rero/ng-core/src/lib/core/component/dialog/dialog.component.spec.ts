// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later
import { CommonModule } from '@angular/common';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ButtonModule } from '@openng/optimus-ui/button';
import { DynamicDialogConfig, DynamicDialogModule, DynamicDialogRef } from '@openng/optimus-ui/dynamicdialog';
import { provideCoreTranslateTesting } from '@rero/ng-core';

import { Nl2brPipe } from '../../pipe/nl2br/nl2br.pipe';
import { DialogComponent } from './dialog.component';

describe('DialogComponent', () => {
  let component: DialogComponent;
  let fixture: ComponentFixture<DialogComponent>;
  let config: DynamicDialogConfig;
  let dialogRef: DynamicDialogRef;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [CommonModule, ButtonModule, DynamicDialogModule, DialogComponent, Nl2brPipe],
      providers: [DynamicDialogConfig, DynamicDialogRef, provideCoreTranslateTesting()],
    });
    config = TestBed.inject(DynamicDialogConfig);
    config.data = {
      body: 'Would you like to quit?',
    };
    dialogRef = TestBed.inject(DynamicDialogRef);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('Should display the confirmation message', () => {
    const element = fixture.debugElement.nativeElement.querySelectorAll('div > div')[1];
    expect(element.innerHTML).toContain(config.data.body);
  });

  it('Should return true on confirmation', () => {
    dialogRef.onClose.subscribe((flag: boolean) => expect(flag).toBe(true));
    component.confirm();
  });

  it('Should return false on cancel', () => {
    dialogRef.onClose.subscribe((flag: boolean) => expect(flag).toBe(false));
    component.cancel();
  });
});
