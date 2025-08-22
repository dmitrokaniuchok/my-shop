import Head from "next/head";
import { useRouter } from "next/router";
import { products } from "../../data/products";
import styles from "../../styles/Product.module.css";
import { useState } from "react";

const FORMSPREE_ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

export default function ProductPage() {
  const { query } = useRouter();
  const product = products.find((p) => p.id === query.id);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!product) {
    return (
      <main className={styles.container}>
        <Head>
          <title>Товар не знайдено</title>
        </Head>
        <h1>Товар не знайдено</h1>
        <p>Перевірте посилання або поверніться до каталогу.</p>
      </main>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.target;
    const data = new FormData(form);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: data,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        window.location.href = "/thanks";
      } else {
        alert("Помилка при відправці форми. Спробуйте пізніше.");
        setIsSubmitting(false);
      }
    } catch (error) {
      console.error(error);
      alert("Сталася помилка при відправці. Перевірте з'єднання.");
      setIsSubmitting(false);
    }
  };

  return (
    <main className={styles.container}>
      <Head>
        <title>
          {product.name} — {product.price} грн
        </title>
        <meta
          name="description"
          content={`${product.name}. ${product.description}`}
        />
      </Head>

      <article>
        <h1 className={styles.productTitle}>{product.name}</h1>
        <div className={styles.productInfo}>
          <p>
            Бренд: <strong>{product.brand}</strong>
          </p>
          <p>
            Артикул: <strong>{product.sku}</strong>
          </p>
          <p>
            Ціна: <strong>{product.price} грн</strong>
          </p>
        </div>
        {product.image && (
          <img
            src={product.image}
            alt={product.name}
            className={styles.productImage}
          />
        )}
        <p className={styles.productDescription}>{product.description}</p>
      </article>

      <hr style={{ margin: "24px 0" }} />

      <section className={styles.orderSection}>
        <h2 className={styles.orderTitle}>Замовлення</h2>

        <form onSubmit={handleSubmit}>
          <input type="hidden" name="productId" value={product.id} />
          <input type="hidden" name="productName" value={product.name} />
          <input type="hidden" name="price" value={product.price} />
          <input type="hidden" name="sku" value={product.sku} />
          <input
            type="hidden"
            name="pageUrl"
            value={typeof window !== "undefined" ? window.location.href : ""}
          />

          <div className={styles.formGrid}>
            <label>
              Ваше ім&apos;я
              <input
                name="name"
                type="text"
                placeholder="Іван"
                pattern="[A-Za-zА-Яа-яЁёЇїІіЄєҐґ\s]+"
                title="Вводьте тільки літери"
                required
              />
            </label>
            <label>
              Телефон
              <input
                name="phone"
                type="tel"
                placeholder="+380..."
                pattern="[0-9+]*"
                maxLength={13}
                title="Вводьте лише цифри та знак +"
                required
              />
            </label>
            <label>
              Email (не обов&apos;язково)
              <input name="email" type="email" placeholder="you@example.com" />
            </label>
            <label>
              Кількість
              <input name="qty" type="number" min="1" defaultValue={1} />
            </label>
            <label>
              Коментар
              <textarea
                name="comment"
                rows={4}
                placeholder="Марка/модель, рік, VIN..."
              />
            </label>
            <label
              style={{
                display: "flex",
                alignItems: "center",
                flexDirection: "row",
                gap: 8,
              }}
            >
              <input type="checkbox" name="consent" required />Я згоден(на) на
              обробку персональних даних
            </label>
            <button
              type="submit"
              className={styles.submitButton}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Відправка…" : "Надіслати замовлення"}
            </button>
          </div>
        </form>

        <p className={styles.quickLink} style={{ marginTop: 12 }}>
          Або швидко:{" "}
          <a
            href={`https://t.me/USERNAME?text=Хочу%20замовити:%20${encodeURIComponent(
              product.name
            )}%20(${product.id})%20—%20${product.price}%20грн`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ marginRight: 10 }}
          >
            Telegram
          </a>
          <a
            href={`viber://chat?number=+380XXXXXXXXX&text=${encodeURIComponent(
              `Хочу замовити: ${product.name} (${product.id}) — ${product.price} грн`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Viber
          </a>
        </p>
      </section>
    </main>
  );
}
