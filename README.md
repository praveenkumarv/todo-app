# 📝 Full Stack Todo App (React + PHP + MySQL)

A simple yet production-style **full-stack Todo application** built with:

* ⚛️ React (TypeScript + Vite)
* 🎨 Tailwind CSS (UI)
* 🐘 PHP (REST API)
* 🗄️ MySQL (Database)

---

## 🚀 Features

* ✅ Add new todos
* 📋 View all todos
* ✏️ Toggle complete/incomplete
* ❌ Delete todos
* 💾 Persistent storage (MySQL)
* ⚡ Fast UI with React + Vite
* 🎨 Clean UI with Tailwind CSS
* 🔄 Real-time updates via API

---

## 🧱 Tech Stack

### Frontend

* React (TypeScript)
* Vite
* Tailwind CSS

### Backend

* PHP (Vanilla, REST API)
* PDO (Secure DB access)

### Database

* MySQL

---

## 📁 Project Structure

```
project-root/
│
├── frontend/              # React App
│   ├── src/
│   │   ├── components/
│   │   │   ├── TodoInput.tsx
│   │   │   ├── TodoList.tsx
│   │   │   └── TodoItem.tsx
│   │   └── App.tsx
│
├── api-todo/              # PHP API
│   ├── config/
│   │   └── db.php
│   ├── controllers/
│   │   └── TodoController.php
│   └── index.php
│
└── README.md
```

---

## ⚙️ Setup Instructions

### 🔹 1. Clone the Repository

```bash
git clone https://github.com/your-username/todo-app.git
cd todo-app
```

---

### 🔹 2. Backend Setup (PHP + MySQL)

1. Move `api-todo/` to your XAMPP `htdocs/`

2. Start **Apache** and **MySQL**

3. Create database:

```sql
CREATE DATABASE todo;
```

4. Create table:

```sql
CREATE TABLE todos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  text VARCHAR(255) NOT NULL,
  completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

5. Update DB config if needed:

```php
// config/db.php
host = 127.0.0.1
port = 3306
username = root
password = ""
```

---

### 🔹 3. Frontend Setup (React)

```bash
cd frontend
npm install
npm run dev
```

App runs at:

```
http://localhost:5173
```

---

## 🔗 API Endpoints

| Method | Endpoint    | Description     |
| ------ | ----------- | --------------- |
| GET    | /todos      | Fetch all todos |
| POST   | /todos      | Create todo     |
| PUT    | /todos/{id} | Toggle todo     |
| DELETE | /todos/{id} | Delete todo     |

Example:

```
http://localhost/api-todo/index.php/todos
```

---

## 📸 Screenshots

> Add screenshots here (UI, features, etc.)

---

## 💡 Future Improvements

* ✏️ Edit todo text
* 🔐 Authentication (login/signup)
* 🌐 Deploy backend & frontend
* 📱 Mobile responsiveness improvements
* 🧪 Unit & integration tests

---

## 🧠 Learnings

* Built a full-stack app from scratch
* Integrated React with PHP API
* Used REST principles for CRUD operations
* Managed async state & UX improvements
* Applied component-based architecture

---

## 📌 Author

**Praveen Kumar**

* 💼 Backend / Full Stack Developer
* 🌐 Open to opportunities

---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub!

---
