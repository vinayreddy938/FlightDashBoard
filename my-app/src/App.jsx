import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from "react-router-dom";

// Components
import NavBar from "./Components/NavBar/NavBar.jsx";
import SignupForm from "./Components/SignupForm/SignupForm.jsx";
import LoginForm from "./Components/LoginForm/LoginForm.jsx";
import Tripdetails from "./Components/Tripdetails/Tripdetails.jsx";

// Wrapper moved above App
function SignupWrapper() {
  const navigate = useNavigate();
  return <SignupForm onSignupSuccess={() => navigate("/login")} />;
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Router>
      <NavBar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />

      <Routes>
        <Route path="/" element={<Navigate to="/signup" />} />
        <Route path="/signup" element={<SignupWrapper />} />
        <Route path="/login" element={<LoginForm setIsLoggedIn={setIsLoggedIn} />} />
        <Route
          path="/tripdetails"
          element={isLoggedIn ? <Tripdetails /> : <Navigate to="/login" />}
        />
      </Routes>
    </Router>
  );
}
