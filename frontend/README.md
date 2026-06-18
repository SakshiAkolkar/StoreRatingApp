# 📌 Store Rating App (Full Stack Project)

## 📖 Overview
The Store Rating App is a full-stack web application where users can register, login, view stores, and submit ratings (1–5). It includes role-based access control for Admin, Normal User, and Store Owner.

Built using React, Node.js, Express, and MySQL (Sequelize ORM).

---

## 🚀 Features

### 👤 Authentication
- User Registration & Login
- JWT Authentication
- Password Hashing (bcrypt)
- Change Password feature

---

### 🛠️ Admin Features
- Add Users (Admin / User / Store Owner)
- Add Stores
- View Dashboard:
  - Total Users
  - Total Stores
  - Total Ratings
- View Users & Stores
- Filters (Name, Email, Address, Role)
- Sorting (ASC / DESC)

---

### 👥 Normal User Features
- Register & Login
- View Stores
- Search Stores (Name, Address)
- Submit Rating (1–5)
- Update Rating
- View:
  - Overall Rating
  - My Rating
- Change Password

---

### 🏪 Store Owner Features
- Login
- Dashboard:
  - Average Rating
  - Users who rated store
- Change Password

---

## ⭐ Rating System
- Users can rate stores from 1 to 5
- Each user can update rating
- Average rating calculated automatically

---

## 🧑‍💻 Tech Stack

Frontend:
- React.js
- Bootstrap
- Axios

Backend:
- Node.js
- Express.js

Database:
- MySQL
- Sequelize ORM

Auth:
- JWT
- bcrypt

---

## 📁 Project Structure
store-rating-app/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── app.js
│
└── frontend/
    ├── src/
    │   ├── pages/
    │   ├── components/
    │   ├── services/
    │   └── App.js