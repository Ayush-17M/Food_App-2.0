const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

export async function apiRequest(endpoint, options = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...options.headers,
      },
    });
  } catch {
    throw new Error('Could not connect to the backend. Check that the server is running.');
  }

  const responseText = await response.text();
  let result = null;
  if (responseText) {
    try {
      result = JSON.parse(responseText);
    } catch {
      result = responseText;
    }
  }

  if (!response.ok) {
    const message = typeof result === 'string'
      ? result
      : result?.message || result?.detail || 'Request failed.';
    throw new Error(message);
  }

  return result;
}

export function getFoods() {
  return apiRequest('/foods');
}

export function getRestaurants() {
  return apiRequest('/restaurants');
}

export function getRestaurantFoods(restaurantId) {
  return apiRequest(`/restaurant/${restaurantId}/foods`);
}


export function createFood(restaurantId, food) {
  return apiRequest(`/restaurant/${restaurantId}/foods`, {
    method: 'POST',
    body: JSON.stringify({
      foodName: food.name,
      description: food.description,
      price: Number(food.price),
      category: food.category,
      imageUrl: food.image || '',
      available: food.available ?? true,
      veg: food.veg,
    }),
  });
}

export function updateFood(restaurantId, foodId, food) {
  return apiRequest(`/restaurant/${restaurantId}/foods/${foodId}`, {
    method: 'PUT',
    body: JSON.stringify({
      foodName: food.name,
      description: food.description,
      price: Number(food.price),
      category: food.category,
      imageUrl: food.image || '',
      available: food.available ?? true,
      veg: food.veg,
    }),
  });
}

export function deleteFood(restaurantId, foodId) {
  return apiRequest(`/restaurant/${restaurantId}/foods/${foodId}`, {
    method: 'DELETE',
  });
}

export function getUserAddresses(userId) {
  return apiRequest(`/address/user/${userId}`);
}

export function createAddress(address) {
  return apiRequest('/address', {
    method: 'POST',
    body: JSON.stringify(address),
  });
}

export function deleteUserAddress(userId, addressId) {
  return apiRequest(`/address/user/${userId}/${addressId}`, {
    method: 'DELETE',
  });
}
