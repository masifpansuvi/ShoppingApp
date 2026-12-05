import React from 'react'
import { View, Text, Image, TouchableOpacity } from 'react-native'

const FeatureProduct = ({ image, title, price, badgeLeft, badgeRight }) => {
  return (
    <View style={{ width: '48%', marginBottom: 16 }}>
      <View style={{ height: 165, borderRadius: 20, backgroundColor: '#E9E6E1', overflow: 'hidden', alignItems: 'center', justifyContent: 'center' }}>
        <Image source={image} resizeMode="contain" style={{ width: '100%', height: '100%' }} />
        {badgeLeft && <Text style={{ position: 'absolute', top: 8, left: 8, backgroundColor: '#D9534A', color: '#fff', fontSize: 12, fontWeight: '600', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, overflow: 'hidden' }}>{badgeLeft}</Text>}
        {badgeRight && <Text style={{ position: 'absolute', top: 8, right: 8, backgroundColor: '#D9534A', color: '#fff', fontSize: 12, fontWeight: '600', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, overflow: 'hidden' }}>{badgeRight}</Text>}
      </View>
      <Text style={{ fontSize: 14, fontWeight: '900', color: '#111', marginTop: 8 }}>{title}</Text>
      <View style={{flexDirection: 'row', justifyContent: 'space-between', }}>
        <Text style={{ fontSize: 18, fontWeight: '700', color: '#111', marginTop: 2 }}>{price}</Text>
        <TouchableOpacity style={{ alignSelf: 'center', paddingHorizontal: 4, paddingVertical: 2, borderRadius: 4, backgroundColor: '#D95448' }}>
            <Text>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default FeatureProduct