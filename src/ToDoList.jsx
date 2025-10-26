import TodoItem from "./TodoItem";
import TodoForm from "./TodoForm";
import { Typography, List, Paper, Container } from "@mui/material";
import { useState, useEffect } from "react";

const getInitialData = () => {
  const data = JSON.parse(localStorage.getItem("todos"));
  if (!data) 
    return [];
  return data;
};

export default function TodoList() {
  const [todos, setTodos] = useState(getInitialData);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const removeTodo = (id) => {
    setTodos((prevTodos) => {
      return prevTodos.filter((t) => t.id !== id);
    });
  };

  const toggleTodo = (id) => {
    setTodos((prevTodos) => {
      return prevTodos.map((todo) => {
        if (todo.id === id) {
          return { ...todo, completed: !todo.completed };
        } else {
          return todo;
        }
      });
    });
  };

  const addItem = (text) => {
    setTodos((prevTodos) => {
      return [
        ...prevTodos,
        { text: text, id: crypto.randomUUID(), completed: false },
      ];
    });
  };

  const updateTodo = (id, newText) => {
    setTodos((prevTodos) => {
      return prevTodos.map((todo) => {
        if (todo.id === id) {
          return { ...todo, text: newText };
        } else {
          return todo;
        }
      });
    });
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
        <Paper elevation={3} sx={{ p: 2 }}>
            <Typography variant="h2" component="h1" sx={{ flexGrow: 1 }}>
                To-Dos
            </Typography>
            <List sx={{ width: "100%", maxWidth: 360, bgcolor: "background.paper" }}>
                {todos.map((todo) => (
                <TodoItem
                    todo={todo}
                    key={todo.id}
                    remove={removeTodo}
                    toggle={() => toggleTodo(todo.id)}
                    update={updateTodo}
                />
                ))}
                <TodoForm addItem={addItem} />
            </List>
        </Paper>
    </Container>
  );
}