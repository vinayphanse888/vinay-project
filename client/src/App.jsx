import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Upload from "./pages/Upload";
import "./App.css"; // plain CSS

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <Router>
      <Header />

      <div className="app-container">
        <Routes>
          <Route path="/" element={<Home />} />
          {isAuthenticated ? (
            <>
              <Route path="/upload" element={<Upload />} />
            </>
          ) : (
            <>
              <Route path="/login" element={<Login setAuth={setIsAuthenticated} />} />
              <Route path="/signup" element={<Signup />} />
            </>
          )}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
