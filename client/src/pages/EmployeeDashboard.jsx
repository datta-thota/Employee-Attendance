import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getEmployeeStats, checkIn, checkOut, reset } from '../features/attendance/attendanceSlice';
import { Clock, Calendar, AlertCircle, CheckCircle } from 'lucide-react';

const EmployeeDashboard = () => {
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);
    const { attendance, stats, isLoading, isError, message } = useSelector((state) => state.attendance);

    useEffect(() => {
        if (isError) {
            alert(message);
        }

        dispatch(getEmployeeStats());

        return () => {
            dispatch(reset());
        };
    }, [dispatch, isError, message]);

    const handleCheckIn = () => {
        dispatch(checkIn()).then(() => dispatch(getEmployeeStats()));
    };

    const handleCheckOut = () => {
        dispatch(checkOut()).then(() => dispatch(getEmployeeStats()));
    };

    if (isLoading && !stats) {
        return <div>Loading...</div>;
    }

    const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
                    <p className="text-gray-600">{today}</p>
                </div>
                <div className="flex space-x-4">
                    {!attendance ? (
                        <button
                            onClick={handleCheckIn}
                            className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition flex items-center space-x-2"
                        >
                            <CheckCircle size={20} />
                            <span>Check In</span>
                        </button>
                    ) : !attendance.checkOutTime ? (
                        <button
                            onClick={handleCheckOut}
                            className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition flex items-center space-x-2"
                        >
                            <Clock size={20} />
                            <span>Check Out</span>
                        </button>
                    ) : (
                        <div className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg flex items-center space-x-2">
                            <CheckCircle size={20} />
                            <span>Completed for Today</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">Present Days</p>
                            <p className="text-2xl font-bold text-gray-800">{stats?.present || 0}</p>
                        </div>
                        <div className="bg-green-100 p-3 rounded-full text-green-600">
                            <CheckCircle size={24} />
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">Absent Days</p>
                            <p className="text-2xl font-bold text-gray-800">{stats?.absent || 0}</p>
                        </div>
                        <div className="bg-red-100 p-3 rounded-full text-red-600">
                            <AlertCircle size={24} />
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">Late Days</p>
                            <p className="text-2xl font-bold text-gray-800">{stats?.late || 0}</p>
                        </div>
                        <div className="bg-yellow-100 p-3 rounded-full text-yellow-600">
                            <Clock size={24} />
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">Total Hours</p>
                            <p className="text-2xl font-bold text-gray-800">{stats?.totalHours || 0}</p>
                        </div>
                        <div className="bg-blue-100 p-3 rounded-full text-blue-600">
                            <Calendar size={24} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Today's Status */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                <h2 className="text-lg font-bold text-gray-800 mb-4">Today's Activity</h2>
                {attendance ? (
                    <div className="space-y-4">
                        <div className="flex items-center justify-between border-b pb-4">
                            <div className="flex items-center space-x-3">
                                <div className="bg-green-100 p-2 rounded-full text-green-600">
                                    <CheckCircle size={20} />
                                </div>
                                <div>
                                    <p className="font-medium text-gray-800">Check In</p>
                                    <p className="text-sm text-gray-500">{new Date(attendance.checkInTime).toLocaleTimeString()}</p>
                                </div>
                            </div>
                            <span className="text-green-600 font-medium">On Time</span>
                        </div>
                        {attendance.checkOutTime && (
                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                    <div className="bg-red-100 p-2 rounded-full text-red-600">
                                        <Clock size={20} />
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-800">Check Out</p>
                                        <p className="text-sm text-gray-500">{new Date(attendance.checkOutTime).toLocaleTimeString()}</p>
                                    </div>
                                </div>
                                <span className="text-gray-600 font-medium">{attendance.totalHours} Hrs</span>
                            </div>
                        )}
                    </div>
                ) : (
                    <p className="text-gray-500 text-center py-4">You haven't checked in yet today.</p>
                )}
            </div>
        </div>
    );
};

export default EmployeeDashboard;
