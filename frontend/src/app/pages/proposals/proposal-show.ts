import { Component, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map, switchMap } from 'rxjs';

import { ProposalService } from '../../services/proposal.service';

@Component({
  selector: 'app-proposal-show',
  imports: [RouterLink, DecimalPipe],
  templateUrl: './proposal-show.html',
})
export class ProposalShow {
  private readonly route = inject(ActivatedRoute);
  private readonly proposalService = inject(ProposalService);

  readonly proposal = toSignal(
    this.route.paramMap.pipe(
      map((params) => Number(params.get('id'))),
      switchMap((id) => this.proposalService.getProposal(id)),
    ),
  );
}
