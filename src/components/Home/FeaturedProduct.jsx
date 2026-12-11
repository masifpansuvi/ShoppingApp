import React, { useEffect, useState } from 'react'
import { View, Text, Image, TouchableOpacity } from 'react-native'
import { useDispatch, useSelector } from 'react-redux';
import { addProducts } from '../../redux/cartSlice';
import { useNavigation } from '@react-navigation/native';
import Modal from 'react-native-modal'


const FeaturedProduct = ({selectCategory}) => {
  const productItems = {
    selectCategory: [
      {
      id: 1,
      image: require('../../../images/yellow-shirt.png'),
      title: 'Yellow T-Shirt',
      price: 1200,
      badgeLeft: null,
      badgeRight: 'NEW',
      Qty: 1
    },
    {  
      id: 2,
      image: require('../../../images/headphone.png'),
      title: 'Wireless Headphones',
      price: 800,
      badgeLeft: 20,
      badgeRight: null,
      Qty: 1
    },
    {
      id: 3,
      image: require('../../../images/gray-shirt.png'),
      title: 'Casual Cotton T-Shirt',
      price: 1200,
      badgeLeft: null,
      badgeRight: 'POPULAR',
      Qty: 1
    },
    {
      id: 4,
      image: require('../../../images/bags.png'),
      title: 'Premium Travel Bag',
      price: 1000,
      badgeLeft: 10,
      badgeRight: 'SALE',
      Qty: 1
    },
    {
      id: 5,
      image: require('../../../images/ladies-shoes.png'),
      title: 'Nike Air Max Shoes',
      price: 600,   
      badgeLeft: null,
      badgeRight: 'NEW',
      Qty: 1
    },
    {
      id: 6,
      image: require('../../../images/hand-bags.png'),
      title: 'Premium Shopping Bag',
      price: 900,
      badgeLeft: 30,
      badgeRight: null,
      Qty: 1
    },
    ]
  };
  console.log(selectCategory)
  const [detail, setDetail ] = useState(false)
  const productDetail = useSelector(state => state.cart.cart)
  const dispatch = useDispatch()
  const userDetail = useSelector(state => state.auth.user)
  const isLoggedIn = useSelector(state => state.auth.isLoggedIn)
  const navigation = useNavigation()

  return (
    
    <View style={{flex: 1, marginBottom: 20, flexDirection: 'row', backgroundColor: '#FAF6F2', justifyContent: 'space-between', gap: 20, paddingHorizontal: 12, paddingVertical: 20, flexWrap: 'wrap' }}>
      {productItems[selectCategory].map((item, index) => (
      <View
      style={{width: '46%', backgroundColor: 'white', elevation: 8, borderRadius: 12, paddingBottom: 6}} key={index}>
        <TouchableOpacity
        onPress={() => setDetail(true)}
        activeOpacity={0.7}
        style={{ height: 165, backgroundColor: '#E9E6E1', overflow: 'hidden', alignItems: 'center', justifyContent: 'center' }}>
          <Image source={item.image} resizeMode="contain" style={{ width: '100%', height: '100%' }} />
          {item.badgeLeft && <Text style={{ position: 'absolute', top: 8, left: 8, backgroundColor: '#D9534A', color: '#fff', fontSize: 12, fontWeight: '600', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, overflow: 'hidden' }}>{item.badgeLeft}% Off</Text>}
          {item.badgeRight && <Text style={{ position: 'absolute', top: 8, right: 8, backgroundColor: '#D9534A', color: '#fff', fontSize: 12, fontWeight: '600', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, overflow: 'hidden' }}>{item.badgeRight}</Text>}
        </TouchableOpacity>
        <Text style={{ fontSize: 14, fontWeight: '800', color: '#7F7F7F', marginTop: 8, paddingHorizontal: 8}}>{item.title}</Text>
        <View style={{flexDirection: 'row', justifyContent: 'space-between', gap: 6, paddingHorizontal: 8, paddingTop: 4 }}>
          <Text style={{ fontSize: 14, fontWeight: '900', color: '#7F7F7F', marginTop: 2 }}>Rs.{item.price}</Text>
          <TouchableOpacity
          onPress={() => {
            if (isLoggedIn == false){
              dispatch(addProducts({
                id: item.id,
                product_name: item.title,
                product_price: item.price,
                Qty: item.Qty,
                image: item.image,
                order_price: item.price,
                sale: item.badgeLeft,
                text: item.badgeRight
              }))
            } else {
              navigation.navigate('Login')
            }              
          } }
          style={{ alignSelf: 'center', paddingHorizontal: 4, paddingVertical: 2, borderRadius: 4, backgroundColor: '#D95448' }}>
              <Text style={{color: 'white', fontWeight: 'bold'}}>Add to Cart</Text>
          </TouchableOpacity>
        </View>
      </View>
      ))}
      <Modal
      isVisible={detail}
      ></Modal>
    </View>
  )
}

export default FeaturedProduct