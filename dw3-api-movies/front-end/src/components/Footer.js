import styles from './Footer.module.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.section}>
            <h3 className={styles.title}>Movies API</h3>
            <p className={styles.description}>
              Sistema de catálogo de filmes desenvolvido com React e Next.js
            </p>
          </div>

          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Links</h4>
            <ul className={styles.links}>
              <li><a href="#" className={styles.link}>Início</a></li>
              <li><a href="#" className={styles.link}>Filmes</a></li>
            </ul>
          </div>

          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Tecnologias</h4>
            <ul className={styles.links}>
              <li><span className={styles.tech}>React</span></li>
              <li><span className={styles.tech}>Next.js</span></li>
              <li><span className={styles.tech}>CSS Modules</span></li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {currentYear} Movies API - Todos os direitos reservados.
          </p>
          <p className={styles.credits}>
            Desenvolvido com amor e exclusivamente para o professor Diego ❤️
          </p>
        </div>
      </div>
    </footer>
  )
}

