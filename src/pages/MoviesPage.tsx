import Table from "../components/Table/Table";
import { useFetch } from "../hooks/useFetch";

export type Movie = {
  id: number;
  title: string;
  posterUrl: string;
  trailerUrl: string;
  description: string;
  durationMinutes: number;
};

function MoviesPage() {
  const { data: movies, loading, error } = useFetch<Movie[]>("/movie");

  if (loading) return <p>Loading movies...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

  return (
    <section className="page">
      <Table data={movies} />
    </section>
  );
}

export default MoviesPage;
