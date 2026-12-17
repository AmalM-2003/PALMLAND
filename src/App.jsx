import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import HomePage from "./pages/HomePage";
import CategoryRoomsPage from "./pages/CategoryRoom";
import LoginPage from "./pages/LoginPage";
import AboutPage from "./pages/AboutPage";  

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route
        path="/private-rooms"
        element={<CategoryRoomsPage category="private-rooms" />}
      />
      <Route
        path="/house-rooms"
        element={<CategoryRoomsPage category="house-rooms" />}
      />
      <Route path="*" element={<Navigate to="/" replace />} />

      <Route path="/login" element={<LoginPage />} />
      <Route path="/about" element={<AboutPage />} />
    </Routes>
  );
};

export default App;