export async function fetchQuote() {
  const response = await fetch('https://dummyjson.com/quotes/random')
  if (!response.ok) {
    throw new Error('Failed to fetch quote')
  }
  return response.json()
}
