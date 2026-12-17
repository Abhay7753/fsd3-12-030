import { useState } from "react";
import "./App.css";
import MyButton from "./MyButton.jsx";
import ProductList from "./components/ProductList.jsx";

const products = [
  {
    id: 1,
    name: "Wireless Noise-Canceling Over-Ear Headphones",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80",
    price: 199.99,
    description: "Active noise cancellation and high-fidelity audio for everyday listening.",
  },
  {
    id: 2,
    name: "Ergonomic Mechanical Keyboard",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&q=80",
    price: 129.5,
    description: "A comfortable mechanical keyboard for work and play.",
  },
  {
    id: 3,
    name: "Ultra-Wide Gaming Monitor 34-Inch",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80",
    price: 449,
    description: "An ultra-wide display designed for immersive gaming and productivity.",
  },
  {
    id: 4,
    name: "Stainless Steel Smart Water Bottle",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&q=80",
    price: 42,
    description: "A reusable stainless steel bottle for keeping hydrated on the go.",
  },
];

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

  return (
    <div className="app min-h-screen">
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

      <main>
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
          <ProductList products={products} />
        </section>

        <section className="section status-section" id="status">
          <div>
            <p className="eyebrow">Server status</p>
            <h2>Frontend is ready</h2>
          </div>
          <MyButton onClick={() => setStatus("Frontend server is reachable")}>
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
