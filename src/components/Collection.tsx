import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Collection = () => {
  return (
    <View style={styles.container}>
      <Text>Collection</Text>
    </View>
  )
}

export default Collection

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        borderTopLeftRadius: 20,
       borderTopRightRadius: 20,
    }
})