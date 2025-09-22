# todo-draggable

todo-draggable is a Kanban-style to-do application built with React and Vite. It allows users to create, organize, and manage tasks using draggable cards across customizable columns. The app supports priorities, task statistics, date utilities, and saves data locally for persistence. It features a modern UI using Tailwind CSS.

## Features

- Drag-and-drop todo cards across columns (Kanban board)
- Add, edit, and delete tasks with priority levels
- LocalStorage support for persistent data
- Date utilities: format time ago, due date, and statistics
- Responsive design with Tailwind CSS
- Quick start powered by Vite + React

## Getting Started

### Prerequisites

- Node.js (>= 14)
- npm or yarn

### Installation

Clone the repository:

```bash
git clone https://github.com/iamasit07/todo-draggable.git
cd todo-draggable
```

Install dependencies:

```bash
npm install
# or
yarn install
```

### Running the App

Start the development server:

```bash
npm run dev
# or
yarn dev
```
![Preview](./public/todo-draggable.png)

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Folder Structure

- `src/` - Application source code
  - `components/` - UI components
  - `utils/` - Utility functions (date, data, etc.)
  - `constants.js` - App-wide constants
  - `App.jsx` - Main app logic
- `public/` - Static assets
- `index.html` - Entry HTML file

## Technologies Used

- React
- Vite
- Tailwind CSS
- JavaScript (ES6+)

## License

This project is licensed under the MIT License.

---

Made by [@iamasit07](https://github.com/iamasit07)
