import { Outlet, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout, reset } from '../features/auth/authSlice';
import Sidebar from './Sidebar';

const Layout = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const onLogout = () => {
        dispatch(logout());
        dispatch(reset());
        navigate('/login');
    };

    return (
        <div className="flex bg-gray-100 min-h-screen">
            <Sidebar onLogout={onLogout} />
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Header could go here if needed, but Sidebar covers navigation */}
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default Layout;
