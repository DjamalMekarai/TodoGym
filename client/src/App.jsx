import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CssBaseline } from "@mui/material";
import { ThemeProvider } from "./context/ThemeContext";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home/Home";
import Dashboard from "./pages/Dashboard/Dashboard";
import Login from "./pages/Login/Login";
import AITrainer from "./pages/AITrainer/AITrainer";
import Nutrition from "./pages/Nutrition/Nutrition";
import Progress from "./pages/Progress/Progress";
import { AuthProvider } from "./context/AuthContext";
import { ExerciseProvider } from "./context/ExerciseContext";
import { TodoProvider } from "./context/TodoContext";
import "./App.css";

function App() {
  return (
    <ThemeProvider>
      <CssBaseline />
      <div className="App">
        <AuthProvider>
          <ExerciseProvider>
            <TodoProvider>
              <BrowserRouter>
                <Layout>
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/ai-trainer" element={<AITrainer />} />
                    <Route path="/nutrition" element={<Nutrition />} />
                    <Route path="/progress" element={<Progress />} />
                  </Routes>
                </Layout>
              </BrowserRouter>
            </TodoProvider>
          </ExerciseProvider>
        </AuthProvider>
      </div>
    </ThemeProvider>
  );
}

export default App;
