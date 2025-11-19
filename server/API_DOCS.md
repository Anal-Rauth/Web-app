# API Documentation

Base URL: `/api`

## Auth

### POST /auth/signup
- Body: `{ "name": "string", "email": "string", "password": "string" }`
- Response: `{ token, user }`

### POST /auth/login
- Body: `{ "email": "string", "password": "string" }`
- Response: `{ token, user }`

## Profile (requires `Authorization: Bearer <token>`)

### GET /profile/me
- Response: user profile object

### PUT /profile/me
- Body: `{ "name": "string", "password": "string?" }`
- Response: updated profile

## Tasks (requires auth)

### GET /tasks
- Query params: `search`, `status`, `priority`
- Response: `Task[]`

### POST /tasks
- Body: `{ "title": "string", "description?": "string", "status?": "pending|in_progress|completed", "priority?": "low|medium|high", "dueDate?": "ISO date" }`
- Response: created task

### GET /tasks/:id
- Response: task owned by user

### PUT /tasks/:id
- Body: same fields as POST
- Response: updated task

### DELETE /tasks/:id
- Response: `{ message: 'Task deleted' }`
