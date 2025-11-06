import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import TaskContainer from "./pages/TaskContainer";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Vérifie la présence du cookie JSESSIONID au chargement
  useEffect(() => {
    if (document.cookie.includes("JSESSIONID")) {
      setIsAuthenticated(true);
    }
  }, []);

  return (
    <Router>
      <Routes>
        <Route 
          path="/login" 
          element={isAuthenticated ? <Navigate to="/tasks" /> : <Login setIsAuthenticated={setIsAuthenticated} />} 
        />
        <Route 
          path="/register" 
          element={isAuthenticated ? <Navigate to="/tasks" /> : <Register setIsAuthenticated={setIsAuthenticated} />} 
        />
        <Route 
          path="/tasks" 
          element={isAuthenticated ? <TaskContainer /> : <Navigate to="/login" />} 
        />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
