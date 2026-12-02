const STORAGE_KEY = 'movieshelf-favorites';

export function getFavorites() {
  const storedFavorites = localStorage.getItem(STORAGE_KEY);
  return storedFavorites ? JSON.parse(storedFavorites) : [];
}
export function isFavorite(movieId) {
  return getFavorites().some((movie) => movie.id === movieId);
}

export function toggleFavorite(movie) {
  const favorites = getFavorites();
  const exists = favorites.some((fav) => fav.id === movie.id);

  const updated = exists
    ? favorites.filter((fav) => fav.id !== movie.id)
    : [...favorites, movie];

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return !exists;
}