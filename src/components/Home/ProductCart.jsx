import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'

const ProductCart = () => {
  return (
    <View style={{flex: 1, backgroundColor: 'white', paddingTop: 30, position: 'relative' }}>
      <Text style={{textAlign: 'center', fontSize: 24}}>My Cart</Text>
      <View style={{flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: 20, marginTop: 20, backgroundColor: '#E5E0DA', borderRadius: 10, padding: 4, paddingRight: 10}}>
        <View style={{flexDirection: 'row', gap: 20}}>
            <Image source={require('../../../images/yellow-shirt.png')} style={{width: 70, height: 70, backgroundColor: '#E5E0DA', borderRadius: 10, resizeMode: 'center' }} />
            <View style={{flexDirection: 'column', justifyContent: 'center', gap: 6}}>
                <Text>Product Name</Text>
                <Text>Product Category</Text>
            </View>
        </View>
        <View style={{flexDirection: 'column', justifyContent: 'center', gap: 10}}>
            <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
                <Text style={{borderWidth: 1, borderColor: '#E5E0DA', paddingHorizontal: 12, borderRadius: 4}}>-</Text>
                <Text>0</Text>
                <Text style={{borderWidth: 1, borderColor: '#E5E0DA', paddingHorizontal: 10, borderRadius: 4}}>+</Text>
            </View>
            <Text >Product Price</Text>
        </View>
      </View>
      <View style={{ position: 'absolute', bottom: 50, left: 20, right: 20,  elevation: 7, backgroundColor: '#FFFFFF', paddingHorizontal: 10,  }}>
        <Text style={{fontSize: 20, fontWeight: 'bold'}}>Order Summary</Text>
        <View style={{flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10}}>
            <Text>Sub Total</Text>
            <Text>$24.0</Text>
        </View>
        <View style={{flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#1E1E1E'}}>
            <Text>Delivery Charges</Text>
            <Text>$0.5</Text>
        </View>
        <View style={{flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10}}>
            <Text>Total</Text>
            <Text>$29.50</Text>   
        </View>
      </View>
    </View>
  )
}

export default ProductCart