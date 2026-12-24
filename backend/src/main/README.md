# Student Management System

A full-stack Student Management System built using HTML, CSS, JavaScript, Java, Spring Boot, and MySQL.

## Features

- Register new students
- View all student records
- Search students by register number
- Edit student details
- Delete student records
- Calculate total marks and average
- Display student results and grades
- Store student data permanently in MySQL

## Technologies Used

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Java 21
- Spring Boot
- Spring Data JPA
- Maven

### Database
- MySQL

## How to Run

1. Create a MySQL database named `student_management`.
2. Configure the database connection in `application.properties`.
3. Set the `DB_PASSWORD` environment variable to your MySQL password.
4. Open the backend folder in the terminal.
5. Run:

   `.\mvnw.cmd spring-boot:run`

6. Open `frontend/index.html` in your browser.

## Project Structure

- frontend/ — HTML, CSS and JavaScript files
- backend/ — Spring Boot application and MySQL integration
-