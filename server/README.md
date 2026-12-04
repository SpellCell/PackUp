# PackUP - Backend

The PackUP backend powers the application's core functionality, including authentication, trip management, user collaboration, and real-time communication.

## Technology Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- Socket.IO
- JWT Authentication
- Cloudinary
- Nodemailer

## Project Structure

- `src/config` - Configuration files
- `src/controllers` - Request handling logic
- `src/middleware` - Authentication and other middleware
- `src/models` - Database models
- `src/routes` - API routes
- `src/services` - Business logic and services
- `src/socket` - Socket communication
- `src/utils` - Utility functions
- `src/validators` - Request validation

## Development Guidelines

- Follow the existing modular architecture.
- Maintain consistent API response structures.
- Keep authentication and authorization secure.
- Test API endpoints before committing changes.
- Maintain proper error handling.

## Running the Backend

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```
