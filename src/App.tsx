import Login from "./components/LoginPage.tsx"
import SignUp from "./components/SignUpPage.tsx"
import { Routes, Route } from "react-router-dom"
import ProtectedRoutes from "./components/ProtectedRoutes.tsx"
import Dashboard from "./components/Dashboard.tsx"
import Profile from "./components/Profile.tsx"
import Layout from "./components/Layout.tsx"
function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<SignUp />} />
        <Route path="/dashboard" element={<ProtectedRoutes><Layout><Dashboard /></Layout></ProtectedRoutes>}/>
        <Route path="/profile" element={<ProtectedRoutes><Layout><Profile /></Layout></ProtectedRoutes>}/>

      </Routes>
      
      
    </>
  )
}

export default App
