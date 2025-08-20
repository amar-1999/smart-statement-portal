import { combineReducers } from '@reduxjs/toolkit';
import { persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage/session';
import authReducer from './auth.slice';

// Individual persist configs per slice
const authPersistConfig = {
    key: 'auth',
    storage: storage,
};


// Combine reducers with per-slice persistence
const appReducer = combineReducers({
    auth: persistReducer(authPersistConfig, authReducer),
});

// Optional reset logic (keep it if you need RESET_STORE)
const rootReducer = (state, action) => {
    if (action.type === 'RESET_STORE') {
        state = undefined;
    }
    return appReducer(state, action);
};

export default rootReducer;
