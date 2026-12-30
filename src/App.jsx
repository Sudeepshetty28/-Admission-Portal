import { Navigate, Route, Routes, useParams } from 'react-router-dom'
import ProtectedLayout from './components/ProtectedLayout.jsx'
import Dashboard from './pages/Dashboard.jsx'
import StudentRegistration from './pages/StudentRegistration.jsx'
import ApplicationForm from './pages/ApplicationForm.jsx'
import ApplicationListing from './pages/ApplicationListing.jsx'
import ApplicationDetails from './pages/ApplicationDetails.jsx'
import DocumentUpload from './pages/DocumentUpload.jsx'
import ApplicationReview from './pages/ApplicationReview.jsx'
import MeritList from './pages/MeritList.jsx'
import AdmissionConfirmation from './pages/AdmissionConfirmation.jsx'
import Reports from './pages/Reports.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'

// Remount the form when switching between "new" and "edit" so state never leaks across.
function EditForm() {
  const { id } = useParams()
  return <ApplicationForm key={id} />
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route element={<ProtectedLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/students/register" element={<StudentRegistration />} />
        <Route path="/applications/new" element={<ApplicationForm key="new" />} />
        <Route path="/applications" element={<ApplicationListing />} />
        <Route path="/applications/:id" element={<ApplicationDetails />} />
        <Route path="/applications/:id/edit" element={<EditForm />} />
        <Route path="/documents" element={<DocumentUpload />} />
        <Route path="/review" element={<ApplicationReview />} />
        <Route path="/merit-list" element={<MeritList />} />
        <Route path="/confirmation" element={<AdmissionConfirmation />} />
        <Route path="/reports" element={<Reports />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
