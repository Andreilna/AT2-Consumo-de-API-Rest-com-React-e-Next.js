import { useEffect, useState } from 'react'
import MovieCard from './MovieCard'
import styles from './MovieList.module.css'

export default function MovieList() {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true)
        setError(null)
        
        const response = await fetch('http://localhost:4000/movies', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        })
        
        if (!response.ok) {
          throw new Error(`Erro ${response.status}: ${response.statusText}`)
        }

        const data = await response.json()
        setMovies(data.movies || [])
      } catch (err) {
        if (err.message.includes('Failed to fetch') || err.message.includes('NetworkError')) {
          setError('Não foi possível conectar à API. Verifique se a API está rodando em http://localhost:4000')
        } else {
          setError(err.message || 'Erro desconhecido ao carregar filmes')
        }
        console.error('Erro ao buscar filmes:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchMovies()
  }, [])

  if (loading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner}></div>
        <p>Carregando filmes...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className={styles.error}>
        <p>❌ {error}</p>
        <p className={styles.errorHint}>
          Certifique-se de que a API está rodando em http://localhost:4000
        </p>
      </div>
    )
  }

  if (movies.length === 0) {
    return (
      <div className={styles.empty}>
        <p>Nenhum filme encontrado.</p>
      </div>
    )
  }

  return (
    <div className={styles.movieList}>
      {movies.map((movie) => (
        <MovieCard key={movie._id} movie={movie} />
      ))}
    </div>
  )
}

