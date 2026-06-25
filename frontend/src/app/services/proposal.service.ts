import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import { Proposal } from '../models/proposal';

@Injectable({ providedIn: 'root' })
export class ProposalService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/proposals`;

  getProposals(): Observable<Proposal[]> {
    return this.http.get<Proposal[]>(this.url);
  }

  getProposal(id: number): Observable<Proposal> {
    return this.http.get<Proposal>(`${this.url}/${id}`);
  }

  // Rails expects params wrapped under a `proposal` key.
  createProposal(proposal: Proposal): Observable<Proposal> {
    return this.http.post<Proposal>(this.url, { proposal });
  }
}
