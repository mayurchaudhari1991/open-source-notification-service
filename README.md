# Open Source Notification Service

This is a standalone, production-ready notification service extracted for learning purposes. It provides a robust architecture for handling email and push notifications using Node.js and Express.

## Project Overview
This module demonstrates how to structure a typical microservice for handling communications (emails, SMS, push notifications). It includes:
- Express server setup with security best practices
- Controller-Service architecture pattern
- Mocked implementations of external services (Email providers, Push notification services)
- Environment variable configuration

## Architecture
- **src/app.js**: Application entry point
- **src/controllers**: Route handlers defining the API endpoints
- **src/services**: Business logic and integration with (mocked) external services
- **src/routes**: API route definitions
- **src/utils**: Shared utility functions and helpers

## How to Run

1. Clone or download the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your environment variables:
   ```bash
   cp .env.example .env
   ```
4. Start the server:
   ```bash
   # Development mode (auto-reload)
   npm run dev
   
   # Production mode
   npm start
   ```

## API Endpoints

- `POST /api/notifications/email` - Send a mock email notification
- `POST /api/notifications/push` - Send a mock push notification

## Future Improvements
- Integrate real external services (e.g. AWS SES, SendGrid, Firebase).
- Implement a real queue system (e.g. Redis + Bull) for async jobs instead of mock.
- Add comprehensive unit tests.
- Integrate a real database for logging notifications.
