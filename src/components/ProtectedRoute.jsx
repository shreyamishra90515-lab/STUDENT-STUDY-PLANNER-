import { Navigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAppContext()
  return isAuthenticated ? children : <Navigate to="/auth" replace />
}

export default ProtectedRoute
