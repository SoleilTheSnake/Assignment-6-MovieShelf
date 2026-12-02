import MovieGrid from '../components/MovieGrid';
import { useState, useEffect } from 'react';
import { getPopularMovies } from '../services/movieService';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

function Home({ searchResults = [] }) {
  const [popularMovies, setPopularMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const movies = await getPopularMovies();
        setPopularMovies(movies);
      } catch (err) {
        console.error(err);
        setError('Failed to fetch popular movies');
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  const isSearching = searchResults.length > 0;
  const moviesToShow = isSearching ? searchResults : popularMovies;
 let content;
  if (loading && !isSearching) {
    content = <LoadingSpinner message="Loading popular movies..." />;
  } else if (error && !isSearching) {
    content = <ErrorMessage message={error} onRetry={loadPopular} />;
  } else {
    content = <MovieGrid movies={moviesToShow} />;
  }
  return (
    <main className="main-content">
      <div className="content-header">
        <h2>{isSearching ? 'Search Results' : 'Popular Movies'}</h2>
        <p>Discover and save your favorite films</p>
      </div>
      <MovieGrid movies={moviesToShow} />
    </main>
  );
}

export default Home;