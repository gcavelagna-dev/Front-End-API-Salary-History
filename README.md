# Front-End-API-Salary-History

## Responsibilities

This project serves solely as the interface layer. It collects data from forms, calls the API, and displays the resulting responses or errors. Business logic, validation, data normalization, and persistence are handled by the backend.

Configure `VITE_API_BASE_URL` to point to the API. The default value is `http://localhost:8080/api`.

## Endpoints Used

- `GET /users` — listing, searching, and pagination
- `GET /users/grouped-by-role` — employees grouped by job role
- `POST /users` and `PUT /users/{id}` — creation and updates
- `DELETE /users/{id}` — deletion
- `PUT /users/{id}/wage-raise` — salary increase
- `PATCH /users/{id}/job-role` — job role change

The form submits job roles as enum values ​​accepted by the API; the backend validates these values. The interface does not perform calculations for salary increases or compensation metrics. A history of salary increases is not displayed, as the current API does not provide an endpoint to retrieve it.