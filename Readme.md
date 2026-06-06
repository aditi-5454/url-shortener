# URL Shortener with Analytics

A REST API built with Node.js and PostgreSQL that shortens long URLs and tracks click analytics.

## Features
- User signup and login with JWT authentication
- Shorten long URLs with optional custom alias and expiry date
- Redirect to original URL via short code
- Track clicks with device type and IP address
- Analytics endpoint showing total, mobile, and desktop clicks

## Tech Stack
- Node.js, Express.js
- PostgreSQL
- JWT, Bcrypt
- Nanoid, Dotenv

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/signup` | No | Register new user |
| POST | `/api/auth/login` | No | Login user |
| POST | `/api/urls/shorten` | Yes | Shorten a URL |
| GET | `/api/urls/my-urls` | Yes | Get all my URLs |
| GET | `/api/urls/:code/analytics` | Yes | Get click analytics |
| GET | `/:shortCode` | No | Redirect to original URL |

## Setup

1. Clone the repo
2. Run `npm install`
3. Create `.env` file
4. Run `npm run dev`