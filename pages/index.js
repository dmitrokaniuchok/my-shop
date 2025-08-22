import Link from "next/link";
import Head from "next/head";
import styles from "../styles/Home.module.css";

export default function Home() {
  return (
    <main className={styles.container}>
      <Head>
        <title>Магазин запчастин</title>
        <meta
          name="description"
          content="Купити автозапчастини: гальмівні колодки, фільтри, свічки запалювання та інше."
        />
      </Head>

      <h1 className={styles.title}>Запчастини ⚙</h1>
      <p className={styles.description}>
        Ласкаво просимо!
        <br /> Перейдіть у каталог, щоб обрати товар.
      </p>

      <Link href="/catalog" className={styles.linkButton}>
        Перейти до каталогу
      </Link>
    </main>
  );
}
