"use client"
import { Routes, Route } from "react-router-dom"
import "./index.css"
import HomePage from "./pages/HomePage"
import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard/>}></Route>
    </Routes>
  )
}
