
# 💜 Findora – Campus Lost & Found System

Findora is a full-stack web application designed to help university
students report, search for, and recover lost belongings through
a centralized, simple, and user-friendly platform.

The application connects students who have lost items with those
who have found them, while allowing administrators to manage
reported items and review ownership claims.

## ✨ Key Features

### 👩‍🎓 Student Features

- User Registration and Login
- Secure User Authentication
- Report Lost and Found Items
- Upload Photos of Reported Items
- Browse and Search Lost & Found Items
- Filter Items by Category, Type, and Color
- View Detailed Item Information
- Submit Ownership Claims for Found Items
- Edit and Delete Own Reports
- Update User Profile
- Change Account Password

### 🛡️ Admin Features

- Admin Dashboard with Statistics
- View and Manage Reported Items
- Search and Filter Items
- Review Pending Ownership Claims
- Approve or Reject Claims
- Delete Reported Items

## 🛠️ Technology Stack

| Layer | Technologies |
|-------|--------------|
| Frontend | React.js, Vite, JavaScript |
| UI Framework | Material UI (MUI) |
| Backend | Java, Spring Boot |
| Database | PostgreSQL |
| API Communication | Axios, REST APIs |
| Routing | React Router |
| Version Control | Git & GitHub |

## 🏗️ Project Architecture

The system follows a full-stack client-server architecture.

- **Frontend:** React.js provides the user interface.
- **Backend:** Spring Boot handles business logic and REST APIs.
- **Database:** PostgreSQL stores users, items, and claim information.
- **Image Storage:** Uploaded images are stored locally on
  the backend server, while image URLs are stored in the database.

### Application Flow

User
  |
  v
React Frontend
  |
  v
REST API (Axios)
  |
  v
Spring Boot Backend
  |
  +---- PostgreSQL Database
  |
  +---- Local Image Storage

## 📂 Project Structure

```text
university-lost-found-02/
|
|-- frontend/
|   |-- src/
|   |   |-- pages/
|   |   |-- api/
|   |   |-- App.jsx
|   |-- package.json
|
|-- backend/
|   |-- src/
|   |   |-- main/
|   |       |-- java/
|   |       |-- resources/
|   |-- uploads/
|       |-- items/
|
|-- README.md
```

## 📸 Application Screenshots

The application includes a clean, modern, lavender-themed
user interface.

### Landing Page

Findora's welcome page introduces the application.

### Student Dashboard

Provides access to item reporting, browsing, and personal
account features.

### Report Lost & Found

Allows students to submit item details and upload photos.

### Browse Items

Displays reported lost and found items with search
and filtering options.

### Item Details

Shows item information, photos, and ownership claim options.

### Admin Dashboard

Provides administrators with an overview of reported items
and pending claims.

> Screenshots can be added to this section.

## 🧪 Software Testing

The main functionalities of the application have been
tested manually.

### Functional Testing

- User Registration and Login
- Password Visibility Toggle
- Lost Item Reporting
- Found Item Reporting
- Image Upload and Display
- Item Search and Filtering
- Edit and Delete Item
- Ownership Claim Submission
- Admin Claim Approval and Rejection
- Profile Update and Password Change

### Future Testing Improvements

- Automated UI Testing using Playwright
- API Testing
- Regression Testing

## 🚀 Getting Started

### Prerequisites

Make sure the following tools are installed:

- Node.js and npm
- Java (compatible with the backend project)
- PostgreSQL
- Git
- An IDE such as VS Code or IntelliJ IDEA

### 1. Clone the Repository

```bash
git clone https://github.com/Lasni2002/university-lost-found-02.git
```

```bash
cd university-lost-found-02
```

### 2. Database Configuration

Create a PostgreSQL database and configure the
Spring Boot backend with your local database settings.

Keep database credentials and other secrets outside
the public source code.

### 3. Run the Backend

Open the `backend` folder in your Java IDE.

Configure the database connection and start the
Spring Boot application using the project's build setup.

### 4. Run the Frontend

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

### 5. Use the Application

- Register a student account.
- Log in to access the student dashboard.
- Report lost or found belongings.
- Browse reported items.
- Submit ownership claims for found items.
- Use an authorized admin account for administrative features.

## 🔐 Security & Data Handling

- User roles separate student and admin functionality.
- Account passwords are handled by the authentication backend.
- Database credentials and API secrets should not be
  committed to Git.
- User-uploaded images are stored locally and should
  be excluded from version control.

## 🎯 Project Objectives

- Simplify lost and found item reporting within a campus.
- Provide a centralized platform for item discovery.
- Make ownership claim management more organized.
- Improve the experience of students and administrators.
- Demonstrate full-stack web application development.

## 🔮 Future Enhancements

- Automated Testing with Playwright
- Cloud-Based Image Storage
- Email Notifications
- Advanced Search and Filtering
- Deployment to a Cloud Hosting Platform

## 📌 Project Status

**Core Development:** Completed

**Manual Testing:** Completed

**Automation Testing:** Planned

**Deployment:** Local Development

## 📚 Learning Outcomes

This project provided practical experience in:

- Full-Stack Web Development
- React Component Development
- REST API Integration
- Spring Boot Backend Development
- PostgreSQL Database Management
- UI/UX Design
- Manual Software Testing
- Debugging and Problem Solving
- Git and GitHub Version Control

---

**Findora – Helping lost things find their way home.** 💜
