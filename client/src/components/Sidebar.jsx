import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
    LayoutDashboard,
    Calendar,
    UserCheck,
    Users,
    FileText,
    LogOut
} from 'lucide-react';

const Sidebar = ({ onLogout }) => {
    const { user } = useSelector((state) => state.auth);
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    const employeeLinks = [
        { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { path: '/mark-attendance', label: 'Mark Attendance', icon: UserCheck },
        { path: '/history', label: 'My History', icon: Calendar },
    ];

    const managerLinks = [
        { path: '/manager-dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { path: '/all-employees', label: 'All Employees', icon: Users },
        { path: '/reports', label: 'Reports', icon: FileText },
    ];

    const links = user?.role === 'manager' ? managerLinks : employeeLinks;

    return (
        <div className="bg-gray-800 text-white w-64 min-h-screen flex flex-col">
            <div className="p-6">
                <h2 className="text-2xl font-bold">Attendance App</h2>
                <p className="text-gray-400 text-sm mt-1">Welcome, {user?.name}</p>
            </div>

            <nav className="flex-1 px-4 space-y-2">
                {links.map((link) => {
                    const Icon = link.icon;
                    return (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${isActive(link.path)
                                    ? 'bg-blue-600 text-white'
                                    : 'text-gray-300 hover:bg-gray-700'
                                }`}
                        >
                            <Icon size={20} />
                            <span>{link.label}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-gray-700">
                <button
                    onClick={onLogout}
                    className="flex items-center space-x-3 px-4 py-3 w-full text-left text-red-400 hover:bg-gray-700 rounded-lg transition-colors"
                >
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
