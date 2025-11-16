import Head from "next/head";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MovieList from "@/components/MovieList";
import styles from "@/styles/Home.module.css";

export default function Home() {
  return (
    <>
      <Head>
        <title>Catálogo de Filmes</title>
        <meta name="description" content="Sistema de listagem de filmes" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Header />
      <div className={styles.page}>
        <main className={styles.main}>
          <div className={styles.container}>
            <h1 className={styles.title}>Catálogo de Filmes</h1>
            <MovieList />
          </div>
        </main>
      </div>
      <Footer />
    </>
  );
}
