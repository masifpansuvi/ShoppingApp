import { View, Text, ImageBackground, Image, TextInput, TouchableOpacity, Alert } from 'react-native'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { loginUser, registerUser, clearError } from '../redux/userSlice'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome'
import { faLock } from '@fortawesome/free-solid-svg-icons'

const Login = () => {
    // const [email, setEmail ] = useState('')
    // const [password, setPassword ] = useState('')
    // const dispatch = useDispatch()
    // const data = useSelector(state => state.auth)
    // const isRegistered = useSelector(state => state.auth.isRegistered)
     
    // const userRegister = () => {
    //      dispatch(registerUser({
    //         email: email,
    //         password: password
    //     }))
    //     // Alert.alert("successfully register")
    //     setEmail('')
    //     setPassword('')
    // } 

    // useEffect(() => {
    //     if (isRegistered) {
    //         navigation.navigate('login');
    //     }
    // }, [isRegistered])

    // useEffect(() => {
    //     dispatch(clearError())
    // }, [])

  return (
    <View style={{flex: 1}}>
      <ImageBackground
      source={require('../../../images/bgImage.png')} 
      style={{flex: 1, paddingHorizontal: 20, justifyContent: 'center',  }}
      resizeMethod='cover'
      >
        <View style={{ alignItems: 'center', marginBottom: 40 }}>
            <Text style={{ fontSize: 30,fontWeight: 'bold',  color: '#211B45', }}> Register Yourself! </Text>
            <Text style={{ fontSize: 16, color: '#777094', marginTop: 10, }}>  Please register to continue </Text>
        </View>
        <View style={{ marginBottom: 12 }}>
            <Text style={{ fontSize: 15, fontWeight: '600',  color: '#302957',  paddingBottom: 2 ,}}> Email Address  </Text>

            <View style={{ height: 58, flexDirection: 'row', alignItems: 'center',  borderWidth: 1.5, borderColor: '#DCCFFF', borderRadius: 16,  backgroundColor: '#FFFFFF', paddingHorizontal: 15, }}>
                <FontAwesomeIcon icon={faLock} size={30} />

                <TextInput
                    placeholder="Enter your email"
                    placeholderTextColor="#9992B5"
                    keyboardType="email-address"
                    style={{ flex: 1, marginLeft: 12, fontSize: 16, color: '#211B45', }}/>
            </View>
        </View>

        <View style={{paddingBottom: 10}}>
            <Text style={{ fontSize: 15, fontWeight: '600', color: '#302957', paddingBottom: 2 }}>  Password </Text>

            <View style={{  height: 58, flexDirection: 'row',  alignItems: 'center', borderWidth: 1.5,  borderColor: '#DCCFFF', borderRadius: 16,  backgroundColor: '#FFFFFF',  paddingHorizontal: 15, }}>
            <FontAwesomeIcon icon={faLock} size={30} />

            <TextInput
                placeholder="Enter your password"
                placeholderTextColor="#9992B5"
                style={{ flex: 1, marginLeft: 12,  fontSize: 16, color: '#211B45', }} />
            </View>
        </View>

        <TouchableOpacity 
        activeOpacity={0.6}
        style={{ height: 58, backgroundColor: '#6636D5', borderRadius: 30,  justifyContent: 'center', alignItems: 'center',  }}>
            <Text style={{ fontSize: 18, color: '#FFFFFF',  fontWeight: 'bold', }}>Register</Text>
        </TouchableOpacity>

        <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingVertical: 10 }}>
            <Text style={{ fontSize: 14, color: '#777094' }}>Already have an account?</Text>
            <TouchableOpacity>
                <Text style={{fontSize: 15, color: '#6835DC',  fontWeight: 'bold',  marginLeft: 5, }}>Log in</Text>
            </TouchableOpacity>
        </View>
      </ImageBackground>
    </View>
    
  )
}

export default Login

