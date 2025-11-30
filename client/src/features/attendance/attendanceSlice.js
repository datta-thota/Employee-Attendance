import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import attendanceService from './attendanceService';

const initialState = {
    attendance: null,
    history: [],
    stats: null,
    allEmployees: [],
    managerStats: null,
    isError: false,
    isSuccess: false,
    isLoading: false,
    message: '',
};

// Check In
export const checkIn = createAsyncThunk('attendance/checkIn', async (_, thunkAPI) => {
    try {
        return await attendanceService.checkIn();
    } catch (error) {
        const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
        return thunkAPI.rejectWithValue(message);
    }
});

// Check Out
export const checkOut = createAsyncThunk('attendance/checkOut', async (_, thunkAPI) => {
    try {
        return await attendanceService.checkOut();
    } catch (error) {
        const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
        return thunkAPI.rejectWithValue(message);
    }
});

// Get Employee Stats
export const getEmployeeStats = createAsyncThunk('attendance/getEmployeeStats', async (_, thunkAPI) => {
    try {
        return await attendanceService.getEmployeeStats();
    } catch (error) {
        const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
        return thunkAPI.rejectWithValue(message);
    }
});

// Get My History
export const getMyHistory = createAsyncThunk('attendance/getMyHistory', async (_, thunkAPI) => {
    try {
        return await attendanceService.getMyHistory();
    } catch (error) {
        const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
        return thunkAPI.rejectWithValue(message);
    }
});

// Get All Employees (Manager)
export const getAllEmployees = createAsyncThunk('attendance/getAllEmployees', async (_, thunkAPI) => {
    try {
        return await attendanceService.getAllEmployees();
    } catch (error) {
        const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
        return thunkAPI.rejectWithValue(message);
    }
});

// Get Manager Stats
export const getManagerStats = createAsyncThunk('attendance/getManagerStats', async (_, thunkAPI) => {
    try {
        return await attendanceService.getManagerStats();
    } catch (error) {
        const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
        return thunkAPI.rejectWithValue(message);
    }
});

export const attendanceSlice = createSlice({
    name: 'attendance',
    initialState,
    reducers: {
        reset: (state) => {
            state.isLoading = false;
            state.isSuccess = false;
            state.isError = false;
            state.message = '';
        },
    },
    extraReducers: (builder) => {
        builder
            // Check In
            .addCase(checkIn.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(checkIn.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.attendance = action.payload;
                // Optimistically update stats if needed, or re-fetch
            })
            .addCase(checkIn.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            // Check Out
            .addCase(checkOut.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(checkOut.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.attendance = action.payload;
            })
            .addCase(checkOut.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            // Get Employee Stats
            .addCase(getEmployeeStats.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(getEmployeeStats.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.attendance = action.payload.today;
                state.stats = action.payload.stats;
            })
            .addCase(getEmployeeStats.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            // Get My History
            .addCase(getMyHistory.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(getMyHistory.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.history = action.payload;
            })
            .addCase(getMyHistory.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            // Get All Employees
            .addCase(getAllEmployees.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(getAllEmployees.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.allEmployees = action.payload;
            })
            .addCase(getAllEmployees.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            // Get Manager Stats
            .addCase(getManagerStats.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(getManagerStats.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.managerStats = action.payload;
            })
            .addCase(getManagerStats.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            });
    },
});

export const { reset } = attendanceSlice.actions;
export default attendanceSlice.reducer;
