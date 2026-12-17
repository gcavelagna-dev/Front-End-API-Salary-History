# Front-End-API-Salary-History

## Responsibilities

This project serves solely as the interface layer. It collects data from forms, calls the API, and displays the resulting responses or errors. Business logic, validation, data normalization, and persistence are handled by the backend.

Configure `VITE_API_BASE_URL` to point to the API. The default value is `http://localhost:8080/api`.

## Endpoints consumed by this frontend

- `GET /users?page={page}&search={term}` — listing, searching, and pagination
- `GET /users/grouped-by-role` — employees grouped by job role
- `POST /users` and `PUT /users/{id}` — creation and updates
- `DELETE /users/{id}` — deletion
- `PUT /users/{id}/wage-raise` — salary increase
- `PATCH /users/{id}/job-role` — job role change

The backend also exposes `GET /users/{id}` and `GET /users/{id}/wage-history`; this frontend currently has no screens that consume those endpoints.

The forms submit the backend's field names and send job roles as enum values accepted by the API. The selectable role list mirrors the backend enum and should be kept in sync when that enum changes. Email and other domain validation, normalization, salary calculations, and persistence remain backend responsibilities; successful API responses without a body are accepted. Salary history is not currently displayed, although the API provides the endpoint above. Salary-raise notifications are handled by the backend; the frontend does not depend on Mailpit.
