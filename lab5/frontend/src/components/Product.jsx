const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export default function Product({ product }) {
  return (
    <article className="product-card">
      <img
        className="product-image"
        src={product.image}
        alt={product.name}
        loading="lazy"
      />
      <div className="product-content">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <strong className="product-price">
          {priceFormatter.format(product.price)}
        </strong>
      </div>
    </article>
  );
}
