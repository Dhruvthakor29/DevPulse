import { Routes, Route } from 'react-router-dom'
import Login from './pages/Auth/Login'
import Register from './pages/Auth/Register'
import DashboardLayout from './Layout/DashboardLayout'
import Dashboard from './pages/Dashboard'
import Settings from './pages/Settings'
import Profile from './pages/Profile'
import AIassistant from './pages/AIassistant'
import Productivity from './pages/Productivity'
import ProtectedRoute from './components/ProtectedRoute'
import Analytics from './pages/Analytics'
import Projects from './pages/projects'
import Notifications from './pages/Notifications'
import Github from './pages/Github'
import { Toaster } from 'react-hot-toast';
import './App.css'
import Utilities from './pages/Utilities'
import Health from './pages/Health'

function App() {


  return (
    <>
      <Toaster />
      <Routes>
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />


        <Route path='/Dashboard' element={<ProtectedRoute>
          <DashboardLayout />
        </ProtectedRoute>}>
          <Route index element={<Dashboard />} />
          <Route path='profile' element={<Profile />} />
          <Route path='settings' element={<Settings />} />
          <Route path='ai-assistant' element={<AIassistant />} />
          <Route path='productivity' element={<Productivity />} />
          <Route path='utilities' element={<Utilities />} />
          <Route path='projects' element={<Projects />} />
          <Route path='analytics' element={<Analytics />} />
          <Route path='health' element={<Health />} />
          <Route path='notifications' element={<Notifications />} />
          <Route path='github' element={<Github />} />
          


        </Route>

        
      </Routes>
    </>
  )
}
export default App
