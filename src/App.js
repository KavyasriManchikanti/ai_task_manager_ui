import { BrowserRouter, Routes, Route } from "react-router-dom";
import logo from './logo.svg';
import './App.css';
import Home from './home';
import Register from './Register';
import Login from './Login';
import Dashboard from "./Dashboard";
import CreateTask from "./CreateTask";
import EditTask from "./EditTask";
import AiGenerateTask from "./AiGenerateTask";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/create-task" element={<CreateTask />} />

        <Route path="/edit-task/:id" element={<EditTask />}/>
        <Route path="/ai-generate" element={<AiGenerateTask />}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
