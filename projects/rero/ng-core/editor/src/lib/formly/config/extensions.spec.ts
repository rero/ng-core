// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later
import { TestBed } from '@angular/core/testing';
import { FormGroup } from '@angular/forms';
import { FORMLY_CONFIG, FormlyFieldConfig, FormlyFormBuilder } from '@ngx-formly/core';
import { provideTranslateService } from '@ngx-translate/core';
import { provideCore } from '@rero/ng-core';

import { UniqueValueService } from '../service/unique-value.service';
import { addNumberValidators, NgCoreFormlyExtension } from './extensions';
import { provideCoreFormly } from './formly.provider';

const buildField = (type: string, props: Record<string, unknown> = {}): FormlyFieldConfig => {
  const field: FormlyFieldConfig = { key: 'value', type, props };
  TestBed.inject(FormlyFormBuilder).build({ form: new FormGroup({}), model: {}, options: {}, fieldGroup: [field] });
  return field;
};

describe('addNumberValidators', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideTranslateService(), provideCore(), provideCoreFormly()],
    });
  });

  it.each(['number', 'integer'])('should keep the required validator of Formly on %s fields', (type) => {
    const { formControl } = buildField(type, { required: true });
    expect(formControl!.errors).toEqual({ required: true });

    formControl!.setValue(2);
    expect(formControl!.errors).toBeNull();
  });

  it('should keep the validators already declared on the field', () => {
    const custom = { expression: () => true };
    const step = { expression: () => true, message: 'custom step message' };
    const field: FormlyFieldConfig = { type: 'number', validators: { custom, step } };
    addNumberValidators(field);
    expect(field.validators).toMatchObject({ custom, step });
  });

  it('should use the props set by default on the field type', () => {
    const types = [{ name: 'number', defaultOptions: { props: { step: 'any', max: 10 } } }];
    TestBed.configureTestingModule({ providers: [{ provide: FORMLY_CONFIG, multi: true, useValue: { types } }] });
    const { formControl } = buildField('number');
    formControl!.setValue(2.553);
    expect(formControl!.errors).toBeNull();

    formControl!.setValue(11);
    expect(formControl!.errors).toEqual({ max: true });
  });

  describe('step validator (default 0.01)', () => {
    it('should be valid when value has at most 2 decimal places', () => {
      const { formControl } = buildField('number');
      formControl!.setValue(2.55);
      expect(formControl!.errors).toBeNull();
    });

    it('should be invalid when value exceeds 2 decimal places', () => {
      const { formControl } = buildField('number');
      formControl!.setValue(2.553);
      expect(formControl!.errors).toEqual({ step: true });
    });

    it('should be valid for null value', () => {
      const { formControl } = buildField('number');
      formControl!.setValue(null);
      expect(formControl!.errors).toBeNull();
    });

    it('should not apply step validator when step is any', () => {
      const { formControl } = buildField('number', { step: 'any' });
      formControl!.setValue(2.55333333);
      expect(formControl!.errors).toBeNull();
    });
  });

  describe('step validator (explicit step 1.3)', () => {
    it('should be valid when value is a multiple of 1.3', () => {
      const { formControl } = buildField('number', { step: 1.3 });
      formControl!.setValue(2.6);
      expect(formControl!.errors).toBeNull();
    });

    it('should be invalid when value is not a multiple of 1.3', () => {
      const { formControl } = buildField('number', { step: 1.3 });
      formControl!.setValue(1.4);
      expect(formControl!.errors).toEqual({ step: true });
    });

    it('should be invalid when value has more decimals than step', () => {
      const { formControl } = buildField('number', { step: 1.3 });
      formControl!.setValue(1.35);
      expect(formControl!.errors).toEqual({ step: true });
    });
  });

  describe('step validator (explicit step 1)', () => {
    it('should be valid when value is an integer', () => {
      const { formControl } = buildField('number', { step: 1 });
      formControl!.setValue(10);
      expect(formControl!.errors).toBeNull();
    });

    it('should be invalid when value has decimals', () => {
      const { formControl } = buildField('number', { step: 1 });
      formControl!.setValue(10.5);
      expect(formControl!.errors).toEqual({ step: true });
    });
  });

  describe('step validator (steps starting at min)', () => {
    it('should be valid when value is a whole number of steps above min', () => {
      const { formControl } = buildField('number', { min: 1, step: 2 });
      formControl!.setValue(5);
      expect(formControl!.errors).toBeNull();
    });

    it('should be invalid when value is a multiple of step but not from min', () => {
      const { formControl } = buildField('number', { min: 1, step: 2 });
      formControl!.setValue(4);
      expect(formControl!.errors).toEqual({ step: true });
    });

    it('should compare decimals exactly', () => {
      const { formControl } = buildField('number', { min: 0.1, step: 0.1 });
      formControl!.setValue(0.3);
      expect(formControl!.errors).toBeNull();
    });
  });

  describe('min validator', () => {
    it('should be valid when value equals min', () => {
      const { formControl } = buildField('number', { min: 1 });
      formControl!.setValue(1);
      expect(formControl!.errors).toBeNull();
    });

    it('should be invalid when value is below min', () => {
      const { formControl } = buildField('number', { min: 1 });
      formControl!.setValue(0);
      expect(formControl!.errors).toEqual({ min: true });
    });
  });

  describe('max validator', () => {
    it('should be valid when value equals max', () => {
      const { formControl } = buildField('number', { max: 10 });
      formControl!.setValue(10);
      expect(formControl!.errors).toBeNull();
    });

    it('should be invalid when value exceeds max', () => {
      const { formControl } = buildField('number', { max: 10 });
      formControl!.setValue(11);
      expect(formControl!.errors).toEqual({ max: true });
    });
  });

  it('should do nothing for non-number fields', () => {
    const field: FormlyFieldConfig = { type: 'string', props: { min: 1 } };
    addNumberValidators(field);
    expect(field.validators).toBeUndefined();
  });
});

describe('NgCoreFormlyExtension.prePopulate', () => {
  let extension: NgCoreFormlyExtension;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [{ provide: UniqueValueService, useValue: {} }],
    });
    extension = TestBed.runInInjectionContext(() => new NgCoreFormlyExtension());
  });

  it('should default step to 1 for integer fields when not configured', () => {
    const field: FormlyFieldConfig = { type: 'integer' };
    extension.prePopulate(field);
    expect(field.props?.step).toBe(1);
  });

  it('should not override an explicitly configured step for integer fields', () => {
    const field: FormlyFieldConfig = { type: 'integer', props: { step: 5 } };
    extension.prePopulate(field);
    expect(field.props?.step).toBe(5);
  });

  it('should not set a default step for non-integer fields', () => {
    const field: FormlyFieldConfig = { type: 'number' };
    extension.prePopulate(field);
    expect(field.props?.step).toBeUndefined();
  });
});

describe('NgCoreFormlyExtension default value expression', () => {
  // Empty fields are hidden only in long mode and in edition, i.e. when a pid is given.
  const buildForm = (pid: string | null) => {
    TestBed.configureTestingModule({
      providers: [provideTranslateService(), provideCore(), provideCoreFormly()],
    });
    const model: Record<string, unknown> = {};
    const field: FormlyFieldConfig = {
      key: 'date',
      props: {
        defaultValueExpression: "'2026-01-01'",
        editorConfig: { pid, longMode: true },
        getRoot: () => root,
      },
    };
    const root: FormlyFieldConfig = { form: new FormGroup({}), model, options: {}, fieldGroup: [field] };
    TestBed.inject(FormlyFormBuilder).build(root);
    return { field, model, root };
  };

  it('should set the default value in creation', () => {
    const { model } = buildForm(null);
    expect(model['date']).toBe('2026-01-01');
  });

  it('should set the default value only when the field is added in edition', () => {
    const { field, model, root } = buildForm('1');
    expect(model['date']).toBeUndefined();
    expect(field.hide).toBe(true);

    field.hide = false;
    root.options?.detectChanges?.(root);
    expect(model['date']).toBe('2026-01-01');
  });
});
