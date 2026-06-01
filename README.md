# ✦ TaskFlow – To-Do List Web App

A dynamic, fully responsive **To-Do List** application built with **Vanilla JavaScript**, HTML5, and CSS3. Created as Task 2 for the ElevateLabs Web Development Internship.

## 🚀 Features

- ✅ Add new tasks (via button click or Enter key)
- ✅ Mark tasks as complete / incomplete (toggle)
- ✅ Delete individual tasks
- ✅ Filter tasks — All / Pending / Completed
- ✅ Clear all completed tasks at once
- ✅ Live stats counter (Total / Done / Pending)
- ✅ Persistent storage via `localStorage` (tasks survive page refresh)
- ✅ Input shake animation for empty submissions
- ✅ Fully responsive (mobile-friendly)
- ✅ Zero page reloads — all DOM manipulation with vanilla JS

## 🛠 Tech Stack

| Technology | Usage |
|------------|-------|
| HTML5      | Semantic structure |
| CSS3       | Styling, animations, responsive layout |
| JavaScript (ES6+) | DOM manipulation, event handling, localStorage |

## 📁 File Structure

```
todo-app/
├── index.html   # App structure
├── style.css    # Styles & animations
├── app.js       # All JavaScript logic
└── README.md    # This file
```

## ▶️ How to Run

1. Clone this repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/todo-app.git
   ```
2. Open `index.html` in your browser directly, **or** use Live Server in VS Code:
   - Install the **Live Server** extension
   - Right-click `index.html` → **Open with Live Server**

## 🧠 Key Concepts Demonstrated

- **DOM Selection** – `getElementById`, `querySelector`, `querySelectorAll`
- **Event Listeners** – `click`, `keydown`, `animationend`
- **Event Delegation** – filter button group handled efficiently
- **Dynamic UI** – tasks created and removed without page reload
- **ES6 Features** – `const`/`let`, arrow functions, template literals, `Array.find`, `Array.filter`
- **localStorage** – persistent state across sessions
- **Closures** – each task's event handlers close over its `id`

## 📸 Screenshot

> Add a screenshot of your running app here.

---

Made with 💛 for ElevateLabs Web Development Internship – Task 2
