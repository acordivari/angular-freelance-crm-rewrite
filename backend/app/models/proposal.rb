class Proposal < ApplicationRecord
  validates :customer, presence: true
  validates :estimated_hours, :hourly_rate, :weeks_to_complete,
            numericality: { greater_than_or_equal_to: 0 }, allow_nil: true
  validates :client_email,
            format: { with: URI::MailTo::EMAIL_REGEXP }, allow_blank: true
end
