const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export default function Product({ product, isFavorite, onToggleFavorite }) {
  return (
    <article className="product-card">
      <img
        className="product-image"
        src={product.image}
        alt={product.name}
        loading="lazy"
      />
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
