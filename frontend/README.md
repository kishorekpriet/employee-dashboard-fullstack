# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration
# 🏢 Enterprise Employee Management Dashboard (Frontend)

A modern, fast, and responsive front-end application built to manage employee records. This UI connects to a Spring Boot Java REST API to perform full CRUD (Create, Read, Update, Delete) operations on a MySQL database.

## 🚀 Tech Stack
* **Framework:** React.js (Bootstrapped with Vite)
* **Styling:** Bootstrap 5
* **HTTP Client:** Axios
* **Language:** JavaScript

## ⚙️ Features
* View a beautifully styled table of all employees.
* Add new employees directly from the UI.
* Real-time synchronization with the backend database.
* Fully responsive design.

## 🛠️ How to Run Locally
1. Make sure you have Node.js installed.
2. Clone this repository to your local machine.
3. Open your terminal and navigate into the folder.
4. Run `npm install` to download all dependencies.
5. Run `npm run dev` to start the local server.
6. Open `http://localhost:5173` in your browser.

*(Note: This frontend requires the [Spring Boot Backend API](https://github.com/kishorekpriet/employee-dashboard-backend) to be running simultaneously on port 8081).*
If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
