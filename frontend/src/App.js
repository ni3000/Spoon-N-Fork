import React from "react";
import "./App.css"
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./screens/HomePage";
import SignUp from "./screens/SignUp";
import Login from "./screens/Login";
import { CartProvider } from "./components/ContextReducer";
import MyOrders from "./screens/MyOrders";
import Profile from "./screens/Profile";

const ProtectedRoute = ({ children }) =>
  localStorage.getItem("authToken") ? children : <Login />;

function App() {

  return (
    <CartProvider>
      <BrowserRouter>
        <div>
          <Routes>
            <Route exact path="/" element={<HomePage />} />
            <Route exact path="/myOrders" element={<ProtectedRoute><MyOrders /></ProtectedRoute>} />
            <Route exact path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            <Route exact path="/loginUser" element={<Login />} />
            <Route exact path="/createuser" element={<SignUp />} />
          </Routes>
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
