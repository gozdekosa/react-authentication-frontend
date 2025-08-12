import './App.css'
import { Route, Routes, useLocation } from 'react-router-dom'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Profile from './pages/Profile'
import { useEffect, useState } from 'react'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const auth = localStorage.getItem('isAuthenticated');
    setIsAuthenticated(auth === 'true');
  }, [location]);

  return (
    <>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        { isAuthenticated && 
        <>
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        </>
        }
      </Routes>
    </>
  )
}

export default App
