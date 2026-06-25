# Be sure to restart your server when you modify this file.
#
# Allow the Angular dev server (and a configurable list of origins) to call this API.
# Set FRONTEND_ORIGINS to a comma-separated list in production.
#
# Read more: https://github.com/cyu/rack-cors
Rails.application.config.middleware.insert_before 0, Rack::Cors do
  allow do
    origins(ENV.fetch("FRONTEND_ORIGINS", "http://localhost:4200").split(","))

    resource "*",
      headers: :any,
      methods: %i[get post put patch delete options head]
  end
end
