import { View, Text, TouchableOpacity } from 'react-native'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome'
import { faBars, faCartShopping } from '@fortawesome/free-solid-svg-icons'
import { useSelector } from 'react-redux'
import { useNavigation } from '@react-navigation/native'

const Header = () => {
  const cartslength = useSelector(state => state.cart.cart)
  const isLoggedIn = useSelector(state => state.auth.isLoggedIn)
  console.log(isLoggedIn)
  const navigation = useNavigation()
  
  return (
    <View style={{ marginTop: 30, paddingVertical: 10, paddingHorizontal: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
      <FontAwesomeIcon icon={faBars} size={40} />
      <Text style={{ fontSize: 20, fontWeight: 'bold' }}>E-COMMERCE</Text>
      <TouchableOpacity 
      onPress={() => {
          navigation.navigate("MyCart")
        }}
      style={{ position: 'relative' }}>
        <FontAwesomeIcon icon={faCartShopping} size={40} color="black" />
        <Text style={{position: 'absolute', top: -10, right: 0, justifyContent: 'center', alignItems: 'center', color: '#E50000', fontSize: 13, fontWeight: 800 }}>{cartslength.length}</Text>
        
      </TouchableOpacity>
    </View>
  )
}

export default Header