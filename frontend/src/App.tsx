
import './App.css'
import { Navigate, Route, Routes } from "react-router-dom"
import Login from './features/auth/login/login'
import Register from './features/auth/register/register'
import Homepage from './features/home/Homepage.tsx'
import LoginGuard from './shared/guards/login.guard.js'
import AuthGuard from './shared/guards/auth.guard.js'
import UserProfile from './features/userProfile/UserProfile.tsx'


function App() {

  return (
    <Routes>
      <Route path='/' element = {<Navigate to="/login" replace />} />

      <Route path='/login' element = {
        <LoginGuard>
          <Login />
        </LoginGuard>
      } />

      <Route path='/register' element = {
        <LoginGuard>
          <Register />
        </LoginGuard>
      } />

      <Route path='/home' element = {
        <AuthGuard>
          <Homepage />
        </AuthGuard>
      } />

      <Route path='/userProfile' element = {
        <AuthGuard>
          <UserProfile />
        </AuthGuard>
      } />


    </ Routes>

      
    
  )
}

export default App
