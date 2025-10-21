import React, { useState, useLayoutEffect, useMemo, useContext, useEffect } from 'react'
import { View, Text, Image, StyleSheet, ScrollView, SectionList, Pressable } from 'react-native'
import BaseModal from '../../components/meals/Modal'
import Button from '../../components/meals/Button'
import { Ionicons } from '@expo/vector-icons'
import { FavoritesContext } from '../../utils/context/meals/FavoritesContext'

export default function MealDetails({ route, navigation }) {
  const { favorites, addFavorite, removeFavorite } = useContext(FavoritesContext);
  const item = route.params;
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isFavorite, setIsFavorite] = useState(favorites.includes(item.id));
  const sectionDetails = [
    {
      title: item.ingredients.length > 0 ? 'Ingredients' : 'Ingredient',
      data: item.ingredients,
    },
    {
      title: item.steps.length > 0 ? 'Steps' : 'Step',
      data: item.steps,
    }
  ]
  const toggleFavorite = () => {
    console.log('toggleFavorite');
    setIsFavorite(!isFavorite);
    if (isFavorite) {
      removeFavorite(item.id);
    } else {
      addFavorite(item.id);
    }
  }
  useEffect(() => {
    if (favorites.includes(item.id)) {
      setIsFavorite(true);
    }
    return () => {
      setIsFavorite(false);
    }
  }, []);
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => <Button onPress={toggleFavorite}>
        <Text>
          <Ionicons name={isFavorite ? 'heart' : 'heart-outline'} size={24} color="white" />
        </Text>
      </Button>,
    });
  
  }, [navigation, isFavorite]);

  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Pressable
          android_ripple={{ color: '#ccc' }}
          style={({ pressed }) => ({
            width: '100%',
            height: 200,
            backgroundColor: 'red',
            ...pressed && { opacity: 0.5 }
          })}
          onPress={() => setIsModalVisible(true)}
        >
          <Image source={{ uri: item.imageUrl }} style={{ width: '100%', height: 200 }} />
        </Pressable>
        <Text style={styles.title}>{item.title}</Text>
      </View>
      <View style={styles.details}>
        <Text style={styles.detailItem}>{item.duration}{' '}{item.duration > 1 ? 'mins' : 'min'}</Text>
        <Text style={styles.detailItem}>{item.complexity.charAt(0).toUpperCase() + item.complexity.slice(1)}</Text>
        <Text style={styles.detailItem}>{item.affordability.charAt(0).toUpperCase() + item.affordability.slice(1)}</Text>
      </View>
      <View style={styles.sectionContainer}>
        <SectionList
          sections={sectionDetails}
          renderItem={({ item, index }) => <Text style={styles.text}>{index + 1}. {item}</Text>}
          renderSectionHeader={({ section }) => <Text style={styles.sectionHeader}>{section.title}</Text>}
          keyExtractor={(item, index) => item + index}

        />
      </View>
      <BaseModal visible={isModalVisible} onRequestClose={() => setIsModalVisible(false)}>
        <Pressable
          android_ripple={{ color: '#ccc' }} onPress={() => setIsModalVisible(false)} style={{ width: 100, height: 50, backgroundColor: 'red', justifyContent: 'center', alignItems: 'center' }}>

          <Text>Close</Text>
        </Pressable>
        <View style={{ width: '100%', height: '70%', backgroundColor: 'blue', alignSelf: "flex-end" }}></View>
      </BaseModal>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  imageContainer: {
    width: '100%',
    alignItems: 'center',
    gap: 10,
  },
  title: {
    fontSize: 24,
    fontFamily: 'OpenSans-Bold',
    textAlign: 'center',

  },
  details: {
    flexDirection: 'row',
    gap: 50,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  detailItem: {
    fontSize: 16,
    fontFamily: 'OpenSans-Regular',
    color: "#333",
  },
  sectionContainer: {
    gap: 10,
    alignItems: 'center',
    flex: 1,
    paddingBottom: 50,
    paddingHorizontal: 20,
  },
  sectionHeader: {
    fontSize: 18,
    fontFamily: 'OpenSans-Bold',
    textAlign: 'center',
    backgroundColor: "#eee",
    paddingVertical: 5,
  },
  text: {
    fontSize: 16,
    fontFamily: 'OpenSans-Regular',
    color: "#333",
    padding: 5,
    paddingHorizontal: 10,
  },
});

