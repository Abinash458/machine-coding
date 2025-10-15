export const ProductCard = ({ image, title }) => {
  return (
    <div className="product-card">
      <img loading="lazy" src={image} alt={title} className="product-image" />
      <span>{title}</span>
    </div>
  );
};
