import { InputAdornment, TextField, ListItem,IconButton } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useState } from "react";

export default function ToDoForm({ addItem }) {
    const [text, setText] = useState("");

    const handleChange = (evt) => {
        setText(evt.target.value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        addItem(text);
        setText("");
    };

    return (
        <ListItem>
            <form onSubmit={handleSubmit}>
                <TextField 
                id="outlined-basic"
                label="Add Item to List"
                variant="outlined"
                onChange={handleChange}
                value={text}
                InputProps={{
                    endAdornment: (
                        <InputAdornment position="end">
                            <IconButton aria-label="create todo" edge="end" type="submit">
                                <AddIcon />
                            </IconButton>
                        </InputAdornment>
                    ),
                }}
                />
            </form>
        </ListItem>
    );
}