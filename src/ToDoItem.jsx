import { Checkbox, IconButton, ListItemText, ListItemIcon, ListItemButton, ListItem, TextField } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from '@mui/icons-material/Edit';
import { useState } from 'react';

export default function TodoItem({ todo, remove, toggle, update }) {
  const labelId = `checkbox-list-label-${todo.id}`;

  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(todo.text);

  const removeTodo = () => {
    remove(todo.id);
  };

  const toggleEdit = () => {
    setIsEditing(!isEditing);
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    update(todo.id, newText);
    setIsEditing(false);
  };

  return (
    <>
    {isEditing ? (
      <ListItem>
        <form onSubmit={handleUpdate} style={{ width: '100%' }}>
          <TextField
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            fullWidth
            autoFocus
            variant="standard"
          />
        </form>
      </ListItem>
    ) : (
      <ListItem
        secondaryAction={
          <>
            <IconButton edge="end" aria-label="edit" onClick={toggleEdit}>
              <EditIcon />
            </IconButton>
            <IconButton edge="end" aria-label="delete" onClick={removeTodo}>
              <DeleteIcon />
            </IconButton>
          </>
        }
        disablePadding
      >
        <ListItemButton role={undefined} dense>
          <ListItemIcon>
            <Checkbox
              edge="start"
              checked={todo.completed}
              tabIndex={-1}
              disableRipple
              inputProps={{ "aria-labelledby": labelId }}
              onChange={toggle}
            />
          </ListItemIcon>
          <ListItemText id={labelId} primary={todo.text} sx={{ textDecoration: todo.completed ? "line-through" : "none" }} />
        </ListItemButton>
      </ListItem>
      )}
    </>
  );
}
