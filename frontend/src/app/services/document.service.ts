import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import { FreelanceDocument } from '../models/freelance-document';

@Injectable({ providedIn: 'root' })
export class DocumentService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/freelance_documents`;

  getDocuments(): Observable<FreelanceDocument[]> {
    return this.http.get<FreelanceDocument[]>(this.url);
  }
}
