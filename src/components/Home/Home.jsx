import { View, Text, ScrollView } from 'react-native'
import React, { useEffect, useState } from 'react'
import Header from './Header.jsx'
import SearchBar from './SearchBar.jsx';
import Category from './Category.jsx'
import FeaturedProduct from './FeaturedProduct.jsx'
import { useSelector } from 'react-redux';

const Home = () => {
  const authDetail = useSelector(state => state.auth.user)
  const cartDetail = useSelector(state => state.cart.cart)
  const [selectCategory, setSelectCategory ] = useState('Clothing')

  useEffect(() => {
    console.log('Auth Detail', authDetail)
    console.log('Cart Detail', cartDetail)
  })
  return (
    <ScrollView contentContainerStyle={{paddingBottom: 20}} style={{flex: 1, backgroundColor: 'white'}}>
      <Header />
      <SearchBar />
      <Category selectCategory={selectCategory} setSelectCategory={setSelectCategory} />
      <FeaturedProduct selectCategory={selectCategory} />
    </ScrollView>
  )
}

export default Home