import React from 'react'
import { MEALS } from '../../data/meals/dummy-data'
import MealsList from '../../components/meals/MealsList';

export default function Meals({ route }) {
  const { id } = route.params;
  const meals = MEALS.filter(meal => meal.categoryIds.includes(id));
  return <MealsList meals={meals} />
}
