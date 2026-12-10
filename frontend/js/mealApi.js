const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

/**
 * Extrae únicamente los campos requeridos por la aplicación para un plato.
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
 * Consulta la API de TheMealDB según el tipo de petición:
 * - { type: 'categories' }
 * - { type: 'category', value: 'Seafood' }
 * - { type: 'id', value: '52772' }
 */
export async function fetchMealDbData(query) {
  let url = '';

  if (query.type === 'categories') {
    url = `${BASE_URL}/categories.php`;
  } else if (query.type === 'category') {
    url = `${BASE_URL}/filter.php?c=${encodeURIComponent(query.value)}`;
  } else if (query.type === 'id') {
    url = `${BASE_URL}/lookup.php?i=${encodeURIComponent(query.value)}`;
  } else {
    throw new Error(`Tipo de consulta no soportado: ${query.type}`);
  }

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Error HTTP ${response.status} al consultar TheMealDB`);
  }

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