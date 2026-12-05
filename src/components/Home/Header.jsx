import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome'
import { faBars, faCartShopping } from '@fortawesome/free-solid-svg-icons'
import ProductCart from './ProductCart'

const Header = () => {
  return (
    <View style={{ marginTop: 30, paddingVertical: 10, paddingHorizontal: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
      <FontAwesomeIcon icon={faBars } size={40}/>
      <Text style={{fontSize: 20, fontWeight: 'bold'}}>E-COMMERCE</Text>
      <TouchableOpacity 
      style={{position: 'relative'}}>
        <FontAwesomeIcon icon={faCartShopping} size={40} color='black' />
        <View style={{position: 'absolute', top: 0, right: 0, height: 12, width: 12, borderRadius: 12, backgroundColor: '#D95448'}} ></View> 
      </TouchableOpacity>
    </View>
  )
}

export default Header