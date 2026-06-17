# Task Manager API

A simple Node.js REST API for managing tasks using Express and MongoDB.

## Features

- Create a new task
- Get all tasks
- Get a single task by ID
- Update a task
- Delete a task

## Prerequisites

- Node.js installed
- npm installed
- MongoDB instance available

## Setup

1. Clone or download the repository.
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the project root and add your MongoDB connection string:

```env
MONGO_URL=mongodb+srv://<username>:<password>@<cluster-url>/<dbname>?retryWrites=true&w=majority
```

4. Start the server:

```bash
node server.js
```

If you want automatic reload during development, run:

```bash
npx nodemon server.js
```

## Server

The server listens on port `3000` and exposes the following endpoints.

## API Endpoints

### Create a task

- Method: `POST`
- URL: `/tasks`
- Body:
  - `title` (string, required)

Example request body:

```json
{
  "title": "Buy groceries"
}
```

### Get all tasks

- Method: `GET`
- URL: `/tasks`

### Get task by ID

- Method: `GET`
- URL: `/tasks/:id`

### Update a task

- Method: `PATCH`
- URL: `/tasks/:id`
- Body: any fields to update, for example:

```json
{
  "title": "Buy groceries and cook dinner",
  "completed": true
}
```

### Delete a task

- Method: `DELETE`
- URL: `/tasks/:id`

## Data Model

The task document includes:

- `title`: string, required
- `completed`: boolean, defaults to `false`

## Notes

- The application uses `dotenv` to load environment variables from `.env`.
- The `Task` model is defined in `models/Task.js`.
- Route handlers are in `taskroutes/TaskRoutes.js`.

## Troubleshooting

- If the server cannot connect to MongoDB, verify `MONGO_URL` in your `.env` file.
- Make sure MongoDB is running and accessible from your network.
