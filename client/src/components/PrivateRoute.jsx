import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';

const PrivateRoute = ({ allowedRoles }) => {
    const { user } = useSelector((state) => state.auth);

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        // Redirect to appropriate dashboard if role not allowed
        return user.role === 'manager'
            ? <Navigate to="/manager-dashboard" replace />
            : <Navigate to="/dashboard" replace />;
    }

    return <Outlet />;
};

export default PrivateRoute;
