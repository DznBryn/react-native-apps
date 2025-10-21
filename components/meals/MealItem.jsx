import React from 'react'
import { View, Text, Pressable, Image, StyleSheet, Platform } from 'react-native'
import { useNavigation } from '@react-navigation/native'

export default function MealItem({ item }) {
  const navigation = useNavigation();
  return <View style={styles.container}>
    <Pressable android_ripple={{ color: '#ccc' }} style={({ pressed }) => pressed && styles.buttonPressed}
      onPress={() => navigation.navigate('MealDetails', item)}
    >
      <View style={styles.innerContainer}>
        <Image
          source={{ uri: item.imageUrl }}
          style={styles.image}
        />
        <Text style={styles.title}>{item.title}</Text>
      </View>
      <View style={styles.details}>
        <Text style={styles.detailItem}>{item.duration}{' '}{item.duration > 1 ? 'mins' : 'min'}</Text>
        <Text style={styles.detailItem}>{item.complexity.charAt(0).toUpperCase() + item.complexity.slice(1)}</Text>
        <Text style={styles.detailItem}>{item.affordability.charAt(0).toUpperCase() + item.affordability.slice(1)}</Text>
      </View>
    </Pressable>
  </View>
}

const test = { "affordability": "affordable", "categoryIds": ["c1", "c2"], "complexity": "simple", "duration": 20, "id": "m1", "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Spaghetti_Bolognese_mit_Parmesan_oder_Grana_Padano.jpg/800px-Spaghetti_Bolognese_mit_Parmesan_oder_Grana_Padano.jpg", "ingredients": ["4 Tomatoes", "1 Tablespoon of Olive Oil", "1 Onion", "250g Spaghetti", "Spices", "Cheese (optional)"], "isGlutenFree": false, "isLactoseFree": true, "isVegan": true, "isVegetarian": true, "steps": ["Cut the tomatoes and the onion into small pieces.", "Boil some water - add salt to it once it boils.", "Put the spaghetti into the boiling water - they should be done in about 10 to 12 minutes.", "In the meantime, heaten up some olive oil and add the cut onion.", "After 2 minutes, add the tomato pieces, salt, pepper and your other spices.", "The sauce will be done once the spaghetti are.", "Feel free to add some cheese on top of the finished dish."], "title": "Spaghetti with Tomato Sauce" }

const styles = StyleSheet.create({
  container: {
    width: 'auto',
    backgroundColor: '#fff',
    borderRadius: 10,
    overflow: Platform.select({ ios: 'visible', android: 'hidden' }),
    margin: 16,
    elevation: 4,
    shadowColor: 'black',
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    shadowOpacity: .15,
  },
  innerContainer: {
    borderRadius: 10,
    overflow: 'hidden',
    gap: 10,
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: 200,
  },
  details: {
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
  },
  detailItem: {
    fontSize: 14,
    fontFamily: 'OpenSans-Regular',
    color: '#333',
    textAlign: 'center',
  },
  title: {
    fontSize: 18,
    fontFamily: 'OpenSans-Bold',
    textAlign: 'center',
  },
  buttonPressed: {
    opacity: 0.5,
  },
});