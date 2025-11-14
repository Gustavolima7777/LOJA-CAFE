const BASE_URL = 'http://localhost:3000';

export async function getCafes() {
  const response = await fetch(`${BASE_URL}/coffee`);
  const data = await response.json();
  return data;
}
