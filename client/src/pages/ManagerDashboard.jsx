import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getManagerStats, reset } from '../features/attendance/attendanceSlice';
import { Users, UserCheck, UserX, Clock } from 'lucide-react';

const ManagerDashboard = () => {
    const dispatch = useDispatch();
    const { managerStats, isLoading, isError, message } = useSelector((state) => state.attendance);

    useEffect(() => {
        if (isError) {
            alert(message);
        }

        dispatch(getManagerStats());

        return () => {
            dispatch(reset());
        };
    }, [dispatch, isError, message]);

    if (isLoading && !managerStats) {
        return <div>Loading...</div>;
    }

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-800">Manager Dashboard</h1>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">Total Employees</p>
                            <p className="text-2xl font-bold text-gray-800">{managerStats?.totalEmployees || 0}</p>
                        </div>
                        <div className="bg-blue-100 p-3 rounded-full text-blue-600">
                            <Users size={24} />
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">Present Today</p>
                            <p className="text-2xl font-bold text-gray-800">{managerStats?.today?.present || 0}</p>
                        </div>
                        <div className="bg-green-100 p-3 rounded-full text-green-600">
                            <UserCheck size={24} />
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">Absent Today</p>
                            <p className="text-2xl font-bold text-gray-800">{managerStats?.today?.absent || 0}</p>
                        </div>
                        <div className="bg-red-100 p-3 rounded-full text-red-600">
                            <UserX size={24} />
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">Late Today</p>
                            <p className="text-2xl font-bold text-gray-800">{managerStats?.today?.late || 0}</p>
                        </div>
                        <div className="bg-yellow-100 p-3 rounded-full text-yellow-600">
                            <Clock size={24} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Today's Attendance List */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h2 className="text-lg font-bold text-gray-800">Today's Attendance</h2>
                </div>
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Employee
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Status
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Check In
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Check Out
                            </th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {managerStats?.attendance?.map((record) => (
                            <tr key={record._id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                    {record.userId?.name}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${record.status === 'present' ? 'bg-green-100 text-green-800' :
                                            record.status === 'late' ? 'bg-yellow-100 text-yellow-800' :
                                                'bg-red-100 text-red-800'
                                        }`}>
                                        {record.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    {new Date(record.checkInTime).toLocaleTimeString()}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    {record.checkOutTime ? new Date(record.checkOutTime).toLocaleTimeString() : '-'}
                                </td>
                            </tr>
                        ))}
                        {managerStats?.attendance?.length === 0 && (
                            <tr>
                                <td colSpan="4" className="px-6 py-4 text-center text-gray-500">
                                    No attendance records for today yet.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ManagerDashboard;
