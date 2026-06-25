# Freelance Dashboard

Draft, organize, and email client proposals for freelance web design projects,
and keep your project documents in one live-updating dashboard.

Originally built in 2017 on Angular 2 with two Ruby on Rails microservices, the
app has been reworked onto a modern stack. The original project lives at
[andrewdc92/ang2_microservice_freelance_dash](https://github.com/andrewdc92/ang2_microservice_freelance_dash);
this repository is the modernized rewrite.

| Layer    | Then (2017)                                  | Now                                        |
| -------- | -------------------------------------------- | ------------------------------------------ |
| Frontend | Angular 2.1 + SystemJS + lite-server         | **Angular 20** (standalone, signals, CLI)  |
| Backend  | Two Rails 5 API apps (ports 3001 & 3002)     | **One Rails 8 API** (Ruby 3.3, port 3000)  |
| Styling  | Bootstrap 4-alpha via (now dead) CDN         | **Bootstrap 5** via npm                    |

## Architecture

```
backend/    Rails 8 API-only app — Postgres, proposals + freelance_documents   (http://localhost:3000)
frontend/   Angular 20 app — standalone components, signals, typed HttpClient   (http://localhost:4200)
```

The frontend talks to the backend over JSON. The proposal-create flow sends an
email through `ProposalMailer`; in development this opens in your browser via
[letter_opener](https://github.com/ryanb/letter_opener) instead of needing a
real SMTP server.

## Prerequisites

- Ruby 3.3.x (a `.ruby-version` is pinned in `backend/`)
- Node 20.19+ (or 22.12+) and npm
- PostgreSQL running locally

## Running it

### 1. Backend (Rails API)

```bash
cd backend
bundle install
bin/rails db:setup        # create, migrate, and seed
bin/rails server -p 3000
```

The API is then available at `http://localhost:3000`:

- `GET/POST    /proposals`, `GET/PATCH/DELETE /proposals/:id`
- `GET/POST    /freelance_documents`, `GET/PATCH/DELETE /freelance_documents/:id`
- `GET         /up` — health check

### 2. Frontend (Angular)

In a second terminal:

```bash
cd frontend
npm install
npm start                 # ng serve on http://localhost:4200
```

Open `http://localhost:4200` and build out your client pipeline.

## Configuration

- **Frontend → API URL:** `frontend/src/environments/environment*.ts` (`apiUrl`).
- **Allowed CORS origins:** set `FRONTEND_ORIGINS` (comma-separated) for the
  backend; defaults to `http://localhost:4200`.
- **Mailer:** development uses `letter_opener`; configure real SMTP in
  `config/environments/production.rb` for deploys.
