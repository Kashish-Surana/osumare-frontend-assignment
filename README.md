# Osumare – Full Stack Developer Intern Assignment

This repository contains my submission for the Full Stack Developer Intern assignment at Osumare Marketing Solutions Pvt. Ltd.

## Project Overview

The assignment consists of two parts:

1. **Frontend:** A responsive landing page recreated based on the provided Figma design.
2. **Backend:** A REST API for managing tasks using Node.js and Express.js.

## Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js
- JavaScript
- REST API

## Project Structure

```text
osumare-assignment/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── assets/
│
├── backend/
│   ├── server.js
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   ├── package.json
│   └── README.md
│
└── README.md
```

## Frontend Features

- Responsive landing page.
- Design recreated using the provided Figma reference.
- Custom images and assets.
- FAQ accordion interaction.
- Smooth scrolling to the contact section.
- Contact form with input validation.

## Backend Features

- Create a task.
- Retrieve all tasks.
- Retrieve a task by ID.
- Update a task.
- Delete a task.
- Input validation and error handling.
- Pagination support.

## How to Run

### Frontend

1. Open the `frontend` folder.
2. Open `index.html` in your browser.

### Backend

1. Open the `backend` folder in the terminal.
2. Install dependencies:

```bash
npm install
```

3. Start the server:

```bash
npm run dev
```

4. The API runs at:

```text
http://localhost:5050
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/tasks` | Get all tasks |
| GET | `/tasks/:id` | Get a task by ID |
| POST | `/tasks` | Create a task |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

Pagination example:

```text
GET /tasks?page=1&limit=2
```

## Author

**Kashish Surana**

Full Stack Developer Intern Assignment  
Osumare Marketing Solutions Pvt. Ltd.