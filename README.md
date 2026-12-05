# FocusFlow – Interactive To-Do List

A modern and responsive task management application built using HTML, CSS, and JavaScript. FocusFlow helps users organize their daily activities, track completed tasks, and stay productive.

## 🚀 Features

- Add new tasks
- Mark tasks as completed
- Undo completed tasks
- Delete individual tasks
- Filter tasks by All, Active, and Done
- Clear all completed tasks
- Display the remaining task count
- Automatically save tasks using LocalStorage
- Preserve tasks after browser refresh
- Responsive design for different screen sizes

## 🛠️ Technologies Used

- **HTML5** – Application structure
- **CSS3** – Styling, animations, and responsive layout
- **JavaScript** – DOM manipulation and event handling
- **LocalStorage** – Browser-based data persistence

## 📂 Project Structure

```text
focusflow-todo-app/
│
├── index.html
├── style.css
├── app.js
└── README.md
```

## 💻 How to Run

1. Clone this repository:

   ```bash
   git clone https://github.com/mitsuga/Focusflow-todo-app
   ```

2. Open the project folder in Visual Studio Code.

3. Install the Live Server extension if you haven't already.

4. Right-click `index.html`.

5. Select **Open with Live Server**.

## 💾 Data Persistence

FocusFlow uses browser LocalStorage to store task information.

- `JSON.stringify()` converts the tasks array into a string.
- `localStorage.setItem()` saves the data.
- `localStorage.getItem()` retrieves the saved data.
- `JSON.parse()` converts the stored string back into JavaScript data.

Tasks remain available even after refreshing the browser.

## 🎯 Project Objective

This project was developed as part of **InternCircle – Project 02: Full Stack Web Development** to practise DOM manipulation, JavaScript events, application state management, and browser LocalStorage.

## 👩‍💻 Author

**Kaviya P**

B.Tech Computer Science and Business Systems

## 📜 License

This project is available for educational and learning purposes.
