@"
# GraphQL Product Management App

A full-stack CRUD application built with **Node.js**, **Express**, and **GraphQL** on the backend, integrated with a **React** frontend using `graphql-request`.

## Features
- **Query (`products`):** Fetches and displays all products (`id`, `name`, `price`).
- **Mutation (`addProduct`):** Adds a new product to the catalog and updates the UI dynamically.
- **GraphiQL Playground:** Available at `http://localhost:5000/graphql`.

## How to Run Locally
1. **Backend:** `cd graphql-lab-backend && npm install && node index.js`
2. **Frontend:** `cd graphql-lab-frontend && npm install && npm start`
"@ | Set-Content -Path README.md
