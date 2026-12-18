import { useState } from "react";

const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export default function Product({ product, isFavorite, onToggleFavorite }) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="product-card">
      {imageError ? (
        <div className="product-image product-image-fallback" role="img" aria-label={`${product.name} image unavailable`}>
          Image unavailable
        </div>
      ) : (
        <img
          className="product-image"
          src={product.image}
          alt={product.name}
          loading="lazy"
          onError={() => setImageError(true)}
        />
      )}
      <div className="product-content">
        <div className="product-heading">
          <h3>{product.name}</h3>
          <button
            className={`favorite-button${isFavorite ? " is-favorite" : ""}`}
            type="button"
            aria-label={`${isFavorite ? "Remove" : "Add"} ${product.name} ${isFavorite ? "from" : "to"} favorites`}
            aria-pressed={isFavorite}
            onClick={onToggleFavorite}
          >
            {isFavorite ? "Saved" : "Save"}
          </button>
        </div>
        <p>{product.description}</p>
        <strong className="product-price">
          {priceFormatter.format(product.price)}
        </strong>
      </div>
    </article>
  );
}
