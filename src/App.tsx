import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ProfilePhotoProvider } from './contexts/ProfilePhotoProvider'
import { AvailabilityPage } from './pages/AvailabilityPage'
import { BookingIntroPage } from './pages/BookingIntroPage'
import { CallExperiencePage } from './pages/CallExperiencePage'
import { CallManagementPage } from './pages/CallManagementPage'
import { BookingPreviewPage } from './pages/BookingPreviewPage'
import { CreateAccountPage } from './pages/CreateAccountPage'
import { ForgotPasswordPage } from './pages/ForgotPasswordPage'
import { LoginPage } from './pages/LoginPage'
import { OtpPage } from './pages/OtpPage'
import { PasswordPage } from './pages/PasswordPage'
import { ProfileCompletionPage } from './pages/ProfileCompletionPage'
import { WebsiteSetupPage } from './pages/WebsiteSetupPage'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <ProfilePhotoProvider>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/login/password" element={<PasswordPage />} />
          <Route path="/login/create-account" element={<CreateAccountPage />} />
          <Route path="/login/otp" element={<OtpPage />} />
          <Route path="/login/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/onboarding/profile" element={<ProfileCompletionPage />} />
          <Route path="/onboarding/website" element={<WebsiteSetupPage />} />
          <Route path="/booking" element={<BookingIntroPage />} />
          <Route path="/booking/availability" element={<AvailabilityPage />} />
          <Route path="/booking/calls" element={<CallManagementPage />} />
          <Route path="/booking/calls/lobby" element={<CallExperiencePage mode="lobby" />} />
          <Route path="/booking/calls/live" element={<CallExperiencePage mode="live" />} />
          <Route path="/book/aisha" element={<BookingPreviewPage />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </ProfilePhotoProvider>
    </BrowserRouter>
  )
}

export default App
