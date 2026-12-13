import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import SiteSettings from './pages/SiteSettings';
import Muses from './pages/Muses';
import MuseDetail from './pages/MuseDetail';
import MuseForm from './pages/MuseForm';
import Disciplines from './pages/Disciplines';
import Fees from './pages/Fees';
import Manifesto from './pages/Manifesto';
import Contact from './pages/Contact';
import Subscribers from './pages/Subscribers';
import Messages from './pages/Messages';
import Bookings from './pages/Bookings';
import Users from './pages/Users';
import VisitStats from './pages/VisitStats';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="site" element={<SiteSettings />} />
        <Route path="muses" element={<Muses />} />
        <Route path="muses/new" element={<MuseForm />} />
        <Route path="muses/edit/:id" element={<MuseForm />} />
        <Route path="muses/view/:slug" element={<MuseDetail />} />
        <Route path="disciplines" element={<Disciplines />} />
        <Route path="fees" element={<Fees />} />
        <Route path="manifesto" element={<Manifesto />} />
        <Route path="contact" element={<Contact />} />
        <Route path="subscribers" element={<Subscribers />} />
        <Route path="messages" element={<Messages />} />
        <Route path="bookings" element={<Bookings />} />
        <Route path="users" element={<Users />} />
        <Route path="visits" element={<VisitStats />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
