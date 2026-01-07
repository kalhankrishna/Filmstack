import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './routes/HomePage';
import SearchResultsPage from './routes/SearchResultsPage';
import MovieDetailsPage from './routes/MovieDetailsPage';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="search" element={<SearchResultsPage />} />
        <Route path="movies/:id" element={<MovieDetailsPage />} />
      </Route>
    </Routes>
  );
}
export default App;