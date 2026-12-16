// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';
import { Button } from '@openng/optimus-ui/button';
import { InputGroup } from '@openng/optimus-ui/inputgroup';
import { InputGroupAddon } from '@openng/optimus-ui/inputgroupaddon';
import { InputText } from '@openng/optimus-ui/inputtext';
import { Panel } from '@openng/optimus-ui/panel';
import {
  CameraDetectionService,
  ErrorComponent,
  MarkdownPipe,
  Nl2brPipe,
  ReadMoreComponent,
  TranslateLanguagePipe,
} from '@rero/ng-core';
import { BarcodeScannerComponent } from '@rero/ng-core/barcode-scanner/component';
import { KatexDirective } from '@rero/ng-core/katex';
import { NgxSpinnerService } from 'ngx-spinner';

import { DocumentComponent } from '../record/document/document.component';
import { AppDialogComponent } from './dialog/app-dialog.component';
import { SelectDialogComponent } from './select-dialog/select-dialog.component';
import { ToastComponent } from './toast/toast.component';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  imports: [
    Panel,
    ToastComponent,
    AppDialogComponent,
    SelectDialogComponent,
    Button,
    FormsModule,
    InputText,
    Nl2brPipe,
    TranslateLanguagePipe,
    MarkdownPipe,
    ReadMoreComponent,
    ErrorComponent,
    TranslatePipe,
    KatexDirective,
    BarcodeScannerComponent,
    InputText,
    InputGroup,
    InputGroupAddon,
  ],
})
export class HomeComponent {
  private spinner: NgxSpinnerService = inject(NgxSpinnerService);
  private cameraDetectionService = inject(CameraDetectionService);

  readonly hasCamera = this.cameraDetectionService.hasCamera;

  // Configuration for resources.
  recordConfig: any[] = [
    {
      key: 'documents',
      label: 'Documents',
      component: DocumentComponent,
      exportFormats: [
        {
          label: 'JSON',
          format: 'json',
        },
      ],
    },
    {
      key: 'organisations',
      label: 'Organisations',
      exportFormats: [
        {
          label: 'JSON',
          format: 'json',
        },
        {
          label: 'CSV',
          format: 'csv',
        },
      ],
    },
  ];

  // Markdown text
  markdownText = '*Hello* **world**';

  // Barcode scanner
  readonly barcodeValue = signal('');

  // Katex
  katexTitle = 'Infinitesimal Hilbertianity of Locally $$\\mathrm{CAT}(\\kappa )$$-Spaces';

  katex =
    'We show that, given a metric space $$(\\mathrm{Y},\\textsf {d} )$$of curvature bounded from above in the sense of Alexandrov, and a positive Radon measure $$\\mu $$on $$\\mathrm{Y}$$giving finite mass to bounded sets, the resulting metric measure space $$(\\mathrm{Y},\\textsf {d} ,\\mu )$$is infinitesimally Hilbertian, i.e. the Sobolev space $$W^{1,2}(\\mathrm{Y},\\textsf {d} ,\\mu )$$is a Hilbert space. The result is obtained by constructing an isometric embedding of the ‘abstract and analytical’ space of derivations into the ‘concrete and geometrical’ bundle whose fibre at $$x\\in \\mathrm{Y}$$is the tangent cone at x of $$\\mathrm{Y}$$. The conclusion then follows from the fact that for every $$x\\in \\mathrm{Y}$$such a cone is a $$\\mathrm{CAT}(0)$$space and, as such, has a Hilbert-like structure.';

  /**
   * Show spinner for 5 seconds
   */
  showSpinner() {
    this.spinner.show();

    setTimeout(() => {
      this.spinner.hide();
    }, 3000);
  }
}
