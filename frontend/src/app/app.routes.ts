import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Documents } from './pages/documents/documents';
import { ProposalList } from './pages/proposals/proposal-list';
import { ProposalNew } from './pages/proposals/proposal-new';
import { ProposalShow } from './pages/proposals/proposal-show';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home, title: 'Home' },
  { path: 'documents', component: Documents, title: 'Documents' },
  { path: 'proposals', component: ProposalList, title: 'Proposals' },
  { path: 'proposals/new', component: ProposalNew, title: 'New proposal' },
  { path: 'proposals/:id', component: ProposalShow, title: 'Proposal' },
  { path: '**', redirectTo: 'home' },
];
