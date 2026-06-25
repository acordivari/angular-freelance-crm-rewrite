class ProposalsController < ApplicationController
  before_action :set_proposal, only: %i[show update destroy]

  # GET /proposals
  def index
    render json: Proposal.order(created_at: :desc)
  end

  # GET /proposals/1
  def show
    render json: @proposal
  end

  # POST /proposals
  def create
    @proposal = Proposal.new(proposal_params)

    if @proposal.save
      ProposalMailer.email(@proposal).deliver_later if @proposal.client_email.present?
      render json: @proposal, status: :created
    else
      render json: { errors: @proposal.errors }, status: :unprocessable_entity
    end
  end

  # PATCH/PUT /proposals/1
  def update
    if @proposal.update(proposal_params)
      render json: @proposal
    else
      render json: { errors: @proposal.errors }, status: :unprocessable_entity
    end
  end

  # DELETE /proposals/1
  def destroy
    @proposal.destroy
    head :no_content
  end

  private

  def set_proposal
    @proposal = Proposal.find(params[:id])
  end

  def proposal_params
    params.require(:proposal).permit(
      :customer, :portfolio_url, :tools, :estimated_hours,
      :hourly_rate, :weeks_to_complete, :client_email
    )
  end
end
