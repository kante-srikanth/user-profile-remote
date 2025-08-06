import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import UserProfile from "./app/pages/UserProfile";

const App = ({ sso }) => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/profile" />} />
        <Route path="/profile" element={<UserProfile sso={sso} />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
