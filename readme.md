Node.js Express Boilerplate
A production-ready Node.js, Express.js, and MongoDB boilerplate with authentication, authorization, error handling, input validation, Swagger documentation, and organized logging.
Features

JWT and Google OAuth authentication
Role-based authorization (user, admin)
Input validation with express-validator
Error handling with custom error class
File upload with multer (profile picture)
Logging with winston (stored in logs/ folder)
API documentation with Swagger
Modular structure for scalability

Prerequisites

Node.js
MongoDB
Google Cloud Console for OAuth credentials

Setup

Clone the repository:git clone <repository-url>
cd boilerplate

Install dependencies:npm install

Create a .env file:PORT=3000
MONGO_URI=mongodb://localhost:27017/boilerplate
JWT_SECRET=your_very_strong_secret_key_123
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

Start the server:npm start

API Endpoints

POST /auth/signup: Register a new user
POST /auth/login: Login a user
GET /auth/google: Google OAuth login
GET /auth/google/callback: Google OAuth callback
POST /posts: Create a post (admin only)
GET /posts/:id: Get a post
POST /users/profile-picture: Upload profile picture
PUT /users/profile: Update user profile

API Documentation

Access Swagger UI at http://localhost:3000/api-docs
Test endpoints directly from the Swagger interface
Use the "Authorize" button to input JWT tokens

Logging

Logs are stored in the logs/ folder:
error-YYYY-MM-DD.log: Error-level logs
combined-YYYY-MM-DD.log: All logs (info, error, etc.)

Logs rotate daily, with a maximum size of 20MB per file.
Old logs are compressed (.gz) and retained for 30 days.
Console output is colorized for development.

Folder Structure

config/: Database, logger, passport, and swagger configuration
middleware/: Authentication, authorization, and error handling
models/: Mongoose models
routes/: API routes with Swagger JSDoc
validations/: Input validation schemas
logs/: Log files
uploads/: Local file storage

Testing

Use Postman or Swagger UI to test API endpoints.
Check logs/error-YYYY-MM-DD.log and logs/combined-YYYY-MM-DD.log for error details.
Use MongoDB Compass to verify database data.
