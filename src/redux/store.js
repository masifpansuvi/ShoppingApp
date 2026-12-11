import { combineReducers, configureStore } from "@reduxjs/toolkit";
import authReducer from './userSlice';
import cartReducer from './cartSlice'
import { createAsyncStorage } from "@react-native-async-storage/async-storage";
import {
    FLUSH,
    PAUSE,
    PERSIST,
    PURGE,
    REGISTER,
    REHYDRATE,
    persistReducer,
    persistStore,
} from "redux-persist";

const rootReducer = combineReducers({
    auth: authReducer,
    cart: cartReducer,
})

const storage = createAsyncStorage('redux-persist')

const persistConfig = {
    key: 'root',
    storage: storage
}

const persistedReducer = persistReducer(persistConfig, rootReducer)

export const store = configureStore({
    reducer: persistedReducer,
    middleware: getDefaultMiddleware =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
            },
        }),
})

export const persistor = persistStore(store)