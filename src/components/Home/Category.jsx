import { View, Text, Image, TouchableOpacity } from 'react-native'
import { faHome, faLaptop, faPersonDress, faShirt, faShoePrints } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome'

const Category = () => {
    const category = [
        {bgColor: '#FAE5B8', color: '#F3B11F', icons: faShirt, text: 'Clothing'},
        {bgColor: '#E7E2DD', color: '#383435', icons: faLaptop, text: 'Electronics'},
        {bgColor: '#DEE3E9', color: '#53748B', icons: faHome, text: 'Home'},
        {bgColor: '#EFE4DA', color: '#DF6545', icons: faShoePrints, text: 'Shoes'}
    ]
  return (
    <View style={{marginHorizontal: 16, paddingVertical: 10}}>
        <Text style={{fontSize: 24, fontWeight: 'bold', paddingBottom: 10}}>Categories</Text>
        <View style={{flexDirection: 'row', justifyContent: 'space-between', }}>
        {category.map((item, index) => (
            <TouchableOpacity key={index} style={{backgroundColor: item.bgColor, paddingVertical: 16, paddingHorizontal: 16, borderRadius: 36,  }}>
                <FontAwesomeIcon icon={item.icons} size={36} color={item.color} />
            </TouchableOpacity>
        ))}
        </View>
    </View>
  )
}

export default Category