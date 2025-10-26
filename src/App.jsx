import CssBaseline from '@mui/material/CssBaseline';
import './App.css';
import ToDoList from './ToDoList';
import Navbar from './Navbar';

function App() {
  return (
    <>
      <CssBaseline />
      <Navbar />
      <ToDoList />
    </>
  )
}

export default App;
