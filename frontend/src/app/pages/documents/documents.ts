import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { switchMap, timer } from 'rxjs';

import { DocumentService } from '../../services/document.service';

@Component({
  selector: 'app-documents',
  imports: [DatePipe],
  templateUrl: './documents.html',
})
export class Documents {
  private readonly documentService = inject(DocumentService);
  readonly pageTitle = 'Document Dashboard';

  // Poll the API every 5s so the dashboard updates in near real time.
  readonly documents = toSignal(
    timer(0, 5000).pipe(switchMap(() => this.documentService.getDocuments())),
    { initialValue: [] },
  );
}
