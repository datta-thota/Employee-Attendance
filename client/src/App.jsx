import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Layout from './components/Layout';
import PrivateRoute from './components/PrivateRoute';
import EmployeeDashboard from './pages/EmployeeDashboard';
import History from './pages/History';
import ManagerDashboard from './pages/ManagerDashboard';
import AllEmployees from './pages/AllEmployees';
import Reports from './pages/Reports';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                <Route element={<PrivateRoute />}>
                    <Route element={<Layout />}>
                        <Route path="/dashboard" element={<EmployeeDashboard />} />
                        <Route path="/mark-attendance" element={<Navigate to="/dashboard" />} /> {/* Redirect for now or separate page */}
                        <Route path="/history" element={<History />} />

                        <Route path="/manager-dashboard" element={<ManagerDashboard />} />
                        <Route path="/all-employees" element={<AllEmployees />} />
                        <Route path="/reports" element={<Reports />} />
                    </Route>
                </Route>

                <Route path="/" element={<Navigate to="/login" />} />
            </Routes>
        </Router>
    );
}

export default App;
