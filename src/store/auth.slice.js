import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    userData: {},
    isAuthenticated: false,
    isAuthenticationModalVisible: false,
}


const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {

        setUserData(state, action) {
            state.userData = action.payload;
        },
        setIsAuthenticated(state, action) {
            state.isAuthenticated = action.payload;
        },
        setIsAuthenticationModalVisible(state, action) {
            state.isAuthenticationModalVisible = action.payload;
        }
    },
});

export const {
    setUserData,
    setIsAuthenticated,
    setIsAuthenticationModalVisible
} = authSlice.actions;

export default authSlice.reducer;
