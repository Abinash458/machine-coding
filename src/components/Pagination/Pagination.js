import React, { useState } from "react";
import { useFetchProducts } from "./hooks/useFetchProducts";
import { ProductCard } from "./components/ProductCard";
import { PaginationComponent } from "./components/Pagination";
import { PAGE_SIZE } from "./constants";

const Pagination = () => {
  const products = useFetchProducts();
  const [currentPage, setCurrentPage] = useState(0);

  const numberOfPages = Math.ceil(products?.length / PAGE_SIZE);
  const start = currentPage * PAGE_SIZE;
  const end = start + PAGE_SIZE;

  return !products.length ? (
    <h1 style={{ textAlign: "center" }}>No Products Found!</h1>
  ) : (
    <>
      <h1 style={{ textAlign: "center" }}>Pagination</h1>
      <div className="product-container">
        {products.slice(start, end).map((product) => (
          <ProductCard
            key={product.id}
            image={product.thumbnail}
            title={product.title}
          />
        ))}
      </div>
      <PaginationComponent
        numberOfPages={numberOfPages}
        setCurrentPage={setCurrentPage}
        currentPage={currentPage}
      />
    </>
  );
};

export default Pagination;
