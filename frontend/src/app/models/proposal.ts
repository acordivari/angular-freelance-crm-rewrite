export interface Proposal {
  id?: number;
  customer: string;
  portfolio_url: string;
  tools?: string;
  estimated_hours?: number | string;
  hourly_rate?: number | string;
  weeks_to_complete?: number;
  client_email?: string;
  created_at?: string;
  updated_at?: string;
}

// A blank proposal used to initialise the "new proposal" form.
export function emptyProposal(): Proposal {
  return {
    customer: '',
    portfolio_url: 'https://',
    tools: '',
    client_email: '',
  };
}
