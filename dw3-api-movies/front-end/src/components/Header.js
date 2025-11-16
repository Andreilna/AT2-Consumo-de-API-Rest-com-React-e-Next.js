import styles from './Header.module.css'

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <span className={styles.logoIcon}>🎬</span>
          <h1 className={styles.logoText}>Movies API</h1>
        </div>
        <nav className={styles.nav}>
          <a href="#" className={styles.navLink}>Início</a>
          <a href="#" className={styles.navLink}>Filmes</a>
        </nav>
      </div>
    </header>
  )
}

