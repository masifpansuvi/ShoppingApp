import {View, Image, Text } from 'react-native'
import FeatureProduct from './FeatureProduct' 

const Featured = () => {
  return (
    <View style={{ flex: 1, backgroundColor: '#FAF6F2', padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: '700', color: '#111', marginBottom: 12 }}>Featured</Text>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <FeatureProduct image={require('../../../images/yellow-shirt.png')} title="Yellow Sweatshirt" price="$39.99" />
        <FeatureProduct image={require('../../../images/headphone.png')} title="Black Headphones" price="$89.99" />
        <FeatureProduct image={require('../../../images/gray-shirt.png')} title="Grey T-Shirt" price="$29.99" badgeLeft="$10 OFF" badgeRight="19:99" />
        <FeatureProduct image={require('../../../images/bags.png')} title="Leather Bag" price="$149.99" badgeLeft="20% OFF" />
      </View>
    </View>
  )
}

export default Featured