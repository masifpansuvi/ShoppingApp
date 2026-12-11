import { View, Text, ImageBackground, Image, TextInput, TouchableOpacity, Alert } from 'react-native'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome'
import { faLock, faUser } from '@fortawesome/free-solid-svg-icons'
import { useNavigation } from '@react-navigation/native'
import { login } from '../../redux/userSlice'

const Login = () => {
    const navigation = useNavigation()
    const [email, setEmail ] = useState('')
    const [ password, setPassword ] = useState('')
    const dispatch = useDispatch()
    const userData = useSelector(state => state.auth.user)
    const isSignedUp = useSelector( state => state.auth.isSignedUP)
    console.log("user is SignedUp", isSignedUp)
    const isLoggedIn = useSelector(state => state.auth.isLoggedIn)
    console.log("user is LoggedIn: ", isLoggedIn)

    const addUser = () => {
        dispatch(login({
            email,
            password
        }))
        if (userData.length >= 1 || isLoggedIn) {
            navigation.navigate('Home')
        } else {
            navigation.navigate('Signup')
        }
        setEmail('')
        setPassword('')
    }
  return (
    <View style={{flex: 1}}>
      <ImageBackground
      source={require('../../../images/bgImage.png')} 
      style={{flex: 1, paddingHorizontal: 20, justifyContent: 'center',  }}
      resizeMethod='cover'
      > 
        <View style={{ alignItems: 'center', marginBottom: 40 }}>
            <Text style={{ fontSize: 30,fontWeight: 'bold',  color: '#211B45', }}>Login Yourself</Text>
            <Text style={{ fontSize: 16, color: '#777094', marginTop: 10, }}>  Please Login to continue </Text>
        </View>
        <View style={{ marginBottom: 12 }}>
            <Text style={{ fontSize: 15, fontWeight: '600',  color: '#302957',  paddingBottom: 2 ,}}> Email Address  </Text>

            <View style={{ height: 58, flexDirection: 'row', alignItems: 'center',  borderWidth: 1.5, borderColor: '#DCCFFF', borderRadius: 16,  backgroundColor: '#FFFFFF', paddingHorizontal: 15, }}>
                <FontAwesomeIcon icon={faUser} size={30} />

                <TextInput
                value={email}
                onChangeText={setEmail}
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
            value={password}
            onChangeText={setPassword}
            placeholder="Enter your password"
            placeholderTextColor="#9992B5"
            style={{ flex: 1, marginLeft: 12,  fontSize: 16, color: '#211B45', }} />
            </View>
        </View>

        <TouchableOpacity 
        onPress={addUser}
        activeOpacity={0.6}
        style={{ height: 58, backgroundColor: '#6636D5', borderRadius: 30,  justifyContent: 'center', alignItems: 'center',  }}>
            <Text style={{ fontSize: 18, color: '#FFFFFF',  fontWeight: 'bold', }}>Login</Text>
        </TouchableOpacity>

        <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingVertical: 10 }}>
            <Text style={{ fontSize: 14, color: '#777094' }}>Don't have account?</Text>
            <TouchableOpacity
            onPress={() => {
                // if (!isSignedUp){
                    navigation.navigate('Signup')
                // } else {
                //     Alert.alert("User Already Registeres")
                // }
            }}
            >
                <Text style={{fontSize: 15, color: '#6835DC',  fontWeight: 'bold',  marginLeft: 5, }}>Signup</Text>
            </TouchableOpacity>
        </View>
      </ImageBackground>
    </View>
    
  )
}

export default Login

