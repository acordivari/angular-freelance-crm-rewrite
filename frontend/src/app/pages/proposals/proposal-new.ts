import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { ProposalService } from '../../services/proposal.service';
import { Proposal, emptyProposal } from '../../models/proposal';

@Component({
  selector: 'app-proposal-new',
  imports: [FormsModule, RouterLink],
  templateUrl: './proposal-new.html',
})
export class ProposalNew {
  private readonly proposalService = inject(ProposalService);
  private readonly router = inject(Router);

  proposal: Proposal = emptyProposal();
  readonly submitting = signal(false);
  readonly errorMessage = signal('');

  createProposal(): void {
    this.submitting.set(true);
    this.errorMessage.set('');

    this.proposalService.createProposal(this.proposal).subscribe({
      next: () => this.router.navigate(['/proposals']),
      error: () => {
        this.errorMessage.set('There was an error saving the proposal. Please check the fields and try again.');
        this.submitting.set(false);
      },
    });
  }
}
