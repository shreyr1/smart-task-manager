# Student Task Manager

A full-stack web application designed for students to manage their daily academic tasks efficiently. Built using Java Spring Boot, MySQL, and Vanilla Frontend.

## 🚀 Features
- **User Authentication:** Secure Signup and Login with JWT (JSON Web Tokens).
- **Task Management:** Create, Read, Update, and Delete (CRUD) academic tasks.
- **Priority Levels:** Organize tasks by High, Medium, or Low priority.
- **Dashboard Summary:** Real-time stats on total, completed, and pending tasks.
- **Search & Filtering:** Quickly find tasks by title or filter by priority.
- **Responsive UI:** Clean, modern design accessible on both desktop and mobile.

## 🛠 Tech Stack
- **Backend:** Java Spring Boot, Spring Security, Spring Data JPA
- **Frontend:** HTML5, CSS3 (Vanilla), JavaScript (ES6+)
- **Database:** MySQL
- **Build Tool:** Maven
- **Security:** JWT Authentication, BCrypt Password Hashing

## 📋 Prerequisites
- Java 17 or higher
- Maven 3.6+
- MySQL Server 8.0+

## ⚙️ Setup Instructions

### 1. Database Setup
1. Open your MySQL terminal or workbench.
2. Run the script provided in `sql/schema.sql`.
   ```sql
   SOURCE sql/schema.sql;
   ```
3. Update `src/main/resources/application.properties` with your MySQL username and password.

### 2. Backend Setup
1. Navigate to the project root directory.
2. Build the project using Maven:
   ```bash
   mvn clean install
   ```
3. Run the Spring Boot application:
   ```bash
   mvn spring-boot:run
   ```

### 3. Frontend Setup
- The frontend is served directly by Spring Boot. 
- Once the backend is running, open your browser and go to: `http://localhost:8080`

## 📡 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/signin` - Login and receive JWT token

### Tasks
- `GET /api/tasks` - Get all tasks for the logged-in user
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/{id}` - Update an existing task
- `DELETE /api/tasks/{id}` - Delete a task
- `GET /api/tasks/summary` - Get task count statistics

## 📁 Project Structure
```text
student-task-manager/
├── src/
│   ├── main/
│   │   ├── java/com/student/taskmanager/
│   │   │   ├── config/      # Security & Web configurations
│   │   │   ├── controller/  # REST API Controllers
│   │   │   ├── dto/         # Request & Response objects
│   │   │   ├── exception/   # Global Error Handling
│   │   │   ├── model/       # JPA Entities
│   │   │   ├── repository/  # Database access layer
│   │   │   ├── security/    # JWT & UserDetails logic
│   │   │   └── service/     # Business logic layer
│   │   └── resources/
│   │       ├── static/      # Frontend files (HTML, CSS, JS)
│   │       └── application.properties
├── sql/
│   └── schema.sql           # Database schema
└── pom.xml                  # Maven dependencies
```