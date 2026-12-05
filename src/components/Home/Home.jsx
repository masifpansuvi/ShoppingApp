import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import Header from './Header.jsx'
import SearchBar from './SearchBar.jsx';
import Category from './Category.jsx'
import Featured from './Featured.jsx'

const Home = () => {
  return (
    <ScrollView contentContainerStyle={{paddingBottom: 20}} style={{flex: 1, backgroundColor: 'white'}}>
      <Header />
      <SearchBar />
      <Category />
      <Featured />
    </ScrollView>
  )
}

export default Home