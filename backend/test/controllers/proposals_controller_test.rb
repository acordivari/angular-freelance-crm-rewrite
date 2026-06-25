require "test_helper"

class ProposalsControllerTest < ActionDispatch::IntegrationTest
  test "index returns all proposals as JSON" do
    get proposals_url
    assert_response :success
    assert_equal Proposal.count, response.parsed_body.size
  end

  test "create persists a valid proposal and enqueues the mailer" do
    assert_difference("Proposal.count", 1) do
      assert_enqueued_emails 1 do
        post proposals_url, params: {
          proposal: { customer: "New Co", client_email: "client@example.com" }
        }
      end
    end
    assert_response :created
  end

  test "create does not enqueue a mailer without a client email" do
    assert_difference("Proposal.count", 1) do
      assert_no_enqueued_emails do
        post proposals_url, params: { proposal: { customer: "No Email Co" } }
      end
    end
    assert_response :created
  end

  test "create rejects an invalid proposal" do
    assert_no_difference("Proposal.count") do
      post proposals_url, params: { proposal: { customer: "" } }
    end
    assert_response :unprocessable_entity
    assert response.parsed_body["errors"].key?("customer")
  end
end
