# This file should ensure the existence of records required to run the application in every environment (production,
# development, test). The code here should be idempotent so that it can be executed at any point in every environment.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).
#
# Example:
#
#   ["Action", "Comedy", "Drama", "Horror"].each do |genre_name|
#     MovieGenre.find_or_create_by!(name: genre_name)
#   end

# Seed data for the freelance dashboard. Idempotent: clears and reloads sample rows.
Proposal.delete_all
FreelanceDocument.delete_all

8.times do |i|
  Proposal.create!(
    customer: "Customer #{i + 1}",
    portfolio_url: "https://andrewdc92.github.io/",
    tools: "Ruby on Rails, Angular, Postgres",
    estimated_hours: 80 + i,
    hourly_rate: 100,
    weeks_to_complete: 8,
    client_email: "andrew.cordivari@gmail.com"
  )
end

8.times do |i|
  FreelanceDocument.create!(
    title: "Document #{i + 1}",
    description: "Project notes and status update ##{i + 1}. " \
                 "Tons of work accomplished and the client pipeline keeps growing.",
    file_url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    image_url: "https://placehold.co/600x400?text=Document+#{i + 1}"
  )
end

puts "Seeded #{Proposal.count} proposals and #{FreelanceDocument.count} documents."
