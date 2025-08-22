import Link from "next/link";
import Head from "next/head";
import { products } from "../data/products";
import styles from "../styles/Catalog.module.css";
import { useRouter } from "next/router";

export default function Catalog() {
  const router = useRouter();

  return (
    <main className={styles.container}>
      <Head>
        <title>Каталог автозапчастин</title>
        <meta
          name="description"
          content="Каталог автозапчастин: ціни, описи, бренди. Оформлення замовлення онлайн."
        />
      </Head>

      <div className={styles.div}>
        <button onClick={() => router.back()}>Повернутися</button>
        <h1 className={styles.title}>Каталог товарів</h1>
      </div>

      <ul className={styles.list}>
        {products.map((p) => (
          <li key={p.id} className={styles.item}>
            <Link href={`/product/${p.id}`} className={styles.link}>
              {p.name} — {p.price} грн
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
