import { useNavigation } from "@react-navigation/native";
import { createSlice,  } from "@reduxjs/toolkit";
import { Alert } from "react-native";



const authSlice = createSlice({
    name: 'auth',
    initialState: {
        user: [],
        currentuser: null,
        isLoggedIn: false,
        isSignedUP: false
    },
    reducers: {
        login: (state, action)=>{
            const existingUser = state.user.find(user => user.email === action.payload.email && user.password === action.payload.password)
            if (existingUser){
                state.currentuser = existingUser
                state.isLoggedIn = true
            } else {
                Alert.alert("User not Found")
            }
            
        },
        signup: (state, action) => {
            const existingUser = state.user.find(user => user.email === action.payload.email)
            if (existingUser){
                return 
            }
            state.user.push(action.payload)
            state.isSignedUP = true
        },
        // clearUser: (state, action) => {
        //     state.user = [],
        //     state.isLoggedIn = false,
        //     state.isSignedUP = false,
        //     state.currentuser = null
        // }

    }
})

export const { login, signup, clearUser } = authSlice.actions
export default authSlice.reducer

