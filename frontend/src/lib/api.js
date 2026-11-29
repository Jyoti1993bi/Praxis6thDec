// API requests use /api in development, which Vite proxies to the Express server.
export async function getApiHealth() {
  const response = await fetch('/api/health');
  if (!response.ok) throw new Error('API is not responding');
  return response.json();
}
