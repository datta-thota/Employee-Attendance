import axios from 'axios';

const API_URL = 'http://localhost:5000/api/attendance/';
const DASHBOARD_URL = 'http://localhost:5000/api/dashboard/';

// Get user token
const getToken = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    return user?.token;
};

const config = () => ({
    headers: {
        Authorization: `Bearer ${getToken()}`,
    },
});

// Check in
const checkIn = async () => {
    const response = await axios.post(API_URL + 'checkin', {}, config());
    return response.data;
};

// Check out
const checkOut = async () => {
    const response = await axios.post(API_URL + 'checkout', {}, config());
    return response.data;
};

// Get today's status
const getTodayStatus = async () => {
    const response = await axios.get(API_URL + 'today', config());
    return response.data;
};

// Get employee dashboard stats
const getEmployeeStats = async () => {
    const response = await axios.get(DASHBOARD_URL + 'employee', config());
    return response.data;
};

// Get my history
const getMyHistory = async () => {
    const response = await axios.get(API_URL + 'my-history', config());
    return response.data;
};

// Manager: Get all employees
const getAllEmployees = async () => {
    const response = await axios.get(API_URL + 'all', config());
    return response.data;
};

// Manager: Get dashboard stats
const getManagerStats = async () => {
    const response = await axios.get(DASHBOARD_URL + 'manager', config());
    return response.data;
};

const attendanceService = {
    checkIn,
    checkOut,
    getTodayStatus,
    getEmployeeStats,
    getMyHistory,
    getAllEmployees,
    getManagerStats,
};

export default attendanceService;
