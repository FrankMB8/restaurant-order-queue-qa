// Base URL for TheMealDB v1 API endpoints
const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

/**
 * Extracts only the fields required by the application for a single meal.
 */
export function extractMealFields(meal, fallbackCategory = null) {
  return {
    idMeal: meal.idMeal,
    strMeal: meal.strMeal,
    strMealThumb: meal.strMealThumb,
    strCategory: meal.strCategory ?? fallbackCategory,
  };
}

/**
 * Queries TheMealDB API based on the given query object:
 * - { type: 'categories' }
 * - { type: 'category', value: 'Seafood' }
 * - { type: 'id', value: '52772' }
 */
export async function fetchMealDbData(query) {
  let url = '';

  // Build endpoint URL according to query type
  if (query.type === 'categories') {
    url = `${BASE_URL}/categories.php`;
  } else if (query.type === 'category') {
    url = `${BASE_URL}/filter.php?c=${encodeURIComponent(query.value)}`;
  } else if (query.type === 'id') {
    url = `${BASE_URL}/lookup.php?i=${encodeURIComponent(query.value)}`;
  } else {
    throw new Error(`Unsupported query type: ${query.type}`);
  }

  // Execute HTTP request and fail fast on non-2xx responses
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP error ${response.status} while querying TheMealDB`);
  }

  // Parse JSON payload and normalize output per query type
  const data = await response.json();

  if (query.type === 'categories') {
    return (data.categories ?? []).map((cat) => ({
      idCategory: cat.idCategory,
      strCategory: cat.strCategory,
      strCategoryThumb: cat.strCategoryThumb,
    }));
  }

  if (query.type === 'category') {
    return (data.meals ?? []).map((meal) =>
      extractMealFields(meal, query.value)
    );
  }

  const meal = data.meals?.[0];
  return meal ? extractMealFields(meal) : null;
}