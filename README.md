# 🎓 University Academic Performance Dashboard

A modern full-stack web application developed to manage and monitor student academic performance for the Computer Science Department.

This project demonstrates full-stack development skills using React, Spring Boot, and PostgreSQL with complete CRUD operations and REST API integration.

---

##  Features

-  Add student records
-  Edit student details
-  Delete students
-  View all records
-  Search by name, subject, or status
-  Dashboard summary cards
-  Status badges (Completed / In Progress)
-  Automatic completed date tracking
-  Clean, modern UI

---

## 🖼️ Screenshots

### Dashboard View
![Dashboard](./screenshot.png)


## Database Preview

![Database](./database.png)
---

##  Tech Stack

### Frontend
- React (Vite)
- JavaScript
- CSS

### Backend
- Java
- Spring Boot
- REST API

### Database
- PostgreSQL

---

## 🔗 API Endpoints

| Method | Endpoint | Description |
|------|---------|------------|
| GET | `/students` | Get all students |
| POST | `/students` | Add student |
| PUT | `/students/{id}` | Update student |
| DELETE | `/students/{id}` | Delete student |

---

##  How to Run

### 1 Backend (Spring Boot)

Open the backend project in IntelliJ IDEA and run:

DemoApplication.java
Backend runs on: http://localhost:8081

### 2 Frontend (React+ Vite)
- cd fronted
- npm install
- npm run dev

Runs on:
http://localhost:5173

### 3 Database (PostgreSQL)
- Database name: studentdb
- Table: student

Database Features
- Student records storage
- Academic course tracking
- Status management
- Automatic completed date update



What I Learned
"Developed as a full-stack portfolio project"
- Full-stack development (React + Spring Boot)
- REST API integration
- PostgreSQL database handling
- UI/UX design 
- CRUD operations
-------------------------------------------------------