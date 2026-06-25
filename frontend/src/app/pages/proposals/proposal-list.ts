import { Component, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { switchMap, timer } from 'rxjs';

import { ProposalService } from '../../services/proposal.service';

@Component({
  selector: 'app-proposal-list',
  imports: [RouterLink, DecimalPipe],
  templateUrl: './proposal-list.html',
})
export class ProposalList {
  private readonly proposalService = inject(ProposalService);

  // Poll the API every 5s so new proposals appear without a manual refresh.
  readonly proposals = toSignal(
    timer(0, 5000).pipe(switchMap(() => this.proposalService.getProposals())),
    { initialValue: [] },
  );
}
