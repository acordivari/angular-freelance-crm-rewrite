class ProposalMailer < ApplicationMailer
  default from: ENV.fetch("MAILER_FROM", "proposals@freelance-dash.local")

  def email(proposal)
    @proposal = proposal
    mail(to: @proposal.client_email, subject: "You've received a new proposal")
  end
end
