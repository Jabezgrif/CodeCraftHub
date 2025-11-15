# User Management Service

This service manages user registration, authentication, and profile management for the learning platform.

## Installation
1. Clone the repository.
2. Run `npm install` to install dependencies.
3. Create a `.env` file based on the provided `.env` template.
4. Start the server with `npm start`.

## API Endpoints
- `POST /api/users/register`: Register a new user.
- `POST /api/users/login`: Log in an existing user.
- `GET /api/users/profile`: Get user profile (requires authentication).