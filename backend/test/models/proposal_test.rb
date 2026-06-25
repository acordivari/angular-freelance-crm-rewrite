require "test_helper"

class ProposalTest < ActiveSupport::TestCase
  test "is valid with a customer" do
    assert Proposal.new(customer: "Acme").valid?
  end

  test "requires a customer" do
    proposal = Proposal.new(customer: "")
    assert_not proposal.valid?
    assert_includes proposal.errors[:customer], "can't be blank"
  end

  test "rejects a negative hourly rate" do
    assert_not Proposal.new(customer: "Acme", hourly_rate: -1).valid?
  end

  test "rejects a malformed client email" do
    assert_not Proposal.new(customer: "Acme", client_email: "not-an-email").valid?
  end

  test "allows a blank client email" do
    assert Proposal.new(customer: "Acme", client_email: "").valid?
  end
end
