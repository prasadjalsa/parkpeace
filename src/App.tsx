import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import { AuthPage } from './pages/AuthPage'
import { ChatPage } from './pages/ChatPage'
import { DashboardPage } from './pages/DashboardPage'
import { ProfilePage } from './pages/ProfilePage'
import { ResetPasswordPage } from './pages/ResetPasswordPage'
import { ScanPage } from './pages/ScanPage'

const router = createBrowserRouter([
  { path: '/', element: <AuthPage /> },
  { path: '/dashboard', element: <DashboardPage /> },
  { path: '/profile', element: <ProfilePage /> },
  { path: '/reset-password', element: <ResetPasswordPage /> },
  { path: '/chat/:sessionId', element: <ChatPage /> },
  { path: '/scan/:qrId', element: <ScanPage /> },
  { path: '*', element: <Navigate to="/" replace /> },
])

export default function App() {
  return <RouterProvider router={router} />
}
