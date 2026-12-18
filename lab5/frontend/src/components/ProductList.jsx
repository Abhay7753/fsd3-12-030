import { useMemo, useState } from "react";
import Product from "./Product.jsx";

export default function ProductList({ products }) {
  const [query, setQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("featured");
  const [favoriteIds, setFavoriteIds] = useState(() => new Set());
  const [showFavorites, setShowFavorites] = useState(false);

  const visibleProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const filteredProducts = products.filter((product) =>
      `${product.name} ${product.description}`.toLowerCase().includes(normalizedQuery)
      && (!showFavorites || favoriteIds.has(product.id)),
    );

    if (sortOrder === "price-low-high") {
      return [...filteredProducts].sort((a, b) => a.price - b.price);
    }

    if (sortOrder === "price-high-low") {
      return [...filteredProducts].sort((a, b) => b.price - a.price);
    }

    return filteredProducts;
  }, [products, query, sortOrder, showFavorites, favoriteIds]);

  function toggleFavorite(productId) {
    setFavoriteIds((currentIds) => {
      const nextIds = new Set(currentIds);
      if (nextIds.has(productId)) {
        nextIds.delete(productId);
      } else {
        nextIds.add(productId);
      }
      return nextIds;
    });
  }

  return (
    <>
      <div className="product-controls">
        <label>
          <span>Search products</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name or description"
          />
        </label>
        <label>
          <span>Sort by</span>
          <select
            value={sortOrder}
            onChange={(event) => setSortOrder(event.target.value)}
          >
            <option value="featured">Featured</option>
            <option value="price-low-high">Price: low to high</option>
            <option value="price-high-low">Price: high to low</option>
          </select>
        </label>
        <button
          className={`filter-button${showFavorites ? " is-active" : ""}`}
          type="button"
          aria-pressed={showFavorites}
          onClick={() => setShowFavorites((current) => !current)}
        >
          {showFavorites ? "All products" : `Saved (${favoriteIds.size})`}
        </button>
      </div>
      <p className="product-count" aria-live="polite">
        {visibleProducts.length} {visibleProducts.length === 1 ? "product" : "products"}
      </p>
      {visibleProducts.length > 0 ? (
        <div className="product-grid">
          {visibleProducts.map((product) => (
            <Product
              key={product.id}
              product={product}
              isFavorite={favoriteIds.has(product.id)}
              onToggleFavorite={() => toggleFavorite(product.id)}
            />
          ))}
        </div>
      ) : (
        <p className="empty-products">
          {products.length === 0
            ? "No products are available."
            : showFavorites && favoriteIds.size === 0
              ? "Save a product to see it here."
              : "No products match your search."}
        </p>
      )}
    </>
  );
}
