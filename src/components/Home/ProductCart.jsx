import { View, Text, Image, TouchableOpacity, ScrollView } from 'react-native'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decreaseQty, deleteProduct, increaseQty } from '../../redux/cartSlice'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome'
import { faDeleteLeft, faTrash, faTrashAlt } from '@fortawesome/free-solid-svg-icons'

const ProductCart = () => {
  const productInCart = useSelector(state => state.cart.cart)
  const dispatch = useDispatch() 
  const total_price = productInCart.reduce((acc, curVal) => acc + curVal.order_price, 0) 
  return (
    <View style={{flex: 1, backgroundColor: 'white', paddingTop: 30, position: 'relative' }}>
      {productInCart.map((product, index) => (
      <View key={product.id} style={{ marginHorizontal: 20, marginTop: 20, elevation: 7, backgroundColor: '#FFFFFF', borderRadius: 10, padding: 6 }}>
        <View style={{ flexDirection:'row', gap: 10 }}>
            <Image source={product.image} style={{width: 100, height: 120, backgroundColor: '#E5E0DA', borderRadius: 10, resizeMode: 'contain' }} />
            <View style={{width: '65%'}}>
              <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                  <View style={{flexDirection: 'column', gap: 6}}>
                    <Text style={{fontSize: 16, color: '#7F7F7F', fontWeight: '800'}}>{product.product_name}</Text>
                    <Text style={{ backgroundColor: product.text == null ? 'transparent': '#E50000', alignSelf: 'flex-start', paddingHorizontal: 4, paddingVertical: 4, borderRadius: 4 }}>{product.text}</Text>
                  </View>
                  <TouchableOpacity
                  onPress={() => {
                    dispatch(deleteProduct({
                      id: product.id
                    }))
                  }}
                  >
                    <FontAwesomeIcon icon={faTrashAlt} size={24} color= '#7F7F7F' />
                  </TouchableOpacity>
              </View>
              <Text style={{borderBottomWidth: 2, borderColor: '#dfd2d2', }} />            
              <View style={{flexDirection: 'row', paddingVertical: 10, justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={{}}>Rs.{product.order_price}</Text>
                <View style={{flexDirection: 'row', alignItems: 'center', backgroundColor: '#dfd2d2', borderRadius: 4, paddingVertical: 2, paddingHorizontal: 2 }}>
                  <TouchableOpacity
                  onPress={() => {
                    dispatch(decreaseQty({
                      id: product.id
                    }))
                  }}
                  style={{paddingHorizontal: 12, borderRadius: 4, backgroundColor: 'white'}}>
                    <Text style={{}}>-</Text>
                  </TouchableOpacity>
                  <Text style={{paddingHorizontal: 12}}>{product.Qty}</Text>
                  <TouchableOpacity 
                    onPress={() => {
                    dispatch(increaseQty({
                      id: product.id
                    }))
                  }}
                  style={{paddingHorizontal: 12, borderRadius: 4, backgroundColor: 'white'}}>
                    <Text>+</Text>
                  </TouchableOpacity>
                </View>     
              </View>
            </View>
        </View>
      </View>
      ))}  
      <View style={{ position: 'absolute', bottom: 50, left: 20, right: 20,  elevation: 7, backgroundColor: '#E50000', paddingHorizontal: 10, borderRadius: 12 }}>

        <View style={{flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 20, paddingHorizontal: 10, }}>
            <Text style={{color: '#7F0000', fontSize: 20, fontWeight: '800'}}>TOTAL PRICE</Text>
            <Text style={{color: '#7F0000', fontSize: 20, fontWeight: '800'}}>Rs.{total_price}</Text>   
        </View>
      </View>
    </View>
  )
}

export default ProductCart