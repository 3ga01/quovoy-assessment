# Backend API

This is the backend service for the Quovoy Lead Manager, built with Node.js, Express, and MongoDB.

##  Technologies
- **Express.js**: Web framework for Node.js.
- **Mongoose**: ODM for MongoDB.
- **Swagger UI**: API documentation.
- **Jest & Supertest**: Testing framework.

##  Structure
- `config/`: Database connection logic.
- `models/`: Mongoose schemas (e.g., Lead).
- `routes/`: API route definitions with Swagger JSDoc.
- `tests/`: Integration tests using an in-memory MongoDB server.
- `app.js`: Express application configuration (middleware, routes).
- `server.js`: Server entry point.

## 🚦 Getting Started

### Installation
```bash
npm install
```

### Environment Variables
Create a `.env` file:
```env
PORT=<port>
MONGODB_URI=mongodb://<username>:<password>@<host>:<port>/<database>?authSource=admin
```

### Running
```bash
# Development mode
npm run dev

# Production mode
npm start
```

##  Testing
We use Jest and `mongodb-memory-server` to run tests without affecting your local database.
```bash
npm test
```

## 📖 API Documentation
Swagger UI is available at `/api-docs` when the server is running.
Example: `<url>/api-docs`
