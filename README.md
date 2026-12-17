# Salary History Dashboard

A React front-end for managing employees, job roles, and salary history.

This project is part of my software development studies and is the front-end for the [Salary History and Role Management API](https://github.com/gcavelagna-dev/Salary-History-and-Role-Management-API), a REST API I built to practice application communication, data persistence, and the business rules involved in employee salary and role management.

> **Study project:** this application is not deployed and does not have a public demo environment. To run it, you must start both the front-end and the back-end locally on your computer.

## Features

- Create, edit, and delete employees
- Search and paginate employee records
- View employees grouped by job role
- Update employee job roles
- Apply salary raises
- Administrative interface with forms, modals, tables, and notifications

## Solution Architecture

The front-end manages the interface, forms, and presentation of API responses. The back-end manages business rules, validation, calculations, persistence, and salary-related notifications.

```text
Browser
   |
   | HTTP/JSON
   v
React + Vite (localhost:5173)
   |
   | VITE_API_BASE_URL
   v
REST API (localhost:8080/api by default)
   |
   v
Database
```

The API repository, including its setup requirements and available resources, is available here:

**[Salary History and Role Management API](https://github.com/gcavelagna-dev/Salary-History-and-Role-Management-API)**

## Technologies

- React
- Vite
- JavaScript
- Fetch API
- CSS
- Lucide React

## Prerequisites

To run the project locally, install:

- Node.js
- npm
- Java and the database required by the API
- The API project from the repository linked above

## Running the Project Locally

### 1. Clone this repository

```bash
git clone https://github.com/gcavelagna-dev/Front-End-API-Salary-History.git
cd Front-End-API-Salary-History
```

### 2. Install dependencies

```bash
npm install
```

On Windows, if `npm` is not available as a terminal alias, use:

```powershell
npm.cmd install
```

### 3. Configure the API URL

Copy the example environment file:

```bash
cp .env.example .env
```

On Windows:

```powershell
Copy-Item .env.example .env
```

The default configuration connects the front-end to the local API on port `8080`:

```env
VITE_API_BASE_URL=http://localhost:8080/api
```

Change this value if the API is running on another host or port.

### 4. Start the API

Clone and start the API project locally using your IDE or terminal, and follow the setup instructions in its README:

**[Salary History and Role Management API](https://github.com/gcavelagna-dev/Salary-History-and-Role-Management-API)**

Before starting the front-end, make sure that:

- The API server is running
- The database is running and configured
- The API is accessible at `http://localhost:8080/api`

### 5. Start the front-end

```bash
npm run dev
```

On Windows, if `npm` is not available as a terminal alias, use:

```powershell
npm.cmd run dev
```

Vite will serve the application at `http://localhost:5173`.

> Keep both the API process and the front-end process running while using the application.

## Endpoints Consumed by the Front-End

- `GET /users?page={page}&search={term}` — list, search, and paginate employees
- `GET /users/grouped-by-role` — group employees by job role
- `POST /users` — create an employee
- `PUT /users/{id}` — update an employee
- `DELETE /users/{id}` — delete an employee
- `PUT /users/{id}/wage-raise` — apply a salary raise
- `PATCH /users/{id}/job-role` — change a job role

The API also exposes endpoints for retrieving an employee by ID and for wage history. These resources are not currently displayed by the front-end.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Creates a production build |
| `npm run preview` | Previews the production build locally |

## Project Notes

- This repository represents a personal work-in-progress study project.
- It is not currently deployed or configured for a public production environment.
- Salary-raise notifications are handled by the API.
- The selectable job roles in the front-end should remain aligned with the API enum values.
