import { View, Text, TextInput } from 'react-native'
import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome'
import { faSearch } from '@fortawesome/free-solid-svg-icons'

const SearchBar = () => {
  return (
    <View style={{marginVertical: 10, marginHorizontal: 20, backgroundColor: '#EEE9E5', flexDirection: 'row', alignItems: 'center', borderRadius: 16, gap: 10, paddingHorizontal: 10,  }}>
      <FontAwesomeIcon icon={faSearch} size={20} color='gray' />
      <TextInput
      placeholder='Search'
      placeholderTextColor={'gray'}
      style={{color: 'gray', fontSize: 16}}
      value='value'
      />
    </View>
  )
}

export default SearchBar