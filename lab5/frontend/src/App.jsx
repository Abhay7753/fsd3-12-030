import { useEffect, useState } from "react";
import "./App.css";
import MyButton from "./MyButton.jsx";
import ProductList from "./components/ProductList.jsx";

const pages = [
  {
    title: "Product Page",
    description: "MacBook product showcase with specifications and features.",
    url: "http://localhost:4444/product.html",
  },
  {
    title: "Contact Page",
    description: "Product enquiry and contact form interface.",
    url: "http://localhost:4444/contact.html",
  },
  {
    title: "EduPrime",
    description: "Online coaching academy landing page and course interface.",
    url: "http://localhost:4444/eduprime_online_coaching%20(1).html",
  },
];

export default function App() {
  const [status, setStatus] = useState("");
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [productsError, setProductsError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      setProductsLoading(true);
      setProductsError("");

      try {
        const response = await fetch("/api/products", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Server returned ${response.status}`);
        }

        const result = await response.json();
        if (!Array.isArray(result.data)) {
          throw new Error("Invalid product API response");
        }

        setProducts(result.data);
      } catch (error) {
        if (error.name !== "AbortError") {
          setProductsError("Could not load products. Start the Lab 5 backend on port 4444.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setProductsLoading(false);
        }
      }
    }

    loadProducts();
    return () => controller.abort();
  }, [reloadKey]);

  async function checkServer() {
    setStatus("Checking server...");

    try {
      const response = await fetch("/api/products");
      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }
      setStatus("Frontend and backend are connected");
    } catch {
      setStatus("Backend is unavailable on port 4444");
    }
  }

  return (
    <div className="app min-h-screen">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header className="site-header">
        <nav className="nav" aria-label="Main navigation">
          <a className="brand" href="/">Lab 5</a>
          <div className="nav-links">
            <a href="#overview">Overview</a>
            <a href="#pages">Pages</a>
            <a href="#status">Status</a>
          </div>
        </nav>
      </header>

      <main id="main-content">
        <section className="hero" id="overview">
          <p className="eyebrow">Full Stack Lab</p>
          <h1>Frontend Workspace</h1>
          <p className="hero-copy">
            A responsive React and Vite frontend for the Lab 5 backend examples.
          </p>
          <a className="primary-button" href="#pages">Explore pages</a>
        </section>

        <section className="section" id="pages">
          <h2>Available Backend Pages</h2>
          <div className="card-grid">
            {pages.map((page) => (
              <article className="card" key={page.title}>
                <h3>{page.title}</h3>
                <p>{page.description}</p>
                <a href={page.url} target="_blank" rel="noreferrer">
                  Open page
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="products">
          <p className="eyebrow">From the backend product catalogue</p>
          <h2>Featured Products</h2>
          {productsLoading ? (
            <p className="empty-products" role="status">Loading products...</p>
          ) : productsError ? (
            <div className="product-error" role="alert">
              <p>{productsError}</p>
              <button
                className="my-button"
                type="button"
                onClick={() => setReloadKey((current) => current + 1)}
              >
                Try Again
              </button>
            </div>
          ) : (
            <ProductList products={products} />
          )}
        </section>

        <section className="section status-section" id="status">
          <div>
            <p className="eyebrow">Server status</p>
            <h2>Frontend is ready</h2>
          </div>
          <MyButton onClick={checkServer}>
            Check Server
          </MyButton>
          <p id="status-message" role="status" aria-live="polite">{status}</p>
        </section>
      </main>

      <footer>
        <p>Lab 5 &middot; React, Vite, Express and Node.js</p>
      </footer>
    </div>
  );
}
