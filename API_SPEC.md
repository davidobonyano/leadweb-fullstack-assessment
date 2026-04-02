# API Reference Guide

The LeadTasks API is a RESTful service that facilitates user management and task orchestration. All responses are returned in JSON format.

Base URL: http://localhost:5000/api

---

## Auth Endpoints

### User Registration
- POST /auth/register
- Body: { "name", "email", "password" }
- Creates a new user account and returns an initial session token.

### User Login
- POST /auth/login
- Body: { "email", "password" }
- Validates credentials and returns a JWT for subsequent protected requests.

### Logout
- GET /auth/logout
- Invalidation is primarily handled client-side by clearing the token; this endpoint confirms clean exits.

---

## Task Endpoints
*Include Authorization: Bearer <TOKEN> in your headers for all task requests.*

### Get Task List
- GET /tasks
- Retrieves all tasks for the logged-in user.
- Filters: Supports status and priority as query params.
  - Example: /tasks?status=todo&priority=high

### Create Task
- POST /tasks
- Body: { "title", "description", "dueDate", "priority", "status" }
- Priority values: low, medium, high.
- Status values: todo, in-progress, done.

### Update Task
- PUT /tasks/:id
- Full or partial updates (PATCH style). Use this to toggle status or change deadlines.

### Delete Task
- DELETE /tasks/:id
- Permanently removes a task from the system.

---

## Notes on Implementation
- Status Codes: 201 for successes that create data, 200 for standard successes, 400 for bad input, 401 for auth failures, and 500 for server hiccups.
- Token Expiry: Set to 30 days by default (defined in env).
