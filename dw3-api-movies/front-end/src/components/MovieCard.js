import { useState } from 'react'
import styles from './MovieCard.module.css'

export default function MovieCard({ movie }) {
  const [imageError, setImageError] = useState(false)
  const [currentExtension, setCurrentExtension] = useState(0)
  
  // Função para gerar nome de arquivo baseado no título do filme
  const getImagePath = (title, extensionIndex = 0) => {
    if (!title) return '/images/placeholder.jpg'
    
    // Converte título para nome de arquivo
    const fileName = title
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') // Remove acentos
      .replace(/[^a-z0-9]/g, '-') // Substitui caracteres especiais por hífen
      .replace(/-+/g, '-') // Remove hífens duplicados
      .replace(/^-|-$/g, '') // Remove hífens no início/fim
    
    // Tenta diferentes extensões
    const extensions = ['.jpg', '.jpeg', '.png', '.webp']
    const ext = extensions[extensionIndex] || '.jpg'
    
    return `/images/movies/${fileName}${ext}`
  }

  // Prioridade: 1) imageUrl do banco (se existir), 2) busca automática pelo título
  const imageUrl = movie.imageUrl || getImagePath(movie.title, currentExtension)

  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        {!imageError ? (
          <img 
            src={imageUrl}
            alt={movie.title}
            className={styles.image}
            onError={() => {
              // Se não tiver imageUrl no banco, tenta próxima extensão
              if (!movie.imageUrl && currentExtension < 3) {
                setCurrentExtension(currentExtension + 1)
              } else {
                setImageError(true)
              }
            }}
          />
        ) : (
          <div className={styles.imagePlaceholder}>
            <div className={styles.placeholderIcon}>🎬</div>
            <span className={styles.placeholderText}>{movie.title}</span>
          </div>
        )}

        <div className={styles.yearBadge}>{movie.year}</div>
        <div className={styles.overlay}></div>
      </div>

      <div className={styles.content}>
        <h2 className={styles.title}>{movie.title}</h2>

        <div className={styles.infoGrid}>
          <div className={styles.infoItem}>
            <span className={styles.icon}>🎭</span>
            <div className={styles.infoContent}>
              <span className={styles.label}>Gênero</span>
              <span className={styles.value}>{movie.genre}</span>
            </div>
          </div>

          <div className={styles.infoItem}>
            <span className={styles.icon}>🎬</span>
            <div className={styles.infoContent}>
              <span className={styles.label}>Diretor</span>
              <span className={styles.value}>{movie.director}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
