export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3333';

async function request(path, options) {
  const response = await fetch(`${API_URL}${path}`, options);
  if (!response.ok) {
    throw new Error(`Ошибка сервера: ${response.status}`);
  }
  return response.json();
}

function post(path, body) {
  return request(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

export const getImageUrl = (path) => (path ? `${API_URL}${path}` : '');

export const api = {
  getCategories: () => request('/categories/all'),
  getCategoryProducts: (id) => request(`/categories/${id}`),
  getProducts: () => request('/products/all'),
  getProduct: (id) => request(`/products/${id}`),
  sendSaleRequest: (data) => post('/sale/send', data),
  sendOrder: (data) => post('/order/send', data),
};
