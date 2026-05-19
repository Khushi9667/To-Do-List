# To-Do List App

A modern, responsive, and interactive To-Do List application built with **React** and **Vite**. This project utilizes **Material UI (MUI)** for a clean and accessible user interface and leverages browser `localStorage` to ensure that your tasks persist across sessions.

## Features

- **Add Tasks**: Easily create new to-do items.
- **Toggle Status**: Mark tasks as completed or pending. Completed tasks are visually distinguished with a strikethrough.
- **Edit Tasks**: Update the text of existing tasks inline.
- **Delete Tasks**: Remove tasks you no longer need.
- **Data Persistence**: All tasks are automatically saved to your browser's `localStorage`, ensuring you never lose your list when you close or refresh the page.
- **Responsive Design**: Styled with Material UI for a sleek and modern look on any device.

## Technologies Used

- **React**: Frontend library for building user interfaces.
- **Vite**: Next-generation frontend tooling for fast development and building.
- **Material UI (MUI)**: A robust component library for React that implements Google's Material Design.
- **JavaScript (ES6+)**: Core programming language.

## Project Structure

The core application logic is located within the `src` directory:

- `App.jsx`: The root component that renders the main layout.
- `Navbar.jsx`: The top navigation bar component.
- `ToDoList.jsx`: The main container managing state (todos) and local storage integration. It renders the list and the input form.
- `ToDoForm.jsx`: The form component responsible for accepting user input to add new tasks.
- `ToDoItem.jsx`: The component representing an individual task, handling its specific interactions (edit, toggle, delete).
- `index.css` & `App.css`: Global and app-level styles.

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

You need to have **Node.js** and **npm** (Node Package Manager) installed on your machine.

### Installation

1. **Clone the repository** or download the project files.
   ```bash
   git clone <repository-url>
   ```
2. **Navigate to the project directory** in your terminal:
   ```bash
   cd "To-do List"
   ```

3. **Install the dependencies**:
   ```bash
   npm install
   ```

### Running the App

To start the development server, run:

```bash
npm run dev
```

The terminal will provide a local URL (typically `http://localhost:5173/`). Open this link in your browser to view and interact with the application.

## Building for Production

To build the app for production to the `dist` folder, run:

```bash
npm run build
```

You can then preview the production build using:

```bash
npm run preview
```
