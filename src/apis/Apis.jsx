const API_URL = "http://localhost:9999";

export async function api(path, opitions = {}) {
  const response = await fetch(`${API_URL}${path}`, opitions);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  const data = await response.json();
  return data;
}

export default api;
