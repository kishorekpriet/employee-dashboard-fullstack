# ⚙️ Enterprise Employee Management API (Backend)

A robust and secure RESTful API built with Java and Spring Boot. This backend handles all business logic and connects securely to a MySQL relational database using Hibernate/JPA to manage employee records.

## 🚀 Tech Stack
* **Language:** Java
* **Framework:** Spring Boot
* **Database:** MySQL
* **ORM:** Spring Data JPA / Hibernate
* **Tools:** Maven, Postman (for testing)

## 📡 API Endpoints
The server runs on `http://localhost:8081` and exposes the following endpoints:
* `GET /api/v1/employees` - Retrieves all employees
* `POST /api/v1/employees` - Creates a new employee
* `PUT /api/v1/employees/{id}` - Updates an existing employee

## 🛠️ How to Run Locally
1. Ensure you have Java 17+ and MySQL Server installed.
2. Create a database in MySQL named `employee_db`.
3. Clone this repository and open it in Eclipse or VS Code.
4. Update the `application.properties` file with your MySQL username and password.
5. Run `EmployeeManagementApplication.java` as a Java Application.
6. The server will start on port 8081 and automatically generate the database tables!
