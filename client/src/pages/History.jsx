import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getMyHistory, reset } from '../features/attendance/attendanceSlice';
import { CheckCircle, XCircle, Clock, AlertTriangle } from 'lucide-react';

const History = () => {
    const dispatch = useDispatch();
    const { history, isLoading, isError, message } = useSelector((state) => state.attendance);

    useEffect(() => {
        if (isError) {
            alert(message);
        }

        dispatch(getMyHistory());

        return () => {
            dispatch(reset());
        };
    }, [dispatch, isError, message]);

    if (isLoading) {
        return <div>Loading...</div>;
    }

    const getStatusIcon = (status) => {
        switch (status) {
            case 'present':
                return <CheckCircle className="text-green-500" size={20} />;
            case 'absent':
                return <XCircle className="text-red-500" size={20} />;
            case 'late':
                return <Clock className="text-yellow-500" size={20} />;
            case 'half-day':
                return <AlertTriangle className="text-orange-500" size={20} />;
            default:
                return <CheckCircle className="text-gray-500" size={20} />;
        }
    };

    const getStatusClass = (status) => {
        switch (status) {
            case 'present':
                return 'bg-green-100 text-green-800';
            case 'absent':
                return 'bg-red-100 text-red-800';
            case 'late':
                return 'bg-yellow-100 text-yellow-800';
            case 'half-day':
                return 'bg-orange-100 text-orange-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-800">Attendance History</h1>

            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Date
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
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Total Hours
                            </th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {history.map((record) => (
                            <tr key={record._id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                    {new Date(record.date).toLocaleDateString()}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full items-center space-x-1 ${getStatusClass(record.status)}`}>
                                        {getStatusIcon(record.status)}
                                        <span className="ml-1 capitalize">{record.status}</span>
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    {new Date(record.checkInTime).toLocaleTimeString()}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    {record.checkOutTime ? new Date(record.checkOutTime).toLocaleTimeString() : '-'}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    {record.totalHours || '-'}
                                </td>
                            </tr>
                        ))}
                        {history.length === 0 && (
                            <tr>
                                <td colSpan="5" className="px-6 py-4 text-center text-gray-500">
                                    No attendance records found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default History;
